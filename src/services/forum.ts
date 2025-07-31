
'use client';

import { db } from '@/lib/firebase';
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
  updateDoc,
  increment,
} from 'firebase/firestore';

// Main Thread types
export interface Thread {
    id: string;
    title: string;
    author: string;
    authorId: string;
    authorInitials: string;
    avatar: string;
    imageHint: string;
    tags: string[];
    content: string;
    createdAt: Timestamp;
    lastPostAt: Timestamp;
    repliesCount?: number;
    views?: number;
}

// Reply types
export interface Reply {
    id: string;
    content: string;
    author: string;
    authorId: string;
    authorInitials: string;
    avatar: string;
    createdAt: Timestamp;
}

export type ReplyInput = Omit<Reply, "id" | "createdAt">

const threadsCollection = collection(db, 'threads');

// Get all threads
export async function getThreads(): Promise<Thread[]> {
    const q = query(threadsCollection, orderBy('lastPostAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Thread));
}

// Get a single thread
export async function getThread(id: string): Promise<Thread | null> {
    const threadDocRef = doc(db, 'threads', id);
    const threadDoc = await getDoc(threadDocRef);

    if (threadDoc.exists()) {
        // Increment view count
        await updateDoc(threadDocRef, {
            views: increment(1)
        });
        return { id: threadDoc.id, ...threadDoc.data() } as Thread;
    } else {
        return null;
    }
}

// Get replies for a thread
export async function getReplies(threadId: string): Promise<Reply[]> {
    const repliesCollection = collection(db, 'threads', threadId, 'replies');
    const q = query(repliesCollection, orderBy('createdAt', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reply));
}

// Add a new reply
export async function addReply(threadId: string, replyData: ReplyInput): Promise<Reply> {
    const repliesCollection = collection(db, 'threads', threadId, 'replies');
    const timestamp = serverTimestamp();

    const newReplyRef = await addDoc(repliesCollection, {
        ...replyData,
        createdAt: timestamp,
    });

    // Update thread's lastPostAt and repliesCount
    const threadDocRef = doc(db, 'threads', threadId);
    await updateDoc(threadDocRef, {
        lastPostAt: timestamp,
        repliesCount: increment(1)
    });
    
    // We fetch the new reply to get the server-generated timestamp
    const newReplySnap = await getDoc(newReplyRef);
    return { id: newReplySnap.id, ...newReplySnap.data() } as Reply;
}
