import React, { useState, useEffect } from 'react';
import { Radio, Coffee, Sparkles, Disc, Volume2, ShieldAlert, Zap, Flame, RotateCcw } from 'lucide-react';
import { playRadioStaticTuning, playChaiSipSound, playDholakBeat, playGardaConfettiSound } from '../utils/soundEffects';

interface NostalgicHeroProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onGardaTrigger: () => void;
  gamchhaTheme: 'red' | 'blue' | 'mustard';
  setGamchhaTheme: (theme: 'red' | 'blue' | 'mustard') => void;
  heroImageSrc: string;
}

export const NostalgicHero: React.FC<NostalgicHeroProps> = ({
  isPlaying,
  onTogglePlay,
  onGardaTrigger,
  gamchhaTheme,
  setGamchhaTheme,
  heroImageSrc,
}) => {
  const [frequency, setFrequency] = useState<number>(102.6);
  const [steamActive, setSteamActive] = useState<boolean>(false);
  const [dialRotation, setDialRotation] = useState<number>(45);

  const handleRadioTune = () => {
    playRadioStaticTuning();
    const newFreq = (Math.random() * (108.0 - 88.0) + 88.0).toFixed(1);
    setFrequency(parseFloat(newFreq));
    setDialRotation((prev) => (prev + 60) % 360);
  };

  const handleChaiDrink = () => {
    playChaiSipSound();
    setSteamActive(true);
    setTimeout(() => setSteamActive(false), 3000);
  };

  // Gamchha pattern styles
  const gamchhaColors = {
    red: 'from-red-800 to-red-950 border-red-500/40 text-red-100',
    blue: 'from-blue-900 to-indigo-950 border-blue-500/40 text-blue-100',
    mustard: 'from-amber-700 to-yellow-950 border-amber-500/40 text-amber-100',
  };

  return (
    <section className="relative w-full pt-8 pb-12 px-4 overflow-hidden border-b border-[#d97706]/30">
      
      {/* Background Glows & Patterns */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a1a12]/80 via-[#1a0f0a] to-[#1a0f0a] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#d97706]/15 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative max-w-6xl mx-auto flex flex-col items-center text-center z-10">
        
        {/* Top Cultural Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2a1a12] border border-[#d97706]/50 text-[#d97706] text-xs font-semibold uppercase tracking-widest mb-4 shadow-lg animate-pulse font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#d97706]" />
          <span>Purvanchal Heritage • Est. Akashvani Patna 1948</span>
          <Sparkles className="w-3.5 h-3.5 text-[#d97706]" />
        </div>

        {/* Large Memorable Title */}
        <h1 className="font-yatra text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#f4e4bc] drop-shadow-[0_4px_12px_rgba(217,119,6,0.3)] tracking-tight leading-none mb-3">
          बिहारी बाबू
        </h1>
        <p className="font-cinzel text-lg sm:text-2xl md:text-3xl text-[#d97706] tracking-widest font-bold mb-6">
          BIHARI BABU
        </p>

        <p className="font-kalam text-lg sm:text-xl text-[#f4e4bc]/90 max-w-2xl mx-auto mb-8 leading-relaxed">
          "The soil of Ganga, the aroma of Sattu, the warmth of Kulhad Chai, and the timeless beats that resonate in every proud Bihari heart."
        </p>

        {/* Central Interactive Artwork & Stage */}
        <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden border-2 border-[#d97706]/40 shadow-[0_10px_40px_rgba(0,0,0,0.8)] bg-[#2a1a12]">
          
          {/* Main Hero Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden group">
            <img
              src={heroImageSrc}
              alt="Bihari Babu Nostalgic Radio & Chai"
              className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105 filter brightness-95 contrast-105"
              referrerPolicy="no-referrer"
            />
            
            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0a] via-transparent to-black/40" />

            {/* Interactive Hotspot 1: Radio Dial (Top Right of image) */}
            <div className="absolute top-6 right-6 md:top-10 md:right-10 flex flex-col items-center">
              <button
                onClick={handleRadioTune}
                className="relative group p-3 rounded-full bg-[#1a0f0a]/90 border-2 border-[#d97706] text-[#d97706] shadow-[0_0_20px_rgba(217,119,6,0.5)] hover:scale-110 active:scale-95 transition cursor-pointer"
                title="Click to Tune Radio Station!"
              >
                <Radio className="w-6 h-6 md:w-8 md:h-8" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97706] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#f59e0b]"></span>
                </span>
              </button>
              <div className="mt-2 px-2.5 py-1 rounded bg-black/80 border border-[#d97706]/40 text-[#f59e0b] text-xs font-mono font-bold shadow-md">
                {frequency} MHz
              </div>
            </div>

            {/* Interactive Hotspot 2: Kulhad Chai (Bottom Left of image) */}
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 flex items-center gap-3">
              <button
                onClick={handleChaiDrink}
                className="relative p-3 md:p-4 rounded-full bg-[#2a1a12]/90 border-2 border-[#d97706] text-[#f59e0b] shadow-lg hover:scale-110 active:scale-95 transition cursor-pointer"
                title="Sip Hot Kulhad Chai!"
              >
                <Coffee className="w-6 h-6 md:w-8 md:h-8" />
                
                {/* Steam Particles */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-1 pointer-events-none">
                  <span className={`w-1 h-5 bg-amber-200/60 rounded-full blur-[1px] ${steamActive ? 'animate-steam-1' : 'opacity-40'}`}></span>
                  <span className={`w-1 h-5 bg-amber-300/60 rounded-full blur-[1px] ${steamActive ? 'animate-steam-2' : 'opacity-40'}`}></span>
                </div>
              </button>
              <div className="text-left bg-black/80 backdrop-blur-sm p-2 rounded border border-[#d97706]/40 text-xs">
                <p className="text-[#d97706] font-bold">Kulhad Chai</p>
                <p className="text-[#f4e4bc]/80">Click to Sip!</p>
              </div>
            </div>

            {/* Interactive Hotspot 3: Play / Pause Cassette Deck (Center Bottom) */}
            <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 flex items-center gap-3">
              <button
                onClick={onTogglePlay}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d97706] to-[#b45309] text-white font-bold text-sm md:text-base shadow-[0_0_25px_rgba(217,119,6,0.6)] hover:brightness-110 active:scale-95 transition cursor-pointer"
              >
                <Disc className={`w-5 h-5 ${isPlaying ? 'animate-spin-slow text-yellow-200' : ''}`} />
                <span>{isPlaying ? 'Pause Sangeet' : 'Play Bihari Beats'}</span>
              </button>
            </div>

            {/* Overlay Gamchha Tag */}
            <div className="absolute top-6 left-6 hidden sm:block">
              <div className={`px-3 py-1.5 rounded-lg border bg-gradient-to-r ${gamchhaColors[gamchhaTheme]} shadow-lg text-xs font-bold tracking-wide flex items-center gap-2`}>
                <ShieldAlert className="w-4 h-4" />
                <span>GAMCHHA WEAVE: {gamchhaTheme.toUpperCase()}</span>
                <button
                  onClick={() => {
                    const nextTheme = gamchhaTheme === 'red' ? 'blue' : gamchhaTheme === 'blue' ? 'mustard' : 'red';
                    setGamchhaTheme(nextTheme);
                  }}
                  className="ml-1 p-1 hover:bg-black/30 rounded text-amber-200 cursor-pointer"
                  title="Switch Gamchha Weave Pattern"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>

          {/* Quick Action Control Strip */}
          <div className="p-4 bg-[#1a0f0a] border-t border-[#d97706]/30 grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-4 text-xs font-semibold text-[#f4e4bc]">
            
            <button
              onClick={() => {
                playDholakBeat();
              }}
              className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-[#2a1a12] hover:bg-[#3d2417] border border-[#d97706]/30 hover:border-[#d97706] transition cursor-pointer active:scale-95 text-[#d97706]"
            >
              <Volume2 className="w-4 h-4" />
              <span>[S] Dholak Beat</span>
            </button>

            <button
              onClick={() => {
                playGardaConfettiSound();
                onGardaTrigger();
              }}
              className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-[#2a1a12] hover:bg-[#3d2417] border border-[#d97706]/30 hover:border-[#d97706] transition cursor-pointer active:scale-95 text-[#d97706]"
            >
              <Zap className="w-4 h-4" />
              <span>[G] Garda Uda Diye!</span>
            </button>

            <button
              onClick={handleRadioTune}
              className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-[#2a1a12] hover:bg-[#3d2417] border border-[#d97706]/30 hover:border-[#d97706] transition cursor-pointer active:scale-95 text-[#d97706]"
            >
              <Radio className="w-4 h-4" />
              <span>[R] Radio Station</span>
            </button>

            <button
              onClick={handleChaiDrink}
              className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-[#2a1a12] hover:bg-[#3d2417] border border-[#d97706]/30 hover:border-[#d97706] transition cursor-pointer active:scale-95 text-[#d97706]"
            >
              <Coffee className="w-4 h-4" />
              <span>[C] Sip Hot Tea</span>
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};
