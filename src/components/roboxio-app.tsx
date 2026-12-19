import { useEffect, useMemo, useRef, useState } from "react";
import {
  Backpack,
  Gamepad2,
  Gem,
  Hash,
  Home,
  MessageCircle,
  Newspaper,
  Search,
  Shield,
  ShoppingBag,
  Ticket,
  Trophy,
  UserRound,
  Users,
  Wrench,
} from "lucide-react";
import { ACCESSORIES, AVATAR_TABS, BUNDLES, CATEGORIES, CLANS, CRATES, EXPERIENCES, FACES, HAIRS, MISSIONS, PANTS, SHIRTS, SHOP, SKINS, TAGS, UPDATES, type Experience, type GameCategory } from "@/data/catalog";
import { useRoboxio, type AvatarConfig, type Gender } from "@/lib/roboxio-store";
import { GameArt } from "@/components/game-art";
import { BlockBust } from "@/components/block-bust";
import { AvatarStage } from "@/components/avatar-stage";
import { ObbyGame } from "@/components/obby-game";

const nav = [
  { id: "home" as const, label: "Home", icon: Home },
  { id: "avatar" as const, label: "Avatar", icon: UserRound },
  { id: "inventory" as const, label: "Inventory", icon: Backpack },
  { id: "shop" as const, label: "Shop", icon: ShoppingBag },
  { id: "pass" as const, label: "Battle pass", icon: Ticket },
  { id: "messages" as const, label: "Messages", icon: MessageCircle },
  { id: "friends" as const, label: "Friends", icon: Users },
  { id: "updates" as const, label: "News", icon: Newspaper },
  { id: "board" as const, label: "Leaderboard", icon: Trophy },
  { id: "create" as const, label: "Create", icon: Wrench },
  { id: "tags" as const, label: "Tags", icon: Hash },
  { id: "clans" as const, label: "Clans", icon: Shield },
  { id: "profile" as const, label: "Profile", icon: Gamepad2 },
];

