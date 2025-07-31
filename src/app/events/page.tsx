import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';

const events = [
  {
    title: "Self-Advocacy Workshop",
    date: "October 26, 2024",
    time: "2:00 PM - 4:00 PM",
    location: "Online",
    description: "Learn effective strategies for self-advocacy in healthcare and workplace settings. Led by community experts.",
  },
  {
    title: "Community Meetup & Social",
    date: "November 5, 2024",
    time: "6:00 PM - 8:00 PM",
    location: "The Community Center, Room 3",
    description: "A casual get-together for transgender individuals and allies. Light refreshments will be served.",
  },
  {
    title: "Legal Rights Q&A Session",
    date: "November 18, 2024",
    time: "7:00 PM - 8:30 PM",
    location: "Online",
    description: "An open Q&A session with legal professionals specializing in transgender rights. Bring your questions.",
  },
  {
    title: "Transgender Day of Remembrance Vigil",
    date: "November 20, 2024",
    time: "7:00 PM",
    location: "City Hall Plaza",
    description: "Join us as we honor the memory of those whose lives were lost in acts of anti-transgender violence.",
  },
];

export default function EventsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-left">
        <h1 className="font-headline text-3xl font-bold">Events Calendar</h1>
        <p className="text-muted-foreground">
          Find workshops, meetups, and other community gatherings.
        </p>
      </div>
       <div className="grid gap-6 md:grid-cols-2">
        {events.map((event) => (
          <Card key={event.title} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-xl">{event.title}</CardTitle>
              <CardDescription>{event.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                <span>{event.date} &bull; {event.time}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-2 h-4 w-4" />
                <span>{event.location}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button>RSVP / More Info</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
