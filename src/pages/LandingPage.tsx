import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import {
  ArrowRight,
  Boxes,
  Cpu,
  Droplets,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  Recycle,
  Award,
  Layers,
} from 'lucide-react';
import { CircularProcessRing } from '../components/visuals/CircularProcessRing';

interface LandingPageProps {
  onEnterSimulation: () => void;
  onExploreFacility: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onEnterSimulation,
  onExploreFacility,
}) => {
  return (
    <div className="min-h-screen bg-obsidian text-textPrimary relative overflow-x-hidden selection:bg-biotech selection:text-obsidian">
      {/* Background Blueprint Grid & Vignette */}
      <div className="absolute inset-0 bg-grid-blueprint pointer-events-none opacity-60" />
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />

      {/* Top Header */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-midnight border border-cyan-glow/40 flex items-center justify-center shadow-[0_0_20px_-3px_rgba(50,230,255,0.4)]">
            <span className="font-mono font-black text-xl bg-gradient-to-r from-cyan-glow to-biotech bg-clip-text text-transparent">
              S2C
            </span>
          </div>
          <div>
            <span className="font-black tracking-widest text-base uppercase text-textPrimary">
              SHELL2CLEAR
            </span>
            <div className="text-[10px] font-mono text-cyan-glow tracking-wider">
              BIO-VALORIZATION OS
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-midnight/80 border border-borderDark text-xs font-mono text-textSecondary">
            <Award className="w-3.5 h-3.5 text-amber-neon" />
            <span>BIOVALOR’26 | WASTE TO WEALTH</span>
          </div>

          <button
            onClick={onEnterSimulation}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-midnight hover:bg-elevated border border-cyan-glow/40 text-cyan-glow hover:text-white text-xs font-mono font-bold tracking-wider transition-all shadow-[0_0_15px_-4px_rgba(50,230,255,0.3)]"
          >
            <span>LAUNCH CONSOLE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[75vh]">
          {/* Left Column: Mission, Wordmark & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-biotech/10 border border-biotech/30 text-xs font-mono text-biotech-light">
              <span className="w-2 h-2 rounded-full bg-biotech animate-pulse" />
              <span>CIRCULAR BIOTECHNOLOGY OPERATING SYSTEM</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                SHELL<span className="bg-gradient-to-r from-cyan-glow via-biotech to-emerald-neon bg-clip-text text-transparent">2</span>CLEAR
              </h1>
              <p className="text-lg sm:text-2xl font-mono uppercase tracking-widest text-cyan-glow font-bold">
                FROM SHELL WASTE TO CLEANER WATER
              </p>
            </div>

            <p className="text-sm sm:text-base text-textSecondary max-w-2xl leading-relaxed">
              Resource-Efficient Recovery of Chitin from Shrimp and Crab Shell Waste and Conversion to Chitosan for Textile Wastewater Treatment. Demonstrating closed-loop bio-refining, charge-neutralization flocculation, and transparent circular economics.
            </p>

            {/* Scientific Specs Badges */}
            <div className="grid grid-cols-3 gap-3 max-w-lg font-mono text-xs pt-2">
              <div className="p-3 rounded-xl bg-midnight/90 border border-borderDark">
                <span className="text-[10px] text-textMuted uppercase block">Feedstock</span>
                <span className="font-bold text-textPrimary">Crustacean Shells</span>
              </div>
              <div className="p-3 rounded-xl bg-midnight/90 border border-borderDark">
                <span className="text-[10px] text-textMuted uppercase block">Active Polymer</span>
                <span className="font-bold text-cyan-glow">Bio-Chitosan DD&gt;85%</span>
              </div>
              <div className="p-3 rounded-xl bg-midnight/90 border border-borderDark">
                <span className="text-[10px] text-textMuted uppercase block">Target Effluent</span>
                <span className="font-bold text-emerald-neon">Textile Reactive Dyes</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={onEnterSimulation}
                className="px-7 py-3.5 rounded-xl font-mono font-bold text-sm tracking-wider bg-gradient-to-r from-cyan-glow via-biotech to-emerald-neon text-obsidian shadow-[0_0_30px_-5px_rgba(50,230,255,0.5)] hover:opacity-95 transition-all flex items-center justify-center gap-2.5 group"
              >
                <Cpu className="w-4 h-4" />
                <span>INITIALIZE SIMULATION</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreFacility}
                className="px-6 py-3.5 rounded-xl font-mono font-bold text-sm tracking-wider bg-midnight hover:bg-elevated border border-borderDark hover:border-cyan-glow/40 text-textPrimary transition-all flex items-center justify-center gap-2"
              >
                <Boxes className="w-4 h-4 text-cyan-glow" />
                <span>EXPLORE 3D FACILITY</span>
              </button>
            </div>

            {/* Scientific Disclaimer Annotation */}
            <div className="flex items-center gap-2 text-[11px] font-mono text-textMuted pt-2">
              <ShieldCheck className="w-4 h-4 text-biotech shrink-0" />
              <span>BioValor’26 Rule Adherent: Illustrative simulations strictly separated from verified laboratory records.</span>
            </div>
          </div>

          {/* Right Column: 3D Animated Molecule / Plant Preview */}
          <div className="lg:col-span-5 h-[380px] sm:h-[460px] relative rounded-3xl overflow-hidden border border-borderDark corner-brackets bg-midnight/40 backdrop-blur-md shadow-2xl">
            <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
              <ambientLight intensity={0.7} />
              <directionalLight position={[10, 10, 5]} intensity={1.5} color="#32E6FF" />
              <pointLight position={[-5, -5, -2]} intensity={1.0} color="#00D6B0" />

              <Suspense fallback={null}>
                <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.8}>
                  {/* Organic Distorted Sphere simulating Chitosan Polyelectrolyte Matrix */}
                  <Sphere args={[1.4, 64, 64]} position={[0, 0, 0]}>
                    <MeshDistortMaterial
                      color="#00D6B0"
                      attach="material"
                      distort={0.42}
                      speed={2.2}
                      roughness={0.25}
                      metalness={0.8}
                      emissive="#003B31"
                      wireframe={false}
                    />
                  </Sphere>
                  {/* Outer Orbital Rings */}
                  <mesh rotation={[Math.PI / 3, 0, 0]}>
                    <torusGeometry args={[2.0, 0.02, 16, 100]} />
                    <meshBasicMaterial color="#32E6FF" opacity={0.6} transparent />
                  </mesh>
                  <mesh rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
                    <torusGeometry args={[2.2, 0.02, 16, 100]} />
                    <meshBasicMaterial color="#65FF9A" opacity={0.4} transparent />
                  </mesh>
                </Float>
              </Suspense>

              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
            </Canvas>

            {/* Floating Scientific Annotations on 3D Box */}
            <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-midnight/90 border border-borderDark text-[10px] font-mono backdrop-blur-md">
              <span className="text-textMuted block">Poly(β-(1→4)-D-glucosamine)</span>
              <span className="text-cyan-glow font-bold">Cationic Charge Density: +1.4 meq/g</span>
            </div>

            <div className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-midnight/90 border border-borderDark text-[10px] font-mono text-right backdrop-blur-md">
              <span className="text-textMuted block">Estimated Chitosan Yield</span>
              <span className="text-biotech font-bold">124.95 kg / 1,000 kg shells</span>
            </div>
          </div>
        </div>

        {/* Circular Process Ribbon Flow */}
        <div className="pt-16">
          <CircularProcessRing currentStageId={1} />
        </div>
      </main>
    </div>
  );
};
