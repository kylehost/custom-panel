<?php

namespace Pterodactyl\Transformers\Api\Client;

use Pterodactyl\Models\Server;
use Pterodactyl\Models\ServerFolder;
use League\Fractal\Resource\Collection;

class ServerFolderTransformer extends BaseClientTransformer
{
    protected array $defaultIncludes = ['servers'];

    public function getResourceName(): string
    {
        return ServerFolder::RESOURCE_NAME;
    }

    public function transform(ServerFolder $model)
    {
        return [
            'id' => $model->id,
            'name' => $model->name,
            'color' => $model->color,
        ];
    }

    public function includeServers(ServerFolder $folder): Collection
    {
        $transformer = $this->makeTransformer(ServerTransformer::class);

        return $this->collection($folder->servers, $transformer, Server::RESOURCE_NAME);
    }
}
