import React, { useState } from 'react';
import { Award, Eye, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CertificateModal from '../components/CertificateModal';

export default function CertificatesPage() {
  const { certifications } = portfolioData;
  const [activeCertificate, setActiveCertificate] = useState(null);

  return (
    <div className="py-4 md:py-5 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#1E1E1E]">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block">
              Credentials
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Certifications
            </h1>
          </div>
          <p className="text-xs text-[#BDBDBD]">
            Verified coursework, proctored exams, and virtual experience programs.
          </p>
        </div>

        {/* Compact 2x2 Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert) => {
            const hasVerifyUrl = cert.verificationUrl && cert.verificationUrl !== '#';
            return (
              <div
                key={cert.id}
                className="minimal-card minimal-card-hover p-4 sm:p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#181818] border border-[#282828] text-[#FFD600] flex items-center justify-center shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-sm font-bold text-white leading-snug">
                          {cert.title}
                        </h2>
                        <p className="text-xs text-[#FFD600] font-medium">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded bg-[#181818] border border-[#282828] text-[10px] font-mono text-[#BDBDBD] shrink-0">
                      {cert.date}
                    </span>
                  </div>

                  <p className="text-xs text-[#BDBDBD] leading-relaxed line-clamp-2">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#181818] border border-[#262626] text-[#BDBDBD]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-2.5 border-t border-[#1E1E1E] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-[#FFD600]">
                    {cert.score}
                  </span>

                  <div className="flex items-center gap-2">
                    {hasVerifyUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-[#181818] border border-[#282828] hover:border-[#FFD600] text-white text-xs font-medium flex items-center gap-1 transition-colors"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <button
                      onClick={() => setActiveCertificate(cert)}
                      className="px-3 py-1 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold flex items-center gap-1 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Modal */}
      {activeCertificate && (
        <CertificateModal
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      )}
    </div>
  );
}