export function RoboxioApp() {
  const store = useRoboxio();
  const [mode, setMode] = useState<"pick" | "login" | "email" | "age" | "who">("pick");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<"all" | GameCategory>("all");
  const [friendInput, setFriendInput] = useState("");
  const [activeFriend, setActiveFriend] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const [reportTarget, setReportTarget] = useState("");
  const [reportReason, setReportReason] = useState("Unwanted message");
  const [shopTab, setShopTab] = useState<"items" | "bundles" | "wheels" | "boxes">("bundles");
  const [avatarTab, setAvatarTab] = useState<(typeof AVATAR_TABS)[number]>("All");
  const [picked, setPicked] = useState<Experience | null>(null);
  const [portal, setPortal] = useState<{ url: string; title: string } | null>(null);
  const portalLoads = useRef(0);
  const portalOpened = useRef(0);
  const [shown, setShown] = useState(48);

  useEffect(() => {
    store.boot();
    // boot once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!portal) return;
    const onMessage = (event: MessageEvent) => {
      const raw = typeof event.data === "string" ? event.data : JSON.stringify(event.data ?? "");
      if (/leave|exit game|close-game|"exit"/i.test(raw)) closePortal();
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [portal]);

  useEffect(() => {
    if (!store.toast) return;
    const t = window.setTimeout(() => store.setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [store.toast, store]);

  const games = useMemo(() => {
    return EXPERIENCES.filter((g) => {
      const catOk = cat === "all" || g.category === cat;
      const q = query.trim().toLowerCase();
      const qOk = !q || g.title.toLowerCase().includes(q) || g.blurb.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [cat, query]);

  const play = (id: string) => {
    const game = EXPERIENCES.find((item) => item.id === id);
    if (!game) return;
    if (game.slug) {
      setPicked(game);
      return;
    }
    if (game.playable) store.setView("play");
  };

  const openPortal = (url: string, title: string) => {
    portalLoads.current = 0;
    portalOpened.current = Date.now();
    setPortal({ url, title });
  };

  const closePortal = () => {
    portalLoads.current = 0;
    setPortal(null);
    setPicked(null);
    store.setView("home");
  };

  if (!store.ready) {
    return (
      <main className="grid min-h-screen place-items-center bg-bg text-fg">
        <img src="/vexora-logo.jpg" alt="Vexora" className="h-16 w-16 rounded-2xl" />
      </main>
    );
  }

  if (!store.username) {
    const genders: { id: Gender; label: string }[] = [
      { id: "girl", label: "Girl" },
      { id: "boy", label: "Boy" },
      { id: "unspecified", label: "Rather not say" },
    ];
    const finish = (chosen: Gender) => {
      const years = Number(age);
      const msg = store.register(email, password, years, chosen);
      setError(msg);
    };
    return (
      <main className="min-h-screen bg-bg text-fg">
        {mode === "pick" ? (
          <Welcome
            onLogin={() => {
              setMode("login");
              setError(null);
            }}
            onSignup={() => {
              setMode("email");
              setError(null);
            }}
          />
        ) : (
          <div className="grid min-h-screen place-items-center px-4 py-10">
            <div className="w-full max-w-md rounded-card bg-surface p-8 shadow-lg">
              <img src="/vexora-logo.jpg" alt="" className="h-16 w-16 rounded-2xl" />
              <h1 className="mt-4 text-3xl font-extrabold">Vexora</h1>
              {mode === "login" && (
            <form
              className="mt-4"
              onSubmit={(e) => {
                e.preventDefault();
                setError(store.login(email, password));
              }}
            >
              <p className="text-muted">Use the email and password from your account.</p>
              <label className="mt-4 block text-sm font-bold">
                Email
                <input
                  type="email"
                  required
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-3"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </label>
              <label className="mt-3 block text-sm font-bold">
                Password
                <input
                  type="password"
                  required
                  minLength={8}
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-3"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </label>
              {error && <p className="mt-3 text-sm font-bold text-danger">{error}</p>}
              <button type="submit" className="mt-5 w-full rounded-xl bg-primary py-3 font-extrabold text-surface">
                Log in
              </button>
              <button type="button" className="mt-3 w-full text-sm font-bold text-primary" onClick={() => { setMode("pick"); setError(null); }}>
                Back
              </button>
            </form>
          )}
          {mode === "email" && (
            <form
              className="mt-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                  setError("Enter an email like name@email.com.");
                  return;
                }
                if (password.length < 8) {
                  setError("Password needs at least 8 characters.");
                  return;
                }
                setError(null);
                setMode("age");
              }}
            >
              <p className="text-muted">Start with your email and a password. Password needs at least 8 characters.</p>
              <label className="mt-4 block text-sm font-bold">
                Email
                <input
                  type="email"
                  required
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-3"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </label>
              <label className="mt-3 block text-sm font-bold">
                Password
                <input
                  type="password"
                  required
                  minLength={8}
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-3"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </label>
              {error && <p className="mt-3 text-sm font-bold text-danger">{error}</p>}
              <button type="submit" className="mt-5 w-full rounded-xl bg-primary py-3 font-extrabold text-surface">
                Next
              </button>
              <button type="button" className="mt-3 w-full text-sm font-bold text-primary" onClick={() => { setMode("pick"); setError(null); }}>
                Back
              </button>
            </form>
          )}
          {mode === "age" && (
            <form
              className="mt-4"
              onSubmit={(e) => {
                e.preventDefault();
                const years = Number(age);
                if (!Number.isInteger(years) || years < 1 || years > 120) {
                  setError("Enter your age as a whole number.");
                  return;
                }
                setError(null);
                setMode("who");
              }}
            >
              <p className="text-muted">How old are you?</p>
              <label className="mt-4 block text-sm font-bold">
                Age
                <input
                  type="number"
                  required
                  min={1}
                  max={120}
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl border border-border bg-bg px-3 py-3"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </label>
              {error && <p className="mt-3 text-sm font-bold text-danger">{error}</p>}
              <button type="submit" className="mt-5 w-full rounded-xl bg-primary py-3 font-extrabold text-surface">
                Next
              </button>
              <button type="button" className="mt-3 w-full text-sm font-bold text-primary" onClick={() => { setMode("email"); setError(null); }}>
                Back
              </button>
            </form>
          )}
          {mode === "who" && (
            <div className="mt-4">
              <p className="text-muted">Are you a girl, a boy, or would you rather not say?</p>
              <div className="mt-4 flex flex-col gap-2">
                {genders.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => finish(option.id)}
                    className="rounded-xl bg-bg py-3 font-extrabold text-fg"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              {error && <p className="mt-3 text-sm font-bold text-danger">{error}</p>}
              <button type="button" className="mt-3 w-full text-sm font-bold text-primary" onClick={() => { setMode("age"); setError(null); }}>
                Back
              </button>
            </div>
          )}
            </div>
          </div>
        )}
      </main>
    );
  }

  const claimed = store.lastDaily === new Date().toDateString();

  return (
    <div className="min-h-screen bg-bg text-fg">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-16 flex-col items-center gap-1 overflow-y-auto border-r border-border bg-surface py-3">
        <img src="/vexora-logo.jpg" alt="Vexora" className="mb-2 h-10 w-10 rounded-xl object-cover" />
        {nav.map((item) => {
          const Icon = item.icon;
          const active = store.view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              title={item.label}
              aria-label={item.label}
              onClick={() => {
                if (item.id === "avatar") {
                  openPortal("https://bloxity.io/avatar", "Avatar");
                  return;
                }
                if (item.id === "friends") {
                  openPortal("https://bloxity.io/friends", "Friends");
                  return;
                }
                store.setView(item.id);
              }}
              className={`grid h-11 w-11 place-items-center rounded-xl ${active ? "bg-primary-soft text-primary" : "text-muted"}`}
            >
              <Icon size={22} />
            </button>
          );
        })}
      </aside>

      <div className="min-h-screen pl-16">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-border bg-surface px-4">
          <button type="button" className="flex items-center gap-2 text-lg font-extrabold" onClick={() => store.setView("home")}>
            <img src="/vexora-logo.jpg" alt="" className="h-8 w-8 rounded-lg object-cover" />
            Vexora
          </button>
          <button type="button" className="hidden items-center gap-1 text-sm font-extrabold text-primary sm:flex" onClick={() => store.setView("shop")}>
            <Gem size={16} />
            Gems
          </button>
          <label className="relative min-w-0 flex-1">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-faint" size={16} />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShown(48);
                if (store.view !== "home" && store.view !== "games") store.setView("home");
              }}
              placeholder="Search"
              className="w-full rounded-full border border-transparent bg-bg py-2 pr-4 pl-9"
            />
          </label>
          <button
            type="button"
            onClick={() => store.setView("shop")}
            className="ml-auto flex items-center gap-1 rounded-full bg-primary-soft px-3 py-1.5 font-extrabold text-primary"
          >
            <Gem size={16} />
            {store.gems.toLocaleString()}
          </button>
          <button type="button" className="flex items-center gap-2 rounded-full px-2 py-1" onClick={() => store.setView("profile")}>
            <BlockBust avatar={store.avatar} size={32} />
            <span className="hidden font-bold sm:inline">{store.username}</span>
          </button>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-5">
          {store.view === "home" && !query.trim() && (
            <HomeView
              onAll={() => store.setView("games")}
              onPlay={play}
              onFriends={() => openPortal("https://bloxity.io/friends", "Friends")}
            />
          )}
          {(store.view === "games" || (store.view === "home" && query.trim())) && (
            <section>
              <h1 className="text-2xl font-extrabold">{query.trim() ? "Search" : "All games"}</h1>
              <p className="text-sm text-muted">{games.length} games</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCat(c.id)}
                    className={`rounded-full px-3 py-1.5 text-sm font-bold ${cat === c.id ? "bg-primary text-surface" : "border border-border bg-surface text-muted"}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <GameGrid items={games.slice(0, shown)} onPlay={play} />
              {shown < games.length && (
                <button type="button" className="mt-4 rounded-xl bg-primary px-4 py-2 font-extrabold text-white" onClick={() => setShown((n) => n + 48)}>
                  Show more
                </button>
              )}
            </section>
          )}
          {store.view === "avatar" && (
            <section className="rounded-card bg-surface p-6">
              <h1 className="text-2xl font-extrabold">Avatar</h1>
              <p className="mt-1 text-sm text-muted">Decorate your character in the avatar maker. Exit brings you back to the Vexora home screen.</p>
              <button type="button" className="mt-4 rounded-xl bg-primary px-4 py-2 font-extrabold text-white" onClick={() => openPortal("https://bloxity.io/avatar", "Avatar")}>
                Open avatar maker
              </button>
            </section>
          )}
          {store.view === "inventory" && (
            <section>
              <h1 className="text-2xl font-extrabold">Inventory</h1>
              <p className="text-sm text-muted">{store.inventory.length} items on this account</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {store.inventory.length === 0 && <p className="text-muted">Buy something in the shop and it shows up here.</p>}
                {SHOP.filter((item) => store.inventory.includes(item.id)).map((item) => (
                  <article key={item.id} className="rounded-xl border border-border bg-surface p-4 text-center">
                    <p className="font-extrabold">{item.name}</p>
                    <p className="text-sm text-muted">{item.kind}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
          {store.view === "shop" && (
            <section>
              <h1 className="text-2xl font-extrabold">Shop</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                {(["bundles", "items", "wheels", "boxes"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setShopTab(tab)}
                    className={`rounded-full px-3 py-1.5 text-sm font-bold capitalize ${shopTab === tab ? "bg-primary text-surface" : "bg-surface text-muted"}`}
                  >
                    {tab === "boxes" ? "Mystery boxes" : tab}
                  </button>
                ))}
              </div>
              {shopTab === "items" && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {SHOP.map((item) => {
                    const owned = store.inventory.includes(item.id);
                    return (
                      <article key={item.id} className="rounded-card border border-border bg-surface p-4 text-center shadow-sm">
                        <p className="font-extrabold">{item.name}</p>
                        <p className="mt-1 text-sm font-bold text-primary">{owned ? "Owned" : `${item.price} Gems`}</p>
                        <button
                          type="button"
                          disabled={owned}
                          className="mt-3 w-full rounded-xl bg-primary py-2 text-sm font-extrabold text-surface disabled:bg-success"
                          onClick={() => {
                            const msg = store.buy(item.id, item.price);
                            store.setToast(msg);
                            if (msg === "Purchased.") {
                              if (item.kind === "accessory") store.setAvatar({ accessory: item.value as AvatarConfig["accessory"] });
                              if (item.kind === "shirt") store.setAvatar({ shirt: item.value });
                              if (item.kind === "pants") store.setAvatar({ pants: item.value });
                              if (item.kind === "face") store.setAvatar({ face: item.value as AvatarConfig["face"] });
                            }
                          }}
                        >
                          {owned ? "Owned" : "Buy"}
                        </button>
                      </article>
                    );
                  })}
                </div>
              )}
              {shopTab === "bundles" && (
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {BUNDLES.map((bundle) => (
                    <article key={bundle.id} className="rounded-card border border-border bg-surface p-4">
                      <p className="text-xs font-bold text-primary">BUNDLE</p>
                      <h2 className="text-lg font-extrabold">{bundle.name}</h2>
                      <p className="text-sm text-muted">{bundle.detail}</p>
                      <p className="mt-2 font-extrabold">{bundle.price} Gems <span className="text-sm font-semibold text-faint line-through">{bundle.was}</span></p>
                      <button type="button" className="mt-3 w-full rounded-xl bg-primary py-2 font-extrabold text-surface" onClick={() => store.setToast(store.buy(bundle.id, bundle.price))}>
                        Buy
                      </button>
                    </article>
                  ))}
                </div>
              )}
              {shopTab === "wheels" && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <article className="rounded-card border border-border bg-surface p-4">
                    <h2 className="text-lg font-extrabold">Lucky Wheel</h2>
                    <p className="text-sm text-muted">Spin for a handful of Gems.</p>
                    <button type="button" className="mt-3 rounded-xl bg-primary px-4 py-2 font-extrabold text-surface" onClick={() => store.setToast(store.openCrate("wheel", 25))}>
                      Spin · 25 Gems
                    </button>
                  </article>
                  <article className="rounded-card border border-border bg-surface p-4">
                    <h2 className="text-lg font-extrabold">Gem Gamble</h2>
                    <p className="text-sm text-muted">A bigger spin. You can win more than you spend.</p>
                    <button type="button" className="mt-3 rounded-xl bg-primary px-4 py-2 font-extrabold text-surface" onClick={() => store.setToast(store.openCrate("gamble", 50))}>
                      Spin · 50 Gems
                    </button>
                  </article>
                </div>
              )}
              {shopTab === "boxes" && (
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {CRATES.map((crate) => (
                    <article key={crate.id} className="rounded-card border border-border bg-surface p-4">
                      <h2 className="text-lg font-extrabold">{crate.name}</h2>
                      <p className="text-sm text-muted">{crate.detail}</p>
                      <button type="button" className="mt-3 rounded-xl bg-primary px-4 py-2 font-extrabold text-surface" onClick={() => store.setToast(store.openCrate(crate.id, crate.price))}>
                        {crate.price === 0 ? "Open free" : `Open · ${crate.price} Gems`}
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}
          {store.view === "messages" && (
            <section className="rounded-card border border-border bg-surface p-4">
              <h1 className="text-2xl font-extrabold">Messages</h1>
              <p className="mt-1 text-sm text-muted">Only friends can message you. There is no public chat.</p>
              <button type="button" className="mt-4 rounded-xl bg-primary px-4 py-2 font-extrabold text-surface" onClick={() => store.setView("friends")}>
                Open friends
              </button>
            </section>
          )}
          {store.view === "pass" && (
            <section>
              <h1 className="text-2xl font-extrabold">Season 1 · Origins</h1>
              <p className="text-sm text-muted">Tier {Math.max(1, Math.floor(store.passXp / 100))} · {store.passXp} XP</p>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-primary-soft">
                <div className="h-full bg-primary" style={{ width: `${Math.min(100, store.passXp % 100)}%` }} />
              </div>
              <div className="mt-4 flex items-center justify-between rounded-card bg-surface p-4">
                <div>
                  <h2 className="font-extrabold">Daily check-in</h2>
                  <p className="text-sm text-muted">50 Gems for opening Vexora today.</p>
                </div>
                <button type="button" disabled={claimed} className="rounded-xl bg-primary px-4 py-2 font-extrabold text-surface disabled:opacity-60" onClick={() => store.setToast(store.claimDaily())}>
                  {claimed ? "Claimed" : "Claim"}
                </button>
              </div>
              <div className="mt-3 grid gap-3">
                {MISSIONS.map((mission) => {
                  const done = store.missions.includes(mission.id);
                  return (
                    <article key={mission.id} className="flex items-center justify-between rounded-card border border-border bg-surface p-4">
                      <div>
                        <h2 className="font-extrabold">{mission.name}</h2>
                        <p className="text-sm text-muted">{mission.detail}</p>
                      </div>
                      <button type="button" disabled={done} className="rounded-xl bg-primary px-3 py-2 text-sm font-extrabold text-surface disabled:opacity-60" onClick={() => store.setToast(store.claimMission(mission.id, mission.xp, mission.gems))}>
                        {done ? "Done" : `+${mission.xp} XP`}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
          {store.view === "updates" && (
            <section>
              <h1 className="text-2xl font-extrabold">News & announcements</h1>
              <div className="mt-4 grid gap-3">
                {UPDATES.map((post) => (
                  <article key={post.id} className="rounded-card border border-border bg-surface p-4">
                    <h2 className="font-extrabold">{post.title}</h2>
                    <p className="mt-1 text-sm text-muted">{post.body}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
          {store.view === "board" && (
            <section>
              <h1 className="text-2xl font-extrabold">Hall of legends</h1>
              <ol className="mt-4 space-y-2">
                {[{ name: store.username ?? "You", gems: store.gems }, { name: "Nova", gems: 2400 }, { name: "Harbor", gems: 1800 }, { name: "Pixel", gems: 960 }]
                  .sort((a, b) => b.gems - a.gems)
                  .map((row, i) => (
                    <li key={row.name} className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 font-bold">
                      <span>{i + 1}. {row.name}</span>
                      <span className="text-primary">{row.gems.toLocaleString()} Gems</span>
                    </li>
                  ))}
              </ol>
            </section>
          )}
          {store.view === "create" && (
            <section>
              <h1 className="text-2xl font-extrabold">My games</h1>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <article className="rounded-card border border-border bg-surface p-4">
                  <h2 className="font-extrabold">Sky Obby Challenge</h2>
                  <p className="text-sm text-muted">Live on this account. This is the game people can play.</p>
                  <button type="button" className="mt-3 rounded-xl bg-primary px-4 py-2 font-extrabold text-surface" onClick={() => play("sky-obby")}>Play</button>
                </article>
                <article className="rounded-card border border-dashed border-border bg-surface p-4 text-muted">
                  <h2 className="font-extrabold text-fg">Analytics</h2>
                  <p className="text-sm">No other live games yet.</p>
                </article>
              </div>
            </section>
          )}
          {store.view === "tags" && (
            <section>
              <h1 className="text-2xl font-extrabold">Game tags</h1>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {TAGS.map((tag) => (
                  <button key={tag.name} type="button" className="rounded-card border border-border bg-surface p-4 text-left" onClick={() => { setCat(tag.name.toLowerCase() as GameCategory); store.setView("games"); }}>
                    <p className="font-extrabold">{tag.name}</p>
                    <p className="text-sm text-muted">{tag.count} games</p>
                  </button>
                ))}
              </div>
            </section>
          )}
          {store.view === "clans" && (
            <section>
              <h1 className="text-2xl font-extrabold">Clans</h1>
              <p className="text-sm text-muted">{store.clan ? `You are in ${store.clan}.` : "Pick a clan. This stays on your account."}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {CLANS.map((clan) => (
                  <article key={clan.tag} className="flex items-center justify-between rounded-card border border-border bg-surface p-4">
                    <div>
                      <h2 className="font-extrabold">{clan.name}</h2>
                      <p className="text-sm text-muted">{clan.tag} · {clan.members.toLocaleString()} members</p>
                    </div>
                    <button type="button" className="rounded-xl bg-primary px-3 py-2 text-sm font-extrabold text-surface" onClick={() => { store.joinClan(clan.tag); store.setToast(`Joined ${clan.name}.`); }}>
                      {store.clan === clan.tag ? "Joined" : "Join"}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}
          {store.view === "friends" && (
            <section className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
              <div className="rounded-card border border-border bg-surface p-4">
                <h1 className="text-xl font-extrabold">Friends</h1>
                <p className="text-sm text-muted">Chat only after you add someone. There is no public game chat.</p>
                <ul className="mt-3 space-y-1">
                  {store.friends.length === 0 && <li className="py-6 text-center text-muted">No friends yet.</li>}
                  {store.friends.map((f) => (
                    <li key={f}>
                      <button
                        type="button"
                        onClick={() => setActiveFriend(f)}
                        className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left font-bold ${activeFriend === f ? "bg-primary-soft" : ""}`}
                      >
                        <BlockBust name={f} size={40} />
                        {f}
                      </button>
                    </li>
                  ))}
                </ul>
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    store.setToast(store.addFriend(friendInput));
                    setFriendInput("");
                  }}
                >
                  <input
                    value={friendInput}
                    onChange={(e) => setFriendInput(e.target.value)}
                    placeholder="Username"
                    className="min-w-0 flex-1 rounded-xl border border-border bg-bg px-3 py-2"
                  />
                  <button type="submit" className="rounded-xl bg-primary px-4 font-extrabold text-surface">
                    Add
                  </button>
                </form>
              </div>
              <div className="rounded-card border border-border bg-surface p-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-extrabold">{activeFriend ? `Messages with ${activeFriend}` : "Private messages"}</h2>
                  {activeFriend && (
                    <button
                      type="button"
                      className="text-sm font-bold text-danger"
                      onClick={() => {
                        setReportTarget(activeFriend);
                        setReportOpen(true);
                      }}
                    >
                      Report
                    </button>
                  )}
                </div>
                <div className="mt-3 min-h-64 rounded-xl bg-bg p-3">
                  {!activeFriend && <p className="text-muted">Pick a friend to message.</p>}
                  {(store.chats[activeFriend ?? ""] ?? []).map((line, i) => (
                    <p
                      key={`${line.text}-${i}`}
                      className={`mb-2 max-w-[80%] rounded-xl px-3 py-2 text-sm font-semibold ${line.from === "me" ? "bg-primary text-surface" : "ml-auto bg-surface text-fg"}`}
                    >
                      {line.text}
                    </p>
                  ))}
                </div>
                {activeFriend && (
                  <form
                    className="mt-3 flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      store.sendChat(activeFriend, draft);
                      setDraft("");
                    }}
                  >
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Message"
                      className="min-w-0 flex-1 rounded-xl border border-border bg-bg px-3 py-2"
                    />
                    <button type="submit" className="rounded-xl bg-primary px-4 font-extrabold text-surface">
                      Send
                    </button>
                  </form>
                )}
              </div>
            </section>
          )}
          {store.view === "profile" && (
            <section className="flex flex-col items-center gap-6 rounded-card border border-border bg-surface p-6 md:flex-row md:items-start">
              <div className="h-72 w-full max-w-xs overflow-hidden rounded-card bg-primary-soft">
                <AvatarStage avatar={store.avatar} className="h-full w-full" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold">{store.username}</h1>
                <p className="mt-1 text-sm text-muted">{store.email}</p>
                <p className="text-sm text-muted">
                  {store.gender === "boy" ? "Boy" : store.gender === "unspecified" ? "Rather not say" : "Girl"}
                  {store.age != null ? ` · ${store.age}` : ""}
                </p>
                <dl className="mt-4 flex gap-8">
                  <div>
                    <dt className="text-sm text-muted">Gems</dt>
                    <dd className="text-2xl font-extrabold text-primary">{store.gems}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">Friends</dt>
                    <dd className="text-2xl font-extrabold text-primary">{store.friends.length}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button type="button" className="rounded-xl border border-border px-4 py-2 font-bold" onClick={() => openPortal("https://bloxity.io/avatar", "Avatar")}>
                    Edit avatar
                  </button>
                  <button type="button" className="rounded-xl border border-danger px-4 py-2 font-bold text-danger" onClick={store.logout}>
                    Log out
                  </button>
                </div>
                <p className="mt-4 max-w-md text-sm text-muted">
                  Public chat inside games is off. Report a friend from the Friends page if a message feels unsafe.
                </p>
              </div>
            </section>
          )}
        </main>
      </div>

      {store.view === "play" && <ObbyGame onExit={() => store.setView("games")} />}

      {picked && !portal && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/45 px-4">
          <div className="w-full max-w-md rounded-3xl bg-surface p-5 shadow-2xl">
            <button type="button" className="rounded-full bg-bg px-4 py-2 text-sm font-bold" onClick={() => setPicked(null)}>
              Back
            </button>
            <img src={picked.thumb} alt="" className="mx-auto mt-4 h-44 w-44 rounded-2xl object-cover shadow-md" />
            <h2 className="mt-4 text-center text-2xl font-extrabold">{picked.title}</h2>
            <button
              type="button"
              aria-label="Play"
              className="mx-auto mt-5 flex h-16 w-44 items-center justify-center rounded-2xl bg-[#22c55e] shadow-md"
              onClick={() => picked.slug && openPortal(`https://bloxity.io/g/${picked.slug}`, picked.title)}
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 fill-white" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {portal && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black">
          <div className="flex items-center gap-3 bg-surface px-3 py-2">
            <button type="button" className="rounded-full bg-bg px-4 py-2 text-sm font-extrabold" onClick={closePortal}>
              Exit
            </button>
            <p className="truncate text-sm font-bold">{portal.title}</p>
          </div>
          <iframe
            key={portal.url}
            title={portal.title}
            src={portal.url}
            className="min-h-0 w-full flex-1 border-0"
            sandbox="allow-scripts allow-same-origin allow-forms allow-pointer-lock allow-popups allow-modals allow-downloads"
            allow="autoplay; gamepad; clipboard-write"
            onLoad={() => {
              portalLoads.current += 1;
              if (portalLoads.current > 1 && Date.now() - portalOpened.current > 4000) closePortal();
            }}
          />
        </div>
      )}

      {reportOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-fg/40 px-4">
          <form
            className="w-full max-w-sm rounded-card bg-surface p-5"
            onSubmit={(e) => {
              e.preventDefault();
              store.report(reportTarget, reportReason);
              setReportOpen(false);
            }}
          >
            <h2 className="text-lg font-extrabold">Report {reportTarget}</h2>
            <select
              className="mt-3 w-full rounded-xl border border-border bg-bg px-3 py-2"
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
            >
              <option>Unwanted message</option>
              <option>Bullying</option>
              <option>Something else unsafe</option>
            </select>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" className="rounded-xl px-3 py-2 font-bold" onClick={() => setReportOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="rounded-xl bg-danger px-4 py-2 font-extrabold text-surface">
                Send report
              </button>
            </div>
          </form>
        </div>
      )}

      {store.toast && (
        <p className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-border bg-surface px-4 py-2 font-bold shadow-lg">
          {store.toast}
        </p>
      )}
    </div>
  );
}

