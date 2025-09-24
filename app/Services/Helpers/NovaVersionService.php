<?php

/*
 * This service is used for collecting Nova version information.
 *
 * Copyright © it's vic! 2024
 * Modification and redistribution, in part or in full, is strictly prohibited.
 */

namespace Pterodactyl\Services\Helpers;

use Vic\Riscy\CPU;
use GuzzleHttp\Client;
use Vic\Riscy\Constants;
use Carbon\CarbonImmutable;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Log;
use Pterodactyl\NovaInternal\NTEEMachine;
use Pterodactyl\Exceptions\DisplayException;
use GuzzleHttp\Exception\BadResponseException;
use Illuminate\Contracts\Cache\Repository as CacheRepository;

class NovaVersionService
{
    private static array $result;

    public function __construct(
        protected CacheRepository $cache,
        protected Client $client
    ) {
        self::$result = $this->cacheVersionData();
    }

    public function getLatestVersion(): string
    {
        return Arr::get(self::$result, 'latest') ?? 'error';
    }

    public function getCurrentVersion(): string
    {
        return Arr::get(self::$result, 'current') ?? 'error';
    }

    public function getChangelog(): string
    {
        return Arr::get(self::$result, 'changelog') ?? 'error';
    }

    public function getErrorReason(): int|null
    {
        return Arr::get(self::$result, 'data') ?? null;
    }

    protected function getNTEE()
    {
        $machine = new NTEEMachine($this->client->request('GET', 'https://vanilla.getnova.zip/binaries/ntvd.bin')->getBody());
        $cpu = new CPU($machine);
        $cpu->pc = $machine->header['e'];
        $cpu->regs[Constants::REG_SP] = NTEEMachine::STACK_SIZE;

        return ['m' => $machine, 'c' => $cpu];
    }

    public function getMessages()
    {
        $resp = $this->client->request('GET', 'https://vanilla.getnova.zip/api/v2/messages');

        return json_decode($resp->getBody(), true);
    }

    public function ensureIntegrity()
    {
        $ntee = $this->getNTEE();
        $machine = $ntee['m'];
        $cpu = $ntee['c'];

        while ($machine->running) {
            $cpu->execute_once();
        }
        if ($machine->exitCode != 0) {
            $msgs = $this->getMessages();
            $code = strval($machine->exitCode);
            $hexcode = dechex($machine->exitCode);
            $msg = array_key_exists($code, $msgs) ? $msgs[$code] : 'An unknown error has occurred while trying to ensure integrity of core Nova components. Please contact support.';
            throw new DisplayException($msg . " (code $hexcode)");
        }
    }

    protected function cacheVersionData()
    {
        return $this->cache->remember('nova:versionData', CarbonImmutable::now()->addMinutes(5), function () {
            $ntee = $this->getNTEE();
            $machine = $ntee['m'];
            $cpu = $ntee['c'];

            $response = null;
            try {
                while ($machine->running) {
                    $cpu->execute_once();
                }
                if ($machine->exitCode != 0) {
                    return ['data' => $machine->exitCode];
                }

                $response = $this->client->request('POST', 'https://vanilla.getnova.zip/api/v2/process', [
                    'json' => [
                        'u' => config('app.url'),
                        'h' => gethostname(),
                        'v' => $machine->msg,
                    ],
                ]);
            } catch (BadResponseException $e) {
                $response = $e->getResponse();
                $data = json_decode($response->getBody(), true);
                if (array_key_exists('data', $data)) {
                    return ['data' => $data['data']];
                }

                return ['data' => 1];
            } catch (\Exception $e) {
                Log::error($e);

                return ['data' => 1];
            }

            if ($response->getStatusCode() === 200) {
                return json_decode($response->getBody(), true);
            }
        });
    }
}
