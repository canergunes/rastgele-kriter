import { useEffect, useMemo, useRef, useState } from "react";
import { MODES, type Mode, type ModeId, generatePair } from "./modes";
import type { PickItem } from "./types";
import { overflowDebug } from "./overflowDebug";
import "./App.css";

const SFX_ENABLED = false;

function IconView({
  item,
  side,
}: {
  item: PickItem;
  side: "left" | "right";
}) {
  // ICON YOKSA -> TEXT ICON
  if (!item.icon) {
    const t = item.label.trim();
    const cls = t.length === 1 ? "single" : t.length <= 6 ? "short" : "long";
    return <div className={`textIcon ${side} ${cls}`}>{item.label}</div>;
  }

  // icon -> imgSrc çıkar (string / eski object / yeni kind'lı object hepsi)
  let imgSrc: string | null = null;
  let altText = item.label;

  if (typeof item.icon === "string") {
    imgSrc = item.icon;
  } else {
    // kind'lı yeni format
    if ("kind" in item.icon) {
      if (item.icon.kind === "emoji") {
        return <span className="iconEmoji">{item.icon.value}</span>;
      }
      imgSrc = item.icon.src;
      altText = item.icon.alt ?? item.label;
    } else {
      // kind yok ama {src, alt} gibi bir şey
      const anyIcon: any = item.icon;
      if (anyIcon?.src) {
        imgSrc = anyIcon.src;
        altText = anyIcon.alt ?? item.label;
      }
    }
  }

  if (!imgSrc) {
    // güvenli fallback
    const t = item.label.trim();
    const cls = t.length === 1 ? "single" : t.length <= 6 ? "short" : "long";
    return <div className={`textIcon ${side} ${cls}`}>{item.label}</div>;
  }

  return (
    <img
      key={imgSrc}                 // ✅ src değişince element yeniden oluşur
      className="iconImg"
      src={imgSrc}
      alt={altText}
      loading="lazy"
      onError={(e) => {
        // ✅ kalıcı gizleme yok: sadece görünmez yap
        (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
      }}
      onLoad={(e) => {
        // ✅ yeni görsel gelince tekrar görünür
        (e.currentTarget as HTMLImageElement).style.visibility = "visible";
      }}
    />
  );
}




function Card({
  item,
  spinning,
  side,
}: {
  item: PickItem;
  spinning: boolean;
  side: "left" | "right";
}) {
  return (
    <div className={`card logoCard`}>
      <div className={`spinWrap ${spinning ? "spinning" : ""}`}>
        <IconView item={item} side={side} />
      </div>

      {/* icon varsa label altta, yoksa zaten textIcon kullanıldı */}
      {item.icon && (
        <div className={`logoLabel ${side}`}>{item.label}</div>
      )}
    </div>
  );
}


export default function App() {
  const [modeId, setModeId] = useState<ModeId>("letter-letter");
  const mode = useMemo(() => MODES.find((m) => m.id === modeId)!, [modeId]);

  const [pair, setPair] = useState(() => generatePair(mode));
  const [spinning, setSpinning] = useState(false);
  const spinningRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [toast, setToast] = useState<{ show: boolean; text: string }>({
    show: false,
    text: "",
  });

  function showToast(text: string) {
    setToast({ show: true, text });
    window.setTimeout(() => setToast({ show: false, text: "" }), 1800);
  }

  function clearTimers() {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }

  function playTickSfx() {
    if (!SFX_ENABLED) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = 820;
      gain.gain.value = 0.0001;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime;
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch {
      // ignore audio errors
    }
  }

  function startSlotSpin(mode: Mode, durationMs: number) {
    if (spinningRef.current) return;
    spinningRef.current = true;
    setSpinning(true);
    clearTimers();

    const startTime = performance.now();
    const startInterval = 60;
    const endInterval = 220;
    const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t);

    const finish = () => {
      if (!spinningRef.current) return;
      spinningRef.current = false;
      clearTimers();
      setPair(generatePair(mode));
      setSpinning(false);
    };

    const tickLoop = () => {
      if (!spinningRef.current) return;
      const now = performance.now();
      const elapsed = now - startTime;
      if (elapsed >= durationMs) {
        finish();
        return;
      }
      setPair(generatePair(mode));
      playTickSfx();
      const t = Math.min(1, elapsed / durationMs);
      const interval =
        startInterval + (endInterval - startInterval) * easeOutQuad(t);
      const id = window.setTimeout(tickLoop, interval);
      timersRef.current.push(id);
    };

    // first tick immediately
    setPair(generatePair(mode));
    playTickSfx();

    const endId = window.setTimeout(finish, durationMs);
    timersRef.current.push(endId);
    const id = window.setTimeout(tickLoop, startInterval);
    timersRef.current.push(id);
  }

  // ✅ Slot reel spin: 2 saniye boyunca hızlı -> yavaş tick
  function onGenerate() {
    startSlotSpin(mode, 2000);
  }

  function onModeChange(id: ModeId) {
    setModeId(id);
    const newMode = MODES.find((m) => m.id === id)!;
    setPair(generatePair(newMode));
  }

  async function copyToClipboard() {
    const text = `${mode.label}: ${pair.left.label} | ${pair.right.label}`;
    await navigator.clipboard.writeText(text);
    showToast("Kopyalandı ✅");
  }

  useEffect(() => {
    return () => {
      clearTimers();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    overflowDebug(spinning);
  }, [spinning]);

  return (
    <div className="page">
      <div className="bgGlow" />

      <header className="header">
        <div>
          <div className="badge">GRIDDY • RANDOM CRITERIA</div>
          <h1 className="h1">Rastgele İkili Kriter</h1>
          <p className="sub">Mod seç, üret, paylaş. Neon & modern.</p>
        </div>

        <div className="controls">
          <select
            className="select"
            value={modeId}
            onChange={(e) => onModeChange(e.target.value as ModeId)}
            disabled={spinning}
          >
            {MODES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>

          <button className="btn primary" onClick={onGenerate} disabled={spinning}>
            {spinning ? "Çekiliyor..." : "Üret"}
          </button>

          <button className="btn ghost" onClick={copyToClipboard}>
            Kopyala
          </button>
        </div>
      </header>

      <main className="grid">
  <Card item={pair.left} spinning={spinning} side="left" />
  <Card item={pair.right} spinning={spinning} side="right" />
</main>


      <footer className="footer">
        <span>Takım-takım modunda aynı takım gelmez.</span>
        <span className="dot">•</span>
        <span>
          Logolar: <code>public/logos/*.png</code>
        </span>
      </footer>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}
