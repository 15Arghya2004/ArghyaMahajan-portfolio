import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

export function ProfilePhoto() {
  const hasProfileImage = existsSync(join(process.cwd(), "public/images/profile.jpg"));

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0d1420] shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(94,234,212,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(94,234,212,0.035)_1px,transparent_1px)] bg-[size:32px_32px]"
        aria-hidden="true"
      />
      {hasProfileImage ? (
        <Image
          src="/images/profile.jpg"
          alt="Portrait of Arghya Mahajan"
          fill
          sizes="(max-width: 1024px) 390px, 390px"
          className="object-cover object-center"
          priority
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" aria-label="Profile photograph placeholder">
          <div className="text-center">
            <div className="mx-auto flex size-24 items-center justify-center rounded-full border border-accent/20 bg-accent/[0.06] font-mono text-2xl font-medium text-accent sm:size-28">
              AM
            </div>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
              Profile image
            </p>
          </div>
        </div>
      )}
      <div className="absolute inset-x-4 bottom-4 rounded-lg border border-white/[0.08] bg-[#080d16]/80 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
            Security Engineering
          </span>
        </div>
      </div>
    </div>
  );
}
