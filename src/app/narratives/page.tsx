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
    image: "https://placehold.co/600x400.png",
    imageHint: "hopeful person"
  },
  {
    title: "Art as Advocacy",
    author: "Elara V.",
    excerpt: "I found my voice not in words, but in colors and shapes. My art became my activism, a canvas for change.",
    image: "https://placehold.co/600x400.png",
    imageHint: "art supplies"
  },
  {
    title: "Building Bridges in the Workplace",
    author: "Jordan T.",
    excerpt: "Leading the first LGBTQ+ resource group at my company was daunting, but it transformed our culture.",
    image: "https://placehold.co/600x400.png",
    imageHint: "office collaboration"
  },
   {
    title: "A Parent's Perspective",
    author: "Maria G.",
    excerpt: "Loving my child was never in question. Learning to be their fiercest advocate was a journey I embraced with all my heart.",
    image: "https://placehold.co/600x400.png",
    imageHint: "family hug"
  },
   {
    title: "Finding My Strength in Sports",
    author: "Leo F.",
    excerpt: "They said I didn't belong on the field. I proved them wrong, one game, one victory at a time.",
    image: "https://placehold.co/600x400.png",
    imageHint: "running track"
  },
   {
    title: "The Quiet Activism of Being Seen",
    author: "Rowan S.",
    excerpt: "Sometimes, the most radical thing you can do is simply exist, to be visible in a world that tries to erase you.",
    image: "https://placehold.co/600x400.png",
    imageHint: "city street"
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
