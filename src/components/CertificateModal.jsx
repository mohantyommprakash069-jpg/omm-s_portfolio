import React from 'react';
import { X, Award, ShieldCheck } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm page-enter">
      <div className="by-frame relative w-full max-w-xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 bg-[var(--bg-secondary)] border-b border-[#FFD600]/40">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[var(--bg-card)] border border-[#FFD600]/60 text-[#FFD600] flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase font-bold text-yellow-accent block">
                Certificate Details
              </span>
              <h3 className="text-sm font-bold">{certificate.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[var(--bg-card)] border border-[#FFD600]/50 hover:border-[#FFD600] transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Content */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="by-secondary-box p-5 border-[#FFD600]/50 text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFD600] text-[#080808] text-[11px] font-mono font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{certificate.credentialType}</span>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted font-mono">Awarded to</p>
              <h2 className="text-xl font-bold mt-0.5">Omm Prakash Mohanty</h2>
              <p className="text-xs text-muted mt-0.5">for successful completion of</p>
              <h3 className="text-base font-bold text-yellow-accent mt-1">
                {certificate.title}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3 py-2.5 border-y border-[var(--border-subtle)] text-xs">
              <div>
                <span className="block text-[10px] text-muted uppercase font-mono">Issuer</span>
                <span className="font-semibold">{certificate.issuer}</span>
              </div>
              <div>
                <span className="block text-[10px] text-muted uppercase font-mono">Score / Result</span>
                <span className="font-semibold font-mono text-yellow-accent">{certificate.score}</span>
              </div>
            </div>

            <p className="text-xs text-muted text-left leading-relaxed">
              {certificate.description}
            </p>

            <div className="text-left pt-1">
              <span className="text-[10px] font-mono text-muted uppercase block mb-1">
                Skills Validated:
              </span>
              <div className="flex flex-wrap gap-1">
                {certificate.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--bg-card)] border border-[#FFD600]/40"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-muted italic text-center">
            * {certificate.verificationNote}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[var(--bg-secondary)] border-t border-[#FFD600]/40 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
