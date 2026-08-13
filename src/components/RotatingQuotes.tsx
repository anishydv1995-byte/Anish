import React, { useState, useEffect } from 'react';
import { NOSTALGIC_QUOTES, Quote } from '../data/bihariData';
import { Quote as QuoteIcon, ChevronLeft, ChevronRight, Pause, Play, Copy, Check, Sparkles } from 'lucide-react';

export const RotatingQuotes: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % NOSTALGIC_QUOTES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const currentQuote: Quote = NOSTALGIC_QUOTES[currentIndex];

  const handleCopy = () => {
    const textToCopy = `"${currentQuote.textHindi}" — ${currentQuote.authorOrSource} (#BihariBabuNostalgia)`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full py-10 px-4 bg-[#1a0f0a] border-y border-[#d97706]/30 relative overflow-hidden">
      
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#d97706]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <QuoteIcon className="w-5 h-5 text-[#d97706]" />
            <h2 className="font-teko text-2xl md:text-3xl tracking-wider text-[#d97706] font-bold">
              KISSA KHAZANA • NOSTALGIC QUOTES & MEMORIES
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#d97706] font-bold">
              {currentIndex + 1} / {NOSTALGIC_QUOTES.length}
            </span>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-1.5 rounded-md bg-[#2a1a12] border border-[#d97706]/40 text-[#d97706] hover:text-white transition cursor-pointer"
              title={isPaused ? 'Resume Slideshow' : 'Pause Slideshow'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Quote Card */}
        <div className="relative p-6 sm:p-8 rounded-2xl bg-[#2a1a12]/90 border border-[#d97706]/40 shadow-2xl backdrop-blur-md transition-all duration-500 min-h-[200px] flex flex-col justify-between">
          
          {/* Progress Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#1a0f0a] rounded-t-2xl overflow-hidden">
            <div
              key={currentIndex}
              className={`h-full bg-gradient-to-r from-[#d97706] to-[#f59e0b] ${
                !isPaused ? 'animate-[progress_5s_linear]' : 'w-full'
              }`}
              style={{
                animationDuration: '5000ms',
              }}
            />
          </div>

          <div>
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1a0f0a] border border-[#d97706]/50 text-[#f59e0b] text-xs font-bold mb-4 font-serif">
              <Sparkles className="w-3 h-3 text-[#d97706]" />
              <span>{currentQuote.tag}</span>
            </div>

            {/* Hindi Main Text */}
            <h3 className="font-rozha text-2xl sm:text-3xl md:text-4xl text-[#f4e4bc] leading-snug mb-3">
              "{currentQuote.textHindi}"
            </h3>

            {/* English Translation */}
            <p className="font-kalam text-lg sm:text-xl text-[#f4e4bc]/80">
              {currentQuote.textEnglish}
            </p>
          </div>

          {/* Footer & Controls */}
          <div className="mt-6 pt-4 border-t border-[#d97706]/20 flex flex-wrap items-center justify-between gap-4">
            
            <span className="text-xs sm:text-sm font-cinzel font-semibold text-[#d97706]">
              — {currentQuote.authorOrSource}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a0f0a] hover:bg-[#3d2417] border border-[#d97706]/40 text-xs text-[#f59e0b] transition cursor-pointer active:scale-95"
                title="Copy Memory"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>

              <button
                onClick={() => setCurrentIndex((prev) => (prev - 1 + NOSTALGIC_QUOTES.length) % NOSTALGIC_QUOTES.length)}
                className="p-2 rounded-lg bg-[#1a0f0a] hover:bg-[#3d2417] border border-[#d97706]/40 text-[#d97706] transition cursor-pointer active:scale-95"
                title="Previous Quote"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => setCurrentIndex((prev) => (prev + 1) % NOSTALGIC_QUOTES.length)}
                className="p-2 rounded-lg bg-[#1a0f0a] hover:bg-[#3d2417] border border-[#d97706]/40 text-[#d97706] transition cursor-pointer active:scale-95"
                title="Next Quote"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
