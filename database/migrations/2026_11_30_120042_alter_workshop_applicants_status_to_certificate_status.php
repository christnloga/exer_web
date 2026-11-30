<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE workshop_applicants DROP CONSTRAINT IF EXISTS workshop_applicants_status_check');
        }

        DB::table('workshop_applicants')
            ->whereNotIn('status', ['delivered', 'pending'])
            ->update(['status' => 'pending']);

        Schema::table('workshop_applicants', function (Blueprint $table) {
            $table->renameColumn('status', 'certificate_status');
        });

        if (DB::getDriverName() === 'pgsql') {
            DB::statement("ALTER TABLE workshop_applicants ALTER COLUMN certificate_status SET DEFAULT 'pending'");
            DB::statement("ALTER TABLE workshop_applicants ADD CONSTRAINT workshop_applicants_certificate_status_check CHECK (certificate_status IN ('delivered', 'pending'))");
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE workshop_applicants DROP CONSTRAINT IF EXISTS workshop_applicants_certificate_status_check');
        }

        DB::table('workshop_applicants')
            ->whereNotIn('certificate_status', ['pending', 'shortlisted', 'accepted', 'rejected'])
            ->update(['certificate_status' => 'pending']);

        Schema::table('workshop_applicants', function (Blueprint $table) {
            $table->renameColumn('certificate_status', 'status');
        });

        if (DB::getDriverName() === 'pgsql') {
            DB::statement("ALTER TABLE workshop_applicants ALTER COLUMN status SET DEFAULT 'pending'");
            DB::statement("ALTER TABLE workshop_applicants ADD CONSTRAINT workshop_applicants_status_check CHECK (status IN ('pending', 'shortlisted', 'accepted', 'rejected'))");
        }
    }
};
