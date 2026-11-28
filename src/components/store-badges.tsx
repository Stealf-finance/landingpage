import { GOOGLE_PLAY_URL, TESTFLIGHT_URL } from "@/lib/config";
import Image from "next/image";
import Link from "next/link";

export function StoreBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Link
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noreferrer"
        className="block transition-all ease-out hover:opacity-85 active:scale-95"
      >
        <Image
          src="/store-badges/google-play-badge.svg"
          alt="Get it on Google Play"
          width={180}
          height={53}
          className="h-11 md:h-12 w-auto"
        />
      </Link>
      <Link
        href={TESTFLIGHT_URL}
        target="_blank"
        rel="noreferrer"
        className="block transition-all ease-out hover:opacity-85 active:scale-95"
      >
        <Image
          src="/store-badges/testflight-badge.png"
          alt="Get the iOS beta on TestFlight"
          width={360}
          height={120}
          className="h-11 md:h-12 w-auto"
        />
      </Link>
    </div>
  );
}
