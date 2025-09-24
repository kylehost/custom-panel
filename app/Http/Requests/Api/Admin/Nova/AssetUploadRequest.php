<?php

namespace Pterodactyl\Http\Requests\Api\Admin\Nova;

use Pterodactyl\Http\Requests\Api\Admin\AdminApiRequest;

class AssetUploadRequest extends AdminApiRequest
{
    public function rules(): array
    {
        return [
          'name' => 'required|string|between:1,100',
          'file' => 'required|file|mimetypes:image/png,image/jpeg,image/webp,image/svg+xml',
        ];
    }
}
