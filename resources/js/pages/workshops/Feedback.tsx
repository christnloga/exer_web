import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    GraduationCap,
    HeartPulse,
    HelpCircle,
    Lightbulb,
    MessageSquare,
    Sparkles,
    User,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import RevealElement from '@/components/RevealElement';
import MainLayout from '@/layouts/MainLayout';
import {
    COUNTRIES,
    countryFlagUrl,
    detectCountryCode,
    findCountry,
} from '@/lib/countries';
import { show as workshopShow } from '@/routes/workshop';
import type { Workshop } from '@/types';

interface WorkshopFeedbackForm {
    full_name: string;
    email: string;
    country: string;
    phone: string;
    linkedin_url: string;
    gender: string;
    language: string;
    background: string;
    field_of_study: string;
    understanding_before: string;
    understanding_after: string;
    foundational_principle_learned: string;
    career_development_interest: string;
    opportunity_to_seize: string;
    opportunity_to_seize_other: string;
    founder_showcase: string;
    suggestions: string;
}

const BACKGROUND_OPTIONS = [
    { value: 'healthcare_professional', label: 'Healthcare professional' },
    { value: 'student', label: 'Student' },
    { value: 'recent_graduate', label: 'Recent graduate' },
    {
        value: 'technology_it_professional',
        label: 'Technology / IT professional',
    },
    { value: 'ux_ui_professional', label: 'UX / UI professional' },
    {
        value: 'product_project_professional',
        label: 'Product / Project professional',
    },
    { value: 'entrepreneur_founder', label: 'Entrepreneur / Founder' },
    { value: 'researcher', label: 'Researcher' },
    {
        value: 'public_health_professional',
        label: 'Public health professional',
    },
    {
        value: 'ngo_development_professional',
        label: 'NGO / Development professional',
    },
    { value: 'other', label: 'Other' },
];

const GENDER_OPTIONS = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'non_binary', label: 'Non-binary' },
    { value: 'prefer_not_to_say', label: 'Prefer not to say' },
];

const LANGUAGE_OPTIONS = [
    { value: 'english', label: 'English' },
    { value: 'french', label: 'French' },
    { value: 'bilingual', label: 'Bilingual (English & French)' },
    { value: 'other', label: 'Other' },
];

// Step 3 Options from End Of Workshop Form.md
const UNDERSTANDING_OPTIONS = [
    { value: 'no_previous_knowledge', label: 'No previous knowledge' },
    { value: 'basic_knowledge', label: 'Basic knowledge' },
    { value: 'good_understanding', label: 'Good understanding' },
    { value: 'expert_in_ux', label: 'Expert in UX' },
];

const CAREER_OPTIONS = [
    {
        value: 'yes_join_htca',
        label: 'Yes, I wish to join the Health Tech Career Accelerator',
    },
    {
        value: 'yes_not_htca',
        label: "Yes, but I'm not interested in the Health Tech Career Accelerator",
    },
    {
        value: 'yes_already_in_digital_health',
        label: 'Yes, I already am in digital health',
    },
    { value: 'no_not_interested', label: "No, I'm not interested" },
];

const OPPORTUNITY_OPTIONS = [
    {
        value: 'volunteer_ohsa',
        label: 'Volunteer/Internship at OHSA (AI assisted tool for the interpretation of chest X-Ray)',
    },
    {
        value: 'volunteer_bornfyn',
        label: 'Volunteer/Internship at Bornfyn (Mobile app for pregnant women antenatal care & family planning)',
    },
    { value: 'volunteer_exer', label: 'Volunteer/Internship at EXER' },
    {
        value: 'product_strategy_innovators',
        label: 'EXER Product strategy for Innovators (develop your digital health product concept/idea with EXER)',
    },
    { value: 'other', label: 'Other (specify below)' },
];

