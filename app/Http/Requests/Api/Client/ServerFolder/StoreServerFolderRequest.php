<?php

namespace Pterodactyl\Http\Requests\Api\Client\ServerFolder;

use Pterodactyl\Http\Requests\Api\Client\ClientApiRequest;

class StoreServerFolderRequest extends ClientApiRequest
{
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'color' => 'nullable|regex:/^#[a-f0-9]{6}$/i',
        ];
    }

    public function attributes(): array
    {
        return [
            'name' => 'folder name',
            'color' => 'folder color',
        ];
    }
}
