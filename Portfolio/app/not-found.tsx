import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 text-center bg-background">
      <div className="w-16 h-16 rounded-3xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan mb-6">
        <span className="font-mono text-xl font-bold">404</span>
      </div>
      <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
        PAGE NOT FOUND
      </h1>
      <p className="text-primary-muted text-sm sm:text-base max-w-md mb-8">
        The coordinate you navigated to does not exist in this digital space.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-accent-cyan transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Portfolio</span>
      </Link>
    </div>
  );
}
