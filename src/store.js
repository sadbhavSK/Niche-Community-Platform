import { create } from "zustand";
import { v4 as uuid } from "uuid";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
} from "firebase/auth";
import { firebaseApp } from "./firebaseConfig";


const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

const provider = new GoogleAuthProvider();

const bc =
  typeof window !== "undefined" && "BroadcastChannel" in window
    ? new BroadcastChannel("niche-community")
    : null;

const initialCommunities = [
  {
    id: "tech",
    name: "Tech Innovators",
    category: "technology",
    members: 1240,
    description: "Cutting-edge dev, AI, and product chats",
  },
  {
    id: "fit",
    name: "Fitness Enthusiasts",
    category: "health",
    members: 980,
    description: "Workouts, nutrition, and accountability",
  },
  {
    id: "books",
    name: "Bookworms",
    category: "entertainment",
    members: 640,
    description: "Reviews, recs, and reading sprints",
  },
  {
    id: "films",
    name: "Cinephiles",
    category: "entertainment",
    members: 420,
    description: "Movies, festivals, screenwriting",
  },
  {
    id: "mind",
    name: "Mindfulness Circle",
    category: "health",
    members: 510,
    description: "Meditation and mental fitness",
  },
];

const initialPosts = [
  {
    id: uuid(),
    communityId: "tech",
    author: "Ada",
    content: "What's your favorite React performance trick?",
    createdAt: Date.now() - 1000 * 60 * 60,
    score: 12,
    reactions: { "👍": 5, "🔥": 2 },
    comments: [
      {
        id: uuid(),
        author: "Linus",
        content: "Memoize expensive components.",
        createdAt: Date.now() - 1000 * 50,
        score: 3,
        reactions: { "👍": 1 },
        replies: [
          {
            id: uuid(),
            author: "Grace",
            content: "And virtualize long lists!",
            createdAt: Date.now() - 1000 * 40,
            score: 2,
            reactions: {},
          },
        ],
      },
    ],
  },
  {
    id: uuid(),
    communityId: "fit",
    author: "Ayesha",
    content: "Share your go-to 20-min HIIT routine.",
    createdAt: Date.now() - 1000 * 60 * 25,
    score: 7,
    reactions: { "💪": 6 },
    comments: [],
  },
];

const useStore = create((set, get) => ({
  //  Core state
  user:
    JSON.parse(localStorage.getItem("user")) || {
      id: "u1",
      name: "You",
      interests: ["technology", "health"],
      adminOf: ["tech"],
      badges: [],
      points: 0,
    },
  communities:
    JSON.parse(localStorage.getItem("communities")) || initialCommunities,
  posts: JSON.parse(localStorage.getItem("posts")) || initialPosts,
  followed:
    JSON.parse(localStorage.getItem("followed")) || ["tech", "fit", "books"],
  notifications: JSON.parse(localStorage.getItem("notifications")) || [],
  polls: JSON.parse(localStorage.getItem("polls")) || [],

  // Firebase Auth
  signInWithGoogle: async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = {
        id: result.user.uid,
        name: result.user.displayName,
        email: result.user.email,
        avatar: result.user.photoURL,
        adminOf: ["tech"],
      };
      localStorage.setItem("user", JSON.stringify(user));
      set({ user });
    } catch (err) {
      console.error("Google Sign-in failed:", err);
    }
  },

  // Email/Password Sign Up
signUpWithEmail: async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = {
      id: userCredential.user.uid,
      name: userCredential.user.email.split("@")[0],
      email: userCredential.user.email,
      adminOf: [],
    };
    localStorage.setItem("user", JSON.stringify(user));
    set({ user });
    console.log("✅ Registered successfully:", user);
    alert("Account created successfully!");
  } catch (err) {
    console.error("❌ Sign-up error:", err.message);
    alert(err.message);
  }
},

