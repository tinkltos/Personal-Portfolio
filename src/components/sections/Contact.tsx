import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { personalInfo } from '../../data/portfolio';
import { Mail, MapPin, Clock, ExternalLink, GitBranch, Briefcase } from 'lucide-react';

const contactMethods = [
  {
    title: 'Email',
    description: 'Best for project inquiries',
    href: `mailto:${personalInfo.email}`,
    label: personalInfo.email,
    icon: Mail,
  },
  {
    title: 'GitHub',
    description: 'Open source and code samples',
    href: personalInfo.socialLinks.find(s => s.platform === 'github')?.url || '#',
    icon: GitBranch,
  },
  {
    title: 'LinkedIn',
    description: 'Professional network',
    href: personalInfo.socialLinks.find(s => s.platform === 'linkedin')?.url || '#',
    icon: ExternalLink,
  },
  {
    title: 'Fiverr',
    description: 'Freelance services',
    href: personalInfo.socialLinks.find(s => s.platform === 'fiverr')?.url || '#',
    icon: Briefcase,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section bg-bg" aria-labelledby="contact-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 id="contact-title" className="section-title">
            Contact
          </h2>
          <p className="section-subtitle">
            Open to discussing new projects, ideas, or opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle>Let's Work Together</CardTitle>
                <CardDescription>
                  Whether you're a startup founder, agency, or recruiter, I'd love to hear from you.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={method.title}
                    href={method.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group flex items-center gap-4 p-4 rounded-xl bg-border-light/50 hover:bg-border-light transition-colors"
                    aria-label={method.title === 'Email' ? `Send email to ${method.label}` : `Visit ${method.title} profile`}
                  >
                    <div className="p-3 rounded-xl bg-accent-light text-accent flex-shrink-0">
                      <method.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-text mb-0.5 group-hover:text-accent transition-colors">{method.title}</h4>
                      <p className="text-sm text-text-muted">{method.description}</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-text-light group-hover:text-accent transition-colors flex-shrink-0" aria-hidden="true" />
                  </motion.a>
                ))}

                <div className="pt-4 border-t border-border grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-border-light/50 hover:bg-border-light transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-accent-light text-accent flex-shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Location</p>
                      <p className="font-medium text-text">{personalInfo.location}</p>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-border-light/50 hover:bg-border-light transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-accent-light text-accent flex-shrink-0">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Availability</p>
                      <p className="font-medium text-text">{personalInfo.availability}</p>
                    </div>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Send a Message</CardTitle>
                <CardDescription>
                  Fill out the form and I'll get back to you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => setStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClass = "w-full px-4 py-3.5 rounded-xl bg-bg border border-border text-text placeholder-text-light focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all min-h-[48px]";
  const labelClass = "block text-sm font-medium text-text mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name <span className="text-error" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="Your name"
            aria-required="true"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-error" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="your@email.com"
            aria-required="true"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          Subject <span className="text-error" aria-hidden="true">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className={inputClass}
          aria-required="true"
        >
          <option value="">Select a topic</option>
          <option value="project">Project Inquiry</option>
          <option value="freelance">Freelance Work</option>
          <option value="collaboration">Collaboration</option>
          <option value="job">Job Opportunity</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span className="text-error" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className={inputClass + " resize-y min-h-[140px]"}
          placeholder="Tell me about your project, timeline, and budget..."
          aria-required="true"
        />
      </div>

      <Button type="submit" className="w-full sm:w-auto min-h-[48px]" size="md" loading={status === 'submitting'}>
        {status === 'submitting' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
      </Button>

      {status === 'success' && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-success text-sm flex items-center gap-2"
          role="status"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Thanks for reaching out. I'll get back to you soon.
        </motion.p>
      )}

      {status === 'error' && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-error text-sm flex items-center gap-2"
          role="alert"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Something went wrong. Please try again or email me directly.
        </motion.p>
      )}

      <p className="text-xs text-text-light text-center">
        By submitting this form, you agree to your data being processed in accordance with my privacy policy.
      </p>
    </form>
  );
}