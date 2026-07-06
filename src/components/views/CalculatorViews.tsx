'use client';

import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Calculator, ArrowLeft, Layers, Columns, DollarSign, Settings, Check } from 'lucide-react';

export default function CalculatorViews() {
  const { currentView, navigateTo } = usePlatform();

  // If sub-view requested, render specifically. Else render Hub.
  if (currentView === 'concrete') return <ConcreteCalculator />;
  if (currentView === 'rebar') return <RebarCalculator />;
  if (currentView === 'cost') return <CostEstimatorCalculator />;

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Header */}
      <div className="flex flex-col items-start mb-12">
        <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Structural Tools</span>
        <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Compliance Estimators</h1>
        <p className="text-xs text-brand-warmgray mt-2 max-w-lg">
          Provide instant structural metrics for construction documentation and commercial bids.
        </p>
      </div>

      {/* Grid of calculators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Concrete */}
        <div 
          onClick={() => navigateTo('concrete')}
          className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col items-start group"
        >
          <div className="p-3 bg-brand-beige rounded-lg text-[#C68B59] mb-6 group-hover:bg-brand-navy group-hover:text-white transition-colors">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="text-base font-serif font-bold text-brand-navy mb-2">Concrete Slab Volume</h2>
          <p className="text-xs text-brand-warmgray leading-relaxed mb-6">
            Calculate cubic yard volume requirements, dry-bag counts (80lb & 60lb), ready-mix transit truck loads, and strength surcharges.
          </p>
          <span className="text-xs font-semibold text-[#C68B59] flex items-center gap-1">
            Open Estimator →
          </span>
        </div>

        {/* Rebar */}
        <div 
          onClick={() => navigateTo('rebar')}
          className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col items-start group"
        >
          <div className="p-3 bg-brand-beige rounded-lg text-[#C68B59] mb-6 group-hover:bg-brand-navy group-hover:text-white transition-colors">
            <Columns className="w-5 h-5" />
          </div>
          <h2 className="text-base font-serif font-bold text-brand-navy mb-2">Rebar Reinforcement Weight</h2>
          <p className="text-xs text-brand-warmgray leading-relaxed mb-6">
            Define slab rebar grid layouts, gauge diameter sizes, overlap margins, and calculate total steel weights and counts.
          </p>
          <span className="text-xs font-semibold text-[#C68B59] flex items-center gap-1">
            Open Estimator →
          </span>
        </div>

        {/* Project Cost */}
        <div 
          onClick={() => navigateTo('cost')}
          className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col items-start group"
        >
          <div className="p-3 bg-brand-beige rounded-lg text-[#C68B59] mb-6 group-hover:bg-brand-navy group-hover:text-white transition-colors">
            <DollarSign className="w-5 h-5" />
          </div>
          <h2 className="text-base font-serif font-bold text-brand-navy mb-2">Project Structural Estimator</h2>
          <p className="text-xs text-brand-warmgray leading-relaxed mb-6">
            Input structural footprints, engineering quality classes, and geographical factors to compile immediate bid-tier budgeting.
          </p>
          <span className="text-xs font-semibold text-[#C68B59] flex items-center gap-1">
            Open Estimator →
          </span>
        </div>

      </div>

    </div>
  );
}

