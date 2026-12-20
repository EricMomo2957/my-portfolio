"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send, Check, Copy, ExternalLink, MessageSquare } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

interface ContactItemProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
  onCopy?: () => void;
  copied?: boolean;
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send form data via Web3Forms free email dispatch API
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "e44d3208-d2e8-4b7c-86e5-22d71391d4e0",
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Form Message",
          message: formData.message,
          to: "momoe2957@gmail.com"
        })
      });

      if (!res.ok) {
        window.location.href = `mailto:momoe2957@gmail.com?subject=${encodeURIComponent(formData.subject || "Portfolio Inquiry")}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
      }
    } catch {
      window.location.href = `mailto:momoe2957@gmail.com?subject=${encodeURIComponent(formData.subject || "Portfolio Inquiry")}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="w-full bg-[#eef1f5]/90 dark:bg-[#060e0a]/90 focus:outline-none relative"
    >
      {/* Copy Toast Notification Banner */}
      {copiedField && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-24 sm:bottom-8 z-50 bg-[#141923] dark:bg-[#2ecc71] text-white dark:text-slate-950 px-5 py-3 rounded-lg font-bold text-xs shadow-2xl flex items-center justify-center gap-2.5 border border-white/10 text-center">
          <Check size={16} className="shrink-0" />
          <span>Copied {copiedField === "email" ? "momoe2957@gmail.com" : "+63 935 273 7624"} to clipboard!</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Clean Modern Architectural Contact Panel */}
          <div className="lg:col-span-5 rounded-xl p-7 sm:p-8 bg-white dark:bg-[#0b1611] text-[#141923] dark:text-slate-100 border border-slate-200/90 dark:border-white/10 border-t-2 border-t-[#2563eb] dark:border-t-[#2ecc71] shadow-xs flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <p className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#2563eb] dark:text-[#2ecc71]">
                  Direct Contact
                </p>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#141923] dark:text-white">
                  Get In Touch
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Have a project in mind, a Design Associate opportunity, or just want to say hi? Feel free to reach out. I&apos;m always open to discussing new software engineering roles.
                </p>
              </div>

              {/* Contact Items */}
              <div className="space-y-3">
                <ContactItem
                  icon={<Mail size={18} />}
                  title="Email"
                  value="momoe2957@gmail.com"
                  href="mailto:momoe2957@gmail.com"
                  onCopy={() => handleCopy("momoe2957@gmail.com", "email")}
                  copied={copiedField === "email"}
                />
                <ContactItem
                  icon={<Phone size={18} />}
                  title="Phone"
                  value="+63 935 273 7624"
                  href="tel:+639352737624"
                  onCopy={() => handleCopy("+639352737624", "phone")}
                  copied={copiedField === "phone"}
                />
                <ContactItem
                  icon={<MapPin size={18} />}
                  title="Location"
                  value="Cebu City, Philippines"
                />
              </div>
            </div>

            <div className="space-y-5 pt-5 border-t border-slate-200/80 dark:border-white/10">
              {/* Social Profiles */}
              <div className="space-y-2.5">
                <p className="text-slate-500 dark:text-slate-400 text-[10px] font-mono font-bold uppercase tracking-[0.2em]">
                  Connect Online
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://github.com/EricMomo2957"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#f8f9fb] hover:border-[#2563eb]/50 hover:text-[#2563eb] dark:bg-white/5 dark:hover:bg-white/10 dark:hover:text-[#2ecc71] border border-slate-200/90 dark:border-white/10 px-3.5 py-2 rounded-md text-xs font-bold text-[#141923] dark:text-white transition-all"
                  >
                    <FaGithub size={14} /> GitHub (@EricMomo2957) <ExternalLink size={11} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/eric-dominic-momo-4629373a2/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#f8f9fb] hover:border-[#2563eb]/50 hover:text-[#2563eb] dark:bg-white/5 dark:hover:bg-white/10 dark:hover:text-[#2ecc71] border border-slate-200/90 dark:border-white/10 px-3.5 py-2 rounded-md text-xs font-bold text-[#141923] dark:text-white transition-all"
                  >
                    <FaLinkedin size={14} /> LinkedIn <ExternalLink size={11} />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#f8f9fb] hover:border-[#2563eb]/50 hover:text-[#2563eb] dark:bg-white/5 dark:hover:bg-white/10 dark:hover:text-[#2ecc71] border border-slate-200/90 dark:border-white/10 px-3.5 py-2 rounded-md text-xs font-bold text-[#141923] dark:text-white transition-all"
                  >
                    <FaTwitter size={14} /> Twitter <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              {/* Availability Status */}
              <div className="p-4 rounded-lg bg-[#eef3fc]/80 dark:bg-[#2ecc71]/10 border border-[#2563eb]/20 dark:border-[#2ecc71]/25">
                <p className="text-[#2563eb] dark:text-[#2ecc71] text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-1.5">
                  Current Status
                </p>
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563eb] dark:bg-[#2ecc71] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2563eb] dark:bg-[#2ecc71]" />
                  </span>
                  <span className="text-[#141923] dark:text-white text-xs sm:text-sm font-semibold">
                    Available for Design Associate &amp; Developer Positions
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Architectural Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="h-full bg-white dark:bg-[#0b1611] p-7 sm:p-9 rounded-xl border border-slate-200/90 dark:border-white/10 shadow-xs flex flex-col justify-between space-y-6"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-2.5 border-b border-slate-200 dark:border-white/10 pb-4">
                  <MessageSquare className="text-[#2563eb] dark:text-[#2ecc71]" size={19} />
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#141923] dark:text-white tracking-tight">
                    Send Me a Message
                  </h3>
                </div>

                {submitted && (
                  <div className="p-4 rounded-lg bg-[#2563eb]/10 dark:bg-[#2ecc71]/10 border border-[#2563eb]/30 dark:border-[#2ecc71]/40 text-[#2563eb] dark:text-[#2ecc71] text-xs font-bold flex items-center gap-2">
                    <Check size={16} /> Thank you! Your message has been sent successfully. I will get back to you soon.
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name || ""}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-white dark:bg-[#060e0a] border border-slate-300/90 dark:border-white/10 rounded-md p-3.5 text-sm text-[#141923] dark:text-white focus:border-[#2563eb] dark:focus:border-[#2ecc71] focus:ring-2 focus:ring-[#2563eb]/15 dark:focus:ring-[#2ecc71]/20 transition-all outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email || ""}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-white dark:bg-[#060e0a] border border-slate-300/90 dark:border-white/10 rounded-md p-3.5 text-sm text-[#141923] dark:text-white focus:border-[#2563eb] dark:focus:border-[#2ecc71] focus:ring-2 focus:ring-[#2563eb]/15 dark:focus:ring-[#2ecc71]/20 transition-all outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject || ""}
                    onChange={handleChange}
                    placeholder="Design Associate Opportunity / Inquiry"
                    className="w-full bg-white dark:bg-[#060e0a] border border-slate-300/90 dark:border-white/10 rounded-md p-3.5 text-sm text-[#141923] dark:text-white focus:border-[#2563eb] dark:focus:border-[#2ecc71] focus:ring-2 focus:ring-[#2563eb]/15 dark:focus:ring-[#2ecc71]/20 transition-all outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message || ""}
                    onChange={handleChange}
                    placeholder="Hi Dominic, I'd like to discuss an opportunity..."
                    rows={5}
                    className="w-full bg-white dark:bg-[#060e0a] border border-slate-300/90 dark:border-white/10 rounded-md p-3.5 text-sm text-[#141923] dark:text-white focus:border-[#2563eb] dark:focus:border-[#2ecc71] focus:ring-2 focus:ring-[#2563eb]/15 dark:focus:ring-[#2ecc71]/20 transition-all outline-none resize-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white dark:bg-[#2ecc71] dark:hover:bg-[#27ae60] dark:text-slate-950 py-3.5 rounded-md font-bold uppercase tracking-[0.14em] text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-md shadow-blue-600/20 dark:shadow-[#2ecc71]/20 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? "Sending Message..." : "Send Message"}
                <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, title, value, href, onCopy, copied }: ContactItemProps) {
  return (
    <div className="flex items-center justify-between p-3.5 rounded-lg bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10 hover:border-[#2563eb]/40 dark:hover:border-[#2ecc71]/40 transition-colors">
      <div className="flex items-center gap-3 min-w-0">
        <div className="p-2 rounded-md bg-[#eef3fc] dark:bg-white/5 text-[#2563eb] dark:text-[#2ecc71] shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-[9px] text-slate-500 dark:text-slate-400 font-mono font-bold uppercase tracking-[0.18em]">
            {title}
          </p>
          {href ? (
            <a
              href={href}
              className="text-[#141923] dark:text-white font-semibold text-xs sm:text-sm hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors truncate block"
            >
              {value}
            </a>
          ) : (
            <p className="text-[#141923] dark:text-white font-semibold text-xs sm:text-sm truncate">{value}</p>
          )}
        </div>
      </div>

      {onCopy && (
        <button
          onClick={onCopy}
          title={`Copy ${title}`}
          aria-label={`Copy ${title}`}
          className="p-2 text-slate-500 hover:text-[#2563eb] dark:text-slate-400 dark:hover:text-[#2ecc71] transition-colors cursor-pointer shrink-0"
        >
          {copied ? <Check size={15} className="text-[#2563eb] dark:text-[#2ecc71]" /> : <Copy size={15} />}
        </button>
      )}
    </div>
  );
}
