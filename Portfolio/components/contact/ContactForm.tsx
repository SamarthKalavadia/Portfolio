"use client";

import { useState } from "react";
import { personalData } from "@/data/personal";
import { Send, Copy, Check, Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(personalData.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Hi Samarth,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
      );
      window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;
    }, 600);
  };

  return (
    <div className="w-full max-w-xl mx-auto rounded-3xl p-6 sm:p-8 bg-surface/80 border border-white/10 backdrop-blur-2xl shadow-2xl shadow-black/80">
      {/* Contact Quick Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-left">
        {/* Email Copy Pill */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] border border-white/5">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-primary-dark">
              Email
            </span>
            <span className="text-xs font-mono text-white truncate max-w-[150px] sm:max-w-[180px] select-all">
              {personalData.email}
            </span>
          </div>

          <button
            onClick={copyEmail}
            className="flex items-center gap-1 p-1.5 rounded-lg bg-white/5 hover:bg-accent-cyan/15 text-primary-muted hover:text-accent-cyan border border-white/10 hover:border-accent-cyan/30 text-[10px] font-mono transition-colors shrink-0"
            aria-label="Copy email"
          >
            {copiedEmail ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Phone Copy Pill */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] border border-white/5">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-primary-dark">
              Phone
            </span>
            <a
              href={`tel:${personalData.phone}`}
              className="text-xs font-mono text-white hover:text-accent-cyan transition-colors"
            >
              +91 {personalData.phone}
            </a>
          </div>

          <button
            onClick={copyPhone}
            className="flex items-center gap-1 p-1.5 rounded-lg bg-white/5 hover:bg-accent-cyan/15 text-primary-muted hover:text-accent-cyan border border-white/10 hover:border-accent-cyan/30 text-[10px] font-mono transition-colors shrink-0"
            aria-label="Copy phone"
          >
            {copiedPhone ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Location Bar */}
      <div className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs font-mono text-primary-muted mb-6">
        <MapPin className="w-3.5 h-3.5 text-accent-cyan" />
        <span>{personalData.location}</span>
        <span className="text-white/20">•</span>
        <span>CSPIT, CHARUSAT (Expected 2028)</span>
      </div>

      {submitted ? (
        <div className="py-12 text-center space-y-3 animate-in fade-in">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2">
            <Check className="w-6 h-6" />
          </div>
          <h4 className="text-xl font-bold text-white">Opening Email Client...</h4>
          <p className="text-xs sm:text-sm text-primary-muted max-w-xs mx-auto">
            Your message has been formatted. If your email app did not open, reach out directly at{" "}
            <span className="text-accent-cyan">{personalData.email}</span>.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-xs text-primary-muted hover:text-white underline pt-2"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-mono uppercase tracking-wider text-primary-dark mb-1.5"
            >
              Your Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Elon Musk or Jane Doe"
              className="w-full px-4 py-3 rounded-xl bg-surface-elevated/70 border border-white/10 text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-accent-cyan transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-mono uppercase tracking-wider text-primary-dark mb-1.5"
            >
              Your Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="jane@company.com"
              className="w-full px-4 py-3 rounded-xl bg-surface-elevated/70 border border-white/10 text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-accent-cyan transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-mono uppercase tracking-wider text-primary-dark mb-1.5"
            >
              Project or Opportunity Details
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell me about your mobile app project, software opportunity, or collaboration..."
              className="w-full px-4 py-3 rounded-xl bg-surface-elevated/70 border border-white/10 text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-accent-cyan transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-xl bg-white hover:bg-accent-cyan text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-white/10 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Preparing...</span>
            ) : (
              <>
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
