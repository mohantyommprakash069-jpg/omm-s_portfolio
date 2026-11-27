import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, ShieldCheck, Download, ExternalLink, 
  Eye, CheckCircle2, Building, Calendar, Sparkles, 
  FileText, AlertCircle
} from 'lucide-react';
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
    <div className="py-8 md:py-14 animate-in fade-in duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            Certifications & Achievements
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Verified Certifications & Simulations
          </h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Certificates earned through proctored examinations, institutional training, and corporate virtual experience programs.
          </p>
        </div>

        {/* Download Toast Notification */}
        {downloadToast && (
          <div className="p-3.5 rounded-xl bg-sky-950/70 border border-sky-800 text-sky-200 text-xs flex items-center justify-between gap-3 animate-in fade-in">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{downloadToast}</span>
            </div>
            <button
              onClick={() => setDownloadToast(null)}
              className="text-sky-300 font-bold hover:underline"
            >
              ✕
            </button>
          </div>
        )}

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {issuers.map((issuer) => {
            const isSelected = selectedIssuer === issuer;
            return (
              <button
                key={issuer}
                onClick={() => setSelectedIssuer(issuer)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'bg-[#111726] text-slate-300 hover:bg-slate-800 border border-slate-800'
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
              className="rounded-2xl bg-[#111726] border border-slate-800 p-6 flex flex-col justify-between space-y-5 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-4">
                
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
                    <Award className="w-5 h-5" />
                  </div>

                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#0b0f19] text-sky-300 border border-slate-800">
                    {cert.badge}
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold text-white">
                    {cert.title}
                  </h2>
                  <p className="text-xs text-sky-400 mt-0.5 font-medium">
                    {cert.issuer}
                  </p>
                </div>

                {/* Score & Date */}
                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#0b0f19] border border-slate-800/80 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Score / Level</span>
                    <span className="font-bold text-emerald-400 font-mono">
                      {cert.score}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Date</span>
                    <span className="text-slate-300">
                      {cert.date}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {cert.description}
                </p>

                {/* Validated Skills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0b0f19] border border-slate-800 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="text-[10px] text-slate-500 italic">
                  * {cert.verificationNote}
                </p>
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveCertificate(cert)}
                  className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>

                <button
                  onClick={() => handleDownloadPlaceholder(cert)}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 border border-slate-700 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-slate-400" />
                  <span>Download PDF</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Verification Policy */}
        <div className="p-4 rounded-xl bg-[#111726] border border-slate-800 text-xs text-slate-400 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
          <span>
            <strong>Authentic Records:</strong> All certificates reflect genuine coursework. Official roll numbers and verification keys are available upon request during interviews.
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
