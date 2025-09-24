<?php

namespace Pterodactyl\Http\Controllers\Api\Client;

use Pterodactyl\Models\Server;
use Pterodactyl\Models\ServerFolder;
use Pterodactyl\Transformers\Api\Client\ServerFolderTransformer;
use Pterodactyl\Http\Requests\Api\Client\ServerFolder\StoreServerFolderRequest;
use Pterodactyl\Http\Requests\Api\Client\ServerFolder\UpdateServerFolderRequest;

class ServerFolderController extends ClientApiController
{
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Store a new server folder.
     */
    public function store(StoreServerFolderRequest $request): array
    {
        $folder = $request->user()->folders()->create($request->validated());

        return $this->fractal->item($folder)
            ->transformWith($this->getTransformer(ServerFolderTransformer::class))
            ->toArray();
    }

    /**
     * Update a server folder.
     */
    public function update(UpdateServerFolderRequest $request, ServerFolder $folder): array
    {
        $folder->update($request->validated());

        return $this->fractal->item($folder)
            ->transformWith($this->getTransformer(ServerFolderTransformer::class))
            ->toArray();
    }

    /**
     * Delete a server folder.
     */
    public function destroy(ServerFolder $folder): \Illuminate\Http\JsonResponse
    {
        $folder->delete();

        return response()->json([], 204);
    }

    /**
     * Add a server to a folder.
     */
    public function addServer(ServerFolder $folder, Server $server): array
    {
        $folder->servers()->attach($server->id);

        return $this->fractal->item($folder)
            ->transformWith($this->getTransformer(ServerFolderTransformer::class))
            ->toArray();
    }

    /**
     * Remove a server from a folder.
     */
    public function removeServer(ServerFolder $folder, Server $server): array
    {
        $folder->servers()->detach($server->id);

        return $this->fractal->item($folder)
            ->transformWith($this->getTransformer(ServerFolderTransformer::class))
            ->toArray();
    }
}
