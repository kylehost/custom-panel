<?php

namespace Pterodactyl\Http\Middleware\Api\Client\ServerFolder;

use Illuminate\Http\Request;
use Pterodactyl\Models\ServerFolder;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class EnsureServerFolderAccess
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, \Closure $next): Response
    {
        $folder = $request->route()->parameter('folder');

        if (!$folder instanceof ServerFolder) {
            throw new NotFoundHttpException(trans('exceptions.api.resource_not_found'));
        }

        if ($folder->user_id !== $request->user()->id) {
            throw new NotFoundHttpException(trans('exceptions.api.resource_not_found'));
        }

        return $next($request);
    }
}
