import { useState } from "react";

// A member's profile photo, or their initials when there's no photo (or it fails to load).
export function Avatar({ photoUrl, name, size = 40 }: { photoUrl?: string | null; name: string; size?: number }) {
  const [broken, setBroken] = useState(false);
  const initials =
    name
      .split(/[\s@._-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?";
  const showPhoto = Boolean(photoUrl) && !broken;
  return (
    <span
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-soft font-display font-bold text-green-dark ring-2 ring-white"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
    >
      {showPhoto ? (
        <img src={photoUrl!} alt={`Photo of ${name}`} loading="lazy" onError={() => setBroken(true)} className="h-full w-full object-cover" />
      ) : (
        initials
      )}
    </span>
  );
}
