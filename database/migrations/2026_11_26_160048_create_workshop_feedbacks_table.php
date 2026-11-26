<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('workshop_feedbacks', function (Blueprint $table) {
            $table->uuid('id')->primary();

            // Workshop this feedback belongs to
            $table->foreignUuid('workshop_id')->constrained()->cascadeOnDelete();

            // Step 1: About you
            $table->string('full_name');
            $table->string('email');
            $table->string('country', 2);
            $table->string('phone');
            $table->string('linkedin_url')->nullable();
            $table->string('gender');
            $table->string('language');

            // Step 2: Your background (Question 1 & 2)
            $table->string('background'); // What best describes you
            $table->string('field_of_study'); // Current field, profession or area of study

            // Step 3: End of workshop feedback
            // 1. Understanding BEFORE workshop
            $table->string('understanding_before');
            // 2. Understanding AFTER workshop
            $table->string('understanding_after');
            // 3. Foundational principle learned and applicable
            $table->text('foundational_principle_learned');
            // 4. Career development interest
            $table->string('career_development_interest');
            // 5. Opportunity willing to seize
            $table->string('opportunity_to_seize');
            $table->string('opportunity_to_seize_other')->nullable();
            // 6. Founder showcase interest
            $table->string('founder_showcase');
            // 7. Suggestions for upcoming workshops
            $table->text('suggestions')->nullable();

            $table->timestamps();

            // Indexes
            $table->index('email');
            $table->index('workshop_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('workshop_feedbacks');
    }
};
