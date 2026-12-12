'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

interface LedCell {
  x: number;
  y: number;
  level: number;
  glow: number;
  peak: number;
  holdRemaining: number;
  riseSpeed: number;
  fadeSpeed: number;
  phase: 'idle' | 'rising' | 'holding' | 'fading';
}

function randomLevel(): number {
  const roll = Math.random();
  if (roll < 0.38) return 0;
  if (roll < 0.66) return 1;
  if (roll < 0.84) return 2;
  if (roll < 0.95) return 3;
  return 4;
}

function igniteCell(cell: LedCell, initialProgress = 0): void {
  cell.peak = 0.34 + cell.level * 0.06 + Math.random() * 0.24;
  cell.riseSpeed = 1.8 + Math.random() * 1.6;
  cell.fadeSpeed = 0.55 + Math.random() * 0.65;
  cell.holdRemaining = 0.08 + Math.random() * 0.22;

  if (initialProgress > 0) {
    if (initialProgress < 0.28) {
      cell.phase = 'rising';
      cell.glow = cell.peak * (initialProgress / 0.28);
    } else if (initialProgress < 0.48) {
      cell.phase = 'holding';
      cell.glow = cell.peak;
    } else {
      cell.phase = 'fading';
      cell.glow = cell.peak * (1 - (initialProgress - 0.48) / 0.52);
    }
  } else {
    cell.phase = 'rising';
    cell.glow = Math.max(cell.glow, 0.02);
  }
}

function stepCells(cells: LedCell[], dt: number, densityFactor: number): void {
  for (let i = 0; i < cells.length; i += 1) {
    const cell = cells[i];

    if (cell.phase === 'rising') {
      cell.glow += cell.riseSpeed * dt;
      if (cell.glow >= cell.peak) {
        cell.glow = cell.peak;
        cell.phase = 'holding';
      }
    } else if (cell.phase === 'holding') {
      cell.holdRemaining -= dt;
      if (cell.holdRemaining <= 0) {
        cell.phase = 'fading';
      }
    } else if (cell.phase === 'fading') {
      cell.glow *= Math.exp(-cell.fadeSpeed * dt * 1.9);
      if (cell.glow < 0.01) {
        cell.glow = 0;
        cell.phase = 'idle';
      }
    } else {
      const rate = (0.028 + cell.level * 0.036) * densityFactor;
      if (Math.random() < rate * dt) {
        igniteCell(cell);
      }
    }
  }
}

