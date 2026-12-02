import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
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
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    topic: 'Stay & Room Availability',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  useEffect(() => {
    if (!selectedRoomRequest) return;
    setValues((prev) => ({
      ...prev,
      topic: 'Stay & Room Availability',
      message: `I would like to enquire about availability and rates for ${selectedRoomRequest.title}.`,
    }));
    setSubmitted(null);
  }, [selectedRoomRequest]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const digitsOnly = data.phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (!data.message.trim() || data.message.trim().length < 8) {
      nextErrors.message = 'Please include your preferred stay dates or enquiry details.';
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
    <section id="contact" className="relative bg-[#060913] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
              Contact &amp; Reservations Desk
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#F5F1E8] [text-wrap:balance]">
              Connect Directly With Hotel K Villa
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#C9C3B8]">
              Reach our reception desk directly by telephone or WhatsApp for immediate tariff
              confirmation, room availability, and arrival guidance.
            </p>

            <div className="mt-9 space-y-6 border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF6A]/35 bg-[#0B1120] text-[#D4AF6A]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#D4AF6A]">Telephone</p>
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
                  <p className="text-xs font-medium text-[#D4AF6A]">WhatsApp Desk</p>
                  <a
                    href={HOTEL_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-semibold text-[#F5F1E8] underline decoration-[#D4AF6A]/60 underline-offset-4 transition-colors hover:text-[#E6C98F]"
                  >
                    Chat on WhatsApp ({HOTEL_INFO.phoneDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF6A]/35 bg-[#0B1120] text-[#D4AF6A]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#D4AF6A]">Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#C9C3B8]">
                    {HOTEL_INFO.address}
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
                  Enquiry Ready for Hotel K Villa
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#C9C3B8] sm:text-base">
                  Thank you, <span className="font-semibold text-[#F5F1E8]">{submitted.name}</span>.
                  Your enquiry details have been validated. For immediate desk response, dispatch
                  this enquiry directly on WhatsApp or call {HOTEL_INFO.phoneDisplay}.
                </p>

                <div className="mt-6 w-full border border-white/10 bg-[#060913] p-5 text-sm text-[#D8D3C8] space-y-1.5">
                  <p>
                    <span className="text-[#D4AF6A]">Contact:</span>{' '}
                    <span className="tabular-nums">{submitted.phone}</span>
                  </p>
                  <p>
                    <span className="text-[#D4AF6A]">Topic:</span> {submitted.topic}
                  </p>
                  <p>
                    <span className="text-[#D4AF6A]">Message:</span> {submitted.message}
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
                    <span>Send via WhatsApp Now</span>
                  </a>
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#D4AF6A]/45 px-5 py-3 text-sm font-medium text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF6A]" />
                    <span>Call Front Desk</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setValues({
                        name: '',
                        phone: '',
                        email: '',
                        topic: 'Stay & Room Availability',
                        message: '',
                      });
                    }}
                    className="min-h-[46px] px-3 text-sm font-medium text-[#B8C0D0] underline underline-offset-4 hover:text-[#F5F1E8]"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#F5F1E8]">
                    Send a Stay Enquiry
                  </h3>
                  <p className="mt-1 text-xs text-[#B8C0D0]">
                    Fields marked with * are required so our desk can respond promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-medium text-[#E5DFD3]"
                    >
                      Full Name *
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
                      placeholder="Your full name"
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
                      Phone / WhatsApp Number *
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
                      placeholder="+91 98XXX XXXXX"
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
                      Email Address (Optional)
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="name@example.com"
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
                      Enquiry Subject
                    </label>
                    <select
                      id="enquiry-topic"
                      value={values.topic}
                      onChange={(e) => setValues({ ...values, topic: e.target.value })}
                      className="mt-2 min-h-[44px] w-full border border-white/15 bg-[#060913] px-4 py-2.5 text-sm text-[#F5F1E8] focus:border-[#D4AF6A] focus:outline-none"
                    >
                      <option value="Stay & Room Availability">Stay &amp; Room Availability</option>
                      <option value="Corporate & Business Travel">Corporate &amp; Business Travel</option>
                      <option value="Directions & Arrival Support">Directions &amp; Arrival Support</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-medium text-[#E5DFD3]"
                  >
                    Preferred Dates, Guests &amp; Notes *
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
                    placeholder="Share your preferred check-in dates, number of guests, or any questions..."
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
                    <span>Submit Stay Enquiry</span>
                  </button>

                  <span className="text-xs text-[#B8C0D0]">
                    Or call directly:{' '}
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
