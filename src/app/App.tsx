import { useState, useRef, useEffect } from "react";
import {
  Sun,
  Moon,
  Cloud,
  CloudRain,
  Volume2,
  VolumeX,
  LocateFixed,
  Eye,
  EyeOff,
} from "lucide-react";
import { motion, AnimatePresence, useAnimation } from "motion/react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Slider } from "./components/ui/slider";
import img12am from "../imports/12am.png";
import img1am from "../imports/1am.png";
import img2am from "../imports/2am.png";
import img3am from "../imports/3am.png";
import img4am from "../imports/4am.png";
import img5am from "../imports/5am.png";
import img6am from "../imports/6am.png";
import img7am from "../imports/7am.png";
import img8am from "../imports/8am.png";
import img9am from "../imports/9am.png";
import img10am from "../imports/10am.jpg";
import img11am from "../imports/11am.png";

import img12pm from "../imports/12pm.JPG";
import img1pm from "../imports/1pm.png";
import img2pm from "../imports/2pm.png";
import img3pm from "../imports/3pm.jpg";
import img4pm from "../imports/4pm.jpg";
import img5pm from "../imports/5pm.png";
import img6pm from "../imports/6pm.jpeg";
import img7pm from "../imports/7pm.png";
import img8pm from "../imports/8pm.png";
import img9pm from "../imports/9pm.png";
import img10pm from "../imports/10pm.png";
import img11pm from "../imports/11pm.png";

import audio_12am_3am from "../imports/12am_3am.mp3";
import audio_4_7am from "../imports/4_7am.mp3";
import audio_8am_11am from "../imports/8am_11am.mp3";
import audio_12pm from "../imports/12pm.mp3";
import audio_1pm from "../imports/1pm.mp3";
import audio_2pm from "../imports/2pm.mp3";
import audio_3_5pm from "../imports/3_5pm.mp3";
import audio_6_7pm from "../imports/6_7pm.mp3";
import audio_8_9pm from "../imports/8_9pm.mp3";
import audio_10_11pm from "../imports/10_11pm.mp3";

// ─── Placeholder images shown on the clock face ───────────────────────────────
const PLACEHOLDER_IMAGES: Record<string, string> = {
  "12-AM":
    "https://images.unsplash.com/photo-1506606401543-2e73709cebb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "1-AM":
    "https://images.unsplash.com/photo-1514439827219-9137a0b99245?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "2-AM":
    "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "3-AM":
    "https://images.unsplash.com/photo-1542902093-d55926049754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "4-AM":
    "https://images.unsplash.com/photo-1679212839469-fb16a48919ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "5-AM":
    "https://images.unsplash.com/photo-1566276423184-a8c13d2a88a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "6-AM":
    "https://images.unsplash.com/photo-1514241516423-6c0a5e031aa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "7-AM":
    "https://images.unsplash.com/photo-1484766280341-87861644c80d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "8-AM":
    "https://images.unsplash.com/photo-1598020976584-b52bb2b05fc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "9-AM":
    "https://images.unsplash.com/photo-1613103756285-48a0c7ee6674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "10-AM":
    "https://images.unsplash.com/photo-1638624270150-eb387e95608c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "11-AM":
    "https://images.unsplash.com/photo-1529117218-5329a8d5e0f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "12-PM":
    "https://images.unsplash.com/photo-1598965914211-6ec6872593a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "1-PM":
    "https://images.unsplash.com/photo-1638624270150-eb387e95608c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "2-PM":
    "https://images.unsplash.com/photo-1598020976584-b52bb2b05fc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "3-PM":
    "https://images.unsplash.com/photo-1529117218-5329a8d5e0f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "4-PM":
    "https://images.unsplash.com/photo-1613103756285-48a0c7ee6674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "5-PM":
    "https://images.unsplash.com/photo-1529117218-5329a8d5e0f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "6-PM":
    "https://images.unsplash.com/photo-1638624270150-eb387e95608c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "7-PM":
    "https://images.unsplash.com/photo-1514241516423-6c0a5e031aa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "8-PM":
    "https://images.unsplash.com/photo-1542902093-d55926049754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "9-PM":
    "https://images.unsplash.com/photo-1566276423184-a8c13d2a88a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "10-PM":
    "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "11-PM":
    "https://images.unsplash.com/photo-1506606401543-2e73709cebb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
};