// Email/Password Sign In
signInWithEmail: async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = {
      id: userCredential.user.uid,
      name: userCredential.user.email.split("@")[0],
      email: userCredential.user.email,
      adminOf: [],
    };
    localStorage.setItem("user", JSON.stringify(user));
    set({ user });
    console.log("✅ Logged in successfully:", user);
    alert("Login successful!");
  } catch (err) {
    console.error("❌ Login error:", err.message);
    alert(err.message);
  }
},


  signOut: async () => {
    await fbSignOut(auth);
    localStorage.removeItem("user");
    set({ user: null });
  },

  // Notifications
  addNotification: (n) =>
    set((state) => {
      const item = { id: uuid(), ...n, createdAt: Date.now(), read: false };
      const notifications = [item, ...state.notifications].slice(0, 50);
      localStorage.setItem("notifications", JSON.stringify(notifications));
      return { notifications };
    }),

  // Posts
  addPost: async (communityId, content) => {
  const state = get();
  const post = {
    communityId,
    author: state.user?.name || "Anonymous",
    content,
    createdAt: serverTimestamp(),
    score: 0,
    reactions: {},
    comments: [],
  };

  try {
    // Save to Firestore
    const docRef = await addDoc(collection(db, "posts"), post);
    console.log("✅ Post saved with ID:", docRef.id);

    // Update local store (for instant UI)
    const posts = [{ id: docRef.id, ...post }, ...state.posts];
    localStorage.setItem("posts", JSON.stringify(posts));
    set({ posts });
  } catch (err) {
    console.error("❌ Error adding post:", err);
  }
},


  reactToPost: (postId, emoji) =>
    set((state) => {
      const posts = state.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              reactions: {
                ...p.reactions,
                [emoji]: (p.reactions[emoji] || 0) + 1,
              },
            }
          : p
      );
      localStorage.setItem("posts", JSON.stringify(posts));
      bc && bc.postMessage({ type: "post:react", payload: { postId, emoji } });
      return { posts };
    }),

  votePost: (postId, delta) =>
    set((state) => {
      const posts = state.posts.map((p) =>
        p.id === postId ? { ...p, score: p.score + delta } : p
      );
      localStorage.setItem("posts", JSON.stringify(posts));
      bc && bc.postMessage({ type: "post:vote", payload: { postId, delta } });
      return { posts };
    }),

  // Comments
  addComment: (postId, content, parentId = null) =>
    set((state) => {
      const newComment = {
        id: uuid(),
        author: state.user.name,
        content,
        createdAt: Date.now(),
        score: 0,
        reactions: {},
        replies: [],
      };
      const posts = state.posts.map((p) => {
        if (p.id !== postId) return p;
        if (!parentId)
          return { ...p, comments: [...(p.comments || []), newComment] };
        const attach = (nodes) =>
          nodes.map((n) => {
            if (n.id === parentId)
              return { ...n, replies: [...(n.replies || []), newComment] };
            return { ...n, replies: attach(n.replies || []) };
          });
        return { ...p, comments: attach(p.comments || []) };
      });
      localStorage.setItem("posts", JSON.stringify(posts));
      bc &&
        bc.postMessage({
          type: "comment:new",
          payload: { postId, parentId, newComment },
        });
      return { posts };
    }),

  voteComment: (postId, commentId, delta) =>
    set((state) => {
      const mutate = (nodes) =>
        nodes.map((n) => {
          if (n.id === commentId)
            return { ...n, score: (n.score || 0) + delta };
          return { ...n, replies: mutate(n.replies || []) };
        });
      const posts = state.posts.map((p) =>
        p.id === postId
          ? { ...p, comments: mutate(p.comments || []) }
          : p
      );
      localStorage.setItem("posts", JSON.stringify(posts));
      bc &&
        bc.postMessage({
          type: "comment:vote",
          payload: { postId, commentId, delta },
        });
      return { posts };
    }),

  // Follow / Unfollow
  followCommunity: (id) =>
    set((state) => {
      const followed = [...new Set([...(state.followed || []), id])];
      localStorage.setItem("followed", JSON.stringify(followed));
      return { followed };
    }),

  unfollowCommunity: (id) =>
    set((state) => {
      const followed = (state.followed || []).filter((x) => x !== id);
      localStorage.setItem("followed", JSON.stringify(followed));
      return { followed };
    }),

  //  Polls
  createPoll: (communityId, question, options) =>
    set((state) => {
      const poll = {
        id: uuid(),
        communityId,
        question,
        options: options.map((o) => ({ id: uuid(), text: o, votes: 0 })),
        createdAt: Date.now(),
      };
      const polls = [poll, ...state.polls];
      localStorage.setItem("polls", JSON.stringify(polls));
      bc && bc.postMessage({ type: "poll:new", payload: poll });
      return { polls };
    }),

  votePoll: (pollId, optionId) =>
    set((state) => {
      const polls = state.polls.map((p) =>
        p.id === pollId
          ? {
              ...p,
              options: p.options.map((o) =>
                o.id === optionId ? { ...o, votes: o.votes + 1 } : o
              ),
            }
          : p
      );
      localStorage.setItem("polls", JSON.stringify(polls));
      bc &&
        bc.postMessage({ type: "poll:vote", payload: { pollId, optionId } });
      return { polls };
    }),

  // Personalization
  personalize: () => {
    const { communities, posts, user } = get();
    const activity = communities.map((c) => ({
      ...c,
      activity: posts.filter((p) => p.communityId === c.id).length,
    }));
    const score = (c) =>
      (user.interests.includes(c.category) ? 2 : 0) +
      (c.activity > 0 ? 1 : 0) +
      c.members / 1000;
    return activity.sort((a, b) => score(b) - score(a)).slice(0, 3);
  },
}));

// Real-time cross-tab sync
if (bc) {
  bc.onmessage = (ev) => {
    const { type } = ev.data || {};
    const apply = useStore.getState();
    if (!type) return;
    if (
      [
        "post:new",
        "post:react",
        "post:vote",
        "comment:new",
        "comment:vote",
        "poll:new",
        "poll:vote",
      ].includes(type)
    ) {
      const posts = JSON.parse(localStorage.getItem("posts")) || apply.posts;
      const polls = JSON.parse(localStorage.getItem("polls")) || apply.polls;
      useStore.setState({ posts, polls });
    }
  };
}

export default useStore;
