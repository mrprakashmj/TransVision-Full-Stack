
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
  enableNetwork,
  disableNetwork,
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
    try {
        await enableNetwork(db);
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Thread));
    } catch(e) {
        console.error("Error getting threads: ", e);
        // Attempt to disable network and read from cache on failure
        try {
            await disableNetwork(db);
            const snapshot = await getDocs(q);
             return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Thread));
        } catch (cacheError) {
             console.error("Error getting threads from cache: ", cacheError);
             return []; // Return empty if both fail
        }
    }
}

// Get a single thread
export async function getThread(id: string): Promise<Thread | null> {
    const threadDocRef = doc(db, 'threads', id);
    
    try {
        await enableNetwork(db);
        const threadDoc = await getDoc(threadDocRef);
        if (threadDoc.exists()) {
            // Increment view count, but don't fail if offline
            await updateDoc(threadDocRef, {
                views: increment(1)
            }).catch(err => console.log("Could not update view count, probably offline."));
            return { id: threadDoc.id, ...threadDoc.data() } as Thread;
        } else {
            return null;
        }
    } catch(e) {
         console.error("Error getting thread: ", e);
        try {
            await disableNetwork(db);
            const threadDoc = await getDoc(threadDocRef);
            if (threadDoc.exists()) {
                 return { id: threadDoc.id, ...threadDoc.data() } as Thread;
            }
             return null;
        } catch (cacheError) {
            console.error("Error getting thread from cache: ", cacheError);
            return null;
        }
    }
}

// Get replies for a thread
export async function getReplies(threadId: string): Promise<Reply[]> {
    const repliesCollection = collection(db, 'threads', threadId, 'replies');
    const q = query(repliesCollection, orderBy('createdAt', 'asc'));
    try {
        await enableNetwork(db);
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reply));
    } catch(e) {
        console.error("Error getting replies: ", e);
        try {
            await disableNetwork(db);
            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reply));
        } catch (cacheError) {
            console.error("Error getting replies from cache: ", cacheError);
            return [];
        }
    }
}

// Add a new reply
export async function addReply(threadId: string, replyData: ReplyInput): Promise<Reply> {
    await enableNetwork(db);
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
