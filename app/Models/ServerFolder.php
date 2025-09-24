<?php

namespace Pterodactyl\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/**
 * @property int $id
 * @property int $user_id
 * @property string $name
 * @property string $color
 */
class ServerFolder extends Model
{
    public const RESOURCE_NAME = 'server_folder';

    protected $table = 'server_folders';

    protected $guarded = ['id'];

    protected $casts = [
        'user_id' => 'int',
        'name' => 'string',
        'color' => 'string',
    ];

    public static array $validationRules = [
        'user_id' => 'required|numeric|exists:users,id',
        'name' => 'required|string',
        'color' => 'sometimes|nullable|regex:/^#[a-f0-9]{6}$/i',
    ];

    /**
     * Returns the model key to use for route model binding.
     * This model uses 'id' instead of 'uuid'.
     */
    public function getRouteKeyName(): string
    {
        return 'id';
    }

    /**
     * Returns the user this folder belongs to.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * The servers that belong to this folder.
     */
    public function servers(): BelongsToMany
    {
        return $this->belongsToMany(Server::class, 'server_folder_servers');
    }
}