// 1. CONCRETE CALCULATOR VIEW
function ConcreteCalculator() {
  const { navigateTo, addToast } = usePlatform();
  const [length, setLength] = useState(30);
  const [width, setWidth] = useState(20);
  const [thickness, setThickness] = useState(6);
  const [psiStrength, setPsiStrength] = useState(3000);
  const [waste, setWaste] = useState(5);

  // Calculations
  const cubicFeet = length * width * (thickness / 12);
  const rawCubicYards = cubicFeet / 27;
  const cubicYards = rawCubicYards * (1 + waste / 100);
  
  // 80lb bags contain 0.6 cubic feet
  const bags80 = Math.ceil(cubicFeet * (1 + waste / 100) / 0.6);
  // 60lb bags contain 0.45 cubic feet
  const bags60 = Math.ceil(cubicFeet * (1 + waste / 100) / 0.45);
  
  // Ready mix trucks carry ~10 cubic yards
  const trucks = Math.ceil(cubicYards / 10);

  // Concrete pricing per cubic yard based on strength
  const baseCostPerYard = psiStrength === 2500 ? 140 : psiStrength === 3000 ? 155 : psiStrength === 4000 ? 175 : 195;
  const totalMaterialCost = Math.round(cubicYards * baseCostPerYard);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-sans">
      <button 
        onClick={() => navigateTo('calculators')}
        className="flex items-center gap-1.5 text-xs text-brand-warmgray hover:text-brand-navy mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Estimators
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Input Panel */}
        <div className="md:col-span-7 bg-white border border-brand-stone p-6 rounded-xl shadow-sm flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-brand-navy">Concrete Volume Parameters</h2>
            <p className="text-[11px] text-brand-warmgray">Adjust measurements to compute concrete requirements.</p>
          </div>

          {/* Length & Width (Inputs + Sliders) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Length (feet)</label>
              <input 
                type="number" 
                value={length} 
                onChange={(e) => setLength(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
              />
              <input 
                type="range" min="1" max="100" value={length} 
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full mt-2 accent-[#C68B59]"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Width (feet)</label>
              <input 
                type="number" 
                value={width} 
                onChange={(e) => setWidth(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
              />
              <input 
                type="range" min="1" max="100" value={width} 
                onChange={(e) => setWidth(parseInt(e.target.value))}
                className="w-full mt-2 accent-[#C68B59]"
              />
            </div>
          </div>

          {/* Thickness & Waste */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Thickness (inches)</label>
              <select
                value={thickness}
                onChange={(e) => setThickness(parseInt(e.target.value))}
                className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
              >
                <option value={4}>4" (Sidewalks, Patios)</option>
                <option value={6}>6" (Driveways, Slab-on-grade)</option>
                <option value={8}>8" (Light Commercial foundations)</option>
                <option value={10}>10" (Heavy Load columns)</option>
                <option value={12}>12" (Structural retaining walls)</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Spillage & Waste (%)</label>
              <input 
                type="number" min="0" max="25"
                value={waste} 
                onChange={(e) => setWaste(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
              />
            </div>
          </div>

          {/* PSI Concrete Strength Grade */}
          <div>
            <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray block mb-2">Concrete Structural Strength (PSI)</label>
            <div className="grid grid-cols-4 gap-2">
              {[2500, 3000, 4000, 5000].map((psi) => (
                <button
                  key={psi}
                  onClick={() => setPsiStrength(psi)}
                  className={`px-3 py-2 text-xs font-semibold rounded border transition-all cursor-pointer
                    ${psiStrength === psi 
                      ? 'bg-brand-navy border-brand-navy text-white shadow-sm' 
                      : 'bg-brand-alt border-brand-stone text-brand-navy hover:bg-brand-beige'}`}
                >
                  {psi} PSI
                </button>
              ))}
            </div>
            <p className="text-[9px] font-mono text-brand-olive mt-2 uppercase tracking-wide">
              {psiStrength === 2500 && '● 2,500 PSI: Non-structural landscaping & footpaths.'}
              {psiStrength === 3000 && '● 3,000 PSI: Standard structural slab, basement walls, driveways.'}
              {psiStrength === 4000 && '● 4,000 PSI: Heavy loads, suspended structural decking, retaining walls.'}
              {psiStrength === 5000 && '● 5,000 PSI: Heavy civil structures, industrial foundations, extreme strength.'}
            </p>
          </div>

          {/* Action */}
          <button 
            onClick={() => addToast('Concrete take-off added to clipboard!', 'success')}
            className="w-full mt-2 bg-[#C68B59] hover:bg-brand-navy text-brand-navy hover:text-white transition-colors py-2.5 rounded font-semibold text-xs cursor-pointer"
          >
            Export Concrete Estimate
          </button>
        </div>

        {/* Results Panel */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="bg-brand-navy text-white p-6 rounded-xl border border-brand-navy-light shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 blueprint-grid opacity-10 w-32 h-32" />
            
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#C68B59]">Structural Results</h3>
            
            <div className="mt-6 flex flex-col gap-5">
              <div>
                <p className="text-[10px] text-white/50 uppercase font-mono">Volume Required</p>
                <p className="text-3xl font-serif font-bold text-white mt-1">
                  {cubicYards.toFixed(2)} <span className="text-base font-sans font-normal text-white/60">Cubic Yards</span>
                </p>
                <p className="text-[10px] font-mono text-white/40 mt-1">Includes {waste}% waste margin ({rawCubicYards.toFixed(2)} raw)</p>
              </div>

              <hr className="border-white/10" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[9px] text-white/50 uppercase font-mono">Dry-mix Bags (80lb)</p>
                  <p className="text-lg font-bold text-[#FAF9F6]">{bags80} bags</p>
                </div>
                <div>
                  <p className="text-[9px] text-white/50 uppercase font-mono">Dry-mix Bags (60lb)</p>
                  <p className="text-lg font-bold text-[#FAF9F6]">{bags60} bags</p>
                </div>
              </div>

              <hr className="border-white/10" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[9px] text-white/50 uppercase font-mono">Transit Mix Trucks</p>
                  <p className="text-lg font-bold text-[#FAF9F6]">{trucks} loads</p>
                  <p className="text-[8px] text-white/40 font-mono mt-0.5">Based on 10 yd³ / truck</p>
                </div>
                <div>
                  <p className="text-[9px] text-white/50 uppercase font-mono">Estimated Material Cost</p>
                  <p className="text-lg font-bold text-[#C68B59]">${totalMaterialCost.toLocaleString()}</p>
                  <p className="text-[8px] text-white/40 font-mono mt-0.5">${baseCostPerYard} / cubic yard</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Code Reference Card */}
          <div className="bg-brand-alt border border-brand-stone p-4 rounded-xl text-xs flex flex-col gap-3">
            <span className="font-mono text-[9px] uppercase tracking-wider text-brand-olive font-bold">ACI Standard Reference</span>
            <p className="text-brand-warmgray leading-relaxed text-[11px]">
              <strong>ACI 301 Section 4:</strong> Ready-mix concrete delivery tickets must document concrete placement timestamp, aggregate mix temperature, and total gallons of water added on-site.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

// 2. REBAR CALCULATOR VIEW
function RebarCalculator() {
  const { navigateTo, addToast } = usePlatform();
  const [length, setLength] = useState(30);
  const [width, setWidth] = useState(20);
  const [spacing, setSpacing] = useState(12); // spacing in inches
  const [rebarSize, setRebarSize] = useState('#4'); // #3, #4, #5, #8
  const [waste, setWaste] = useState(10); // overlay lap waste

  // Rebar weights per foot
  const rebarWeights: Record<string, number> = {
    '#3': 0.376, // 3/8"
    '#4': 0.668, // 1/2"
    '#5': 1.043, // 5/8"
    '#6': 1.502, // 3/4"
    '#8': 2.670, // 1"
  };

  const rebarCosts: Record<string, number> = {
    '#3': 0.45,
    '#4': 0.68,
    '#5': 0.98,
    '#6': 1.35,
    '#8': 2.30,
  };

  // Rebar Math
  const numLengthBars = Math.ceil((width * 12) / spacing) + 1;
  const numWidthBars = Math.ceil((length * 12) / spacing) + 1;
  
  const rawTotalLength = (numLengthBars * length) + (numWidthBars * width);
  const totalLengthWithOverlap = rawTotalLength * (1 + waste / 100);
  
  // Standard bar length is 20ft
  const standardBars20ft = Math.ceil(totalLengthWithOverlap / 20);
  
  const weightPerFt = rebarWeights[rebarSize] || 0.668;
  const totalWeightLbs = totalLengthWithOverlap * weightPerFt;
  const totalWeightTons = totalWeightLbs / 2000;

  const costPerFt = rebarCosts[rebarSize] || 0.68;
  const estimatedCost = Math.round(totalLengthWithOverlap * costPerFt);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-sans">
      <button 
        onClick={() => navigateTo('calculators')}
        className="flex items-center gap-1.5 text-xs text-brand-warmgray hover:text-brand-navy mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Estimators
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Input Panel */}
        <div className="md:col-span-7 bg-white border border-brand-stone p-6 rounded-xl shadow-sm flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-brand-navy">Rebar Grid Parameters</h2>
            <p className="text-[11px] text-brand-warmgray">Configure reinforcing dimensions and bar size.</p>
          </div>

          {/* Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Slab Length (feet)</label>
              <input 
                type="number" 
                value={length} 
                onChange={(e) => setLength(Math.max(1, parseFloat(e.target.value) || 1))}
                className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Slab Width (feet)</label>
              <input 
                type="number" 
                value={width} 
                onChange={(e) => setWidth(Math.max(1, parseFloat(e.target.value) || 1))}
                className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
              />
            </div>
          </div>

          {/* Grid spacing & Overlap waste */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Grid Spacing (inches OC)</label>
              <select
                value={spacing}
                onChange={(e) => setSpacing(parseInt(e.target.value))}
                className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
              >
                <option value={6}>6" spacing (High stress)</option>
                <option value={12}>12" spacing (Standard slab)</option>
                <option value={18}>18" spacing (Light load)</option>
                <option value={24}>24" spacing (Temp control mesh)</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Lap Overlap Waste (%)</label>
              <input 
                type="number" min="0" max="30"
                value={waste} 
                onChange={(e) => setWaste(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
              />
            </div>
          </div>

          {/* Rebar size selector */}
          <div>
            <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray block mb-2">Rebar Size (ASTM Standard)</label>
            <div className="grid grid-cols-5 gap-2">
              {['#3', '#4', '#5', '#6', '#8'].map((size) => (
                <button
                  key={size}
                  onClick={() => setRebarSize(size)}
                  className={`px-2 py-2 text-xs font-semibold rounded border transition-all cursor-pointer
                    ${rebarSize === size 
                      ? 'bg-brand-navy border-brand-navy text-white shadow-sm' 
                      : 'bg-brand-alt border-brand-stone text-brand-navy hover:bg-brand-beige'}`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="text-[9px] font-mono text-brand-olive mt-2 uppercase tracking-wide">
              {rebarSize === '#3' && '● #3: 3/8-inch diameter (Light slab temperature steel).'}
              {rebarSize === '#4' && '● #4: 1/2-inch diameter (Residential & driveway slab reinforcement).'}
              {rebarSize === '#5' && '● #5: 5/8-inch diameter (Foundations, retaining walls, residential columns).'}
              {rebarSize === '#6' && '● #6: 3/4-inch diameter (Bridge columns, highway retaining barriers).'}
              {rebarSize === '#8' && '● #8: 1-inch diameter (Heavy civic structures & extreme load piers).'}
            </p>
          </div>

          {/* Action */}
          <button 
            onClick={() => addToast('Rebar calculations added to clipboard!', 'success')}
            className="w-full mt-2 bg-[#C68B59] hover:bg-brand-navy text-brand-navy hover:text-white transition-colors py-2.5 rounded font-semibold text-xs cursor-pointer"
          >
            Export Rebar Schedule
          </button>
        </div>

        {/* Results Panel */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="bg-brand-navy text-white p-6 rounded-xl border border-brand-navy-light shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 blueprint-grid opacity-10 w-32 h-32" />
            
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#C68B59]">Reinforcement Schedule</h3>
            
            <div className="mt-6 flex flex-col gap-5">
              <div>
                <p className="text-[10px] text-white/50 uppercase font-mono">Total Length Required</p>
                <p className="text-3xl font-serif font-bold text-white mt-1">
                  {Math.round(totalLengthWithOverlap).toLocaleString()} <span className="text-base font-sans font-normal text-white/60">Linear Feet</span>
                </p>
                <p className="text-[10px] font-mono text-white/40 mt-1">Includes {waste}% overlap overlap ({Math.round(rawTotalLength)} raw)</p>
              </div>

              <hr className="border-white/10" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[9px] text-white/50 uppercase font-mono">Standard 20ft Bars</p>
                  <p className="text-lg font-bold text-[#FAF9F6]">{standardBars20ft} bars</p>
                </div>
                <div>
                  <p className="text-[9px] text-white/50 uppercase font-mono">Material Cost</p>
                  <p className="text-lg font-bold text-[#C68B59]">${estimatedCost.toLocaleString()}</p>
                </div>
              </div>

              <hr className="border-white/10" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[9px] text-white/50 uppercase font-mono">Total Weight (lbs)</p>
                  <p className="text-lg font-bold text-[#FAF9F6]">{Math.round(totalWeightLbs).toLocaleString()} lbs</p>
                  <p className="text-[8px] text-white/40 font-mono mt-0.5">{weightPerFt} lbs/ft for {rebarSize}</p>
                </div>
                <div>
                  <p className="text-[9px] text-white/50 uppercase font-mono">Tonnage Equivalent</p>
                  <p className="text-lg font-bold text-[#FAF9F6]">{totalWeightTons.toFixed(2)} tons</p>
                </div>
              </div>
            </div>
          </div>

          {/* Spacing reference */}
          <div className="bg-brand-alt border border-brand-stone p-4 rounded-xl text-xs flex flex-col gap-3">
            <span className="font-mono text-[9px] uppercase tracking-wider text-brand-olive font-bold">Reinforcement Detail</span>
            <p className="text-brand-warmgray leading-relaxed text-[11px]">
              Bar spacing must never exceed 3 times the slab thickness (e.g. 18" max for a 6" slab) or 18" total spacing to satisfy concrete shrinkage control metrics.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

// 3. PROJECT COST ESTIMATOR CALCULATOR
function CostEstimatorCalculator() {
  const { navigateTo, addToast } = usePlatform();
  const [projectType, setProjectType] = useState<'residential' | 'commercial' | 'landmark' | 'infrastructure'>('residential');
  const [sqft, setSqft] = useState(5000);
  const [tier, setTier] = useState<'standard' | 'premium' | 'luxury'>('premium');
  const [regionMultiplier, setRegionMultiplier] = useState(1.1); // Mountain West (1.1), Pacific NW (1.2), NY/SF (1.4), South (0.95)

  // Cost multipliers
  const typeCosts: Record<string, number> = {
    residential: 180,
    commercial: 260,
    landmark: 420,
    infrastructure: 580,
  };

  const tierMultipliers: Record<string, number> = {
    standard: 0.85,
    premium: 1.0,
    luxury: 1.35,
  };

  // Base raw cost
  const costPerSqft = Math.round(typeCosts[projectType] * tierMultipliers[tier] * regionMultiplier);
  const totalBaseCost = costPerSqft * sqft;

  // Breakdown percentages
  const breakdownPercent = {
    concrete: 0.18,
    framing: 0.28,
    exterior: 0.22,
    finishes: 0.20,
    permits: 0.12,
  };

  const breakdownCosts = {
    concrete: Math.round(totalBaseCost * breakdownPercent.concrete),
    framing: Math.round(totalBaseCost * breakdownPercent.framing),
    exterior: Math.round(totalBaseCost * breakdownPercent.exterior),
    finishes: Math.round(totalBaseCost * breakdownPercent.finishes),
    permits: Math.round(totalBaseCost * breakdownPercent.permits),
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 font-sans">
      <button 
        onClick={() => navigateTo('calculators')}
        className="flex items-center gap-1.5 text-xs text-brand-warmgray hover:text-brand-navy mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Estimators
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Input Controls */}
        <div className="lg:col-span-6 bg-white border border-brand-stone p-6 rounded-xl shadow-sm flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-brand-navy">Structural Take-Off Parameters</h2>
            <p className="text-[11px] text-brand-warmgray">Generate early-stage bids based on design criteria.</p>
          </div>

          {/* Project Type */}
          <div>
            <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray block mb-2">Structure Archetype</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'residential', label: 'Custom Luxury Estate' },
                { id: 'commercial', label: 'Office & Commercial Hub' },
                { id: 'landmark', label: 'Civic / Institutional Landmark' },
                { id: 'infrastructure', label: 'Highway / Bridge Link' }
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setProjectType(type.id as any)}
                  className={`px-3 py-2.5 text-xs font-semibold rounded border text-left transition-all cursor-pointer
                    ${projectType === type.id 
                      ? 'bg-brand-navy border-brand-navy text-white shadow-sm' 
                      : 'bg-brand-alt border-brand-stone text-brand-navy hover:bg-brand-beige'}`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Square footage slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Slab Footprint Area</label>
              <span className="text-xs font-bold text-brand-navy">{sqft.toLocaleString()} SQ FT</span>
            </div>
            <input 
              type="range" min="1000" max="50000" step="500" value={sqft} 
              onChange={(e) => setSqft(parseInt(e.target.value))}
              className="w-full accent-[#C68B59]"
            />
          </div>

          {/* Quality Tier class */}
          <div>
            <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray block mb-2">Quality & Finishing Tier</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'standard', label: 'AIA Standard', desc: 'Code compliance' },
                { id: 'premium', label: 'AIA Premium', desc: 'Exposed structures' },
                { id: 'luxury', label: 'Luxury Brutalist', desc: 'Custom cement designs' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setTier(item.id as any)}
                  className={`px-2 py-2 rounded border text-left flex flex-col transition-all cursor-pointer
                    ${tier === item.id 
                      ? 'bg-brand-navy border-brand-navy text-white shadow-sm' 
                      : 'bg-brand-alt border-brand-stone text-brand-navy hover:bg-brand-beige'}`}
                >
                  <span className="text-xs font-semibold">{item.label}</span>
                  <span className={`text-[8px] mt-0.5 ${tier === item.id ? 'text-white/60' : 'text-brand-warmgray'}`}>{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Regional Multiplier */}
          <div>
            <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray block mb-2">Geographical Cost Index</label>
            <select
              value={regionMultiplier}
              onChange={(e) => setRegionMultiplier(parseFloat(e.target.value))}
              className="w-full bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
            >
              <option value={0.95}>Mountain West / Mid-Market (0.95x)</option>
              <option value={1.1}>Pacific Northwest / Coast (1.1x)</option>
              <option value={1.25}>Metropolitan High-Cost (1.25x)</option>
              <option value={1.4}>Tier-1 Urban Restricted: NY / SF (1.4x)</option>
            </select>
          </div>
        </div>

        {/* Output Panel & Charts */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* Main cost box */}
          <div className="bg-brand-navy text-white p-6 rounded-xl border border-brand-navy-light shadow-lg">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#C68B59]">Compiled Proposal Estimate</h3>
            <p className="text-4xl font-serif font-bold text-white mt-3">
              ${totalBaseCost.toLocaleString()}
            </p>
            <div className="flex justify-between text-[10px] text-white/50 font-mono mt-2 uppercase tracking-wide">
              <span>Approx ${costPerSqft} / sq ft</span>
              <span>Class: {tier} Architectural</span>
            </div>
          </div>

          {/* Visual stacked breakdown bar */}
          <div className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm flex flex-col gap-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-brand-navy font-bold">Cost Allocation Breakdown</h3>
            
            {/* Visual SVG percentage bar */}
            <div className="w-full h-4 rounded-full overflow-hidden flex bg-brand-alt">
              <div style={{ width: '18%' }} className="bg-[#C68B59] h-full" title="Concrete (18%)" />
              <div style={{ width: '28%' }} className="bg-[#8B9474] h-full" title="Framing (28%)" />
              <div style={{ width: '22%' }} className="bg-[#4D908E] h-full" title="Exterior Shell (22%)" />
              <div style={{ width: '20%' }} className="bg-[#577590] h-full" title="Finishes (20%)" />
              <div style={{ width: '12%' }} className="bg-[#C36B50] h-full" title="Engineering (12%)" />
            </div>

            {/* Listed Breakdown values */}
            <div className="flex flex-col gap-2 mt-2">
              {[
                { label: 'Foundations & Concrete (18%)', val: breakdownCosts.concrete, color: 'bg-[#C68B59]' },
                { label: 'Structural Steel / Framing (28%)', val: breakdownCosts.framing, color: 'bg-[#8B9474]' },
                { label: 'Exterior Cladding & Glazing (22%)', val: breakdownCosts.exterior, color: 'bg-[#4D908E]' },
                { label: 'Interior Fit-out & Services (20%)', val: breakdownCosts.finishes, color: 'bg-[#577590]' },
                { label: 'Engineering & Permit Fees (12%)', val: breakdownCosts.permits, color: 'bg-[#C36B50]' }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                    <span className="text-brand-warmgray">{item.label}</span>
                  </div>
                  <span className="font-semibold text-brand-navy">${item.val.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => addToast('Estimates generated and saved!', 'success')}
              className="w-full mt-4 bg-brand-alt hover:bg-brand-beige border border-brand-stone transition-colors py-2 rounded text-xs font-semibold text-brand-navy cursor-pointer flex justify-center items-center gap-1.5"
            >
              Export Detail breakdown sheet
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