function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    return Boolean(
      probe.getContext('webgl2', { alpha: true }) ||
        probe.getContext('webgl', { alpha: true }) ||
        probe.getContext('experimental-webgl', { alpha: true })
    );
  } catch {
    return false;
  }
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function HeroLedGrid3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const hero = container.closest<HTMLElement>('.hero');
    if (!hero) return;

    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvas);

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const performanceLite = document.documentElement.classList.contains('perf-lite');
    const isEdge =
      typeof navigator !== 'undefined' && /Edg\//.test(navigator.userAgent || '');

    const isLightTheme = () =>
      Boolean(document.body && document.body.classList.contains('theme-light'));

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const webglSupported = detectWebGLSupport();

    if (webglSupported) {
      let renderer: THREE.WebGLRenderer | null = null;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: !performanceLite,
          powerPreference: 'high-performance',
        });
      } catch {
        renderer = null;
      }

      if (renderer) {
        const scene = new THREE.Scene();
        const fov = 38;
        const cameraZ = 19;
        const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
        camera.position.set(0.35, -0.45, cameraZ);
        camera.lookAt(0, 0, 0);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
        keyLight.position.set(-6, 8, 14);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xb8b8b8, 0.55);
        rimLight.position.set(8, -6, 9);
        scene.add(rimLight);

        const step = performanceLite ? 0.64 : 0.52;
        const cubeSize = performanceLite ? 0.5 : 0.41;
        const cubeDepth = 0.28;

        const geometry = new RoundedBoxGeometry(
          cubeSize,
          cubeSize,
          cubeDepth,
          performanceLite ? 1 : 2,
          0.05
        );
        const material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.48,
          metalness: 0.12,
        });

        let mesh: THREE.InstancedMesh | null = null;
        let cells: LedCell[] = [];

        const dummy = new THREE.Object3D();
        const color = new THREE.Color();

        const buildGrid = () => {
          const rect = hero.getBoundingClientRect();
          const width = Math.max(1, Math.floor(rect.width));
          const height = Math.max(1, Math.floor(rect.height));

          const dpr = performanceLite ? 1 : Math.min(window.devicePixelRatio || 1, 2);
          renderer!.setPixelRatio(dpr);
          renderer!.setSize(width, height, false);

          camera.aspect = width / height;
          camera.updateProjectionMatrix();

          const vFovRad = (fov * Math.PI) / 180;
          const visibleH = 2 * Math.tan(vFovRad / 2) * cameraZ;
          const visibleW = visibleH * camera.aspect;

          const spanW = visibleW * 1.18;
          const spanH = visibleH * 1.18;

          const cols = Math.max(10, Math.ceil(spanW / step));
          const rows = Math.max(8, Math.ceil(spanH / step));
          const total = cols * rows;

          const startX = -((cols - 1) * step) * 0.5;
          const startY = -((rows - 1) * step) * 0.5;

          cells = [];
          for (let r = 0; r < rows; r += 1) {
            for (let c = 0; c < cols; c += 1) {
              const level = randomLevel();
              const cell: LedCell = {
                x: startX + c * step,
                y: startY + r * step,
                level,
                glow: 0,
                peak: 0.5,
                holdRemaining: 0.14,
                riseSpeed: 2.4,
                fadeSpeed: 0.8,
                phase: 'idle',
              };
              if (Math.random() < 0.04) {
                igniteCell(cell, Math.random());
              }
              cells.push(cell);
            }
          }

          if (mesh) {
            scene.remove(mesh);
            mesh.dispose();
          }
          mesh = new THREE.InstancedMesh(geometry, material, total);
          mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);

          for (let i = 0; i < cells.length; i += 1) {
            const cell = cells[i];
            dummy.position.set(cell.x, cell.y, 0);
            dummy.scale.set(1, 1, 1);
            dummy.rotation.set(0, 0, 0);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
          }
          mesh.instanceMatrix.needsUpdate = true;

          scene.add(mesh);
        };

        const updateAndRender = (elapsedSec: number, dt: number) => {
          if (!mesh) return;

          if (dt > 0) {
            stepCells(cells, dt, reduceMotion ? 0.3 : performanceLite ? 0.7 : 1.0);
          }

          const lightMode = isLightTheme();
          ambientLight.intensity = lightMode ? 1.05 : 0.85;
          keyLight.intensity = lightMode ? 1.1 : 1.15;

          pointer.x += (pointer.targetX - pointer.x) * 0.045;
          pointer.y += (pointer.targetY - pointer.y) * 0.045;

          const swayX = reduceMotion ? 0.25 : Math.sin(elapsedSec * 0.24) * 0.35;
          const swayY = reduceMotion ? -0.35 : -0.35 + Math.cos(elapsedSec * 0.2) * 0.22;

          camera.position.x = swayX + pointer.x * 0.72;
          camera.position.y = swayY + pointer.y * 0.48;
          camera.position.z = cameraZ;
          camera.lookAt(pointer.x * 0.15, pointer.y * 0.1, 0);

          for (let i = 0; i < cells.length; i += 1) {
            const cell = cells[i];
            const g = cell.glow;

            if (lightMode) {
              const restLum = 0.86 - cell.level * 0.045;
              const lum = Math.max(0.14, restLum - g * 0.56);
              color.setRGB(lum, lum, lum);
            } else {
              const restLum = 0.065 + cell.level * 0.038;
              const lum = Math.min(0.68, restLum + g * 0.52);
              color.setRGB(lum, lum, lum);
            }
            mesh.setColorAt(i, color);
          }

          if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

          renderer!.render(scene, camera);
        };

        buildGrid();
        updateAndRender(0, 0);

        let rafId: number | null = null;
        let isVisible = true;
        let lastTs = 0;
        let lastRenderTs = 0;
        let scrollThrottleUntil = 0;
        const startTs = performance.now();
        const minInterval = reduceMotion ? 50 : performanceLite ? 36 : isEdge ? 24 : 0;

        const stop = () => {
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
          lastTs = 0;
        };

        const animate = () => {
          if (rafId !== null) return;
          const tick = (ts: number) => {
            rafId = requestAnimationFrame(tick);
            const targetInterval =
              isEdge && ts < scrollThrottleUntil ? Math.max(minInterval, 42) : minInterval;
            if (targetInterval > 0 && ts - lastRenderTs < targetInterval) return;

            const dt = lastTs > 0 ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
            lastTs = ts;
            lastRenderTs = ts;
            updateAndRender((ts - startTs) / 1000, dt);
          };
          rafId = requestAnimationFrame(tick);
        };

        let visibilityObserver: IntersectionObserver | null = null;
        if ('IntersectionObserver' in window) {
          visibilityObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                isVisible = entry.isIntersecting;
                if (isVisible && !document.hidden) animate();
                else stop();
              });
            },
            { threshold: 0.05 }
          );
          visibilityObserver.observe(hero);
        }

        let resizeObserver: ResizeObserver | null = null;
        if ('ResizeObserver' in window) {
          resizeObserver = new ResizeObserver(() => {
            buildGrid();
            updateAndRender((performance.now() - startTs) / 1000, 0);
          });
          resizeObserver.observe(hero);
        }

        const onResize = () => {
          buildGrid();
          updateAndRender((performance.now() - startTs) / 1000, 0);
        };
        const onVisibility = () => {
          if (document.hidden) stop();
          else if (isVisible) animate();
        };
        const onScroll = () => {
          if (!isEdge) return;
          scrollThrottleUntil = performance.now() + 170;
        };
        const onThemeChange = () => {
          updateAndRender((performance.now() - startTs) / 1000, 0);
        };

        const bodyClassObserver = new MutationObserver(() => {
          updateAndRender((performance.now() - startTs) / 1000, 0);
        });
        bodyClassObserver.observe(document.body, {
          attributes: true,
          attributeFilter: ['class'],
        });

        window.addEventListener('resize', onResize, { passive: true });
        document.addEventListener('visibilitychange', onVisibility);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('themechange', onThemeChange);

        animate();

        return () => {
          stop();
          visibilityObserver?.disconnect();
          resizeObserver?.disconnect();
          bodyClassObserver.disconnect();
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVisibility);
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('themechange', onThemeChange);
          hero.removeEventListener('pointermove', onPointerMove);
          hero.removeEventListener('pointerleave', onPointerLeave);
          if (mesh) {
            scene.remove(mesh);
            mesh.dispose();
          }
          geometry.dispose();
          material.dispose();
          renderer?.dispose();
          canvas.remove();
        };
      }
    }

    // Software 3D-perspective 2D Canvas Fallback (subtle, flush plane, no Z-popping)
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        hero.removeEventListener('pointermove', onPointerMove);
        hero.removeEventListener('pointerleave', onPointerLeave);
        canvas.remove();
      };
    }

    let cells: LedCell[] = [];
    let width = 1;
    let height = 1;
    const cellSize = performanceLite ? 18 : 14;
    const gap = performanceLite ? 5 : 3;

    const buildFallback = () => {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = performanceLite ? 1 : Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.max(8, Math.floor((width - gap) / (cellSize + gap)));
      const rows = Math.max(6, Math.floor((height - gap) / (cellSize + gap)));
      const gridW = cols * (cellSize + gap);
      const gridH = rows * (cellSize + gap);
      const offsetX = Math.max(0, (width - gridW) * 0.5);
      const offsetY = Math.max(0, (height - gridH) * 0.5);

      cells = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const level = randomLevel();
          const cell: LedCell = {
            x: offsetX + c * (cellSize + gap),
            y: offsetY + r * (cellSize + gap),
            level,
            glow: 0,
            peak: 0.5,
            holdRemaining: 0.14,
            riseSpeed: 2.4,
            fadeSpeed: 0.8,
            phase: 'idle',
          };
          if (Math.random() < 0.04) {
            igniteCell(cell, Math.random());
          }
          cells.push(cell);
        }
      }
    };

    const renderFallback = (dt: number) => {
      if (dt > 0) {
        stepCells(cells, dt, reduceMotion ? 0.3 : performanceLite ? 0.7 : 1.0);
      }
      ctx.clearRect(0, 0, width, height);
      const lightMode = isLightTheme();

      for (let i = 0; i < cells.length; i += 1) {
        const cell = cells[i];
        const base = 0.05 + cell.level * 0.07;
        const alpha = Math.min(0.68, base + cell.glow * 0.65);

        ctx.fillStyle = lightMode
          ? `rgba(17, 17, 17, ${alpha})`
          : `rgba(245, 245, 245, ${alpha})`;
        drawRoundedRectPath(ctx, cell.x, cell.y, cellSize, cellSize, 3);
        ctx.fill();
      }
    };

    buildFallback();
    renderFallback(0);

    let rafId: number | null = null;
    let lastTs = 0;
    let isVisible = true;

    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTs = 0;
    };

    const animate = () => {
      if (rafId !== null) return;
      const tick = (ts: number) => {
        rafId = requestAnimationFrame(tick);
        const dt = lastTs > 0 ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
        lastTs = ts;
        renderFallback(dt);
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                isVisible = entry.isIntersecting;
                if (isVisible && !document.hidden) animate();
                else stop();
              });
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(hero);

    const onResize = () => {
      buildFallback();
      renderFallback(0);
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (isVisible) animate();
    };
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    animate();

    return () => {
      stop();
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      canvas.remove();
    };
  }, []);

  return <div ref={containerRef} className="hero__contrib-grid" aria-hidden="true" />;
}