const FOUNDER_OPTIONS = [
    {
        value: 'yes_love_to_partner',
        label: 'Yes, I would love to partner with EXER',
    },
    {
        value: 'yes_no_partner',
        label: "Yes, but I'm not interested in the partnership",
    },
    {
        value: 'no_not_founder',
        label: 'No, I am not a founder of a digital health product',
    },
    { value: 'already_partner', label: 'I am already a partner of EXER' },
];

type FormErrors = Partial<Record<keyof WorkshopFeedbackForm, string>>;

const MIN_NATIONAL_DIGITS = 6;
const MAX_NATIONAL_DIGITS = 14;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const STEP_FIELDS: (keyof WorkshopFeedbackForm)[][] = [
    [
        'full_name',
        'email',
        'country',
        'phone',
        'linkedin_url',
        'gender',
        'language',
    ],
    ['background', 'field_of_study'],
    [
        'understanding_before',
        'understanding_after',
        'foundational_principle_learned',
        'career_development_interest',
        'opportunity_to_seize',
        'opportunity_to_seize_other',
        'founder_showcase',
        'suggestions',
    ],
];

const isFilled = (value?: string | null): boolean =>
    typeof value === 'string' && value.trim().length > 0;

const isValidUrl = (value: string): boolean => {
    const candidate = /^https?:\/\//i.test(value.trim())
        ? value.trim()
        : `https://${value.trim()}`;

    try {
        new URL(candidate);
        return true;
    } catch {
        return false;
    }
};

const onlyDigits = (value?: string): string =>
    (value ?? '').replace(/\D+/g, '');

const getDialCode = (countryCode: string): string =>
    findCountry(countryCode)?.dial ?? '';

const getNationalNumber = (phone: string, dial: string): string => {
    const digits = onlyDigits(phone);
    const dialDigits = onlyDigits(dial);

    return dialDigits && digits.startsWith(dialDigits)
        ? digits.slice(dialDigits.length)
        : digits;
};

const formatPhoneNumber = (nationalNumber: string, dial: string): string =>
    nationalNumber ? `${dial}${nationalNumber}` : '';

const validateStep = (
    data: WorkshopFeedbackForm,
    stepNumber: number,
): FormErrors => {
    const stepErrors: FormErrors = {};
    const dialCode = getDialCode(data.country);
    const nationalNumber = getNationalNumber(data.phone, dialCode);

    switch (stepNumber) {
        case 1:
            if (!isFilled(data.full_name)) {
                stepErrors.full_name = 'Please enter your full name.';
            }

            if (!isFilled(data.email)) {
                stepErrors.email = 'Please enter your email address.';
            } else if (!EMAIL_PATTERN.test(data.email.trim())) {
                stepErrors.email = 'Please enter a valid email address.';
            }

            if (!isFilled(data.country)) {
                stepErrors.country = 'Please select your country.';
            }

            if (!nationalNumber) {
                stepErrors.phone = 'Please enter your phone number.';
            } else if (
                nationalNumber.length < MIN_NATIONAL_DIGITS ||
                nationalNumber.length > MAX_NATIONAL_DIGITS
            ) {
                stepErrors.phone = `Enter a valid phone number for ${findCountry(data.country)?.name ?? 'the selected country'}.`;
            }

            if (isFilled(data.linkedin_url) && !isValidUrl(data.linkedin_url)) {
                stepErrors.linkedin_url = 'Please enter a valid URL.';
            }

            if (!isFilled(data.gender)) {
                stepErrors.gender = 'Please select your gender.';
            }

            if (!isFilled(data.language)) {
                stepErrors.language = 'Please select your preferred language.';
            }
            break;

        case 2:
            if (!isFilled(data.background)) {
                stepErrors.background =
                    'Please tell us what best describes you.';
            }

            if (!isFilled(data.field_of_study)) {
                stepErrors.field_of_study =
                    'Please enter your field or area of study.';
            }
            break;

        case 3:
            if (!isFilled(data.understanding_before)) {
                stepErrors.understanding_before =
                    'Please select your level of understanding before the workshop.';
            }

            if (!isFilled(data.understanding_after)) {
                stepErrors.understanding_after =
                    'Please select your level of understanding after the workshop.';
            }

            if (data.foundational_principle_learned.trim().length < 10) {
                stepErrors.foundational_principle_learned =
                    'Please share a foundational principle you learned (at least 10 characters).';
            }

            if (!isFilled(data.career_development_interest)) {
                stepErrors.career_development_interest =
                    'Please select your interest in digital health career development.';
            }

            if (!isFilled(data.opportunity_to_seize)) {
                stepErrors.opportunity_to_seize =
                    'Please select an opportunity you are willing to seize.';
            } else if (
                data.opportunity_to_seize === 'other' &&
                !isFilled(data.opportunity_to_seize_other)
            ) {
                stepErrors.opportunity_to_seize_other =
                    'Please specify the other opportunity.';
            }

            if (!isFilled(data.founder_showcase)) {
                stepErrors.founder_showcase =
                    'Please select an option for this question.';
            }
            break;
    }

    return stepErrors;
};

