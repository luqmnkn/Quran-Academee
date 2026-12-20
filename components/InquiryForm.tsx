'use client';

import React, { useState, FormEvent, useEffect, useId, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, Clock, ChevronDown, ShieldCheck, MessageCircle } from 'lucide-react';
import { ALL_COUNTRIES } from '@/utils/countries';
import { trackLeadSubmission, trackWhatsAppClick } from '@/utils/gtm';
import IosTimePicker from './IosTimePicker';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
  submit?: string;
}

type TeacherPreference = 'any' | 'female' | 'male';

interface InquiryFormProps {
  prefilledPlan?: string;
  prefilledCourse?: string;
  prefilledDetails?: string;
  defaultTeacherPreference?: TeacherPreference;
  onClearPrefill?: () => void;
  isModalMode?: boolean;
  onSubmitSuccess?: () => void;
  title?: string;
  asH1?: boolean;
  sectionClassName?: string;
  sectionId?: string;
}

const COURSE_OPTIONS = [
  { value: 'noorani-qaida', label: 'Alqaida Almadania Basics' },
  { value: 'quran-reading', label: 'Quran Recitation & Reading' },
  { value: 'tajweed', label: 'Tajweed al Quran' },
  { value: 'memorization', label: 'Quran Memorization (Hifz)' },
  { value: 'islamic-essentials', label: 'Islamic Essentials & Duas' },
  { value: 'hifz-revision', label: 'Hifz Revision Partner' },
  { value: 'quranic-arabic', label: 'Quranic Arabic Online' },
  { value: 'conversational-arabic', label: 'Conversational Arabic Online' },
] as const;

function matchCourseValue(input?: string): string | null {
  if (!input) return null;
  const lower = input.toLowerCase();

  // Exact slug / value match or keyword match
  if (lower.includes('hifz-revision') || lower.includes('revision')) return 'hifz-revision';
  if (lower.includes('memorization') || lower.includes('hifz')) return 'memorization';
  if (lower.includes('tajweed')) return 'tajweed';
  if (lower.includes('conversational')) return 'conversational-arabic';
  if (lower.includes('quranic-arabic') || lower.includes('quranic arabic')) return 'quranic-arabic';
  if (lower.includes('islamic-essentials') || lower.includes('islamic studies') || lower.includes('islamic essentials')) {
    return 'islamic-essentials';
  }
  if (lower.includes('quran-reading') || lower.includes('recitation') || lower.includes('reading')) {
    return 'quran-reading';
  }
  if (lower.includes('noorani-qaida') || lower.includes('qaida') || lower.includes('almadania')) {
    return 'noorani-qaida';
  }
  return null;
}

function formatFullPhone(dialCode: string, rawPhone: string): string {
  const trimmed = rawPhone.trim();
  if (!trimmed) return '';
  // If user typed or autofilled a full international number starting with '+', keep it cleanly
  if (trimmed.startsWith('+')) {
    return trimmed;
  }
  // If user typed leading '00', convert to '+'
  if (trimmed.startsWith('00')) {
    return `+${trimmed.slice(2)}`;
  }
  // Strip duplicate leading dial digits if user omitted '+' (e.g., typed "1315..." while +1 is selected)
  const dialDigits = dialCode.replace(/\D/g, '');
  const cleanLocal = trimmed.replace(/^0+/, (m) => (dialCode === '+44' || dialCode === '+61' || dialCode === '+92' ? '' : m));
  if (dialDigits && cleanLocal.replace(/\D/g, '').startsWith(dialDigits) && cleanLocal.replace(/\D/g, '').length > 10) {
    return `+${cleanLocal.replace(/^\+/, '')}`;
  }
  return `${dialCode}${cleanLocal}`;
}

