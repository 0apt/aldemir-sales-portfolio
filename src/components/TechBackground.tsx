import { useEffect, useRef } from 'react';

export default function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Tech tokens representing Dev, Systems & Cloud
    const techTokens = [
      '</>', 'docker', 'sql', '01', 'cloud', 'jwt', 'OWASP',
      'API', 'node', 'python', 'ts', 'git', 'express', 'RSA',
      'AES-256', 'fastapi', 'zod', 'http', 'react', '0x1A', '{ }',
      'json', 'aws', 'n8n', 'REST'
    ];

    const fontSize = 12;
    const columns = Math.floor(canvas.width / 45);
    
    // Create matrix streams
    const drops = Array.from({ length: columns }, () => ({
      x: 0,
      y: Math.random() * -1000,
      speed: 0.5 + Math.random() * 1.2,
      tokenIndex: Math.floor(Math.random() * techTokens.length),
      opacity: 0.08 + Math.random() * 0.12,
    }));

    // Assign x coordinates evenly
    for (let i = 0; i < drops.length; i++) {
      drops[i].x = (canvas.width / columns) * i + Math.random() * 10;
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      drops.forEach((drop) => {
        const token = techTokens[drop.tokenIndex];
        
        ctx.fillStyle = `rgba(255, 255, 255, ${drop.opacity})`;
        ctx.fillText(token, drop.x, drop.y);

        drop.y += drop.speed;

        if (drop.y > canvas.height + 50) {
          drop.y = Math.random() * -200;
          drop.tokenIndex = Math.floor(Math.random() * techTokens.length);
          drop.opacity = 0.06 + Math.random() * 0.12;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#0a0a0a]">
      {/* Canvas Matrix/Code Rain Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Modern Engineering Grid with Subtle Intersections */}
      <div 
        className="absolute inset-0 opacity-[0.05]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px'
        }}
      />

      {/* Cyber Corner Crosshairs Overlay */}
      <div className="absolute top-4 left-4 text-white/10 font-mono text-[10px]">
        + [SYS_ENV: PROD_X86_64]
      </div>
      <div className="absolute top-4 right-4 text-white/10 font-mono text-[10px]">
        [PORT: 443 / HTTPS] +
      </div>
      <div className="absolute bottom-4 left-4 text-white/10 font-mono text-[10px]">
        + [SECURITY: ENCRYPTED]
      </div>
      <div className="absolute bottom-4 right-4 text-white/10 font-mono text-[10px]">
        [DEV_STACK: PYTHON / TS / C] +
      </div>

      {/* Soft Ambient Radial Glow (Center Spotlight to preserve content readability) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,10,0.85)_75%)]" />

      {/* Subtle Top-Left Ambient Emerald Light */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
