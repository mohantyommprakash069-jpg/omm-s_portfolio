import React from 'react';
import { X, Award, ShieldCheck } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm page-enter">
      <div className="minimal-card border-[#333333] relative w-full max-w-xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 bg-[#151515] border-b border-[#242424]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#111111] border border-[#282828] text-[#FFD600] flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase font-bold text-[#FFD600] block">
                Certificate Details
              </span>
              <h3 className="text-sm font-bold text-white">{certificate.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#111111] border border-[#282828] text-[#BDBDBD] hover:text-white hover:border-[#FFD600] transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="p-5 rounded-xl bg-[#161616] border border-[#242424] text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFD600] text-[#080808] text-[11px] font-mono font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{certificate.credentialType}</span>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#BDBDBD] font-mono">Awarded to</p>
              <h2 className="text-xl font-bold text-white mt-0.5">Omm Prakash Mohanty</h2>
              <p className="text-xs text-[#BDBDBD] mt-0.5">for successful completion of</p>
              <h3 className="text-base font-bold text-[#FFD600] mt-1">
                {certificate.title}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3 py-2.5 border-y border-[#242424] text-xs">
              <div>
                <span className="block text-[10px] text-[#BDBDBD] uppercase font-mono">Issuer</span>
                <span className="font-semibold text-white">{certificate.issuer}</span>
              </div>
              <div>
                <span className="block text-[10px] text-[#BDBDBD] uppercase font-mono">Score / Result</span>
                <span className="font-semibold font-mono text-[#FFD600]">{certificate.score}</span>
              </div>
            </div>

            <p className="text-xs text-[#BDBDBD] text-left leading-relaxed">
              {certificate.description}
            </p>

            <div className="text-left pt-1">
              <span className="text-[10px] font-mono text-[#BDBDBD] uppercase block mb-1">
                Skills Validated:
              </span>
              <div className="flex flex-wrap gap-1">
                {certificate.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#111111] border border-[#262626] text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-[#BDBDBD] italic text-center">
            * {certificate.verificationNote}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#151515] border-t border-[#242424] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
