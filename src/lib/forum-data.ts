
export interface Thread {
    id: string;
    title: string;
    author: string;
    authorInitials: string;
    avatar: string;
    imageHint: string;
    tags: string[];
    content: string;
    createdAt: string;
    lastPostAt: string;
    repliesCount?: number;
    views?: number;
}

export interface Reply {
    id: string;
    threadId: string;
    content: string;
    author: string;
    authorInitials: string;
    avatar: string;
    createdAt: string;
}

const now = new Date();

export const forumThreads: Thread[] = [
    {
        id: '1',
        title: 'Navigating healthcare as a trans person in a new city?',
        author: 'Alex',
        authorInitials: 'A',
        avatar: 'https://placehold.co/40x40.png',
        imageHint: 'user avatar',
        tags: ['healthcare', 'advice'],
        content: "I just moved to Bangalore and I'm looking for recommendations for trans-friendly doctors or clinics. Does anyone have experience with this? I need to find a good endocrinologist and a general physician who is respectful and knowledgeable. Any tips on how to approach this would be super helpful!",
        createdAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
        lastPostAt: new Date(now.setDate(now.getDate() - 1)).toISOString(),
        views: 128,
    },
    {
        id: '2',
        title: 'Has anyone legally changed their name and gender marker?',
        author: 'Priya',
        authorInitials: 'P',
        avatar: 'https://placehold.co/40x40.png',
        imageHint: 'user avatar',
        tags: ['legal', 'documentation'],
        content: "I'm starting the process of updating my legal documents (Aadhaar, PAN card, etc.) and it feels really overwhelming. Can anyone who has gone through this in India share their experience? What was the process like, what documents did you need, and how long did it take? I'd appreciate any guidance.",
        createdAt: new Date(now.setDate(now.getDate() - 3)).toISOString(),
        lastPostAt: new Date(now.setDate(now.getDate() - 1)).toISOString(),
        views: 256,
    },
    {
        id: '3',
        title: 'Coming out to family: Share your stories',
        author: 'Sam',
        authorInitials: 'S',
        avatar: 'https://placehold.co/40x40.png',
        imageHint: 'user avatar',
        tags: ['family', 'coming-out', 'support'],
        content: "I'm planning to come out to my parents soon and I'm incredibly nervous. I'm looking for some encouragement and would love to hear stories from others about how it went for them. What worked well for you? What do you wish you had done differently? Thank you in advance.",
        createdAt: new Date(now.setDate(now.getDate() - 4)).toISOString(),
        lastPostAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
        views: 512,
    },
     {
        id: '4',
        title: 'Tips for workplace transitioning?',
        author: 'Rohan',
        authorInitials: 'R',
        avatar: 'https://placehold.co/40x40.png',
        imageHint: 'user avatar',
        tags: ['workplace', 'transition'],
        content: "I'm planning to transition at my workplace soon. My manager is supportive, but I'm not sure how to handle it with my colleagues. Does anyone have advice on how to navigate this? Is it better to have a formal announcement or tell people individually? What were some of the challenges?",
        createdAt: new Date(now.setDate(now.getDate() - 5)).toISOString(),
        lastPostAt: new Date(now.setDate(now.getDate() - 3)).toISOString(),
        views: 320,
    },
]


export const replies: Reply[] = [
    {
        id: '1',
        threadId: '1',
        author: 'Priya',
        authorInitials: 'P',
        avatar: 'https://placehold.co/40x40.png',
        createdAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
        content: "Welcome to Bangalore! I've had good experiences with Dr. Anjali Sharma at Community Wellness Clinic. She's very affirming and knowledgeable about trans healthcare."
    },
    {
        id: '2',
        threadId: '1',
        author: 'Sam',
        authorInitials: 'S',
        avatar: 'https://placehold.co/40x40.png',
        createdAt: new Date(now.setDate(now.getDate() - 1)).toISOString(),
        content: "Seconding the recommendation for Community Wellness Clinic! Also, there's a list of queer-friendly practitioners maintained by a local LGBTQ+ organization, I'll try to find the link for you."
    },
    {
        id: '3',
        threadId: '2',
        author: 'Alex',
        authorInitials: 'A',
        avatar: 'https://placehold.co/40x40.png',
        createdAt: new Date(now.setDate(now.getDate() - 3)).toISOString(),
        content: "It's definitely a long process. The main thing is to get the Gazette notification. That's the key document for everything else. Start by finding a good lawyer who has experience with this. It can make all the difference."
    },
    {
        id: '4',
        threadId: '2',
        author: 'Admin',
        authorInitials: 'AD',
        avatar: 'https://placehold.co/40x40.png',
        createdAt: new Date(now.setDate(now.getDate() - 1)).toISOString(),
        content: "We have a detailed guide on the legal name and gender change process in our Resources section. It might be helpful to check that out! It includes a sample affidavit format."
    },
     {
        id: '5',
        threadId: '3',
        author: 'Priya',
        authorInitials: 'P',
        avatar: 'https://placehold.co/40x40.png',
        createdAt: new Date(now.setDate(now.getDate() - 3)).toISOString(),
        content: "Sending you so much strength, Sam. My advice is to be patient with them and with yourself. I wrote them a letter first, which gave them time to process before we talked. It helped a lot."
    },
    {
        id: '6',
        threadId: '3',
        author: 'Rohan',
        authorInitials: 'R',
        avatar: 'https://placehold.co/40x40.png',
        createdAt: new Date(now.setDate(now.getDate() - 2)).toISOString(),
        content: "What Priya said is great advice. Also, maybe have some resources ready for them to look at? PFLAG has some good materials for families. Good luck!"
    }
]
