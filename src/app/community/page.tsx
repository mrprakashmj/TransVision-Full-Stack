
'use client';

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
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getThreads, type Thread } from '@/services/forum';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDistanceToNow } from 'date-fns';

export default function CommunityPage() {
  const router = useRouter();
  const [threads, setThreads] = useState<Thread[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchThreads = async () => {
      try {
        const fetchedThreads = await getThreads();
        setThreads(fetchedThreads);
      } catch (error) {
        console.error("Failed to fetch threads:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchThreads();
  }, []);


  const handleRowClick = (id: string) => {
    router.push(`/community/${id}`);
  };

  const getTimeAgo = (timestamp: any) => {
    if (!timestamp) return 'N/A';
    // Check if timestamp is a Firestore timestamp and convert it
    if (timestamp.toDate) {
      return formatDistanceToNow(timestamp.toDate(), { addSuffix: true });
    }
    // Fallback for string or number dates
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
  }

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
              {loading ? (
                 Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell>
                      <div className="flex items-center gap-4">
                        <Skeleton className="hidden h-9 w-9 rounded-full sm:flex" />
                        <div className="grid gap-1">
                           <Skeleton className="h-4 w-64" />
                           <Skeleton className="h-3 w-32" />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-center sm:table-cell"><Skeleton className="h-4 w-8 mx-auto" /></TableCell>
                    <TableCell className="hidden text-center md:table-cell"><Skeleton className="h-4 w-12 mx-auto" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
                  </TableRow>
                 ))
              ) : (
                threads.map((thread) => (
                  <TableRow key={thread.id} onClick={() => handleRowClick(thread.id)} className="cursor-pointer">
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
                    <TableCell className="hidden text-center sm:table-cell">{thread.repliesCount || 0}</TableCell>
                    <TableCell className="hidden text-center md:table-cell">{thread.views || 0}</TableCell>
                    <TableCell className="text-right">{getTimeAgo(thread.lastPostAt)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
