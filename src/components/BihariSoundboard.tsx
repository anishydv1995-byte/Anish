import React, { useState } from 'react';
import { BIHARI_SLANG, SlangCard } from '../data/bihariData';
import { Zap, Volume2, Sparkles, MessageSquare, Flame } from 'lucide-react';
import { 
  playGardaConfettiSound, 
  playDholakBeat, 
  playHarmoniumChord, 
  playTrainWhistleSound,
  playChaiSipSound
} from '../utils/soundEffects';

interface BihariSoundboardProps {
  onTriggerConfetti: () => void;
}

export const BihariSoundboard: React.FC<BihariSoundboardProps> = ({ onTriggerConfetti }) => {
  const [activeSlang, setActiveSlang] = useState<string | null>(null);

  const handlePhraseClick = (slang: SlangCard) => {
    setActiveSlang(slang.id);
    setTimeout(() => setActiveSlang(null), 1000);

    switch (slang.audioCategory) {
      case 'garda':
        playGardaConfettiSound();
        onTriggerConfetti();
        break;
      case 'dholak':
        playDholakBeat();
        break;
      case 'harmonium':
        playHarmoniumChord();
        break;
      case 'whistle':
        playTrainWhistleSound();
        break;
      default:
        playChaiSipSound();
        break;
    }
  };

  return (
    <section className="w-full py-12 px-4 bg-[#1a0f0a] border-t border-[#d97706]/30">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2a1a12] border border-[#d97706]/40 text-[#d97706] text-xs font-semibold uppercase tracking-widest mb-3 font-serif">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>INTERACTIVE DIALOGUE & SLANG SOUNDBOARD</span>
          </div>
          <h2 className="font-yatra text-4xl sm:text-6xl text-[#f4e4bc] mb-3">
            रंगबाज़ बोल-चाल • DESI DIALOGUES
          </h2>
          <p className="font-kalam text-[#f4e4bc]/80 text-lg max-w-2xl mx-auto">
            Click on any legendary phrase to hear its synthesized rhythm and unleash festive energy!
          </p>
        </div>

        {/* Phrases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BIHARI_SLANG.map((slang) => {
            const isActive = activeSlang === slang.id;
            return (
              <button
                key={slang.id}
                onClick={() => handlePhraseClick(slang)}
                className={`relative group text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#d97706] border-white scale-105 shadow-[0_0_30px_rgba(217,119,6,0.8)] text-white'
                    : 'bg-[#2a1a12]/90 border-[#d97706]/30 hover:border-[#d97706] hover:bg-[#3d2417] text-[#f4e4bc]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-rozha text-2xl text-[#f4e4bc] group-hover:text-[#f59e0b] transition-colors">
                    {slang.phraseHindi}
                  </span>
                  <div className={`p-2 rounded-lg ${isActive ? 'bg-white text-[#d97706]' : 'bg-[#1a0f0a] text-[#d97706]'}`}>
                    {slang.audioCategory === 'garda' ? (
                      <Zap className="w-4 h-4 animate-bounce text-[#d97706]" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#d97706]" />
                    )}
                  </div>
                </div>

                <h4 className="font-cinzel text-xs font-bold text-[#d97706] tracking-wider mb-2">
                  "{slang.phrase}"
                </h4>

                <p className="font-kalam text-sm text-[#f4e4bc]/90 mb-2 leading-relaxed">
                  <strong className="text-[#f59e0b]">Meaning:</strong> {slang.meaning}
                </p>

                <p className="text-xs font-mono text-[#f4e4bc]/60 italic">
                  "{slang.example}"
                </p>

                {isActive && (
                  <div className="absolute top-2 right-2 flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-300 animate-ping" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
