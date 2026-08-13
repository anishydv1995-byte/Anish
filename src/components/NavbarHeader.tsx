import React, { useState, useEffect } from 'react';
import { Flame, Radio, TrainTrack, Sparkles, Volume2, VolumeX, Coffee, ShieldAlert } from 'lucide-react';
import { playChaiSipSound, playTrainWhistleSound } from '../utils/soundEffects';

interface NavbarHeaderProps {
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  onChaiClick: () => void;
}

export const NavbarHeader: React.FC<NavbarHeaderProps> = ({
  soundEnabled,
  setSoundEnabled,
  onChaiClick,
}) => {
  const [patnaTime, setPatnaTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // IST time format
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setPatnaTime(now.toLocaleTimeString('en-IN', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#d97706]/30 bg-[#1a0f0a]/90 backdrop-blur-md px-4 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs md:text-sm">
        
        {/* Left Side: Brand & Patna Live Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 px-3 py-1 rounded-sm bg-[#2a1a12]/80 border-l-4 border-[#d97706] border-y border-r border-[#d97706]/30 shadow-inner">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d97706] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f59e0b]"></span>
            </span>
            <span className="font-teko text-base md:text-lg tracking-widest text-[#f4e4bc] font-bold">
              PATNA CHRONICLES: <span className="text-[#d97706]">{patnaTime || '10:05 AM IST'}</span>
            </span>
          </div>

          {/* Gamchha Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#ef4444]/90 text-white border border-white/20 shadow-sm font-serif">
            <ShieldAlert className="w-3.5 h-3.5 text-white" />
            <span className="font-bold text-xs tracking-wider uppercase">SOUL OF ARYAVARTA</span>
          </div>
        </div>

        {/* Center / Right Quick Stats */}
        <div className="flex items-center flex-wrap gap-2 md:gap-4">
          
          {/* Chai Hotspot Button */}
          <button
            onClick={() => {
              playChaiSipSound();
              onChaiClick();
            }}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2a1a12]/80 hover:bg-[#3a2217] text-[#f4e4bc] border border-[#d97706]/40 hover:border-[#d97706] transition cursor-pointer active:scale-95 group"
            title="Click for hot chai sip sound!"
          >
            <Coffee className="w-3.5 h-3.5 text-[#d97706] group-hover:rotate-12 transition-transform" />
            <span className="font-medium text-xs">Chai: <span className="text-[#d97706] font-bold">Khowkh Garam</span></span>
          </button>

          {/* Sattu Power Indicator */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2a1a12]/50 border border-[#d97706]/30 text-[#f4e4bc]">
            <Flame className="w-3.5 h-3.5 text-[#d97706]" />
            <span className="font-mono text-xs uppercase tracking-wider">Sattu: <span className="text-[#d97706]">85%</span></span>
          </div>

          {/* Station Whistle Trigger */}
          <button
            onClick={() => playTrainWhistleSound()}
            className="hidden md:flex items-center gap-1 px-3 py-1 rounded bg-[#2a1a12] hover:bg-[#3d2417] border border-[#d97706]/40 text-[#d97706] hover:text-[#fbbf24] text-xs font-semibold transition active:scale-95"
            title="Play Railway Horn"
          >
            <TrainTrack className="w-3.5 h-3.5" />
            <span className="uppercase tracking-wider text-[11px]">Patna Whistle</span>
          </button>

          {/* Sound Synthesizer Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold transition cursor-pointer ${
              soundEnabled
                ? 'bg-[#d97706]/20 border-[#d97706] text-[#fbbf24]'
                : 'bg-zinc-800/60 border-zinc-700 text-zinc-400'
            }`}
            title="Toggle Web Audio SFX"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#d97706]" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline font-mono text-[11px] uppercase">{soundEnabled ? 'SFX ON' : 'SFX MUTED'}</span>
          </button>

        </div>

      </div>
    </header>
  );
};
