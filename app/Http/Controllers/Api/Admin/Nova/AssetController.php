<?php

namespace Pterodactyl\Http\Controllers\Api\Admin\Nova;

use Illuminate\Http\Response;
use Illuminate\Http\JsonResponse;
use Pterodactyl\Models\AdminAsset;
use Illuminate\Support\Facades\Storage;
use Pterodactyl\Transformers\Api\Admin\AssetTransformer;
use Pterodactyl\Http\Controllers\Api\Admin\AdminApiController;
use Pterodactyl\Http\Requests\Api\Admin\Nova\AssetUploadRequest;

class AssetController extends AdminApiController
{
    public function __construct()
    {
        parent::__construct();
    }

    public function index()
    {
        return $this->fractal->collection(AdminAsset::all())
          ->transformWith($this->getTransformer(AssetTransformer::class))
          ->toArray();
    }

    public function upload(AssetUploadRequest $request)
    {
        $file = $request->file('file');
        $fileHash = sha1_file($file->path()) . '.' . $file->extension();

        Storage::putFileAs('public', $file, "assets/$fileHash");
        $asset = new AdminAsset();
        $asset->name = $request->input('name');
        $asset->hash = $fileHash;
        $asset->save();

        return new JsonResponse([], Response::HTTP_ACCEPTED);
    }

    public function delete(string $id)
    {
        $asset = AdminAsset::findOrFail($id);
        Storage::disk('public')->delete("assets/" . $asset->hash);
        $asset->delete();

        return new JsonResponse([], Response::HTTP_NO_CONTENT);
    }
}
