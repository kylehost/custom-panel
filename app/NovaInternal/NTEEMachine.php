<?php

/*
 * Copyright © it's vic! 2024
 * Modification and redistribution, in part or in full, is strictly prohibited.
 */

namespace Pterodactyl\NovaInternal;

use Vic\Riscy\CPU;
use Vic\Riscy\Machine;
use Vic\Riscy\Constants;

class NTEEMachine implements Machine
{
    public bool $running = true;
    public int $exitCode = 0;
    public string $msg = '';

    public const STACK_SIZE = 8 * 1024;
    public const ROM_BASE = 0xC0000000;

    public $header = [];
    private $rom = [];
    private $ram = [];
    private $allocations = [
      0 => NTEEMachine::STACK_SIZE,
    ];

    public function __construct($rom)
    {
        $this->header = unpack('Z8m/Ve', $rom);
        assert($this->header['m'] == 'NVATEXEC', 'Invalid image');

        $this->rom = array_values(unpack('C*', $rom));
        $this->ram = array_fill(0, NTEEMachine::STACK_SIZE, 0);
    }

    public function read(int $pc): int
    {
        if ($pc >= NTEEMachine::ROM_BASE) {
            return $this->rom[$pc - NTEEMachine::ROM_BASE];
        }

        return $this->ram[$pc];
    }

    public function write(int $pc, int $value)
    {
        $pc &= 0xFFFFFFFF;
        assert($pc < count($this->ram), 'RAM write exceeds bounds');
        $this->ram[$pc] = $value & 0xFF;
    }

    private function create_alloc(int $addr, int $size)
    {
        $this->allocations[$addr] = $size;
        ksort($this->allocations);
    }

    private function hyper_malloc(int $targetSize)
    {
        $prevAddr = 0;
        $prevSize = 0;
        foreach ($this->allocations as $addr => $size) {
            $newAddr = $prevAddr + $prevSize;
            $holeSize = $addr - $newAddr;
            if ($holeSize >= $targetSize) {
                $this->create_alloc($newAddr, $targetSize);

                return $newAddr;
            }

            $prevAddr = $addr;
            $prevSize = $size;
        }

        $newAddr = $prevAddr + $prevSize;
        for ($i = $newAddr; $i < $newAddr + $targetSize; ++$i) {
            $this->ram[$i] = 0;
        }
        $this->create_alloc($newAddr, $targetSize);

        return $newAddr;
    }

    private function hyper_free(int $addr)
    {
        unset($this->allocations[$addr]);
    }

    private function read_string(int $addr)
    {
        $retVal = [];
        while (($c = $this->read($addr++)) != 0) {
            array_push($retVal, chr($c));
        }

        return implode($retVal);
    }

    public function handle_machine_ecall(CPU &$cpu)
    {
        $call = $cpu->regs[Constants::REG_A7];
        switch ($call) {
            case 0x0:
                $this->running = false;
                $this->exitCode = $cpu->regs[Constants::REG_A0];

                return;
            case 0x1:
                return;
            case 0x10:
                $size = $cpu->regs[Constants::REG_A0];
                $addr = $this->hyper_malloc($size);
                $cpu->regs[Constants::REG_A0] = $addr;

                return;
            case 0x11:
                $addr = $cpu->regs[Constants::REG_A0];
                $this->hyper_free($addr);

                return;
            case 0x20:
                $file_ptr = $cpu->regs[Constants::REG_A0];
                $file_path = base_path($this->read_string($file_ptr));
                if (!file_exists($file_path)) {
                    $cpu->regs[Constants::REG_A0] = 0;

                    return;
                }
                $contents = array_values(unpack('C*', file_get_contents($file_path)));
                array_push($contents, 0);
                $size = count($contents);
                $addr = $this->hyper_malloc($size);
                $cpu->regs[Constants::REG_A0] = $addr;
                for ($i = $addr; $i < $addr + $size; ++$i) {
                    $this->ram[$i] = $contents[$i - $addr];
                }

                return;
            case 0xE6210420:
                $msg_ptr = $cpu->regs[Constants::REG_A0];
                $size = $cpu->regs[Constants::REG_A1];
                $msg = [];
                for ($i = 0; $i < $size; ++$i) {
                    $c = $this->read($msg_ptr + $i);
                    array_push($msg, chr($c));
                }
                $msgBase64 = base64_encode(implode($msg));
                $this->msg = $msgBase64;

                return;
            default:
                assert(false, "Unknown hypercall $call");
        }
    }
}
