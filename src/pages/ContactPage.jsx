import React, { useState } from 'react';
import { 
  Mail, MapPin, Send, CheckCircle2, Clock, 
  Phone, Check, ArrowRight
} from 'lucide-react';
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
    setFormData(prev => ({
      ...prev,
      subject: preset.subject,
      message: preset.message
    }));
    if (errors.subject || errors.message) {
      setErrors(prev => ({ ...prev, subject: null, message: null }));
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
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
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
    }, 1000);
  };

  return (
    <div className="py-8 md:py-14 animate-in fade-in duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Connect & Collaborate
          </h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Have an internship role, project idea, or question? Send a note directly below.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info */}
          <div className="md:col-span-5 space-y-4">
            
            <div className="rounded-2xl bg-[#111726] border border-slate-800 p-6 space-y-5">
              <h2 className="text-base font-bold text-white">
                Contact Details
              </h2>

              <div className="space-y-3.5 text-xs">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center shrink-0 border border-sky-500/20">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">Email</span>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-xs font-semibold text-white hover:text-sky-400 transition-colors"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center shrink-0 border border-slate-700">
                    <MapPin className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">Location</span>
                    <span className="text-xs font-semibold text-white">
                      {personal.location}
                    </span>
                    <span className="text-[11px] text-slate-400 block">GIET University, Gunupur</span>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-950/70 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">Status</span>
                    <span className="text-xs font-semibold text-emerald-400">
                      Open to Internships
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <span className="text-[11px] font-mono text-slate-500 uppercase block">
                  Connect on Socials:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={personal.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#0b0f19] hover:bg-slate-800 border border-slate-800 flex items-center gap-2 transition-colors text-xs text-slate-200"
                  >
                    <LinkedinIcon className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={personal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#0b0f19] hover:bg-slate-800 border border-slate-800 flex items-center gap-2 transition-colors text-xs text-slate-200"
                  >
                    <GithubIcon className="w-4 h-4 text-slate-300" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="md:col-span-7">
            
            <div className="rounded-2xl bg-[#111726] border border-slate-800 p-6 sm:p-7 space-y-5">
              
              <div>
                <h2 className="text-lg font-bold text-white">
                  Send a Direct Message
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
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
                    className="px-2.5 py-1 rounded-lg text-[11px] bg-[#0b0f19] hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
                  >
                    + {preset.label}
                  </button>
                ))}
              </div>

              {/* Success Banner */}
              {submitSuccess && (
                <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-200 text-xs space-y-1.5 animate-in fade-in">
                  <div className="flex items-center gap-2 font-bold text-sm text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message Sent!</span>
                  </div>
                  <p className="text-emerald-300">
                    Thank you for reaching out! I will check your message and reply to your email promptly.
                  </p>
                </div>
              )}

              {/* Form Element */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 rounded-xl bg-[#0b0f19] border ${
                        errors.name ? 'border-rose-500' : 'border-slate-800'
                      } text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500`}
                    />
                    {errors.name && (
                      <p className="text-[10px] text-rose-400 font-mono">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 rounded-xl bg-[#0b0f19] border ${
                        errors.email ? 'border-rose-500' : 'border-slate-800'
                      } text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500`}
                    />
                    {errors.email && (
                      <p className="text-[10px] text-rose-400 font-mono">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">
                    Subject <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Internship / Collaboration / Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 rounded-xl bg-[#0b0f19] border ${
                      errors.subject ? 'border-rose-500' : 'border-slate-800'
                    } text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500`}
                  />
                  {errors.subject && (
                    <p className="text-[10px] text-rose-400 font-mono">{errors.subject}</p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    placeholder="Tell me about the opportunity or what you'd like to collaborate on..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 rounded-xl bg-[#0b0f19] border ${
                      errors.message ? 'border-rose-500' : 'border-slate-800'
                    } text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 leading-relaxed`}
                  />
                  {errors.message && (
                    <p className="text-[10px] text-rose-400 font-mono">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-sky-800 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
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
