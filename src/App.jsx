import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Sparkles,
  Heart,
  Play,
  Pause,
  RotateCcw,
  Star,
  Gift,
  Music,
  Zap,
  Award,
  Check
} from 'lucide-react';

/**
 * ============================================================================
 * MOCHIPOP STUDIO — Interactive Kawaii & Chubby Character Toy Studio
 * Crafted with Squish & Joy by Vikash
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. CHARACTER & STUDIO DATA DEFINITIONS
// ----------------------------------------------------------------------------

const COMPANIONS = [
  {
    id: 'panda',
    emoji: '🐼',
    name: 'Chubby Panda',
    tagline: 'Boba & Bamboo Connoisseur',
    gradientLight: 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F3F4F6 58%, #D8DEE9 100%)',
    gradientDark: 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #E5E9F0 60%, #9AA5B8 100%)',
    glowColor: 'rgba(167, 243, 208, 0.55)',
    accent: '#34D399',
    softBg: 'rgba(52, 211, 153, 0.14)',
    cheekColor: '#FF8FAB',
    noteFreq: 261.63, // C4
    choirRole: 'Bass Bounce',
    choirSymbol: '✦',
    choirNote: 130.81, // C3
    choirType: 'triangle',
    squishQuotes: ['Squish! 💕', 'Bamboo hugs! 🎋', 'So round! 🫧', 'Hehe tickles! ✨', 'Bouncy panda! 🌸']
  },
  {
    id: 'bunny',
    emoji: '🐰',
    name: 'Mochi Bunny',
    tagline: 'Cloud Hop Champion',
    gradientLight: 'radial-gradient(circle at 32% 28%, #FFF5F8 0%, #FFE0EB 58%, #FFC2D6 100%)',
    gradientDark: 'radial-gradient(circle at 32% 28%, #FFF0F5 0%, #FFD1E1 60%, #E89BB5 100%)',
    glowColor: 'rgba(255, 182, 208, 0.65)',
    accent: '#F472B6',
    softBg: 'rgba(244, 114, 182, 0.15)',
    cheekColor: '#FF5C8A',
    noteFreq: 329.63, // E4
    choirRole: 'Sparkle Bell',
    choirSymbol: '♥',
    choirNote: 392.00, // G4
    choirType: 'sine',
    squishQuotes: ['Boing-boing! 🌸', 'Ear wiggle! 💖', 'Cloud soft! ☁️', 'Sweet hops! ✨', 'More cuddles! 🌷']
  },
  {
    id: 'kitty',
    emoji: '🐱',
    name: 'Chonk Kitty',
    tagline: 'Purr Machine Deluxe',
    gradientLight: 'radial-gradient(circle at 32% 28%, #FFFBEB 0%, #FDE68A 62%, #F59E0B 100%)',
    gradientDark: 'radial-gradient(circle at 32% 28%, #FEF3C7 0%, #FCD34D 62%, #D97706 100%)',
    glowColor: 'rgba(253, 224, 71, 0.55)',
    accent: '#F59E0B',
    softBg: 'rgba(245, 158, 11, 0.15)',
    cheekColor: '#FF758F',
    noteFreq: 392.00, // G4
    choirRole: 'Purr Synth',
    choirSymbol: '●',
    choirNote: 329.63, // E4
    choirType: 'sine',
    squishQuotes: ['Purrrrr~ 🎵', 'Nap time? ☀️', 'Cozy chonk! 💛', 'Head scratches! ✨', 'Mrrp! 💖']
  },
  {
    id: 'frog',
    emoji: '🐸',
    name: 'Dumpling Frog',
    tagline: 'Raindrop Opera Singer',
    gradientLight: 'radial-gradient(circle at 32% 28%, #F0FDF4 0%, #BBF7D0 58%, #4ADE80 100%)',
    gradientDark: 'radial-gradient(circle at 32% 28%, #DCFCE7 0%, #86EFAC 60%, #22C55E 100%)',
    glowColor: 'rgba(134, 239, 172, 0.55)',
    accent: '#22C55E',
    softBg: 'rgba(34, 197, 94, 0.15)',
    cheekColor: '#FF85A1',
    noteFreq: 440.00, // A4
    choirRole: 'Boing Arp',
    choirSymbol: '▲',
    choirNote: 523.25, // C5
    choirType: 'triangle',
    squishQuotes: ['Ribbit joy! 🌿', 'Squishy dumpling! 🫧', 'Raindance! 💧', 'Bloop bloop! ✨', 'Happy hop! 💚']
  },
  {
    id: 'polar',
    emoji: '🐻‍❄️',
    name: 'Polar Puff',
    tagline: 'Marshmallow Dreamer',
    gradientLight: 'radial-gradient(circle at 32% 28%, #F8FAFC 0%, #E0F2FE 60%, #93C5FD 100%)',
    gradientDark: 'radial-gradient(circle at 32% 28%, #F0F9FF 0%, #BAE6FD 60%, #60A5FA 100%)',
    glowColor: 'rgba(147, 197, 253, 0.6)',
    accent: '#38BDF8',
    softBg: 'rgba(56, 189, 248, 0.15)',
    cheekColor: '#FF8FAB',
    noteFreq: 523.25, // C5
    choirRole: 'Sweet Chime',
    choirSymbol: '✿',
    choirNote: 659.25, // E5
    choirType: 'sine',
    squishQuotes: ['Snowy squish! ❄️', 'Marshmallow! ☁️', 'Chilly hug! 💙', 'Starlight! 💫', 'So fluffy! ✨']
  }
];

const TREATS = [
  { id: 'strawberry', emoji: '🍓', label: 'Strawberry', boost: 16, quote: 'Berry delicious! 🍓💖', freq: 523.25 },
  { id: 'dango', emoji: '🍡', label: 'Dango', boost: 18, quote: 'Chewy sweet dango! 🍡✨', freq: 587.33 },
  { id: 'boba', emoji: '🧋', label: 'Boba Tea', boost: 20, quote: 'Tapioca pearls! 🧋💫', freq: 659.25 },
  { id: 'cake', emoji: '🍰', label: 'Shortcake', boost: 22, quote: 'Creamy heaven! 🍰🌸', freq: 783.99 },
  { id: 'pat', emoji: '✨', label: 'Head Pat', boost: 15, quote: 'Best head pats ever! 💖', freq: 880.00 }
];

const PLINKO_BALLS = [
  { id: 'panda', emoji: '🐼', name: 'Panda', gradient: 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #E5E7EB 65%, #9CA3AF 100%)', freq: 261.63 },
  { id: 'bunny', emoji: '🐰', name: 'Bunny', gradient: 'radial-gradient(circle at 32% 28%, #FFF1F2 0%, #FECDD3 65%, #FDA4AF 100%)', freq: 329.63 },
  { id: 'kitty', emoji: '🐱', name: 'Kitty', gradient: 'radial-gradient(circle at 32% 28%, #FEFCE8 0%, #FDE047 65%, #F59E0B 100%)', freq: 392.00 },
  { id: 'frog', emoji: '🐸', name: 'Frog', gradient: 'radial-gradient(circle at 32% 28%, #F0FDF4 0%, #86EFAC 65%, #22C55E 100%)', freq: 440.00 },
  { id: 'berry', emoji: '🍓', name: 'Berry', gradient: 'radial-gradient(circle at 32% 28%, #FFF1F2 0%, #FDA4AF 65%, #F43F5E 100%)', freq: 523.25 }
];

const PLINKO_SLOTS = [
  { id: 'love', symbol: '💖', label: 'Pure Love', points: 120, color: '#F472B6', bg: 'rgba(244, 114, 182, 0.18)' },
  { id: 'blossom', symbol: '🌸', label: 'Blossom', points: 150, color: '#FB7185', bg: 'rgba(251, 113, 133, 0.18)' },
  { id: 'magic', symbol: '🌈', label: 'Magic', points: 300, color: '#A855F7', bg: 'rgba(168, 85, 247, 0.22)' },
  { id: 'royal', symbol: '👑', label: 'Royal Puff', points: 200, color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.18)' },
  { id: 'star', symbol: '✨', label: 'Lucky Star', points: 130, color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.18)' }
];

const CHOIR_PRESETS = {
  lullaby: {
    name: 'Lullaby Cloud',
    bpm: 96,
    grid: [
      [true, false, false, false, true, false, false, false],
      [false, false, true, false, false, false, true, false],
      [true, false, false, true, false, false, true, false],
      [false, false, false, false, true, false, false, true],
      [false, true, false, false, false, true, false, false]
    ]
  },
  happyHop: {
    name: 'Happy Hop',
    bpm: 118,
    grid: [
      [true, false, true, false, true, false, true, false],
      [false, true, false, true, false, true, false, true],
      [true, false, false, true, true, false, false, false],
      [false, false, true, false, false, true, true, false],
      [true, false, false, false, true, false, true, true]
    ]
  },
  starlightPop: {
    name: 'Starlight Pop',
    bpm: 132,
    grid: [
      [true, true, false, true, false, true, false, false],
      [false, true, true, false, true, false, true, false],
      [true, false, true, false, false, true, false, true],
      [false, false, true, true, false, false, true, true],
      [true, false, false, true, true, false, true, false]
    ]
  }
};

const GACHAPON_CHARMS = [
  {
    id: 'harmony',
    duo: ['🐼', '🐰'],
    title: 'Harmony Charm',
    symbols: '✦ ♥ 🌸',
    rarity: 'Dreamy',
    color: '#F472B6',
    gradient: 'linear-gradient(135deg, #FFF0F6 0%, #FFE3EC 100%)',
    darkGradient: 'linear-gradient(135deg, #2D1F2D 0%, #23192D 100%)',
    message: 'Double the squish, double the gentle warmth for your whole day.'
  },
  {
    id: 'sunbeam',
    duo: ['🐱', '🍓'],
    title: 'Berry Sunbeam Charm',
    symbols: '★ ☀️ 💖',
    rarity: 'Sweet',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
    darkGradient: 'linear-gradient(135deg, #2D261B 0%, #241E1C 100%)',
    message: 'May your afternoon be as cozy as a sunbeam nap with sweet berries.'
  },
  {
    id: 'raindrop',
    duo: ['🐸', '🐻‍❄️'],
    title: 'Cloud & Pond Charm',
    symbols: '🫧 💧 ✨',
    rarity: 'Dreamy',
    color: '#38BDF8',
    gradient: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)',
    darkGradient: 'linear-gradient(135deg, #1B2836 0%, #192130 100%)',
    message: 'Calm ripples and fluffy clouds follow wherever your imagination hops.'
  },
  {
    id: 'mochi-royal',
    duo: ['🐰', '🐻‍❄️'],
    title: 'Marshmallow Cloud Charm',
    symbols: '👑 ☁️ 💫',
    rarity: 'Ultra Rare ✨',
    color: '#A855F7',
    gradient: 'linear-gradient(135deg, #FAF5FF 0%, #F3E8FF 100%)',
    darkGradient: 'linear-gradient(135deg, #281E38 0%, #1F192E 100%)',
    message: 'Softness is a superpower—take a deep breath and float on plush clouds.'
  },
  {
    id: 'bamboo-melody',
    duo: ['🐼', '🐸'],
    title: 'Forest Serenade Charm',
    symbols: '🎵 🌿 ♥',
    rarity: 'Sweet',
    color: '#22C55E',
    gradient: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)',
    darkGradient: 'linear-gradient(135deg, #1A2E24 0%, #182622 100%)',
    message: 'Every little step you take adds a cheerful note to the world’s song.'
  },
  {
    id: 'purr-sparkle',
    duo: ['🐱', '🐰'],
    title: 'Whisker & Hop Charm',
    symbols: '✿ 💖 ⚡',
    rarity: 'Dreamy',
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)',
    darkGradient: 'linear-gradient(135deg, #2E1D2A 0%, #231929 100%)',
    message: 'Playful curiosity and gentle kindness make an unstoppable duo.'
  },
  {
    id: 'polar-boba',
    duo: ['🐻‍❄️', '🐼'],
    title: 'Boba Snowball Charm',
    symbols: '🧋 ❄️ ★',
    rarity: 'Ultra Rare ✨',
    color: '#06B6D4',
    gradient: 'linear-gradient(135deg, #ECFEFF 0%, #CFFAFE 100%)',
    darkGradient: 'linear-gradient(135deg, #182B33 0%, #18212C 100%)',
    message: 'Stay cool, stay sweet, and savor every tiny joyful moment.'
  },
  {
    id: 'shortcake-party',
    duo: ['🍓', '🐰'],
    title: 'Strawberry Shortcake Charm',
    symbols: '🍰 🌸 💕',
    rarity: 'Sweet',
    color: '#FB7185',
    gradient: 'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)',
    darkGradient: 'linear-gradient(135deg, #2E1C22 0%, #241923 100%)',
    message: 'You deserve extra frosting, extra sparkles, and extra celebration today!'
  },
  {
    id: 'golden-chonk',
    duo: ['🐱', '🐼'],
    title: 'Golden Dumpling Charm',
    symbols: '🥟 ✨ 💛',
    rarity: 'Dreamy',
    color: '#EAB308',
    gradient: 'linear-gradient(135deg, #FEFCE8 0%, #FEF9C3 100%)',
    darkGradient: 'linear-gradient(135deg, #2B2619 0%, #221E1C 100%)',
    message: 'Round, warm, and full of good fortune—good things are rolling your way!'
  },
  {
    id: 'starlight-choir',
    duo: ['🐸', '🍓'],
    title: 'Juicy Tempo Charm',
    symbols: '🎶 ✦ 🌷',
    rarity: 'Sweet',
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
    darkGradient: 'linear-gradient(135deg, #182C26 0%, #172323 100%)',
    message: 'Keep bouncing to your own happy rhythm—your energy brightens the room.'
  },
  {
    id: 'cosmic-puff',
    duo: ['🐻‍❄️', '🐱'],
    title: 'Starlight Purr Charm',
    symbols: '💫 🌙 💖',
    rarity: 'Ultra Rare ✨',
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)',
    darkGradient: 'linear-gradient(135deg, #241D36 0%, #1D182B 100%)',
    message: 'Even the quietest stars shine softly in the velvet twilight sky.'
  },
  {
    id: 'ultimate-mochi',
    duo: ['🐼', '🍓'],
    title: 'MochiPop Master Charm',
    symbols: '🌈 ♥ ✨',
    rarity: 'Ultra Rare ✨',
    color: '#F43F5E',
    gradient: 'linear-gradient(135deg, #FFF1F2 0%, #FAE8FF 100%)',
    darkGradient: 'linear-gradient(135deg, #2F1C2A 0%, #261A30 100%)',
    message: 'Certified Squish Connoisseur! Your studio radiates pure kawaii magic.'
  }
];

const FLOATING_SYMBOL_POOL = ['💖', '✨', '🌸', '🫧', '⚡', '💫', '🌷', '🎵', '✦', '♥', '★', '✿'];

// ----------------------------------------------------------------------------
// 2. SAFE WEB AUDIO API SYNTHESIZER HOOK
// ----------------------------------------------------------------------------

function useMochiAudio(soundEnabled) {
  const ctxRef = useRef(null);

  const getContext = useCallback(() => {
    if (!soundEnabled) return null;
    if (!ctxRef.current && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, [soundEnabled]);

  const playNote = useCallback(
    (freq = 440, type = 'sine', duration = 0.28, volume = 0.14, pitchBend = 0) => {
      try {
        const ctx = getContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (pitchBend !== 0) {
          osc.frequency.exponentialRampToValueAtTime(
            Math.max(40, freq + pitchBend),
            now + duration * 0.85
          );
        }

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2400, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (e) {
        // Safely ignore audio autoplay restrictions
      }
    },
    [getContext]
  );

  const playSquish = useCallback(
    (baseFreq = 340) => {
      playNote(baseFreq * 0.85, 'sine', 0.24, 0.16, baseFreq * 0.45);
      setTimeout(() => playNote(baseFreq * 1.25, 'sine', 0.18, 0.09, 40), 55);
    },
    [playNote]
  );

  const playFanfare = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => playNote(n, 'sine', 0.36, 0.14, 15), idx * 85);
    });
  }, [playNote]);

  const playGachaPop = useCallback(() => {
    playNote(392.0, 'triangle', 0.15, 0.13, 120);
    setTimeout(() => playNote(587.33, 'sine', 0.22, 0.14, 80), 90);
    setTimeout(() => playNote(783.99, 'sine', 0.38, 0.15, 0), 180);
  }, [playNote]);

  return { playNote, playSquish, playFanfare, playGachaPop };
}

// ----------------------------------------------------------------------------
// 3. REUSABLE GIANT CHUBBY ("GOLE-MOTALE") MOCHI-BUBBLE COMPONENT
// ----------------------------------------------------------------------------

function MochiBubble({
  emoji,
  size = 210,
  gradient,
  glowColor = 'rgba(244, 114, 182, 0.45)',
  cheekColor = '#FF8FAB',
  isSquishing = false,
  isChewing = false,
  isSinging = false,
  cheeksBright = false,
  onClick,
  className = '',
  ariaLabel = 'Chubby Mochi Character'
}) {
  const emojiSize = Math.round(size * 0.56);
  const cheekWidth = Math.max(10, Math.round(size * 0.14));
  const cheekHeight = Math.max(6, Math.round(size * 0.085));

  let animClass = 'mochi-idle';
  if (isSquishing) animClass = 'mochi-squish';
  else if (isChewing) animClass = 'mochi-chew';
  else if (isSinging) animClass = 'mochi-sing';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: gradient,
        boxShadow: `
          0 ${Math.round(size * 0.08)}px ${Math.round(size * 0.18)}px -4px ${glowColor},
          inset 0 -${Math.round(size * 0.06)}px ${Math.round(size * 0.12)}px rgba(0, 0, 0, 0.08),
          inset 0 ${Math.round(size * 0.04)}px ${Math.round(size * 0.08)}px rgba(255, 255, 255, 0.85)
        `
      }}
      className={`relative rounded-full select-none flex items-center justify-center cursor-pointer focus:outline-none transition-shadow duration-300 ${animClass} ${className}`}
    >
      {/* Top-Left Glossy 3D Specular Highlight */}
      <span
        aria-hidden="true"
        style={{
          width: `${Math.round(size * 0.28)}px`,
          height: `${Math.round(size * 0.13)}px`,
          top: `${Math.round(size * 0.12)}px`,
          left: `${Math.round(size * 0.17)}px`,
          transform: 'rotate(-28deg)',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.15) 100%)'
        }}
        className="absolute rounded-full pointer-events-none"
      />

      {/* Secondary Tiny Specular Dot */}
      <span
        aria-hidden="true"
        style={{
          width: `${Math.max(5, Math.round(size * 0.065))}px`,
          height: `${Math.max(5, Math.round(size * 0.065))}px`,
          top: `${Math.round(size * 0.27)}px`,
          left: `${Math.round(size * 0.13)}px`,
          background: 'rgba(255,255,255,0.85)'
        }}
        className="absolute rounded-full pointer-events-none"
      />

      {/* Giant Crisp Character Face */}
      <span
        style={{
          fontSize: `${emojiSize}px`,
          lineHeight: 1,
          filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.08))'
        }}
        className="relative z-10 pointer-events-none transform translate-y-[1px]"
      >
        {emoji}
      </span>

      {/* Left Rosy Kawaii Cheek */}
      <span
        aria-hidden="true"
        style={{
          width: `${cheekWidth}px`,
          height: `${cheekHeight}px`,
          left: `${Math.round(size * 0.18)}px`,
          top: `${Math.round(size * 0.56)}px`,
          backgroundColor: cheekColor,
          opacity: cheeksBright ? 0.92 : 0.62,
          transform: cheeksBright ? 'scale(1.24)' : 'scale(1)',
          boxShadow: cheeksBright ? `0 0 12px ${cheekColor}` : 'none'
        }}
        className="absolute z-20 rounded-full blur-[1px] transition-all duration-200 pointer-events-none"
      />

      {/* Right Rosy Kawaii Cheek */}
      <span
        aria-hidden="true"
        style={{
          width: `${cheekWidth}px`,
          height: `${cheekHeight}px`,
          right: `${Math.round(size * 0.18)}px`,
          top: `${Math.round(size * 0.56)}px`,
          backgroundColor: cheekColor,
          opacity: cheeksBright ? 0.92 : 0.62,
          transform: cheeksBright ? 'scale(1.24)' : 'scale(1)',
          boxShadow: cheeksBright ? `0 0 12px ${cheekColor}` : 'none'
        }}
        className="absolute z-20 rounded-full blur-[1px] transition-all duration-200 pointer-events-none"
      />
    </button>
  );
}

