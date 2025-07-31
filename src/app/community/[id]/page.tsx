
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
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { useUser } from '@/context/user-context';
import { useToast } from '@/hooks/use-toast';


const forumThreads = [
    {
      id: "1",
      title: "Celebrating a Small Win: My Name Change is Official!",
      author: "Alex J.",
      authorInitials: "AJ",
      avatar: "https://images.unsplash.com/photo-1711446731875-82e07f8c11b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8SW5kaWFuJTIwcGVyc29ufGVufDB8fHx8MTc1Mzk3NTQxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      imageHint: "Indian person",
      tags: ["milestone", "legal"],
      timestamp: "2 days ago",
      content: "I'm so incredibly happy and relieved to share that my name change was officially approved today! It's been a long and sometimes frustrating process, but holding that court order with my real name on it feels unreal. To anyone else going through this, don't give up! It's worth every bit of paperwork. ✨"
    },
    {
      id: "2",
      title: "Tips for coming out at work?",
      author: "Samira K.",
      authorInitials: "SK",
      avatar: "https://images.unsplash.com/photo-1656236577401-6c60e0baeed5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxJbmRpYW4lMjB3b21hbnxlbnwwfHx8fDE3NTM5NzU0MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      imageHint: "Indian woman",
      tags: ["advice", "employment"],
      timestamp: "1 day ago",
      content: "I'm thinking about coming out as trans at my job. I work at a mid-sized tech company and the culture seems generally accepting, but I'm still really nervous. Does anyone have advice on how to approach this? Who should I talk to first? HR? My direct manager? Any and all tips would be appreciated."
    },
    {
      id: "3",
      title: "Navigating Healthcare: Finding a Good Endocrinologist",
      author: "Casey L.",
      authorInitials: "CL",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxJbmRpYW4lMjBkb2N0b3J8ZW58MHx8fHwxNzUzOTc1NDE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      imageHint: "Indian doctor",
      tags: ["healthcare", "discussion"],
      timestamp: "5 hours ago",
      content: "I'm starting my search for an endocrinologist to discuss hormone therapy. It feels like a huge step! For those who've been through it, what are some green flags to look for in a doctor? Any specific questions I should ask during the first appointment to make sure they're a good fit and knowledgeable about trans care?"
    },
     {
      id: "4",
      title: "Book Club: 'Detransition, Baby' by Torrey Peters",
      author: "Morgan R.",
      authorInitials: "MR",
      avatar: "https://images.unsplash.com/photo-1525451350286-a21d5aef139c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZXJzb24lMjByZWFkaW5nfGVufDB8fHx8MTc1Mzk3NTQxNHww&ixlib=rb-4.1.0&q=80&w=1080",
      imageHint: "person reading",
      tags: ["community", "media"],
      timestamp: "3 days ago",
      content: "Just finished reading 'Detransition, Baby' and WOW. So many complex feelings. I thought it was a really nuanced take on gender, motherhood, and relationships. What did everyone else think? Let's discuss! (Spoiler warning in the replies, obviously!)"
    },
     {
      id: "5",
      title: "How do you practice self-care on tough days?",
      author: "Taylor B.",
      authorInitials: "TB",
      avatar: "https://images.unsplash.com/photo-1574783797574-e7fc2348caf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZXJzb24lMjBtZWRpdGF0aW5nfGVufDB8fHx8MTc1Mzk3NTQxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      imageHint: "person meditating",
      tags: ["mental-health", "self-care"],
      timestamp: "18 hours ago",
      content: "Feeling pretty overwhelmed with dysphoria and just... the state of the world today. I know self-care is important, but sometimes it's hard to even know where to start. What are your go-to self-care practices for when you're feeling low? Looking for anything from small, quick things to more involved rituals."
    },
];


