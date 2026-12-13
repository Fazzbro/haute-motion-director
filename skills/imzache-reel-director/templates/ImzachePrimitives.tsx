import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface WordCue {
  word: string;
  startFrame: number;
  endFrame: number;
  emphasis: "hero" | "accent" | "plain";
}

/**
 * 0. OpticalCinemaPost: Wrap root compositions to inject Kodak-style highlight
 *    halation, deterministic 35mm grain, subtle cut chromatic split, and vignette.
 */
export const OpticalCinemaPost: React.FC<{
  children: React.ReactNode;
  cutFrames?: number[];
  grainOpacity?: number;
  halationOpacity?: number;
}> = ({ children, cutFrames = [], grainOpacity = 0.08, halationOpacity = 0.22 }) => {
  const frame = useCurrentFrame();

  // Compute cut-transient chromatic aberration / exposure pulse (decays over 5 frames)
  let cutImpulse = 0;
  for (const cf of cutFrames) {
    const d = frame - cf;
    if (d >= 0 && d <= 5) {
      cutImpulse = Math.max(cutImpulse, 1 - d / 5);
    }
  }
  const grainOffsetX = ((frame * 37) % 97) - 48;
  const grainOffsetY = ((frame * 53) % 89) - 44;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0B0A09" }}>
      <AbsoluteFill
        style={{
          filter:
            cutImpulse > 0.05
              ? `brightness(${1 + cutImpulse * 0.22}) contrast(${1 + cutImpulse * 0.08})`
              : undefined,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Warm highlight halation bloom */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          mixBlendMode: "screen",
          opacity: halationOpacity,
          filter: "blur(18px) saturate(1.4) brightness(0.65)",
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Cut-transient subtle RGB split edge pulse */}
      {cutImpulse > 0.12 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            boxShadow: `inset ${Math.round(cutImpulse * 8)}px 0 18px rgba(255, 80, 30, 0.22), inset ${-Math.round(
              cutImpulse * 8
            )}px 0 18px rgba(60, 170, 255, 0.18)`,
          }}
        />
      )}

      {/* Deterministic animated 35mm grain overlay */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: grainOpacity,
          mixBlendMode: "overlay",
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.9) 0.65px, transparent 0.65px), radial-gradient(rgba(0,0,0,0.85) 0.65px, transparent 0.65px)",
          backgroundSize: "5px 5px, 7px 7px",
          backgroundPosition: `${grainOffsetX}px ${grainOffsetY}px, ${-grainOffsetY}px ${grainOffsetX}px`,
        }}
      />

      {/* Soft optical vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 56%, rgba(8,6,5,0.38) 88%, rgba(5,4,3,0.68) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * 1. WhipOpener: 5-frame directional motion-blur snap opener (v1/v2/v3 style)
 */
export const WhipOpener: React.FC<{
  children: React.ReactNode;
  whipFrames?: number;
  direction?: "left" | "right";
}> = ({ children, whipFrames = 6, direction = "left" }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, whipFrames], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const sign = direction === "left" ? -1 : 1;
  const tx = (1 - progress) * 420 * sign;
  const scale = 1 + (1 - progress) * 0.16;
  const blurX = (1 - progress) * 22;
  const bright = 1 + (1 - progress) * 0.45;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${tx}px, 0, 0) scale(${scale})`,
        filter: blurX > 0.2 ? `blur(${blurX}px) brightness(${bright})` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * 2. EditorialSubjectLayer: Feathered foreground speaker over behind-head typography & B-roll tiles
 */
export const EditorialSubjectLayer: React.FC<{
  headline: string;
  subhead?: string;
  foregroundSrc: string;
  backdropColor?: string;
  accentColor?: string;
  photoTiles?: Array<{ src: string; x: number; y: number; rot: number; w: number }>;
}> = ({
  headline,
  subhead,
  foregroundSrc,
  backdropColor = "#120F0C",
  accentColor = "#F5B82E",
  photoTiles = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typePop = spring({ frame, fps, config: { stiffness: 220, damping: 20 } });
  const fgScale = interpolate(frame, [0, 45], [1.0, 1.06], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, #291E14 0%, ${backdropColor} 78%)`,
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="0 0 1000 1000"
        style={{
          position: "absolute",
          inset: "-20%",
          width: "140%",
          height: "140%",
          opacity: 0.14,
          transform: `rotate(${frame * 0.25}deg)`,
        }}
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <polygon
            key={i}
            points="500,500 496,0 504,0"
            fill={accentColor}
            transform={`rotate(${i * 15} 500 500)`}
          />
        ))}
      </svg>

      {photoTiles.map((c, idx) => {
        const s = spring({
          frame: Math.max(0, frame - idx * 3),
          fps,
          config: { stiffness: 250, damping: 20 },
        });
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${c.x}%`,
              top: `${c.y}%`,
              width: c.w,
              border: "1px solid rgba(255,255,255,0.28)",
              boxShadow: "0 24px 48px -12px rgba(0,0,0,0.85)",
              transform: `translate(-50%, -50%) rotate(${c.rot}deg) scale(${0.65 + 0.35 * s})`,
              opacity: s * 0.9,
              zIndex: 5 + idx,
              overflow: "hidden",
            }}
          >
            <Img src={c.src} style={{ width: "100%", display: "block", filter: "grayscale(1) contrast(1.18)" }} />
          </div>
        );
      })}

      {/* Behind-Head Display Headline anchored cleanly in upper frame above shoulders */}
      <div
        style={{
          position: "absolute",
          top: "14%",
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 12,
          transform: `translateY(${(1 - typePop) * 45}px)`,
          opacity: typePop,
        }}
      >
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 900,
            fontSize: 164,
            letterSpacing: "-0.045em",
            lineHeight: 0.9,
            color: accentColor,
            textShadow: "0 0 36px rgba(245,184,46,0.32), 0 18px 40px rgba(0,0,0,0.85)",
          }}
        >
          {headline}
        </span>
        {subhead && (
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: 44,
              letterSpacing: "-0.02em",
              color: "#F5F2EB",
              marginTop: 8,
              opacity: 0.92,
            }}
          >
            {subhead}
          </span>
        )}
      </div>

      <AbsoluteFill
        style={{
          zIndex: 20,
          justifyContent: "flex-end",
          alignItems: "center",
          transform: `scale(${fgScale})`,
        }}
      >
        <Img
          src={foregroundSrc}
          style={{
            height: "92%",
            objectFit: "contain",
            filter: "drop-shadow(0 20px 44px rgba(0,0,0,0.8))",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * 3. SpatialWordCluster: Word-by-word kinetic choreography synced to Whisper wordFrames.
 *    Places phrases cleanly in safe negative space with borderless highlight wipes & optical glow.
 */
export const SpatialWordCluster: React.FC<{
  words: WordCue[];
  yPct?: number;
  align?: "left" | "center" | "right";
  accentColor?: string;
}> = ({ words, yPct = 74, align = "center", accentColor = "#F5B82E" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const justify = align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center";

  return (
    <div
      style={{
        position: "absolute",
        top: `${yPct}%`,
        left: "9%",
        right: "9%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: justify,
        alignItems: "baseline",
        gap: "10px 14px",
        pointerEvents: "none",
      }}
    >
      {words.map((w, idx) => {
        if (frame < w.startFrame) return null;
        const s = spring({
          frame: frame - w.startFrame,
          fps,
          config: { stiffness: 320, damping: 22 },
        });
        const isHero = w.emphasis === "hero";
        const isAccent = w.emphasis === "accent";

        return (
          <span
            key={idx}
            style={{
              display: "inline-block",
              fontFamily: isAccent ? "Instrument Serif, Caveat, Georgia, serif" : "Inter, sans-serif",
              fontStyle: isAccent ? "italic" : "normal",
              fontWeight: isHero ? 900 : isAccent ? 700 : 800,
              fontSize: isHero ? 64 : isAccent ? 60 : 48,
              letterSpacing: isAccent ? "-0.01em" : "-0.035em",
              lineHeight: 1.05,
              padding: isHero ? "4px 14px" : 0,
              backgroundColor: isHero ? accentColor : "transparent",
              color: isHero ? "#111111" : isAccent ? accentColor : "#F5F2EB",
              textShadow: isHero
                ? "none"
                : "0 0 24px rgba(245,184,46,0.28), 0 8px 24px rgba(0,0,0,0.88)",
              transform: `translateY(${(1 - s) * 18}px) scale(${0.92 + 0.08 * s})`,
              opacity: s,
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};

/**
 * 4. OrbitalTextRing: Curved circular <textPath> orbiting a central subject (v4 53.10s)
 */
export const OrbitalTextRing: React.FC<{
  phrase: string;
  radius?: number;
  color?: string;
}> = ({ phrase, radius = 260, color = "#F5F2EB" }) => {
  const frame = useCurrentFrame();
  const rot = interpolate(frame, [0, 60], [-14, 10], { extrapolateRight: "clamp" });

  return (
    <svg
      viewBox="0 0 800 800"
      style={{
        position: "absolute",
        inset: 0,
        margin: "auto",
        width: 760,
        height: 760,
        transform: `rotate(${rot}deg)`,
        pointerEvents: "none",
      }}
    >
      <defs>
        <path
          id="imzache-orbit"
          d={`M 400,400 m -${radius},0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${
            radius * 2
          },0`}
        />
      </defs>
      <text
        fill={color}
        fontSize={30}
        fontFamily="Inter, sans-serif"
        fontWeight={700}
        letterSpacing="0.06em"
      >
        <textPath href="#imzache-orbit">{phrase}</textPath>
      </text>
    </svg>
  );
};

/**
 * 5. SlitBarReveal: Staggered horizontal shutter bars teasing B&W footage (v1 Rule 1/4)
 */
export const SlitBarReveal: React.FC<{
  children: React.ReactNode;
  bars?: number;
  expandFullAtFrame?: number;
  borderColor?: string;
}> = ({ children, bars = 5, expandFullAtFrame = 24, borderColor = "#0B0A09" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fullProgress = spring({
    frame: Math.max(0, frame - expandFullAtFrame),
    fps,
    config: { stiffness: 200, damping: 22 },
  });

  const gapPx = interpolate(fullProgress, [0, 1], [10, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: borderColor }}>
      {Array.from({ length: bars }).map((_, idx) => {
        const slide = interpolate(frame - idx * 2, [0, 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const fromLeft = idx % 2 === 0;
        const insetL = fromLeft ? 0 : (1 - slide) * 100;
        const insetR = fromLeft ? (1 - slide) * 100 : 0;
        const topPct = (idx / bars) * 100;
        const hPct = 100 / bars;

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              inset: 0,
              clipPath: `inset(${topPct}% ${insetR}% ${100 - topPct - hPct}% ${insetL}%)`,
              borderTop: gapPx > 0.5 ? `${gapPx / 2}px solid ${borderColor}` : "none",
              borderBottom: gapPx > 0.5 ? `${gapPx / 2}px solid ${borderColor}` : "none",
            }}
          >
            {children}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * 6. BentoMemoryWall: 3D tilted memory wall pull-back (every tile MUST be a unique asset)
 */
export const BentoMemoryWall: React.FC<{
  tiles: string[];
  label?: string;
  accentColor?: string;
}> = ({ tiles, label = "SAVED FOLDER", accentColor = "#F5B82E" }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 32], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const scale = interpolate(progress, [0, 1], [2.1, 0.92]);
  const rotX = interpolate(progress, [0, 1], [0, 14]);
  const rotY = interpolate(progress, [0, 1], [0, -16]);
  const rotZ = interpolate(progress, [0, 1], [0, -4]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0A09",
        perspective: 1400,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "120%",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 8,
          padding: 10,
          backgroundColor: accentColor,
          transform: `scale(${scale}) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
          boxShadow: "0 36px 80px rgba(0,0,0,0.85)",
        }}
      >
        {tiles.slice(0, 12).map((src, idx) => (
          <div
            key={idx}
            style={{
              aspectRatio: "4 / 3",
              backgroundColor: "#14110F",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Img
              src={src}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(1.12) translateY(${Math.sin((frame + idx * 11) * 0.06) * 8}px)`,
              }}
            />
          </div>
        ))}
      </div>

      {label && (
        <div
          style={{
            position: "absolute",
            top: "12%",
            fontFamily: "Inter, sans-serif",
            fontWeight: 800,
            fontSize: 32,
            letterSpacing: "-0.03em",
            color: accentColor,
            textShadow: "0 8px 24px rgba(0,0,0,0.9)",
            opacity: progress,
          }}
        >
          {label}
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * 7. RadarPhotoFan: Cleanroom concentric rings + 3D fanned photo stack (v3 18.00s)
 */
export const RadarPhotoFan: React.FC<{
  title: string;
  photos: string[];
}> = ({ title, photos }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitProgress = interpolate(frame, [46, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const exitY = -exitProgress * 950;

  return (
    <AbsoluteFill style={{ backgroundColor: "#F7F7F5", alignItems: "center", justifyContent: "center" }}>
      <svg
        viewBox="0 0 1000 1000"
        style={{
          position: "absolute",
          width: "92%",
          height: "92%",
          transform: `rotate(${frame * 0.3}deg)`,
          opacity: 1 - exitProgress,
        }}
      >
        {[140, 235, 330, 425].map((r) => (
          <circle
            key={r}
            cx={500}
            cy={500}
            r={r}
            fill="none"
            stroke="rgba(17,17,17,0.12)"
            strokeWidth={1.5}
          />
        ))}
      </svg>

      <div
        style={{
          position: "absolute",
          top: "16%",
          fontFamily: "Inter, sans-serif",
          fontWeight: 700,
          fontSize: 42,
          letterSpacing: "-0.03em",
          color: "#111111",
          transform: `translateY(${exitY}px)`,
        }}
      >
        {title}
      </div>

      <div style={{ position: "relative", width: 320, height: 220, transform: `translateY(${exitY}px)` }}>
        {photos.slice(0, 6).map((src, i) => {
          const mid = (Math.min(photos.length, 6) - 1) / 2;
          const fanAngle = (i - mid) * 7.5;
          const s = spring({ frame: Math.max(0, frame - i * 3), fps, config: { stiffness: 220, damping: 19 } });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 4,
                border: "1.5px solid rgba(17,17,17,0.22)",
                overflow: "hidden",
                boxShadow: "0 20px 40px -10px rgba(0,0,0,0.22)",
                transform: `rotate(${fanAngle * s}deg) scale(${0.4 + 0.6 * s}) translateX(${(i - mid) * 12 * s}px)`,
                opacity: s,
              }}
            >
              <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * 8. PageTurn3D: Physical magazine spread turn morph (v4 18.17s)
 */
export const PageTurn3D: React.FC<{
  leftPageSrc: string;
  turningFrontSrc: string;
  revealedRightSrc: string;
}> = ({ leftPageSrc, turningFrontSrc, revealedRightSrc }) => {
  const frame = useCurrentFrame();
  const angle = interpolate(frame, [0, 34], [0, -172], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const spineDarkness = Math.sin((Math.abs(angle) * Math.PI) / 180) * 0.55;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #3B291B 0%, #140F0B 78%)",
        perspective: 1600,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ display: "flex", width: "76%", height: "62%", position: "relative", transformStyle: "preserve-3d" }}>
        <div style={{ width: "50%", height: "100%", overflow: "hidden", boxShadow: "0 28px 60px rgba(0,0,0,0.75)" }}>
          <Img src={leftPageSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ width: "50%", height: "100%", overflow: "hidden", position: "relative" }}>
          <Img src={revealedRightSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, backgroundColor: `rgba(0,0,0,${spineDarkness})` }} />
        </div>
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: "50%",
            height: "100%",
            transformOrigin: "left center",
            transform: `rotateY(${angle}deg)`,
            backfaceVisibility: "hidden",
            overflow: "hidden",
            boxShadow: "-12px 18px 36px rgba(0,0,0,0.5)",
          }}
        >
          <Img src={turningFrontSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * 9. TiltedUIStage: 3D software showcase with live SVG pointer press & metric odometer (v1/v2/v3)
 */
export const TiltedUIStage: React.FC<{
  title: string;
  metricPrefix?: string;
  metricFrom: number;
  metricTo: number;
  ctaText: string;
  clickFrame?: number;
  skyMode?: boolean;
}> = ({
  title,
  metricPrefix = "$",
  metricFrom,
  metricTo,
  ctaText,
  clickFrame = 36,
  skyMode = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const ry = interpolate(p, [0, 1], [-14, -5]);
  const rx = interpolate(p, [0, 1], [8, 4]);
  const val = Math.round(interpolate(p, [0, 0.85], [metricFrom, metricTo], { extrapolateRight: "clamp" }));

  const isPressed = frame >= clickFrame && frame <= clickFrame + 4;
  const cursorP = interpolate(frame, [0, clickFrame], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

  return (
    <AbsoluteFill
      style={{
        perspective: 1200,
        background: skyMode
          ? "linear-gradient(180deg, #5B9BD5 0%, #B8DCFA 70%, #F4E6D6 100%)"
          : "radial-gradient(circle at 50% 42%, #2B1F13 0%, #0A0908 78%)",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "74%",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E5E5E0",
          borderRadius: 22,
          padding: 40,
          boxShadow: "0 32px 72px -12px rgba(0,0,0,0.65)",
          transform: `rotateY(${ry}deg) rotateX(${rx}deg) scale(${0.95 + 0.06 * p})`,
          position: "relative",
        }}
      >
        <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 22, color: "#666662" }}>
          {title}
        </div>
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 900,
            fontSize: 96,
            letterSpacing: "-0.045em",
            color: "#111111",
            margin: "12px 0 26px",
          }}
        >
          {metricPrefix}
          {val.toLocaleString()}
        </div>
        <div
          style={{
            backgroundColor: "#111111",
            color: "#FFFFFF",
            borderRadius: 12,
            padding: "16px 24px",
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            fontSize: 24,
            textAlign: "center",
            transform: `scale(${isPressed ? 0.94 : 1})`,
          }}
        >
          {ctaText}
        </div>

        {/* Live SVG Pointer */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          style={{
            position: "absolute",
            right: 52,
            bottom: 34,
            transform: `translate(${(1 - cursorP) * 140}px, ${(1 - cursorP) * 65}px) scale(${isPressed ? 0.88 : 1})`,
            filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.35))",
          }}
        >
          <path d="M2 2 L2 19 L7 14 L12 22 L15 20 L10 12 L17 12 Z" fill="#111111" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/**
 * 10. PhotoDepthParallax: Photorealistic multi-plane camera dolly (Google Flow / photo plates)
 */
export interface PhotoDepthLayer {
  src: string;
  zDepth: number;
  driftFactor: number;
  blurPx?: number;
}

export const PhotoDepthParallax: React.FC<{
  layers: PhotoDepthLayer[];
  panX?: number;
  dollyZ?: number;
}> = ({ layers, panX = 55, dollyZ = 120 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const camX = (p - 0.5) * panX;
  const camZ = p * dollyZ;

  return (
    <AbsoluteFill style={{ perspective: 1000, backgroundColor: "#0B0A09", overflow: "hidden" }}>
      <AbsoluteFill style={{ transformStyle: "preserve-3d", transform: `translate3d(0, 0, ${camZ}px)` }}>
        {layers.map((layer, idx) => {
          const compensateScale = 1 + Math.abs(Math.min(0, layer.zDepth)) / 950;
          return (
            <AbsoluteFill
              key={idx}
              style={{
                transform: `translate3d(${-camX * layer.driftFactor}px, 0, ${layer.zDepth}px) scale(${compensateScale})`,
                filter: layer.blurPx ? `blur(${layer.blurPx}px)` : undefined,
              }}
            >
              <Img src={layer.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </AbsoluteFill>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
