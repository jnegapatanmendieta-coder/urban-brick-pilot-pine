import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useRoboxio } from "@/lib/roboxio-store";

type Plat = { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number };

const layout = [
  { x: 0, y: 0, z: 0, w: 6, d: 6, c: 0x86efac },
  { x: 0, y: 1.4, z: -8, w: 3, d: 3, c: 0x67e8f9 },
  { x: 3.5, y: 2.8, z: -14, w: 2.6, d: 2.6, c: 0xf9a8d4 },
  { x: -3, y: 4.2, z: -20, w: 3, d: 2.2, c: 0x86efac },
  { x: 2, y: 5.6, z: -26, w: 2.6, d: 2.6, c: 0x67e8f9 },
  { x: -3.5, y: 7, z: -32, w: 3, d: 2.2, c: 0xf9a8d4 },
  { x: 0, y: 8.4, z: -38, w: 4, d: 3, c: 0x86efac },
  { x: 4, y: 9.8, z: -44, w: 2.6, d: 2.6, c: 0x67e8f9 },
  { x: 0, y: 11.2, z: -52, w: 5, d: 4, c: 0xfbbf24 },
];

export function ObbyGame({ onExit }: { onExit: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const addGems = useRoboxio((s) => s.addGems);
  const hud = useRef({ score: 0, gems: 0, status: "Reach the gold platform" });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0x87ceeb, 24, 70);
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const sun = new THREE.DirectionalLight(0xfff4e0, 0.9);
    sun.position.set(12, 24, 8);
    scene.add(sun);

    const platforms: Plat[] = [];
    for (const p of layout) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(p.w, 0.5, p.d),
        new THREE.MeshStandardMaterial({ color: p.c, roughness: 0.7 }),
      );
      mesh.position.set(p.x, p.y, p.z);
      scene.add(mesh);
      platforms.push({
        minX: p.x - p.w / 2,
        maxX: p.x + p.w / 2,
        minY: p.y - 0.25,
        maxY: p.y + 0.25,
        minZ: p.z - p.d / 2,
        maxZ: p.z + p.d / 2,
      });
    }
    const flag = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 2.4, 0.15),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b }),
    );
    flag.position.set(0, 12.6, -52);
    scene.add(flag);

    const gems: { mesh: THREE.Mesh; taken: boolean }[] = [];
    layout.slice(1, -1).forEach((p) => {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32),
        new THREE.MeshStandardMaterial({ color: 0x0099e8, emissive: 0x0369a1, roughness: 0.3 }),
      );
      mesh.position.set(p.x, p.y + 1.1, p.z);
      scene.add(mesh);
      gems.push({ mesh, taken: false });
    });

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 1.1, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6 }),
    );
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.55, 0.55),
      new THREE.MeshStandardMaterial({ color: 0xf3d2b3 }),
    );
    head.position.y = 0.85;
    const player = new THREE.Group();
    player.add(body, head);
    player.position.set(0, 2.2, 0);
    scene.add(player);

    const keys = new Set<string>();
    const lastDown = new Map<string, number>();
    const releaseKeys = () => {
      keys.clear();
      lastDown.clear();
    };
    const onDown = (e: KeyboardEvent) => {
      keys.add(e.code);
      lastDown.set(e.code, performance.now());
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
    };
    const onUp = (e: KeyboardEvent) => {
      keys.delete(e.code);
      lastDown.delete(e.code);
      steerRefDrop?.(e.code);
    };
    let steerRefDrop: ((code: string) => void) | null = null;
    window.addEventListener("keydown", onDown, true);
    window.addEventListener("keyup", onUp, true);
    window.addEventListener("blur", releaseKeys);
    const onHide = () => {
      if (document.hidden) releaseKeys();
    };
    document.addEventListener("visibilitychange", onHide);

    const pos = player.position;
    const vel = { x: 0, y: 0, z: 0 };
    let yaw = 0;
    let pitch = 0.28;
    let camDist = 8;
    let onGround = false;
    let won = false;
    let alive = true;
    let coyote = 0;
    const half = 0.42;
    const height = 1.7;

    const steerRef = { extra: new Set<string>() };
    steerRefDrop = (code) => steerRef.extra.delete(code);
    const touch = { x: 0, y: 0, on: false, jump: false };

    window.__controlsTest = {
      getYaw: () => yaw,
      getSpeed: () => Math.hypot(vel.x, vel.z),
      getX: () => pos.x,
      getZ: () => pos.z,
      setKeys: (codes) => {
        steerRef.extra = new Set(codes);
      },
    };

    const held = (code: string) => keys.has(code) || steerRef.extra.has(code);

    let dragging = false;
    let lastPX = 0;
    let lastPY = 0;
    const look = (dx: number, dy: number) => {
      yaw -= dx * 0.005;
      pitch = Math.max(0.05, Math.min(1.15, pitch + dy * 0.004));
    };
    const pointerDown = (e: PointerEvent) => {
      dragging = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const pointerMove = (e: PointerEvent) => {
      if (!dragging || e.buttons === 0) {
        dragging = false;
        return;
      }
      look(e.clientX - lastPX, e.clientY - lastPY);
      lastPX = e.clientX;
      lastPY = e.clientY;
    };
    const pointerUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camDist = Math.max(4, Math.min(16, camDist + Math.sign(e.deltaY) * 0.6));
    };
    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointermove", pointerMove);
    canvas.addEventListener("pointerup", pointerUp);
    canvas.addEventListener("pointercancel", pointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    let last = performance.now();
    let raf = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || window.innerWidth;
      const h = parent?.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    window.addEventListener("resize", resize);

    const step = (dt: number) => {
      if (won) return;
      const nowMs = performance.now();
      for (const code of [...keys]) {
        if (nowMs - (lastDown.get(code) ?? 0) > 900) {
          keys.delete(code);
          lastDown.delete(code);
        }
      }
      if (held("KeyQ")) yaw += 1.6 * dt;
      if (held("KeyE")) yaw -= 1.6 * dt;
      const fx = -Math.sin(yaw);
      const fz = -Math.cos(yaw);
      const rx = Math.cos(yaw);
      const rz = -Math.sin(yaw);
      let ix = 0;
      let iz = 0;
      if (held("KeyW") || held("ArrowUp")) {
        ix += fx;
        iz += fz;
      }
      if (held("KeyS") || held("ArrowDown")) {
        ix -= fx;
        iz -= fz;
      }
      if (held("KeyD") || held("ArrowRight")) {
        ix += rx;
        iz += rz;
      }
      if (held("KeyA") || held("ArrowLeft")) {
        ix -= rx;
        iz -= rz;
      }
      if (touch.on) {
        ix += rx * touch.x + fx * -touch.y;
        iz += rz * touch.x + fz * -touch.y;
      }
      const len = Math.hypot(ix, iz) || 1;
      const moving = ix !== 0 || iz !== 0;
      const speed = held("ShiftLeft") || held("ShiftRight") ? 11 : 8;
      vel.x = moving ? (ix / len) * speed : 0;
      vel.z = moving ? (iz / len) * speed : 0;
      if (onGround) coyote = 0.14;
      else coyote = Math.max(0, coyote - dt);
      if ((held("Space") || held("KeyJ") || touch.jump) && coyote > 0) {
        vel.y = 12.5;
        onGround = false;
        coyote = 0;
      }
      vel.y += -24 * dt;
      pos.x += vel.x * dt;
      pos.z += vel.z * dt;
      pos.y += vel.y * dt;

      onGround = false;
      const feet = pos.y - height / 2;
      for (const plat of platforms) {
        const pad = 0.35;
        if (
          pos.x + half > plat.minX - pad &&
          pos.x - half < plat.maxX + pad &&
          pos.z + half > plat.minZ - pad &&
          pos.z - half < plat.maxZ + pad
        ) {
          if (vel.y <= 0 && feet <= plat.maxY + 0.35 && feet >= plat.maxY - 0.85) {
            pos.y = plat.maxY + height / 2;
            vel.y = 0;
            onGround = true;
          }
        }
      }

      if (moving) player.rotation.y = Math.atan2(ix, iz);

      for (const g of gems) {
        if (g.taken) continue;
        g.mesh.rotation.y += dt * 2;
        if (g.mesh.position.distanceTo(pos) < 1.3) {
          g.taken = true;
          g.mesh.visible = false;
          hud.current.gems += 1;
          hud.current.score += 10;
          addGems(5);
        }
      }

      const ox = Math.sin(yaw) * Math.cos(pitch) * camDist;
      const oy = Math.sin(pitch) * camDist;
      const oz = Math.cos(yaw) * Math.cos(pitch) * camDist;
      const desired = new THREE.Vector3(pos.x + ox, pos.y + 1.4 + oy, pos.z + oz);
      camera.position.copy(desired);
      camera.lookAt(pos.x, pos.y + 0.7, pos.z);

      if (pos.y < -8) {
        pos.set(0, 2.4, 0);
        vel.x = vel.y = vel.z = 0;
        hud.current.status = "You fell. Try again.";
      }
      if (pos.z < -49 && pos.y > 10.5) {
        won = true;
        addGems(25);
        hud.current.status = "Finished. Bonus 25 Gems.";
      }
      const scoreEl = document.getElementById("obby-score");
      const gemEl = document.getElementById("obby-gems");
      const statusEl = document.getElementById("obby-status");
      if (scoreEl) scoreEl.textContent = String(hud.current.score);
      if (gemEl) gemEl.textContent = String(hud.current.gems * 5);
      if (statusEl) statusEl.textContent = hud.current.status;
    };

    const loop = (now: number) => {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      step(dt);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    const pad = document.getElementById("obby-stick");
    const knob = document.getElementById("obby-knob");
    let stickId: number | null = null;
    const resetStick = () => {
      stickId = null;
      touch.on = false;
      touch.x = 0;
      touch.y = 0;
      if (knob) knob.style.transform = "translate(-50%, -50%)";
    };
    const onStick = (e: PointerEvent) => {
      if (!pad) return;
      const rect = pad.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const max = rect.width / 2;
      let dx = e.clientX - cx;
      let dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const clamped = Math.min(dist, max);
      dx = (dx / dist) * clamped;
      dy = (dy / dist) * clamped;
      touch.x = dx / max;
      touch.y = dy / max;
      touch.on = Math.hypot(touch.x, touch.y) > 0.12;
      if (!touch.on) {
        touch.x = 0;
        touch.y = 0;
      }
      if (knob) knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    };
    const stickDown = (e: PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      stickId = e.pointerId;
      pad?.setPointerCapture(e.pointerId);
      onStick(e);
    };
    const endPointer = (e: PointerEvent) => {
      if (e.pointerId === stickId) resetStick();
      else dragging = false;
    };
    window.addEventListener("pointerup", endPointer);
    window.addEventListener("pointercancel", endPointer);
    const endAllTouches = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        resetStick();
        touch.jump = false;
        dragging = false;
      }
    };
    window.addEventListener("touchend", endAllTouches);
    window.addEventListener("touchcancel", endAllTouches);
    pad?.addEventListener("pointerdown", stickDown);
    pad?.addEventListener("pointermove", (e) => {
      if (stickId === e.pointerId) onStick(e);
    });
    pad?.addEventListener("pointerup", resetStick);
    pad?.addEventListener("pointercancel", resetStick);
    pad?.addEventListener("lostpointercapture", resetStick);

    const jumpBtn = document.getElementById("obby-jump");
    const jumpDown = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      touch.jump = true;
    };
    const jumpUp = (e: Event) => {
      e.preventDefault();
      touch.jump = false;
    };
    jumpBtn?.addEventListener("pointerdown", jumpDown);
    jumpBtn?.addEventListener("pointerup", jumpUp);
    jumpBtn?.addEventListener("pointercancel", jumpUp);
    jumpBtn?.addEventListener("pointerleave", jumpUp);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", pointerDown);
      canvas.removeEventListener("pointermove", pointerMove);
      canvas.removeEventListener("pointerup", pointerUp);
      canvas.removeEventListener("pointercancel", pointerUp);
      canvas.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onDown, true);
      window.removeEventListener("keyup", onUp, true);
      window.removeEventListener("blur", releaseKeys);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pointerup", endPointer);
      window.removeEventListener("pointercancel", endPointer);
      window.removeEventListener("touchend", endAllTouches);
      window.removeEventListener("touchcancel", endAllTouches);
      window.removeEventListener("resize", resize);
      delete window.__controlsTest;
      renderer.dispose();
    };
  }, [addGems]);

  return (
    <div className="fixed inset-0 z-40 bg-sky-300">
      <canvas ref={canvasRef} className="h-full w-full touch-none" />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 bg-gradient-to-b from-fg/50 to-transparent p-4 text-surface">
        <button type="button" onClick={onExit} className="pointer-events-auto rounded-full bg-surface px-4 py-2 text-sm font-bold text-fg">
          Exit
        </button>
        <div className="text-right text-sm font-bold">
          <p>
            Score <span id="obby-score">0</span>
          </p>
          <p>
            +<span id="obby-gems">0</span> Gems
          </p>
          <p id="obby-status" className="font-semibold">
            Reach the gold platform
          </p>
        </div>
      </div>
      <p className="pointer-events-none absolute bottom-40 left-1/2 w-[90%] -translate-x-1/2 text-center text-sm font-bold text-fg">
        Left stick moves. Drag the screen to look. Jump is on the right. Lift your finger to stop.
      </p>
      <div className="absolute bottom-6 left-5">
        <div id="obby-stick" className="relative h-32 w-32 touch-none rounded-full border-2 border-white/80 bg-black/25">
          <div id="obby-knob" className="absolute top-1/2 left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90" />
        </div>
      </div>
      <button
        id="obby-jump"
        type="button"
        className="absolute right-5 bottom-10 h-20 w-20 touch-none rounded-full bg-white text-base font-extrabold text-fg shadow-lg"
      >
        Jump
      </button>
    </div>
  );
}

declare global {
  interface Window {
    __controlsTest?: {
      getYaw: () => number;
      getSpeed: () => number;
      getX?: () => number;
      getZ?: () => number;
      setKeys?: (codes: string[]) => void;
    };
  }
}
