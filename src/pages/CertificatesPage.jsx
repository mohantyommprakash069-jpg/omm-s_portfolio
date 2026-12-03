import React, { useState } from 'react';
import { Award, Eye, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CertificateModal from '../components/CertificateModal';

export default function CertificatesPage() {
  const { certifications } = portfolioData;
  const [activeCertificate, setActiveCertificate] = useState(null);

  return (
    <div className="py-10 md:py-14 page-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-[#292929]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFD600] font-semibold block mb-2">
              Verified Credentials
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">
              <span className="text-white">CERTIFICATIONS &amp; </span>
              <span className="text-[#FFD600]">ACHIEVEMENTS</span>
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#BDBDBD] max-w-sm">
            Proctored university coursework, institutional training, and industry virtual simulations.
          </p>
        </div>

        {/* Clean 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {certifications.map((cert) => {
            const hasVerifyUrl = cert.verificationUrl && cert.verificationUrl !== '#';
            return (
              <div
                key={cert.id}
                className="surface-panel surface-panel-hover p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#292929] text-[#FFD600] flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                          {cert.title}
                        </h2>
                        <p className="text-xs text-[#FFD600] font-medium mt-0.5">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-md bg-[#161616] border border-[#292929] text-[10px] font-mono text-[#BDBDBD] shrink-0">
                      {cert.date}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#BDBDBD] leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#161616] border border-[#292929] text-white/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#242424] flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-[#FFD600]">
                    {cert.score}
                  </span>

                  <div className="flex items-center gap-2">
                    {hasVerifyUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <button
                      onClick={() => setActiveCertificate(cert)}
                      className="btn-yellow px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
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
