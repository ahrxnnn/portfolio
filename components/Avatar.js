import Image from "next/image";

// Shows the profile photo in a gradient ring if one is set,
// otherwise an outlined person icon drawn with a gradient stroke.
export default function Avatar({ photo, name }) {
  if (photo) {
    return (
      <div className="h-60 w-60 rounded-full bg-gradient-to-br from-sky-400 via-purple-500 to-pink-500 p-1">
        <div className="relative h-full w-full overflow-hidden rounded-full">
          <Image src={photo} alt={`Photo of ${name}`} fill sizes="240px" className="object-cover object-[50%_25%]" priority />
        </div>
      </div>
    );
  }

  return (
    <svg viewBox="0 0 200 220" className="h-56 w-52" role="img" aria-label={`Avatar of ${name}`}>
      <defs>
        <linearGradient id="avatar-stroke" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#avatar-stroke)" strokeWidth="4" strokeLinecap="round">
        <ellipse cx="100" cy="62" rx="42" ry="54" />
        <path d="M62 122 C 30 136, 12 146, 12 170 L 12 196 C 12 206, 20 212, 30 212 L 170 212 C 180 212, 188 206, 188 196 L 188 170 C 188 146, 170 136, 138 122" />
      </g>
    </svg>
  );
}
