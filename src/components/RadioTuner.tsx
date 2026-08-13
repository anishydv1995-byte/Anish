import React, { useState } from 'react';
import { RADIO_CHANNELS, RadioChannel } from '../data/bihariData';
import { Radio, Volume2, Sparkles, RotateCw, Waves } from 'lucide-react';
import { playRadioStaticTuning } from '../utils/soundEffects';

export const RadioTuner: React.FC = () => {
  const [selectedChannel, setSelectedChannel] = useState<RadioChannel>(RADIO_CHANNELS[0]);
  const [isTuning, setIsTuning] = useState<boolean>(false);

  const handleChannelSelect = (channel: RadioChannel) => {
    setIsTuning(true);
    playRadioStaticTuning();
    setTimeout(() => {
      setSelectedChannel(channel);
      setIsTuning(false);
    }, 400);
  };

  return (
    <section className="w-full py-12 px-4 bg-[#1a0f0a] border-t border-[#d97706]/30 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2a1a12] border border-[#d97706]/40 text-[#d97706] text-xs font-semibold uppercase tracking-widest mb-3 font-serif">
            <Radio className="w-3.5 h-3.5" />
            <span>AKASHVANI PATNA • TRANSISTOR RADIO FREQUENCY TUNER</span>
          </div>
          <h2 className="font-yatra text-4xl sm:text-6xl text-[#f4e4bc] mb-3">
            आकाशवाणी रेडियो • RETRO FREQUENCY TUNER
          </h2>
          <p className="font-kalam text-[#f4e4bc]/80 text-lg max-w-2xl mx-auto">
            Rotate the frequency dial or select airwaves below to tune into nostalgic broadcasts.
          </p>
        </div>

        {/* Vintage Radio Console Layout */}
        <div className="rounded-3xl bg-[#2a1a12] border-2 border-[#d97706]/40 p-6 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.9)] relative overflow-hidden">
          
          {/* Wooden Grain Texture Accent */}
          <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" />

          {/* Top Speaker Grille & Dial Screen */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mb-8">
            
            {/* Speaker Grille Accent */}
            <div className="hidden md:flex flex-col gap-1.5 p-4 rounded-xl bg-[#1a0f0a] border border-[#d97706]/30">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-1.5 w-full bg-[#2a1a12] rounded-full" />
              ))}
            </div>

            {/* Glowing Frequency Dial Window */}
            <div className="relative p-6 rounded-2xl bg-[#1a0f0a] border-2 border-[#d97706] shadow-[inset_0_0_20px_rgba(217,119,6,0.3)] text-center">
              
              <div className="flex items-center justify-between text-xs font-mono text-[#d97706] mb-2">
                <span>88 MHz</span>
                <span>AM / FM STEREO</span>
                <span>108 MHz</span>
              </div>

              {/* Dial Needle Indicator */}
              <div className="relative h-12 w-full bg-[#2a1a12] rounded-lg border border-[#d97706]/40 flex items-center justify-center overflow-hidden mb-3">
                <div className="absolute inset-x-0 h-0.5 bg-[#d97706]/30" />
                
                {/* Channel Frequencies Bar */}
                <div className="flex justify-between w-full px-4 text-[10px] font-mono text-zinc-400">
                  <span>91.2</span>
                  <span>98.4</span>
                  <span className="text-[#d97706] font-bold">102.6</span>
                  <span>105.1</span>
                </div>

                {/* Animated Dial Needle */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-red-500 shadow-[0_0_10px_#ef4444] transition-all duration-500"
                  style={{
                    left: `${
                      selectedChannel.id === 1 ? '68%' : selectedChannel.id === 2 ? '42%' : selectedChannel.id === 3 ? '85%' : '18%'
                    }`,
                  }}
                />
              </div>

              {/* Active Channel Display */}
              <div className="flex items-center justify-center gap-2">
                <Waves className={`w-5 h-5 ${isTuning ? 'text-red-500 animate-spin' : 'text-[#d97706] animate-pulse'}`} />
                <span className="font-teko text-2xl text-[#f59e0b] font-bold tracking-wide">
                  {isTuning ? 'TUNING FREQUENCY...' : `${selectedChannel.freq} • ${selectedChannel.name}`}
                </span>
              </div>

            </div>

            {/* Tuning Knob Control */}
            <div className="flex flex-col items-center justify-center">
              <button
                onClick={() => {
                  const nextIdx = (RADIO_CHANNELS.findIndex((c) => c.id === selectedChannel.id) + 1) % RADIO_CHANNELS.length;
                  handleChannelSelect(RADIO_CHANNELS[nextIdx]);
                }}
                className="relative group p-6 rounded-full bg-gradient-to-b from-[#3d2417] to-[#1a0f0a] border-4 border-[#d97706] shadow-[0_0_25px_rgba(217,119,6,0.4)] hover:scale-105 active:rotate-45 transition duration-300 cursor-pointer"
                title="Rotate Frequency Knob"
              >
                <RotateCw className="w-8 h-8 text-[#d97706] group-hover:rotate-180 transition-transform duration-500" />
              </button>
              <span className="mt-2 text-xs font-cinzel font-bold text-[#d97706]">
                ROTATE DIAL KNOB
              </span>
            </div>

          </div>

          {/* Preset Buttons Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RADIO_CHANNELS.map((channel) => {
              const isSelected = selectedChannel.id === channel.id;
              return (
                <button
                  key={channel.id}
                  onClick={() => handleChannelSelect(channel)}
                  className={`p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#d97706] border-white text-white shadow-[0_0_20px_rgba(217,119,6,0.6)]'
                      : 'bg-[#1a0f0a] border-[#d97706]/30 hover:border-[#d97706] text-[#f4e4bc]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-black/40 text-yellow-300">
                      {channel.freq}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider opacity-80">
                      {channel.genre}
                    </span>
                  </div>
                  <h4 className="font-rozha text-base mb-1">{channel.name}</h4>
                  <p className="font-kalam text-xs text-[#f4e4bc]/70 line-clamp-2">
                    {channel.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
