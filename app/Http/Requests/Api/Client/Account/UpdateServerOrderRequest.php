<?php

namespace Pterodactyl\Http\Requests\Api\Client\Account;

use Pterodactyl\Http\Requests\Api\Client\ClientApiRequest;

class UpdateServerOrderRequest extends ClientApiRequest
{
    public function rules(): array
    {
        return [
            'server_order' => 'required|array',
            'server_order.*' => 'uuid|exists:servers,uuid',
        ];
    }
}