function HomeView({
  onAll,
  onPlay,
  onFriends,
}: {
  onAll: () => void;
  onPlay: (id: string) => void;
  onFriends: () => void;
}) {
  const rows = [
    { title: "For you", items: EXPERIENCES.filter((g) => g.row === "forYou") },
    { title: "Continue", items: EXPERIENCES.filter((g) => g.row === "continue") },
    { title: "New games", items: EXPERIENCES.filter((g) => g.row === "fresh") },
    { title: "Featured games", items: EXPERIENCES.filter((g) => g.row === "soon") },
    { title: "Try something new", items: EXPERIENCES.filter((g) => g.row === "action") },
    { title: "Top playing", items: [...EXPERIENCES].sort((a, b) => b.online - a.online).slice(0, 14) },
  ];
  return (
    <>
      <section className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Friends</h2>
          <button type="button" className="text-sm font-bold text-primary" onClick={onFriends}>
            See all
          </button>
        </div>
        <button type="button" onClick={onFriends} className="flex w-full items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-left shadow-sm">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-lg font-extrabold text-primary">+</span>
          <span>
            <span className="block font-extrabold">Your friends</span>
            <span className="block text-sm text-muted">Opens your friends. Exit brings you back home.</span>
          </span>
        </button>
      </section>
      {rows.map((row) => (
        <section key={row.title} className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-extrabold">{row.title}</h2>
            <button type="button" className="text-sm font-bold text-primary" onClick={onAll}>
              See all
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {row.items.map((g) => (
              <div key={`${row.title}-${g.id}`} className="w-36 shrink-0">
                <GameCard game={g} onPlay={onPlay} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function GameCard({ game, onPlay }: { game: Experience; onPlay: (id: string) => void }) {
  const [broken, setBroken] = useState(false);
  return (
    <button type="button" onClick={() => onPlay(game.id)} className="w-full text-left">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-primary-soft shadow-sm">
        {game.thumb && !broken ? (
          <img src={game.thumb} alt="" className="h-full w-full object-cover" onError={() => setBroken(true)} />
        ) : (
          <GameArt art={game.art} seed={game.seed} />
        )}
        <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-1.5 py-0.5 text-[11px] font-bold text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          {game.online}
        </span>
      </div>
      <h3 className="mt-1.5 truncate text-xs font-semibold">{game.title}</h3>
    </button>
  );
}

function GameGrid({ items, onPlay }: { items: typeof EXPERIENCES; onPlay: (id: string) => void }) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((g) => (
        <GameCard key={g.id} game={g} onPlay={onPlay} />
      ))}
    </div>
  );
}

function AvatarView({
  avatar,
  tab,
  onTab,
  onChange,
  onExit,
}: {
  avatar: AvatarConfig;
  tab: (typeof AVATAR_TABS)[number];
  onTab: (tab: (typeof AVATAR_TABS)[number]) => void;
  onChange: (patch: Partial<AvatarConfig>) => void;
  onExit: () => void;
}) {
  const show = (name: string) => tab === "All" || tab === name;
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="h-[28rem] overflow-hidden rounded-card border border-border bg-primary-soft">
        <AvatarStage avatar={avatar} className="h-full w-full" />
      </div>
      <div className="rounded-card border border-border bg-surface p-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-xl font-extrabold">Character maker</h1>
          <button type="button" className="rounded-full bg-bg px-4 py-2 text-sm font-extrabold" onClick={() => onExit()}>
            Exit
          </button>
        </div>
        <p className="text-sm text-muted">This is Vexora. Change your look, then go back home.</p>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {AVATAR_TABS.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => onTab(name)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-bold ${tab === name ? "bg-primary text-surface" : "bg-bg text-muted"}`}
            >
              {name}
            </button>
          ))}
        </div>
        {show("Skins") && (
          <>
            <p className="mt-4 text-xs font-extrabold tracking-wide text-muted">SKIN</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKINS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Skin ${c}`}
                  onClick={() => onChange({ skin: c })}
                  className={`h-10 w-10 rounded-full border-2 ${avatar.skin === c ? "border-primary" : "border-surface"}`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </>
        )}
        {show("Heads") && <Choice label="Hair" options={HAIRS} value={avatar.hair} onPick={(hair) => onChange({ hair })} />}
        {show("Heads") && <Choice label="Face" options={FACES} value={avatar.face} onPick={(face) => onChange({ face })} />}
        {(show("Torsos") || show("Arms")) && (
          <Choice label="Shirt" options={SHIRTS.map((s) => s.id)} value={avatar.shirt} onPick={(shirt) => onChange({ shirt })} />
        )}
        {show("Legs") && <Choice label="Pants" options={PANTS.map((p) => p.id)} value={avatar.pants} onPick={(pants) => onChange({ pants })} />}
        {show("Hats") && (
          <Choice label="Accessory" options={ACCESSORIES} value={avatar.accessory} onPick={(accessory) => onChange({ accessory })} />
        )}
        <p className="mt-4 text-sm text-muted">Changes save automatically on this browser.</p>
      </div>
    </section>
  );
}

function Choice<T extends string>({
  label,
  options,
  value,
  onPick,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onPick: (v: T) => void;
}) {
  return (
    <div className="mt-4">
      <p className="text-xs font-extrabold tracking-wide text-muted">{label.toUpperCase()}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onPick(opt)}
            className={`rounded-xl px-3 py-2 text-sm font-bold capitalize ${value === opt ? "bg-primary-soft text-primary" : "bg-bg text-fg"}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function Welcome({ onLogin, onSignup }: { onLogin: () => void; onSignup: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <img src="/vexora-logo.jpg" alt="" className="h-20 w-20 rounded-2xl shadow-md" />
      <p className="mt-6 text-sm font-extrabold tracking-wide text-primary">VEXORA</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">A whole world of games, in your browser.</h1>
      <div className="mt-6 space-y-4 text-lg text-muted">
        <p>
          Vexora is a game platform you open and play. No download, no install. The home screen is a shelf of games you can scroll, search, and jump into, from obbies and simulators to roleplay, horror, and adventure.
        </p>
        <p>
          Your character is yours. Open the avatar maker, change how you look, and wear it across the games you play. Gems are the coins you earn from daily rewards and spend in the shop.
        </p>
        <p>
          Chat stays with people you chose. You add a friend first. Strangers cannot message you, and there is no public chat inside a game. If something feels wrong, you can report it.
        </p>
        <p>
          One account keeps your name, your gems, your avatar, and your friends. Come back later, log in with the same email and password, and you are in the same place you left.
        </p>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <article className="rounded-2xl bg-surface p-4 shadow-sm">
          <h2 className="font-extrabold">Play right away</h2>
          <p className="mt-1 text-sm text-muted">Pick a game, hit the green play button, and you are in.</p>
        </article>
        <article className="rounded-2xl bg-surface p-4 shadow-sm">
          <h2 className="font-extrabold">Friends only</h2>
          <p className="mt-1 text-sm text-muted">Messages are private. Nobody you did not add can reach you.</p>
        </article>
        <article className="rounded-2xl bg-surface p-4 shadow-sm">
          <h2 className="font-extrabold">Leave anytime</h2>
          <p className="mt-1 text-sm text-muted">Exit a game or the avatar maker and you land back on the Vexora home screen.</p>
        </article>
      </div>
      <div className="mt-10 max-w-md">
        <h2 className="text-2xl font-extrabold">Log in</h2>
        <p className="mt-1 text-muted">Already have an account, or making one now.</p>
        <button type="button" className="mt-4 w-full rounded-xl bg-primary py-3 font-extrabold text-white" onClick={onLogin}>
          Log in
        </button>
        <button type="button" className="mt-3 w-full rounded-xl border border-primary py-3 font-extrabold text-primary" onClick={onSignup}>
          Sign up
        </button>
      </div>
    </div>
  );
}
