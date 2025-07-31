
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useParams } from 'next/navigation';
import { useState, type FormEvent, useEffect } from 'react';
import { useUser } from '@/context/user-context';
import { useToast } from '@/hooks/use-toast';
import { getThread, getReplies, addReply, type Thread, type Reply } from '@/services/forum';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDistanceToNow } from 'date-fns';

export default function ThreadPage() {
  const params = useParams();
  const threadId = params.id as string;
  const { user } = useUser();
  const { toast } = useToast();

  const [thread, setThread] = useState<Thread | null>(null);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [newReply, setNewReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [replying, setReplying] = useState(false);

  useEffect(() => {
    if (!threadId) return;

    const fetchThreadData = async () => {
      setLoading(true);
      try {
        const threadData = await getThread(threadId);
        if (threadData) {
          setThread(threadData);
          const repliesData = await getReplies(threadId);
          setReplies(repliesData);
        } else {
          setThread(null);
        }
      } catch (error) {
        console.error("Failed to fetch thread data:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to load the thread. Please try again later.",
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchThreadData();
  }, [threadId, toast]);


  if (loading) {
    return (
       <div className="flex flex-col gap-6">
            <div>
                <Skeleton className="h-10 w-64 mb-4" />
                <Skeleton className="h-8 w-80" />
                <div className="flex flex-wrap gap-2 pt-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                </div>
            </div>
            <Card>
                <CardHeader className='border-b'>
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="grid gap-1">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-3 w-32" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-2">
                   <Skeleton className="h-4 w-full" />
                   <Skeleton className="h-4 w-full" />
                   <Skeleton className="h-4 w-3/4" />
                </CardContent>
            </Card>
        </div>
    )
  }

  if (!thread) {
    return (
        <div className="flex flex-col items-center justify-center text-center py-10">
            <h1 className="font-headline text-3xl font-bold">Thread not found</h1>
            <p className="text-muted-foreground mt-2">
                The discussion you are looking for does not exist or could not be loaded.
            </p>
             <Button asChild className="mt-6">
                <Link href="/community">
                    <ArrowLeft className="mr-2" />
                    Back to Community Forum
                </Link>
            </Button>
        </div>
    );
  }
  
  const handleReplySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newReply.trim()) return;
    if (!user) {
        toast({
            variant: "destructive",
            title: "Not logged in",
            description: "You must be logged in to post a reply.",
        });
        return;
    }
    setReplying(true);

    try {
        const newReplyData = await addReply(thread.id, {
            content: newReply,
            author: user.displayName || user.email || "Anonymous",
            authorId: user.uid,
            authorInitials: user.displayName?.charAt(0) || user.email?.charAt(0).toUpperCase() || "A",
            avatar: user.photoURL || "",
        });
        setReplies((prevReplies) => [...prevReplies, newReplyData]);
        setNewReply("");
        toast({
            title: "Success!",
            description: "Your reply has been posted.",
        });
    } catch (error) {
        console.error("Error posting reply:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not post your reply. Please try again.",
        });
    } finally {
        setReplying(false);
    }
  };
  
    const getTimeAgo = (timestamp: any) => {
        if (!timestamp) return '...';
        if (timestamp.toDate) {
            return formatDistanceToNow(timestamp.toDate(), { addSuffix: true });
        }
        return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
    }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" className="mb-4">
            <Link href="/community">
                <ArrowLeft className="mr-2" />
                Back to Community Forum
            </Link>
        </Button>
        <h1 className="font-headline text-3xl font-bold">{thread.title}</h1>
        <div className="flex flex-wrap gap-2 pt-2">
            {thread.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
        </div>
      </div>
      
      <Card>
        <CardHeader className='border-b'>
          <div className="flex items-center gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={thread.avatar} alt="Avatar" data-ai-hint={thread.imageHint}/>
              <AvatarFallback>{thread.authorInitials}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="font-semibold leading-none">{thread.author}</p>
              <p className="text-sm text-muted-foreground">
                Posted {getTimeAgo(thread.createdAt)}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none pt-6">
          <p>{thread.content}</p>
        </CardContent>
      </Card>

      <h2 className="font-headline text-2xl font-bold mt-4">{replies.length} Replies</h2>

      <div className="space-y-6">
        {replies.map((reply) => (
            <Card key={reply.id}>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                        <AvatarImage src={reply.avatar} alt="Avatar" data-ai-hint="user avatar"/>
                        <AvatarFallback>{reply.authorInitials}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                        <p className="font-semibold leading-none">{reply.author}</p>
                        <p className="text-sm text-muted-foreground">
                            Replied {getTimeAgo(reply.createdAt)}
                        </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p>{reply.content}</p>
                </CardContent>
            </Card>
        ))}
      </div>

       <Card>
            <form onSubmit={handleReplySubmit}>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">
                        Join the conversation
                    </CardTitle>
                    <CardDescription>
                        Share your thoughts and reply to this thread.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea 
                        placeholder="Write your reply here..." 
                        className="min-h-32"
                        value={newReply}
                        onChange={(e) => setNewReply(e.target.value)}
                        disabled={replying}
                        />
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={replying}>
                        {replying && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Post Reply
                    </Button>
                </CardFooter>
            </form>
        </Card>

    </div>
  );
}
