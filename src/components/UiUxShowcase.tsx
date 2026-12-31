import { useState, useEffect, useRef, type FormEvent, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Play,
  Pause,
  RotateCcw,
  Calendar,
  MapPin,
  Copy,
  Maximize2,
  X,
  CheckCircle2,
  Coffee,
  Sparkles,
  QrCode,
  Truck,
  Package,
  Home,
  SkipBack,
  SkipForward,
  Music2,
  RefreshCw,
} from 'lucide-react';

type UiUxCategory = 'All Designs' | 'Motion UI' | 'Mobile UI' | 'Web & Forms' | 'Components';

interface UiUxDesignMeta {
  id:
    | 'delivery-tracker'
    | 'tilt-card'
    | 'music-player'
    | 'cafe-order'
    | 'auth-flow'
    | 'product-card'
    | 'habit-tracker'
    | 'event-pass'
    | 'design-system';
  index: string;
  title: string;
  category: Exclude<UiUxCategory, 'All Designs'>;
  subtitle: string;
  goal: string;
  principles: string[];
  uxDecisions: string[];
}

const UI_UX_DESIGNS: UiUxDesignMeta[] = [
  {
    id: 'delivery-tracker',
    index: '01',
    title: 'Animated Delivery Tracker',
    category: 'Motion UI',
    subtitle: 'Interactive 4-step fulfillment bar with traveling progress rail, morphing checkmarks, and sliding status cards.',
    goal: 'Make post-purchase order tracking reassuring and immediately readable through directional motion and clear milestone states.',
    principles: ['Motion Feedback', 'Progressive Status', 'Spring Physics', 'Clarity'],
    uxDecisions: [
      'Animated the horizontal progress rail using compositor-safe scaleX spring interpolation for buttery smoothness.',
      'Paired each status step with a sliding transition message so users immediately understand what happens next.',
      'Made every stage clickable so recruiters and reviewers can explore every transition state interactively.',
    ],
  },
  {
    id: 'tilt-card',
    index: '02',
    title: '3D Tilt & Flip Studio Pass',
    category: 'Motion UI',
    subtitle: 'Pointer-reactive 3D perspective card with moving aqua sheen and smooth 180° flip animation to reveal the QR code.',
    goal: 'Create a tactile, memorable digital membership card that bridges physical foil stationery and responsive screen interaction.',
    principles: ['3D Perspective', 'Tactile Affordance', 'Spatial Depth', 'Delight'],
    uxDecisions: [
      'Mapped cursor coordinates to subtle rotateX/rotateY angles with automatic reset on pointer leave to avoid motion sickness.',
      'Placed a moving low-opacity aqua highlight layer inside the card for realistic specular response.',
      'Included an explicit Flip Card button so keyboard and touch users enjoy the full reveal without hover.',
    ],
  },
  {
    id: 'music-player',
    index: '03',
    title: 'Animated Audio Player & Toast',
    category: 'Motion UI',
    subtitle: 'Live spinning disc, animated equalizer bars, sliding track switcher, and spring-animated toast feedback.',
    goal: 'Provide unmistakable playback feedback and effortless track switching inside a compact floating media dock.',
    principles: ['State Motion', 'Audio Affordance', 'Micro-Toast', 'Visual Rhythm'],
    uxDecisions: [
      'Synchronized both the rotating disc emblem and equalizer waveform bars cleanly to the play/pause state.',
      'Used directional slide transitions when stepping between tracks to reinforce playlist order.',
      'Displayed non-blocking floating toast notifications that auto-dismiss after confirming user actions.',
    ],
  },
  {
    id: 'cafe-order',
    index: '04',
    title: 'Café Ordering Micro-Flow',
    category: 'Mobile UI',
    subtitle: 'Interactive beverage card with gliding tab selector, heart burst animation, and live INR total pop.',
    goal: 'Eliminate checkout friction in mobile food apps by keeping size, preference, quantity, and live pricing inside one thumb-friendly card.',
    principles: ['Visual Hierarchy', 'Touch Targets', 'Instant Feedback', 'Fitts’s Law'],
    uxDecisions: [
      'Used gliding layoutId pills for size and sweetness options so state changes feel continuous rather than abrupt.',
      'Animated price updates using subtle vertical pop transitions with tabular numerals.',
      'Added tactile spring press feedback and in-button confirmation on Add to Bag.',
    ],
  },
  {
    id: 'auth-flow',
    index: '05',
    title: 'Dual-Mode Auth Interface',
    category: 'Web & Forms',
    subtitle: 'Animated Sign In / Create Account card with gliding switcher, password toggle, and inline validation.',
    goal: 'Reduce login drop-off by designing an uncluttered, accessible authentication flow with forgiving inline error messaging.',
    principles: ['Accessibility', 'Form Usability', 'Progressive Disclosure', 'WCAG Contrast'],
    uxDecisions: [
      'Unified Sign In and Sign Up behind one spring-sliding tab bar with smooth copy transitions.',
      'Included an explicit show/hide password control to minimize mobile typing mistakes.',
      'Animated validation feedback gently in place rather than relying on jarring browser alerts.',
    ],
  },
  {
    id: 'product-card',
    index: '06',
    title: 'Boutique Product Quick-View',
    category: 'Mobile UI',
    subtitle: 'E-commerce card with animated color swatch halo, live silk border illustration, and spring wishlist pop.',
    goal: 'Help shoppers evaluate variants effortlessly inside a catalog grid without losing their scroll context.',
    principles: ['Variant Clarity', 'Color Harmony', 'Affordance', 'Micro-Interactions'],
    uxDecisions: [
      'Swatches smoothly animate both background gradients and vertical zari accent bars for tactile variant previews.',
      'Kept product metadata quiet and scannable while reserving the accent budget for the add-to-bag CTA.',
      'Used generous hit areas on swatches, size selectors, and the wishlist toggle.',
    ],
  },
  {
    id: 'habit-tracker',
    index: '07',
    title: 'Focus Timer & Habit Widget',
    category: 'Components',
    subtitle: 'Animated SVG circular focus ring paired with daily design goals and a spring-filled progress bar.',
    goal: 'Encourage daily momentum with calm visual progress feedback and zero-clutter task completion controls.',
    principles: ['Calm UI', 'Feedback Loops', 'Motion Restraint', 'SVG Progress'],
    uxDecisions: [
      'Paired a crisp countdown readout with an animated circular progress ring for peripheral time awareness.',
      'Animated the horizontal completion meter smoothly whenever checklist goals are toggled.',
      'Used tabular digits throughout so timer ticks never cause horizontal jitter.',
    ],
  },
  {
    id: 'event-pass',
    index: '08',
    title: 'Sabha Recital Booking Pass',
    category: 'Web & Forms',
    subtitle: 'Cultural event ticket selector with gliding seat tiers, animated price pop, and digital QR pass stub.',
    goal: 'Marry editorial South Indian cultural elegance with straightforward seat tier selection and digital pass clarity.',
    principles: ['Editorial Typography', 'Pricing Transparency', 'Scannability', 'Information Architecture'],
    uxDecisions: [
      'Separated event metadata (date, venue) cleanly from interactive tier controls for rapid scanning.',
      'Reflected ticket tier, guest count, and calculated fee instantaneously with smooth numerical transitions.',
      'Structured the bottom stub with a QR mark so the digital pass mirrors familiar printed tickets.',
    ],
  },
  {
    id: 'design-system',
    index: '09',
    title: 'Color, Type & Button System',
    category: 'Components',
    subtitle: 'Interactive design system workbench with click-to-copy tokens, spacing toggle, and animated states.',
    goal: 'Establish a repeatable, developer-friendly token foundation that guarantees visual consistency across screens.',
    principles: ['Design Tokens', 'Consistency', 'Typography Scale', 'Handoff Readiness'],
    uxDecisions: [
      'Enabled one-click hex copying on core brand swatches with instant checkmark feedback.',
      'Documented primary, secondary, and ghost button states with tactile tap physics.',
      'Added a live spacing density toggle to demonstrate fluid rhythm rules in practice.',
    ],
  },
];

