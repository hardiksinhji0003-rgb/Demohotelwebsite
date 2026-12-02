import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTEL_INFO } from '../data/hotelData';

interface ContactSectionProps {
  selectedRoomRequest: { title: string; timestamp: number } | null;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ selectedRoomRequest }: ContactSectionProps) {
  const { t } = useLanguage();

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    topic: t.contact.topics.availability,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      topic: t.contact.topics.availability,
    }));
  }, [t.contact.topics.availability]);

  useEffect(() => {
    if (!selectedRoomRequest) return;
    setValues((prev) => ({
      ...prev,
      topic: t.contact.topics.availability,
      message: `${t.contact.roomPrefillPrefix} ${selectedRoomRequest.title}.`,
    }));
    setSubmitted(null);
  }, [selectedRoomRequest, t.contact.roomPrefillPrefix, t.contact.topics.availability]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = t.contact.errors.name;
    }
    const digitsOnly = data.phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = t.contact.errors.phone;
    }
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = t.contact.errors.email;
    }
    if (!data.message.trim() || data.message.trim().length < 8) {
      nextErrors.message = t.contact.errors.message;
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted({ ...values });
  };

  const buildWhatsAppSummaryUrl = (data: FormValues) => {
    const text = [
      `Hello Hotel K Villa,`,
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : null,
      `Topic: ${data.topic}`,
      `Enquiry: ${data.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="section-optimize relative bg-[#060913] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
              {t.contact.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.95rem)] font-semibold leading-[1.18] text-[#F5F1E8] [text-wrap:balance]">
              {t.contact.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#C9C3B8]">
              {t.contact.subtitle}
            </p>

            <div className="mt-9 space-y-6 border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF6A]/35 bg-[#0B1120] text-[#D4AF6A]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#D4AF6A]">
                    {t.contact.telephoneLabel}
                  </p>
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="mt-1 inline-block font-serif text-2xl font-semibold tabular-nums text-[#F5F1E8] transition-colors hover:text-[#E6C98F]"
                  >
                    {HOTEL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF6A]/35 bg-[#0B1120] text-[#D4AF6A]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#D4AF6A]">
                    {t.contact.whatsappDeskLabel}
                  </p>
                  <a
                    href={HOTEL_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-semibold text-[#F5F1E8] underline decoration-[#D4AF6A]/60 underline-offset-4 transition-colors hover:text-[#E6C98F]"
                  >
                    {t.contact.chatWhatsapp} ({HOTEL_INFO.phoneDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF6A]/35 bg-[#0B1120] text-[#D4AF6A]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#D4AF6A]">
                    {t.contact.addressLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#C9C3B8]">
                    {t.location.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Stay Enquiry Form */}
          <div className="border border-[#D4AF6A]/25 bg-[#0B1120] p-7 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div role="status" className="flex flex-col items-start py-4">
                <div className="flex h-12 w-12 items-center justify-center border border-[#D4AF6A]/50 bg-[#060913] text-[#D4AF6A]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-3xl font-semibold text-[#F5F1E8]">
                  {t.contact.success.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#C9C3B8] sm:text-base">
                  {t.contact.success.thankYouPrefix}{' '}
                  <span className="font-semibold text-[#F5F1E8]">{submitted.name}</span>.{' '}
                  {t.contact.success.thankYouSuffix}
                </p>

                <div className="mt-6 w-full border border-white/10 bg-[#060913] p-5 text-sm text-[#D8D3C8] space-y-1.5">
                  <p>
                    <span className="text-[#D4AF6A]">{t.contact.success.contactField}</span>{' '}
                    <span className="tabular-nums">{submitted.phone}</span>
                  </p>
                  <p>
                    <span className="text-[#D4AF6A]">{t.contact.success.topicField}</span>{' '}
                    {submitted.topic}
                  </p>
                  <p>
                    <span className="text-[#D4AF6A]">{t.contact.success.messageField}</span>{' '}
                    {submitted.message}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppSummaryUrl(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#060913] transition-colors hover:bg-[#E6C98F] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.contact.success.sendWhatsappBtn}</span>
                  </a>
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#D4AF6A]/45 px-5 py-3 text-sm font-medium text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF6A]" />
                    <span>{t.contact.success.callDeskBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setValues({
                        name: '',
                        phone: '',
                        email: '',
                        topic: t.contact.topics.availability,
                        message: '',
                      });
                    }}
                    className="min-h-[46px] px-3 text-sm font-medium text-[#B8C0D0] underline underline-offset-4 hover:text-[#F5F1E8]"
                  >
                    {t.contact.success.newEnquiryBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#F5F1E8]">
                    {t.contact.formTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#B8C0D0]">
                    {t.contact.requiredNote}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-medium text-[#E5DFD3]"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues({ ...values, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder={t.contact.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 min-h-[44px] w-full border border-white/15 bg-[#060913] px-4 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#7E8799] focus:border-[#D4AF6A] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2B8B5]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-medium text-[#E5DFD3]"
                    >
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues({ ...values, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder={t.contact.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-2 min-h-[44px] w-full border border-white/15 bg-[#060913] px-4 py-2.5 text-sm tabular-nums text-[#F5F1E8] placeholder:text-[#7E8799] focus:border-[#D4AF6A] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2B8B5]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-medium text-[#E5DFD3]"
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder={t.contact.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 min-h-[44px] w-full border border-white/15 bg-[#060913] px-4 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#7E8799] focus:border-[#D4AF6A] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2B8B5]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-topic"
                      className="block text-xs font-medium text-[#E5DFD3]"
                    >
                      {t.contact.topicLabel}
                    </label>
                    <select
                      id="enquiry-topic"
                      value={values.topic}
                      onChange={(e) => setValues({ ...values, topic: e.target.value })}
                      className="mt-2 min-h-[44px] w-full border border-white/15 bg-[#060913] px-4 py-2.5 text-sm text-[#F5F1E8] focus:border-[#D4AF6A] focus:outline-none"
                    >
                      <option value={t.contact.topics.availability}>
                        {t.contact.topics.availability}
                      </option>
                      <option value={t.contact.topics.corporate}>
                        {t.contact.topics.corporate}
                      </option>
                      <option value={t.contact.topics.directions}>
                        {t.contact.topics.directions}
                      </option>
                      <option value={t.contact.topics.general}>
                        {t.contact.topics.general}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-medium text-[#E5DFD3]"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues({ ...values, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder={t.contact.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 w-full border border-white/15 bg-[#060913] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#7E8799] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-[#F2B8B5]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-[#D4AF6A] px-7 py-3 text-sm font-semibold text-[#060913] transition-colors duration-200 hover:bg-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C98F] whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4" />
                    <span>{t.contact.submitBtn}</span>
                  </button>

                  <span className="text-xs text-[#B8C0D0]">
                    {t.contact.orCallDirectly}{' '}
                    <a
                      href={HOTEL_INFO.phoneHref}
                      className="font-semibold tabular-nums text-[#E6C98F] hover:underline"
                    >
                      {HOTEL_INFO.phoneDisplay}
                    </a>
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
