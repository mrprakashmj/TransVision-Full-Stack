import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  HeartPulse,
  Scale,
  Smile,
  Handshake,
  Briefcase,
  GraduationCap,
} from 'lucide-react';

const resourceCategories = [
  {
    title: 'Healthcare',
    description:
      'Find doctors, clinics, and mental health professionals who are knowledgeable and affirming of transgender identities.',
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Legal Aid',
    description:
      'Access legal resources for name changes, document updates, and protection against discrimination.',
    icon: <Scale className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Support Groups',
    description:
      'Connect with online and local support groups to share experiences and build community.',
    icon: <Handshake className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Crisis Support',
    description:
      'Immediate help is available. Find hotlines and services for mental health crises.',
    icon: <Smile className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Employment',
    description:
      'Discover job boards and career development resources from inclusive employers.',
    icon: <Briefcase className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Education',
    description:
      'Information on scholarships, inclusive schools, and educational rights for trans students.',
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-left">
        <h1 className="font-headline text-3xl font-bold">Resource Directory</h1>
        <p className="text-muted-foreground">
          A centralized hub of information and support services.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resourceCategories.map((category) => (
          <Card key={category.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="font-headline text-lg font-medium">
                {category.title}
              </CardTitle>
              {category.icon}
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {category.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
