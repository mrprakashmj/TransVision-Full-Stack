
'use client';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { narratives } from '@/lib/narratives';
import Image from 'next/image';
import Link from 'next/link';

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
        {narratives.map(narrative => (
          <Link
            href={`/narratives/${narrative.id}`}
            key={narrative.id}
            className="group block"
          >
            <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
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
          </Link>
        ))}
      </div>
    </div>
  );
}
