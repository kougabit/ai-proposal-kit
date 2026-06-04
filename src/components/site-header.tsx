import Link from "next/link";
import { Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const githubUrl =
  process.env.NEXT_PUBLIC_GITHUB_URL ??
  "https://github.com/kougabit/ai-proposal-kit";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur print:hidden">
      <div className="mx-auto flex min-h-14 w-full max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </span>
          <span>AI Proposal Kit</span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm text-muted-foreground md:flex">
          <Link className="rounded-md px-3 py-2 hover:text-foreground" href="/generator">
            Generator
          </Link>
          <Link className="rounded-md px-3 py-2 hover:text-foreground" href="/templates">
            Templates
          </Link>
          <Link className="rounded-md px-3 py-2 hover:text-foreground" href="/about">
            OSS
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <a href={githubUrl} target="_blank" rel="noreferrer">
              <Star className="size-4" />
              Star
            </a>
          </Button>
          <Button asChild size="sm">
            <Link href="/generator">Try demo</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
