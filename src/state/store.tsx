import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Socials = { instagram: string; twitter: string; tiktok: string; linkedin: string };

export type MarketerProfile = {
  fullName: string;
  email: string;
  username: string;
  country: string;
  countryCode: string;
  dialCode: string;
  whatsapp: string; // local number as typed
  socials: Socials;
  createdAt: number;
};

export type Post = {
  id: string;
  authorName: string;
  username: string;
  text: string;
  image?: string; // data URL or remote URL
  createdAt: number;
  likes: number;
  reposts: number;
  shares: number;
  liked?: boolean;
  reposted?: boolean;
  mine?: boolean;
};

const PROFILE_KEY = 'motion.marketer.profile.v1';
const POSTS_KEY = 'motion.marketer.posts.v1';
const WAITLIST_KEY = 'motion.waitlist.v1';

export const toUsername = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .join('.')
    .slice(0, 30);

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('') || 'M';

export const sanitizePhone = (dial: string, local: string) =>
  `${dial}${local.replace(/^0+/, '')}`.replace(/\D/g, '');

const HOUR = 3600_000;
const seedPosts = (): Post[] => {
  const now = Date.now();
  return [
    {
      id: 'seed-1',
      authorName: 'Adaeze Nwosu',
      username: 'adaeze.creates',
      text: 'Wrapped a three-part skincare series this week. The brief was simple: real routines, real light, no filters. Engagement on the second clip is already double our usual. Brands, this is what honest storytelling does.',
      createdAt: now - 2 * HOUR,
      likes: 128,
      reposts: 14,
      shares: 9,
    },
    {
      id: 'seed-2',
      authorName: 'Kwame Mensah',
      username: 'kwame.frames',
      text: 'Looking to collaborate with a food or living brand for a short-form recipe series in January. I shoot, edit and write. Reply here or reach me on WhatsApp through my profile.',
      createdAt: now - 7 * HOUR,
      likes: 64,
      reposts: 6,
      shares: 3,
    },
    {
      id: 'seed-3',
      authorName: 'Motion Network',
      username: 'motion',
      text: 'Welcome to the Motion marketer feed. Share campaign wins, open briefs and collaboration calls. Attach images to your posts and they appear in your media slots at the top of the dashboard.',
      createdAt: now - 26 * HOUR,
      likes: 211,
      reposts: 37,
      shares: 22,
    },
  ];
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

type Store = {
  profile: MarketerProfile | null;
  posts: Post[];
  storageWarning: string | null;
  saveProfile: (p: MarketerProfile) => void;
  signOut: () => void;
  addPost: (text: string, image?: string) => void;
  toggleLike: (id: string) => void;
  toggleRepost: (id: string) => void;
  share: (id: string) => void;
  joinWaitlist: (entry: { role: string; fullName: string; email: string; phone: string }) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<MarketerProfile | null>(() => read(PROFILE_KEY, null));
  const [posts, setPosts] = useState<Post[]>(() => read<Post[] | null>(POSTS_KEY, null) ?? seedPosts());
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    if (!write(POSTS_KEY, posts)) {
      setStorageWarning('Your browser storage is full, so the newest image may not survive a refresh. Try a smaller image.');
    } else {
      setStorageWarning(null);
    }
  }, [posts]);

  const saveProfile = useCallback((p: MarketerProfile) => {
    write(PROFILE_KEY, p);
    setProfile(p);
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(POSTS_KEY);
    setProfile(null);
    setPosts(seedPosts());
  }, []);

  const addPost = useCallback(
    (text: string, image?: string) => {
      if (!profile) return;
      const post: Post = {
        id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        authorName: profile.fullName,
        username: profile.username,
        text,
        image,
        createdAt: Date.now(),
        likes: 0,
        reposts: 0,
        shares: 0,
        mine: true,
      };
      setPosts((prev) => [post, ...prev]);
    },
    [profile],
  );

  const patch = (id: string, fn: (p: Post) => Post) => setPosts((prev) => prev.map((p) => (p.id === id ? fn(p) : p)));

  const toggleLike = useCallback((id: string) => patch(id, (p) => ({ ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) })), []);
  const toggleRepost = useCallback(
    (id: string) => patch(id, (p) => ({ ...p, reposted: !p.reposted, reposts: p.reposts + (p.reposted ? -1 : 1) })),
    [],
  );
  const share = useCallback((id: string) => patch(id, (p) => ({ ...p, shares: p.shares + 1 })), []);

  const joinWaitlist = useCallback((entry: { role: string; fullName: string; email: string; phone: string }) => {
    const list = read<unknown[]>(WAITLIST_KEY, []);
    write(WAITLIST_KEY, [...list, { ...entry, at: Date.now() }]);
  }, []);

  const value = useMemo(
    () => ({ profile, posts, storageWarning, saveProfile, signOut, addPost, toggleLike, toggleRepost, share, joinWaitlist }),
    [profile, posts, storageWarning, saveProfile, signOut, addPost, toggleLike, toggleRepost, share, joinWaitlist],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}

export function relativeTime(ts: number, now = Date.now()) {
  const s = Math.max(0, Math.round((now - ts) / 1000));
  if (s < 45) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 7) return `${d}d ago`;
  return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}
