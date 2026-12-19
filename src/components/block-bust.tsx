import { SHIRTS } from "@/data/catalog";
import type { AvatarConfig } from "@/lib/roboxio-store";

const skins = ["#f3d2b3", "#e0ac69", "#c68642", "#8d5524", "#ffe4c8"];
const shirts = ["#3b82f6", "#ef4444", "#22c55e", "#1f2937", "#0ea5e9"];

function hash(name: string) {
  let n = 0;
  for (let i = 0; i < name.length; i++) n = (n + name.charCodeAt(i) * (i + 1)) % 97;
  return n;
}

export function BlockBust({
  name,
  avatar,
  size = 56,
}: {
  name?: string;
  avatar?: AvatarConfig;
  size?: number;
}) {
  const skin = avatar?.skin ?? skins[hash(name ?? "a") % skins.length];
  const shirt =
    (avatar && SHIRTS.find((s) => s.id === avatar.shirt)?.color) || shirts[hash(name ?? "b") % shirts.length];
  return (
    <div
      className="relative overflow-hidden rounded-xl bg-primary-soft"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <span
        className="absolute left-1/2 top-[16%] h-[40%] w-[46%] -translate-x-1/2 rounded-sm"
        style={{ background: skin }}
      />
      <span
        className="absolute left-[22%] top-[28%] h-[8%] w-[10%] rounded-sm bg-fg"
        style={{ background: "#1c1f26" }}
      />
      <span className="absolute right-[22%] top-[28%] h-[8%] w-[10%] rounded-sm" style={{ background: "#1c1f26" }} />
      <span
        className="absolute left-1/2 top-[54%] h-[42%] w-[58%] -translate-x-1/2 rounded-sm"
        style={{ background: shirt }}
      />
    </div>
  );
}
