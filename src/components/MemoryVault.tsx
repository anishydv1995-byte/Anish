import React, { useState } from 'react';
import { MEMORY_VAULT, MemoryCard } from '../data/bihariData';
import { Flame, Radio, TrainTrack, Shirt, CupSoda, Palette, Film, Car, Sparkles, X, Volume2 } from 'lucide-react';
import { 
  playChaiSipSound, 
  playRadioStaticTuning, 
  playTrainWhistleSound, 
  playGardaConfettiSound, 
  playDholakBeat, 
  playHarmoniumChord 
} from '../utils/soundEffects';

interface MemoryVaultProps {
  albumArtSrc: string;
}

export const MemoryVault: React.FC<MemoryVaultProps> = ({ albumArtSrc }) => {
  const [selectedCard, setSelectedCard] = useState<MemoryCard | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const triggerSound = (soundType: MemoryCard['soundType']) => {
    switch (soundType) {
      case 'chai': playChaiSipSound(); break;
      case 'radio': playRadioStaticTuning(); break;
      case 'whistle': playTrainWhistleSound(); break;
      case 'garda': playGardaConfettiSound(); break;
      case 'dholak': playDholakBeat(); break;
      case 'harmonium': playHarmoniumChord(); break;
      default: playChaiSipSound(); break;
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-5 h-5 text-[#e58e26]" />;
      case 'Radio': return <Radio className="w-5 h-5 text-[#e58e26]" />;
      case 'TrainTrack': return <TrainTrack className="w-5 h-5 text-[#e58e26]" />;
      case 'Shirt': return <Shirt className="w-5 h-5 text-[#e58e26]" />;
      case 'CupSoda': return <CupSoda className="w-5 h-5 text-[#e58e26]" />;
      case 'Palette': return <Palette className="w-5 h-5 text-[#e58e26]" />;
      case 'Film': return <Film className="w-5 h-5 text-[#e58e26]" />;
      case 'Car': return <Car className="w-5 h-5 text-[#e58e26]" />;
      default: return <Sparkles className="w-5 h-5 text-[#e58e26]" />;
    }
  };

  return (
    <section className="w-full py-12 px-4 bg-[#1a0f0a] relative border-b border-[#d97706]/30">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2a1a12] border border-[#d97706]/40 text-[#d97706] text-xs font-semibold uppercase tracking-widest mb-3 font-serif">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AUTHENTIC ARTIFACTS & CULTURAL EMBLEMS</span>
          </div>
          <h2 className="font-yatra text-4xl sm:text-6xl text-[#f4e4bc] mb-3">
            स्मृतियों का पिटारा • MEMORY VAULT
          </h2>
          <p className="font-kalam text-[#f4e4bc]/80 text-lg max-w-2xl mx-auto">
            Click on any iconic piece of Bihar’s heritage to unravel its story and trigger authentic soundscapes.
          </p>
        </div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMORY_VAULT.map((card) => (
            <div
              key={card.id}
              onClick={() => {
                triggerSound(card.soundType);
                setSelectedCard(card);
              }}
              className="group relative rounded-2xl bg-[#2a1a12]/90 border border-[#d97706]/30 hover:border-[#d97706] p-5 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(217,119,6,0.25)] cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-[#1a0f0a] border border-[#d97706]/40 group-hover:bg-[#d97706] group-hover:text-white transition-colors">
                    {renderIcon(card.iconName)}
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#1a0f0a] text-[#f59e0b] border border-[#d97706]/30">
                    {card.tag}
                  </span>
                </div>

                <h3 className="font-rozha text-xl text-[#f4e4bc] mb-1 group-hover:text-[#d97706] transition-colors">
                  {card.titleHindi}
                </h3>
                <h4 className="font-cinzel text-xs font-bold text-[#d97706] tracking-wider mb-2">
                  {card.title}
                </h4>

                <p className="font-kalam text-sm text-[#f4e4bc]/80 line-clamp-3 leading-relaxed mb-4">
                  {card.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#d97706]/20 flex items-center justify-between text-xs text-[#d97706] font-semibold">
                <span className="flex items-center gap-1 font-mono text-[11px] uppercase">
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                  <span>Tap to Experience</span>
                </span>
                <span className="text-[#d97706]/60 group-hover:text-[#f59e0b] transition">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal View */}
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-2xl rounded-2xl bg-[#2a1a12] border-2 border-[#d97706] p-6 sm:p-8 shadow-[0_0_50px_rgba(217,119,6,0.4)] text-left">
              
              <button
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#1a0f0a] border border-[#d97706]/40 text-[#f59e0b] hover:bg-[#d97706] hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#1a0f0a] border border-[#d97706]">
                  {renderIcon(selectedCard.iconName)}
                </div>
                <div>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#1a0f0a] text-[#d97706]">
                    {selectedCard.tag}
                  </span>
                  <h3 className="font-rozha text-2xl sm:text-3xl text-[#f4e4bc] mt-1">
                    {selectedCard.titleHindi}
                  </h3>
                </div>
              </div>

              <h4 className="font-cinzel text-sm font-bold text-[#d97706] tracking-wider mb-4">
                {selectedCard.title} — {selectedCard.subtitle}
              </h4>

              <div className="mb-6 rounded-xl overflow-hidden border border-[#d97706]/30 bg-[#1a0f0a] p-4 flex flex-col sm:flex-row gap-4 items-center">
                <img
                  src={albumArtSrc}
                  alt={selectedCard.title}
                  className="w-24 h-24 rounded-lg object-cover border border-[#d97706]/40"
                  referrerPolicy="no-referrer"
                />
                <p className="font-kalam text-base sm:text-lg text-[#f4e4bc] leading-relaxed">
                  {selectedCard.description}
                </p>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => triggerSound(selectedCard.soundType)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#d97706] to-[#b45309] text-white font-bold text-sm shadow-md hover:brightness-110 active:scale-95 transition cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Replay Soundscape</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
