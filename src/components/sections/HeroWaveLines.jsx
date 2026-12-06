import { useEffect, useRef } from 'react';
import { useMotionControl } from '../../hooks/useMotionControl';

function createWaveConfigs(count) {
  const waves = [];
  for (let i = 0; i < count; i += 1) {
    const t = i / Math.max(count - 1, 1);
    const isWhite = i === 3 || i === 11;
    const isBright = !isWhite && (i === 5 || i === 9 || i === 14);
    const useEndFade = i % 3 === 0;

    let opacity = 0.13 + ((i * 17) % 15) * 0.01; // 0.13 .. 0.27
    if (isBright) opacity = 0.36 + (i % 3) * 0.04; // up to ~0.44
    if (isWhite) opacity = 0.1;

    waves.push({
      yOffset: (t - 0.5) * 210, // vertically centered cluster
      amplitude: 22 + ((i * 29) % 68), // 22 .. 89px
      wavelength: 0.0022 + ((i * 7) % 11) * 0.00024,
      cycleSec: 14 + ((i * 13) % 11), // 14 .. 24s per full cycle
      phase: i * 0.58,
      direction: i % 2 === 0 ? 1 : -1,
      color: isWhite ? '248, 250, 252' : '56, 189, 248',
      opacity,
      useEndFade,
      drawDelay: (i / count) * 0.75, // staggered entrance within ~1.4s
    });
  }
  return waves;
}

