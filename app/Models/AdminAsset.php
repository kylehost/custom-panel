<?php

namespace Pterodactyl\Models;

/**
 * @property int id
 * @property string $name
 * @property string $hash
 * @property \Carbon\Carbon $created_at
 * @property \Carbon\Carbon $updated_at
 */
class AdminAsset extends Model
{
    protected $table = 'admin_assets';
    protected $guarded = ['id', 'created_at', 'updated_at'];
    public const RESOURCE_NAME = 'admin_asset';

    public static array $valudationRules = [
      'name' => 'required|string|between:1,100',
    ];
}
