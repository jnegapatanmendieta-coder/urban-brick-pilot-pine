import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Settings, c as Gem, i as ShoppingBag, l as Gamepad2, n as UserRound, o as Search, s as House, t as Users } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { _ as Vector3, a as ConeGeometry, c as Fog, d as MeshBasicMaterial, f as MeshStandardMaterial, g as SphereGeometry, h as Scene, i as Color, l as Group, m as PerspectiveCamera, n as AmbientLight, o as CylinderGeometry, p as OctahedronGeometry, r as BoxGeometry, s as DirectionalLight, t as WebGLRenderer, u as Mesh } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Dslt30Br.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EXPERIENCES = [
	{
		id: "sky-obby",
		title: "Sky Obby Challenge",
		blurb: "Jump floating platforms and pocket gems.",
		category: "obby",
		playable: true,
		online: 128,
		art: "sky"
	},
	{
		id: "gem-rush",
		title: "Gem Rush",
		blurb: "A bright collectathon coming next.",
		category: "simulator",
		playable: false,
		online: 0,
		art: "gems"
	},
	{
		id: "haunted",
		title: "Lantern House",
		blurb: "A short, mild haunted walk.",
		category: "horror",
		playable: false,
		online: 0,
		art: "haunt"
	},
	{
		id: "island",
		title: "Palm Harbor",
		blurb: "Explore a sunny island.",
		category: "adventure",
		playable: false,
		online: 0,
		art: "island"
	},
	{
		id: "cafe",
		title: "Corner Cafe",
		blurb: "Serve drinks and decorate.",
		category: "roleplay",
		playable: false,
		online: 0,
		art: "cafe"
	},
	{
		id: "woods",
		title: "Pine Night",
		blurb: "Camp, gather, and stay warm.",
		category: "survival",
		playable: false,
		online: 0,
		art: "woods"
	},
	{
		id: "tower",
		title: "Speed Tower",
		blurb: "Race a stacked obstacle course.",
		category: "obby",
		playable: false,
		online: 0,
		art: "tower"
	},
	{
		id: "pets",
		title: "Hatch Meadow",
		blurb: "Meet small fantasy pets.",
		category: "simulator",
		playable: false,
		online: 0,
		art: "pets"
	}
];
var CATEGORIES = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "obby",
		label: "Obby"
	},
	{
		id: "adventure",
		label: "Adventure"
	},
	{
		id: "roleplay",
		label: "Roleplay"
	},
	{
		id: "horror",
		label: "Horror"
	},
	{
		id: "simulator",
		label: "Simulator"
	},
	{
		id: "survival",
		label: "Survival"
	}
];
var SKINS = [
	"#f3d2b3",
	"#e0ac69",
	"#c68642",
	"#8d5524",
	"#5c3317",
	"#ffe4c8"
];
var HAIRS = [
	"none",
	"short",
	"spiky",
	"long",
	"afro"
];
var FACES = [
	"smile",
	"cool",
	"serious",
	"wink"
];
var SHIRTS = [
	{
		id: "blue",
		color: "#3b82f6",
		name: "Blue tee"
	},
	{
		id: "red",
		color: "#ef4444",
		name: "Red tee"
	},
	{
		id: "green",
		color: "#22c55e",
		name: "Green tee"
	},
	{
		id: "ink",
		color: "#1f2937",
		name: "Ink tee"
	},
	{
		id: "white",
		color: "#f8fafc",
		name: "White tee"
	}
];
var PANTS = [
	{
		id: "navy",
		color: "#1e293b",
		name: "Navy"
	},
	{
		id: "jeans",
		color: "#1d4ed8",
		name: "Jeans"
	},
	{
		id: "gray",
		color: "#4b5563",
		name: "Gray"
	},
	{
		id: "black",
		color: "#111827",
		name: "Black"
	}
];
var ACCESSORIES = [
	"none",
	"cap",
	"glasses",
	"crown"
];
var SHOP = [
	{
		id: "cap",
		name: "Sky cap",
		price: 75,
		kind: "accessory",
		value: "cap"
	},
	{
		id: "glasses",
		name: "Shades",
		price: 50,
		kind: "accessory",
		value: "glasses"
	},
	{
		id: "crown",
		name: "Gold crown",
		price: 250,
		kind: "accessory",
		value: "crown"
	},
	{
		id: "shirt-ink",
		name: "Ink tee",
		price: 40,
		kind: "shirt",
		value: "ink"
	},
	{
		id: "shirt-white",
		name: "White tee",
		price: 40,
		kind: "shirt",
		value: "white"
	},
	{
		id: "pants-jeans",
		name: "Blue jeans",
		price: 45,
		kind: "pants",
		value: "jeans"
	},
	{
		id: "face-cool",
		name: "Cool face",
		price: 30,
		kind: "face",
		value: "cool"
	},
	{
		id: "face-wink",
		name: "Wink face",
		price: 30,
		kind: "face",
		value: "wink"
	}
];
var KEY = "roboxio-v1";
var USERS = "roboxio-users";
var SESSION = "roboxio-session";
var defaultAvatar = () => ({
	skin: "#f3d2b3",
	hair: "short",
	face: "smile",
	shirt: "blue",
	pants: "navy",
	accessory: "none"
});
var emptyPersist = () => ({
	gems: 100,
	lastDaily: null,
	inventory: [],
	friends: [],
	chats: {},
	avatar: defaultAvatar(),
	reports: []
});
function loadUsers() {
	try {
		return JSON.parse(localStorage.getItem(USERS) || "[]");
	} catch {
		return [];
	}
}
function loadPersist(username) {
	try {
		const raw = localStorage.getItem(`${KEY}:${username}`);
		if (!raw) return emptyPersist();
		return {
			...emptyPersist(),
			...JSON.parse(raw)
		};
	} catch {
		return emptyPersist();
	}
}
function save(username, data) {
	localStorage.setItem(`${KEY}:${username}`, JSON.stringify(data));
}
function slice(s) {
	return {
		gems: s.gems,
		lastDaily: s.lastDaily,
		inventory: s.inventory,
		friends: s.friends,
		chats: s.chats,
		avatar: s.avatar,
		reports: s.reports
	};
}
var useRoboxio = create((set, get) => ({
	...emptyPersist(),
	ready: false,
	username: null,
	toast: null,
	view: "home",
	boot: () => {
		const username = localStorage.getItem(SESSION);
		if (!username) {
			set({
				ready: true,
				username: null
			});
			return;
		}
		set({
			ready: true,
			username,
			...loadPersist(username)
		});
	},
	register: (username, password) => {
		const name = username.trim();
		if (name.length < 3) return "Username needs at least 3 characters.";
		if (!/^[a-zA-Z0-9_]+$/.test(name)) return "Use letters, numbers, or underscores.";
		if (password.length < 4) return "Password needs at least 4 characters.";
		const users = loadUsers();
		if (users.some((u) => u.username.toLowerCase() === name.toLowerCase())) return "That username is taken on this browser.";
		users.push({
			username: name,
			password,
			joined: (/* @__PURE__ */ new Date()).toLocaleDateString()
		});
		localStorage.setItem(USERS, JSON.stringify(users));
		localStorage.setItem(SESSION, name);
		const data = emptyPersist();
		save(name, data);
		set({
			username: name,
			ready: true,
			...data,
			view: "home"
		});
		return null;
	},
	login: (username, password) => {
		const user = loadUsers().find((u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password);
		if (!user) return "Those details do not match an account on this browser.";
		localStorage.setItem(SESSION, user.username);
		set({
			username: user.username,
			...loadPersist(user.username),
			view: "home"
		});
		return null;
	},
	logout: () => {
		localStorage.removeItem(SESSION);
		set({
			username: null,
			...emptyPersist(),
			view: "home"
		});
	},
	setView: (view) => set({ view }),
	setToast: (toast) => set({ toast }),
	claimDaily: () => {
		const s = get();
		if (!s.username) return "Sign in first.";
		const today = (/* @__PURE__ */ new Date()).toDateString();
		if (s.lastDaily === today) return "Already claimed today.";
		const next = {
			...slice(s),
			gems: s.gems + 50,
			lastDaily: today
		};
		save(s.username, next);
		set(next);
		return "You received 50 Gems.";
	},
	buy: (id, price) => {
		const s = get();
		if (!s.username) return "Sign in first.";
		if (s.inventory.includes(id)) return "You already own that.";
		if (s.gems < price) return "Not enough Gems.";
		const next = {
			...slice(s),
			gems: s.gems - price,
			inventory: [...s.inventory, id]
		};
		save(s.username, next);
		set(next);
		return "Purchased.";
	},
	setAvatar: (patch) => {
		const s = get();
		if (!s.username) return;
		const avatar = {
			...s.avatar,
			...patch
		};
		const next = {
			...slice(s),
			avatar
		};
		save(s.username, next);
		set({ avatar });
	},
	addFriend: (name) => {
		const s = get();
		if (!s.username) return "Sign in first.";
		const friend = name.trim();
		if (friend.length < 3) return "Enter a username.";
		if (friend.toLowerCase() === s.username.toLowerCase()) return "You cannot add yourself.";
		if (s.friends.some((f) => f.toLowerCase() === friend.toLowerCase())) return "Already friends.";
		const next = {
			...slice(s),
			friends: [...s.friends, friend]
		};
		save(s.username, next);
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
				{
					from: "me",
					text: line
				},
				{
					from: "them",
					text: "Got it — see you in a game."
				}
			]
		};
		const next = {
			...slice(s),
			chats
		};
		save(s.username, next);
		set({ chats });
	},
	report: (target, reason) => {
		const s = get();
		if (!s.username) return;
		const reports = [...s.reports, `${target}: ${reason}`];
		const next = {
			...slice(s),
			reports
		};
		save(s.username, next);
		set({
			reports,
			toast: "Report saved on this device. Thank you."
		});
	},
	addGems: (n) => {
		const s = get();
		if (!s.username) return;
		const next = {
			...slice(s),
			gems: s.gems + n
		};
		save(s.username, next);
		set({ gems: next.gems });
	}
}));
var scenes = {
	sky: "from-sky-400 via-sky-300 to-indigo-200",
	gems: "from-cyan-300 via-sky-200 to-blue-300",
	haunt: "from-indigo-400 via-slate-500 to-violet-300",
	island: "from-amber-200 via-sky-300 to-emerald-300",
	cafe: "from-orange-200 via-amber-100 to-rose-200",
	woods: "from-emerald-700 via-emerald-500 to-slate-800",
	tower: "from-fuchsia-300 via-sky-300 to-amber-200",
	pets: "from-lime-200 via-emerald-200 to-yellow-100"
};
function GameArt({ art }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative h-28 overflow-hidden bg-gradient-to-br ${scenes[art]}`,
		children: [
			art === "sky" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-6 left-6 h-3 w-16 rounded-sm bg-white/80" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-12 left-16 h-3 w-12 rounded-sm bg-emerald-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-16 left-28 h-3 w-10 rounded-sm bg-pink-300" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-14 left-10 h-6 w-4 rounded-sm bg-primary" })
			] }),
			art === "gems" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-sm bg-primary shadow-md" }),
			art === "haunt" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 left-8 h-16 w-20 bg-slate-800/80" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-16 left-12 h-8 w-12 bg-slate-900/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-6 left-14 h-4 w-3 bg-amber-200" })
			] }),
			art === "island" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 h-10 w-full bg-amber-300/80" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-8 left-8 h-14 w-3 bg-emerald-700" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-14 left-4 h-8 w-12 rounded-full bg-emerald-500" })
			] }),
			art === "cafe" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-4 left-6 h-10 w-16 rounded-t-full bg-orange-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-4 left-24 h-8 w-6 rounded-sm bg-amber-800" })] }),
			art === "woods" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 h-8 w-full bg-emerald-900/50" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-6 left-8 h-16 w-4 bg-emerald-950" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-14 left-4 h-10 w-12 rounded-full bg-emerald-600" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-6 left-24 h-4 w-4 rounded-full bg-amber-300" })
			] }),
			art === "tower" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-2 left-10 h-3 w-20 bg-white/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-8 left-16 h-3 w-16 bg-fuchsia-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-14 left-20 h-3 w-12 bg-sky-500" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-20 left-24 h-3 w-10 bg-amber-300" })
			] }),
			art === "pets" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-6 left-8 h-8 w-8 rounded-full bg-yellow-300" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-8 left-20 h-10 w-8 rounded-full bg-pink-300" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-4 left-32 h-6 w-6 rounded-full bg-white" })
			] })
		]
	});
}
function AvatarStage({ avatar, className }) {
	const host = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = host.current;
		if (!el) return;
		const scene = new Scene();
		const camera = new PerspectiveCamera(38, 1, .1, 40);
		camera.position.set(0, 1.5, 4.4);
		camera.lookAt(0, 1.15, 0);
		const renderer = new WebGLRenderer({
			antialias: true,
			alpha: true
		});
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		el.appendChild(renderer.domElement);
		scene.add(new AmbientLight(16777215, .75));
		const key = new DirectionalLight(16777215, .9);
		key.position.set(3, 5, 4);
		scene.add(key);
		const group = new Group();
		const skin = new MeshStandardMaterial({
			color: avatar.skin,
			roughness: .7
		});
		const shirtColor = SHIRTS.find((s) => s.id === avatar.shirt)?.color ?? "#3b82f6";
		const pantsColor = PANTS.find((p) => p.id === avatar.pants)?.color ?? "#1e293b";
		const shirt = new MeshStandardMaterial({
			color: shirtColor,
			roughness: .6
		});
		const pants = new MeshStandardMaterial({
			color: pantsColor,
			roughness: .65
		});
		const shoe = new MeshStandardMaterial({
			color: "#222222",
			roughness: .5
		});
		const hairMat = new MeshStandardMaterial({
			color: "#2c1810",
			roughness: .8
		});
		const add = (geo, mat, x, y, z = 0) => {
			const mesh = new Mesh(geo, mat);
			mesh.position.set(x, y, z);
			group.add(mesh);
			return mesh;
		};
		add(new BoxGeometry(.7, .7, .7), skin, 0, 2.15);
		const eye = new MeshBasicMaterial({ color: "#222222" });
		add(new BoxGeometry(.12, avatar.face === "wink" ? .04 : .12, .04), eye, -.15, 2.22, .36);
		add(new BoxGeometry(.12, .12, .04), eye, .15, 2.22, .36);
		const mouthW = avatar.face === "cool" || avatar.face === "serious" ? .18 : .22;
		const mouthH = avatar.face === "cool" || avatar.face === "serious" ? .04 : .06;
		add(new BoxGeometry(mouthW, mouthH, .04), eye, 0, 2, .36);
		if (avatar.hair === "short") add(new BoxGeometry(.76, .22, .76), hairMat, 0, 2.5);
		if (avatar.hair === "long") {
			add(new BoxGeometry(.78, .24, .78), hairMat, 0, 2.5);
			add(new BoxGeometry(.62, .55, .22), hairMat, 0, 2.1, -.32);
		}
		if (avatar.hair === "spiky") for (let i = 0; i < 5; i++) {
			const spike = new Mesh(new ConeGeometry(.1, .32, 4), hairMat);
			spike.position.set((i - 2) * .14, 2.58, .05);
			group.add(spike);
		}
		if (avatar.hair === "afro") {
			const afro = new Mesh(new SphereGeometry(.52, 12, 12), hairMat);
			afro.position.y = 2.35;
			group.add(afro);
		}
		add(new BoxGeometry(.9, 1.05, .48), shirt, 0, 1.35);
		add(new BoxGeometry(.3, .9, .3), shirt, -.62, 1.32);
		add(new BoxGeometry(.3, .9, .3), shirt, .62, 1.32);
		add(new BoxGeometry(.26, .26, .26), skin, -.62, .78);
		add(new BoxGeometry(.26, .26, .26), skin, .62, .78);
		add(new BoxGeometry(.36, .95, .36), pants, -.22, .5);
		add(new BoxGeometry(.36, .95, .36), pants, .22, .5);
		add(new BoxGeometry(.36, .16, .48), shoe, -.22, .04, .04);
		add(new BoxGeometry(.36, .16, .48), shoe, .22, .04, .04);
		if (avatar.accessory === "cap") {
			const cloth = new MeshStandardMaterial({ color: "#0ea5e9" });
			add(new CylinderGeometry(.48, .48, .08, 16), cloth, 0, 2.5);
			add(new CylinderGeometry(.32, .36, .28, 16), cloth, 0, 2.68);
		}
		if (avatar.accessory === "glasses") {
			const g = new MeshStandardMaterial({
				color: "#111111",
				metalness: .6
			});
			add(new BoxGeometry(.26, .16, .06), g, -.16, 2.2, .38);
			add(new BoxGeometry(.26, .16, .06), g, .16, 2.2, .38);
		}
		if (avatar.accessory === "crown") {
			const gold = new MeshStandardMaterial({
				color: "#f5c542",
				metalness: .6,
				roughness: .3
			});
			add(new CylinderGeometry(.28, .38, .22, 5), gold, 0, 2.66);
		}
		scene.add(group);
		let frame = 0;
		const resize = () => {
			const w = el.clientWidth || 320;
			const h = el.clientHeight || 360;
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h, false);
			renderer.domElement.style.width = "100%";
			renderer.domElement.style.height = "100%";
		};
		resize();
		const ro = new ResizeObserver(resize);
		ro.observe(el);
		let alive = true;
		const loop = () => {
			if (!alive) return;
			frame = requestAnimationFrame(loop);
			group.rotation.y += .008;
			renderer.render(scene, camera);
		};
		loop();
		return () => {
			alive = false;
			cancelAnimationFrame(frame);
			ro.disconnect();
			renderer.dispose();
			el.removeChild(renderer.domElement);
		};
	}, [avatar]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: host,
		className: className ?? "h-full w-full"
	});
}
var layout = [
	{
		x: 0,
		y: 0,
		z: 0,
		w: 6,
		d: 6,
		c: 8843180
	},
	{
		x: 0,
		y: 1.4,
		z: -8,
		w: 3,
		d: 3,
		c: 6809849
	},
	{
		x: 3.5,
		y: 2.8,
		z: -14,
		w: 2.6,
		d: 2.6,
		c: 16361684
	},
	{
		x: -3,
		y: 4.2,
		z: -20,
		w: 3,
		d: 2.2,
		c: 8843180
	},
	{
		x: 2,
		y: 5.6,
		z: -26,
		w: 2.6,
		d: 2.6,
		c: 6809849
	},
	{
		x: -3.5,
		y: 7,
		z: -32,
		w: 3,
		d: 2.2,
		c: 16361684
	},
	{
		x: 0,
		y: 8.4,
		z: -38,
		w: 4,
		d: 3,
		c: 8843180
	},
	{
		x: 4,
		y: 9.8,
		z: -44,
		w: 2.6,
		d: 2.6,
		c: 6809849
	},
	{
		x: 0,
		y: 11.2,
		z: -52,
		w: 5,
		d: 4,
		c: 16498468
	}
];
function ObbyGame({ onExit }) {
	const canvasRef = (0, import_react.useRef)(null);
	const addGems = useRoboxio((s) => s.addGems);
	const hud = (0, import_react.useRef)({
		score: 0,
		gems: 0,
		status: "Reach the gold platform"
	});
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const renderer = new WebGLRenderer({
			canvas,
			antialias: true
		});
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		const scene = new Scene();
		scene.background = new Color(8900331);
		scene.fog = new Fog(8900331, 24, 70);
		const camera = new PerspectiveCamera(60, 1, .1, 200);
		scene.add(new AmbientLight(16777215, .75));
		const sun = new DirectionalLight(16774368, .9);
		sun.position.set(12, 24, 8);
		scene.add(sun);
		const platforms = [];
		for (const p of layout) {
			const mesh = new Mesh(new BoxGeometry(p.w, .5, p.d), new MeshStandardMaterial({
				color: p.c,
				roughness: .7
			}));
			mesh.position.set(p.x, p.y, p.z);
			scene.add(mesh);
			platforms.push({
				minX: p.x - p.w / 2,
				maxX: p.x + p.w / 2,
				minY: p.y - .25,
				maxY: p.y + .25,
				minZ: p.z - p.d / 2,
				maxZ: p.z + p.d / 2
			});
		}
		const flag = new Mesh(new BoxGeometry(.15, 2.4, .15), new MeshStandardMaterial({ color: 16096779 }));
		flag.position.set(0, 12.6, -52);
		scene.add(flag);
		const gems = [];
		layout.slice(1, -1).forEach((p) => {
			const mesh = new Mesh(new OctahedronGeometry(.32), new MeshStandardMaterial({
				color: 39400,
				emissive: 223649,
				roughness: .3
			}));
			mesh.position.set(p.x, p.y + 1.1, p.z);
			scene.add(mesh);
			gems.push({
				mesh,
				taken: false
			});
		});
		const body = new Mesh(new BoxGeometry(.7, 1.1, .45), new MeshStandardMaterial({ color: 3900150 }));
		const head = new Mesh(new BoxGeometry(.55, .55, .55), new MeshStandardMaterial({ color: 15979187 }));
		head.position.y = .85;
		const player = new Group();
		player.add(body, head);
		player.position.set(0, 2.2, 0);
		scene.add(player);
		const keys = /* @__PURE__ */ new Set();
		const onDown = (e) => {
			keys.add(e.code);
			if ([
				"Space",
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight"
			].includes(e.code)) e.preventDefault();
		};
		const onUp = (e) => keys.delete(e.code);
		const clear = () => keys.clear();
		window.addEventListener("keydown", onDown);
		window.addEventListener("keyup", onUp);
		window.addEventListener("blur", clear);
		const pos = player.position;
		const vel = {
			x: 0,
			y: 0,
			z: 0
		};
		let yaw = 0;
		let onGround = false;
		let won = false;
		let alive = true;
		const half = .35;
		const height = 1.7;
		const steerRef = { extra: /* @__PURE__ */ new Set() };
		window.__controlsTest = {
			getYaw: () => yaw,
			getSpeed: () => Math.hypot(vel.x, vel.z),
			getX: () => pos.x,
			getZ: () => pos.z,
			setKeys: (codes) => {
				steerRef.extra = new Set(codes);
			}
		};
		const held = (code) => keys.has(code) || steerRef.extra.has(code);
		let last = performance.now();
		let raf = 0;
		const resize = () => {
			const parent = canvas.parentElement;
			const w = parent?.clientWidth || window.innerWidth;
			const h = parent?.clientHeight || window.innerHeight;
			camera.aspect = w / Math.max(h, 1);
			camera.updateProjectionMatrix();
			renderer.setSize(w, h, false);
		};
		resize();
		window.addEventListener("resize", resize);
		const step = (dt) => {
			if (won) return;
			if (held("KeyQ") || held("ArrowLeft")) yaw += 1.8 * dt;
			if (held("KeyE") || held("ArrowRight")) yaw -= 1.8 * dt;
			const fx = -Math.sin(yaw);
			const fz = -Math.cos(yaw);
			const rx = Math.cos(yaw);
			const rz = -Math.sin(yaw);
			let ix = 0;
			let iz = 0;
			if (held("KeyW") || held("ArrowUp")) {
				ix += fx;
				iz += fz;
			}
			if (held("KeyS") || held("ArrowDown")) {
				ix -= fx;
				iz -= fz;
			}
			if (held("KeyD")) {
				ix += rx;
				iz += rz;
			}
			if (held("KeyA")) {
				ix -= rx;
				iz -= rz;
			}
			const len = Math.hypot(ix, iz) || 1;
			const speed = 7.2;
			vel.x = ix / len * (ix === 0 && iz === 0 ? 0 : speed);
			vel.z = iz / len * (ix === 0 && iz === 0 ? 0 : speed);
			if ((held("Space") || held("KeyJ")) && onGround) {
				vel.y = 11.5;
				onGround = false;
			}
			vel.y += -28 * dt;
			pos.x += vel.x * dt;
			pos.z += vel.z * dt;
			pos.y += vel.y * dt;
			onGround = false;
			const feet = pos.y - height / 2;
			for (const plat of platforms) if (pos.x + half > plat.minX && pos.x - half < plat.maxX && pos.z + half > plat.minZ && pos.z - half < plat.maxZ) {
				if (vel.y <= 0 && feet <= plat.maxY + .2 && feet >= plat.maxY - .7) {
					pos.y = plat.maxY + height / 2;
					vel.y = 0;
					onGround = true;
				}
			}
			if (ix !== 0 || iz !== 0) player.rotation.y = Math.atan2(ix, iz);
			for (const g of gems) {
				if (g.taken) continue;
				g.mesh.rotation.y += dt * 2;
				if (g.mesh.position.distanceTo(pos) < 1.15) {
					g.taken = true;
					g.mesh.visible = false;
					hud.current.gems += 1;
					hud.current.score += 10;
					addGems(5);
				}
			}
			const camDist = 8;
			const desired = new Vector3(pos.x - fx * camDist, pos.y + 4.2, pos.z - fz * camDist);
			camera.position.lerp(desired, 1 - Math.exp(-6 * dt));
			camera.lookAt(pos.x, pos.y + .6, pos.z);
			if (pos.y < -8) {
				pos.set(0, 2.4, 0);
				vel.x = vel.y = vel.z = 0;
				hud.current.status = "You fell. Try again.";
			}
			if (pos.z < -49 && pos.y > 10.5) {
				won = true;
				addGems(25);
				hud.current.status = "Finished. Bonus 25 Gems.";
			}
			const scoreEl = document.getElementById("obby-score");
			const gemEl = document.getElementById("obby-gems");
			const statusEl = document.getElementById("obby-status");
			if (scoreEl) scoreEl.textContent = String(hud.current.score);
			if (gemEl) gemEl.textContent = String(hud.current.gems * 5);
			if (statusEl) statusEl.textContent = hud.current.status;
		};
		const loop = (now) => {
			if (!alive) return;
			raf = requestAnimationFrame(loop);
			const dt = Math.min((now - last) / 1e3, .05);
			last = now;
			step(dt);
			renderer.render(scene, camera);
		};
		raf = requestAnimationFrame(loop);
		const pad = document.getElementById("obby-stick");
		let stickId = null;
		const onStick = (e) => {
			if (!pad) return;
			const rect = pad.getBoundingClientRect();
			const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
			const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
			steerRef.extra.delete("KeyW");
			steerRef.extra.delete("KeyA");
			steerRef.extra.delete("KeyS");
			steerRef.extra.delete("KeyD");
			if (dy < -.25) steerRef.extra.add("KeyW");
			if (dy > .25) steerRef.extra.add("KeyS");
			if (dx < -.25) steerRef.extra.add("KeyA");
			if (dx > .25) steerRef.extra.add("KeyD");
		};
		const stickDown = (e) => {
			stickId = e.pointerId;
			pad?.setPointerCapture(e.pointerId);
			onStick(e);
		};
		const stickUp = () => {
			stickId = null;
			[
				"KeyW",
				"KeyA",
				"KeyS",
				"KeyD"
			].forEach((k) => {
				if (!keys.has(k)) steerRef.extra.delete(k);
			});
		};
		pad?.addEventListener("pointerdown", stickDown);
		pad?.addEventListener("pointermove", (e) => {
			if (stickId === e.pointerId) onStick(e);
		});
		pad?.addEventListener("pointerup", stickUp);
		const jumpBtn = document.getElementById("obby-jump");
		const jumpDown = () => steerRef.extra.add("Space");
		const jumpUp = () => steerRef.extra.delete("Space");
		jumpBtn?.addEventListener("pointerdown", jumpDown);
		jumpBtn?.addEventListener("pointerup", jumpUp);
		jumpBtn?.addEventListener("pointerleave", jumpUp);
		return () => {
			alive = false;
			cancelAnimationFrame(raf);
			window.removeEventListener("keydown", onDown);
			window.removeEventListener("keyup", onUp);
			window.removeEventListener("blur", clear);
			window.removeEventListener("resize", resize);
			delete window.__controlsTest;
			renderer.dispose();
		};
	}, [addGems]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-40 bg-sky-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "h-full w-full touch-none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 bg-gradient-to-b from-fg/50 to-transparent p-4 text-surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onExit,
					className: "pointer-events-auto rounded-full bg-surface px-4 py-2 text-sm font-bold text-fg",
					children: "Exit"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right text-sm font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Score ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							id: "obby-score",
							children: "0"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"+",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								id: "obby-gems",
								children: "0"
							}),
							" Gems"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "obby-status",
							className: "font-semibold",
							children: "Reach the gold platform"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute left-4 top-24 hidden max-w-xs text-sm font-bold text-fg md:block",
				children: "WASD move, Q and E turn the camera, Space jumps. A moves left, D moves right."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-6 left-6 flex items-end gap-3 md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: "obby-stick",
					className: "h-28 w-28 rounded-full border border-surface/70 bg-fg/30"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				id: "obby-jump",
				type: "button",
				className: "absolute bottom-8 right-6 h-16 w-16 rounded-full bg-surface text-sm font-extrabold text-fg md:hidden",
				children: "Jump"
			})
		]
	});
}
var nav = [
	{
		id: "home",
		label: "Home",
		icon: House
	},
	{
		id: "games",
		label: "Games",
		icon: Gamepad2
	},
	{
		id: "avatar",
		label: "Avatar",
		icon: UserRound
	},
	{
		id: "shop",
		label: "Shop",
		icon: ShoppingBag
	},
	{
		id: "friends",
		label: "Friends",
		icon: Users
	},
	{
		id: "profile",
		label: "Profile",
		icon: Settings
	}
];
function RoboxioApp() {
	const store = useRoboxio();
	const [mode, setMode] = (0, import_react.useState)("login");
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("all");
	const [friendInput, setFriendInput] = (0, import_react.useState)("");
	const [activeFriend, setActiveFriend] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [reportOpen, setReportOpen] = (0, import_react.useState)(false);
	const [reportTarget, setReportTarget] = (0, import_react.useState)("");
	const [reportReason, setReportReason] = (0, import_react.useState)("Unwanted message");
	(0, import_react.useEffect)(() => {
		store.boot();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!store.toast) return;
		const t = window.setTimeout(() => store.setToast(null), 2400);
		return () => window.clearTimeout(t);
	}, [store.toast, store]);
	const games = (0, import_react.useMemo)(() => {
		return EXPERIENCES.filter((g) => {
			const catOk = cat === "all" || g.category === cat;
			const q = query.trim().toLowerCase();
			const qOk = !q || g.title.toLowerCase().includes(q) || g.blurb.toLowerCase().includes(q);
			return catOk && qOk;
		});
	}, [cat, query]);
	if (!store.ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-lg font-extrabold text-primary",
			children: "Roboxio"
		})
	});
	if (!store.username) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-bg px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "w-full max-w-md rounded-card bg-surface p-8 shadow-lg",
			onSubmit: (e) => {
				e.preventDefault();
				const msg = mode === "login" ? store.login(username, password) : store.register(username, password);
				setError(msg);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-extrabold text-fg",
					children: "Roboxio"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted",
					children: "A website for games, avatars, and private friend chat. Accounts stay in this browser."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-6 block text-sm font-bold",
					children: ["Username", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "mt-1 w-full rounded-xl border border-border bg-bg px-3 py-3",
						value: username,
						maxLength: 20,
						onChange: (e) => setUsername(e.target.value),
						autoComplete: "username"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block text-sm font-bold",
					children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						className: "mt-1 w-full rounded-xl border border-border bg-bg px-3 py-3",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						autoComplete: mode === "login" ? "current-password" : "new-password"
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm font-bold text-danger",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "mt-5 w-full rounded-xl bg-primary py-3 font-extrabold text-surface",
					children: mode === "login" ? "Log in" : "Create account"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-3 w-full text-sm font-bold text-primary",
					onClick: () => {
						setMode(mode === "login" ? "register" : "login");
						setError(null);
					},
					children: mode === "login" ? "Need an account? Create one" : "Already have an account? Log in"
				})
			]
		})
	});
	const claimed = store.lastDaily === (/* @__PURE__ */ new Date()).toDateString();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "fixed inset-y-0 left-0 z-20 flex w-16 flex-col items-center gap-2 border-r border-border bg-surface py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-2 grid h-10 w-10 place-items-center rounded-xl bg-primary font-extrabold text-surface",
					children: "R"
				}), nav.map((item) => {
					const Icon = item.icon;
					const active = store.view === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: item.label,
						"aria-label": item.label,
						onClick: () => store.setView(item.id),
						className: `grid h-11 w-11 place-items-center rounded-xl ${active ? "bg-primary-soft text-primary" : "text-muted"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 22 })
					}, item.id);
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-screen pl-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-border bg-surface px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-lg font-extrabold",
							onClick: () => store.setView("home"),
							children: "Roboxio"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative mx-auto hidden w-full max-w-md md:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								className: "absolute left-3 top-1/2 -translate-y-1/2 text-faint",
								size: 16
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (e) => {
									setQuery(e.target.value);
									store.setView("games");
								},
								placeholder: "Search experiences",
								className: "w-full rounded-full border border-transparent bg-bg py-2 pr-4 pl-9"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => store.setView("shop"),
							className: "ml-auto flex items-center gap-1 rounded-full bg-primary-soft px-3 py-1.5 font-extrabold text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, { size: 16 }), store.gems.toLocaleString()]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex items-center gap-2 rounded-full px-2 py-1",
							onClick: () => store.setView("profile"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-8 w-8 place-items-center rounded-full bg-primary text-sm font-extrabold text-surface",
								children: store.username.slice(0, 1).toUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden font-extrabold sm:inline",
								children: store.username
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "mx-auto max-w-6xl px-4 py-5",
					children: [
						store.view === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeView, {
							friends: store.friends,
							claimed,
							onClaim: () => store.setToast(store.claimDaily()),
							onAll: () => store.setView("games"),
							onPlay: (id) => {
								if (id === "sky-obby") store.setView("play");
								else store.setToast("That experience is not playable yet.");
							}
						}),
						store.view === "games" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl font-extrabold",
								children: "Experiences"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCat(c.id),
									className: `rounded-full px-3 py-1.5 text-sm font-bold ${cat === c.id ? "bg-primary text-surface" : "border border-border bg-surface text-muted"}`,
									children: c.label
								}, c.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameGrid, {
								items: games,
								onPlay: (id) => {
									if (id === "sky-obby") store.setView("play");
									else store.setToast("That experience is not playable yet.");
								}
							})
						] }),
						store.view === "avatar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarView, {
							avatar: store.avatar,
							onChange: store.setAvatar
						}),
						store.view === "shop" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl font-extrabold",
								children: "Avatar shop"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-extrabold text-primary",
								children: [store.gems.toLocaleString(), " Gems"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
							children: SHOP.map((item) => {
								const owned = store.inventory.includes(item.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-card border border-border bg-surface p-4 text-center shadow-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold",
											children: item.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm font-bold text-primary",
											children: owned ? "Owned" : `${item.price} Gems`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: owned,
											className: "mt-3 w-full rounded-xl bg-primary py-2 text-sm font-extrabold text-surface disabled:bg-success",
											onClick: () => {
												const msg = store.buy(item.id, item.price);
												store.setToast(msg);
												if (msg === "Purchased.") {
													if (item.kind === "accessory") store.setAvatar({ accessory: item.value });
													if (item.kind === "shirt") store.setAvatar({ shirt: item.value });
													if (item.kind === "pants") store.setAvatar({ pants: item.value });
													if (item.kind === "face") store.setAvatar({ face: item.value });
												}
											},
											children: owned ? "Owned" : "Buy"
										})
									]
								}, item.id);
							})
						})] }),
						store.view === "friends" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "grid gap-4 lg:grid-cols-[1fr_1.4fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-border bg-surface p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-xl font-extrabold",
										children: "Friends"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "Chat only after you add someone. There is no public game chat."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "mt-3 space-y-1",
										children: [store.friends.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "py-6 text-center text-muted",
											children: "No friends yet."
										}), store.friends.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActiveFriend(f),
											className: `flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left font-bold ${activeFriend === f ? "bg-primary-soft" : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "grid h-10 w-10 place-items-center rounded-xl bg-primary text-surface",
												children: f.slice(0, 1).toUpperCase()
											}), f]
										}) }, f))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										className: "mt-3 flex gap-2",
										onSubmit: (e) => {
											e.preventDefault();
											store.setToast(store.addFriend(friendInput));
											setFriendInput("");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: friendInput,
											onChange: (e) => setFriendInput(e.target.value),
											placeholder: "Username",
											className: "min-w-0 flex-1 rounded-xl border border-border bg-bg px-3 py-2"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "rounded-xl bg-primary px-4 font-extrabold text-surface",
											children: "Add"
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-border bg-surface p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-extrabold",
											children: activeFriend ? `Messages with ${activeFriend}` : "Private messages"
										}), activeFriend && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "text-sm font-bold text-danger",
											onClick: () => {
												setReportTarget(activeFriend);
												setReportOpen(true);
											},
											children: "Report"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 min-h-64 rounded-xl bg-bg p-3",
										children: [!activeFriend && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted",
											children: "Pick a friend to message."
										}), (store.chats[activeFriend ?? ""] ?? []).map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mb-2 max-w-[80%] rounded-xl px-3 py-2 text-sm font-semibold ${line.from === "me" ? "bg-primary text-surface" : "ml-auto bg-surface text-fg"}`,
											children: line.text
										}, `${line.text}-${i}`))]
									}),
									activeFriend && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										className: "mt-3 flex gap-2",
										onSubmit: (e) => {
											e.preventDefault();
											store.sendChat(activeFriend, draft);
											setDraft("");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft,
											onChange: (e) => setDraft(e.target.value),
											placeholder: "Message",
											className: "min-w-0 flex-1 rounded-xl border border-border bg-bg px-3 py-2"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "rounded-xl bg-primary px-4 font-extrabold text-surface",
											children: "Send"
										})]
									})
								]
							})]
						}),
						store.view === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex flex-col items-center gap-6 rounded-card border border-border bg-surface p-6 md:flex-row md:items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-72 w-full max-w-xs overflow-hidden rounded-card bg-primary-soft",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarStage, {
									avatar: store.avatar,
									className: "h-full w-full"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-3xl font-extrabold",
									children: store.username
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "mt-4 flex gap-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-sm text-muted",
										children: "Gems"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-2xl font-extrabold text-primary",
										children: store.gems
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-sm text-muted",
										children: "Friends"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-2xl font-extrabold text-primary",
										children: store.friends.length
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "rounded-xl border border-border px-4 py-2 font-bold",
										onClick: () => store.setView("avatar"),
										children: "Edit avatar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "rounded-xl border border-danger px-4 py-2 font-bold text-danger",
										onClick: store.logout,
										children: "Log out"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-md text-sm text-muted",
									children: "Public chat inside games is off. Report a friend from the Friends page if a message feels unsafe."
								})
							] })]
						})
					]
				})]
			}),
			store.view === "play" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ObbyGame, { onExit: () => store.setView("games") }),
			reportOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 grid place-items-center bg-fg/40 px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "w-full max-w-sm rounded-card bg-surface p-5",
					onSubmit: (e) => {
						e.preventDefault();
						store.report(reportTarget, reportReason);
						setReportOpen(false);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-lg font-extrabold",
							children: ["Report ", reportTarget]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "mt-3 w-full rounded-xl border border-border bg-bg px-3 py-2",
							value: reportReason,
							onChange: (e) => setReportReason(e.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Unwanted message" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Bullying" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Something else unsafe" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-xl px-3 py-2 font-bold",
								onClick: () => setReportOpen(false),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "rounded-xl bg-danger px-4 py-2 font-extrabold text-surface",
								children: "Send report"
							})]
						})
					]
				})
			}),
			store.toast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-border bg-surface px-4 py-2 font-bold shadow-lg",
				children: store.toast
			})
		]
	});
}
function HomeView({ friends, claimed, onClaim, onAll, onPlay }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-2 flex items-center justify-between",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-lg font-extrabold",
				children: [
					"Friends (",
					friends.length,
					")"
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 flex gap-3 overflow-x-auto pb-2",
			children: [friends.slice(0, 8).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-16 shrink-0 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary font-extrabold text-surface",
					children: f.slice(0, 1).toUpperCase()
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 truncate text-xs font-bold text-muted",
					children: f
				})]
			}, f)), friends.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Add friends from the Friends tab. Chat stays private."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 flex flex-col items-start justify-between gap-3 rounded-card border border-border bg-primary-soft p-4 sm:flex-row sm:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-extrabold",
				children: "Daily login bonus"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Come back each day for 50 free Gems."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: claimed,
				onClick: onClaim,
				className: "rounded-xl bg-primary px-4 py-2 font-extrabold text-surface disabled:opacity-60",
				children: claimed ? "Claimed" : "Claim 50 Gems"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-extrabold",
				children: "For you"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "text-sm font-bold text-muted",
				onClick: onAll,
				children: "See all"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameGrid, {
			items: EXPERIENCES,
			onPlay
		})
	] });
}
function GameGrid({ items, onPlay }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
		children: items.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onPlay(g.id),
			className: "overflow-hidden rounded-card bg-surface text-left shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameArt, { art: g.art }),
					g.playable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute top-2 left-2 rounded-md bg-primary px-2 py-0.5 text-xs font-extrabold text-surface",
						children: "Play"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute bottom-2 left-2 rounded-full bg-fg/70 px-2 py-0.5 text-xs font-bold text-surface",
						children: g.playable ? g.online : "Soon"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "truncate font-extrabold",
					children: g.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm text-muted",
					children: g.blurb
				})]
			})]
		}, g.id))
	});
}
function AvatarView({ avatar, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-[28rem] overflow-hidden rounded-card border border-border bg-primary-soft",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarStage, {
				avatar,
				className: "h-full w-full"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-card border border-border bg-surface p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-extrabold",
					children: "Customize avatar"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xs font-extrabold tracking-wide text-muted",
					children: "SKIN"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: SKINS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": `Skin ${c}`,
						onClick: () => onChange({ skin: c }),
						className: `h-10 w-10 rounded-full border-2 ${avatar.skin === c ? "border-primary" : "border-surface"}`,
						style: { background: c }
					}, c))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Hair",
					options: HAIRS,
					value: avatar.hair,
					onPick: (hair) => onChange({ hair })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Face",
					options: FACES,
					value: avatar.face,
					onPick: (face) => onChange({ face })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Shirt",
					options: SHIRTS.map((s) => s.id),
					value: avatar.shirt,
					onPick: (shirt) => onChange({ shirt })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Pants",
					options: PANTS.map((p) => p.id),
					value: avatar.pants,
					onPick: (pants) => onChange({ pants })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Accessory",
					options: ACCESSORIES,
					value: avatar.accessory,
					onPick: (accessory) => onChange({ accessory })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "Changes save automatically on this browser."
				})
			]
		})]
	});
}
function Choice({ label, options, value, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-extrabold tracking-wide text-muted",
			children: label.toUpperCase()
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 flex flex-wrap gap-2",
			children: options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onPick(opt),
				className: `rounded-xl px-3 py-2 text-sm font-bold capitalize ${value === opt ? "bg-primary-soft text-primary" : "bg-bg text-fg"}`,
				children: opt
			}, opt))
		})]
	});
}
var SplitComponent = RoboxioApp;
//#endregion
export { SplitComponent as component };
