import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  GitBranch,
  Briefcase,
  Check,
  Copy,
  Send,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { usePersonalInfo } from '../../data/portfolio';
import { cn } from '../../utils/cn';
import { useTranslation } from '../../i18n';

const subjectLabels: Record<string, string> = {
  project: 'Project Inquiry',
  freelance: 'Freelance Work',
  collaboration: 'Collaboration',
  job: 'Job Opportunity',
  other: 'General Inquiry',
};

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function ContactForm({ t, email }: { t: ReturnType<typeof useTranslation>['t']; email: string }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'ready'>('idle');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!formData.name.trim()) next.name = t.contact.validation.nameRequired;
    if (!formData.email.trim()) {
      next.email = t.contact.validation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = t.contact.validation.emailInvalid;
    }
    if (!formData.subject) next.subject = t.contact.validation.subjectRequired;
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = t.contact.validation.messageRequired;
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    const topicLabel = subjectLabels[formData.subject] || formData.subject;
    const subjectLine = encodeURIComponent(`[Portfolio] ${topicLabel} from ${formData.name.trim()}`);
    const bodyText = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nTopic: ${topicLabel}\n\n${formData.message.trim()}`
    );

    window.location.href = `mailto:${email}?subject=${subjectLine}&body=${bodyText}`;
    setStatus('ready');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const inputBase =
    'w-full px-4 py-3 rounded-xl bg-[#0a0c10] border text-sm text-text placeholder:text-text-light/70 focus:outline-none focus:ring-2 focus:ring-focus focus:border-transparent transition-colors min-h-[44px]';
  const labelClass = 'block text-xs font-mono uppercase tracking-wider text-text-muted mb-2';

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={labelClass}>
            {t.contact.name} <span className="text-error" aria-hidden="true">{t.contact.required}</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={cn(inputBase, errors.name ? 'border-error/70' : 'border-border-strong')}
            placeholder={t.contact.placeholderName}
          />
          {errors.name && (
            <p id="name-error" className="text-xs text-error mt-1.5" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            {t.contact.email} <span className="text-error" aria-hidden="true">{t.contact.required}</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={cn(inputBase, errors.email ? 'border-error/70' : 'border-border-strong')}
            placeholder={t.contact.placeholderEmail}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-error mt-1.5" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          {t.contact.subject} <span className="text-error" aria-hidden="true">{t.contact.required}</span>
        </label>
        <select
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          className={cn(inputBase, errors.subject ? 'border-error/70' : 'border-border-strong')}
        >
          <option value="">{t.contact.selectTopic}</option>
          <option value="project">{t.contact.projectInquiry}</option>
          <option value="freelance">{t.contact.freelanceWork}</option>
          <option value="collaboration">{t.contact.collaboration}</option>
          <option value="job">{t.contact.jobOpportunity}</option>
          <option value="other">{t.contact.other}</option>
        </select>
        {errors.subject && (
          <p id="subject-error" className="text-xs text-error mt-1.5" role="alert">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          {t.contact.message} <span className="text-error" aria-hidden="true">{t.contact.required}</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={cn(
            inputBase,
            'resize-y min-h-[132px]',
            errors.message ? 'border-error/70' : 'border-border-strong'
          )}
          placeholder={t.contact.placeholderMessage}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-error mt-1.5" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <Button
          type="submit"
          variant="primary"
          size="md"
          leftIcon={<Send className="w-4 h-4" aria-hidden="true" />}
          className="w-full sm:w-auto"
        >
          {t.contact.composeEmail}
        </Button>

        <span className="font-mono text-xs text-text-light">
          {t.contact.opensMailClient}
        </span>
      </div>

      {status === 'ready' && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-sm flex items-start gap-2.5"
          role="status"
        >
          <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {t.contact.successTitle} {' '}
            <a href={`mailto:${email}`} className="underline font-medium">
              {email}
            </a>
            . {t.contact.successDescription}
          </span>
        </motion.div>
      )}
    </form>
  );
}

export function Contact() {
  const { t } = useTranslation();
  const personalInfo = usePersonalInfo();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const contactMethods = [
    {
      titleKey: 'contact.methods.email.title',
      subtitle: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      titleKey: 'contact.methods.github.title',
      subtitle: 'github.com/tinkltos',
      href: personalInfo.socialLinks.find((s) => s.platform === 'github')?.url || '#',
      icon: GitBranch,
      external: true,
    },
    {
      titleKey: 'contact.methods.linkedin.title',
      subtitle: 'linkedin.com/in/tinkltos',
      href: personalInfo.socialLinks.find((s) => s.platform === 'linkedin')?.url || '#',
      icon: ArrowUpRight,
      external: true,
    },
    {
      titleKey: 'contact.methods.fiverr.title',
      subtitle: t.common.freelanceServices || 'Freelance services',
      href: personalInfo.socialLinks.find((s) => s.platform === 'fiverr')?.url || '#',
      icon: Briefcase,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section border-t border-border" aria-labelledby="contact-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-kicker">{t.contact.kicker}</span>
          <h2 id="contact-title" className="section-title">
            {t.contact.title}
          </h2>
          <p className="section-subtitle">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-5 space-y-5 min-w-0"
          >
            <div className="surface-panel rounded-2xl p-6 space-y-5">
              <div>
                <h3 className="text-lg font-semibold text-text">{t.contact.directChannels}</h3>
                <p className="text-sm text-text-muted mt-1">
                  {t.contact.directChannelsDescription}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-black/30 border border-white/[0.08]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-accent-bright shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm text-text truncate">
                    {personalInfo.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] font-mono text-xs text-text transition-colors shrink-0"
                  aria-label={t.contact.copyEmail}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">{t.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
                      <span>{t.contact.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-2.5">
                {contactMethods.map((method) => (
                  <a
                    key={method.titleKey}
                    href={method.href}
                    target={method.external ? '_blank' : undefined}
                    rel={method.external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:bg-white/[0.05] hover:border-border-strong transition-colors"
                    aria-label={
                      method.titleKey === 'contact.methods.email.title'
                        ? `${t.contact.sendEmail} ${method.subtitle}`
                        : `${t.contact.visitProfile} ${t[method.titleKey]}`
                    }
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-accent-light border border-accent-bright/20 text-accent-bright flex items-center justify-center shrink-0">
                        <method.icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-text group-hover:text-white">
                          {t[method.titleKey]}
                        </p>
                        <p className="font-mono text-xs text-text-light truncate">{method.subtitle}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-text-light group-hover:text-accent-bright transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-border grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-text-light uppercase mb-1">
                    <MapPin className="w-3 h-3 text-accent-bright" aria-hidden="true" />
                    {t.contact.location}
                  </div>
                  <p className="text-sm font-medium text-text">{personalInfo.location}</p>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-text-light uppercase mb-1">
                    <Clock className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                    {t.contact.status}
                  </div>
                  <p className="text-sm font-medium text-text">{personalInfo.availability}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="surface-panel rounded-2xl p-6 sm:p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-text">{t.contact.sendMessage}</h3>
                <p className="text-sm text-text-muted mt-1">
                  {t.contact.sendMessageDescription}
                </p>
              </div>
              <ContactForm t={t} email={personalInfo.email} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}