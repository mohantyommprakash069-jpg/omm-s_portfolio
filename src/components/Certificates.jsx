import React, { useState } from 'react';
import { 
  Award, CheckCircle2, ExternalLink, Eye, 
  Download, FileCheck, ShieldCheck, X, Sparkles, Building2 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certificates({ onSelectCertificate }) {
  const { certifications } = portfolioData;

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-3">
            <Award className="w-3.5 h-3.5 text-brand-500" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Certifications & Industry Simulations
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Formal technical certifications and virtual experience programs verifying practical competency in software engineering, data analytics, and cyber hygiene.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-brand-500/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Tags */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700 dark:bg-brand-950/80 dark:text-brand-300 border border-brand-200/70 dark:border-brand-800/70">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />
                    <span>{cert.badge}</span>
                  </span>

                  <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
                    {cert.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 mt-1 mb-4">
                  <Building2 className="w-3.5 h-3.5 text-brand-500" />
                  <span>{cert.issuer}</span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {cert.description}
                </p>

                {/* Key Skills Covered */}
                <div className="mb-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                    Skills Validated:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-navy-950 text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Score & Credential Notice */}
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/60 dark:border-slate-800 text-xs flex justify-between items-center">
                  <span className="text-slate-500 dark:text-slate-400">Result / Recognition:</span>
                  <span className="font-mono font-bold text-brand-600 dark:text-brand-400">
                    {cert.score}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 font-mono">
                  {cert.verificationNote}
                </span>

                <button
                  onClick={() => onSelectCertificate(cert)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-brand-600 dark:hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Certificate Verification Policy Notice */}
        <div className="mt-12 p-5 rounded-2xl bg-slate-50 dark:bg-navy-900/40 border border-slate-200/80 dark:border-slate-800 text-center max-w-2xl mx-auto">
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <strong className="text-slate-900 dark:text-white">Recruiter Verification:</strong> All certificate serial numbers, transcripts, and official credential proofs are preserved and available for employer inspection.
          </p>
        </div>

      </div>
    </section>
  );
}
