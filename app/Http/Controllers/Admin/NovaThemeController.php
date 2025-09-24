<?php

namespace Pterodactyl\Http\Controllers\Admin;

use Illuminate\View\View;
use Illuminate\View\Factory as ViewFactory;
use Pterodactyl\Http\Controllers\Controller;

class NovaThemeController extends Controller
{
    public function __construct(private ViewFactory $view)
    {
    }

    public function index(): View
    {
        return $this->view->make('templates/base.core');
    }
}
