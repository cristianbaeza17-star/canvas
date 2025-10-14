"use client";

import { useState, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PenLine, Paintbrush, Music, Timer as TimerIcon, Rocket, PartyPopper, RefreshCw } from 'lucide-react';
import Timer from './timer';
import { challenges, type Category } from '@/lib/challenges';

const categoryConfig = {
  writing: { icon: PenLine, label: 'Writing' },
  drawing: { icon: Paintbrush, label: 'Drawing' },
  music: { icon: Music, label: 'Music' },
};
const durationOptions = [5, 10, 15];

const getRandomItem = <T,>(arr: readonly T[]): T | undefined => {
    if (arr.length === 0) return undefined;
    const index = Math.floor(Math.random() * arr.length);
    return arr[index];
};


export default function ChallengeDashboard() {
  const [category, setCategory] = useState<Category | null>(null);
  const [duration, setDuration] = useState<number>(10);
  const [prompt, setPrompt] = useState<string>('');
  const [isStarted, setIsStarted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [submission, setSubmission] = useState('');

  useEffect(() => {
    if (category && !prompt) {
      setPrompt(getRandomItem(challenges[category]) || 'Create something amazing!');
    }
  }, [category, prompt]);

  const selectCategory = (selectedCategory: Category) => {
    setCategory(selectedCategory);
    setPrompt(getRandomItem(challenges[selectedCategory]) || 'Create something amazing!');
    setIsCompleted(false);
    setSubmission('');
  };

  const startChallenge = () => setIsStarted(true);

  const handleComplete = useCallback(() => {
    setIsStarted(false);
    setIsCompleted(true);
  }, []);

  const resetChallenge = () => {
    setCategory(null);
    setPrompt('');
    setIsStarted(false);
    setIsCompleted(false);
    setDuration(10);
  };
  
  if (isCompleted) {
    return (
        <div key="completed" className="animate-in fade-in zoom-in-95 duration-500">
            <Card className="w-full max-w-2xl text-center shadow-lg">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                        <PartyPopper className="h-10 w-10 text-primary" />
                    </div>
                    <CardTitle className="text-2xl pt-4 font-headline">Challenge Complete!</CardTitle>
                    <CardDescription>Great job! You've successfully completed the challenge.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {category === 'writing' && submission && (
                        <div className="p-4 border rounded-lg bg-background text-left max-h-48 overflow-y-auto">
                            <p className="text-muted-foreground whitespace-pre-wrap">{submission}</p>
                        </div>
                    )}
                    <Button onClick={resetChallenge}>
                        <RefreshCw className="mr-2 h-4 w-4" /> Start a New Challenge
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
  }

  if (isStarted) {
    const CategoryIcon = category ? categoryConfig[category].icon : null;
    return (
        <div key="challenge" className="animate-in fade-in zoom-in-95 duration-500">
            <Card className="w-full max-w-2xl shadow-lg">
                <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                        <div className='flex-1'>
                            <CardTitle className="flex items-center gap-3 font-headline">
                            {CategoryIcon && <CategoryIcon className="h-6 w-6 text-primary" />}
                            <span>{category && categoryConfig[category].label} Challenge</span>
                            </CardTitle>
                            <CardDescription className="pt-2">{prompt}</CardDescription>
                        </div>
                        <Timer initialMinutes={duration} onComplete={handleComplete} isRunning={isStarted} />
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    {category === 'writing' ? (
                        <Textarea 
                            placeholder="Let your ideas flow..." 
                            className="min-h-[200px] text-base"
                            value={submission}
                            onChange={(e) => setSubmission(e.target.value)}
                        />
                    ) : (
                        <div className="flex flex-col items-center justify-center min-h-[200px] border-2 border-dashed rounded-lg bg-muted/50 p-6 text-center">
                            <p className="text-muted-foreground">Use your favorite tools for {category} and submit when you're done.</p>
                            <p className="text-sm text-muted-foreground/80 mt-2">File uploads are not supported in this version.</p>
                        </div>
                    )}
                    <Button onClick={handleComplete} className="w-full">
                        <PartyPopper className="mr-2 h-4 w-4" /> Finish Challenge
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
  }

  if (category) {
    return (
        <div key="start" className="animate-in fade-in zoom-in-95 duration-500">
            <Card className="w-full max-w-lg text-center shadow-lg">
                <CardHeader>
                <CardTitle className="font-headline">Ready to Start?</CardTitle>
                <CardDescription>{prompt}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                <div className="space-y-2">
                    <h3 className="text-sm font-medium text-muted-foreground flex items-center justify-center gap-2"><TimerIcon className="h-4 w-4" /> Set Duration</h3>
                    <Tabs value={String(duration)} onValueChange={(val) => setDuration(Number(val))} className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-muted/50">
                        {durationOptions.map(d => (
                            <TabsTrigger key={d} value={String(d)}>{d} min</TabsTrigger>
                        ))}
                    </TabsList>
                    </Tabs>
                </div>
                <Button size="lg" onClick={startChallenge} className="w-full">
                    <Rocket className="mr-2 h-5 w-5" /> Start Challenge
                </Button>
                </CardContent>
                <CardFooter>
                    <Button variant="ghost" onClick={() => setCategory(null)} className="w-full">Choose a different category</Button>
                </CardFooter>
            </Card>
        </div>
    );
  }

  return (
    <div key="select" className="animate-in fade-in zoom-in-95 duration-500">
        <Card className="w-full max-w-lg shadow-lg">
            <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold font-headline">Ignite Your Creativity</CardTitle>
            <CardDescription>Choose a category to start a timed challenge.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(Object.keys(categoryConfig) as Category[]).map((key) => {
                const { icon: Icon, label } = categoryConfig[key];
                return (
                    <Button key={key} variant="outline" className="h-28 flex-col gap-2 text-base hover:bg-accent/20 hover:border-accent" onClick={() => selectCategory(key as Category)}>
                        <Icon className="h-8 w-8 text-primary" />
                        {label}
                    </Button>
                )
            })}
            </CardContent>
        </Card>
    </div>
  );
}
