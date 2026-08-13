import React, { useState, useEffect } from 'react';
import { NavbarHeader } from './components/NavbarHeader';
import { NostalgicHero } from './components/NostalgicHero';
import { RotatingQuotes } from './components/RotatingQuotes';
import { MemoryVault } from './components/MemoryVault';
import { BihariSoundboard } from './components/BihariSoundboard';
import { RadioTuner } from './components/RadioTuner';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { FooterSection } from './components/FooterSection';
import { 
  playChaiSipSound, 
  playDholakBeat, 
  playGardaConfettiSound, 
  playRadioStaticTuning 
} from './utils/soundEffects';

// Import local generated images
import heroImg from './assets/images/bihari_babu_hero_1786640776498.jpg';
import albumArtImg from './assets/images/bihari_album_art_1786640790670.jpg';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

export default function App() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [gamchhaTheme, setGamchhaTheme] = useState<'red' | 'blue' | 'mustard'>('red');
  const [particles, setParticles] = useState<Particle[]>([]);

  // Trigger Garda Confetti Explosion Particles
  const triggerGardaConfetti = () => {
    const colors = ['#c85a28', '#e58e26', '#f8a84a', '#fef08a', '#dc2626', '#16a34a'];
    const newParticles: Particle[] = [];
    for (let i = 0; i < 35; i++) {
      newParticles.push({
        id: Math.random(),
        x: Math.random() * 100,
        y: Math.random() * 80 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 12 + 6,
      });
    }
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 2500);
  };

  // Keyboard Interaction Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid firing shortcuts when typing in inputs
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      } else if (e.code === 'KeyS') {
        if (soundEnabled) playDholakBeat();
      } else if (e.code === 'KeyC') {
        if (soundEnabled) playChaiSipSound();
      } else if (e.code === 'KeyG') {
        if (soundEnabled) playGardaConfettiSound();
        triggerGardaConfetti();
      } else if (e.code === 'KeyR') {
        if (soundEnabled) playRadioStaticTuning();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [soundEnabled]);

  return (
    <div className={`min-h-screen bg-[#1a0f0a] text-[#f4e4bc] relative font-serif selection:bg-[#d97706] selection:text-white ${
      gamchhaTheme === 'blue' ? 'theme-blue' : gamchhaTheme === 'mustard' ? 'theme-mustard' : ''
    }`}>
      
      {/* Immersive UI Dot Matrix Pattern Background */}
      <div className="fixed inset-0 bg-dot-matrix opacity-20 pointer-events-none z-0" />

      {/* Top Multi-Color Gamchha Stripe */}
      <div className="fixed top-0 left-0 w-full h-1.5 flex z-50 pointer-events-none">
        <div className="flex-1 bg-[#ef4444]" />
        <div className="flex-1 bg-white opacity-90" />
        <div className="flex-1 bg-[#ef4444]" />
        <div className="flex-1 bg-white opacity-90" />
        <div className="flex-1 bg-[#ef4444]" />
      </div>
      
      {/* Background Film Grain */}
      <div className="fixed inset-0 bg-grain pointer-events-none opacity-40 z-30" />

      {/* Floating Confetti Layer */}
      {particles.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full animate-ping opacity-90 shadow-[0_0_10px_currentColor]"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                color: p.color,
                animationDuration: `${Math.random() * 1.5 + 1}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Top Header */}
      <NavbarHeader
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onChaiClick={() => {
          if (soundEnabled) playChaiSipSound();
        }}
      />

      {/* Main Content Sections */}
      <main className="w-full">
        <NostalgicHero
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying(!isPlaying)}
          onGardaTrigger={triggerGardaConfetti}
          gamchhaTheme={gamchhaTheme}
          setGamchhaTheme={setGamchhaTheme}
          heroImageSrc={heroImg}
        />

        <RotatingQuotes />

        <MemoryVault albumArtSrc={albumArtImg} />

        <BihariSoundboard onTriggerConfetti={triggerGardaConfetti} />

        <RadioTuner />
      </main>

      {/* Footer */}
      <FooterSection />

      {/* Fixed Bottom Glassmorphism Audio Player */}
      <AudioPlayerBar
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        albumArtSrc={albumArtImg}
      />

    </div>
  );
}