const Feedback = () => {
    const { props } = usePage();
    const locale = (props as any).locale || 'en';
    const workshop = (props as any).workshop as Workshop;

    const [step, setStep] = useState<number>(1);
    const [showStepErrors, setShowStepErrors] = useState<boolean>(false);
    const totalSteps: number = 3;

    const { data, setData, post, processing, errors } =
        useForm<WorkshopFeedbackForm>({
            full_name: '',
            email: '',
            country: '',
            phone: '',
            linkedin_url: '',
            gender: '',
            language: '',
            background: '',
            field_of_study: '',
            understanding_before: '',
            understanding_after: '',
            foundational_principle_learned: '',
            career_development_interest: '',
            opportunity_to_seize: '',
            opportunity_to_seize_other: '',
            founder_showcase: '',
            suggestions: '',
        });

    const selectedCountry = findCountry(data.country);
    const dialCode = selectedCountry?.dial ?? '';
    const nationalPhone = getNationalNumber(data.phone, dialCode);

    useEffect(() => {
        const detected = detectCountryCode();
        if (detected) {
            setData('country', detected);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const stepErrors = validateStep(data, step);
    const hasStepErrors = Object.keys(stepErrors).length > 0;

    const fieldError = (
        field: keyof WorkshopFeedbackForm,
    ): string | undefined =>
        (showStepErrors ? stepErrors[field] : undefined) ?? errors[field];

    const renderFieldError = (field: keyof WorkshopFeedbackForm) => {
        const message = fieldError(field);
        return message ? (
            <div className="mt-2 text-xs text-red-400">{message}</div>
        ) : null;
    };

    useEffect(() => {
        const firstErroredField = Object.keys(errors)[0] as
            | keyof WorkshopFeedbackForm
            | undefined;

        if (!firstErroredField) {
            return;
        }

        const erroredStep =
            STEP_FIELDS.findIndex((fields) =>
                fields.includes(firstErroredField),
            ) + 1;

        if (erroredStep > 0 && erroredStep !== step) {
            setStep(erroredStep);
            setShowStepErrors(true);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [errors]);

    const nextStep = (): void => {
        if (hasStepErrors) {
            setShowStepErrors(true);
            return;
        }

        setShowStepErrors(false);
        setStep((prev) => Math.min(prev + 1, totalSteps));
    };

    const prevStep = (): void => {
        setShowStepErrors(false);
        setStep((prev) => Math.max(prev - 1, 1));
    };

    const handleCountryChange = (countryCode: string): void => {
        const nationalNumber = getNationalNumber(data.phone ?? '', dialCode);
        setData('country', countryCode);
        setData(
            'phone',
            formatPhoneNumber(nationalNumber, getDialCode(countryCode)),
        );
    };

    const handlePhoneChange = (value: string): void => {
        const nationalNumber = getNationalNumber(
            `+${onlyDigits(value)}`,
            dialCode,
        );

        setData(
            'phone',
            formatPhoneNumber(
                nationalNumber.slice(0, MAX_NATIONAL_DIGITS),
                dialCode,
            ),
        );
    };

    const submit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        if (step < totalSteps) {
            nextStep();
            return;
        }

        if (hasStepErrors) {
            setShowStepErrors(true);
            return;
        }

        post(`/${locale}/workshops/${workshop.slug}/feedback`);
    };

    const inputBaseClass =
        'w-full rounded-xl border border-border bg-card px-4 py-3.5 text-sm text-foreground transition-all duration-300 placeholder:text-muted-foreground focus:border-primary/50 focus:bg-card/60 focus:outline-none focus:ring-1 focus:ring-primary/50';
    const inputClass = `mt-2 ${inputBaseClass}`;
    const fieldShellClass =
        'mt-2 flex items-stretch overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50';
    const joinedInputClass =
        'w-full bg-transparent px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none';
    const labelClass =
        'block text-xs font-semibold uppercase tracking-wider text-muted-foreground';
    const helperClass = 'mt-1.5 text-xs text-muted-foreground';

    const stepTitles = [
        { title: 'About You', desc: 'Basic contact information' },
        { title: 'Your Background', desc: 'Who you are & area of study' },
        {
            title: 'End Of Workshop Evaluation',
            desc: 'Your experience & takeaways',
        },
    ];

    const renderRadioGroup = (
        field: keyof Pick<
            WorkshopFeedbackForm,
            | 'background'
            | 'understanding_before'
            | 'understanding_after'
            | 'career_development_interest'
            | 'opportunity_to_seize'
            | 'founder_showcase'
        >,
        options: { value: string; label: string }[],
    ) => (
        <div className="mt-2 grid gap-2.5">
            {options.map((option) => (
                <label
                    key={option.value}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-all duration-200 ${
                        data[field] === option.value
                            ? 'border-primary/60 bg-primary/5 shadow-[0_0_15px_rgba(0,166,244,0.1)]'
                            : 'border-border bg-card hover:border-primary/30'
                    }`}
                >
                    <input
                        type="radio"
                        name={field}
                        value={option.value}
                        checked={data[field] === option.value}
                        onChange={(e) =>
                            setData(field, e.target.value as never)
                        }
                        className="mt-0.5 h-4 w-4 accent-primary"
                    />
                    <span className="leading-relaxed text-foreground">
                        {option.label}
                    </span>
                </label>
            ))}
        </div>
    );

    return (
        <div className="relative min-h-screen overflow-hidden bg-background px-4 pb-24 font-sans sm:px-6 lg:px-8">
            <Head title={`Feedback - ${workshop?.title ?? 'Workshop'}`} />

            {/* Background Glows */}
            <div className="pointer-events-none absolute -top-[20%] -left-[10%] h-[800px] w-[800px] rounded-full bg-[#00A6F4]/5 blur-[150px]"></div>
            <div className="pointer-events-none absolute top-[40%] -right-[10%] h-[600px] w-[600px] rounded-full bg-[#7C3AED]/5 blur-[150px]"></div>

            <div className="relative z-10 mx-auto max-w-7xl pt-24 lg:pt-32">
                {/* Back Link */}
                <RevealElement>
                    <Link
                        href={workshopShow.url({
                            locale,
                            workshop: workshop.slug,
                        })}
                        className="mb-12 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ChevronLeft className="h-4 w-4" />
                        Back to Workshop
                    </Link>
                </RevealElement>

                <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
                    {/* Left Column - Context & Workshop Info */}
                    <div className="lg:col-span-5 lg:pr-8">
                        <RevealElement delay={100}>
                            <div className="sticky top-32">
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
                                    <Sparkles className="h-4 w-4 text-primary" />
                                    <span className="text-xs font-bold tracking-widest text-primary uppercase">
                                        End Of Workshop Form
                                    </span>
                                </div>
                                <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                                    Share Your{' '}
                                    <span className="bg-linear-to-r from-[#00A6F4] to-[#7C3AED] bg-clip-text text-transparent">
                                        Experience
                                    </span>
                                </h1>
                                <p className="mb-8 text-base leading-relaxed text-muted-foreground">
                                    {workshop?.title
                                        ? `Thank you for being part of ${workshop.title}. `
                                        : 'Thank you for attending our workshop. '}
                                    We value your feedback to understand your
                                    learning journey, measure the workshop
                                    impact, and connect you with ongoing
                                    opportunities.
                                </p>

                                {/* Step tracker for desktop */}
                                <div className="space-y-4 rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-xl">
                                    <p className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                                        Progress
                                    </p>
                                    <div className="space-y-3">
                                        {stepTitles.map((st, idx) => (
                                            <div
                                                key={idx}
                                                className={`flex items-center gap-3 rounded-xl p-3 text-sm transition-all ${
                                                    step === idx + 1
                                                        ? 'bg-primary/10 font-bold text-primary'
                                                        : step > idx + 1
                                                          ? 'text-muted-foreground'
                                                          : 'text-muted-foreground/40'
                                                }`}
                                            >
                                                <div
                                                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                                                        step === idx + 1
                                                            ? 'bg-primary text-white'
                                                            : step > idx + 1
                                                              ? 'bg-primary/20 text-primary'
                                                              : 'bg-muted text-muted-foreground'
                                                    }`}
                                                >
                                                    {step > idx + 1 ? (
                                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                                    ) : (
                                                        idx + 1
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="leading-tight">
                                                        {st.title}
                                                    </p>
                                                    <p className="text-[11px] font-normal text-muted-foreground">
                                                        {st.desc}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </RevealElement>
                    </div>

                    {/* Right Column - Multi-Step Form */}
                    <div className="lg:col-span-7">
                        <RevealElement delay={200}>
                            <form
                                onSubmit={submit}
                                className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-xl sm:p-10"
                            >
                                {/* Step Indicator Mobile */}
                                <div className="mb-8 block lg:hidden">
                                    <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                                        <span>
                                            Step {step} of {totalSteps}
                                        </span>
                                        <span>
                                            {stepTitles[step - 1].title}
                                        </span>
                                    </div>
                                    <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
                                        <div
                                            className="h-1.5 rounded-full bg-primary transition-all duration-300"
                                            style={{
                                                width: `${(step / totalSteps) * 100}%`,
                                            }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Step Header */}
                                <div className="mb-8 border-b border-border pb-6">
                                    <h2 className="text-2xl font-bold tracking-tight text-foreground">
                                        {stepTitles[step - 1].title}
                                    </h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {stepTitles[step - 1].desc}
                                    </p>
                                </div>

                                {/* STEP 1: ABOUT YOU */}
                                {step === 1 && (
                                    <div className="space-y-6">
                                        {/* Full Name */}
                                        <div>
                                            <label
                                                htmlFor="full_name"
                                                className={labelClass}
                                            >
                                                Full Name *
                                            </label>
                                            <input
                                                id="full_name"
                                                type="text"
                                                value={data.full_name}
                                                onChange={(e) =>
                                                    setData(
                                                        'full_name',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="e.g. John Doe"
                                                className={inputClass}
                                            />
                                            {renderFieldError('full_name')}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label
                                                htmlFor="email"
                                                className={labelClass}
                                            >
                                                Email Address *
                                            </label>
                                            <input
                                                id="email"
                                                type="email"
                                                value={data.email}
                                                onChange={(e) =>
                                                    setData(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="john@example.com"
                                                className={inputClass}
                                            />
                                            {renderFieldError('email')}
                                        </div>

                                        {/* Country & Phone */}
                                        <div className="grid gap-6 sm:grid-cols-12">
                                            <div className="sm:col-span-5">
                                                <label
                                                    htmlFor="country"
                                                    className={labelClass}
                                                >
                                                    Country *
                                                </label>
                                                <div className="relative mt-2">
                                                    <select
                                                        id="country"
                                                        value={data.country}
                                                        onChange={(e) =>
                                                            handleCountryChange(
                                                                e.target.value,
                                                            )
                                                        }
                                                        className={`${inputBaseClass} appearance-none pr-10`}
                                                    >
                                                        <option value="">
                                                            Select country
                                                        </option>
                                                        {COUNTRIES.map((c) => (
                                                            <option
                                                                key={c.code}
                                                                value={c.code}
                                                            >
                                                                {c.name} (
                                                                {c.dial})
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                </div>
                                                {renderFieldError('country')}
                                            </div>

                                            <div className="sm:col-span-7">
                                                <label
                                                    htmlFor="phone"
                                                    className={labelClass}
                                                >
                                                    WhatsApp / Phone Number *
                                                </label>
                                                <div
                                                    className={fieldShellClass}
                                                >
                                                    <span className="inline-flex shrink-0 items-center gap-1.5 border-r border-border bg-card/60 px-3 py-3 text-xs font-semibold text-foreground">
                                                        {selectedCountry ? (
                                                            <>
                                                                <img
                                                                    src={countryFlagUrl(
                                                                        selectedCountry.code,
                                                                    )}
                                                                    alt=""
                                                                    className="h-3.5 w-5 rounded-xs object-cover"
                                                                />
                                                                <span>
                                                                    {
                                                                        selectedCountry.dial
                                                                    }
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <span className="text-muted-foreground">
                                                                Dial
                                                            </span>
                                                        )}
                                                    </span>
                                                    <input
                                                        id="phone"
                                                        type="tel"
                                                        value={nationalPhone}
                                                        onChange={(e) =>
                                                            handlePhoneChange(
                                                                e.target.value,
                                                            )
                                                        }
                                                        placeholder="6XXXXXXXX"
                                                        className={
                                                            joinedInputClass
                                                        }
                                                    />
                                                </div>
                                                {renderFieldError('phone')}
                                            </div>
                                        </div>

                                        {/* LinkedIn */}
                                        <div>
                                            <label
                                                htmlFor="linkedin_url"
                                                className={labelClass}
                                            >
                                                LinkedIn Profile URL (Optional)
                                            </label>
                                            <input
                                                id="linkedin_url"
                                                type="text"
                                                value={data.linkedin_url}
                                                onChange={(e) =>
                                                    setData(
                                                        'linkedin_url',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="https://linkedin.com/in/username"
                                                className={inputClass}
                                            />
                                            {renderFieldError('linkedin_url')}
                                        </div>

                                        {/* Gender & Language */}
                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <div>
                                                <label
                                                    htmlFor="gender"
                                                    className={labelClass}
                                                >
                                                    Gender *
                                                </label>
                                                <div className="relative mt-2">
                                                    <select
                                                        id="gender"
                                                        value={data.gender}
                                                        onChange={(e) =>
                                                            setData(
                                                                'gender',
                                                                e.target.value,
                                                            )
                                                        }
                                                        className={`${inputBaseClass} appearance-none pr-10`}
                                                    >
                                                        <option value="">
                                                            Select gender
                                                        </option>
                                                        {GENDER_OPTIONS.map(
                                                            (opt) => (
                                                                <option
                                                                    key={
                                                                        opt.value
                                                                    }
                                                                    value={
                                                                        opt.value
                                                                    }
                                                                >
                                                                    {opt.label}
                                                                </option>
                                                            ),
                                                        )}
                                                    </select>
                                                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                </div>
                                                {renderFieldError('gender')}
                                            </div>

                                            <div>
                                                <label
                                                    htmlFor="language"
                                                    className={labelClass}
                                                >
                                                    Preferred Language *
                                                </label>
                                                <div className="relative mt-2">
                                                    <select
                                                        id="language"
                                                        value={data.language}
                                                        onChange={(e) =>
                                                            setData(
                                                                'language',
                                                                e.target.value,
                                                            )
                                                        }
                                                        className={`${inputBaseClass} appearance-none pr-10`}
                                                    >
                                                        <option value="">
                                                            Select language
                                                        </option>
                                                        {LANGUAGE_OPTIONS.map(
                                                            (opt) => (
                                                                <option
                                                                    key={
                                                                        opt.value
                                                                    }
                                                                    value={
                                                                        opt.value
                                                                    }
                                                                >
                                                                    {opt.label}
                                                                </option>
                                                            ),
                                                        )}
                                                    </select>
                                                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                </div>
                                                {renderFieldError('language')}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* STEP 2: YOUR BACKGROUND (Question 1 & 2) */}
                                {step === 2 && (
                                    <div className="space-y-6">
                                        {/* Background - Question 1 */}
                                        <div>
                                            <label className={labelClass}>
                                                What best describes you? *
                                            </label>
                                            <p className={helperClass}>
                                                Select your current primary role
                                                or profession.
                                            </p>
                                            {renderRadioGroup(
                                                'background',
                                                BACKGROUND_OPTIONS,
                                            )}
                                            {renderFieldError('background')}
                                        </div>

                                        {/* Field of Study - Question 2 */}
                                        <div>
                                            <label
                                                htmlFor="field_of_study"
                                                className={labelClass}
                                            >
                                                What is your current field,
                                                profession or area of study? *
                                            </label>
                                            <input
                                                id="field_of_study"
                                                type="text"
                                                value={data.field_of_study}
                                                onChange={(e) =>
                                                    setData(
                                                        'field_of_study',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="e.g. Medicine, Computer Science, Public Health, Pharmacy..."
                                                className={inputClass}
                                            />
                                            {renderFieldError('field_of_study')}
                                        </div>
                                    </div>
                                )}

                                {/* STEP 3: END OF WORKSHOP EVALUATION */}
                                {step === 3 && (
                                    <div className="space-y-8">
                                        {/* 1. Understanding BEFORE */}
                                        <div>
                                            <label className={labelClass}>
                                                1. What was your understanding
                                                of UX in digital health BEFORE
                                                the workshop? *
                                            </label>
                                            {renderRadioGroup(
                                                'understanding_before',
                                                UNDERSTANDING_OPTIONS,
                                            )}
                                            {renderFieldError(
                                                'understanding_before',
                                            )}
                                        </div>

                                        {/* 2. Understanding AFTER */}
                                        <div>
                                            <label className={labelClass}>
                                                2. What is your understanding of
                                                UX in digital health AFTER the
                                                workshop? *
                                            </label>
                                            {renderRadioGroup(
                                                'understanding_after',
                                                UNDERSTANDING_OPTIONS,
                                            )}
                                            {renderFieldError(
                                                'understanding_after',
                                            )}
                                        </div>

                                        {/* 3. Foundational Principle */}
                                        <div>
                                            <label
                                                htmlFor="foundational_principle_learned"
                                                className={labelClass}
                                            >
                                                3. What foundational principle
                                                did you learn from this workshop
                                                and can immediately apply in
                                                your daily activities? *
                                            </label>
                                            <textarea
                                                id="foundational_principle_learned"
                                                rows={4}
                                                value={
                                                    data.foundational_principle_learned
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        'foundational_principle_learned',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Share the key takeaways, principles, or methods you found most applicable..."
                                                className={inputClass}
                                            />
                                            {renderFieldError(
                                                'foundational_principle_learned',
                                            )}
                                        </div>

                                        {/* 4. Career Development Interest */}
                                        <div>
                                            <label className={labelClass}>
                                                4. Are you interested in
                                                developing your career in
                                                digital health? *
                                            </label>
                                            {renderRadioGroup(
                                                'career_development_interest',
                                                CAREER_OPTIONS,
                                            )}
                                            {renderFieldError(
                                                'career_development_interest',
                                            )}
                                        </div>

                                        {/* 5. Opportunity to Seize */}
                                        <div>
                                            <label className={labelClass}>
                                                5. Which opportunity offered to
                                                you during the workshop are you
                                                willing to seize? *
                                            </label>
                                            {renderRadioGroup(
                                                'opportunity_to_seize',
                                                OPPORTUNITY_OPTIONS,
                                            )}
                                            {renderFieldError(
                                                'opportunity_to_seize',
                                            )}

                                            {data.opportunity_to_seize ===
                                                'other' && (
                                                <div className="mt-3">
                                                    <label
                                                        htmlFor="opportunity_to_seize_other"
                                                        className={labelClass}
                                                    >
                                                        Please specify the
                                                        opportunity *
                                                    </label>
                                                    <input
                                                        id="opportunity_to_seize_other"
                                                        type="text"
                                                        value={
                                                            data.opportunity_to_seize_other
                                                        }
                                                        onChange={(e) =>
                                                            setData(
                                                                'opportunity_to_seize_other',
                                                                e.target.value,
                                                            )
                                                        }
                                                        placeholder="Specify the opportunity you are interested in..."
                                                        className={inputClass}
                                                    />
                                                    {renderFieldError(
                                                        'opportunity_to_seize_other',
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {/* 6. Founder Showcase */}
                                        <div>
                                            <label className={labelClass}>
                                                6. Are you a founder of a
                                                digital health product you wish
                                                to showcase through EXER
                                                workshop? *
                                            </label>
                                            {renderRadioGroup(
                                                'founder_showcase',
                                                FOUNDER_OPTIONS,
                                            )}
                                            {renderFieldError(
                                                'founder_showcase',
                                            )}
                                        </div>

                                        {/* 7. Suggestions */}
                                        <div>
                                            <label
                                                htmlFor="suggestions"
                                                className={labelClass}
                                            >
                                                7. What suggestion can you give
                                                the EXER team for the upcoming
                                                workshops? (Optional)
                                            </label>
                                            <textarea
                                                id="suggestions"
                                                rows={4}
                                                value={data.suggestions}
                                                onChange={(e) =>
                                                    setData(
                                                        'suggestions',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Any recommendations, topics you'd love to see next, format improvements..."
                                                className={inputClass}
                                            />
                                            {renderFieldError('suggestions')}
                                        </div>
                                    </div>
                                )}

                                {/* Navigation Buttons */}
                                <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
                                    {step > 1 ? (
                                        <button
                                            type="button"
                                            onClick={prevStep}
                                            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-border/60 hover:bg-card/80"
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                            Back
                                        </button>
                                    ) : (
                                        <div></div>
                                    )}

                                    {step < totalSteps ? (
                                        <button
                                            type="button"
                                            onClick={nextStep}
                                            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-[#00A6F4] to-[#7C3AED] px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_15px_rgba(0,166,244,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                                        >
                                            Next Step
                                            <ArrowRight className="h-4 w-4" />
                                        </button>
                                    ) : (
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-[#00A6F4] to-[#7C3AED] px-8 py-3 text-sm font-bold text-white shadow-[0_0_20px_rgba(0,166,244,0.4)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] disabled:opacity-50"
                                        >
                                            {processing ? (
                                                'Submitting...'
                                            ) : (
                                                <>
                                                    Submit Feedback
                                                    <CheckCircle2 className="h-4 w-4" />
                                                </>
                                            )}
                                        </button>
                                    )}
                                </div>
                            </form>
                        </RevealElement>
                    </div>
                </div>
            </div>
        </div>
    );
};

Feedback.layout = (page: React.ReactNode) => <MainLayout children={page} />;
export default Feedback;
