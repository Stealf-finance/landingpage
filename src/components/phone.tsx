import { cn } from "@/lib/utils";
import Image from "next/image";

/** An app screenshot (mock data) in a simple phone frame. */
export function Phone({
  src,
  alt,
  className,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[2.4rem] border border-white/10 bg-[#0b0b0c] p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[2rem]">
        <Image
          src={src}
          alt={alt}
          width={598}
          height={1300}
          priority={priority}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
