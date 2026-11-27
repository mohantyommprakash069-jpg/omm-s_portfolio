import React from 'react';
import { 
  X, Award, ShieldCheck, Download, 
  Building, Calendar, CheckCircle2 
} from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      
      <div className="relative w-full max-w-xl bg-[#111726] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 bg-[#0e1424] border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-sky-400 block">
                Certificate Details
              </span>
              <h3 className="text-sm font-bold text-white">
                {certificate.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Card Content */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          <div className="p-5 rounded-xl bg-[#0b0f19] border border-slate-800 text-center space-y-3">
            
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 text-[11px] font-mono font-medium border border-sky-500/20">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>{certificate.credentialType}</span>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Awarded to</p>
              <h2 className="text-xl font-bold text-white mt-0.5">
                Omm Prakash Mohanty
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                for successful completion of
              </p>
              <h3 className="text-base font-bold text-sky-400 mt-1">
                {certificate.title}
              </h3>
            </div>

            {/* Issuer & Score */}
            <div className="grid grid-cols-2 gap-3 py-2.5 border-y border-slate-800 text-xs">
              <div>
                <span className="block text-[10px] text-slate-500 uppercase font-mono">Issuer</span>
                <span className="font-semibold text-white">{certificate.issuer}</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500 uppercase font-mono">Score</span>
                <span className="font-semibold font-mono text-emerald-400">{certificate.score}</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 text-left leading-relaxed">
              {certificate.description}
            </p>

            {/* Validated Skills */}
            <div className="text-left pt-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase block mb-1">
                Skills Tested:
              </span>
              <div className="flex flex-wrap gap-1">
                {certificate.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#111726] border border-slate-800 text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 italic text-center">
            * {certificate.verificationNote}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0e1424] border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
          >
            Close
          </button>
        </div>

      </div>

    </div>
  );
}
