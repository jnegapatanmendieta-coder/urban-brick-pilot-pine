import { create } from "zustand";

export type AvatarConfig = {
  skin: string;
  hair: "none" | "short" | "spiky" | "long" | "afro";
  face: "smile" | "cool" | "serious" | "wink";
  shirt: string;
  pants: string;
  accessory: "none" | "cap" | "glasses" | "crown";
};

export type ChatLine = { from: "me" | "them"; text: string };

export type Gender = "girl" | "boy" | "unspecified";

type SavedUser = {
  email: string;
  password: string;
  gender: Gender;
  age: number;
  username: string;
  joined: string;
};

type Persisted = {
  gems: number;
  lastDaily: string | null;
  inventory: string[];
  friends: string[];
  chats: Record<string, ChatLine[]>;
  avatar: AvatarConfig;
  reports: string[];
  passXp: number;
  missions: string[];
  clan: string | null;
  lastCrate: string | null;
};

const KEY = "roboxio-v1";
const USERS = "roboxio-users";
const SESSION = "roboxio-session";

export const defaultAvatar = (): AvatarConfig => ({
  skin: "#f3d2b3",
  hair: "short",
  face: "smile",
  shirt: "blue",
  pants: "navy",
  accessory: "none",
});

const emptyPersist = (): Persisted => ({
  gems: 100,
  lastDaily: null,
  inventory: [],
  friends: [],
  chats: {},
  avatar: defaultAvatar(),
  reports: [],
  passXp: 120,
  missions: [],
  clan: null,
  lastCrate: null,
});

function loadUsers(): SavedUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS) || "[]") as SavedUser[];
  } catch {
    return [];
  }
}

function loadPersist(username: string): Persisted {
  try {
    const raw = localStorage.getItem(`${KEY}:${username}`);
    if (!raw) return emptyPersist();
    return { ...emptyPersist(), ...(JSON.parse(raw) as Persisted) };
  } catch {
    return emptyPersist();
  }
}

type State = Persisted & {
  ready: boolean;
  username: string | null;
  email: string | null;
  gender: Gender | null;
  age: number | null;
  toast: string | null;
  view:
    | "home"
    | "games"
    | "avatar"
    | "inventory"
    | "shop"
    | "messages"
    | "friends"
    | "updates"
    | "pass"
    | "board"
    | "tags"
    | "clans"
    | "create"
    | "profile"
    | "play";
  boot: () => void;
  register: (email: string, password: string, age: number, gender: Gender) => string | null;
  login: (email: string, password: string) => string | null;
  logout: () => void;
  setView: (view: State["view"]) => void;
  setToast: (toast: string | null) => void;
  claimDaily: () => string;
  buy: (id: string, price: number) => string;
  setAvatar: (patch: Partial<AvatarConfig>) => void;
  addFriend: (name: string) => string;
  sendChat: (friend: string, text: string) => void;
  report: (target: string, reason: string) => void;
  addGems: (n: number) => void;
  claimMission: (id: string, xp: number, gems: number) => string;
  joinClan: (tag: string) => void;
  openCrate: (id: string, price: number) => string;
};

function save(username: string, data: Persisted) {
  localStorage.setItem(`${KEY}:${username}`, JSON.stringify(data));
}

function slice(s: State): Persisted {
  return {
    gems: s.gems,
    lastDaily: s.lastDaily,
    inventory: s.inventory,
    friends: s.friends,
    chats: s.chats,
    avatar: s.avatar,
    reports: s.reports,
    passXp: s.passXp,
    missions: s.missions,
    clan: s.clan,
    lastCrate: s.lastCrate,
  };
}

