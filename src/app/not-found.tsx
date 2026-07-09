import Link from "next/link";
import { Grid3x3, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="bg-tile-grid flex min-h-[70vh] flex-col items-center justify-center px-5 py-24 text-center">
      <span className="bg-primary-50 text-primary-600 flex h-16 w-16 items-center justify-center rounded-2xl">
        <Grid3x3 className="h-8 w-8" />
      </span>
      <h1 className="font-display mt-6 text-4xl font-bold text-neutral-900">404</h1>
      <p className="mt-2 max-w-sm text-neutral-500">
        Halaman yang Anda cari tidak ditemukan, seperti ubin yang hilang dari polanya.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">
          <ArrowLeft />
          Kembali ke Beranda
        </Link>
      </Button>
    </div>
  );
}
