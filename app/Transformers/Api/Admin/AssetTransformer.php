<?php

namespace Pterodactyl\Transformers\Api\Admin;

use Pterodactyl\Models\AdminAsset;
use Pterodactyl\Transformers\Api\Client\BaseClientTransformer;

class AssetTransformer extends BaseClientTransformer
{
    public function getResourceName(): string
    {
        return AdminAsset::RESOURCE_NAME;
    }

    public function transform(AdminAsset $model): array
    {
        return [
          'id' => $model->id,
          'name' => $model->name,
          'path' => '/storage/assets/' . $model->hash,
          'created_at' => $model->created_at->toAtomString(),
          'updated_at' => $model->updated_at->toAtomString(),
        ];
    }
}
