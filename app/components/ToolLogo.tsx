import Image from "next/image";
import { type ToolItem } from "../lib/profile";

const ADOBE_STYLES: Partial<Record<ToolItem["id"], { label: string; bg: string; fg: string }>> = {
  photoshop: { label: "Ps", bg: "#001E36", fg: "#31A8FF" },
  illustrator: { label: "Ai", bg: "#330000", fg: "#FF9A00" },
  indesign: { label: "Id", bg: "#49021F", fg: "#FF3366" },
  xd: { label: "Xd", bg: "#470137", fg: "#FF61F6" },
};

/** Renders the icon badge for a design/AI tool from profile.tools. */
export default function ToolLogo({ tool, size = "md" }: { tool: ToolItem; size?: "sm" | "md" }) {
  const boxCls =
    size === "sm"
      ? "h-4 w-4 shrink-0 rounded sm:h-5 sm:w-5"
      : "h-[18px] w-[18px] shrink-0 rounded sm:h-7 sm:w-7 sm:rounded-md";

  if (tool.image) {
    return (
      <Image
        src={tool.image}
        alt=""
        width={28}
        height={28}
        className={`${boxCls} object-contain`}
      />
    );
  }

  const adobe = ADOBE_STYLES[tool.id];
  if (adobe) {
    return (
      <svg viewBox="0 0 32 32" className={boxCls} aria-hidden="true">
        <rect width="32" height="32" rx="7" fill={adobe.bg} />
        <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" fill="none" stroke={adobe.fg} strokeOpacity="0.35" strokeWidth="1.5" />
        <text
          x="16"
          y="20.5"
          textAnchor="middle"
          fill={adobe.fg}
          fontSize="13"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="-0.5"
        >
          {adobe.label}
        </text>
      </svg>
    );
  }

  if (tool.id === "figma") {
    return (
      <svg viewBox="0 0 32 32" className={boxCls} aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#1E1E1E" />
        <g transform="translate(9 5.5) scale(0.58)">
          <path d="M12 12a6 6 0 1 1 0-12h6v12h-6Z" fill="#F24E1E" />
          <path d="M18 0h6a6 6 0 1 1 0 12h-6V0Z" fill="#FF7262" />
          <path d="M24 18a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" fill="#1ABCFE" />
          <path d="M6 18a6 6 0 0 1 6-6h6v12h-6a6 6 0 0 1-6-6Z" fill="#A259FF" />
          <path d="M6 30a6 6 0 0 1 6-6h6v6a6 6 0 1 1-12 0Z" fill="#0ACF83" />
        </g>
      </svg>
    );
  }

  return null;
}
