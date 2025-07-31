
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookHeart,
  BookUser,
  CalendarDays,
  Sparkles,
  Users,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const features = [
  {
    title: 'Personalized Guidance',
    description: 'Get AI-powered advice for self-advocacy and personal growth.',
    href: '/guidance',
    icon: <Sparkles className="mb-4 h-12 w-12 text-primary" />,
  },
  {
    title: 'Resource Directory',
    description: 'Find support services, legal aid, and community connections.',
    href: '/resources',
    icon: <BookHeart className="mb-4 h-12 w-12 text-primary" />,
  },
  {
    title: 'Community Forum',
    description: 'Share experiences and find solidarity with your peers.',
    href: '/community',
    icon: <Users className="mb-4 h-12 w-12 text-primary" />,
  },
  {
    title: 'Narrative Hub',
    description: 'Read stories that inform and inspire policy change.',
    href: '/narratives',
    icon: <BookUser className="mb-4 h-12 w-12 text-primary" />,
  },
  {
    title: 'Events Calendar',
    description: 'Discover workshops, meetups, and community events.',
    href: '/events',
    icon: <CalendarDays className="mb-4 h-12 w-12 text-primary" />,
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
       <section className="w-full">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[1fr_550px]">
            <div className="flex flex-col justify-center space-y-4 text-center lg:text-left">
              <div className="space-y-2">
                <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Welcome to TransVision
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Your space for empowerment, resources, and connection. We're
                  here to support your journey with accessible tools and a strong
                  community.
                </p>
              </div>
            </div>
            <Image
              src="https://images.unsplash.com/photo-1604514256795-8ab73ce30006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxJbmRpYW4lMjB0cmFuc2dlbmRlcnxlbnwwfHx8fDE3NTM5NzM0MzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Hero"
              width={550}
              height={550}
              className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              data-ai-hint="Indian transgender person"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.href} className="group">
                <Card className="flex h-full flex-col justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardHeader>
                    {feature.icon}
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <div className="p-6 pt-0">
                    <p className="flex items-center text-sm font-semibold text-primary">
                      Explore{' '}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </p>
                  </div>
                </Card>
              </Link>
            ))}
             <Card className="flex h-full flex-col justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
                <CardHeader>
                    <Sparkles className="mb-4 h-12 w-12 text-primary" />
                    <CardTitle className="font-headline">Allyship Guide</CardTitle>
                    <CardDescription>Learn about inclusive communication and how to be a better ally.</CardDescription>
                </CardHeader>
                <div className="p-6 pt-0">
                    <p className="flex items-center text-sm font-semibold text-primary">
                      Coming Soon
                    </p>
                </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
