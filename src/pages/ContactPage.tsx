import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { scheduleCallUrl, hasBookingLink, FORMSPREE_ENDPOINT, hasFormspreeEndpoint } from "../data/site";
import { Mail, MapPin, Linkedin, Calendar, Phone, ArrowRight, CheckCircle2 } from "lucide-react";

type Page = 'home' | 'about' | 'leadership' | 'board' | 'speaking' | 'contact' | 'insights' | 'blog';

interface ContactPageProps {
  onNavigate: (page: Page) => void;
}

const inquiryTypes = [
  { id: "board", label: "Board Opportunities" },
  { id: "speaking", label: "Speaking Engagements" },
  { id: "advisory", label: "Strategic Advisory" },
  { id: "media", label: "Media Interviews" },
  { id: "collaboration", label: "Professional Collaborations" },
];

export default function ContactPage({ }: ContactPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedInquiry, setSelectedInquiry] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  });

  const fieldClass =
    "w-full px-4 py-3.5 rounded-xl bg-[#07182B]/70 border border-[#EACF95]/15 text-[#F4EFE6] placeholder:text-[#B2BDCA]/80 focus:outline-none focus:border-[#CDA65C] focus:ring-2 focus:ring-[#CDA65C]/25 transition-all duration-200";
  const labelClass =
    "block text-[11px] font-medium uppercase tracking-[0.18em] text-[#EACF95]/85 mb-2";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const missing: string[] = [];
    if (!formData.name.trim()) missing.push("your name");
    if (!formData.email.trim()) missing.push("your email address");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) missing.push("a valid email address");
    if (!formData.message.trim()) missing.push("a short message");
    if (missing.length > 0) {
      setFormError(`Please add ${missing.join(", ")} before you send.`);
      return;
    }
    if (!hasFormspreeEndpoint) {
      setFormError("The form is not connected yet. Please email christie@smic360.com in the meantime.");
      return;
    }
    setFormError("");
    setSending(true);
    const typeLabel = inquiryTypes.find((t) => t.id === selectedInquiry)?.label || "General inquiry";
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          organization: formData.organization.trim(),
          inquiryType: typeLabel,
          message: formData.message.trim(),
          _subject: `Inquiry — ${typeLabel}`,
        }),
      });
      if (!response.ok) throw new Error(`Formspree error ${response.status}`);
      setSent(true);
      setFormData({ name: "", email: "", organization: "", message: "" });
    } catch {
      setFormError("Your message did not send. Please try again, or email christie@smic360.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main id="main-content" className="pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#07182B] text-[#F4EFE6]">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/background-pattern.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top opacity-[0.07]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 70% at 80% 30%, rgba(205,166,92,0.18), transparent 65%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07182B]/60 via-[#07182B]/70 to-[#07182B]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-14 pb-14 lg:pt-20 lg:pb-20">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#EACF95]/25 bg-[#0D2942]/70 px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#CDA65C]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#EACF95] font-medium">Get in touch</span>
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#F4EFE6] tracking-tight mb-5 max-w-3xl">
            Contact
          </h1>
          <p className="text-[#B2BDCA] text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
            Board opportunities, speaking engagements, strategic advisory and media requests. I usually reply within 48 hours.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#B2BDCA] tracking-wide">
            <span>christie@smic360.com</span>
            <span className="w-1 h-1 rounded-full bg-[#CDA65C]" aria-hidden="true" />
            <span>Accra, Ghana</span>
          </div>
        </div>
        <div className="relative h-px bg-gradient-to-r from-transparent via-[#EACF95]/25 to-transparent" />
      </section>

      {/* Page introduction */}
      <section className="relative py-16 lg:py-20 xl:py-24 bg-[#F4EFE6]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="rounded-2xl border border-white/20 bg-[#07182B] shadow-2xl shadow-black/10 p-7 sm:p-10 lg:p-14">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-[#CDA65C] text-sm uppercase tracking-widest mb-4 font-semibold">
                  Connect
                </p>
                <h2 className="text-4xl lg:text-5xl font-serif text-white mb-6">
                  Let's Connect
                </h2>
                <p className="text-white/70 text-lg leading-relaxed">
                  Whether you are exploring board opportunities, speaking engagements,
                  strategic collaborations, or professional conversations, I welcome the
                  opportunity to connect.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-7 lg:p-8 max-w-sm">
                <p className="text-[#CDA65C] uppercase tracking-[0.18em] text-xs font-semibold mb-4">
                  Areas of Inquiry
                </p>
                <ul className="space-y-2 text-white/70 text-sm leading-relaxed">
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#CDA65C]/40 flex-shrink-0" />
                    Board Opportunities
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#CDA65C]/40 flex-shrink-0" />
                    Speaking Engagements
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#CDA65C]/40 flex-shrink-0" />
                    Strategic Advisory
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#CDA65C]/40 flex-shrink-0" />
                    Media Interviews
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#CDA65C]/40 flex-shrink-0" />
                    Professional Collaborations
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-form" ref={ref} className="py-16 lg:py-20 xl:py-24 bg-[#04111F] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #CDA65C 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-[1.5rem] border border-[#EACF95]/20 bg-[#0D2942] p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/20">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-8 bg-[#CDA65C]" aria-hidden="true" />
                  <p className="text-[#EACF95] text-[11px] uppercase tracking-[0.24em] font-medium">Inquiry Form</p>
                </div>
                <h2 className="text-3xl lg:text-4xl font-serif text-[#F4EFE6] mb-2">
                  Tell me about your plans
                </h2>
                <p className="text-[#B2BDCA] text-sm leading-relaxed mb-8">
                  Fill in the details below. I usually reply within 48 hours.
                </p>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-2xl border border-[#CDA65C]/40 bg-[#07182B]/60 p-7 text-center"
                    role="status"
                  >
                    <CheckCircle2 className="mx-auto text-[#EACF95] mb-3" size={34} />
                    <h3 className="font-serif text-2xl text-[#F4EFE6] mb-2">Thank you. Your message is sent.</h3>
                    <p className="text-sm text-[#B2BDCA] leading-relaxed mb-5">
                      Your message reached Christiana's team. She will reply to your email address, usually within 48 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="text-sm text-[#EACF95] underline underline-offset-4 hover:text-[#F6E7C8] transition-colors"
                    >
                      Back to the form
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Inquiry Type */}
                    <fieldset>
                      <legend className={labelClass}>Inquiry Type</legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {inquiryTypes.map((type) => {
                          const selected = selectedInquiry === type.id;
                          return (
                            <button
                              key={type.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setSelectedInquiry(type.id)}
                              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left border transition-all duration-200 ${
                                selected
                                  ? "bg-[#CDA65C] border-[#CDA65C] text-[#07182B] shadow-lg shadow-[#CDA65C]/20"
                                  : "bg-[#07182B]/60 border-[#EACF95]/15 text-[#F4EFE6]/80 hover:border-[#CDA65C]/50 hover:text-[#F4EFE6]"
                              }`}
                            >
                              <span>{type.label}</span>
                              <span
                                aria-hidden="true"
                                className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                                  selected ? "border-[#07182B]" : "border-[#EACF95]/35"
                                }`}
                              >
                                {selected && <span className="w-2 h-2 rounded-full bg-[#07182B]" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className={labelClass}>
                          Full Name <span className="text-[#CDA65C]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={fieldClass}
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className={labelClass}>
                          Email Address <span className="text-[#CDA65C]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={fieldClass}
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-org" className={labelClass}>
                        Organization <span className="text-[#B2BDCA] normal-case tracking-normal font-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        autoComplete="organization"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className={fieldClass}
                        placeholder="Your organization"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className={labelClass}>
                        Message <span className="text-[#CDA65C]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={5}
                        aria-describedby={formError ? "contact-form-error" : undefined}
                        className={`${fieldClass} resize-y`}
                        placeholder="Tell me about your inquiry..."
                        required
                      />
                    </div>

                    {formError && (
                      <p id="contact-form-error" role="alert" className="rounded-xl border border-[#F6E7C8]/40 bg-[#F6E7C8]/10 px-4 py-3 text-sm text-[#F6E7C8]">
                        {formError}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={sending}
                      aria-busy={sending}
                      whileHover={sending ? undefined : { y: -2 }}
                      whileTap={sending ? undefined : { scale: 0.99 }}
                      className="w-full py-4 px-6 rounded-full bg-[#CDA65C] text-[#07182B] font-semibold text-sm tracking-wide hover:bg-[#EACF95] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#CDA65C]/20 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {sending ? "Sending..." : "Send inquiry"}
                      <ArrowRight size={17} />
                    </motion.button>

                    <p className="text-center text-[11px] text-[#B2BDCA] tracking-wide">
                      Sent securely with Formspree · christie@smic360.com
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="rounded-[1.5rem] border border-[#EACF95]/20 bg-[#0D2942] p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/20">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-8 bg-[#CDA65C]" aria-hidden="true" />
                  <p className="text-[#EACF95] text-[11px] uppercase tracking-[0.24em] font-medium">Direct lines</p>
                </div>
                <h2 className="text-3xl lg:text-4xl font-serif text-[#F4EFE6] mb-2">
                  Connect with the Team
                </h2>
                <p className="text-[#B2BDCA] text-sm leading-relaxed mb-8">
                  Prefer to reach out directly? Use any of these.
                </p>

                <div className="space-y-3 mb-8">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=christie%40smic360.com&su=Hello%20Christiana"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-xl bg-[#07182B]/70 border border-[#EACF95]/15 px-4 py-4 hover:border-[#CDA65C]/50 transition-colors group"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#CDA65C]/10 border border-[#EACF95]/15 flex items-center justify-center flex-shrink-0">
                      <Mail className="text-[#EACF95]" size={19} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#EACF95]/85 mb-0.5">Email</span>
                      <span className="block text-[#F4EFE6] text-sm sm:text-base truncate group-hover:text-[#EACF95] transition-colors">christie@smic360.com</span>
                    </span>
                  </a>

                  <a
                    href="https://wa.me/233244783099?text=Hello%20Christiana%2C%20I%27d%20like%20to%20connect%20with%20you."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-xl bg-[#07182B]/70 border border-[#EACF95]/15 px-4 py-4 hover:border-[#CDA65C]/50 transition-colors group"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#CDA65C]/10 border border-[#EACF95]/15 flex items-center justify-center flex-shrink-0">
                      <Phone className="text-[#EACF95]" size={19} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#EACF95]/85 mb-0.5">Phone · WhatsApp</span>
                      <span className="block text-[#F4EFE6] text-sm sm:text-base group-hover:text-[#EACF95] transition-colors">+233 24 478 3099</span>
                    </span>
                  </a>

                  <div className="flex items-center gap-4 rounded-xl bg-[#07182B]/70 border border-[#EACF95]/15 px-4 py-4">
                    <span className="w-11 h-11 rounded-xl bg-[#CDA65C]/10 border border-[#EACF95]/15 flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-[#EACF95]" size={19} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#EACF95]/85 mb-0.5">Location</span>
                      <span className="block text-[#F4EFE6] text-sm sm:text-base">Accra, Ghana</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.a
                    href="https://www.linkedin.com/in/christiana-okyere-1a264a17/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                    className="flex-1 py-3.5 px-6 bg-[#07182B]/70 text-[#F4EFE6] text-sm font-semibold tracking-wide rounded-full border border-[#EACF95]/25 flex items-center justify-center gap-2 hover:border-[#CDA65C]/60 hover:text-[#EACF95] transition-colors"
                  >
                    <Linkedin size={18} />
                    LinkedIn
                  </motion.a>
                  <motion.a
                    href={scheduleCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                    className="flex-1 py-3.5 px-6 bg-[#CDA65C] text-[#07182B] text-sm font-semibold tracking-wide rounded-full flex items-center justify-center gap-2 hover:bg-[#EACF95] transition-colors shadow-lg shadow-[#CDA65C]/20"
                  >
                    <Calendar size={18} />
                    Schedule Call
                  </motion.a>
                </div>
                <p className="text-center text-[11px] text-[#B2BDCA] tracking-wide mt-4">
                  {hasBookingLink ? "Opens the booking calendar in a new tab." : "Opens Gmail with a ready request for a call."}
                </p>

                <div className="mt-8 rounded-2xl overflow-hidden border border-[#EACF95]/20">
                  <img
                    src="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1781390574/1781390096350-019ec31f-2e91-7e91-aee6-06b8e0a27896_difmdk.png"
                    alt="Christiana team contact"
                    width={1024}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}