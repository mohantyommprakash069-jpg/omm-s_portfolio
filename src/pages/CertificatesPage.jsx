import React, { useState } from 'react';
import { Award, ShieldCheck, Download, Eye } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CertificateModal from '../components/CertificateModal';

export default function CertificatesPage() {
  const { certifications } = portfolioData;
  const [selectedIssuer, setSelectedIssuer] = useState('All');
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [downloadToast, setDownloadToast] = useState(null);

  const issuers = ['All', 'NPTEL – IIT Kharagpur', 'Deloitte', 'CTTC Bhubaneswar'];

  const filteredCerts = certifications.filter((cert) => {
    if (selectedIssuer === 'All') return true;
    if (selectedIssuer === 'CTTC Bhubaneswar') return cert.issuer.includes('CTTC');
    return cert.issuer.includes(selectedIssuer);
  });

  const handleDownloadPlaceholder = (cert) => {
    setDownloadToast(`Preparing PDF preview for ${cert.title}. Official document identifier on file.`);
    setTimeout(() => {
      setDownloadToast(null);
    }, 4000);
  };

  return (
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-1">
            Certifications & Achievements
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Verified Certifications & Simulations
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
            Certificates earned through proctored examinations, institutional training, and corporate virtual experience programs.
          </p>
        </div>

        {/* Download Toast Notification */}
        {downloadToast && (
          <div className="by-frame p-3.5 text-xs flex items-center justify-between gap-3 page-enter">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#FFD600] shrink-0" />
              <span>{downloadToast}</span>
            </div>
            <button
              onClick={() => setDownloadToast(null)}
              className="text-yellow-accent font-bold hover:underline"
            >
              ✕
            </button>
          </div>
        )}

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-1.5">
          {issuers.map((issuer) => {
            const isSelected = selectedIssuer === issuer;
            return (
              <button
                key={issuer}
                onClick={() => setSelectedIssuer(issuer)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#FFD600] text-[#080808]'
                    : 'bg-[var(--bg-secondary)] text-muted hover:text-[var(--text-main)] border border-[var(--border-subtle)]'
                }`}
              >
                {issuer}
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="by-frame by-frame-hover p-5 sm:p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3.5">
                
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-[#FFD600] flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FFD600] text-[#080808]">
                    {cert.badge}
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold">{cert.title}</h2>
                  <p className="text-xs text-yellow-accent mt-0.5 font-semibold">
                    {cert.issuer}
                  </p>
                </div>

                {/* Score & Date */}
                <div className="grid grid-cols-2 gap-2 by-secondary-box p-3 text-xs">
                  <div>
                    <span className="text-[10px] text-muted block uppercase font-mono">Score / Level</span>
                    <span className="font-bold text-yellow-accent font-mono">
                      {cert.score}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted block uppercase font-mono">Date</span>
                    <span className="font-medium">{cert.date}</span>
                  </div>
                </div>

                <p className="text-xs text-muted leading-relaxed">
                  {cert.description}
                </p>

                {/* Validated Skills */}
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="text-[10px] text-muted italic">
                  * {cert.verificationNote}
                </p>
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveCertificate(cert)}
                  className="px-3.5 py-1.5 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>

                <button
                  onClick={() => handleDownloadPlaceholder(cert)}
                  className="px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] text-xs font-semibold flex items-center gap-1.5 border border-[var(--border-subtle)] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-yellow-accent" />
                  <span>Download PDF</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Verification Policy */}
        <div className="by-frame p-4 text-xs text-muted flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-[#FFD600] shrink-0" />
          <span>
            <strong className="text-[var(--text-main)]">Authentic Records:</strong> All certificates reflect genuine coursework. Official roll numbers and verification keys are available upon request during interviews.
          </span>
        </div>

      </div>

      {/* Embedded Modal */}
      {activeCertificate && (
        <CertificateModal
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      )}

    </div>
  );
}