export const useRoboxio = create<State>((set, get) => ({
  ...emptyPersist(),
  ready: false,
  username: null,
  email: null,
  gender: null,
  age: null,
  toast: null,
  view: "home",
  boot: () => {
    const session = localStorage.getItem(SESSION);
    if (!session || !session.includes("@")) {
      set({ ready: true, username: null, email: null, gender: null, age: null });
      return;
    }
    const user = loadUsers().find((u) => u.email === session);
    set({
      ready: true,
      email: session,
      username: user?.username ?? session.split("@")[0],
      gender: user?.gender === "boy" ? "boy" : user?.gender === "unspecified" ? "unspecified" : user ? "girl" : "unspecified",
      age: user?.age ?? null,
      ...loadPersist(session),
    });
  },
  register: (emailRaw, password, age, gender) => {
    const email = emailRaw.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter an email like name@email.com.";
    if (password.length < 8) return "Password needs at least 8 characters.";
    if (!Number.isInteger(age) || age < 1 || age > 120) return "Enter your age as a whole number.";
    const users = loadUsers().filter((u) => u.email);
    if (users.some((u) => u.email === email)) return "That email already has an account on this browser.";
    const username = email.split("@")[0].slice(0, 20) || "Player";
    users.push({ email, password, gender, age, username, joined: new Date().toLocaleDateString() });
    localStorage.setItem(USERS, JSON.stringify(users));
    localStorage.setItem(SESSION, email);
    const data = emptyPersist();
    save(email, data);
    set({ username, email, gender, age, ready: true, ...data, view: "home" });
    return null;
  },
  login: (emailRaw, password) => {
    const email = emailRaw.trim().toLowerCase();
    const users = loadUsers().filter((u) => u.email);
    if (users.length === 0) return "No account is saved in this browser yet. Tap Sign up first.";
    const user = users.find((u) => u.email === email);
    if (!user) return "No account uses that email on this browser. Check it, or sign up.";
    if (user.password !== password) {
      return "That email is saved here, but the password does not match.";
    }
    localStorage.setItem(SESSION, user.email);
    set({
      username: user.username,
      email: user.email,
      gender: user.gender === "boy" ? "boy" : user.gender === "unspecified" ? "unspecified" : "girl",
      age: user.age ?? null,
      ...loadPersist(user.email),
      view: "home",
    });
    return null;
  },
  logout: () => {
    localStorage.removeItem(SESSION);
    set({ username: null, email: null, gender: null, age: null, ...emptyPersist(), view: "home" });
  },
  setView: (view) => set({ view }),
  setToast: (toast) => set({ toast }),
  claimDaily: () => {
    const s = get();
    if (!s.username) return "Sign in first.";
    const today = new Date().toDateString();
    if (s.lastDaily === today) return "Already claimed today.";
    const next = { ...slice(s), gems: s.gems + 50, lastDaily: today };
    save(s.email ?? "", next);
    set(next);
    return "You received 50 Gems.";
  },
  buy: (id, price) => {
    const s = get();
    if (!s.username) return "Sign in first.";
    if (s.inventory.includes(id)) return "You already own that.";
    if (s.gems < price) return "Not enough Gems.";
    const next = { ...slice(s), gems: s.gems - price, inventory: [...s.inventory, id] };
    save(s.email ?? "", next);
    set(next);
    return "Purchased.";
  },
  setAvatar: (patch) => {
    const s = get();
    if (!s.username) return;
    const avatar = { ...s.avatar, ...patch };
    const next = { ...slice(s), avatar };
    save(s.email ?? "", next);
    set({ avatar });
  },
  addFriend: (name) => {
    const s = get();
    if (!s.username) return "Sign in first.";
    const friend = name.trim();
    if (friend.length < 3) return "Enter a username.";
    if (friend.toLowerCase() === s.username.toLowerCase()) return "You cannot add yourself.";
    if (s.friends.some((f) => f.toLowerCase() === friend.toLowerCase())) return "Already friends.";
    const next = { ...slice(s), friends: [...s.friends, friend] };
    save(s.email ?? "", next);
    set({ friends: next.friends });
    return `Added ${friend}. You can message them privately.`;
  },
  sendChat: (friend, text) => {
    const s = get();
    if (!s.username) return;
    const line = text.trim();
    if (!line) return;
    const prev = s.chats[friend] ?? [];
    const chats = {
      ...s.chats,
      [friend]: [
        ...prev,
        { from: "me" as const, text: line },
        { from: "them" as const, text: "Got it — see you in a game." },
      ],
    };
    const next = { ...slice(s), chats };
    save(s.email ?? "", next);
    set({ chats });
  },
  report: (target, reason) => {
    const s = get();
    if (!s.username) return;
    const reports = [...s.reports, `${target}: ${reason}`];
    const next = { ...slice(s), reports };
    save(s.email ?? "", next);
    set({ reports, toast: "Report saved on this device. Thank you." });
  },
  addGems: (n) => {
    const s = get();
    if (!s.username) return;
    const next = { ...slice(s), gems: s.gems + n };
    save(s.email ?? "", next);
    set({ gems: next.gems });
  },
  claimMission: (id, xp, gems) => {
    const s = get();
    if (!s.username) return "Sign in first.";
    if (s.missions.includes(id)) return "Already claimed.";
    const next = { ...slice(s), missions: [...s.missions, id], passXp: s.passXp + xp, gems: s.gems + gems };
    save(s.email ?? "", next);
    set(next);
    return `+${xp} XP and ${gems} Gems.`;
  },
  joinClan: (tag) => {
    const s = get();
    if (!s.username) return;
    const next = { ...slice(s), clan: tag };
    save(s.email ?? "", next);
    set({ clan: tag });
  },
  openCrate: (id, price) => {
    const s = get();
    if (!s.username) return "Sign in first.";
    const today = new Date().toDateString();
    if (price === 0 && s.lastCrate === today) return "Daily box already opened.";
    if (s.gems < price) return "Not enough Gems.";
    const reward = 15 + Math.floor(Math.random() * 40);
    const next = {
      ...slice(s),
      gems: s.gems - price + reward,
      lastCrate: price === 0 ? today : s.lastCrate,
    };
    save(s.email ?? "", next);
    set(next);
    return `${id === "daily" ? "Daily box" : "Crate"} gave you ${reward} Gems.`;
  },
}));