// ----------------------------------------------------------------------------
// 4. FLOATING GIANT SYMBOLS LAYER (30px - 56px)
// ----------------------------------------------------------------------------

function FloatingSymbolsLayer({ particles }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            fontSize: `${p.size}px`,
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
            '--rot': `${p.rot}deg`,
            filter: 'drop-shadow(0 4px 12px rgba(244, 114, 182, 0.35))'
          }}
          className="fixed symbol-float select-none font-bold leading-none"
        >
          {p.symbol}
        </div>
      ))}
    </div>
  );
}

// ----------------------------------------------------------------------------
// 5. MODE 1: GIANT MOCHI SQUISH & TREAT LAB ("Centerpiece Companion")
// ----------------------------------------------------------------------------

function GiantSquishMode({ darkMode, audio, spawnSymbols }) {
  const [selectedId, setSelectedId] = useState('panda');
  const [isSquishing, setIsSquishing] = useState(false);
  const [isChewing, setIsChewing] = useState(false);
  const [cheeksBright, setCheeksBright] = useState(false);
  const [speechBubble, setSpeechBubble] = useState('Tap my belly or feed me treats! 💕');
  const [happiness, setHappiness] = useState(35);
  const [squishCount, setSquishCount] = useState(0);
  const [flyingTreat, setFlyingTreat] = useState(null);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const companionRef = useRef(null);
  const squishTimerRef = useRef(null);
  const companion = COMPANIONS.find((c) => c.id === selectedId) || COMPANIONS[0];

  const triggerCelebration = useCallback(() => {
    setIsCelebrating(true);
    setSpeechBubble('🌈 MAX CUDDLE OVERLOAD! PURE JOY! 💖');
    audio.playFanfare();

    const w = typeof window !== 'undefined' ? window.innerWidth : 800;
    const h = typeof window !== 'undefined' ? window.innerHeight : 600;
    for (let wave = 0; wave < 3; wave++) {
      setTimeout(() => {
        spawnSymbols(w * (0.25 + wave * 0.25), h * 0.45, 9, ['🌈', '💖', '✨', '🌸', '★', '✿']);
      }, wave * 220);
    }

    setTimeout(() => {
      setIsCelebrating(false);
    }, 3600);
  }, [audio, spawnSymbols]);

  const handleSelectCompanion = (comp) => {
    setSelectedId(comp.id);
    setSpeechBubble(`Hi! I'm ${comp.name}! Squish me! ✨`);
    audio.playSquish(comp.noteFreq);
    setIsSquishing(true);
    setCheeksBright(true);
    clearTimeout(squishTimerRef.current);
    squishTimerRef.current = setTimeout(() => {
      setIsSquishing(false);
      setCheeksBright(false);
    }, 520);
  };

  const handleSquishCharacter = (e) => {
    audio.playSquish(companion.noteFreq);
    setSquishCount((c) => c + 1);

    const randomQuote =
      companion.squishQuotes[Math.floor(Math.random() * companion.squishQuotes.length)];
    setSpeechBubble(randomQuote);

    setIsSquishing(false);
    requestAnimationFrame(() => {
      setIsSquishing(true);
      setCheeksBright(true);
    });

    clearTimeout(squishTimerRef.current);
    squishTimerRef.current = setTimeout(() => {
      setIsSquishing(false);
      setCheeksBright(false);
    }, 550);

    // Burst giant floating symbols around character center
    let cx = typeof window !== 'undefined' ? window.innerWidth / 2 : 400;
    let cy = typeof window !== 'undefined' ? window.innerHeight / 2 : 320;
    if (e && e.clientX && e.clientY) {
      cx = e.clientX;
      cy = e.clientY;
    } else if (companionRef.current) {
      const rect = companionRef.current.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
    }
    spawnSymbols(cx, cy, 7);

    setHappiness((prev) => {
      const next = Math.min(100, prev + 8);
      if (next === 100 && prev < 100) {
        setTimeout(() => triggerCelebration(), 120);
      }
      return next;
    });
  };

  const handleFeedTreat = (treat, e) => {
    const startX = e?.clientX || (typeof window !== 'undefined' ? window.innerWidth / 2 : 400);
    const startY = e?.clientY || (typeof window !== 'undefined' ? window.innerHeight - 140 : 500);

    let targetX = typeof window !== 'undefined' ? window.innerWidth / 2 : 400;
    let targetY = typeof window !== 'undefined' ? window.innerHeight * 0.44 : 300;
    if (companionRef.current) {
      const rect = companionRef.current.getBoundingClientRect();
      targetX = rect.left + rect.width / 2;
      targetY = rect.top + rect.height / 2;
    }

    setFlyingTreat({
      id: Date.now() + Math.random(),
      emoji: treat.emoji,
      startX,
      startY,
      dx: targetX - startX,
      dy: targetY - startY
    });

    setTimeout(() => {
      setFlyingTreat(null);
      audio.playNote(treat.freq, 'sine', 0.26, 0.15, 65);
      setTimeout(() => audio.playNote(treat.freq * 1.25, 'triangle', 0.24, 0.11, 30), 75);

      setSpeechBubble(treat.quote);
      setIsChewing(false);
      requestAnimationFrame(() => {
        setIsChewing(true);
        setCheeksBright(true);
      });

      clearTimeout(squishTimerRef.current);
      squishTimerRef.current = setTimeout(() => {
        setIsChewing(false);
        setCheeksBright(false);
      }, 620);

      spawnSymbols(targetX, targetY, 8, [treat.emoji, '💖', '✨', '🌸', '💫']);

      setHappiness((prev) => {
        const next = Math.min(100, prev + treat.boost);
        if (next === 100 && prev < 100) {
          setTimeout(() => triggerCelebration(), 150);
        }
        return next;
      });
    }, 340);
  };

  const cardSurface = darkMode
    ? 'bg-[#1C1929]/90 border-[#2F2A42] text-[#F8F4FF]'
    : 'bg-white/95 border-[#EDE6DC] text-[#2A232D]';

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-6 px-2 sm:px-4">
      {/* Flying Treat Projectile */}
      {flyingTreat && (
        <div
          key={flyingTreat.id}
          style={{
            left: `${flyingTreat.startX}px`,
            top: `${flyingTreat.startY}px`,
            '--tx': `${flyingTreat.dx}px`,
            '--ty': `${flyingTreat.dy}px`,
            fontSize: '54px'
          }}
          className="fixed z-50 pointer-events-none treat-fly leading-none"
        >
          {flyingTreat.emoji}
        </div>
      )}

      {/* Companion Switcher Pill Dock */}
      <div
        className={`w-full rounded-3xl border p-2.5 shadow-sm flex flex-wrap items-center justify-center gap-2 ${cardSurface}`}
      >
        {COMPANIONS.map((comp) => {
          const active = comp.id === selectedId;
          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => handleSelectCompanion(comp)}
              style={{
                borderColor: active ? comp.accent : 'transparent',
                backgroundColor: active ? comp.softBg : 'transparent'
              }}
              className={`px-3.5 py-2 rounded-2xl border-2 flex items-center gap-2.5 transition-all duration-200 cursor-pointer ${
                active ? 'scale-[1.03] shadow-sm font-semibold' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <span className="text-2xl leading-none">{comp.emoji}</span>
              <span className="text-xs sm:text-sm tracking-tight">{comp.name}</span>
            </button>
          );
        })}
      </div>

      {/* Centerpiece Studio Stage */}
      <div
        className={`relative w-full rounded-[36px] border p-6 sm:p-10 flex flex-col items-center justify-between overflow-hidden transition-all duration-500 ${cardSurface} ${
          isCelebrating ? 'rainbow-stage-ring' : 'shadow-lg'
        }`}
      >
        {/* Ambient Background Glow */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${companion.glowColor} 0%, transparent 70%)`
          }}
          className="absolute inset-0 pointer-events-none opacity-65 transition-all duration-500"
        />

        {/* Top Stage Bar: Identity + Cuddle Counter */}
        <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span
              style={{ backgroundColor: companion.accent }}
              className="w-2.5 h-2.5 rounded-full animate-pulse"
            />
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight">{companion.name}</h2>
              <p className="text-xs opacity-65">{companion.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${
                darkMode
                  ? 'bg-[#252136] border-[#383252] text-pink-300'
                  : 'bg-[#FFF7FA] border-[#F9D8E6] text-pink-600'
              }`}
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Squishes: {squishCount}</span>
            </div>
          </div>
        </div>

        {/* Speech Reaction Pill */}
        <div className="relative z-10 mb-5 min-h-[44px] flex items-center justify-center">
          <div
            key={speechBubble}
            className={`px-5 py-2.5 rounded-full border text-sm sm:text-base font-semibold tracking-tight shadow-sm speech-pop ${
              darkMode
                ? 'bg-[#262238] border-[#3D3759] text-white'
                : 'bg-[#FFFDF9] border-[#EADFD3] text-[#2A232D]'
            }`}
          >
            {speechBubble}
          </div>
        </div>

        {/* GIANT 210px CHUBBY COMPANION ON STUDIO CUSHION */}
        <div
          ref={companionRef}
          className="relative z-10 my-2 flex flex-col items-center justify-center"
        >
          <MochiBubble
            emoji={companion.emoji}
            size={210}
            gradient={darkMode ? companion.gradientDark : companion.gradientLight}
            glowColor={companion.glowColor}
            cheekColor={companion.cheekColor}
            isSquishing={isSquishing}
            isChewing={isChewing}
            cheeksBright={cheeksBright}
            onClick={handleSquishCharacter}
            ariaLabel={`Squish ${companion.name}`}
          />

          {/* Plush Studio Cushion Base */}
          <div
            aria-hidden="true"
            style={{
              background: darkMode
                ? 'radial-gradient(ellipse at center, rgba(255,182,208,0.28) 0%, rgba(168,85,247,0.12) 55%, transparent 75%)'
                : 'radial-gradient(ellipse at center, rgba(244,114,182,0.28) 0%, rgba(251,191,36,0.12) 55%, transparent 75%)'
            }}
            className="w-64 h-10 -mt-3 rounded-full blur-[2px] pointer-events-none"
          />
          <span className="mt-1 text-[11px] font-medium uppercase tracking-widest opacity-55">
            Tap or poke to squish
          </span>
        </div>

        {/* Happiness & Cuddle Meter */}
        <div className="relative z-10 w-full max-w-md mt-6">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-pink-500" />
              Happiness & Cuddle Meter
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm">{happiness}%</span>
              {happiness === 100 && (
                <button
                  type="button"
                  onClick={() => {
                    setHappiness(25);
                    setSpeechBubble('Ready for round two of cuddles! 🍡');
                  }}
                  className="px-2.5 py-0.5 rounded-full text-[11px] bg-pink-500 text-white hover:bg-pink-600 transition cursor-pointer"
                >
                  Reset Meter
                </button>
              )}
            </div>
          </div>

          <div
            className={`w-full h-4 rounded-full p-0.5 border overflow-hidden ${
              darkMode ? 'bg-[#14111F] border-[#312B47]' : 'bg-[#F5EFE6] border-[#E6DDD0]'
            }`}
          >
            <div
              style={{
                width: `${happiness}%`,
                background:
                  happiness === 100
                    ? 'linear-gradient(90deg, #F472B6, #FBBF24, #34D399, #60A5FA, #A855F7)'
                    : 'linear-gradient(90deg, #FF8FAB 0%, #F472B6 55%, #C084FC 100%)'
              }}
              className="h-full rounded-full transition-all duration-300 ease-out shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Bottom Treat & Care Dock */}
      <div className={`w-full rounded-3xl border p-4 shadow-sm ${cardSurface}`}>
        <div className="text-center mb-3">
          <span className="text-xs font-semibold uppercase tracking-widest opacity-60">
            Treat & Care Dock — Tap to Feed
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {TREATS.map((treat) => (
            <button
              key={treat.id}
              type="button"
              onClick={(e) => handleFeedTreat(treat, e)}
              className={`group p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all duration-200 hover:-translate-y-1 active:scale-95 cursor-pointer ${
                darkMode
                  ? 'bg-[#252136] border-[#36304F] hover:border-pink-400/60'
                  : 'bg-[#FFFDF9] border-[#EAE1D5] hover:border-pink-300 hover:shadow-md'
              }`}
            >
              <span className="text-4xl leading-none group-hover:scale-115 transition-transform duration-200">
                {treat.emoji}
              </span>
              <span className="text-xs font-bold">{treat.label}</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-500">
                +{treat.boost}% Joy
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 6. MODE 2: KAWAII SYMBOL PLINKO / PACHINKO CASCADE ("Chubby Bumper Drop")
// ----------------------------------------------------------------------------

const BOARD_W = 680;
const BOARD_H = 500;
const BALL_R = 32; // 64px diameter chubby ball!
const PEG_R = 20;

// Build staggered rows of glowing Symbol Bumpers
const BUMPER_SYMBOLS = ['★', '♥', '✿', '⚡', '💎'];
const BUMPER_COLORS = ['#FBBF24', '#F472B6', '#FB7185', '#38BDF8', '#A855F7'];

function createBumpers() {
  const rows = [
    { count: 5, y: 122 },
    { count: 6, y: 196 },
    { count: 5, y: 270 },
    { count: 6, y: 344 }
  ];
  const list = [];
  let idx = 0;
  rows.forEach((row, rIdx) => {
    const spacing = BOARD_W / (row.count + 1);
    for (let c = 0; c < row.count; c++) {
      const x = spacing * (c + 1);
      list.push({
        id: `peg-${rIdx}-${c}`,
        x,
        y: row.y,
        symbol: BUMPER_SYMBOLS[idx % BUMPER_SYMBOLS.length],
        color: BUMPER_COLORS[idx % BUMPER_COLORS.length]
      });
      idx++;
    }
  });
  return list;
}

const PLINKO_BUMPERS = createBumpers();

function SymbolPlinkoMode({ darkMode, audio, spawnSymbols }) {
  const [selectedBallId, setSelectedBallId] = useState('panda');
  const [joyScore, setJoyScore] = useState(0);
  const [dropCount, setDropCount] = useState(0);
  const [hoverX, setHoverX] = useState(BOARD_W / 2);
  const [renderBalls, setRenderBalls] = useState([]);
  const [litBumpers, setLitBumpers] = useState({});
  const [litSlot, setLitSlot] = useState(null);
  const [lastCatchBanner, setLastCatchBanner] = useState(null);

  const ballsRef = useRef([]);
  const boardRef = useRef(null);
  const animFrameRef = useRef(null);

  const dropSingleBall = useCallback(
    (xPos, forcedBallType = null) => {
      const ballTemplate =
        forcedBallType ||
        (selectedBallId === 'random'
          ? PLINKO_BALLS[Math.floor(Math.random() * PLINKO_BALLS.length)]
          : PLINKO_BALLS.find((b) => b.id === selectedBallId) || PLINKO_BALLS[0]);

      const clampedX = Math.max(BALL_R + 18, Math.min(BOARD_W - BALL_R - 18, xPos));
      const newBall = {
        id: `ball-${Date.now()}-${Math.random()}`,
        x: clampedX + (Math.random() - 0.5) * 8,
        y: 38,
        vx: (Math.random() - 0.5) * 45,
        vy: 30,
        emoji: ballTemplate.emoji,
        gradient: ballTemplate.gradient,
        freq: ballTemplate.freq,
        squashTime: 0,
        hitCooldowns: {}
      };

      ballsRef.current = [...ballsRef.current, newBall];
      setDropCount((c) => c + 1);
      audio.playNote(ballTemplate.freq, 'sine', 0.16, 0.1, 60);
    },
    [selectedBallId, audio]
  );

  const handleDropBurst = () => {
    const offsets = [-95, 0, 95];
    offsets.forEach((off, idx) => {
      setTimeout(() => {
        const b = PLINKO_BALLS[(idx + dropCount) % PLINKO_BALLS.length];
        dropSingleBall(BOARD_W / 2 + off, b);
      }, idx * 140);
    });
  };

  useEffect(() => {
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      if (ballsRef.current.length > 0) {
        const surviving = [];

        ballsRef.current.forEach((ball) => {
          // Gravity
          ball.vy += 680 * dt;
          ball.x += ball.vx * dt;
          ball.y += ball.vy * dt;

          // Side walls
          if (ball.x < BALL_R + 10) {
            ball.x = BALL_R + 10;
            ball.vx = Math.abs(ball.vx) * 0.72 + 25;
            ball.squashTime = now;
          } else if (ball.x > BOARD_W - BALL_R - 10) {
            ball.x = BOARD_W - BALL_R - 10;
            ball.vx = -Math.abs(ball.vx) * 0.72 - 25;
            ball.squashTime = now;
          }

          // Bumper collisions
          PLINKO_BUMPERS.forEach((peg) => {
            const dx = ball.x - peg.x;
            const dy = ball.y - peg.y;
            const dist = Math.hypot(dx, dy);
            const minDist = BALL_R + PEG_R;

            if (dist < minDist && dist > 0.001) {
              const nx = dx / dist;
              const ny = dy / dist;

              // Push out of overlap
              ball.x = peg.x + nx * (minDist + 1);
              ball.y = peg.y + ny * (minDist + 1);

              // Reflect velocity with playful bounciness + slight random horizontal nudge
              const dot = ball.vx * nx + ball.vy * ny;
              const restitution = 0.74;
              ball.vx = (ball.vx - 2 * dot * nx) * restitution + (Math.random() - 0.5) * 44;
              ball.vy = (ball.vy - 2 * dot * ny) * restitution;

              // Prevent zero horizontal velocity deadlocks
              if (Math.abs(ball.vx) < 28) {
                ball.vx += (Math.random() < 0.5 ? -1 : 1) * 48;
              }

              ball.squashTime = now;

              // Trigger bumper pulse & chime (debounced per peg)
              const lastHit = ball.hitCooldowns[peg.id] || 0;
              if (now - lastHit > 140) {
                ball.hitCooldowns[peg.id] = now;
                setLitBumpers((prev) => ({ ...prev, [peg.id]: now }));

                const chimeScale = [523.25, 587.33, 659.25, 783.99, 880.0];
                const note = chimeScale[Math.floor(Math.random() * chimeScale.length)];
                audio.playNote(note, 'sine', 0.18, 0.09, 30);

                if (boardRef.current) {
                  const rect = boardRef.current.getBoundingClientRect();
                  const sx = rect.left + (peg.x / BOARD_W) * rect.width;
                  const sy = rect.top + (peg.y / BOARD_H) * rect.height;
                  spawnSymbols(sx, sy, 2, ['✨', '💫', '✦']);
                }
              }
            }
          });

          // Bottom Slot Catch Zone
          if (ball.y >= BOARD_H - 46) {
            const slotWidth = BOARD_W / PLINKO_SLOTS.length;
            const slotIndex = Math.max(
              0,
              Math.min(PLINKO_SLOTS.length - 1, Math.floor(ball.x / slotWidth))
            );
            const caughtSlot = PLINKO_SLOTS[slotIndex];

            setJoyScore((s) => s + caughtSlot.points);
            setLitSlot({ index: slotIndex, time: now });
            setLastCatchBanner(`${ball.emoji} landed in ${caughtSlot.symbol} ${caughtSlot.label} (+${caughtSlot.points})!`);

            audio.playNote(659.25, 'sine', 0.22, 0.12, 80);
            setTimeout(() => audio.playNote(880.0, 'triangle', 0.28, 0.11, 20), 70);

            if (boardRef.current) {
              const rect = boardRef.current.getBoundingClientRect();
              const sx = rect.left + ((slotIndex + 0.5) * slotWidth / BOARD_W) * rect.width;
              const sy = rect.top + rect.height - 32;
              spawnSymbols(sx, sy, 6, [caughtSlot.symbol, '💖', '✨', '🌸']);
            }
          } else {
            surviving.push(ball);
          }
        });

        ballsRef.current = surviving;
        setRenderBalls([...surviving]);
      } else {
        setRenderBalls((prev) => (prev.length > 0 ? [] : prev));
      }

      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [audio, spawnSymbols]);

  const handleBoardPointerMove = (e) => {
    if (!boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * BOARD_W;
    setHoverX(Math.max(BALL_R + 18, Math.min(BOARD_W - BALL_R - 18, relX)));
  };

  const handleBoardClick = (e) => {
    if (!boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * BOARD_W;
    dropSingleBall(relX);
  };

  const cardSurface = darkMode
    ? 'bg-[#1C1929]/90 border-[#2F2A42] text-[#F8F4FF]'
    : 'bg-white/95 border-[#EDE6DC] text-[#2A232D]';

  const activePreviewBall =
    selectedBallId === 'random'
      ? PLINKO_BALLS[0]
      : PLINKO_BALLS.find((b) => b.id === selectedBallId) || PLINKO_BALLS[0];

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-5 px-2 sm:px-4">
      {/* Plinko Control Header */}
      <div
        className={`w-full rounded-3xl border p-4 shadow-sm flex flex-wrap items-center justify-between gap-3 ${cardSurface}`}
      >
        {/* Ball Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wider opacity-60 mr-1">
            Chubby Ball:
          </span>
          {PLINKO_BALLS.map((b) => {
            const active = selectedBallId === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBallId(b.id)}
                className={`px-2.5 py-1.5 rounded-2xl border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  active
                    ? 'border-pink-400 bg-pink-500/15 scale-105'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <span className="text-xl leading-none">{b.emoji}</span>
                <span className="hidden sm:inline">{b.name}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSelectedBallId('random')}
            className={`px-2.5 py-1.5 rounded-2xl border text-xs font-semibold transition cursor-pointer ${
              selectedBallId === 'random'
                ? 'border-purple-400 bg-purple-500/15 scale-105'
                : 'border-transparent opacity-75 hover:opacity-100'
            }`}
          >
            🎲 Mix
          </button>
        </div>

        {/* Score & Burst Action */}
        <div className="flex items-center gap-2.5">
          <div
            className={`px-4 py-1.5 rounded-full border text-xs sm:text-sm font-bold flex items-center gap-2 ${
              darkMode
                ? 'bg-[#262238] border-[#3A3454] text-amber-300'
                : 'bg-[#FFFBEB] border-[#FDE68A] text-amber-700'
            }`}
          >
            <Star className="w-4 h-4 fill-current" />
            <span>Joy Score: {joyScore.toLocaleString()}</span>
          </div>

          <button
            type="button"
            onClick={handleDropBurst}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-95 transition cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Drop 3x Burst!</span>
          </button>
        </div>
      </div>

      {/* Interactive Plinko Board */}
      <div
        className={`relative w-full rounded-[34px] border p-3 sm:p-5 shadow-lg overflow-hidden ${cardSurface}`}
      >
        {/* Top Status Ribbon */}
        <div className="flex items-center justify-between text-xs mb-2 px-1">
          <span className="font-semibold opacity-70">
            Click anywhere along the top drop-zone to release a giant 64px chubby ball!
          </span>
          {lastCatchBanner && (
            <span className="font-bold text-pink-500 animate-fade-in hidden sm:inline">
              {lastCatchBanner}
            </span>
          )}
        </div>

        {/* Scalable Aspect-Ratio Plinko Stage */}
        <div
          ref={boardRef}
          onMouseMove={handleBoardPointerMove}
          onClick={handleBoardClick}
          style={{ aspectRatio: `${BOARD_W} / ${BOARD_H}` }}
          className={`relative w-full rounded-3xl border overflow-hidden cursor-pointer select-none ${
            darkMode
              ? 'bg-gradient-to-b from-[#171424] via-[#1C182B] to-[#231D36] border-[#312B4A]'
              : 'bg-gradient-to-b from-[#FFFDF9] via-[#FFF7FA] to-[#F8F3FF] border-[#EAE0D5]'
          }`}
        >
          {/* Top Drop Zone Guide Strip */}
          <div
            className={`absolute top-0 inset-x-0 h-16 border-b border-dashed flex items-center justify-center pointer-events-none ${
              darkMode ? 'border-pink-400/25 bg-pink-500/5' : 'border-pink-300/60 bg-pink-50/40'
            }`}
          >
            <span className="text-[11px] font-semibold uppercase tracking-widest opacity-45">
              ▼ Tap Drop Zone ▼
            </span>
          </div>

          {/* Hovering Ghost Chubby Ball Preview */}
          <div
            style={{
              left: `${(hoverX / BOARD_W) * 100}%`,
              top: '6%',
              width: `${(64 / BOARD_W) * 100}%`,
              aspectRatio: '1 / 1',
              background: activePreviewBall.gradient,
              transform: 'translate(-50%, -30%)'
            }}
            className="absolute rounded-full opacity-55 pointer-events-none flex items-center justify-center shadow-sm transition-[left] duration-75"
          >
            <span className="text-lg sm:text-2xl leading-none">{activePreviewBall.emoji}</span>
          </div>

          {/* Staggered Rows of Glowing Symbol Bumpers */}
          {PLINKO_BUMPERS.map((peg) => {
            const isLit = litBumpers[peg.id] && performance.now() - litBumpers[peg.id] < 240;
            return (
              <div
                key={peg.id}
                style={{
                  left: `${(peg.x / BOARD_W) * 100}%`,
                  top: `${(peg.y / BOARD_H) * 100}%`,
                  width: `${((PEG_R * 2) / BOARD_W) * 100}%`,
                  aspectRatio: '1 / 1',
                  transform: `translate(-50%, -50%) scale(${isLit ? 1.32 : 1})`,
                  borderColor: peg.color,
                  boxShadow: isLit
                    ? `0 0 22px ${peg.color}, inset 0 0 10px ${peg.color}`
                    : `0 4px 10px rgba(0,0,0,0.06)`
                }}
                className={`absolute rounded-full border-2 flex items-center justify-center transition-transform duration-150 pointer-events-none ${
                  darkMode ? 'bg-[#252038]' : 'bg-white'
                }`}
              >
                <span
                  style={{ color: peg.color }}
                  className="text-sm sm:text-lg font-extrabold leading-none"
                >
                  {peg.symbol}
                </span>
              </div>
            );
          })}

          {/* Active Falling 64px Chubby Mochi Balls */}
          {renderBalls.map((ball) => {
            const recentlySquished = performance.now() - ball.squashTime < 140;
            return (
              <div
                key={ball.id}
                style={{
                  left: `${(ball.x / BOARD_W) * 100}%`,
                  top: `${(ball.y / BOARD_H) * 100}%`,
                  width: `${(64 / BOARD_W) * 100}%`,
                  aspectRatio: '1 / 1',
                  background: ball.gradient,
                  transform: `translate(-50%, -50%) scale(${
                    recentlySquished ? '1.18, 0.84' : '1, 1'
                  })`,
                  boxShadow:
                    '0 6px 14px rgba(0,0,0,0.14), inset 0 3px 6px rgba(255,255,255,0.85)'
                }}
                className="absolute rounded-full flex items-center justify-center pointer-events-none z-20 transition-transform duration-75"
              >
                {/* Glossy highlight */}
                <span
                  style={{
                    width: '28%',
                    height: '14%',
                    top: '13%',
                    left: '18%',
                    transform: 'rotate(-28deg)',
                    background: 'rgba(255,255,255,0.88)'
                  }}
                  className="absolute rounded-full"
                />
                {/* Rosy cheeks */}
                <span
                  style={{
                    width: '15%',
                    height: '9%',
                    left: '17%',
                    top: '58%',
                    backgroundColor: '#FF8FAB'
                  }}
                  className="absolute rounded-full opacity-75"
                />
                <span
                  style={{
                    width: '15%',
                    height: '9%',
                    right: '17%',
                    top: '58%',
                    backgroundColor: '#FF8FAB'
                  }}
                  className="absolute rounded-full opacity-75"
                />
                <span className="text-xl sm:text-3xl leading-none relative z-10">
                  {ball.emoji}
                </span>
              </div>
            );
          })}

          {/* Bottom 5 Glowing Multiplier Slots */}
          <div className="absolute bottom-0 inset-x-0 h-[14%] grid grid-cols-5 gap-1.5 px-2 pb-2 pointer-events-none">
            {PLINKO_SLOTS.map((slot, idx) => {
              const isHighlighted =
                litSlot && litSlot.index === idx && performance.now() - litSlot.time < 420;
              return (
                <div
                  key={slot.id}
                  style={{
                    backgroundColor: slot.bg,
                    borderColor: slot.color,
                    transform: isHighlighted ? 'translateY(-4px) scale(1.04)' : 'scale(1)',
                    boxShadow: isHighlighted ? `0 0 20px ${slot.color}` : 'none'
                  }}
                  className="rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-150 px-1 text-center"
                >
                  <span className="text-base sm:text-xl leading-none">{slot.symbol}</span>
                  <span className="text-[9px] sm:text-[11px] font-extrabold tracking-tight truncate max-w-full mt-0.5">
                    {slot.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 7. MODE 3: CHUBBY CHOIR & SYMBOL BEATBOX ("Kawaii Music Sequencer")
// ----------------------------------------------------------------------------

function ChubbyChoirMode({ darkMode, audio, spawnSymbols }) {
  const [grid, setGrid] = useState(CHOIR_PRESETS.happyHop.grid);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(118);
  const [currentStep, setCurrentStep] = useState(-1);
  const [singingRows, setSingingRows] = useState([false, false, false, false, false]);

  const charRefs = useRef([]);
  const gridRef = useRef(grid);
  gridRef.current = grid;

  const triggerRowSing = useCallback(
    (rowIdx) => {
      const comp = COMPANIONS[rowIdx];
      audio.playNote(comp.choirNote, comp.choirType, 0.28, 0.13, 18);

      setSingingRows((prev) => {
        const next = [...prev];
        next[rowIdx] = true;
        return next;
      });

      setTimeout(() => {
        setSingingRows((prev) => {
          const next = [...prev];
          next[rowIdx] = false;
          return next;
        });
      }, 240);

      const el = charRefs.current[rowIdx];
      if (el) {
        const rect = el.getBoundingClientRect();
        spawnSymbols(
          rect.left + rect.width / 2,
          rect.top + 16,
          2,
          ['🎵', '🎶', '💖', '✨', comp.choirSymbol]
        );
      }
    },
    [audio, spawnSymbols]
  );

  useEffect(() => {
    if (!isPlaying) {
      setCurrentStep(-1);
      return;
    }

    const stepDurationMs = (60 / bpm / 2) * 1000; // Eighth-note groove
    let stepIdx = 0;

    const tick = () => {
      setCurrentStep(stepIdx);
      const currentGrid = gridRef.current;
      currentGrid.forEach((row, rIdx) => {
        if (row[stepIdx]) {
          triggerRowSing(rIdx);
        }
      });
      stepIdx = (stepIdx + 1) % 8;
    };

    tick();
    const interval = setInterval(tick, stepDurationMs);
    return () => clearInterval(interval);
  }, [isPlaying, bpm, triggerRowSing]);

  const toggleCell = (rIdx, cIdx) => {
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      next[rIdx][cIdx] = !next[rIdx][cIdx];
      if (next[rIdx][cIdx]) {
        triggerRowSing(rIdx);
      }
      return next;
    });
  };

  const applyPreset = (presetKey) => {
    const preset = CHOIR_PRESETS[presetKey];
    if (!preset) return;
    setGrid(preset.grid.map((r) => [...r]));
    setBpm(preset.bpm);
    setIsPlaying(true);
  };

  const cardSurface = darkMode
    ? 'bg-[#1C1929]/90 border-[#2F2A42] text-[#F8F4FF]'
    : 'bg-white/95 border-[#EDE6DC] text-[#2A232D]';

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-6 px-2 sm:px-4">
      {/* OP-1 Inspired Transport & Preset Bar */}
      <div
        className={`w-full rounded-3xl border p-4 shadow-sm flex flex-wrap items-center justify-between gap-4 ${cardSurface}`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className={`px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-md transition cursor-pointer ${
              isPlaying
                ? 'bg-amber-500 text-white hover:bg-amber-600'
                : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:opacity-95'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isPlaying ? 'Pause Choir' : 'Play Choir ♪'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setGrid(Array.from({ length: 5 }, () => Array(8).fill(false)));
            }}
            className={`p-2.5 rounded-full border transition cursor-pointer ${
              darkMode
                ? 'bg-[#252136] border-[#383252] hover:border-pink-400'
                : 'bg-[#FFFDF9] border-[#E5DDD2] hover:border-pink-300'
            }`}
            title="Clear Beat Grid"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* BPM Tempo Slider */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider opacity-60">Tempo</span>
          <input
            type="range"
            min="85"
            max="155"
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-24 sm:w-32 accent-pink-500 cursor-pointer"
          />
          <span className="font-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-full bg-pink-500/15 text-pink-500">
            {bpm} BPM
          </span>
        </div>

        {/* 3 One-Click Preset Melodies */}
        <div className="flex flex-wrap items-center gap-1.5">
          {Object.entries(CHOIR_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`px-3 py-1.5 rounded-full border text-xs font-semibold transition cursor-pointer ${
                darkMode
                  ? 'bg-[#252136] border-[#383252] hover:border-purple-400'
                  : 'bg-[#FFFDF9] border-[#E6DDD0] hover:border-pink-400'
              }`}
            >
              ✨ {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* 5 Giant 115px Chubby Choir Vocalists Stage */}
      <div className={`w-full rounded-[34px] border p-5 sm:p-7 shadow-lg ${cardSurface}`}>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 justify-items-center mb-7">
          {COMPANIONS.map((comp, idx) => {
            const isSinging = singingRows[idx];
            return (
              <div
                key={comp.id}
                ref={(el) => (charRefs.current[idx] = el)}
                className={`w-full rounded-3xl border p-3 flex flex-col items-center justify-center transition-all duration-200 ${
                  isSinging
                    ? 'scale-105 shadow-md'
                    : darkMode
                    ? 'bg-[#231F33]/70 border-[#322C47]'
                    : 'bg-[#FFFDF9] border-[#EFE7DC]'
                }`}
                style={{
                  borderColor: isSinging ? comp.accent : undefined,
                  backgroundColor: isSinging ? comp.softBg : undefined
                }}
              >
                <MochiBubble
                  emoji={comp.emoji}
                  size={115}
                  gradient={darkMode ? comp.gradientDark : comp.gradientLight}
                  glowColor={comp.glowColor}
                  cheekColor={comp.cheekColor}
                  isSinging={isSinging}
                  cheeksBright={isSinging}
                  onClick={() => triggerRowSing(idx)}
                  ariaLabel={`Audition ${comp.name}`}
                />
                <span className="mt-2.5 text-xs font-extrabold tracking-tight text-center">
                  {comp.choirRole}
                </span>
                <span
                  style={{ color: comp.accent }}
                  className="text-[11px] font-bold flex items-center gap-1"
                >
                  {comp.choirSymbol} {comp.name.split(' ')[1]}
                </span>
              </div>
            );
          })}
        </div>

        {/* 8-Step Visual Symbol Beat Grid */}
        <div className="w-full overflow-x-auto pb-1">
          <div className="min-w-[540px] flex flex-col gap-2.5">
            {COMPANIONS.map((comp, rIdx) => (
              <div key={comp.id} className="grid grid-cols-9 gap-2 items-center">
                {/* Row Label Pill */}
                <div className="flex items-center gap-1.5 pr-1">
                  <span className="text-xl leading-none">{comp.emoji}</span>
                  <span className="text-xs font-bold truncate">{comp.choirSymbol}</span>
                </div>

                {/* 8 Beat Cells */}
                {grid[rIdx].map((active, cIdx) => {
                  const isPlayhead = currentStep === cIdx;
                  return (
                    <button
                      key={cIdx}
                      type="button"
                      onClick={() => toggleCell(rIdx, cIdx)}
                      style={{
                        backgroundColor: active
                          ? comp.accent
                          : isPlayhead
                          ? darkMode
                            ? '#2E2945'
                            : '#F3ECE2'
                          : darkMode
                          ? '#231F33'
                          : '#FAF6F0',
                        borderColor: isPlayhead
                          ? '#F472B6'
                          : active
                          ? comp.accent
                          : darkMode
                          ? '#352F4D'
                          : '#E6DDD0',
                        boxShadow: active && isPlayhead ? `0 0 16px ${comp.accent}` : 'none'
                      }}
                      className={`h-11 rounded-2xl border-2 flex items-center justify-center transition-all duration-150 cursor-pointer active:scale-90 ${
                        isPlayhead ? 'scale-[1.04]' : ''
                      }`}
                      aria-label={`Toggle ${comp.name} step ${cIdx + 1}`}
                    >
                      <span
                        className={`text-base font-extrabold transition-transform ${
                          active ? 'text-white scale-110' : 'opacity-25'
                        }`}
                      >
                        {comp.choirSymbol}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 8. MODE 4: KAWAII GACHAPON CAPSULE MACHINE ("Lovely Charm Dispenser")
// ----------------------------------------------------------------------------

const DOME_CAPSULES = [
  { emoji: '🐼', topColor: '#F472B6', x: 24, y: 46, rot: -18 },
  { emoji: '🐰', topColor: '#38BDF8', x: 52, y: 42, rot: 14 },
  { emoji: '🐱', topColor: '#FBBF24', x: 74, y: 50, rot: 24 },
  { emoji: '🐸', topColor: '#34D399', x: 35, y: 66, rot: -10 },
  { emoji: '🐻‍❄️', topColor: '#A855F7', x: 64, y: 68, rot: 16 },
  { emoji: '🍓', topColor: '#FB7185', x: 20, y: 72, rot: -26 },
  { emoji: '🐰', topColor: '#F59E0B', x: 49, y: 76, rot: 6 },
  { emoji: '🐼', topColor: '#EC4899', x: 78, y: 74, rot: -14 }
];

function GachaponMachineMode({ darkMode, audio, spawnSymbols }) {
  const [machineState, setMachineState] = useState('idle'); // 'idle' | 'twisting' | 'popping' | 'revealed'
  const [crankAngle, setCrankAngle] = useState(0);
  const [currentCharm, setCurrentCharm] = useState(GACHAPON_CHARMS[0]);
  const [unlockedIds, setUnlockedIds] = useState(['harmony']);
  const [dispensedCapsuleColor, setDispensedCapsuleColor] = useState('#F472B6');

  const machineRef = useRef(null);

  const handleDispense = () => {
    if (machineState === 'twisting' || machineState === 'popping') return;

    setMachineState('twisting');
    setCrankAngle((a) => a + 360);

    // Gentle mechanical crank clicks
    audio.playNote(320, 'triangle', 0.1, 0.1, -40);
    setTimeout(() => audio.playNote(360, 'triangle', 0.1, 0.1, -40), 180);
    setTimeout(() => audio.playNote(400, 'triangle', 0.1, 0.1, -40), 360);

    // Choose charm (favoring locked charms slightly so collectors feel rewarded!)
    const lockedPool = GACHAPON_CHARMS.filter((c) => !unlockedIds.includes(c.id));
    const pool = lockedPool.length > 0 && Math.random() < 0.72 ? lockedPool : GACHAPON_CHARMS;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setDispensedCapsuleColor(chosen.color);

    setTimeout(() => {
      setMachineState('popping');
      audio.playGachaPop();

      if (machineRef.current) {
        const rect = machineRef.current.getBoundingClientRect();
        spawnSymbols(
          rect.left + rect.width / 2,
          rect.top + rect.height * 0.65,
          12,
          ['💖', '✨', '🌸', '★', '✿', '💫']
        );
      }

      setTimeout(() => {
        setCurrentCharm(chosen);
        setUnlockedIds((prev) => (prev.includes(chosen.id) ? prev : [...prev, chosen.id]));
        setMachineState('revealed');
      }, 480);
    }, 680);
  };

  const cardSurface = darkMode
    ? 'bg-[#1C1929]/90 border-[#2F2A42] text-[#F8F4FF]'
    : 'bg-white/95 border-[#EDE6DC] text-[#2A232D]';

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-6 px-2 sm:px-4">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT: ILLUSTRATED PASTEL GACHAPON CAPSULE MACHINE */}
        <div
          ref={machineRef}
          className={`lg:col-span-6 rounded-[36px] border p-6 flex flex-col items-center justify-between shadow-lg relative overflow-hidden ${cardSurface}`}
        >
          <div className="w-full flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold uppercase tracking-widest opacity-60">
              MochiPop Gacha #04
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500/15 text-pink-500">
              {unlockedIds.length} / {GACHAPON_CHARMS.length} Unlocked
            </span>
          </div>

          {/* Gachapon Machine Body */}
          <div
            className={`relative w-64 sm:w-72 flex flex-col items-center select-none ${
              machineState === 'twisting' ? 'gacha-shake' : ''
            }`}
          >
            {/* Top Pastel Cap */}
            <div className="w-36 h-6 rounded-t-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 shadow-sm" />

            {/* Transparent Glass Dome with Giant Chubby Emoji Capsules */}
            <div
              className={`relative w-64 h-60 rounded-t-[120px] rounded-b-[36px] border-4 overflow-hidden shadow-inner ${
                darkMode
                  ? 'bg-gradient-to-b from-[#2A2442]/85 to-[#1D1830]/95 border-[#453C6B]'
                  : 'bg-gradient-to-b from-white/90 to-pink-50/80 border-pink-200'
              }`}
            >
              {/* Glass Specular Reflection Arcs */}
              <div
                aria-hidden="true"
                className="absolute top-4 left-6 w-12 h-28 rounded-full bg-white/45 -rotate-12 pointer-events-none z-20"
              />
              <div
                aria-hidden="true"
                className="absolute top-8 right-6 w-4 h-16 rounded-full bg-white/30 rotate-12 pointer-events-none z-20"
              />

              {/* Giant Chubby Capsules Inside Dome */}
              {DOME_CAPSULES.map((cap, i) => (
                <div
                  key={i}
                  style={{
                    left: `${cap.x}%`,
                    top: `${cap.y}%`,
                    transform: `translate(-50%, -50%) rotate(${cap.rot}deg)`
                  }}
                  className="absolute w-16 h-16 rounded-full border-2 border-white/80 shadow-md overflow-hidden flex flex-col items-center justify-center bg-white"
                >
                  {/* Top Colored Dome Half */}
                  <div
                    style={{ backgroundColor: cap.topColor }}
                    className="absolute top-0 inset-x-0 h-1/2 opacity-85"
                  />
                  {/* Bottom Translucent Half */}
                  <div className="absolute bottom-0 inset-x-0 h-1/2 bg-white/95 border-t border-black/10" />
                  <span className="relative z-10 text-3xl leading-none drop-shadow-sm">
                    {cap.emoji}
                  </span>
                </div>
              ))}
            </div>

            {/* Pastel Machine Base & Rotary Crank */}
            <div className="w-64 rounded-b-[34px] bg-gradient-to-b from-pink-400 to-rose-500 p-4 flex flex-col items-center gap-3 shadow-md border-t-4 border-pink-300">
              {/* Rotary Dial Knob */}
              <button
                type="button"
                onClick={handleDispense}
                aria-label="Turn Gachapon Crank"
                style={{ transform: `rotate(${crankAngle}deg)` }}
                className="w-16 h-16 rounded-full bg-white border-4 border-pink-200 shadow-md flex items-center justify-center transition-transform duration-700 ease-out cursor-pointer hover:scale-105"
              >
                <div className="w-11 h-3.5 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 shadow-inner" />
              </button>

              {/* Output Chute Door */}
              <div className="w-28 h-14 rounded-2xl bg-rose-900/35 border-2 border-pink-200/60 flex items-center justify-center relative overflow-hidden">
                {(machineState === 'popping' || machineState === 'revealed') && (
                  <div
                    style={{ backgroundColor: dispensedCapsuleColor }}
                    className={`w-11 h-11 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                      machineState === 'popping' ? 'animate-bounce scale-125' : ''
                    }`}
                  >
                    <span className="text-xl leading-none">{currentCharm.duo[0]}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Big Tactile Dispense Button */}
          <button
            type="button"
            onClick={handleDispense}
            disabled={machineState === 'twisting' || machineState === 'popping'}
            className="mt-5 w-full max-w-xs py-3.5 px-6 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Gift className="w-5 h-5" />
            <span>
              {machineState === 'twisting'
                ? 'Dispensing Charm...'
                : 'Twist & Dispense ✨'}
            </span>
          </button>
        </div>

        {/* RIGHT: REVEALED CHARM CARD + MINI COLLECTION SHELF */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          {/* Featured Lovely Duo & Symbol Charm Card */}
          <div
            style={{
              background: darkMode ? currentCharm.darkGradient : currentCharm.gradient,
              borderColor: currentCharm.color
            }}
            className="rounded-[34px] border-2 p-6 shadow-lg flex flex-col items-center text-center transition-all duration-300"
          >
            <div className="w-full flex items-center justify-between mb-3">
              <span
                style={{ backgroundColor: currentCharm.color }}
                className="px-3 py-1 rounded-full text-white text-xs font-extrabold tracking-wide"
              >
                {currentCharm.rarity}
              </span>
              <span className="text-xs font-bold opacity-65">Lovely Duo Charm</span>
            </div>

            {/* Giant Duo Chubby Medallions */}
            <div className="my-3 flex items-center justify-center gap-3">
              <MochiBubble
                emoji={currentCharm.duo[0]}
                size={112}
                gradient={
                  darkMode
                    ? 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #E5E9F0 60%, #9AA5B8 100%)'
                    : 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #FFF0F6 60%, #FBCFE8 100%)'
                }
                glowColor="rgba(244, 114, 182, 0.45)"
                isSquishing={machineState === 'revealed'}
              />
              <span className="text-3xl font-extrabold text-pink-500 animate-pulse">+</span>
              <MochiBubble
                emoji={currentCharm.duo[1]}
                size={112}
                gradient={
                  darkMode
                    ? 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #E5E9F0 60%, #9AA5B8 100%)'
                    : 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F0F9FF 60%, #BAE6FD 100%)'
                }
                glowColor="rgba(56, 189, 248, 0.45)"
                isSquishing={machineState === 'revealed'}
              />
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-2">
              {currentCharm.title}
            </h3>
            <div
              style={{ color: currentCharm.color }}
              className="text-2xl font-bold tracking-widest my-1.5"
            >
              {currentCharm.symbols}
            </div>
            <p className="text-xs sm:text-sm opacity-80 max-w-md leading-relaxed mt-1">
              “{currentCharm.message}”
            </p>
          </div>

          {/* Mini Collection Shelf */}
          <div className={`rounded-[30px] border p-5 shadow-sm flex-1 ${cardSurface}`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider opacity-65 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-pink-500" />
                Charm Collection Shelf
              </span>
              <span className="text-xs font-semibold opacity-60">Tap unlocked to inspect</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
              {GACHAPON_CHARMS.map((charm) => {
                const isUnlocked = unlockedIds.includes(charm.id);
                const isSelected = currentCharm.id === charm.id;
                return (
                  <button
                    key={charm.id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => {
                      if (!isUnlocked) return;
                      setCurrentCharm(charm);
                      audio.playSquish(440);
                    }}
                    style={{
                      borderColor: isSelected && isUnlocked ? charm.color : undefined
                    }}
                    className={`p-2.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
                      isUnlocked
                        ? darkMode
                          ? 'bg-[#252136] border-[#373152] hover:scale-105'
                          : 'bg-[#FFFDF9] border-[#EAE1D5] hover:scale-105 shadow-xs'
                        : darkMode
                        ? 'bg-[#161321] border-[#262138] opacity-40 cursor-not-allowed'
                        : 'bg-[#F6F1EA] border-[#E7DFD3] opacity-50 cursor-not-allowed'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <div className="flex items-center -space-x-1 text-2xl leading-none">
                          <span>{charm.duo[0]}</span>
                          <span>{charm.duo[1]}</span>
                        </div>
                        <span className="text-[10px] font-bold truncate max-w-full">
                          {charm.title.replace(' Charm', '')}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-2xl leading-none opacity-50">🔮</span>
                        <span className="text-[10px] font-semibold">Locked</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 9. MAIN APP SHELL — "MOCHIPOP STUDIO"
// ----------------------------------------------------------------------------

const NAV_MODES = [
  { id: 'squish', label: '01. Giant Squish & Feed' },
  { id: 'plinko', label: '02. Symbol Plinko Drop' },
  { id: 'choir', label: '03. Chubby Choir Beatbox' },
  { id: 'gacha', label: '04. Gachapon Charm Machine' }
];

export default function App() {
  const [activeMode, setActiveMode] = useState('squish');
  const [darkMode, setDarkMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [particles, setParticles] = useState([]);

  const audio = useMochiAudio(soundEnabled);

  const spawnSymbols = useCallback(
    (x, y, count = 6, customPool = FLOATING_SYMBOL_POOL) => {
      const batch = Array.from({ length: count }, (_, idx) => ({
        id: `${Date.now()}-${Math.random()}-${idx}`,
        x: x + (Math.random() - 0.5) * 36,
        y: y + (Math.random() - 0.5) * 24,
        dx: (Math.random() - 0.5) * 190,
        dy: -90 - Math.random() * 140,
        rot: (Math.random() - 0.5) * 70,
        size: Math.floor(30 + Math.random() * 26), // 30px to 56px giant crisp symbols!
        symbol: customPool[Math.floor(Math.random() * customPool.length)]
      }));

      setParticles((prev) => [...prev.slice(-36), ...batch]);

      setTimeout(() => {
        const ids = new Set(batch.map((b) => b.id));
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 1150);
    },
    []
  );

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => audio.playNote(587.33, 'sine', 0.2, 0.12, 60), 30);
      }
      return next;
    });
  };

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors duration-300 selection:bg-pink-300 selection:text-pink-950 ${
        darkMode ? 'bg-[#12101B] text-[#F8F4FF]' : 'bg-[#FFFDF9] text-[#2A232D]'
      }`}
    >
      {/* Custom Studio Jelly & Symbol Keyframes */}
      <style>{`
        @keyframes mochiIdle {
          0%, 100% { transform: scale(1, 1) translateY(0px); }
          50% { transform: scale(1.035, 0.968) translateY(3px); }
        }
        @keyframes mochiSquish {
          0% { transform: scale(1, 1); }
          22% { transform: scale(1.26, 0.74) translateY(12px); }
          48% { transform: scale(0.84, 1.18) translateY(-10px); }
          72% { transform: scale(1.09, 0.92) translateY(3px); }
          100% { transform: scale(1, 1) translateY(0px); }
        }
        @keyframes mochiChew {
          0%, 100% { transform: scale(1, 1); }
          25% { transform: scale(1.16, 0.86) rotate(-4deg); }
          50% { transform: scale(0.92, 1.1) rotate(4deg); }
          75% { transform: scale(1.12, 0.9) rotate(-2deg); }
        }
        @keyframes mochiSing {
          0% { transform: scale(1, 1) translateY(0px); }
          35% { transform: scale(1.15, 0.86) translateY(-9px); }
          70% { transform: scale(0.94, 1.08) translateY(-2px); }
          100% { transform: scale(1, 1) translateY(0px); }
        }
        @keyframes symbolFloat {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.4) rotate(0deg);
          }
          18% {
            opacity: 1;
            transform: translate(calc(-50% + var(--dx) * 0.25), calc(-50% + var(--dy) * 0.25)) scale(1.12) rotate(calc(var(--rot) * 0.3));
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.85) rotate(var(--rot));
          }
        }
        @keyframes treatFly {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.15) rotate(0deg);
          }
          70% {
            opacity: 1;
            transform: translate(calc(-50% + var(--tx) * 0.8), calc(-50% + var(--ty) * 0.95 - 40px)) scale(1.25) rotate(180deg);
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0.3) rotate(320deg);
          }
        }
        @keyframes speechPop {
          0% { opacity: 0; transform: scale(0.82) translateY(6px); }
          70% { opacity: 1; transform: scale(1.04) translateY(-1px); }
          100% { opacity: 1; transform: scale(1) translateY(0px); }
        }
        @keyframes gachaShake {
          0%, 100% { transform: rotate(0deg) translateX(0); }
          20% { transform: rotate(-3deg) translateX(-4px); }
          40% { transform: rotate(3deg) translateX(4px); }
          60% { transform: rotate(-2.5deg) translateX(-3px); }
          80% { transform: rotate(2.5deg) translateX(3px); }
        }
        .mochi-idle {
          animation: mochiIdle 3.2s ease-in-out infinite;
        }
        .mochi-squish {
          animation: mochiSquish 0.54s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mochi-chew {
          animation: mochiChew 0.58s ease-in-out;
        }
        .mochi-sing {
          animation: mochiSing 0.26s ease-out;
        }
        .symbol-float {
          animation: symbolFloat 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .treat-fly {
          animation: treatFly 0.36s cubic-bezier(0.32, 0, 0.67, 0) forwards;
        }
        .speech-pop {
          animation: speechPop 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .gacha-shake {
          animation: gachaShake 0.45s ease-in-out infinite;
        }
        .rainbow-stage-ring {
          box-shadow: 0 0 0 3px #F472B6, 0 0 28px rgba(244, 114, 182, 0.45), 0 0 54px rgba(168, 85, 247, 0.25);
        }
      `}</style>

      {/* Global Floating Giant Symbols Layer */}
      <FloatingSymbolsLayer particles={particles} />

      {/* Top Studio Navigation Bar */}
      <header className="w-full pt-4 pb-2 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3">
          {/* Brand Pill */}
          <div className="flex items-center gap-3">
            <div
              className={`px-4 py-2 rounded-full border shadow-xs flex items-center gap-2.5 ${
                darkMode
                  ? 'bg-[#1C1929] border-[#2F2A42]'
                  : 'bg-white border-[#EDE6DC]'
              }`}
            >
              <span className="text-2xl leading-none">🍡</span>
              <div>
                <h1 className="text-sm sm:text-base font-extrabold tracking-tight leading-none">
                  MochiPop Studio
                </h1>
                <p className="text-[10px] sm:text-[11px] opacity-60 leading-tight mt-0.5">
                  Giant Squishy Companions, Symbol Plinko & Kawaii Beatbox by Vikash
                </p>
              </div>
            </div>

            {/* Utility Controls (Mobile/Tablet inline, Desktop right) */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label="Toggle Sound Chimes"
                className={`p-2.5 rounded-full border transition cursor-pointer ${
                  darkMode
                    ? 'bg-[#1C1929] border-[#2F2A42] hover:border-pink-400'
                    : 'bg-white border-[#EDE6DC] hover:border-pink-300'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-pink-500" />
                ) : (
                  <VolumeX className="w-4 h-4 opacity-50" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                aria-label="Toggle Light/Dark Theme"
                className={`p-2.5 rounded-full border transition cursor-pointer ${
                  darkMode
                    ? 'bg-[#1C1929] border-[#2F2A42] hover:border-amber-300'
                    : 'bg-white border-[#EDE6DC] hover:border-purple-300'
                }`}
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-amber-300" />
                ) : (
                  <Moon className="w-4 h-4 text-purple-600" />
                )}
              </button>
            </div>
          </div>

          {/* 4 Distinct Studio Mode Pills */}
          <nav
            aria-label="Studio Modes"
            className={`p-1.5 rounded-full border shadow-xs flex flex-wrap items-center justify-center gap-1 ${
              darkMode
                ? 'bg-[#1C1929]/90 border-[#2F2A42]'
                : 'bg-white/95 border-[#EDE6DC]'
            }`}
          >
            {NAV_MODES.map((mode) => {
              const active = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setActiveMode(mode.id);
                    audio.playNote(493.88, 'sine', 0.14, 0.08, 40);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-tight transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm'
                      : darkMode
                      ? 'text-[#D8D0E8] hover:bg-[#262138]'
                      : 'text-[#5A505E] hover:bg-[#F7F1E8]'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Audio & Theme Controls */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label="Toggle Sound Chimes"
              className={`px-3.5 py-2 rounded-full border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                darkMode
                  ? 'bg-[#1C1929] border-[#2F2A42] hover:border-pink-400'
                  : 'bg-white border-[#EDE6DC] hover:border-pink-300'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-4 h-4 text-pink-500" />
                  <span>Chimes On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 opacity-50" />
                  <span className="opacity-60">Muted</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle Light/Dark Theme"
              className={`p-2.5 rounded-full border transition cursor-pointer ${
                darkMode
                  ? 'bg-[#1C1929] border-[#2F2A42] hover:border-amber-300'
                  : 'bg-white border-[#EDE6DC] hover:border-purple-300'
              }`}
              title={darkMode ? 'Switch to Creamy Daylight' : 'Switch to Twilight Starlight'}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-purple-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Studio Stage */}
      <main className="flex-1 w-full py-4 sm:py-6 flex items-center justify-center">
        {activeMode === 'squish' && (
          <GiantSquishMode
            darkMode={darkMode}
            audio={audio}
            spawnSymbols={spawnSymbols}
          />
        )}
        {activeMode === 'plinko' && (
          <SymbolPlinkoMode
            darkMode={darkMode}
            audio={audio}
            spawnSymbols={spawnSymbols}
          />
        )}
        {activeMode === 'choir' && (
          <ChubbyChoirMode
            darkMode={darkMode}
            audio={audio}
            spawnSymbols={spawnSymbols}
          />
        )}
        {activeMode === 'gacha' && (
          <GachaponMachineMode
            darkMode={darkMode}
            audio={audio}
            spawnSymbols={spawnSymbols}
          />
        )}
      </main>

      {/* Clean Studio Footer */}
      <footer className="w-full py-5 px-4 text-center">
        <p className="text-xs font-semibold tracking-wide opacity-60">
          Crafted with Squish & Joy by Vikash
        </p>
      </footer>
    </div>
  );
}