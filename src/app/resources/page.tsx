import {
  Card,
  CardContent,
  CardDescription,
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
    title: 'Healthcare in India',
    description:
      'Find doctors, clinics, and mental health professionals. Look for queer-affirmative therapists and clinics specializing in gender-affirming care. Resources like the India HIV/AIDS Alliance and local community organizations often maintain lists of trusted providers.',
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Legal Aid in India',
    description:
      'Access legal resources for name/gender changes, and protection against discrimination under the Transgender Persons (Protection of Rights) Act, 2019. Organizations like the Human Rights Law Network (HRLN) and local legal aid societies can offer guidance.',
    icon: <Scale className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Support Groups in India',
    description:
      'Connect with online and local support groups to share experiences. Many cities have active community-based organizations (CBOs) and online forums that provide safe spaces for discussion and solidarity.',
    icon: <Handshake className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Crisis Support in India',
    description:
      'Immediate help is available. Helplines like iCALL and Vandrevala Foundation offer free, confidential counseling. Connect with local LGBTQ+ NGOs for emergency support services and shelter.',
    icon: <Smile className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Employment in India',
    description:
      'Discover job boards and career development resources from inclusive employers. Organizations like Pride Circle and The Queer Avtaar connect trans individuals with diversity-focused companies and skill-building opportunities.',
    icon: <Briefcase className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Education in India',
    description:
      'Information on scholarships, inclusive universities, and your educational rights under UGC guidelines. Look for scholarships from organizations like the Naz Foundation and study the anti-discrimination policies of potential colleges.',
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-left">
        <h1 className="font-headline text-3xl font-bold">Resource Directory</h1>
        <p className="text-muted-foreground">
          A centralized hub of information and support services in India.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resourceCategories.map((category) => (
          <Card key={category.title} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="font-headline text-xl font-medium">
                  {category.title}
                </CardTitle>
                {category.icon}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>
                {category.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
