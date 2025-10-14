import Header from '@/components/header';
import ChallengeDashboard from '@/components/challenge-dashboard';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4 sm:p-6 md:p-8">
        <ChallengeDashboard />
      </main>
    </div>
  );
}
