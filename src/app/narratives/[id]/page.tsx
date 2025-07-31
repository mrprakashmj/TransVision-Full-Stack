
'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { narratives } from '@/lib/narratives';
import Image from 'next/image';
import { use } from 'react';

export default function NarrativeDetailPage() {
  const params = use(useParams());
  const narrative = narratives.find(n => n.id === params.id);

  if (!narrative) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-10">
        <h1 className="font-headline text-3xl font-bold">Story not found</h1>
        <p className="text-muted-foreground mt-2">
          The narrative you are looking for does not exist.
        </p>
        <Button asChild className="mt-6">
          <Link href="/narratives">
            <ArrowLeft className="mr-2" />
            Back to Narrative Hub
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Button asChild variant="ghost" className="mb-4">
        <Link href="/narratives">
          <ArrowLeft className="mr-2" />
          Back to Narrative Hub
        </Link>
      </Button>
      <Card>
        <CardHeader className="p-0">
          <Image
            src={narrative.image}
            alt={narrative.title}
            width={1200}
            height={600}
            className="aspect-video w-full object-cover rounded-t-lg"
            data-ai-hint={narrative.imageHint}
          />
        </CardHeader>
        <CardContent className="p-6">
          <CardTitle className="font-headline text-3xl font-bold">
            {narrative.title}
          </CardTitle>
          <div className="prose dark:prose-invert max-w-none pt-6 text-lg">
            {narrative.fullStory.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <p className="text-base font-medium">By {narrative.author}</p>
        </CardFooter>
      </Card>
    </div>
  );
}