export default function InquiryForm({
  prefilledPlan,
  prefilledCourse,
  prefilledDetails,
  defaultTeacherPreference = 'any',
  onClearPrefill,
  isModalMode = false,
  onSubmitSuccess,
  title = 'Book Your Free Trial Class',
  asH1 = false,
  sectionClassName,
  sectionId = 'contact',
}: InquiryFormProps) {
  const fieldUid = useId();

  const matchedPrefilledCourse = useMemo(
    () => matchCourseValue(prefilledCourse) || matchCourseValue(prefilledDetails),
    [prefilledCourse, prefilledDetails]
  );

  const lockedPrefix = useMemo(() => {
    if (prefilledDetails) return `[Selected Custom Plan: ${prefilledDetails}]\n`;
    if (prefilledPlan && prefilledCourse && !matchedPrefilledCourse) {
      return `[Selected Option: ${prefilledPlan}]\n`;
    }
    if (prefilledPlan) return `[Selected Plan: ${prefilledPlan}]\n`;
    if (prefilledCourse) return `[Selected Program: ${prefilledCourse}]\n`;
    return '';
  }, [prefilledDetails, prefilledPlan, prefilledCourse, matchedPrefilledCourse]);

  // Form input states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [country, setCountry] = useState('United States');
  const [courseInterest, setCourseInterest] = useState<string>(matchedPrefilledCourse || 'noorani-qaida');
  const [preferredTime, setPreferredTime] = useState('4:00 PM');
  const [teacherPreference, setTeacherPreference] = useState<TeacherPreference>(
    prefilledCourse?.toLowerCase().includes('female') ? 'female' : defaultTeacherPreference
  );
  const [message, setMessage] = useState(() => lockedPrefix);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [countrySearchQuery, setCountrySearchQuery] = useState('');
  const [timezoneName, setTimezoneName] = useState<string>('');

  // Honeypot anti-spam fields
  const [website, setWebsite] = useState('');
  const [botField, setBotField] = useState('');

  // Status & Validation states
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [errors, setErrors] = useState<FormErrors>({});

  // Sync prefilled course or teacher preference when props change
  useEffect(() => {
    if (matchedPrefilledCourse) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCourseInterest(matchedPrefilledCourse);
    }
  }, [matchedPrefilledCourse]);

  useEffect(() => {
    if (prefilledCourse?.toLowerCase().includes('female')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTeacherPreference('female');
    } else if (defaultTeacherPreference !== 'any') {
      setTeacherPreference(defaultTeacherPreference);
    }
  }, [prefilledCourse, defaultTeacherPreference]);

  useEffect(() => {
    if (lockedPrefix) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessage((prev) => {
        const cleanPrev = prev.replace(/^\[Selected.*\]\n/, '');
        return lockedPrefix + cleanPrev;
      });
    }
  }, [lockedPrefix]);

  // Detect browser IANA timezone & IP country on mount
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTimezoneName(tz);
      }
    } catch {
      // Ignore if Intl is unavailable
    }

    const detectCountry = async () => {
      try {
        const res = await fetch('/api/geolocation');
        if (res.ok) {
          const data = (await res.json()) as { country_code?: string; country_name?: string };
          if (data && (data.country_code || data.country_name)) {
            const matched = ALL_COUNTRIES.find(
              (c) =>
                (data.country_code && c.code.toUpperCase() === data.country_code.toUpperCase()) ||
                (data.country_name && c.name.toLowerCase() === data.country_name.toLowerCase())
            );
            if (matched) {
              setCountry(matched.name);
              setCountryCode(matched.dial);
            }
          }
        }
      } catch (err) {
        console.error('Failed to auto-detect country:', err);
      }
    };
    detectCountry();
  }, []);

  // Deduplicated dial code options prioritizing major regions for clean dropdown display
  const dialCodeOptions = useMemo(() => {
    const priorityMap: Record<string, string> = {
      '+1': '🇺🇸 +1',
      '+44': '🇬🇧 +44',
      '+61': '🇦🇺 +61',
      '+92': '🇵🇰 +92',
      '+966': '🇸🇦 +966',
      '+971': '🇦🇪 +971',
    };
    const seen = new Set<string>();
    const options: { dial: string; label: string }[] = [];

    for (const [dial, label] of Object.entries(priorityMap)) {
      seen.add(dial);
      options.push({ dial, label });
    }

    for (const c of ALL_COUNTRIES) {
      if (!seen.has(c.dial)) {
        seen.add(c.dial);
        options.push({ dial: c.dial, label: `${c.flag} ${c.dial}` });
      }
    }
    return options;
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name (at least 2 characters)';
    }

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    const formattedPhone = formatFullPhone(countryCode, phone);
    const digitCount = formattedPhone.replace(/\D/g, '').length;
    if (!phone.trim()) {
      newErrors.phone = 'WhatsApp contact number is required';
    } else if (digitCount < 7 || digitCount > 15) {
      newErrors.phone = 'Please enter a valid phone number with area code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (website || botField) {
      setStatus('success');
      return;
    }

    if (!validateForm()) return;

    setStatus('submitting');
    const formattedPhone = formatFullPhone(countryCode, phone);
    const preferredTimeWithTz = timezoneName
      ? `${preferredTime} (${timezoneName})`
      : preferredTime;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: formattedPhone,
          country,
          courseInterest,
          preferredTime: preferredTimeWithTz,
          teacherPreference,
          message,
        }),
      });

      const result = (await response.json()) as { success: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Submission failed');
      }

      trackLeadSubmission({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: formattedPhone,
        country,
        courseInterest,
        preferredTime: preferredTimeWithTz,
        teacherPreference,
        message,
        plan: prefilledPlan || '',
      });

      setStatus('success');
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
      if (onClearPrefill) {
        onClearPrefill();
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try submitting again.';
      setErrors({ submit: msg });
      setStatus('idle');
    }
  };

  const handleMessageChange = (val: string) => {
    if (lockedPrefix) {
      if (!val.startsWith(lockedPrefix)) {
        if (val.length < lockedPrefix.length) {
          setMessage(lockedPrefix);
        } else {
          const suffix = val.slice(lockedPrefix.length);
          setMessage(lockedPrefix + suffix);
        }
      } else {
        setMessage(val);
      }
    } else {
      setMessage(val);
    }
  };

  const whatsappDirectUrl = `https://wa.me/923702680670?text=${encodeURIComponent(
    `Assalamu Alaikum! I just booked a 3-Day Free Trial for ${courseInterest.replace(/-/g, ' ')} (${preferredTime}${timezoneName ? ` ${timezoneName}` : ''}). My name is ${fullName || 'Parent'}.`
  )}`;

  const renderFormContent = () => (
    <AnimatePresence mode="wait">
      {status === 'success' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="py-8 text-center space-y-4"
        >
          <div className="w-16 h-16 rounded-full bg-[#F0F9FF] text-[#1C8DC8] border-2 border-[#1C8DC8]/30 flex items-center justify-center mx-auto shadow-sm">
            <Check size={28} className="stroke-[3]" />
          </div>
          <h3 className="font-display font-[900] text-xl text-[#0B3951]">
            Free Trial Request Confirmed!
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Alhamdulillah! We sent a confirmation to <strong>{email}</strong>. Our coordinator will message you on WhatsApp (<strong>{formatFullPhone(countryCode, phone)}</strong>) within 12-24 hours to finalize your 1-on-1 scholar.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('form_success_cta')}
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-[10px] uppercase tracking-widest py-3 px-5 rounded-none shadow-sm transition-colors"
            >
              <MessageCircle size={14} />
              <span>Chat on WhatsApp Now</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setStatus('idle');
                setPreferredTime('4:00 PM');
                setErrors({});
              }}
              className="bg-[#F0F9FF] hover:bg-white border border-[#E0F2FE] text-slate-700 font-extrabold text-[10px] uppercase tracking-widest py-3 px-5 rounded-none cursor-pointer"
            >
              Request Another Slot
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="w-full flex flex-col justify-start text-left md:items-center">
          {isModalMode && (
            <div className="text-center mb-5 w-full">
              <h3 className="font-display font-[900] text-xl sm:text-2xl text-[#0B3951] mt-1">
                Book Your 3-Day Free Trial
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                3 live 1-on-1 classes • No credit card required • Cancel anytime
              </p>
            </div>
          )}

          <form onSubmit={handleFormSubmit} noValidate className="space-y-3 sm:space-y-3.5 w-full text-left">
            {errors.submit && (
              <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-lg flex items-center space-x-2 font-semibold">
                <AlertCircle size={14} className="shrink-0 animate-pulse" />
                <span>{errors.submit}</span>
              </div>
            )}

            {/* Honeypot fields */}
            <div className="absolute opacity-0 -z-50 h-0 w-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
              <input
                type="text"
                name="botField"
                value={botField}
                onChange={(e) => setBotField(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {/* Full Name Input */}
            <div>
              <label
                htmlFor={`${fieldUid}-fullName`}
                className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#0B3951] mb-1"
              >
                Full Name / Parent Name
              </label>
              <input
                id={`${fieldUid}-fullName`}
                type="text"
                autoComplete="name"
                placeholder="e.g. Sarah Ahmed"
                value={fullName}
                aria-invalid={Boolean(errors.fullName)}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) {
                    setErrors((prev) => {
                      const updated = { ...prev };
                      delete updated.fullName;
                      return updated;
                    });
                  }
                }}
                className={`w-full bg-[#F0F9FF] border ${
                  errors.fullName ? 'border-red-500' : 'border-[#E0F2FE] focus:border-[#1C8DC8]'
                } rounded-lg px-3 py-2 text-xs text-[#0B3951] outline-none transition-all placeholder-gray-400`}
              />
              {errors.fullName && (
                <p className="text-[10px] text-red-500 mt-1 flex items-center space-x-1 font-semibold">
                  <AlertCircle size={11} />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* Email & WhatsApp Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label
                  htmlFor={`${fieldUid}-email`}
                  className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#0B3951] mb-1"
                >
                  Email Address
                </label>
                <input
                  id={`${fieldUid}-email`}
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. parent@example.com"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => {
                        const updated = { ...prev };
                        delete updated.email;
                        return updated;
                      });
                    }
                  }}
                  className={`w-full bg-[#F0F9FF] border ${
                    errors.email ? 'border-red-500' : 'border-[#E0F2FE] focus:border-[#1C8DC8]'
                  } rounded-lg px-3 py-2 text-xs text-[#0B3951] outline-none transition-all placeholder-gray-400`}
                />
                {errors.email && (
                  <p className="text-[10px] text-red-500 mt-1 flex items-center space-x-1 font-semibold">
                    <AlertCircle size={11} />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${fieldUid}-phone`}
                  className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#0B3951] mb-1"
                >
                  WhatsApp / Phone Number
                </label>
                <div
                  className={`flex rounded-lg bg-[#F0F9FF] border ${
                    errors.phone ? 'border-red-500' : 'border-[#E0F2FE] focus-within:border-[#1C8DC8]'
                  } overflow-hidden transition-all duration-200`}
                >
                  <select
                    aria-label="Country dial code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-transparent text-[11px] text-[#0B3951] py-2 pl-2 pr-1 outline-none border-r border-[#E0F2FE] cursor-pointer min-w-[74px]"
                  >
                    {dialCodeOptions.map((opt) => (
                      <option key={opt.dial} value={opt.dial}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id={`${fieldUid}-phone`}
                    type="tel"
                    autoComplete="tel"
                    placeholder="315 555-0100"
                    value={phone}
                    aria-invalid={Boolean(errors.phone)}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) {
                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated.phone;
                          return updated;
                        });
                      }
                    }}
                    className="w-full bg-transparent px-3 py-2 text-xs text-[#0B3951] outline-none placeholder-gray-400"
                  />
                </div>
                {errors.phone && (
                  <p className="text-[10px] text-red-500 mt-1 flex items-center space-x-1 font-semibold">
                    <AlertCircle size={11} />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Country & Course Selection Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="relative">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#0B3951] mb-1">
                  Country of Residence
                </label>
                <button
                  type="button"
                  aria-expanded={isCountryDropdownOpen}
                  onClick={() => {
                    setIsCountryDropdownOpen(!isCountryDropdownOpen);
                    setCountrySearchQuery('');
                  }}
                  className="w-full bg-[#F0F9FF] border border-[#E0F2FE] focus:border-[#1C8DC8] rounded-lg px-3 py-2 text-xs text-[#0B3951] outline-none transition-all cursor-pointer text-left flex items-center justify-between"
                >
                  <span className="flex items-center space-x-2 truncate">
                    <span>{ALL_COUNTRIES.find((c) => c.name === country)?.flag || '🌐'}</span>
                    <span className="truncate">{country}</span>
                  </span>
                  <ChevronDown
                    size={14}
                    className={`text-slate-400 shrink-0 transition-transform duration-200 ${isCountryDropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isCountryDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => {
                        setIsCountryDropdownOpen(false);
                        setCountrySearchQuery('');
                      }}
                    />
                    <div className="absolute left-0 mt-1 w-full bg-white border border-[#E0F2FE] rounded-lg shadow-xl py-2 z-50 overflow-hidden text-left">
                      <div className="px-3 pb-2 pt-1 border-b border-sky-50 mb-1">
                        <input
                          type="text"
                          placeholder="Search country..."
                          value={countrySearchQuery}
                          onChange={(e) => setCountrySearchQuery(e.target.value)}
                          className="w-full bg-[#F0F9FF] border border-[#E0F2FE] focus:border-[#1C8DC8] rounded-lg px-3 py-1.5 text-xs text-[#0B3951] outline-none transition-all placeholder:text-slate-400"
                          onClick={(e) => e.stopPropagation()}
                          autoFocus
                        />
                      </div>

                      <div className="max-h-48 overflow-y-auto">
                        {(() => {
                          const filtered = ALL_COUNTRIES.filter(
                            (c) =>
                              c.name.toLowerCase().includes(countrySearchQuery.toLowerCase()) ||
                              c.code.toLowerCase().includes(countrySearchQuery.toLowerCase())
                          );

                          if (filtered.length === 0) {
                            return (
                              <div className="text-center py-4 text-xs text-slate-400 font-medium font-sans">
                                No results found
                              </div>
                            );
                          }

                          return filtered.map((c) => (
                            <button
                              type="button"
                              key={`${c.code}-inquiry-search`}
                              onClick={() => {
                                setCountry(c.name);
                                setCountryCode(c.dial);
                                setIsCountryDropdownOpen(false);
                                setCountrySearchQuery('');
                              }}
                              className={`w-full text-left px-4 py-2 text-xs font-semibold flex items-center justify-between transition-colors ${
                                country === c.name
                                  ? 'bg-[#F0F9FF] text-[#1C8DC8]'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <span className="flex items-center space-x-2">
                                <span>{c.flag}</span>
                                <span>{c.name}</span>
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">{c.dial}</span>
                            </button>
                          ));
                        })()}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${fieldUid}-course`}
                  className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#0B3951] mb-1"
                >
                  Select Quran Course
                </label>
                <select
                  id={`${fieldUid}-course`}
                  value={courseInterest}
                  onChange={(e) => setCourseInterest(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-xs outline-none transition-all cursor-pointer bg-[#F0F9FF] text-[#0B3951] border-[#E0F2FE] focus:border-[#1C8DC8]"
                >
                  {COURSE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Teacher Gender Quick Selector */}
            <div>
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#0B3951] mb-1">
                Teacher Preference
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { value: 'any', label: 'Any Scholar' },
                    { value: 'female', label: 'Female Teacher' },
                    { value: 'male', label: 'Male Teacher' },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTeacherPreference(option.value)}
                    aria-pressed={teacherPreference === option.value}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      teacherPreference === option.value
                        ? 'bg-[#0B3951] text-white border-[#0B3951] shadow-sm'
                        : 'bg-[#F0F9FF] text-[#0B3951] border-[#E0F2FE] hover:border-[#1C8DC8]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Class Time (iOS Style Time Picker with Local Timezone) */}
            <IosTimePicker
              value={preferredTime}
              onChange={(newTime) => setPreferredTime(newTime)}
              label="Preferred Class Time"
              timezoneLabel={timezoneName || undefined}
            />

            {/* Requirements / Notes Area */}
            <div>
              <label
                htmlFor={`${fieldUid}-message`}
                className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#0B3951] mb-1"
              >
                Student&apos;s Age &amp; Learning Notes (Optional)
              </label>
              <textarea
                id={`${fieldUid}-message`}
                rows={2}
                placeholder="Share student age, current level, or preferred days..."
                value={message}
                onChange={(e) => {
                  handleMessageChange(e.target.value);
                  if (errors.message) {
                    setErrors((prev) => {
                      const updated = { ...prev };
                      delete updated.message;
                      return updated;
                    });
                  }
                }}
                className={`w-full bg-[#F0F9FF] border ${
                  errors.message ? 'border-red-500' : 'border-[#E0F2FE] focus:border-[#1C8DC8]'
                } rounded-lg px-3 py-2 text-xs text-[#0B3951] outline-none transition-all resize-y min-h-[72px] placeholder-gray-400`}
              />
              {lockedPrefix && (
                <span className="text-[10px] text-[#146299] font-bold uppercase tracking-wider mt-1 block">
                  Selected option is prefilled for our coordinator
                </span>
              )}
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full h-11 sm:h-12 bg-gradient-to-r from-[#1C8DC8] via-[#3D8DC3] to-[#146299] hover:from-[#146299] hover:to-[#1C8DC8] text-white font-display font-extrabold rounded-none uppercase tracking-wider text-[10px] sm:text-xs px-4 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-[0_12px_32px_rgba(28,141,200,0.22)] hover:shadow-[0_16px_40px_rgba(28,141,200,0.35)] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
            >
              {status === 'submitting' ? (
                <>
                  <Clock size={14} className="animate-spin" />
                  <span>Arranging Class Slots...</span>
                </>
              ) : (
                <span>Book 3-Day Free Trial Class</span>
              )}
            </button>

            <p className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1.5 pt-0.5">
              <ShieldCheck size={12} className="text-[#1C8DC8] shrink-0" />
              <span>100% Free 3-Day Trial • No Credit Card • Private 1-on-1 via Zoom/Meet</span>
            </p>
          </form>
        </div>
      )}
    </AnimatePresence>
  );

  if (isModalMode) {
    return renderFormContent();
  }

  const HeadingTag = asH1 ? 'h1' : 'h2';

  return (
    <section
      id={sectionId}
      className={
        sectionClassName ||
        'w-full lg:min-h-screen py-8 lg:py-12 bg-gradient-to-b from-white via-[#F0F9FF] to-white flex items-center justify-center overflow-hidden'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full">
          {/* Left Column: Context / Value Proposition & Trust Signals */}
          <div className="lg:col-span-5 h-full flex flex-col justify-center bg-[#0B3951] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M-50 80 C120 20, 220 180, 450 60" stroke="#1C8DC8" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                <path d="M-50 180 C100 120, 260 260, 450 140" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M-50 280 C140 200, 210 340, 450 240" stroke="#1C8DC8" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" />
                <circle cx="340" cy="70" r="110" stroke="white" strokeWidth="2" />
                <circle cx="60" cy="330" r="85" stroke="#1C8DC8" strokeWidth="2" />
              </svg>
            </div>

            <div className="relative z-10 my-auto space-y-6">
              <div className="relative inline-block">
                <svg
                  className="block lg:hidden absolute -bottom-2 sm:-bottom-3 left-0 w-full h-4 sm:h-5 text-[#1C8DC8] pointer-events-none -z-0"
                  viewBox="0 0 260 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M4 14C65 4 195 4 256 13" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
                <div className="block lg:hidden absolute -bottom-1 left-2 right-2 h-2 bg-gradient-to-r from-[#1C8DC8]/50 via-[#38AAE3]/70 to-[#1C8DC8]/50 rounded-full blur-[2px] -z-0" />

                <HeadingTag className="relative z-10 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-display font-extrabold text-white leading-tight tracking-tight">
                  {title}
                  <span className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#1C8DC8] font-black inline-block ml-0.5 leading-none">
                    .
                  </span>
                </HeadingTag>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-sky-100/95 font-medium pt-1">
                <li className="flex items-center gap-2.5">
                  <Check size={15} className="text-[#38AAE3] shrink-0 stroke-[3]" />
                  <span>3 full 1-on-1 trial classes free, no credit card needed</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={15} className="text-[#38AAE3] shrink-0 stroke-[3]" />
                  <span>Verified male &amp; female scholars fluent in English</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={15} className="text-[#38AAE3] shrink-0 stroke-[3]" />
                  <span>After-school &amp; weekend slots for US, UK &amp; Canada</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={15} className="text-[#38AAE3] shrink-0 stroke-[3]" />
                  <span>WhatsApp &amp; email scheduling response within 24 hours</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Compact Form */}
          <div className="lg:col-span-7 h-full bg-white rounded-2xl sm:rounded-3xl border border-[#E0F2FE] p-4 sm:p-6 shadow-xl flex flex-col justify-center">
            {renderFormContent()}
          </div>
        </div>
      </div>
    </section>
  );
}
