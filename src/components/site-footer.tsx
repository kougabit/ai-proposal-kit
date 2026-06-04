import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border print:hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>MIT licensed OSS for AI sales, AX consulting, and proposal automation.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/generator" className="hover:text-foreground">
            Generator
          </Link>
          <Link href="/templates" className="hover:text-foreground">
            Templates
          </Link>
          <Link href="/about" className="hover:text-foreground">
            About OSS
          </Link>
        </div>
      </div>
    </footer>
  );
}
