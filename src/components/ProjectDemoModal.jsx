import React, { useState } from 'react';
import { 
  X, Play, Sliders, CheckCircle2, AlertTriangle, 
  Sparkles, Zap, Sprout, BarChart3, ExternalLink 
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export default function ProjectDemoModal({ project, onClose }) {
  if (!project) return null;

  // Simulator State for Project 1: Energy Predictor
  const [homeSqft, setHomeSqft] = useState(1500);
  const [occupants, setOccupants] = useState(3);
  const [ambientTemp, setAmbientTemp] = useState(32); // Celsius
  const [acUsageHours, setAcUsageHours] = useState(6);

  // Compute ML Regression simulation result
  const predictedDailyKwh = (
    (homeSqft * 0.006) +
    (occupants * 2.2) +
    (ambientTemp > 25 ? (ambientTemp - 25) * 0.8 * acUsageHours : 2) +
    8.5
  ).toFixed(2);
  const monthlyCostInr = (predictedDailyKwh * 30 * 6.5).toFixed(0);

  // Simulator State for Project 2: Agri-Tech
  const [soilType, setSoilType] = useState('Alluvial');
  const [season, setSeason] = useState('Kharif');

  const agriRecommendations = {
    'Alluvial-Kharif': {
      crops: ['Rice / Paddy', 'Maize', 'Sugarcane'],
      fertilizer: 'NPK 120:60:40 kg/ha with Zinc Sulphate top-dressing',
      diseaseWatch: 'Bacterial Leaf Blight & Blast in humid periods',
    },
    'Alluvial-Rabi': {
      crops: ['Wheat', 'Mustard', 'Gram / Chickpea'],
      fertilizer: 'NPK 100:50:30 kg/ha with timely irrigation',
      diseaseWatch: 'Rust and Powdery Mildew in late winter',
    },
    'Black-Kharif': {
      crops: ['Cotton', 'Soybean', 'Groundnut'],
      fertilizer: 'NPK 80:40:40 kg/ha with Sulphur supplement',
      diseaseWatch: 'Bollworm and Leaf Curl Virus',
    },
    'Black-Rabi': {
      crops: ['Sorghum (Jowar)', 'Sunflower', 'Wheat'],
      fertilizer: 'Balanced Nitrogen and Phosphorus',
      diseaseWatch: 'Charcoal Rot and Smut',
    },
    'Red-Kharif': {
      crops: ['Millets (Ragi)', 'Pulses (Arhar)', 'Groundnut'],
      fertilizer: 'Organic compost + NPK 60:30:30 with Lime',
      diseaseWatch: 'Root Rot in poorly drained patches',
    },
    'Red-Rabi': {
      crops: ['Vegetables (Tomato, Brinjal)', 'Mustard'],
      fertilizer: 'Micro-nutrient spray and balanced NPK',
      diseaseWatch: 'Early Blight & Fruit Borer',
    }
  };

  const currentAgri = agriRecommendations[`${soilType}-${season}`] || {
    crops: ['Millets', 'Pulses', 'Seasonal Greens'],
    fertilizer: 'Balanced organic compost with basal NPK',
    diseaseWatch: 'Monitor root moisture',
  };

  // Simulator State for Project 3: Student Analytics
  const [studyHours, setStudyHours] = useState(25);
  const [attendance, setAttendance] = useState(88);

  const predictedGpa = Math.min(
    10.0,
    (
      (studyHours * 0.08) +
      (attendance * 0.065) +
      2.0
    )
  ).toFixed(2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-[#111726] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 bg-[#0e1424] border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center">
              <Play className="w-4 h-4 fill-current" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-sky-400 block">
                Live Interactive Demo
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {project.title}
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

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          
          {/* SIMULATOR 1: Smart Home Energy */}
          {project.id === 'smart-energy-predictor' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                Test the ML regression parameters below to simulate household energy consumption predictions.
              </p>

              {/* Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#0b0f19] p-4 rounded-xl border border-slate-800 text-xs">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-300">
                    <span>Home Area:</span>
                    <span className="font-mono font-bold text-white">{homeSqft} sq ft</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="4000"
                    step="100"
                    value={homeSqft}
                    onChange={(e) => setHomeSqft(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-300">
                    <span>Occupants:</span>
                    <span className="font-mono font-bold text-white">{occupants} People</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={occupants}
                    onChange={(e) => setOccupants(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-300">
                    <span>Ambient Temp:</span>
                    <span className="font-mono font-bold text-white">{ambientTemp}°C</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="45"
                    value={ambientTemp}
                    onChange={(e) => setAmbientTemp(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-300">
                    <span>Daily AC Usage:</span>
                    <span className="font-mono font-bold text-white">{acUsageHours} hrs</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="18"
                    value={acUsageHours}
                    onChange={(e) => setAcUsageHours(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </div>
              </div>

              {/* Result output */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-sky-950/40 border border-sky-800/80">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">Predicted Daily Usage</span>
                  <div className="text-xl font-bold font-mono text-sky-400 mt-1">
                    {predictedDailyKwh} <span className="text-xs text-slate-400">kWh</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/80">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">Estimated Monthly Cost</span>
                  <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                    ₹{monthlyCostInr}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATOR 2: Agri-Tech */}
          {project.id === 'smart-farming-agri-tech' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                Simulate crop and soil advisory recommendations for farmers.
              </p>

              <div className="grid grid-cols-2 gap-3 bg-[#0b0f19] p-4 rounded-xl border border-slate-800 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-400 text-[11px]">Select Soil Type:</label>
                  <select
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="w-full p-2 rounded-lg bg-[#111726] border border-slate-800 text-white"
                  >
                    <option value="Alluvial">Alluvial Soil</option>
                    <option value="Black">Black Soil</option>
                    <option value="Red">Red Soil</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 text-[11px]">Select Season:</label>
                  <select
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                    className="w-full p-2 rounded-lg bg-[#111726] border border-slate-800 text-white"
                  >
                    <option value="Kharif">Kharif (Monsoon)</option>
                    <option value="Rabi">Rabi (Winter)</option>
                  </select>
                </div>
              </div>

              {/* Advisory Output */}
              <div className="p-4 rounded-xl bg-[#0b0f19] border border-slate-800 space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 text-[11px] block font-mono">Recommended Crops:</span>
                  <span className="font-bold text-emerald-400 text-sm">
                    {currentAgri.crops.join(', ')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block font-mono">Fertilizer Guidance:</span>
                  <span className="text-slate-300">
                    {currentAgri.fertilizer}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block font-mono">Disease Watch:</span>
                  <span className="text-amber-400">
                    {currentAgri.diseaseWatch}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATOR 3: Student Analytics */}
          {project.id === 'student-performance-analysis' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                Simulate how weekly study hours and attendance metrics correlate with academic outcomes.
              </p>

              <div className="space-y-3 bg-[#0b0f19] p-4 rounded-xl border border-slate-800 text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between text-slate-300">
                    <span>Weekly Study Hours:</span>
                    <span className="font-mono font-bold text-white">{studyHours} hrs</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="45"
                    value={studyHours}
                    onChange={(e) => setStudyHours(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-slate-300">
                    <span>Attendance Rate:</span>
                    <span className="font-mono font-bold text-white">{attendance}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={attendance}
                    onChange={(e) => setAttendance(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-sky-950/30 border border-sky-800/80 text-center">
                <span className="text-[11px] font-mono uppercase text-slate-400 block">Projected GPA</span>
                <div className="text-2xl font-bold font-mono text-sky-400 mt-1">
                  {predictedGpa} <span className="text-xs text-slate-400">/ 10.0</span>
                </div>
              </div>
            </div>
          )}

          {/* GitHub Link bar */}
          <div className="p-3.5 rounded-xl bg-[#0b0f19] border border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">Inspect repository:</span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub Code</span>
            </a>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="flex justify-end p-4 bg-[#0e1424] border-t border-slate-800 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
          >
            Close Demo
          </button>
        </div>

      </div>
    </div>
  );
}