const initialReplies = [
    {
      id: "r1",
      threadId: "1",
      author: "Priya S.",
      authorInitials: "PS",
      avatar: "https://images.unsplash.com/photo-1542156822-6924d1a71ace?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBzbWlsaW5nfGVufDB8fHx8MTc1Mzk3NjQ4MHww&ixlib=rb-4.1.0&q=80&w=1080",
      imageHint: "person smiling",
      timestamp: "2 days ago",
      content: "That's amazing news, Alex! Congratulations! I remember how that felt. It's such a validating experience. So happy for you!"
    },
    {
      id: "r2",
      threadId: "1",
      author: "David C.",
      authorInitials: "DC",
      avatar: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxwZXJzb258ZW58MHx8fHwxNzUzOTc2NDgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      imageHint: "person",
      timestamp: "2 days ago",
      content: "Heck yeah! Way to go! Thanks for sharing the encouragement."
    },
    {
        id: "r3",
        threadId: "2",
        author: "Jordan T.",
        authorInitials: "JT",
        avatar: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxJbmRpYW4lMjBvZmZpY2V8ZW58MHx8fHwxNzUzOTczNDMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        imageHint: "Indian office",
        timestamp: "23 hours ago",
        content: "I went to my manager first. We have a good relationship and I trusted them to be supportive. They helped me navigate talking to HR and our team. It went smoother than I expected. My advice is to gauge who your biggest ally might be and start there. Also, having a short, clear email drafted to send out to colleagues after you've told them in person can be helpful."
    },
     {
        id: "r4",
        threadId: "5",
        author: "Leo F.",
        authorInitials: "LF",
        avatar: "https://images.unsplash.com/photo-1585822754398-04873d4e1f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8Y3JpY2tldCUyMG1hdGNofGVufDB8fHx8MTc1Mzk3MzQzNHww&ixlib=rb-4.1.0&q=80&w=1080",
        imageHint: "cricket match",
        timestamp: "15 hours ago",
        content: "For me, getting outside is key. Even just a short walk around the block helps clear my head. Also, putting on a playlist of my favorite 'bad-bitch' empowerment anthems and dancing around my room. Sounds silly, but it works."
    },
    {
        id: "r5",
        threadId: "5",
        author: "Alex J.",
        authorInitials: "AJ",
        avatar: "https://images.unsplash.com/photo-1711446731875-82e07f8c11b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8SW5kaWFuJTIwcGVyc29ufGVufDB8fHx8MTc1Mzk3NTQxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
        imageHint: "Indian person",
        timestamp: "14 hours ago",
        content: "Comfort food and a favorite movie. Something that feels like a warm hug. Lately it's been homemade mac & cheese and rewatching old Studio Ghibli films."
    }
];

export default function ThreadPage() {
  const params = useParams();
  const { user } = useUser();
  const { toast } = useToast();
  const thread = forumThreads.find((t) => t.id === params.id);
  
  const [replies, setReplies] = useState(() =>
    initialReplies.filter((r) => r.threadId === params.id)
  );
  const [newReply, setNewReply] = useState("");


  if (!thread) {
    return (
        <div className="flex flex-col items-center justify-center text-center py-10">
            <h1 className="font-headline text-3xl font-bold">Thread not found</h1>
            <p className="text-muted-foreground mt-2">
                The discussion you are looking for does not exist.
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

  const handleReplySubmit = (e: FormEvent) => {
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

    const reply = {
      id: `r${Date.now()}`,
      threadId: thread.id,
      author: user.displayName || user.email || "Anonymous",
      authorInitials: user.displayName?.charAt(0) || user.email?.charAt(0).toUpperCase() || "A",
      avatar: user.photoURL || "",
      imageHint: "user avatar",
      timestamp: "Just now",
      content: newReply,
    };

    setReplies((prevReplies) => [...prevReplies, reply]);
    setNewReply("");
    toast({
        title: "Success!",
        description: "Your reply has been posted.",
    });
  };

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
                Posted {thread.timestamp}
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
                        <AvatarImage src={reply.avatar} alt="Avatar" data-ai-hint={reply.imageHint}/>
                        <AvatarFallback>{reply.authorInitials}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                        <p className="font-semibold leading-none">{reply.author}</p>
                        <p className="text-sm text-muted-foreground">
                            Replied {reply.timestamp}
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
                        />
                </CardContent>
                <CardFooter>
                    <Button type="submit">Post Reply</Button>
                </CardFooter>
            </form>
        </Card>

    </div>
  );
}

    