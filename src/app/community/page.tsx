import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const forumThreads = [
  {
    title: "Celebrating a Small Win: My Name Change is Official!",
    author: "Alex J.",
    authorInitials: "AJ",
    avatar: "https://placehold.co/100x100.png",
    replies: 42,
    views: 1200,
    lastPost: "15m ago",
    tags: ["milestone", "legal"],
    imageHint: "Indian person",
  },
  {
    title: "Tips for coming out at work?",
    author: "Samira K.",
    authorInitials: "SK",
    avatar: "https://placehold.co/100x100.png",
    replies: 18,
    views: 854,
    lastPost: "1h ago",
    tags: ["advice", "employment"],
    imageHint: "Indian woman",
  },
  {
    title: "Navigating Healthcare: Finding a Good Endocrinologist",
    author: "Casey L.",
    authorInitials: "CL",
    avatar: "https://placehold.co/100x100.png",
    replies: 33,
    views: 2300,
    lastPost: "3h ago",
    tags: ["healthcare", "discussion"],
    imageHint: "Indian doctor",
  },
  {
    title: "Book Club: 'Detransition, Baby' by Torrey Peters",
    author: "Morgan R.",
    authorInitials: "MR",
    avatar: "https://placehold.co/100x100.png",
    replies: 112,
    views: 4500,
    lastPost: "2d ago",
    tags: ["community", "media"],
    imageHint: "person reading",
  },
    {
    title: "How do you practice self-care on tough days?",
    author: "Taylor B.",
    authorInitials: "TB",
    avatar: "https://placehold.co/100x100.png",
    replies: 56,
    views: 1900,
    lastPost: "1d ago",
    tags: ["mental-health", "self-care"],
    imageHint: "person meditating",
  },
];

export default function CommunityPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-left">
        <h1 className="font-headline text-3xl font-bold">Community Forum</h1>
        <p className="text-muted-foreground">
          Share experiences, find solidarity, and collaborate.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Discussions</CardTitle>
          <CardDescription>
            Latest topics from the community.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Topic</TableHead>
                <TableHead className="hidden text-center sm:table-cell">Replies</TableHead>
                <TableHead className="hidden text-center md:table-cell">Views</TableHead>
                <TableHead className="text-right">Last Post</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {forumThreads.map((thread) => (
                <TableRow key={thread.title}>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <Avatar className="hidden h-9 w-9 sm:flex">
                        <AvatarImage src={thread.avatar} alt="Avatar" data-ai-hint={thread.imageHint}/>
                        <AvatarFallback>{thread.authorInitials}</AvatarFallback>
                      </Avatar>
                      <div className="grid gap-1">
                        <p className="font-medium leading-none">{thread.title}</p>
                        <p className="text-sm text-muted-foreground">
                          by {thread.author}
                        </p>
                         <div className="flex flex-wrap gap-1 pt-1">
                          {thread.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-center sm:table-cell">{thread.replies}</TableCell>
                  <TableCell className="hidden text-center md:table-cell">{thread.views}</TableCell>
                  <TableCell className="text-right">{thread.lastPost}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