const CATEGORIES: UiUxCategory[] = [
  'All Designs',
  'Motion UI',
  'Mobile UI',
  'Web & Forms',
  'Components',
];

/* -------------------------------------------------------------------------- */
/* Study 01: Animated Delivery Tracker                                        */
/* -------------------------------------------------------------------------- */
const DELIVERY_STEPS = [
  {
    label: 'Ordered',
    detail: 'Order #MD-2048 confirmed at Velachery studio.',
    eta: '10:15 AM',
    icon: Package,
  },
  {
    label: 'Crafting',
    detail: 'Packaging your silk parcel with minimal aqua seal.',
    eta: '10:40 AM',
    icon: Sparkles,
  },
  {
    label: 'Transit',
    detail: 'Courier is nearby on Anna Salai main corridor.',
    eta: '11:12 AM',
    icon: Truck,
  },
  {
    label: 'Arrived',
    detail: 'Delivered safely at your doorstep. Enjoy!',
    eta: '11:28 AM',
    icon: Home,
  },
];

function DeliveryTrackerPreview() {
  const [step, setStep] = useState(2);
  const current = DELIVERY_STEPS[step];
  const progress = step / (DELIVERY_STEPS.length - 1);

  return (
    <div className="w-full max-w-[340px] mx-auto rounded-2xl bg-white border border-[#0F766E]/12 p-5 shadow-sm space-y-5 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-medium text-[#0F766E]">Live Parcel Flow</p>
          <h4 className="font-serif text-lg font-bold text-[#0C1717]">Order #MD-2048</h4>
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % DELIVERY_STEPS.length)}
          className="px-2.5 py-1 rounded-lg bg-[#EEF4F3] hover:bg-[#0F766E] hover:text-white text-[11px] font-semibold text-[#0F766E] transition-colors whitespace-nowrap"
        >
          Next Step
        </button>
      </div>

      {/* Animated Progress Track */}
      <div className="relative pt-2 pb-1">
        <div className="relative h-1.5 rounded-full bg-[#EEF4F3] mx-4">
          <motion.div
            initial={false}
            animate={{ scaleX: progress }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="h-full origin-left rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488]"
          />
        </div>

        <div className="relative -mt-4 flex items-center justify-between">
          {DELIVERY_STEPS.map((item, idx) => {
            const Icon = item.icon;
            const isCompleted = idx < step;
            const isActive = idx === step;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setStep(idx)}
                className="flex flex-col items-center gap-1.5 group focus-visible:outline-none"
                aria-label={`Set status to ${item.label}`}
              >
                <motion.span
                  animate={{
                    scale: isActive ? 1.15 : 1,
                    backgroundColor: isActive
                      ? '#0F766E'
                      : isCompleted
                      ? '#0D9488'
                      : '#FFFFFF',
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shadow-sm ${
                    isActive
                      ? 'border-[#0F766E] text-[#2DD4BF]'
                      : isCompleted
                      ? 'border-[#0D9488] text-white'
                      : 'border-[#0F766E]/20 text-[#526664]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Icon className="w-3.5 h-3.5" />
                  )}
                </motion.span>
                <span
                  className={`text-[10px] font-semibold ${
                    isActive ? 'text-[#0C1717]' : 'text-[#526664]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sliding Status Panel */}
      <div className="rounded-xl bg-[#F6F9F8] border border-[#0F766E]/10 p-3.5 min-h-[72px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-1"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[#0F766E]">{current.label}</span>
              <span className="text-[#0F766E] font-medium tabular-nums">{current.eta}</span>
            </div>
            <p className="text-xs text-[#526664] leading-snug">{current.detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Study 02: Interactive 3D Tilt & Flip Pass                                  */
/* -------------------------------------------------------------------------- */
function TiltCardPreview() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });
  const [flipped, setFlipped] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el || flipped) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * 16, ry: (px - 0.5) * 18 });
    setGlare({ x: px * 100, y: py * 100 });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0 });
    setGlare({ x: 50, y: 50 });
  };

  return (
    <div className="w-full max-w-[340px] mx-auto space-y-3">
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        onClick={() => setFlipped((f) => !f)}
        style={{ perspective: '1000px' }}
        className="w-full h-[196px] cursor-pointer select-none"
      >
        <motion.div
          animate={{
            rotateX: flipped ? 0 : tilt.rx,
            rotateY: flipped ? 180 : tilt.ry,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full"
        >
          {/* Front Face */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0C1717] via-[#0F766E] to-[#112424] border border-[#2DD4BF]/45 p-5 text-white shadow-lg flex flex-col justify-between overflow-hidden"
          >
            {/* Dynamic Cursor Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(45,212,191,0.28), transparent 60%)`,
              }}
            />

            <div className="relative flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#2DD4BF]">Design Guild Pass</span>
              <Sparkles className="w-4 h-4 text-[#2DD4BF]" />
            </div>

            <div className="relative">
              <p className="text-[10px] text-white/70">Member</p>
              <p className="font-serif text-2xl font-bold tracking-tight">Madhumitha M</p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-white/80">
                <span>UI/UX Designer · Chennai</span>
                <span className="tabular-nums text-[#2DD4BF] font-semibold">2025</span>
              </div>
            </div>
          </div>

          {/* Back Face */}
          <div
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            className="absolute inset-0 rounded-2xl bg-[#E6F4F2] border border-[#0D9488]/55 p-5 text-[#0C1717] shadow-lg flex flex-col items-center justify-center gap-2 text-center"
          >
            <div className="w-16 h-16 rounded-xl bg-white border border-[#0F766E]/15 flex items-center justify-center shadow-sm">
              <QrCode className="w-10 h-10 text-[#0F766E]" />
            </div>
            <p className="font-serif text-lg font-bold leading-tight">Studio Access Verified</p>
            <p className="text-[11px] text-[#526664] tabular-nums">ID · MM-UX-2025</p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#526664] px-1">
        <span>Move cursor to tilt · Tap card to flip</span>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline whitespace-nowrap"
        >
          <RefreshCw className="w-3 h-3" />
          <span>{flipped ? 'Show Front' : 'Flip Pass'}</span>
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Study 03: Animated Audio Player & Toast                                    */
/* -------------------------------------------------------------------------- */
const TRACKS = [
  { title: 'Kalyani Alapana', artist: 'Classical Focus Mix', duration: '04:12' },
  { title: 'Margazhi Dusk', artist: 'Instrumental Lo-Fi', duration: '03:48' },
  { title: 'Hamsadhwani Pulse', artist: 'Rhythm Study Session', duration: '05:06' },
];

function MusicPlayerPreview() {
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const track = TRACKS[trackIdx];
  const isSaved = savedIds.includes(trackIdx);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1600);
  };

  const changeTrack = (dir: 1 | -1) => {
    setTrackIdx((i) => (i + dir + TRACKS.length) % TRACKS.length);
  };

  const toggleSave = () => {
    setSavedIds((prev) => {
      const exists = prev.includes(trackIdx);
      showToast(exists ? 'Removed from favorites' : 'Saved to playlist');
      return exists ? prev.filter((id) => id !== trackIdx) : [...prev, trackIdx];
    });
  };

  return (
    <div className="relative w-full max-w-[340px] mx-auto rounded-2xl bg-[#091314] border border-[#2DD4BF]/30 p-5 text-white shadow-md space-y-4 overflow-hidden text-xs">
      {/* Spring Toast Alert */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ type: 'spring', stiffness: 350, damping: 24 }}
            className="absolute top-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full bg-[#2DD4BF] text-[#091314] font-semibold text-[11px] shadow-md whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3.5">
        {/* Rotating Disc */}
        <motion.div
          animate={{ rotate: playing ? 360 : 0 }}
          transition={
            playing
              ? { duration: 9, repeat: Infinity, ease: 'linear' }
              : { duration: 0.4 }
          }
          className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0F766E] via-[#112424] to-[#0D9488] p-0.5 shrink-0 flex items-center justify-center shadow-inner"
        >
          <div className="w-full h-full rounded-full bg-[#091314] flex items-center justify-center">
            <Music2 className="w-5 h-5 text-[#2DD4BF]" />
          </div>
        </motion.div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={track.title}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="font-serif text-lg font-bold truncate leading-tight">
                {track.title}
              </h4>
              <p className="text-[11px] text-[#BBD0CD] truncate">{track.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.button
          whileTap={{ scale: 0.85 }}
          type="button"
          onClick={toggleSave}
          aria-label="Save track"
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
        >
          <Heart
            className={`w-4 h-4 ${isSaved ? 'fill-[#2DD4BF] text-[#2DD4BF]' : 'text-white'}`}
          />
        </motion.button>
      </div>

      {/* Live Equalizer Bars */}
      <div className="h-8 flex items-end justify-between gap-1 px-1">
        {[0.4, 0.9, 0.6, 1, 0.5, 0.8, 0.35, 0.95, 0.65, 0.85, 0.45, 0.75].map((h, idx) => (
          <motion.span
            key={idx}
            animate={
              playing
                ? { scaleY: [0.25, h, 0.35, h * 0.8, 0.25] }
                : { scaleY: 0.22 }
            }
            transition={
              playing
                ? {
                    duration: 0.9 + (idx % 4) * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.05,
                  }
                : { duration: 0.25 }
            }
            style={{ originY: 1 }}
            className="flex-1 h-full rounded-full bg-gradient-to-t from-[#14B8A6] to-[#2DD4BF]"
          />
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-[11px] text-[#BBD0CD] tabular-nums">
          {playing ? 'Playing' : 'Paused'}
        </span>

        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => changeTrack(-1)}
            aria-label="Previous track"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause track' : 'Play track'}
            className="w-10 h-10 rounded-full bg-[#2DD4BF] text-[#091314] hover:bg-[#14B8A6] flex items-center justify-center shadow"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => changeTrack(1)}
            aria-label="Next track"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </motion.button>
        </div>

        <span className="text-[11px] text-[#2DD4BF] tabular-nums">{track.duration}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Study 04: Cafe Ordering Micro-Flow (Enhanced Motion)                       */
/* -------------------------------------------------------------------------- */
function CafeOrderPreview() {
  const [size, setSize] = useState<'Regular' | 'Large'>('Regular');
  const [sugar, setSugar] = useState<'Classic' | 'Less Sweet'>('Classic');
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const unitPrice = size === 'Regular' ? 140 : 185;
  const total = unitPrice * qty;

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="w-full max-w-[340px] mx-auto rounded-2xl bg-white border border-[#0F766E]/12 overflow-hidden shadow-sm">
      <div className="relative h-32 bg-gradient-to-br from-[#112424] via-[#0F766E] to-[#14B8A6] p-4 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#2DD4BF]">Degree Coffee · Chennai</span>
          <motion.button
            whileTap={{ scale: 0.8 }}
            animate={liked ? { scale: [1, 1.25, 1] } : { scale: 1 }}
            transition={{ duration: 0.25 }}
            type="button"
            onClick={() => setLiked((v) => !v)}
            aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <Heart
              className={`w-4 h-4 ${liked ? 'fill-[#2DD4BF] text-[#2DD4BF]' : 'text-white'}`}
            />
          </motion.button>
        </div>
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: -6, scale: 1.05 }}
            className="w-11 h-11 rounded-xl bg-white/15 border border-[#2DD4BF]/40 flex items-center justify-center shrink-0"
          >
            <Coffee className="w-5 h-5 text-[#2DD4BF]" />
          </motion.div>
          <div>
            <h4 className="font-serif text-lg font-bold leading-tight">Madras Filter Kaapi</h4>
            <p className="text-[11px] text-white/80">Single-origin roast · Brass davara blend</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3.5 text-xs">
        <div className="space-y-1.5">
          <span className="font-semibold text-[#0C1717]">Cup Size</span>
          <div className="relative grid grid-cols-2 gap-1 p-1 bg-[#EEF4F3] rounded-lg">
            {(['Regular', 'Large'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                className={`relative z-10 py-1.5 font-semibold rounded-md transition-colors whitespace-nowrap ${
                  size === option ? 'text-[#0F766E]' : 'text-[#526664] hover:text-[#0C1717]'
                }`}
              >
                {size === option && (
                  <motion.span
                    layoutId="cafe-size-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-md bg-white shadow-sm"
                  />
                )}
                {option} · ₹{option === 'Regular' ? 140 : 185}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="font-semibold text-[#0C1717]">Sweetness</span>
          <div className="relative grid grid-cols-2 gap-1 p-1 bg-[#EEF4F3] rounded-lg">
            {(['Classic', 'Less Sweet'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSugar(opt)}
                className={`relative z-10 py-1.5 font-semibold rounded-md transition-colors whitespace-nowrap ${
                  sugar === opt ? 'text-[#0F766E]' : 'text-[#526664] hover:text-[#0C1717]'
                }`}
              >
                {sugar === opt && (
                  <motion.span
                    layoutId="cafe-sugar-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-md bg-white shadow-sm"
                  />
                )}
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-[#0F766E]/10 flex items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-lg border border-[#0F766E]/15 bg-[#F6F9F8]">
            <motion.button
              whileTap={{ scale: 0.85 }}
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-8 h-8 flex items-center justify-center text-[#0F766E] hover:bg-[#EEF4F3] rounded-l-lg"
            >
              <Minus className="w-3.5 h-3.5" />
            </motion.button>
            <motion.span
              key={qty}
              initial={{ scale: 0.75, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-7 text-center font-semibold text-[#0C1717] tabular-nums"
            >
              {qty}
            </motion.span>
            <motion.button
              whileTap={{ scale: 0.85 }}
              type="button"
              onClick={() => setQty((q) => Math.min(9, q + 1))}
              aria-label="Increase quantity"
              className="w-8 h-8 flex items-center justify-center text-[#0F766E] hover:bg-[#EEF4F3] rounded-r-lg"
            >
              <Plus className="w-3.5 h-3.5" />
            </motion.button>
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={handleAdd}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 font-semibold rounded-lg transition-colors whitespace-nowrap ${
              added
                ? 'bg-[#0C1717] text-[#2DD4BF]'
                : 'bg-[#0F766E] hover:bg-[#115E59] text-white'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added · ₹{total}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <motion.span
                  key={total}
                  initial={{ y: -4, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="tabular-nums"
                >
                  Add · ₹{total}
                </motion.span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Study 05: Dual-Mode Auth Interface (Enhanced Motion)                       */
/* -------------------------------------------------------------------------- */
function AuthFlowPreview() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'ok'; text: string } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setFeedback({ type: 'error', text: 'Enter a valid email address.' });
      return;
    }
    if (password.length < 6) {
      setFeedback({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }
    setFeedback({
      type: 'ok',
      text: mode === 'signin' ? 'Demo sign-in validated successfully.' : 'Demo account ready.',
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[340px] mx-auto rounded-2xl bg-white border border-[#0F766E]/12 p-5 shadow-sm space-y-3.5 text-xs"
    >
      <div className="relative grid grid-cols-2 gap-1 p-1 bg-[#EEF4F3] rounded-lg">
        {(['signin', 'signup'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setMode(tab);
              setFeedback(null);
            }}
            className={`relative z-10 py-1.5 font-semibold rounded-md transition-colors ${
              mode === tab ? 'text-[#0F766E]' : 'text-[#526664]'
            }`}
          >
            {mode === tab && (
              <motion.span
                layoutId="auth-mode-indicator"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="absolute inset-0 -z-10 rounded-md bg-white shadow-sm"
              />
            )}
            {tab === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.18 }}
        >
          <h4 className="font-serif text-lg font-bold text-[#0C1717]">
            {mode === 'signin' ? 'Welcome back' : 'Start your workspace'}
          </h4>
          <p className="text-[11px] text-[#526664]">
            {mode === 'signin' ? 'Access your saved designs and notes.' : 'No credit card required.'}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="space-y-2.5">
        <div className="relative">
          <Mail className="w-3.5 h-3.5 text-[#526664] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFeedback(null);
            }}
            placeholder="name@studio.com"
            aria-label="Email address"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#0F766E]/15 bg-[#F6F9F8] text-[#0C1717] placeholder:text-[#526664]/60 focus:outline-none focus:border-[#0F766E]"
          />
        </div>

        <div className="relative">
          <Lock className="w-3.5 h-3.5 text-[#526664] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setFeedback(null);
            }}
            placeholder="Minimum 6 characters"
            aria-label="Password"
            className="w-full pl-9 pr-9 py-2 rounded-lg border border-[#0F766E]/15 bg-[#F6F9F8] text-[#0C1717] placeholder:text-[#526664]/60 focus:outline-none focus:border-[#0F766E]"
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            aria-label={showPw ? 'Hide password' : 'Show password'}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#526664] hover:text-[#0F766E]"
          >
            {showPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            role="status"
            className={`text-[11px] font-medium px-2.5 py-1.5 rounded-md ${
              feedback.type === 'error'
                ? 'bg-rose-50 text-rose-800 border border-rose-200'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            }`}
          >
            {feedback.text}
          </motion.p>
        )}
      </AnimatePresence>

      <motion.button
        whileTap={{ scale: 0.97 }}
        type="submit"
        className="w-full py-2 font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors"
      >
        {mode === 'signin' ? 'Continue to Dashboard' : 'Create Free Account'}
      </motion.button>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Study 06: Boutique Product Quick-View (Enhanced Motion)                    */
/* -------------------------------------------------------------------------- */
const SWATCHES = [
  { name: 'Deep Teal', hex: '#0F766E', accent: '#2DD4BF', bg: 'from-[#0F2020] to-[#0D9488]' },
  { name: 'Sea Glass', hex: '#0D9488', accent: '#E6F4F2', bg: 'from-[#0B534D] to-[#0D9488]' },
  { name: 'Pearl Mist', hex: '#CBDAD8', accent: '#0F766E', bg: 'from-[#DBE7E5] to-[#F0F6F5]' },
];

function ProductCardPreview() {
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L'>('M');
  const [wishlisted, setWishlisted] = useState(false);
  const [inBag, setInBag] = useState(false);

  const active = SWATCHES[swatchIdx];
  const isLight = swatchIdx === 2;

  return (
    <div className="w-full max-w-[340px] mx-auto rounded-2xl bg-white border border-[#0F766E]/12 overflow-hidden shadow-sm">
      <div
        className={`relative h-36 bg-gradient-to-br ${active.bg} p-4 flex flex-col justify-between transition-colors duration-300`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`text-[11px] font-medium ${isLight ? 'text-[#0F766E]' : 'text-[#2DD4BF]'}`}
          >
            Handloom Collection
          </span>
          <motion.button
            whileTap={{ scale: 0.8 }}
            animate={wishlisted ? { scale: [1, 1.25, 1] } : { scale: 1 }}
            type="button"
            onClick={() => setWishlisted((v) => !v)}
            aria-label="Toggle wishlist"
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isLight ? 'bg-[#0C1717]/10 hover:bg-[#0C1717]/20' : 'bg-white/15 hover:bg-white/25'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${
                wishlisted
                  ? isLight
                    ? 'fill-[#0F766E] text-[#0F766E]'
                    : 'fill-[#2DD4BF] text-[#2DD4BF]'
                  : isLight
                  ? 'text-[#0C1717]'
                  : 'text-white'
              }`}
            />
          </motion.button>
        </div>

        <div className="flex items-end justify-between">
          <div className="flex items-end gap-1.5">
            {[0, 1, 2, 3].map((bar) => (
              <motion.span
                key={`${swatchIdx}-${bar}`}
                initial={{ scaleY: 0.25 }}
                animate={{ scaleY: 1 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18, delay: bar * 0.04 }}
                style={{
                  height: `${14 + bar * 6}px`,
                  backgroundColor: active.accent,
                  originY: 1,
                }}
                className="block w-1.5 rounded-full opacity-85"
              />
            ))}
          </div>
          <span className={`text-xs font-semibold ${isLight ? 'text-[#0C1717]' : 'text-white'}`}>
            {active.name}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-3 text-xs">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <h4 className="font-serif text-lg font-bold text-[#0C1717] leading-tight">
              Kanchipuram Silk Stole
            </h4>
            <p className="text-[11px] text-[#526664]">Pure zari border · 4.8 rating</p>
          </div>
          <span className="font-serif text-lg font-bold text-[#0F766E] tabular-nums">₹2,450</span>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            {SWATCHES.map((swatch, idx) => (
              <motion.button
                whileTap={{ scale: 0.85 }}
                key={swatch.name}
                type="button"
                aria-label={`Select color ${swatch.name}`}
                onClick={() => setSwatchIdx(idx)}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${
                  swatchIdx === idx ? 'scale-110 border-[#0C1717]' : 'border-transparent'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1">
            {(['S', 'M', 'L'] as const).map((sz) => (
              <motion.button
                whileTap={{ scale: 0.9 }}
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`w-7 h-7 rounded-md font-semibold transition-colors ${
                  selectedSize === sz
                    ? 'bg-[#0C1717] text-white'
                    : 'bg-[#EEF4F3] text-[#526664] hover:text-[#0C1717]'
                }`}
              >
                {sz}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={() => setInBag((b) => !b)}
          className={`w-full py-2 font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
            inBag
              ? 'bg-[#E6F4F2] text-[#0C1717] border border-[#0D9488]'
              : 'bg-[#0F766E] hover:bg-[#115E59] text-white'
          }`}
        >
          {inBag ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>
                In Bag ({active.name} · {selectedSize})
              </span>
            </>
          ) : (
            <span>Add to Bag</span>
          )}
        </motion.button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Study 07: Focus Timer & Habit Widget (With Animated Ring)                  */
/* -------------------------------------------------------------------------- */
const INITIAL_HABITS = [
  { id: 'wireframe', label: 'Sketch mobile wireframe flow', done: true },
  { id: 'contrast', label: 'Verify WCAG AA color contrast', done: true },
  { id: 'prototype', label: 'Refine button hover states', done: false },
  { id: 'portfolio', label: 'Publish UI case study notes', done: false },
];

function HabitTrackerPreview() {
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const completed = habits.filter((h) => h.done).length;
  const pct = Math.round((completed / habits.length) * 100);
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const ringCircumference = 2 * Math.PI * 16;
  const ringOffset = ringCircumference * (1 - secondsLeft / (25 * 60));

  return (
    <div className="w-full max-w-[340px] mx-auto rounded-2xl bg-white border border-[#0F766E]/12 p-4 shadow-sm space-y-3.5 text-xs">
      <div className="rounded-xl bg-[#0C1717] text-white px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 40 40" className="w-10 h-10 -rotate-90 shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.18)" strokeWidth="3.5" fill="none" />
            <motion.circle
              cx="20"
              cy="20"
              r="16"
              stroke="#2DD4BF"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={ringCircumference}
              animate={{ strokeDashoffset: ringOffset }}
              transition={{ duration: 0.4 }}
            />
          </svg>
          <div>
            <p className="text-[10px] font-medium text-[#2DD4BF]">Focus Sprint</p>
            <p className="font-serif text-2xl font-bold tabular-nums leading-none mt-0.5">
              {mins}:{secs}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <motion.button
            whileTap={{ scale: 0.88 }}
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? 'Pause timer' : 'Start timer'}
            className="w-8 h-8 rounded-lg bg-[#2DD4BF] text-[#0C1717] hover:bg-[#14B8A6] flex items-center justify-center transition-colors"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.88, rotate: -90 }}
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(25 * 60);
            }}
            aria-label="Reset timer"
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-medium text-[#526664]">
          <span>Daily Design Goals</span>
          <span className="text-[#0F766E] font-semibold tabular-nums">
            {completed}/{habits.length} · {pct}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-[#EEF4F3] overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] rounded-full"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        {habits.map((item) => (
          <motion.button
            whileTap={{ scale: 0.98 }}
            key={item.id}
            type="button"
            onClick={() =>
              setHabits((list) =>
                list.map((h) => (h.id === item.id ? { ...h, done: !h.done } : h))
              )
            }
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
              item.done ? 'bg-[#EEF4F3] text-[#526664]' : 'hover:bg-[#F6F9F8] text-[#0C1717]'
            }`}
          >
            <span
              className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-colors ${
                item.done
                  ? 'bg-[#0F766E] border-[#0F766E] text-white'
                  : 'border-[#0F766E]/30 bg-white'
              }`}
            >
              {item.done && <Check className="w-3 h-3" />}
            </span>
            <span className={item.done ? 'line-through' : 'font-medium'}>{item.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Study 08: Sabha Recital Booking Pass                                       */
/* -------------------------------------------------------------------------- */
const TIERS = [
  { name: 'Balcony', price: 250 },
  { name: 'Stall', price: 500 },
  { name: 'Front Row', price: 900 },
];

function EventPassPreview() {
  const [tierIdx, setTierIdx] = useState(1);
  const [tickets, setTickets] = useState(2);

  const selectedTier = TIERS[tierIdx];
  const total = selectedTier.price * tickets;

  return (
    <div className="w-full max-w-[340px] mx-auto rounded-2xl bg-white border border-[#0D9488]/40 overflow-hidden shadow-sm text-xs">
      <div className="bg-[#091314] text-white p-4 space-y-2">
        <div className="flex items-center justify-between text-[11px] text-[#2DD4BF]">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>Margazhi Season</span>
          </span>
          <span>Chennai Sabha</span>
        </div>
        <h4 className="font-serif text-xl font-bold leading-tight">
          Evening Bharatanatyam Recital
        </h4>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#D7E5E3]">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3 h-3 text-[#2DD4BF]" />
            <span>Dec 21 · 6:30 PM</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#2DD4BF]" />
            <span>Mylapore</span>
          </span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="relative grid grid-cols-3 gap-1 p-1 bg-[#EEF4F3] rounded-lg">
          {TIERS.map((tier, idx) => (
            <button
              key={tier.name}
              type="button"
              onClick={() => setTierIdx(idx)}
              className={`relative z-10 py-1.5 font-semibold rounded-md transition-colors whitespace-nowrap text-[11px] ${
                tierIdx === idx ? 'text-[#0F766E]' : 'text-[#526664]'
              }`}
            >
              {tierIdx === idx && (
                <motion.span
                  layoutId="sabha-tier-indicator"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-md bg-white shadow-sm"
                />
              )}
              {tier.name}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-[#526664] font-medium">Guests</span>
          <div className="inline-flex items-center rounded-lg border border-[#0F766E]/15 bg-[#F6F9F8]">
            <motion.button
              whileTap={{ scale: 0.85 }}
              type="button"
              onClick={() => setTickets((t) => Math.max(1, t - 1))}
              aria-label="Decrease ticket count"
              className="w-7 h-7 flex items-center justify-center text-[#0F766E]"
            >
              <Minus className="w-3 h-3" />
            </motion.button>
            <span className="w-6 text-center font-semibold text-[#0C1717] tabular-nums">
              {tickets}
            </span>
            <motion.button
              whileTap={{ scale: 0.85 }}
              type="button"
              onClick={() => setTickets((t) => Math.min(6, t + 1))}
              aria-label="Increase ticket count"
              className="w-7 h-7 flex items-center justify-center text-[#0F766E]"
            >
              <Plus className="w-3 h-3" />
            </motion.button>
          </div>
        </div>

        <div className="pt-3 border-t border-dashed border-[#0F766E]/20 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-[#526664]">
              {tickets} × {selectedTier.name}
            </p>
            <motion.p
              key={total}
              initial={{ y: -5, opacity: 0.3 }}
              animate={{ y: 0, opacity: 1 }}
              className="font-serif text-xl font-bold text-[#0C1717] tabular-nums"
            >
              ₹{total}
            </motion.p>
          </div>
          <div className="w-11 h-11 rounded-lg bg-[#E6F4F2] border border-[#0D9488]/40 flex items-center justify-center text-[#0C1717]">
            <QrCode className="w-6 h-6" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Study 09: Mini Design System Workbench                                     */
/* -------------------------------------------------------------------------- */
const TOKENS = [
  { name: 'Obsidian', hex: '#0C1717', light: false },
  { name: 'Teal', hex: '#0F766E', light: false },
  { name: 'Aqua', hex: '#2DD4BF', light: true },
  { name: 'Mist', hex: '#EEF4F3', light: true },
];

function DesignSystemPreview() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [spacious, setSpacious] = useState(true);

  const copyToken = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard fallback ignored safely
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <motion.div
      layout
      className={`w-full max-w-[340px] mx-auto rounded-2xl bg-white border border-[#0F766E]/12 shadow-sm text-xs ${
        spacious ? 'p-5 space-y-4' : 'p-3.5 space-y-2.5'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-semibold text-[#0C1717]">Color Tokens</span>
        <motion.button
          whileTap={{ scale: 0.94 }}
          type="button"
          onClick={() => setSpacious((s) => !s)}
          className="text-[11px] font-semibold text-[#0F766E] hover:underline whitespace-nowrap"
        >
          Density: {spacious ? 'Relaxed' : 'Compact'}
        </motion.button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {TOKENS.map((t) => (
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ y: -2 }}
            key={t.hex}
            type="button"
            onClick={() => copyToken(t.hex)}
            className="group text-left space-y-1"
            title={`Copy ${t.hex}`}
          >
            <div
              className="h-10 rounded-lg border border-black/10 flex items-center justify-center"
              style={{ backgroundColor: t.hex }}
            >
              {copiedHex === t.hex ? (
                <Check
                  className={`w-3.5 h-3.5 ${t.light ? 'text-[#0C1717]' : 'text-white'}`}
                />
              ) : (
                <Copy
                  className={`w-3 h-3 opacity-0 group-hover:opacity-80 transition-opacity ${
                    t.light ? 'text-[#0C1717]' : 'text-white'
                  }`}
                />
              )}
            </div>
            <p className="text-[10px] font-semibold text-[#0C1717] leading-none">{t.name}</p>
            <p className="text-[9px] text-[#526664] tabular-nums leading-none">
              {copiedHex === t.hex ? 'Copied' : t.hex}
            </p>
          </motion.button>
        ))}
      </div>

      <div className="pt-2 border-t border-[#0F766E]/10 space-y-1">
        <p className="font-serif text-xl font-bold text-[#0C1717] leading-tight">
          Bricolage Display
        </p>
        <p className="text-[11px] text-[#526664]">
          DM Sans · 1.5 line height · AA contrast
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <motion.span
          whileTap={{ scale: 0.94 }}
          className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white font-semibold text-[11px] cursor-default"
        >
          Primary
        </motion.span>
        <motion.span
          whileTap={{ scale: 0.94 }}
          className="px-3 py-1.5 rounded-lg bg-[#EEF4F3] text-[#0F766E] border border-[#0F766E]/15 font-semibold text-[11px] cursor-default"
        >
          Secondary
        </motion.span>
        <motion.span
          whileTap={{ scale: 0.94 }}
          className="px-3 py-1.5 rounded-lg text-[#0F766E] font-semibold text-[11px] cursor-default"
        >
          Ghost
        </motion.span>
      </div>
    </motion.div>
  );
}

function RenderDesignPreview({ id }: { id: UiUxDesignMeta['id'] }) {
  switch (id) {
    case 'delivery-tracker':
      return <DeliveryTrackerPreview />;
    case 'tilt-card':
      return <TiltCardPreview />;
    case 'music-player':
      return <MusicPlayerPreview />;
    case 'cafe-order':
      return <CafeOrderPreview />;
    case 'auth-flow':
      return <AuthFlowPreview />;
    case 'product-card':
      return <ProductCardPreview />;
    case 'habit-tracker':
      return <HabitTrackerPreview />;
    case 'event-pass':
      return <EventPassPreview />;
    case 'design-system':
      return <DesignSystemPreview />;
  }
}

export default function UiUxShowcase() {
  const [activeCategory, setActiveCategory] = useState<UiUxCategory>('All Designs');
  const [inspectedDesign, setInspectedDesign] = useState<UiUxDesignMeta | null>(null);

  const visibleDesigns =
    activeCategory === 'All Designs'
      ? UI_UX_DESIGNS
      : UI_UX_DESIGNS.filter((d) => d.category === activeCategory);

  useEffect(() => {
    if (!inspectedDesign) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedDesign(null);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [inspectedDesign]);

  return (
    <>
      <section
        id="uiux-designs"
        className="py-16 sm:py-24 bg-white border-t border-[#0F766E]/10"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
                04. Animated Design Studies
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0C1717] text-balance">
                UI/UX Mini-Projects
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#526664] leading-relaxed">
                Nine interactive, motion-driven interface studies exploring spring physics,
                3D perspective tilt, live feedback states, and responsive usability.
              </p>
            </div>

            {/* Interactive Gliding Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter UI/UX mini-projects"
              className="flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[#EEF4F3] border border-[#0F766E]/10 shrink-0"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative z-10 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      isActive ? 'text-[#0F766E]' : 'text-[#526664] hover:text-[#0C1717]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="uiux-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm"
                      />
                    )}
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {visibleDesigns.map((design, idx) => (
                <motion.article
                  key={design.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col rounded-2xl bg-[#F6F9F8] border border-[#0F766E]/12 overflow-hidden shadow-[0_8px_24px_-14px_rgba(9,19,20,0.08)] hover:border-[#0D9488]/65 hover:shadow-[0_18px_36px_-18px_rgba(15,118,110,0.18)] transition-colors"
                >
                  {/* Live Interactive Artboard */}
                  <div className="p-5 sm:p-6 bg-gradient-to-br from-[#EEF4F3] to-[#E6F4F2]/70 border-b border-[#0F766E]/10 flex items-center justify-center min-h-[310px]">
                    <RenderDesignPreview id={design.id} />
                  </div>

                  {/* Editorial Caption & Action */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#526664]">
                        <span className="text-[#0F766E] font-semibold tabular-nums">
                          Study {design.index}
                        </span>
                        <span>{design.category}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#0C1717]">
                        {design.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#526664]">
                        {design.subtitle}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#0F766E]/10 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-medium text-[#526664] truncate">
                        {design.principles.slice(0, 2).join(' · ')}
                      </span>
                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={() => setInspectedDesign(design)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F766E] bg-white hover:bg-[#0F766E] hover:text-white border border-[#0F766E]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                      >
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        <span>Inspect UX</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* UX Design Rationale & Live Prototype Modal */}
      <AnimatePresence>
        {inspectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedDesign(null)}
            className="fixed inset-0 z-50 bg-[#0C1717]/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="uiux-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-[#0D9488]/35 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-6 p-6 sm:p-8 bg-gradient-to-br from-[#EEF4F3] to-[#E6F4F2] flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-[#0F766E]/10">
                <p className="text-[11px] font-semibold text-[#0F766E] mb-4">
                  Interactive Prototype Preview
                </p>
                <RenderDesignPreview id={inspectedDesign.id} />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#0F766E]">
                        Study {inspectedDesign.index} · {inspectedDesign.category}
                      </p>
                      <h3
                        id="uiux-modal-title"
                        className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#0C1717]"
                      >
                        {inspectedDesign.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setInspectedDesign(null)}
                      aria-label="Close UI/UX rationale"
                      className="w-9 h-9 rounded-lg bg-[#EEF4F3] text-[#0C1717] hover:bg-[#0F766E] hover:text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[#0C1717] mb-1">Design Goal</h4>
                    <p className="text-sm leading-relaxed text-[#526664]">
                      {inspectedDesign.goal}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[#0C1717] mb-2">
                      Key UX Decisions
                    </h4>
                    <ul className="space-y-2">
                      {inspectedDesign.uxDecisions.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-[#243635]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0F766E]/10 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium text-[#526664]">
                    {inspectedDesign.principles.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setInspectedDesign(null)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
