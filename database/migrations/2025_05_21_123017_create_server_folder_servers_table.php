<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

return new class () extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('server_folder_servers', function (Blueprint $table) {
            $table->integer('server_folder_id')->unsigned();
            $table->integer('server_id')->unsigned();

            $table->foreign('server_folder_id')->references('id')->on('server_folders')->onDelete('cascade');
            $table->foreign('server_id')->references('id')->on('servers')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('server_folder_servers', function (Blueprint $table) {
            $table->dropForeign(['server_folder_id', 'server_id']);
        });
        Schema::dropIfExists('server_folder_servers');
    }
};
