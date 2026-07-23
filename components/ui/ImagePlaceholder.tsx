type ImagePlaceholderProps = {
  label: string;
  shape?: "rect" | "circle";
  className?: string;
};

/**
 * Stand-in for a real photo/screenshot. Swap for next/image once real
 * assets exist — same className/sizing contract.
 */
export default function ImagePlaceholder({ label, shape = "rect", className = "" }: ImagePlaceholderProps) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-[repeating-linear-gradient(45deg,#efece5,#efece5_8px,#e8e4da_8px,#e8e4da_16px)] ${
        shape === "circle" ? "rounded-full" : ""
      } ${className}`}
    >
      <span className="px-4 text-center font-mono text-[9.5px] tracking-wide text-ink/35">{label}</span>
    </div>
  );
}
