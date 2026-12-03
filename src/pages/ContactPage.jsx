import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { LinkedinIcon, GithubIcon } from '../components/BrandIcons';

export default function ContactPage() {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const inquiryPresets = [
    {
      label: "Internship Opportunity",
      subject: "Internship Inquiry - Software / AI Engineering",
      message: "Hello Omm Prakash, we saw your portfolio and would like to discuss an internship opportunity."
    },
    {
      label: "Project Collaboration",
      subject: "AI/ML Project Collaboration",
      message: "Hi Omm Prakash, I saw your Agri-Tech and ML projects and would love to collaborate on a system."
    },
    {
      label: "General Chat",
      subject: "Connecting regarding Python & AI",
      message: "Hello Omm Prakash, let's connect and talk about software engineering and machine learning."
    }
  ];

  const handleApplyPreset = (preset) => {
    setFormData((prev) => ({
      ...prev,
      subject: preset.subject,
      message: preset.message
    }));
    if (errors.subject || errors.message) {
      setErrors((prev) => ({ ...prev, subject: null, message: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject';
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      errs.message = 'Message must be at least 8 characters';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 800);
  };

  return (
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-1">
            Get In Touch
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Connect & Collaborate
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
            Have an internship role, project idea, or question? Send a note directly below or reach out via email.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Direct Info */}
          <div className="md:col-span-5">
            <div className="by-frame p-5 sm:p-6 space-y-5">
              <h2 className="text-base font-bold">Contact Details</h2>

              <div className="space-y-3.5 text-xs">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-[#FFD600] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-muted block">Email</span>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-xs font-semibold hover:text-yellow-accent transition-colors break-all"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-[#FFD600] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-muted block">Location</span>
                    <span className="text-xs font-semibold block">{personal.location}</span>
                    <span className="text-[11px] text-muted block">GIET University, Gunupur</span>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-[#FFD600] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-muted block">Availability</span>
                    <span className="text-xs font-bold text-yellow-accent">
                      {personal.availability}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                <span className="text-[10px] font-mono text-muted uppercase block">
                  Connect on Socials:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={personal.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] border border-[var(--border-subtle)] flex items-center justify-center gap-2 transition-colors text-xs font-semibold"
                  >
                    <LinkedinIcon className="w-4 h-4 text-[#FFD600]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={personal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] border border-[var(--border-subtle)] flex items-center justify-center gap-2 transition-colors text-xs font-semibold"
                  >
                    <GithubIcon className="w-4 h-4 text-[#FFD600]" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="md:col-span-7">
            <div className="by-frame p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="text-base sm:text-lg font-bold">
                  Send a Direct Message
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  Pick a template or write your message below.
                </p>
              </div>

              {/* Inquiry Presets */}
              <div className="flex flex-wrap gap-1.5">
                {inquiryPresets.map((preset, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className="px-2.5 py-1 rounded-full text-[11px] bg-[var(--bg-secondary)] hover:border-[#FFD600] border border-[var(--border-subtle)] transition-colors"
                  >
                    + {preset.label}
                  </button>
                ))}
              </div>

              {/* Success Banner */}
              {submitSuccess && (
                <div className="by-secondary-box p-4 border-[#FFD600] text-xs space-y-1 page-enter">
                  <div className="flex items-center gap-2 font-bold text-sm text-yellow-accent">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message Sent!</span>
                  </div>
                  <p className="text-muted">
                    Thank you for reaching out! I will check your message and reply to your email promptly.
                  </p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">
                      Your Name <span className="text-yellow-accent">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2 rounded-xl bg-[var(--bg-secondary)] border ${
                        errors.name ? 'border-rose-500' : 'border-[var(--border-subtle)]'
                      } text-xs focus:outline-none focus:border-[#FFD600]`}
                    />
                    {errors.name && (
                      <p className="text-[10px] text-rose-400 font-mono">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold">
                      Email Address <span className="text-yellow-accent">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2 rounded-xl bg-[var(--bg-secondary)] border ${
                        errors.email ? 'border-rose-500' : 'border-[var(--border-subtle)]'
                      } text-xs focus:outline-none focus:border-[#FFD600]`}
                    />
                    {errors.email && (
                      <p className="text-[10px] text-rose-400 font-mono">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">
                    Subject <span className="text-yellow-accent">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Internship / Collaboration / Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-3.5 py-2 rounded-xl bg-[var(--bg-secondary)] border ${
                      errors.subject ? 'border-rose-500' : 'border-[var(--border-subtle)]'
                    } text-xs focus:outline-none focus:border-[#FFD600]`}
                  />
                  {errors.subject && (
                    <p className="text-[10px] text-rose-400 font-mono">{errors.subject}</p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">
                    Message <span className="text-yellow-accent">*</span>
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    placeholder="Tell me about the opportunity or what you'd like to collaborate on..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-3.5 py-2 rounded-xl bg-[var(--bg-secondary)] border ${
                      errors.message ? 'border-rose-500' : 'border-[var(--border-subtle)]'
                    } text-xs focus:outline-none focus:border-[#FFD600] leading-relaxed`}
                  />
                  {errors.message && (
                    <p className="text-[10px] text-rose-400 font-mono">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] disabled:opacity-60 text-[#080808] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
