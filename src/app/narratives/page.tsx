import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';

const narratives = [
  {
    title: "My Journey to Self-Acceptance",
    author: "Kai M.",
    excerpt: "It wasn't a single moment, but a series of small steps. Waking up each day and choosing to be me, unapologetically.",
    image: "https://images.unsplash.com/photo-1694519526173-0ff8f65a8579?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8SW5kaWFuJTIwc3VucmlzZXxlbnwwfHx8fDE3NTM5NzM0MzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "Indian sunrise"
  },
  {
    title: "Art as Advocacy",
    author: "Elara V.",
    excerpt: "I found my voice not in words, but in colors and shapes. My art became my activism, a canvas for change.",
    image: "https://images.unsplash.com/photo-1714250176002-f1945fb03c6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxJbmRpYW4lMjBhcnR8ZW58MHx8fHwxNzUzOTczNDM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "Indian art"
  },
  {
    title: "Building Bridges in the Workplace",
    author: "Jordan T.",
    excerpt: "Leading the first LGBTQ+ resource group at my company was daunting, but it transformed our culture.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxJbmRpYW4lMjBvZmZpY2V8ZW58MHx8fHwxNzUzOTczNDMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "Indian office"
  },
   {
    title: "A Parent's Perspective",
    author: "Maria G.",
    excerpt: "Loving my child was never in question. Learning to be their fiercest advocate was a journey I embraced with all my heart.",
    image: "https://images.unsplash.com/photo-1589169011402-8b2cbd1ee593?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBmYW1pbHl8ZW58MHx8fHwxNzUzOTczNDMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "Indian family"
  },
   {
    title: "Finding My Strength in Sports",
    author: "Leo F.",
    excerpt: "They said I didn't belong on the field. I proved them wrong, one game, one victory at a time.",
    image: "https://images.unsplash.com/photo-1585822754398-04873d4e1f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8Y3JpY2tldCUyMG1hdGNofGVufDB8fHx8MTc1Mzk3MzQzNHww&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "cricket match"
  },
   {
    title: "The Quiet Activism of Being Seen",
    author: "Rowan S.",
    excerpt: "Sometimes, the most radical thing you can do is simply exist, to be visible in a world that tries to erase you.",
    image: "https://images.unsplash.com/photo-1675787835595-b8a679420fab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxNdW1iYWklMjBzdHJlZXR8ZW58MHx8fHwxNzUzOTczNDMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "Mumbai street"
  },
];

export default function NarrativesPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-left">
        <h1 className="font-headline text-3xl font-bold">Narrative Hub</h1>
        <p className="text-muted-foreground">
          A collection of stories and data to inform and influence policies.
        </p>
      </div>
       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {narratives.map((narrative) => (
          <Card key={narrative.title} className="flex flex-col overflow-hidden">
            <CardHeader className="p-0">
              <Image
                src={narrative.image}
                alt={narrative.title}
                width={600}
                height={400}
                className="aspect-video w-full object-cover"
                data-ai-hint={narrative.imageHint}
              />
            </CardHeader>
            <CardContent className="flex-grow p-6">
                <CardTitle className="font-headline text-xl">
                    {narrative.title}
                </CardTitle>
                <p className="mt-2 text-sm text-muted-foreground italic">
                    {narrative.excerpt}
                </p>
            </CardContent>
            <CardFooter>
                 <p className="text-sm font-medium">By {narrative.author}</p>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
