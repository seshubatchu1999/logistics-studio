import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';

export const PhysicsShapes: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let engine: Matter.Engine | null = null;
    let animationFrameId: number;
    let cleanupListeners: (() => void) | undefined;

    const initPhysics = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      const width = container.clientWidth || 1200;
      const height = container.clientHeight || 340;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      engine = Matter.Engine.create({
        gravity: { x: 0, y: 1.05, scale: 0.001 },
      });

      const world = engine.world;
      const wallThickness = 60;

      const ground = Matter.Bodies.rectangle(
        width / 2,
        height + wallThickness / 2 - 2,
        width + 200,
        wallThickness,
        { isStatic: true, restitution: 0.35 }
      );
      const leftWall = Matter.Bodies.rectangle(
        -wallThickness / 2,
        height / 2,
        wallThickness,
        height * 3,
        { isStatic: true }
      );
      const rightWall = Matter.Bodies.rectangle(
        width + wallThickness / 2,
        height / 2,
        wallThickness,
        height * 3,
        { isStatic: true }
      );

      Matter.World.add(world, [ground, leftWall, rightWall]);

      const scale = Math.min(1, width / 1100);
      const shapes: Array<{
        body: Matter.Body;
        type: 'quarter' | 'triangle' | 'circle' | 'pill-logo' | 'bar';
        w?: number;
        h?: number;
        r?: number;
      }> = [];

      // 1. Left large quarter-circle / wedge
      const b1 = Matter.Bodies.circle(width * 0.14, -80, 95 * scale, {
        restitution: 0.3,
        friction: 0.4,
      });
      shapes.push({ body: b1, type: 'circle', r: 95 * scale });

      // 2. Triangle
      const b2 = Matter.Bodies.polygon(width * 0.32, -160, 3, 95 * scale, {
        restitution: 0.35,
        friction: 0.4,
        angle: -Math.PI / 6,
      });
      shapes.push({ body: b2, type: 'triangle', r: 95 * scale });

      // 3. Center Pill with Ronas IT Swirl Logo
      const pillW = 280 * scale;
      const pillH = 145 * scale;
      const b3 = Matter.Bodies.rectangle(width * 0.54, -220, pillW, pillH, {
        chamfer: { radius: pillH / 2 },
        restitution: 0.25,
        friction: 0.5,
      });
      shapes.push({ body: b3, type: 'pill-logo', w: pillW, h: pillH });

      // 4. Right Circle
      const b4 = Matter.Bodies.circle(width * 0.82, -120, 98 * scale, {
        restitution: 0.35,
        friction: 0.4,
      });
      shapes.push({ body: b4, type: 'circle', r: 98 * scale });

      // 5. Long tilted bar on top
      const barW = 460 * scale;
      const barH = 82 * scale;
      const b5 = Matter.Bodies.rectangle(width * 0.66, -340, barW, barH, {
        restitution: 0.25,
        friction: 0.4,
        angle: -0.18,
      });
      shapes.push({ body: b5, type: 'bar', w: barW, h: barH });

      // 6. Small left triangle
      const b6 = Matter.Bodies.polygon(width * 0.05, -240, 3, 72 * scale, {
        restitution: 0.3,
        friction: 0.4,
      });
      shapes.push({ body: b6, type: 'triangle', r: 72 * scale });

      Matter.World.add(
        world,
        shapes.map((s) => s.body)
      );

      // Mouse interaction
      const mouse = Matter.Mouse.create(canvas);
      mouse.pixelRatio = dpr;
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.18,
          damping: 0.1,
          render: { visible: false },
        },
      });
      // Allow page scrolling over canvas when not dragging a body
      mouse.element.removeEventListener(
        'wheel',
        (mouse as unknown as { mousewheel: EventListener }).mousewheel
      );
      Matter.World.add(world, mouseConstraint);

      const releaseDrag = () => {
        mouse.button = -1;
        mouseConstraint.constraint.bodyB = null;
        mouseConstraint.constraint.pointB = { x: 0, y: 0 };
      };
      canvas.addEventListener('mouseleave', releaseDrag);
      window.addEventListener('mouseup', releaseDrag);
      window.addEventListener('touchend', releaseDrag);

      // Add a top ceiling once all shapes have fallen into the section so they stay contained
      let topWallAdded = false;
      const topWall = Matter.Bodies.rectangle(
        width / 2,
        -wallThickness / 2,
        width + 200,
        wallThickness,
        { isStatic: true, restitution: 0.3 }
      );

      const ctx = canvas.getContext('2d');
      let lastTime = performance.now();
      const renderLoop = (now: number) => {
        if (!ctx || !engine) return;
        const dt = Math.min(20, Math.max(8, now - lastTime));
        lastTime = now;

        // Clamp mouse position within canvas bounds while dragging to prevent wall-spring jitter
        mouse.position.x = Math.max(12, Math.min(width - 12, mouse.position.x));
        mouse.position.y = Math.max(12, Math.min(height - 12, mouse.position.y));

        if (!topWallAdded && shapes.every((s) => s.body.position.y > 40)) {
          topWallAdded = true;
          Matter.World.add(world, topWall);
        }

        Matter.Engine.update(engine, dt);

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);

        for (const item of shapes) {
          const { body, type } = item;
          ctx.save();
          ctx.translate(body.position.x, body.position.y);
          ctx.rotate(body.angle);
          ctx.fillStyle = '#ffffff';

          if (type === 'circle' && item.r) {
            ctx.beginPath();
            ctx.arc(0, 0, item.r, 0, Math.PI * 2);
            ctx.fill();
          } else if (type === 'triangle') {
            ctx.beginPath();
            const verts = body.vertices;
            for (let i = 0; i < verts.length; i++) {
              const vx = verts[i].x - body.position.x;
              const vy = verts[i].y - body.position.y;
              // Un-rotate local vertex because we already rotated ctx
              const cos = Math.cos(-body.angle);
              const sin = Math.sin(-body.angle);
              const rx = vx * cos - vy * sin;
              const ry = vx * sin + vy * cos;
              if (i === 0) ctx.moveTo(rx, ry);
              else ctx.lineTo(rx, ry);
            }
            ctx.closePath();
            ctx.fill();
          } else if (type === 'bar' && item.w && item.h) {
            ctx.fillRect(-item.w / 2, -item.h / 2, item.w, item.h);
          } else if (type === 'pill-logo' && item.w && item.h) {
            const r = item.h / 2;
            ctx.beginPath();
            ctx.roundRect(-item.w / 2, -item.h / 2, item.w, item.h, r);
            ctx.fill();
          }

          ctx.restore();
        }

        ctx.restore();
        animationFrameId = requestAnimationFrame(renderLoop);
      };

      animationFrameId = requestAnimationFrame(renderLoop);

      return () => {
        canvas.removeEventListener('mouseleave', releaseDrag);
        window.removeEventListener('mouseup', releaseDrag);
        window.removeEventListener('touchend', releaseDrag);
      };
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          cleanupListeners = initPhysics();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      cleanupListeners?.();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (engine) Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[260px] sm:h-[320px] md:h-[360px] overflow-hidden cursor-grab active:cursor-grabbing select-none"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