const HOUR_SUBTITLES: Record<string, string> = {
  "12-AM": "Midnight",
  "1-AM": "Still of the Night",
  "2-AM": "Deep Night",
  "3-AM": "Pre-Dawn",
  "4-AM": "Before First Light",
  "5-AM": "Dawn",
  "6-AM": "Sunrise",
  "7-AM": "Early Morning",
  "8-AM": "Morning",
  "9-AM": "Mid-Morning",
  "10-AM": "Late Morning",
  "11-AM": "Almost Noon",
  "12-PM": "Noon",
  "1-PM": "Early Afternoon",
  "2-PM": "Afternoon",
  "3-PM": "Mid-Afternoon",
  "4-PM": "Late Afternoon",
  "5-PM": "Golden Hour",
  "6-PM": "Dusk",
  "7-PM": "Twilight",
  "8-PM": "Evening",
  "9-PM": "Night",
  "10-PM": "Late Night",
  "11-PM": "Near Midnight",
};

const CUSTOM_PHOTOS: Record<string, string> = {
  "12-AM": img12am,
  "1-AM": img1am,
  "2-AM": img2am,
  "3-AM": img3am,
  "4-AM": img4am,
  "5-AM": img5am,
  "6-AM": img6am,
  "7-AM": img7am,
  "8-AM": img8am,
  "9-AM": img9am,
  "10-AM": img10am,
  "11-AM": img11am,
  "12-PM": img12pm,
  "1-PM": img1pm,
  "2-PM": img2pm,
  "3-PM": img3pm,
  "4-PM": img4pm,
  "5-PM": img5pm,
  "6-PM": img6pm,
  "7-PM": img7pm,
  "8-PM": img8pm,
  "9-PM": img9pm,
  "10-PM": img10pm,
  "11-PM": img11pm,
};

const TIME_NAMES: Record<string, string> = {
  "12-AM": "Midnight",
  "1-AM": "1 in the Morning",
  "2-AM": "Deep Night",
  "3-AM": "Still Dark",
  "4-AM": "Before Dawn",
  "5-AM": "Pre-Dawn",
  "6-AM": "Sunrise",
  "7-AM": "Early Morning",
  "8-AM": "Morning",
  "9-AM": "Mid-Morning",
  "10-AM": "Late Morning",
  "11-AM": "Almost Noon",
  "12-PM": "Noon",
  "1-PM": "Early Afternoon",
  "2-PM": "Afternoon",
  "3-PM": "Mid-Afternoon",
  "4-PM": "Late Afternoon",
  "5-PM": "Golden Hour",
  "6-PM": "Sunset",
  "7-PM": "Dusk",
  "8-PM": "Twilight",
  "9-PM": "Evening",
  "10-PM": "Night",
  "11-PM": "Late Night",
};

// Colors derived from analyzing the expected lighting/mood of each hour
const MOOD_COLORS: Record<string, string> = {
  "12-AM": "#0f172a", // Dark night
  "1-AM": "#172554",
  "2-AM": "#1e1b4b",
  "3-AM": "#312e81",
  "4-AM": "#4c1d95",
  "5-AM": "#7e22ce", // Purple predawn
  "6-AM": "#f43f5e", // Pink sunrise
  "7-AM": "#fb923c", // Orange morning
  "8-AM": "#fbbf24", // Yellow morning
  "9-AM": "#38bdf8", // Bright morning sky
  "10-AM": "#0ea5e9", // Sky blue
  "11-AM": "#0284c7",
  "12-PM": "#0369a1", // Deep noon sky
  "1-PM": "#64748b", // Cloudy slate
  "2-PM": "#475569", // Rainy dark slate
  "3-PM": "#0284c7", // Afternoon blue
  "4-PM": "#d97706", // Amber afternoon
  "5-PM": "#ea580c", // Golden hour
  "6-PM": "#e11d48", // Rose sunset
  "7-PM": "#9333ea", // Purple dusk
  "8-PM": "#4c1d95", // Violet twilight
  "9-PM": "#312e81", // Night
  "10-PM": "#1e1b4b",
  "11-PM": "#0f172a",
};