export function HeroWaveLines({ containerRef }) {
  const canvasRef = useRef(null);
  const { paused: motionPaused } = useMotionControl();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef?.current;
    if (!canvas || !container) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = typeof document !== 'undefined' ? !document.hidden : true;
    let isSmallScreen = window.innerWidth < 1024;
    const isFine = window.matchMedia?.('(pointer: fine)').matches;

    let waves = createWaveConfigs(isSmallScreen ? 10 : 18);
    const pulses = [];
    let lastPulseSpawn = performance.now();
    let elapsedSim = 0;
    let entranceElapsed = 0;
    let lastFrameTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };
    const smoothPointer = { x: -9999, y: -9999, strength: 0 };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextSmall = window.innerWidth < 1024;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nextSmall !== isSmallScreen) {
        isSmallScreen = nextSmall;
        waves = createWaveConfigs(isSmallScreen ? 10 : 18);
        pulses.length = 0;
      }
    };

    const evalWaveY = (wave, x, centerY, simSec) => {
      const omega = (Math.PI * 2) / wave.cycleSec;
      const base =
        centerY +
        wave.yOffset +
        Math.sin(x * wave.wavelength + simSec * omega * wave.direction + wave.phase) *
          wave.amplitude +
        Math.cos(x * wave.wavelength * 0.55 - simSec * omega * 0.6 + wave.phase) *
          (wave.amplitude * 0.25);

      if (motionPaused || isSmallScreen || smoothPointer.strength < 0.01) {
        return base;
      }

      const dx = x - smoothPointer.x;
      const dy = base - smoothPointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 200) {
        const pull = (1 - dist / 200) * smoothPointer.strength * 22;
        const sign = dy >= 0 ? -1 : 1;
        return base + sign * pull;
      }
      return base;
    };

    const drawFrame = (simSec, entSec) => {
      ctx.clearRect(0, 0, width, height);
      const centerY = height * 0.46;
      const opacityMult = isSmallScreen ? 0.6 : 1;
      const xStep = 10;

      for (let i = 0; i < waves.length; i += 1) {
        const w = waves[i];
        const drawProgress = motionPaused
          ? 1
          : Math.min(Math.max((entSec - w.drawDelay) / 0.65, 0), 1);

        if (drawProgress <= 0.01) continue;

        const maxX = width * drawProgress;
        const alpha = w.opacity * opacityMult;

        if (w.useEndFade) {
          const grad = ctx.createLinearGradient(0, 0, width, 0);
          grad.addColorStop(0, `rgba(${w.color}, 0)`);
          grad.addColorStop(0.25, `rgba(${w.color}, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.8, `rgba(${w.color}, ${alpha.toFixed(3)})`);
          grad.addColorStop(1, `rgba(${w.color}, 0)`);
          ctx.strokeStyle = grad;
        } else {
          ctx.strokeStyle = `rgba(${w.color}, ${alpha.toFixed(3)})`;
        }

        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x <= maxX; x += xStep) {
          const y = evalWaveY(w, x, centerY, simSec);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Travelling bright pulse segments (at most 2 at once, no glow)
      if (!motionPaused) {
        for (let i = 0; i < pulses.length; i += 1) {
          const p = pulses[i];
          const w = waves[p.waveIdx];
          if (!w) continue;

          const startX = p.x - 45;
          const endX = p.x + 45;
          const grad = ctx.createLinearGradient(startX, 0, endX, 0);
          grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
          grad.addColorStop(0.5, `rgba(186, 230, 253, ${(0.7 * opacityMult).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let x = Math.max(0, startX); x <= Math.min(width, endX); x += 6) {
            const y = evalWaveY(w, x, centerY, simSec);
            if (x <= Math.max(0, startX) + 0.1) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      // Horizontal & vertical edge alpha mask: densest on right 55% on desktop, clean fade toward left & edges
      ctx.save();
      ctx.globalCompositeOperation = 'destination-in';

      const horizMask = ctx.createLinearGradient(0, 0, width, 0);
      if (isSmallScreen) {
        horizMask.addColorStop(0, 'rgba(0, 0, 0, 0.35)');
        horizMask.addColorStop(0.5, 'rgba(0, 0, 0, 0.75)');
        horizMask.addColorStop(1, 'rgba(0, 0, 0, 0.9)');
      } else {
        horizMask.addColorStop(0, 'rgba(0, 0, 0, 0.04)');
        horizMask.addColorStop(0.35, 'rgba(0, 0, 0, 0.25)');
        horizMask.addColorStop(0.58, 'rgba(0, 0, 0, 0.92)');
        horizMask.addColorStop(1, 'rgba(0, 0, 0, 1)');
      }
      ctx.fillStyle = horizMask;
      ctx.fillRect(0, 0, width, height);

      const vertMask = ctx.createLinearGradient(0, 0, 0, height);
      vertMask.addColorStop(0, 'rgba(0, 0, 0, 0.1)');
      vertMask.addColorStop(0.18, 'rgba(0, 0, 0, 1)');
      vertMask.addColorStop(0.82, 'rgba(0, 0, 0, 1)');
      vertMask.addColorStop(1, 'rgba(0, 0, 0, 0.15)');
      ctx.fillStyle = vertMask;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();
    };

    resize();

    if (motionPaused) {
      drawFrame(0, 2);
      const onResizeStatic = () => {
        resize();
        drawFrame(0, 2);
      };
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      lastFrameTime = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onMouseMove = (e) => {
      if (isSmallScreen || !isFine) return;
      const rect = container.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const loop = (now) => {
      const dtMs = Math.min(now - lastFrameTime, 50);
      lastFrameTime = now;

      if (isVisible && isTabVisible) {
        const dtSec = dtMs * 0.001;
        elapsedSim += dtSec;
        entranceElapsed += dtSec;

        if (pointer.active) {
          smoothPointer.x += (pointer.x - smoothPointer.x) * 0.08;
          smoothPointer.y += (pointer.y - smoothPointer.y) * 0.08;
          smoothPointer.strength += (1 - smoothPointer.strength) * 0.08;
        } else {
          smoothPointer.strength += (0 - smoothPointer.strength) * 0.06;
        }

        // Spawn one pulse every ~9s, at most 2 at once
        if (now - lastPulseSpawn > 9000 && pulses.length < 2) {
          lastPulseSpawn = now;
          pulses.push({
            waveIdx: Math.floor(Math.random() * waves.length),
            x: -50,
            speed: width * 0.24, // traverses width in ~4.2s
          });
        }

        for (let i = pulses.length - 1; i >= 0; i -= 1) {
          pulses[i].x += pulses[i].speed * dtSec;
          if (pulses[i].x > width + 60) {
            pulses.splice(i, 1);
          }
        }

        drawFrame(elapsedSim, entranceElapsed);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [containerRef, motionPaused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}
