import { cn } from "../../lib/utils";

export function BeamsBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 -z-10 h-full w-full bg-white dark:bg-gray-950",
        className
      )}
    >
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:14px_24px]" />

      {/* Diagonal lines overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(14, 165, 233, 0.05) 10px,
            rgba(14, 165, 233, 0.05) 20px
          )`,
        }}
      />

      {/* Subtle gradient beams */}
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary-400 opacity-20 blur-[100px]" />
      <div className="absolute left-1/4 top-1/4 -z-10 h-[200px] w-[200px] rounded-full bg-secondary-400 opacity-15 blur-[80px]" />
      <div className="absolute right-1/4 top-1/3 -z-10 h-[250px] w-[250px] rounded-full bg-accent-400 opacity-10 blur-[90px]" />
    </div>
  );
}

export default BeamsBackground;