// Array of immersive ambient audio URLs mapped to each and every hour uniquely to reflect its mood
const HOURLY_SOUNDS: Record<string, string> = {
  "12-AM": audio_12am_3am, // 12am to 3am audio
  "1-AM": audio_12am_3am,  // 12am to 3am audio
  "2-AM": audio_12am_3am,  // 12am to 3am audio
  "3-AM": audio_12am_3am,  // 12am to 3am audio
  "4-AM": audio_4_7am,     // 4am to 7am audio
  "5-AM": audio_4_7am,     // 4am to 7am audio
  "6-AM": audio_4_7am,     // 4am to 7am audio
  "7-AM": audio_4_7am,     // 4am to 7am audio
  "8-AM": audio_8am_11am,  // 8am to 11am audio
  "9-AM": audio_8am_11am,  // 8am to 11am audio
  "10-AM": audio_8am_11am, // 8am to 11am audio
  "11-AM": audio_8am_11am, // 8am to 11am audio
  "12-PM": audio_12pm,     // 12pm audio
  "1-PM": audio_1pm,       // 1pm audio
  "2-PM": audio_2pm,       // 2pm audio
  "3-PM": audio_3_5pm,     // 3pm to 5pm audio
  "4-PM": audio_3_5pm,     // 3pm to 5pm audio
  "5-PM": audio_3_5pm,     // 3pm to 5pm audio
  "6-PM": audio_6_7pm,     // 6pm to 7pm audio
  "7-PM": audio_6_7pm,     // 6pm to 7pm audio
  "8-PM": audio_8_9pm,     // 8pm & 9pm audio
  "9-PM": audio_8_9pm,     // 8pm & 9pm audio
  "10-PM": audio_10_11pm,  // 10pm to 11pm audio
  "11-PM": audio_10_11pm,  // 10pm to 11pm audio
};

type Period = "AM" | "PM";
const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

function hourKey(hour: number, period: Period) {
  return `${hour}-${period}`;
}

function getWeatherForHour(hour: number, period: Period) {
  // Specific requested overrides
  if (hour === 2 && period === "PM") return { icon: CloudRain, temp: "5°C" };
  if (hour === 1 && period === "PM") return { icon: Cloud, temp: "10°C" };

  if (period === "AM") {
    if (hour === 12 || hour < 5) return { icon: Moon, temp: "-2°C" };
    if (hour >= 5 && hour < 8) return { icon: Cloud, temp: "1°C" };
    return { icon: Sun, temp: "6°C" };
  } else {
    if (hour === 12 || hour < 5) return { icon: Sun, temp: "12°C" };
    if (hour >= 5 && hour < 8) return { icon: Cloud, temp: "8°C" };
    return { icon: Moon, temp: "4°C" };
  }
}

function getSoundForHour(hour: number, period: Period) {
  return HOURLY_SOUNDS[hourKey(hour, period)] ?? "https://assets.mixkit.co/sfx/preview/mixkit-crickets-and-insects-in-the-wild-ambience-39.mp3";
}

