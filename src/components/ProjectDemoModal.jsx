import React, { useState } from 'react';
import {
  X, Play, CheckCircle2, ExternalLink
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export default function ProjectDemoModal({ project, onClose }) {
  if (!project) return null;

  // Interactive Simulator State for Smart Home Energy Predictor
  const [homeSqft, setHomeSqft] = useState(1500);
  const [occupants, setOccupants] = useState(3);
  const [ambientTemp, setAmbientTemp] = useState(32);
  const [acUsageHours, setAcUsageHours] = useState(6);

  const predictedDailyKwh = (
    (homeSqft * 0.006) +
    (occupants * 2.2) +
    (ambientTemp > 25 ? (ambientTemp - 25) * 0.8 * acUsageHours : 2) +
    8.5
  ).toFixed(2);
  const monthlyCostInr = (predictedDailyKwh * 30 * 6.5).toFixed(0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm page-enter">
      <div className="by-frame relative w-full max-w-2xl overflow-hidden max-h-[88vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 bg-[var(--bg-secondary)] border-b border-[#FFD600]/40 shrink-0">
          <div>
            <span className="text-[10px] font-mono uppercase font-bold text-yellow-accent block">
              {project.badge} • {project.category}
            </span>
            <h3 className="text-base sm:text-lg font-bold mt-0.5">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[var(--bg-card)] border border-[#FFD600]/60 hover:border-[#FFD600] transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto text-xs">
          
          {/* Summary */}
          <p className="text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="by-secondary-box p-3.5 space-y-1">
              <span className="font-bold text-yellow-accent block text-[11px] font-mono uppercase">
                Problem Statement
              </span>
              <p className="text-muted leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="by-secondary-box p-3.5 space-y-1">
              <span className="font-bold text-yellow-accent block text-[11px] font-mono uppercase">
                Engineered Solution
              </span>
              <p className="text-muted leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Features */}
          {project.features && (
            <div className="space-y-2">
              <h4 className="text-[11px] font-mono font-bold uppercase text-yellow-accent">
                Key Features
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-muted">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD600] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          <div className="space-y-1.5">
            <h4 className="text-[11px] font-mono font-bold uppercase text-yellow-accent">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[var(--bg-secondary)] border border-[#FFD600]/40"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive ML Simulator for Smart Home Energy Predictor */}
          {project.hasInteractiveDemo && project.id === 'smart-energy-predictor' && (
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase text-yellow-accent">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Interactive Energy Prediction Simulator</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 by-secondary-box p-3.5">
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted">Home Area:</span>
                    <span className="font-mono font-bold">{homeSqft} sq ft</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="4000"
                    step="100"
                    value={homeSqft}
                    onChange={(e) => setHomeSqft(Number(e.target.value))}
                    className="w-full accent-[#FFD600]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted">Occupants:</span>
                    <span className="font-mono font-bold">{occupants} People</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={occupants}
                    onChange={(e) => setOccupants(Number(e.target.value))}
                    className="w-full accent-[#FFD600]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted">Ambient Temp:</span>
                    <span className="font-mono font-bold">{ambientTemp}°C</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="45"
                    value={ambientTemp}
                    onChange={(e) => setAmbientTemp(Number(e.target.value))}
                    className="w-full accent-[#FFD600]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted">Daily AC Usage:</span>
                    <span className="font-mono font-bold">{acUsageHours} hrs</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="18"
                    value={acUsageHours}
                    onChange={(e) => setAcUsageHours(Number(e.target.value))}
                    className="w-full accent-[#FFD600]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="by-secondary-box p-3 border-[#FFD600]/50">
                  <span className="text-[10px] uppercase font-mono text-muted block">Predicted Daily Usage</span>
                  <div className="text-lg font-bold font-mono text-yellow-accent mt-0.5">
                    {predictedDailyKwh} <span className="text-xs text-muted">kWh</span>
                  </div>
                </div>

                <div className="by-secondary-box p-3 border-[#FFD600]/50">
                  <span className="text-[10px] uppercase font-mono text-muted block">Estimated Monthly Cost</span>
                  <div className="text-lg font-bold font-mono text-yellow-accent mt-0.5">
                    ₹{monthlyCostInr}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 p-4 bg-[var(--bg-secondary)] border-t border-[#FFD600]/40 shrink-0">
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full bg-[var(--bg-card)] border-2 border-[#FFD600] text-xs font-bold flex items-center gap-1.5 hover:shadow-[0_0_10px_rgba(255,214,0,0.25)] transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub Repository</span>
            </a>

            {project.demoUrl && project.demoUrl.startsWith('http') && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs font-semibold hover:border-[#FFD600] transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
