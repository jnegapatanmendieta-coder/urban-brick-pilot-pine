import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { AvatarConfig } from "@/lib/roboxio-store";
import { PANTS, SHIRTS } from "@/data/catalog";

export function AvatarStage({ avatar, className }: { avatar: AvatarConfig; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0, 1.5, 4.4);
    camera.lookAt(0, 1.15, 0);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(3, 5, 4);
    scene.add(key);

    const group = new THREE.Group();
    const skin = new THREE.MeshStandardMaterial({ color: avatar.skin, roughness: 0.7 });
    const shirtColor = SHIRTS.find((s) => s.id === avatar.shirt)?.color ?? "#3b82f6";
    const pantsColor = PANTS.find((p) => p.id === avatar.pants)?.color ?? "#1e293b";
    const shirt = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.6 });
    const pants = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.65 });
    const shoe = new THREE.MeshStandardMaterial({ color: "#222222", roughness: 0.5 });
    const hairMat = new THREE.MeshStandardMaterial({ color: "#2c1810", roughness: 0.8 });

    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z = 0) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      group.add(mesh);
      return mesh;
    };

    const head = add(new THREE.BoxGeometry(0.7, 0.7, 0.7), skin, 0, 2.15);
    const eye = new THREE.MeshBasicMaterial({ color: "#222222" });
    const leftEye = add(new THREE.BoxGeometry(0.12, avatar.face === "wink" ? 0.04 : 0.12, 0.04), eye, -0.15, 2.22, 0.36);
    add(new THREE.BoxGeometry(0.12, 0.12, 0.04), eye, 0.15, 2.22, 0.36);
    const mouthW = avatar.face === "cool" || avatar.face === "serious" ? 0.18 : 0.22;
    const mouthH = avatar.face === "cool" || avatar.face === "serious" ? 0.04 : 0.06;
    add(new THREE.BoxGeometry(mouthW, mouthH, 0.04), eye, 0, 2.0, 0.36);
    void leftEye;
    void head;

    if (avatar.hair === "short") add(new THREE.BoxGeometry(0.76, 0.22, 0.76), hairMat, 0, 2.5);
    if (avatar.hair === "long") {
      add(new THREE.BoxGeometry(0.78, 0.24, 0.78), hairMat, 0, 2.5);
      add(new THREE.BoxGeometry(0.62, 0.55, 0.22), hairMat, 0, 2.1, -0.32);
    }
    if (avatar.hair === "spiky") {
      for (let i = 0; i < 5; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 4), hairMat);
        spike.position.set((i - 2) * 0.14, 2.58, 0.05);
        group.add(spike);
      }
    }
    if (avatar.hair === "afro") {
      const afro = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 12), hairMat);
      afro.position.y = 2.35;
      group.add(afro);
    }

    add(new THREE.BoxGeometry(0.9, 1.05, 0.48), shirt, 0, 1.35);
    add(new THREE.BoxGeometry(0.3, 0.9, 0.3), shirt, -0.62, 1.32);
    add(new THREE.BoxGeometry(0.3, 0.9, 0.3), shirt, 0.62, 1.32);
    add(new THREE.BoxGeometry(0.26, 0.26, 0.26), skin, -0.62, 0.78);
    add(new THREE.BoxGeometry(0.26, 0.26, 0.26), skin, 0.62, 0.78);
    add(new THREE.BoxGeometry(0.36, 0.95, 0.36), pants, -0.22, 0.5);
    add(new THREE.BoxGeometry(0.36, 0.95, 0.36), pants, 0.22, 0.5);
    add(new THREE.BoxGeometry(0.36, 0.16, 0.48), shoe, -0.22, 0.04, 0.04);
    add(new THREE.BoxGeometry(0.36, 0.16, 0.48), shoe, 0.22, 0.04, 0.04);

    if (avatar.accessory === "cap") {
      const cloth = new THREE.MeshStandardMaterial({ color: "#0ea5e9" });
      add(new THREE.CylinderGeometry(0.48, 0.48, 0.08, 16), cloth, 0, 2.5);
      add(new THREE.CylinderGeometry(0.32, 0.36, 0.28, 16), cloth, 0, 2.68);
    }
    if (avatar.accessory === "glasses") {
      const g = new THREE.MeshStandardMaterial({ color: "#111111", metalness: 0.6 });
      add(new THREE.BoxGeometry(0.26, 0.16, 0.06), g, -0.16, 2.2, 0.38);
      add(new THREE.BoxGeometry(0.26, 0.16, 0.06), g, 0.16, 2.2, 0.38);
    }
    if (avatar.accessory === "crown") {
      const gold = new THREE.MeshStandardMaterial({ color: "#f5c542", metalness: 0.6, roughness: 0.3 });
      add(new THREE.CylinderGeometry(0.28, 0.38, 0.22, 5), gold, 0, 2.66);
    }

    scene.add(group);

    let frame = 0;
    const resize = () => {
      const w = el.clientWidth || 320;
      const h = el.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    let alive = true;
    const loop = () => {
      if (!alive) return;
      frame = requestAnimationFrame(loop);
      group.rotation.y += 0.008;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [avatar]);

  return <div ref={host} className={className ?? "h-full w-full"} />;
}
