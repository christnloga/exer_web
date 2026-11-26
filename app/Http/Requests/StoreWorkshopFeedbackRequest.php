<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class StoreWorkshopFeedbackRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        $this->merge([
            'linkedin_url' => $this->formatUrl($this->linkedin_url),
            'country' => $this->formatCountryCode($this->country),
            'phone' => $this->formatPhoneNumber($this->phone),
            'foundational_principle_learned' => Str::squish((string) $this->foundational_principle_learned),
            'suggestions' => Str::squish((string) $this->suggestions),
            'opportunity_to_seize_other' => Str::squish((string) $this->opportunity_to_seize_other),
        ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        $workshopId = $this->route('workshop')?->id;

        return [
            // Workshop
            'workshop_id' => ['sometimes', 'required', 'exists:workshops,id'],

            // Step 1: About you
            'full_name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('workshop_feedbacks', 'email')
                    ->where('workshop_id', $workshopId),
            ],
            'phone' => ['required', 'string', 'regex:/^\+[1-9]\d{6,14}$/'],
            'country' => ['required', 'string', 'size:2', 'regex:/^[A-Z]{2}$/'],
            'linkedin_url' => ['nullable', 'url', 'max:255'],
            'gender' => [
                'required',
                'string',
                'in:male,female,non_binary,prefer_not_to_say',
            ],
            'language' => [
                'required',
                'string',
                'in:english,french,bilingual,other',
            ],

            // Step 2: Your background (Question 1 & 2)
            'background' => [
                'required',
                'string',
                'in:healthcare_professional,student,recent_graduate,technology_it_professional,ux_ui_professional,product_project_professional,entrepreneur_founder,researcher,public_health_professional,ngo_development_professional,other',
            ],
            'field_of_study' => ['required', 'string', 'max:255'],

            // Step 3: End of workshop evaluation
            'understanding_before' => [
                'required',
                'string',
                'in:no_previous_knowledge,basic_knowledge,good_understanding,expert_in_ux',
            ],
            'understanding_after' => [
                'required',
                'string',
                'in:no_previous_knowledge,basic_knowledge,good_understanding,expert_in_ux',
            ],
            'foundational_principle_learned' => [
                'required',
                'string',
                'min:10',
                'max:5000',
            ],
            'career_development_interest' => [
                'required',
                'string',
                'in:yes_join_htca,yes_not_htca,yes_already_in_digital_health,no_not_interested',
            ],
            'opportunity_to_seize' => [
                'required',
                'string',
                'in:volunteer_ohsa,volunteer_bornfyn,volunteer_exer,product_strategy_innovators,other',
            ],
            'opportunity_to_seize_other' => [
                'nullable',
                'string',
                'max:255',
                'required_if:opportunity_to_seize,other',
            ],
            'founder_showcase' => [
                'required',
                'string',
                'in:yes_love_to_partner,yes_no_partner,no_not_founder,already_partner',
            ],
            'suggestions' => [
                'nullable',
                'string',
                'max:5000',
            ],
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'email.unique' => 'Feedback for this workshop with this email has already been submitted. Thank you!',
            'phone.regex' => 'Please enter a valid phone number, including your country code.',
            'country.required' => 'Please select your country.',
            'foundational_principle_learned.required' => 'Please share a foundational principle you learned from the workshop.',
            'foundational_principle_learned.min' => 'Please share a little more detail about what you learned.',
            'opportunity_to_seize_other.required_if' => 'Please specify the other opportunity you are willing to seize.',
        ];
    }

    /**
     * Normalize an ISO 3166-1 alpha-2 country code.
     */
    private function formatCountryCode(?string $country): ?string
    {
        $code = strtoupper(trim((string) $country));

        return $code === '' ? null : $code;
    }

    /**
     * Normalize a phone number into an E.164-like international format.
     */
    private function formatPhoneNumber(?string $phone): string
    {
        $digits = preg_replace('/\D+/', '', (string) $phone);

        return $digits ? '+'.$digits : (string) $phone;
    }

    /**
     * Helper to format URLs.
     */
    private function formatUrl(?string $url): ?string
    {
        if (empty($url)) {
            return null;
        }

        if (! preg_match('~^(?:f|ht)tps?://~i', $url)) {
            return 'https://'.$url;
        }

        return $url;
    }
}