function AnimatedWeatherIcon({ icon: Icon, size = 13 }: { icon: any; size?: number }) {
  if (Icon === Sun) {
    return (
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="text-amber-400 flex items-center justify-center"
      >
        <Icon size={size} />
      </motion.div>
    );
  }

  if (Icon === Moon) {
    return (
      <motion.div
        animate={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="text-indigo-300 flex items-center justify-center"
      >
        <Icon size={size} />
      </motion.div>
    );
  }

  if (Icon === Cloud) {
    return (
      <motion.div
        animate={{ x: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="text-zinc-300 flex items-center justify-center"
      >
        <Icon size={size} />
      </motion.div>
    );
  }

  if (Icon === CloudRain) {
    return (
      <motion.div
        animate={{ y: [-0.5, 0.5, -0.5], scale: [1, 0.98, 1.02, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="text-sky-400 flex items-center justify-center"
      >
        <Icon size={size} />
      </motion.div>
    );
  }

  return (
    <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="flex items-center justify-center"
    >
      <Icon size={size} />
    </motion.div>
  );
}

const CLOCK_SIZE = 380;
const CENTER = CLOCK_SIZE / 2;
const NUM_RADIUS = 148;
const TICK_INNER = 168;
const TICK_OUTER = 180;
const ARROW_W = 88;

// Shared microshadow style
const microShadowClasses =
  "shadow-[0_2px_8px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.08)]";

export default function App() {
  const [period, setPeriod] = useState<Period>("AM");
  const [selectedHour, setSelectedHour] = useState<number | null>(null);
  const [hoveredHour, setHoveredHour] = useState<number | null>(null);
  const [isLandscape, setIsLandscape] = useState(false);
  const [volume, setVolume] = useState(50);
  const [lastVolume, setLastVolume] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const lastTapRef = useRef<number>(0);

  // Focus (Minimalist) Mode & Compare Mode States
  const [isMinimal, setIsMinimal] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [compareHour, setCompareHour] = useState<number | null>(null);
  const [comparePeriod, setComparePeriod] = useState<Period>("AM");

  // Handle keyboard shortcut (Enter to toggle Focus Mode)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        setIsMinimal((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const clockRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const clickAnimControls = useAnimation();

  const boxW = isLandscape ? 480 : 320;
  const boxH = isLandscape ? 360 : 430;

  // Render a beautifully styled hour photo card
  const renderPhotoCard = (h: number, p: Period, isPrimary: boolean) => {
    const k = hourKey(h, p);
    const photo = CUSTOM_PHOTOS[k] ?? PLACEHOLDER_IMAGES[k] ?? null;
    const name = TIME_NAMES[k] ?? "";
    const w = getWeatherForHour(h, p);
    const WIcon = w?.icon || Cloud;
    const color = MOOD_COLORS[k] ?? "#ffffff";
    const colorHex = color.startsWith("#") ? color : "#ffffff";

    return (
      <motion.div
        key={isPrimary ? "primary" : "compare"}
        initial={!isPrimary ? { opacity: 0, scale: 0.95 } : undefined}
        animate={isPrimary ? clickAnimControls : { opacity: 1, scale: 1 }}
        exit={!isPrimary ? { opacity: 0, scale: 0.95 } : undefined}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative flex-shrink-0 flex flex-col rounded-xl overflow-hidden border border-white/15 bg-zinc-900 transition-all duration-500 shadow-2xl"
        style={{
          width: boxW,
          height: boxH,
        }}
      >
        {/* Photo with clean crossfade/fade animation on hour change */}
        <div className="relative flex-grow overflow-hidden bg-black/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={photo}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <ImageWithFallback
                src={photo ?? ""}
                alt={name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Info box with dynamic gradient matching the corresponding clock ring */}
        <div
          className="px-4 py-3 backdrop-blur shrink-0 flex flex-col gap-2 transition-all duration-500"
          style={{
            background: `linear-gradient(135deg, ${colorHex}60 0%, rgba(24,24,27,0.95) 100%)`,
            borderTop: `1px solid ${colorHex}80`,
          }}
        >
          <div className="flex justify-between items-start gap-4">
            <div>
              <p
                className="text-white/85 text-sm leading-snug"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: "italic",
                }}
              >
                {name}
              </p>
              <p className="text-white/35 text-[11px] tracking-widest uppercase mt-0.5">
                {h}:00 {p}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-white/70 bg-white/5 px-2.5 py-1.5 rounded-md border border-white/5 shrink-0">
              <AnimatedWeatherIcon icon={WIcon} size={13} />
              <span className="text-[11px] font-medium tracking-wide">
                {w?.temp}
              </span>
            </div>
          </div>

          <p className="text-[9px] text-white/30 uppercase tracking-widest leading-relaxed mt-1">
            Picture taken by Cayden Ramessar<br />
            in Calgary Alberta, Canada
          </p>
        </div>
      </motion.div>
    );
  };

  const totalH = compareMode && isLandscape ? (2 * boxH + 16) : boxH;
  const containerMarginTop = CENTER - totalH / 2;

  const key = selectedHour !== null ? hourKey(selectedHour, period) : null;
  const clockBg = key ? PLACEHOLDER_IMAGES[key] : null;
  const customPhoto = key ? (CUSTOM_PHOTOS[key] ?? null) : null;
  const timeName = key ? TIME_NAMES[key] : null;
  const subtitle = key ? HOUR_SUBTITLES[key] : null;
  const moodColor = key ? MOOD_COLORS[key] : "rgba(255,255,255,0.18)";
  const weather = selectedHour !== null ? getWeatherForHour(selectedHour, period) : null;
  const WeatherIcon = weather?.icon || Cloud;

  const handDeg = selectedHour !== null ? ((selectedHour % 12) / 12) * 360 - 90 : -90;

  const arrowStartY =
    selectedHour !== null
      ? CENTER - Math.cos(((selectedHour % 12) / 12) * Math.PI * 2) * NUM_RADIUS
      : CENTER;

  // Background Sun & Moon Logic
  const h24 =
    selectedHour !== null
      ? period === "PM"
        ? selectedHour === 12
          ? 12
          : selectedHour + 12
        : selectedHour === 12
        ? 0
        : selectedHour
      : null;

  const isDay = h24 !== null && h24 >= 6 && h24 <= 18;
  const isNight = h24 !== null && (h24 < 6 || h24 > 18);

  let sunOpacity = 0;
  if (isDay && h24 !== null) {
    const dayDistance = Math.abs(12 - h24);
    sunOpacity = 0.05 + (1 - dayDistance / 6) * 0.3; // Max brightness at noon
  }

  let moonOpacity = 0;
  if (isNight && h24 !== null) {
    let nightDistance = Math.abs(0 - h24);
    if (h24 > 12) nightDistance = Math.abs(24 - h24);
    moonOpacity = 0.05 + (1 - nightDistance / 6) * 0.25; // Max brightness at midnight
  }

  // Audio effect mapping
  useEffect(() => {
    if (selectedHour !== null && audioRef.current) {
      const newSrc = getSoundForHour(selectedHour, period);
      if (audioRef.current.src !== newSrc) {
        audioRef.current.src = newSrc;
        audioRef.current.play().catch((e) => {
          console.log("Audio autoplay pending user interaction.", e);
        });
      }
    }
  }, [selectedHour, period]);

  // Handle audio volume separately to prevent song restarts
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  // Handle draggable clock tick
  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!isDragging || !clockRef.current) return;
      const rect = clockRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - CENTER;
      const y = e.clientY - rect.top - CENTER;
      let angle = Math.atan2(y, x) + Math.PI / 2;
      if (angle < 0) angle += Math.PI * 2;
      let hour = Math.round((angle / (Math.PI * 2)) * 12);
      if (hour === 0) hour = 12;

      // Snap logic for 12
      if (hour === 12 && (angle > Math.PI * 1.5 || angle < Math.PI * 0.5)) {
        hour = 12;
      }
      setSelectedHour(hour);
    };

    const handleUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener("pointermove", handleMove);
      window.addEventListener("pointerup", handleUp);
    }
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [isDragging]);

  const handleClockPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (!clockRef.current) return;

    const now = Date.now();
    const isDoubleTap = now - lastTapRef.current < 300;
    lastTapRef.current = now;

    if (isDoubleTap) {
      setPeriod((prev) => (prev === "AM" ? "PM" : "AM"));
      setIsDragging(false);
      return;
    }

    const rect = clockRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - CENTER;
    const y = e.clientY - rect.top - CENTER;
    let angle = Math.atan2(y, x) + Math.PI / 2;
    if (angle < 0) angle += Math.PI * 2;
    let hour = Math.round((angle / (Math.PI * 2)) * 12);
    if (hour === 0) hour = 12;
    setSelectedHour(hour);
    setIsDragging(true);
  };

  const handleHourButtonPress = (hour: number, e: React.PointerEvent) => {
    e.stopPropagation();
    setSelectedHour(hour);
    setIsDragging(true);

    // Trigger explicit click animation ONLY when the number is directly clicked
    clickAnimControls.start({
      scale: [0.95, 1.02, 1],
      transition: { duration: 0.35, ease: "easeOut" },
    });
  };

  const syncToCurrentTime = () => {
    const now = new Date();
    let h = now.getHours();
    const p = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    setPeriod(p);
    setSelectedHour(h);

    clickAnimControls.start({
      scale: [0.95, 1.02, 1],
      transition: { duration: 0.35, ease: "easeOut" },
    });
  };

  return (
    <div
      className="relative min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-6 px-4 py-14 overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Hidden audio element */}
      <audio ref={audioRef} loop />

      {/* Dynamic Environment Lighting */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          className="absolute top-[5%] left-[10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-gradient-to-tr from-yellow-300 to-amber-600 rounded-full blur-[120px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: sunOpacity }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[5%] right-[10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-gradient-to-tr from-blue-400 to-indigo-800 rounded-full blur-[120px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: moonOpacity }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      {/* Header */}
      <motion.div
        animate={{ opacity: isMinimal ? 0 : 1, y: isMinimal ? -20 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="text-center space-y-1 z-10 relative -mt-20"
        style={{ pointerEvents: isMinimal ? "none" : "auto" }}
      >
        <h1
          className="text-5xl text-white/90 font-normal tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          24 Hours
        </h1>
        <p className="text-[11px] tracking-[0.25em] uppercase text-white/30">
          A Day in Photographs
        </p>
      </motion.div>

      {/* Clock row */}
      <div className="flex items-center z-10 relative">
        <div
          ref={clockRef}
          onPointerDown={handleClockPointerDown}
          className="relative flex-shrink-0 cursor-crosshair"
          style={{ width: CLOCK_SIZE, height: CLOCK_SIZE, touchAction: "none" }}
        >
          <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl">
            <AnimatePresence>
              {clockBg && (
                <motion.img
                  key={clockBg}
                  src={clockBg}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65 }}
                />
              )}
            </AnimatePresence>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, transparent 35%, rgba(0,0,0,0.65) 100%)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50" />
            {!clockBg && <div className="absolute inset-0 bg-zinc-900/80" />}
          </div>

          <svg
            className="absolute inset-0 pointer-events-none"
            width={CLOCK_SIZE}
            height={CLOCK_SIZE}
            viewBox={`0 0 ${CLOCK_SIZE} ${CLOCK_SIZE}`}
          >
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <circle
              cx={CENTER}
              cy={CENTER}
              r={CENTER - 2}
              fill="none"
              stroke={moodColor}
              strokeWidth={3}
              filter="url(#glow)"
              style={{ transition: "stroke 0.8s ease" }}
            />
            {HOURS.map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={CENTER + Math.sin(a) * TICK_INNER}
                  y1={CENTER - Math.cos(a) * TICK_INNER}
                  x2={CENTER + Math.sin(a) * TICK_OUTER}
                  y2={CENTER - Math.cos(a) * TICK_OUTER}
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx={CENTER} cy={CENTER} r={5} fill="white" opacity={0.95} />
            <circle cx={CENTER} cy={CENTER} r={2.5} fill="#0a0a0a" opacity={0.8} />
          </svg>

          {selectedHour !== null && (
            <div
              className="absolute pointer-events-none"
              style={{
                left: CENTER,
                top: CENTER,
                width: 90,
                height: 3,
                borderRadius: 2,
                background: "white",
                opacity: 0.92,
                transformOrigin: "4px 50%",
                transform: `rotate(${handDeg}deg) translateX(-4px)`,
                transition: isDragging ? "none" : "transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
                boxShadow: "0 0 8px rgba(255,255,255,0.4)",
              }}
            />
          )}
          {selectedHour !== null && (
            <div
              className="absolute pointer-events-none"
              style={{
                left: CENTER,
                top: CENTER,
                width: 22,
                height: 3,
                borderRadius: 2,
                background: "white",
                opacity: 0.45,
                transformOrigin: "100% 50%",
                transform: `rotate(${handDeg + 180}deg) translateX(0)`,
                transition: isDragging ? "none" : "transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            />
          )}

          {HOURS.map((hour) => {
            const angle = ((hour % 12) / 12) * Math.PI * 2;
            const x = CENTER + Math.sin(angle) * NUM_RADIUS;
            const y = CENTER - Math.cos(angle) * NUM_RADIUS;
            const isSelected = selectedHour === hour;
            const hKey = hourKey(hour, period);
            const hasOwn = !!CUSTOM_PHOTOS[hKey];

            return (
              <button
                key={hour}
                onPointerDown={(e) => handleHourButtonPress(hour, e)}
                onMouseEnter={() => setHoveredHour(hour)}
                onMouseLeave={() => setHoveredHour(null)}
                className={[
                  "absolute flex items-center justify-center w-9 h-9 rounded-full",
                  "text-sm font-medium transition-all duration-200 cursor-pointer select-none",
                  isSelected
                    ? "bg-white text-zinc-900 scale-110 shadow-[0_0_20px_rgba(255,255,255,0.4)] z-10"
                    : "text-white/75 hover:text-white hover:bg-white/12 hover:scale-105",
                ].join(" ")}
                style={{ left: x - 18, top: y - 18 }}
              >
                {hour}
                {hasOwn && !isSelected && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]" />
                )}
              </button>
            );
          })}

          {/* Peek Mode Preview Overlay */}
          <AnimatePresence>
            {hoveredHour !== null && (
              <motion.div
                key={`peek-${hoveredHour}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="absolute pointer-events-none z-30 flex flex-col items-center bg-zinc-950/95 border border-white/20 rounded-lg p-2 shadow-2xl backdrop-blur-md"
                style={{
                  left: CENTER + Math.sin(((hoveredHour % 12) / 12) * Math.PI * 2) * (NUM_RADIUS - 55),
                  top: CENTER - Math.cos(((hoveredHour % 12) / 12) * Math.PI * 2) * (NUM_RADIUS - 55),
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="w-24 h-18 rounded overflow-hidden mb-1 relative bg-black/50 border border-white/10">
                  <img
                    src={CUSTOM_PHOTOS[hourKey(hoveredHour, period)] ?? PLACEHOLDER_IMAGES[hourKey(hoveredHour, period)]}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-[10px] text-white/90 font-medium text-center truncate max-w-[96px]">
                  {TIME_NAMES[hourKey(hoveredHour, period)]}
                </div>
                <div className="text-[8px] text-white/40 tracking-wider">
                  {hoveredHour}:00 {period}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {customPhoto && selectedHour !== null && weather && (
            <motion.div
              className="flex items-start flex-shrink-0"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <svg
                width={ARROW_W}
                height={CLOCK_SIZE}
                style={{ flexShrink: 0, overflow: "visible" }}
              >
                <defs>
                  <marker
                    id="tip"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="4"
                    orient="auto"
                  >
                    <polyline
                      points="0,1 7,4 0,7"
                      fill="none"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth={1.5}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </marker>
                </defs>
                {compareMode && isLandscape ? (
                  <>
                    {/* Path to Upper photo box */}
                    <path
                      d={`M 0 ${arrowStartY} C ${ARROW_W * 0.4} ${arrowStartY} ${
                        ARROW_W * 0.6
                      } ${CENTER - (boxH / 2 + 8)} ${ARROW_W} ${CENTER - (boxH / 2 + 8)}`}
                      fill="none"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth={1.5}
                      strokeDasharray="5 4"
                      markerEnd="url(#tip)"
                      className="transition-all duration-300"
                    />
                    {/* Path to Lower photo box */}
                    <path
                      d={`M 0 ${arrowStartY} C ${ARROW_W * 0.4} ${arrowStartY} ${
                        ARROW_W * 0.6
                      } ${CENTER + (boxH / 2 + 8)} ${ARROW_W} ${CENTER + (boxH / 2 + 8)}`}
                      fill="none"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth={1.5}
                      strokeDasharray="5 4"
                      markerEnd="url(#tip)"
                      className="transition-all duration-300"
                    />
                  </>
                ) : (
                  <path
                    d={`M 0 ${arrowStartY} C ${ARROW_W * 0.4} ${arrowStartY} ${
                      ARROW_W * 0.6
                    } ${CENTER} ${ARROW_W} ${CENTER}`}
                    fill="none"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth={1.5}
                    strokeDasharray="5 4"
                    markerEnd="url(#tip)"
                    className="transition-all duration-300"
                  />
                )}
                <circle
                  cx={0}
                  cy={arrowStartY}
                  r={3}
                  fill="rgba(255,255,255,0.5)"
                  className="transition-all duration-300"
                />
              </svg>

              {/* Dynamic Photo Container: Side-by-side for Portrait, Stacked for Landscape */}
              <div
                className={`flex-shrink-0 flex gap-4 ${
                  compareMode
                    ? isLandscape
                      ? "flex-col"
                      : "flex-row"
                    : "flex-col"
                }`}
                style={{
                  marginTop: containerMarginTop,
                }}
              >
                {renderPhotoCard(selectedHour, period, true)}
                {compareMode && compareHour !== null && renderPhotoCard(compareHour, comparePeriod, false)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtitle */}
      <motion.div
        animate={{ opacity: isMinimal ? 0 : 1, y: isMinimal ? 15 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="h-6 flex items-center justify-center z-10 relative"
        style={{ pointerEvents: isMinimal ? "none" : "auto" }}
      >
        <AnimatePresence mode="wait">
          {subtitle ? (
            <motion.p
              key={subtitle}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-white/45 text-xs tracking-[0.22em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {subtitle}
            </motion.p>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-white/20 text-xs tracking-[0.18em] uppercase"
            >
              Drag the hand or tap an hour to reveal its photograph
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Controls */}
      <motion.div
        animate={{ opacity: isMinimal ? 0 : 1, y: isMinimal ? 20 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="flex flex-col items-center gap-4 z-10 relative"
        style={{ pointerEvents: isMinimal ? "none" : "auto" }}
      >
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-full px-4">
          {/* AM / PM toggle */}
          <div
            className={`flex items-center gap-1 rounded-full bg-white/5 p-1 border border-white/10 backdrop-blur-md ${microShadowClasses}`}
          >
            {(["AM", "PM"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={[
                  "flex items-center gap-2 px-5 py-2 rounded-full text-sm transition-all duration-200",
                  period === p
                    ? "bg-white text-zinc-900 shadow-[0_2px_8px_rgba(0,0,0,0.3),0_1px_2px_rgba(0,0,0,0.2)]"
                    : "text-white/50 hover:text-white/80 hover:bg-white/5",
                ].join(" ")}
              >
                {p === "AM" ? <Sun size={13} /> : <Moon size={13} />}
                {p}
              </button>
            ))}
          </div>

          {/* Orientation toggle */}
          <div
            className={`flex items-center gap-1 rounded-full bg-white/5 p-1 border border-white/10 backdrop-blur-md ${microShadowClasses}`}
          >
            <button
              onClick={() => setIsLandscape(false)}
              className={[
                "px-5 py-2 rounded-full text-sm transition-all duration-200",
                !isLandscape
                  ? "bg-white text-zinc-900 shadow-[0_2px_8px_rgba(0,0,0,0.3),0_1px_2px_rgba(0,0,0,0.2)]"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5",
              ].join(" ")}
            >
              Portrait
            </button>
            <button
              onClick={() => setIsLandscape(true)}
              className={[
                "px-5 py-2 rounded-full text-sm transition-all duration-200",
                isLandscape
                  ? "bg-white text-zinc-900 shadow-[0_2px_8px_rgba(0,0,0,0.3),0_1px_2px_rgba(0,0,0,0.2)]"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5",
              ].join(" ")}
            >
              Landscape
            </button>
          </div>

          {/* Compare toggle */}
          <button
            onClick={() => {
              setCompareMode(!compareMode);
              if (!compareHour && selectedHour !== null) {
                setCompareHour(selectedHour);
                setComparePeriod(period === "AM" ? "PM" : "AM");
              } else if (compareHour === null) {
                setCompareHour(12);
                setComparePeriod("PM");
              }
            }}
            className={[
              "px-5 py-2 rounded-full text-sm transition-all duration-200 border border-white/10 backdrop-blur-md",
              compareMode
                ? "bg-amber-400 text-zinc-900 font-semibold shadow-[0_2px_8px_rgba(251,191,36,0.3)] border-amber-300"
                : "text-white/50 hover:text-white/80 hover:bg-white/5 bg-white/5",
            ].join(" ")}
          >
            Compare
          </button>

          {/* Sync to IRL Hour */}
          <button
            onClick={syncToCurrentTime}
            className={`flex items-center justify-center w-[38px] h-[38px] rounded-full bg-white/5 border border-white/10 hover:bg-white/15 transition-all text-white/60 hover:text-white/90 ${microShadowClasses}`}
            title="Sync to current time"
          >
            <LocateFixed size={16} />
          </button>

          {/* Focus Mode button (shortcut button) */}
          <button
            onClick={() => setIsMinimal(!isMinimal)}
            className={`flex items-center justify-center w-[38px] h-[38px] rounded-full bg-white/5 border border-white/10 hover:bg-white/15 transition-all text-white/60 hover:text-white/90 ${microShadowClasses}`}
            title="Toggle Focus Mode (Press Enter)"
          >
            {isMinimal ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>

          {/* Volume Control */}
          <div
            className={`flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 border border-white/10 backdrop-blur-md ${microShadowClasses} h-[38px] w-[145px]`}
          >
            <button
              onClick={() => {
                if (volume > 0) {
                  setLastVolume(volume);
                  setVolume(0);
                } else {
                  setVolume(lastVolume > 0 ? lastVolume : 50);
                }
              }}
              className="text-white/60 hover:text-white/90 transition-colors p-1"
              title={volume > 0 ? "Mute" : "Unmute"}
            >
              {volume > 0 ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
            <div className="flex-grow flex items-center pr-1 min-w-[50px]">
              <Slider
                value={[volume]}
                onValueChange={(val) => setVolume(val[0])}
                max={100}
                step={1}
                className="cursor-pointer"
              />
            </div>
            <span className="text-white/40 text-[9px] font-mono w-5 text-right select-none pr-1">
              {volume}
            </span>
          </div>
        </div>

        {/* Comparison controls (displayed only when Compare Mode is enabled) */}
        <AnimatePresence>
          {compareMode && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className={`flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md ${microShadowClasses}`}
            >
              <span className="text-white/40 text-xs tracking-wider uppercase font-medium">Compare with:</span>
              <select
                value={compareHour ?? 12}
                onChange={(e) => setCompareHour(Number(e.target.value))}
                className="bg-zinc-950 text-white/80 border border-white/10 rounded-full px-3 py-1 text-xs outline-none cursor-pointer hover:bg-zinc-900"
              >
                {HOURS.map((h) => (
                  <option key={h} value={h}>
                    {h}:00
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-full border border-white/5">
                {(["AM", "PM"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setComparePeriod(p)}
                    className={[
                      "px-3 py-1 rounded-full text-xs transition-all duration-200",
                      comparePeriod === p
                        ? "bg-white text-zinc-900 font-medium"
                        : "text-white/50 hover:text-white/80",
                    ].join(" ")}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Shortcut hint at the bottom */}
      <div className="fixed bottom-4 left-0 right-0 text-center pointer-events-none z-20">
        <span
          className="text-[10px] tracking-widest text-white/25 uppercase transition-all duration-500"
          style={{ opacity: isMinimal ? 0.08 : 0.25 }}
        >
          Press <kbd className="bg-white/15 px-1.5 py-0.5 rounded text-white/40 text-[9px] font-mono mx-0.5">Enter</kbd> to toggle focus mode
        </span>
      </div>
    </div>
  );
}
