<?php

namespace Database\Seeders;

use App\Models\Workshop;
use App\Models\WorkshopApplicant;
use Illuminate\Database\Seeder;

class WorkshopParticipantsSeeder extends Seeder
{
    /**
     * Seed the 20 Digital Health UX Foundations Workshop participants.
     */
    public function run(): void
    {
        $workshop = Workshop::where('slug', 'digital-health-ux-foundations')->first()
            ?? Workshop::find('01a020b9-cffc-73a7-81fa-02332d14c2f5');

        if (! $workshop) {
            $this->command?->error('Digital Health UX Foundations Workshop not found.');

            return;
        }

        $participants = [
            ['full_name' => 'BELLA KONA HAMASSELBE BILKISSOU', 'email' => 'bellabilkissou@gmail.com'],
            ['full_name' => 'Hawa koubouratou oumy Aboubakar garba', 'email' => 'hawakoubouratou31@gmail.com'],
            ['full_name' => 'Salihu Baman Suleiman', 'email' => 'Suleimansalihu2007@gmail.com'],
            ['full_name' => 'Nkenfou Kelvine', 'email' => 'kelvinenkenfou88@gmail.com'],
            ['full_name' => 'Auwal Abba Labaran', 'email' => 'auwalabbalabran@gmail.com'],
            ['full_name' => 'atieh mirkhani', 'email' => 'mirkhani.th@gmail.com'],
            ['full_name' => 'Tibamwenda Zainah', 'email' => 'tibamwendazainah@gmail.com'],
            ['full_name' => 'TCHUNKOUA ULRICH EMAMBOU', 'email' => 'ulrich.emambou@facsciences-uy1.cm'],
            ['full_name' => 'Nathan Ebete', 'email' => 'ebetenathan@gmail.com'],
            ['full_name' => 'NDEMBE Erwan', 'email' => 'ndembee88@gmail.com'],
            ['full_name' => 'NGO KAM ERNA HOSANNA', 'email' => 'kamerna41@gmail.com'],
            ['full_name' => 'SOUE EBOUMBOU VÉNUS RAÏSSA', 'email' => 'raissavenus68@gmail.com'],
            ['full_name' => 'ASAH COURAGE WENYEN', 'email' => 'asaah4115@gmail.com'],
            ['full_name' => 'AFANA EBANG STEVE LANDRY', 'email' => 'afanaebang1@gmail.com'],
            ['full_name' => 'Ngouedoh Nkemzi Helma Stacey', 'email' => 'nkemzistacey@gmail.com'],
            ['full_name' => 'RALPH RENE NETUE', 'email' => 'netueralphrene@gmail.com'],
            ['full_name' => 'Edith Laure Manuella DJIENANG', 'email' => 'manuelladjienang6@gmail.com'],
            ['full_name' => 'Mohamed Saphir Souaibou', 'email' => 'mohamedsaphir@gmail.com'],
            ['full_name' => 'Jordan-Kény Gnansounou DANSI', 'email' => 'jordandansi05@gmail.com'],
            ['full_name' => 'Raina-Braine Ngobesing', 'email' => 'rainabraine5@gmail.com'],
        ];

        foreach ($participants as $index => $participant) {
            WorkshopApplicant::updateOrCreate(
                [
                    'workshop_id' => $workshop->id,
                    'email' => $participant['email'],
                ],
                [
                    'full_name' => $participant['full_name'],
                    'phone' => sprintf('+2376000000%02d', $index + 1),
                    'country' => 'CM',
                    'linkedin_url' => null,
                    'gender' => 'prefer_not_to_say',
                    'language' => 'english',
                    'background' => 'student',
                    'field_of_study' => 'Digital Health',
                    'digital_health_experience' => 'basic_knowledge',
                    'motivation' => 'Interested in learning UX foundations for digital health products.',
                    'interests' => ['ux_user_research', 'healthcare_innovation'],
                    'previous_project_experience' => false,
                    'previous_project_description' => null,
                    'commitment' => 'yes_commit',
                    'goals' => 'Apply user-centered design principles to digital health solutions.',
                    'referral_source' => 'whatsapp',
                    'consent' => true,
                    'certificate_status' => 'pending',
                ]
            );
        }

        $this->command?->info('Seeded 20 participants for ' . $workshop->title);
    }
}
