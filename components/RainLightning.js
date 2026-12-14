import { useRef, useEffect, useState } from 'react';

// Vertical positions (fraction of viewport height) where storm clouds sit —
// lightning bolts and rain appear to come from this cloud band.
const CLOUD_BAND = [0.1, 0.22, 0.34];

export default function RainLightning() {
  const canvasRef = useRef(null);
  const [bolt, setBolt] = useState(null);

  // Rain on a full-screen canvas — drops fall from the cloud band at the top
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let w = 0;
    let h = 0;
    let drops = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.max(70, Math.floor(w / 7));
      drops = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        len: 12 + Math.random() * 16,
        sp: 7 + Math.random() * 7,
      }));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(165, 206, 240, 0.5)';
      ctx.lineWidth = 1.1;
      ctx.lineCap = 'round';
      for (const d of drops) {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 1.8, d.y + d.len);
        ctx.stroke();
        d.y += d.sp;
        d.x -= 0.5;
        if (d.y > h) {
          // respawn up in the cloud band so rain reads as coming from the clouds
          d.y = -d.len - Math.random() * h * 0.08;
          d.x = Math.random() * w;
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Lightning — one real jagged bolt at a time, striking down from a random cloud
  useEffect(() => {
    let nextT;
    let clearT;
    const fire = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const ox = W * (0.12 + Math.random() * 0.76);
      const oy = H * CLOUD_BAND[Math.floor(Math.random() * CLOUD_BAND.length)];
      const len = H * (0.3 + Math.random() * 0.24);

      // build a zig-zag bolt downward from the cloud
      const steps = 6;
      const pts = [[ox, oy]];
      let cx = ox;
      for (let i = 1; i <= steps; i++) {
        const yy = oy + (len * i) / steps;
        cx = cx + (Math.random() * 54 - 27);
        pts.push([cx, yy]);
      }
      // a short branch partway down
      const bi = 2 + Math.floor(Math.random() * 2);
      const branch = [
        [pts[bi][0], pts[bi][1]],
        [pts[bi][0] + (Math.random() * 40 - 20), pts[bi][1] + len * 0.16],
        [pts[bi][0] + (Math.random() * 60 - 30), pts[bi][1] + len * 0.3],
      ];

      const fmt = (arr) => arr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      setBolt({ key: Date.now(), main: fmt(pts), branch: fmt(branch), ox, oy });

      clearT = setTimeout(() => setBolt(null), 650);
      nextT = setTimeout(fire, 2600 + Math.random() * 5200);
    };
    nextT = setTimeout(fire, 1000 + Math.random() * 2000);
    return () => {
      clearTimeout(nextT);
      clearTimeout(clearT);
    };
  }, []);

  return (
    <div className="rain-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="rain-canvas" />
      {bolt && (
        <div key={bolt.key}>
          {/* very subtle whole-sky brighten (not a flashlight) */}
          <div className="sky-flash" />
          {/* glow at the cloud the bolt comes from */}
          <div className="bolt-origin" style={{ left: `${bolt.ox}px`, top: `${bolt.oy}px` }} />
          {/* the bolt itself */}
          <svg className="lightning-svg" xmlns="http://www.w3.org/2000/svg">
            <polyline className="lightning-stroke" points={bolt.main} />
            <polyline className="lightning-stroke lightning-branch" points={bolt.branch} />
          </svg>
        </div>
      )}
    </div>
  );
}
