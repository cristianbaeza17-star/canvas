import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 md:px-8 border-b border-border/50 bg-card/50">
      <div className="container mx-auto flex items-center gap-3">
        <Sparkles className="h-7 w-7 text-primary" />
        <h1 className="text-2xl font-bold text-foreground font-headline">
          Spark Canvas
        </h1>
      </div>
    </header>
  );
}
