
'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, MapPin, Mail, Phone } from 'lucide-react';
import { events } from '@/lib/events';
import { use } from 'react';

export default function EventDetailPage() {
  const params = use(useParams());
  const event = events.find((e) => e.id === params.id);

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-10">
        <h1 className="font-headline text-3xl font-bold">Event not found</h1>
        <p className="text-muted-foreground mt-2">
          The event you are looking for does not exist.
        </p>
        <Button asChild className="mt-6">
          <Link href="/events">
            <ArrowLeft className="mr-2" />
            Back to Events Calendar
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
       <Button asChild variant="ghost" className="mb-4">
            <Link href="/events">
                <ArrowLeft className="mr-2" />
                Back to Events Calendar
            </Link>
        </Button>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl font-bold">{event.title}</CardTitle>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 pt-4">
             <div className="flex items-center text-base text-muted-foreground">
                <Calendar className="mr-2 h-5 w-5" />
                <span>{event.date} &bull; {event.time}</span>
              </div>
              <div className="flex items-center text-base text-muted-foreground mt-2 sm:mt-0">
                <MapPin className="mr-2 h-5 w-5" />
                <span>{event.location}</span>
              </div>
          </div>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none pt-6 text-lg">
          {event.longDescription.map((p, i) => (
              <p key={i}>{p}</p>
          ))}
        </CardContent>
      </Card>
      
      <Card className="mt-6">
          <CardHeader>
              <CardTitle className="font-headline text-2xl">Contact & RSVP</CardTitle>
              <CardDescription>
                  Have questions or want to RSVP? Get in touch with the organizers.
              </CardDescription>
          </CardHeader>
          <CardContent>
              <div className="space-y-4">
                <p><strong>Cost:</strong> {event.cost}</p>
                <p><strong>How to RSVP:</strong> {event.rsvp}</p>
                <div className="flex items-center gap-4">
                    <Mail className="h-5 w-5 text-muted-foreground"/>
                    <a href="mailto:events@transvision.org" className="hover:underline">events@transvision.org</a>
                </div>
                 <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-muted-foreground"/>
                    <span>+91 123-456-7890</span>
                </div>
              </div>
          </CardContent>
      </Card>
    </div>
  );
}

