<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WorkshopFeedback extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'workshop_feedbacks';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'workshop_id',
        'full_name',
        'email',
        'country',
        'phone',
        'linkedin_url',
        'gender',
        'language',
        'background',
        'field_of_study',
        'understanding_before',
        'understanding_after',
        'foundational_principle_learned',
        'career_development_interest',
        'opportunity_to_seize',
        'opportunity_to_seize_other',
        'founder_showcase',
        'suggestions',
    ];

    /**
     * The workshop this feedback belongs to.
     */
    public function workshop(): BelongsTo
    {
        return $this->belongsTo(Workshop::class);
    }
}
