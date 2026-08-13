import React, { useState } from 'react';
import { Heart, Sparkles, CupSoda, BookOpen, Utensils, ShieldCheck } from 'lucide-react';
import { playChaiSipSound } from '../utils/soundEffects';

export const FooterSection: React.FC = () => {
  const [showRecipeModal, setShowRecipeModal] = useState<boolean>(false);

  return (
    <footer className="w-full bg-[#1a0f0a] text-[#f4e4bc] border-t-2 border-[#d97706]/40 pt-12 pb-24 px-4 relative overflow-hidden">
      
      {/* Decorative Gamchha Top Border Accent */}
      <div className="absolute top-0 left-0 right-0 h-2 gamchha-pattern opacity-80" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 text-left">
        
        {/* Column 1: Bihari Babu Legacy */}
        <div>
          <h3 className="font-yatra text-2xl text-[#f4e4bc] mb-3">
            बिहारी बाबू • THE LEGACY
          </h3>
          <p className="font-kalam text-sm text-[#f4e4bc]/80 leading-relaxed mb-4">
            A tribute to the untamed spirit, unmatched hard work, cultural richness, and musical heritage of Bihar. From Nalanda to Silicon Valley, from UPSC toppers to global leaders, Bihari Babu stands tall with humility and pride.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2a1a12] border border-[#d97706]/40 text-xs font-mono text-[#d97706]">
            <Sparkles className="w-3.5 h-3.5 text-[#d97706]" />
            <span>Ek Bihari, Sau Pe Bhari</span>
          </div>
        </div>

        {/* Column 2: Cultural Stalwarts & Legends */}
        <div>
          <h4 className="font-cinzel text-sm font-bold text-[#d97706] tracking-wider mb-3">
            HERITAGE STALWARTS
          </h4>
          <ul className="font-kalam text-sm space-y-2 text-[#f4e4bc]/80">
            <li>• <strong className="text-[#f4e4bc]">Bhikhari Thakur:</strong> Shakespeare of Bhojpuri Folk Theater</li>
            <li>• <strong className="text-[#f4e4bc]">Sharda Sinha:</strong> Bihar Kokila & Chhath Sangeet Legacy</li>
            <li>• <strong className="text-[#f4e4bc]">Phanishwar Nath 'Renu':</strong> Author of 'Maila Anchal'</li>
            <li>• <strong className="text-[#f4e4bc]">Ramdhari Singh 'Dinkar':</strong> Rashtrakavi & Nationalist Poet</li>
            <li>• <strong className="text-[#f4e4bc]">Ustad Bismillah Khan:</strong> Bharat Ratna Shehnai Maestro</li>
          </ul>
        </div>

        {/* Column 3: Sattu Recipe & Quick Interactions */}
        <div>
          <h4 className="font-cinzel text-sm font-bold text-[#d97706] tracking-wider mb-3">
            CULINARY CORNER
          </h4>
          <p className="font-kalam text-sm text-[#f4e4bc]/80 mb-4">
            Feeling low on energy? Sip a chilled glass of authentic Bihari Sattu Sharbat or hot Kulhad Chai!
          </p>
          <button
            onClick={() => {
              playChaiSipSound();
              setShowRecipeModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2a1a12] hover:bg-[#3d2417] border border-[#d97706]/40 text-[#f59e0b] text-xs font-bold transition cursor-pointer active:scale-95"
          >
            <Utensils className="w-4 h-4 text-[#d97706]" />
            <span>View Sattu Sharbat Recipe</span>
          </button>
        </div>

      </div>

      {/* Copyright / Farewell */}
      <div className="max-w-6xl mx-auto pt-6 border-t border-[#d97706]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#f4e4bc]/60">
        <p>© Bihari Babu Nostalgia • Built with Deep Pride & Music</p>
        <div className="flex items-center gap-1.5 text-[#d97706]">
          <span>Made with</span>
          <Heart className="w-3.5 h-3.5 fill-current text-red-500" />
          <span>for every Bihari across the globe</span>
        </div>
      </div>

      {/* Sattu Recipe Modal */}
      {showRecipeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#2a1a12] border-2 border-[#d97706] p-6 shadow-[0_0_40px_rgba(217,119,6,0.5)] text-left">
            <h3 className="font-yatra text-2xl text-[#f4e4bc] mb-2">
              देसी सत्तू का शर्बत • RECIPE
            </h3>
            <p className="font-cinzel text-xs font-bold text-[#d97706] mb-4">
              HIGH PROTEIN NATURAL POWER DRINK OF BIHAR
            </p>

            <div className="font-kalam text-sm text-[#f4e4bc] space-y-3 mb-6 bg-[#1a0f0a] p-4 rounded-xl border border-[#d97706]/30">
              <p><strong>Ingredients:</strong></p>
              <ul className="list-disc list-inside space-y-1 text-[#f4e4bc]/80">
                <li>4 tbsp Roasted Chana Sattu (Gram Flour)</li>
                <li>1 Glass Chilled Water</li>
                <li>1/2 tsp Roasted Cumin Powder (Bhuna Jeera)</li>
                <li>1/2 tsp Black Salt (Kala Namak)</li>
                <li>1 tbsp Finely Chopped Onions & Green Chillies</li>
                <li>1 tbsp Squeezed Lemon Juice & Fresh Mint Leaves</li>
              </ul>
              <p className="mt-3 text-[#f59e0b]">
                <strong>Preparation:</strong> Whisk all ingredients thoroughly in chilled water till smooth. Serve with a dash of raw mustard oil for authentic village punch!
              </p>
            </div>

            <button
              onClick={() => setShowRecipeModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-sm transition cursor-pointer"
            >
              Bas, Garda Uda Diye! Close Recipe
            </button>
          </div>
        </div>
      )}

    </footer>
  );
};
