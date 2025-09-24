<?php

namespace Pterodactyl\Http\Controllers\Api\Admin;

use Pterodactyl\Http\Controllers\Api\Client\ClientApiController;

abstract class AdminApiController extends ClientApiController
{
    public function __construct()
    {
        parent::__construct();
    }
}
