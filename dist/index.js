//#region node_modules/@vue/shared/dist/shared.esm-bundler.js
/* @__NO_SIDE_EFFECTS__ */
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), E = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, D = /-\w/g, O = E((e) => e.replace(D, (e) => e.slice(1).toUpperCase())), ee = /\B([A-Z])/g, k = E((e) => e.replace(ee, "-$1").toLowerCase()), te = E((e) => e.charAt(0).toUpperCase() + e.slice(1)), ne = E((e) => e ? `on${te(e)}` : ""), A = (e, t) => !Object.is(e, t), re = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, j = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ie = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ae = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, oe, se = () => oe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ce(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? fe(r) : ce(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	} else if (g(e) || v(e)) return e;
}
var le = /;(?![^(]*\))/g, ue = /:([^]+)/, de = /\/\*[^]*?\*\//g;
function fe(e) {
	let t = {};
	return e.replace(de, "").split(le).forEach((e) => {
		if (e) {
			let n = e.split(ue);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function M(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = M(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var pe = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", me = /* @__PURE__ */ e(pe);
pe + "";
function he(e) {
	return !!e || e === "";
}
function ge(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = _e(e[r], t[r]);
	return n;
}
function _e(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = _(e), r = _(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? ge(e, t) : !1;
	if (n = v(e), r = v(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !_e(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function ve(e, t) {
	return e.findIndex((e) => _e(e, t));
}
var ye = (e) => !!(e && e.__v_isRef === !0), N = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ye(e) ? N(e.value) : JSON.stringify(e, be, 2) : String(e), be = (e, t) => ye(t) ? be(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[xe(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => xe(e)) } : _(t) ? xe(t) : v(t) && !d(t) && !C(t) ? String(t) : t, xe = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, Se, Ce = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = Se, !e && Se && (this.index = (Se.scopes ||= []).push(this) - 1);
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].pause();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].resume();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = Se;
			try {
				return Se = this, e();
			} finally {
				Se = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Se, Se = this);
	}
	off() {
		this._on > 0 && --this._on === 0 && (Se = this.prevScope, this.prevScope = void 0);
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function we() {
	return Se;
}
var P, Te = /* @__PURE__ */ new WeakSet(), Ee = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Se && Se.active && Se.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Te.has(this) && (Te.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ae(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ue(this), Ne(this);
		let e = P, t = ze;
		P = this, ze = !0;
		try {
			return this.fn();
		} finally {
			Pe(this), P = e, ze = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Le(e);
			this.deps = this.depsTail = void 0, Ue(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Te.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Fe(this) && this.run();
	}
	get dirty() {
		return Fe(this);
	}
}, De = 0, Oe, ke;
function Ae(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = ke, ke = e;
		return;
	}
	e.next = Oe, Oe = e;
}
function je() {
	De++;
}
function Me() {
	if (--De > 0) return;
	if (ke) {
		let e = ke;
		for (ke = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Oe;) {
		let t = Oe;
		for (Oe = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ne(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Pe(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Le(r), Re(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Fe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ie(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ie(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === We) || (e.globalVersion = We, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Fe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = P, r = ze;
	P = e, ze = !0;
	try {
		Ne(e);
		let n = e.fn(e._value);
		(t.version === 0 || A(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		P = n, ze = r, Pe(e), e.flags &= -3;
	}
}
function Le(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Le(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Re(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ze = !0, Be = [];
function Ve() {
	Be.push(ze), ze = !1;
}
function He() {
	let e = Be.pop();
	ze = e === void 0 ? !0 : e;
}
function Ue(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = P;
		P = void 0;
		try {
			t();
		} finally {
			P = e;
		}
	}
}
var We = 0, Ge = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Ke = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!P || !ze || P === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== P) t = this.activeLink = new Ge(P, this), P.deps ? (t.prevDep = P.depsTail, P.depsTail.nextDep = t, P.depsTail = t) : P.deps = P.depsTail = t, qe(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = P.depsTail, t.nextDep = void 0, P.depsTail.nextDep = t, P.depsTail = t, P.deps === t && (P.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, We++, this.notify(e);
	}
	notify(e) {
		je();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Me();
		}
	}
};
function qe(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) qe(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Je = /* @__PURE__ */ new WeakMap(), Ye = /* @__PURE__ */ Symbol(""), Xe = /* @__PURE__ */ Symbol(""), Ze = /* @__PURE__ */ Symbol("");
function F(e, t, n) {
	if (ze && P) {
		let t = Je.get(e);
		t || Je.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Ke()), r.map = t, r.key = n), r.track();
	}
}
function Qe(e, t, n, r, i, a) {
	let o = Je.get(e);
	if (!o) {
		We++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (je(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Ze || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Ze)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Ye)), f(e) && s(o.get(Xe)));
				break;
			case "delete":
				i || (s(o.get(Ye)), f(e) && s(o.get(Xe)));
				break;
			case "set":
				f(e) && s(o.get(Ye));
				break;
		}
	}
	Me();
}
function $e(e) {
	let t = /* @__PURE__ */ I(e);
	return t === e ? t : (F(t, "iterate", Ze), /* @__PURE__ */ zt(e) ? t : t.map(Ht));
}
function et(e) {
	return F(e = /* @__PURE__ */ I(e), "iterate", Ze), e;
}
function tt(e, t) {
	return /* @__PURE__ */ Rt(e) ? Ut(/* @__PURE__ */ Lt(e) ? Ht(t) : t) : Ht(t);
}
var nt = {
	__proto__: null,
	[Symbol.iterator]() {
		return rt(this, Symbol.iterator, (e) => tt(this, e));
	},
	concat(...e) {
		return $e(this).concat(...e.map((e) => d(e) ? $e(e) : e));
	},
	entries() {
		return rt(this, "entries", (e) => (e[1] = tt(this, e[1]), e));
	},
	every(e, t) {
		return at(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return at(this, "filter", e, t, (e) => e.map((e) => tt(this, e)), arguments);
	},
	find(e, t) {
		return at(this, "find", e, t, (e) => tt(this, e), arguments);
	},
	findIndex(e, t) {
		return at(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return at(this, "findLast", e, t, (e) => tt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return at(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return at(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return st(this, "includes", e);
	},
	indexOf(...e) {
		return st(this, "indexOf", e);
	},
	join(e) {
		return $e(this).join(e);
	},
	lastIndexOf(...e) {
		return st(this, "lastIndexOf", e);
	},
	map(e, t) {
		return at(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ct(this, "pop");
	},
	push(...e) {
		return ct(this, "push", e);
	},
	reduce(e, ...t) {
		return ot(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ot(this, "reduceRight", e, t);
	},
	shift() {
		return ct(this, "shift");
	},
	some(e, t) {
		return at(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ct(this, "splice", e);
	},
	toReversed() {
		return $e(this).toReversed();
	},
	toSorted(e) {
		return $e(this).toSorted(e);
	},
	toSpliced(...e) {
		return $e(this).toSpliced(...e);
	},
	unshift(...e) {
		return ct(this, "unshift", e);
	},
	values() {
		return rt(this, "values", (e) => tt(this, e));
	}
};
function rt(e, t, n) {
	let r = et(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ zt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var it = Array.prototype;
function at(e, t, n, r, i, a) {
	let o = et(e), s = o !== e && !/* @__PURE__ */ zt(e), c = o[t];
	if (c !== it[t]) {
		let t = c.apply(e, a);
		return s ? Ht(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, tt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ot(e, t, n, r) {
	let i = et(e), a = i !== e && !/* @__PURE__ */ zt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = tt(e, t)), n.call(this, t, tt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? tt(e, c) : c;
}
function st(e, t, n) {
	let r = /* @__PURE__ */ I(e);
	F(r, "iterate", Ze);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Bt(n[0]) ? (n[0] = /* @__PURE__ */ I(n[0]), r[t](...n)) : i;
}
function ct(e, t, n = []) {
	Ve(), je();
	let r = (/* @__PURE__ */ I(e))[t].apply(e, n);
	return Me(), He(), r;
}
var lt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ut = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function dt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ I(this);
	return F(t, "has", e), t.hasOwnProperty(e);
}
var ft = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? At : kt : i ? Ot : Dt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = nt[t])) return e;
			if (t === "hasOwnProperty") return dt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ L(e) ? e : n);
		if ((_(t) ? ut.has(t) : lt(t)) || (r || F(e, "get", t), i)) return o;
		if (/* @__PURE__ */ L(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Ft(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Ft(o) : /* @__PURE__ */ Nt(o) : o;
	}
}, pt = class extends ft {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Rt(i);
			if (!/* @__PURE__ */ zt(n) && !/* @__PURE__ */ Rt(n) && (i = /* @__PURE__ */ I(i), n = /* @__PURE__ */ I(n)), !a && /* @__PURE__ */ L(i) && !/* @__PURE__ */ L(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ L(e) ? e : r);
		return e === /* @__PURE__ */ I(r) && (o ? A(n, i) && Qe(e, "set", t, n, i) : Qe(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Qe(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!_(t) || !ut.has(t)) && F(e, "has", t), n;
	}
	ownKeys(e) {
		return F(e, "iterate", d(e) ? "length" : Ye), Reflect.ownKeys(e);
	}
}, mt = class extends ft {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, ht = /* @__PURE__ */ new pt(), gt = /* @__PURE__ */ new mt(), _t = /* @__PURE__ */ new pt(!0), vt = (e) => e, yt = (e) => Reflect.getPrototypeOf(e);
function bt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ I(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? vt : t ? Ut : Ht;
		return !t && F(a, "iterate", l ? Xe : Ye), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function xt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function St(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ I(r), a = /* @__PURE__ */ I(n);
			e || (A(n, a) && F(i, "get", n), F(i, "get", a));
			let { has: o } = yt(i), s = t ? vt : e ? Ut : Ht;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && F(/* @__PURE__ */ I(t), "iterate", Ye), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ I(n), i = /* @__PURE__ */ I(t);
			return e || (A(t, i) && F(r, "has", t), F(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ I(a), s = t ? vt : e ? Ut : Ht;
			return !e && F(o, "iterate", Ye), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: xt("add"),
		set: xt("set"),
		delete: xt("delete"),
		clear: xt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ I(this), r = yt(n), i = /* @__PURE__ */ I(e), a = !t && !/* @__PURE__ */ zt(e) && !/* @__PURE__ */ Rt(e) ? i : e;
			return r.has.call(n, a) || A(e, a) && r.has.call(n, e) || A(i, a) && r.has.call(n, i) || (n.add(a), Qe(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ zt(n) && !/* @__PURE__ */ Rt(n) && (n = /* @__PURE__ */ I(n));
			let r = /* @__PURE__ */ I(this), { has: i, get: a } = yt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ I(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? A(n, s) && Qe(r, "set", e, n, s) : Qe(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ I(this), { has: n, get: r } = yt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ I(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Qe(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ I(this), t = e.size !== 0, n = e.clear();
			return t && Qe(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = bt(r, e, t);
	}), n;
}
function Ct(e, t) {
	let n = St(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var wt = { get: /* @__PURE__ */ Ct(!1, !1) }, Tt = { get: /* @__PURE__ */ Ct(!1, !0) }, Et = { get: /* @__PURE__ */ Ct(!0, !1) }, Dt = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap();
function jt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
function Mt(e) {
	return e.__v_skip || !Object.isExtensible(e) ? 0 : jt(S(e));
}
/* @__NO_SIDE_EFFECTS__ */
function Nt(e) {
	return /* @__PURE__ */ Rt(e) ? e : It(e, !1, ht, wt, Dt);
}
/* @__NO_SIDE_EFFECTS__ */
function Pt(e) {
	return It(e, !1, _t, Tt, Ot);
}
/* @__NO_SIDE_EFFECTS__ */
function Ft(e) {
	return It(e, !0, gt, Et, kt);
}
function It(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
	let a = Mt(e);
	if (a === 0) return e;
	let o = i.get(e);
	if (o) return o;
	let s = new Proxy(e, a === 2 ? r : n);
	return i.set(e, s), s;
}
/* @__NO_SIDE_EFFECTS__ */
function Lt(e) {
	return /* @__PURE__ */ Rt(e) ? /* @__PURE__ */ Lt(e.__v_raw) : !!(e && e.__v_isReactive);
}
/* @__NO_SIDE_EFFECTS__ */
function Rt(e) {
	return !!(e && e.__v_isReadonly);
}
/* @__NO_SIDE_EFFECTS__ */
function zt(e) {
	return !!(e && e.__v_isShallow);
}
/* @__NO_SIDE_EFFECTS__ */
function Bt(e) {
	return e ? !!e.__v_raw : !1;
}
/* @__NO_SIDE_EFFECTS__ */
function I(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ I(t) : e;
}
function Vt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && j(e, "__v_skip", !0), e;
}
var Ht = (e) => v(e) ? /* @__PURE__ */ Nt(e) : e, Ut = (e) => v(e) ? /* @__PURE__ */ Ft(e) : e;
/* @__NO_SIDE_EFFECTS__ */
function L(e) {
	return e ? e.__v_isRef === !0 : !1;
}
/* @__NO_SIDE_EFFECTS__ */
function R(e) {
	return Wt(e, !1);
}
function Wt(e, t) {
	return /* @__PURE__ */ L(e) ? e : new Gt(e, t);
}
var Gt = class {
	constructor(e, t) {
		this.dep = new Ke(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ I(e), this._value = t ? e : Ht(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ zt(e) || /* @__PURE__ */ Rt(e);
		e = n ? e : /* @__PURE__ */ I(e), A(e, t) && (this._rawValue = e, this._value = n ? e : Ht(e), this.dep.trigger());
	}
};
function Kt(e) {
	return /* @__PURE__ */ L(e) ? e.value : e;
}
var qt = {
	get: (e, t, n) => t === "__v_raw" ? e : Kt(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ L(i) && !/* @__PURE__ */ L(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Jt(e) {
	return /* @__PURE__ */ Lt(e) ? e : new Proxy(e, qt);
}
var Yt = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ke(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = We - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && P !== this) return Ae(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ie(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
/* @__NO_SIDE_EFFECTS__ */
function Xt(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new Yt(r, i, n);
}
var Zt = {}, Qt = /* @__PURE__ */ new WeakMap(), $t = void 0;
function en(e, t = !1, n = $t) {
	if (n) {
		let t = Qt.get(n);
		t || Qt.set(n, t = []), t.push(e);
	}
}
function tn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ zt(e) || o === !1 || o === 0 ? nn(e, 1) : nn(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ L(e) ? (g = () => e.value, y = /* @__PURE__ */ zt(e)) : /* @__PURE__ */ Lt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Lt(e) || /* @__PURE__ */ zt(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ L(e)) return e.value;
		if (/* @__PURE__ */ Lt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Ve();
			try {
				_();
			} finally {
				He();
			}
		}
		let t = $t;
		$t = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			$t = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? Infinity : o;
		g = () => nn(e(), t);
	}
	let x = we(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			e(...t), S();
		};
	}
	let C = b ? Array(e.length).fill(Zt) : Zt, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) if (n) {
			let e = m.run();
			if (o || y || (b ? e.some((e, t) => A(e, C[t])) : A(e, C))) {
				_ && _();
				let t = $t;
				$t = m;
				try {
					let t = [
						e,
						C === Zt ? void 0 : b && C[0] === Zt ? [] : C,
						v
					];
					C = e, f ? f(n, 3, t) : n(...t);
				} finally {
					$t = t;
				}
			}
		} else m.run();
	};
	return u && u(w), m = new Ee(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => en(e, !1, m), _ = m.onStop = () => {
		let e = Qt.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			Qt.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function nn(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ L(e)) nn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) nn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		nn(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) nn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && nn(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function rn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		on(e, t, n);
	}
}
function an(e, t, n, r) {
	if (h(e)) {
		let i = rn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			on(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(an(e[a], t, n, r));
		return i;
	}
}
function on(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			Ve(), rn(o, null, 10, [
				e,
				i,
				a
			]), He();
			return;
		}
	}
	sn(e, r, a, i, s);
}
function sn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var z = [], cn = -1, ln = [], un = null, dn = 0, fn = /* @__PURE__ */ Promise.resolve(), pn = null;
function mn(e) {
	let t = pn || fn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function hn(e) {
	let t = cn + 1, n = z.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = z[r], a = xn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function gn(e) {
	if (!(e.flags & 1)) {
		let t = xn(e), n = z[z.length - 1];
		!n || !(e.flags & 2) && t >= xn(n) ? z.push(e) : z.splice(hn(t), 0, e), e.flags |= 1, _n();
	}
}
function _n() {
	pn ||= fn.then(Sn);
}
function vn(e) {
	d(e) ? ln.push(...e) : un && e.id === -1 ? un.splice(dn + 1, 0, e) : e.flags & 1 || (ln.push(e), e.flags |= 1), _n();
}
function yn(e, t, n = cn + 1) {
	for (; n < z.length; n++) {
		let t = z[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			z.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function bn(e) {
	if (ln.length) {
		let e = [...new Set(ln)].sort((e, t) => xn(e) - xn(t));
		if (ln.length = 0, un) {
			un.push(...e);
			return;
		}
		for (un = e, dn = 0; dn < un.length; dn++) {
			let e = un[dn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		un = null, dn = 0;
	}
}
var xn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Sn(e) {
	try {
		for (cn = 0; cn < z.length; cn++) {
			let e = z[cn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), rn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; cn < z.length; cn++) {
			let e = z[cn];
			e && (e.flags &= -2);
		}
		cn = -1, z.length = 0, bn(e), pn = null, (z.length || ln.length) && Sn(e);
	}
}
var Cn = null, wn = null;
function Tn(e) {
	let t = Cn;
	return Cn = e, wn = e && e.type.__scopeId || null, t;
}
function En(e, t = Cn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ia(-1);
		let i = Tn(t), a;
		try {
			a = e(...n);
		} finally {
			Tn(i), r._d && ia(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Dn(e, n) {
	if (Cn === null) return e;
	let r = Ra(Cn), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && nn(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function On(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Ve(), an(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), He());
	}
}
function kn(e, t) {
	if (Y) {
		let n = Y.provides, r = Y.parent && Y.parent.provides;
		r === n && (n = Y.provides = Object.create(r)), n[e] = t;
	}
}
function An(e, t, n = !1) {
	let r = Ca();
	if (r || li) {
		let i = li ? li._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var jn = /* @__PURE__ */ Symbol.for("v-scx"), Mn = () => An(jn);
function Nn(e, t, n) {
	return Pn(e, t, n);
}
function Pn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (ka) {
		if (c === "sync") {
			let e = Mn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Y;
	u.call = (e, t, n) => an(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		V(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : gn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = tn(e, n, u);
	return ka && (f ? f.push(h) : d && h()), h;
}
function Fn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? In(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = Ea(this), s = Pn(i, a.bind(r), n);
	return o(), s;
}
function In(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Ln = /* @__PURE__ */ Symbol("_vte"), Rn = (e) => e.__isTeleport, zn = (e) => e && (e.disabled || e.disabled === ""), Bn = (e) => e && (e.defer || e.defer === ""), Vn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Hn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Un = (e, t) => {
	let n = e && e.to;
	return g(n) ? t ? t(n) : null : n;
}, Wn = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g } } = l, _ = zn(t.props), { shapeFlag: v, children: y, dynamicChildren: b } = t;
		if (e == null) {
			let e = t.el = h(""), l = t.anchor = h("");
			p(e, n, r), p(l, n, r);
			let d = (e, t) => {
				v & 16 && u(y, e, t, i, a, o, s, c);
			}, f = () => {
				let e = t.target = Un(t.props, m), n = Yn(e, t, h, p);
				e && (o !== "svg" && Vn(e) ? o = "svg" : o !== "mathml" && Hn(e) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(e), _ || (d(e, n), Jn(t, !1)));
			};
			_ && (d(n, l), Jn(t, !0)), Bn(t.props) || a && a.pendingBranch ? (t.el.__isMounted = !1, V(() => {
				t.el.__isMounted === !1 && (f(), delete t.el.__isMounted);
			}, a)) : f();
		} else {
			t.el = e.el, t.targetStart = e.targetStart;
			let u = t.anchor = e.anchor, p = t.target = e.target, h = t.targetAnchor = e.targetAnchor;
			if (e.el.__isMounted === !1) {
				V(() => {
					Wn.process(e, t, n, r, i, a, o, s, c, l);
				}, a);
				return;
			}
			let g = zn(e.props), v = g ? n : p, y = g ? u : h;
			if (o === "svg" || Vn(p) ? o = "svg" : (o === "mathml" || Hn(p)) && (o = "mathml"), b ? (f(e.dynamicChildren, b, v, i, a, o, s), Gi(e, t, !0)) : c || d(e, t, v, y, i, a, o, s, !1), _) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Gn(t, n, u, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = Un(t.props, m);
				e && Gn(t, e, null, l, 0);
			} else g && Gn(t, p, h, l, 1);
			Jn(t, _);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e;
		if (d && (i(l), i(u)), a && i(c), o & 16) {
			let e = a || !zn(f);
			for (let i = 0; i < s.length; i++) {
				let a = s[i];
				r(a, t, n, e, !!a.dynamicChildren);
			}
		}
	},
	move: Gn,
	hydrate: Kn
};
function Gn(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), (!d || zn(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function Kn(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = Un(t.props, c), h = zn(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || Yn(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || Yn(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), Jn(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var qn = Wn;
function Jn(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function Yn(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Ln] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var Xn = /* @__PURE__ */ Symbol("_leaveCb"), Zn = /* @__PURE__ */ Symbol("_enterCb");
function Qn() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return Er(() => {
		e.isMounted = !0;
	}), kr(() => {
		e.isUnmounting = !0;
	}), e;
}
var $n = [Function, Array], er = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: $n,
	onEnter: $n,
	onAfterEnter: $n,
	onEnterCancelled: $n,
	onBeforeLeave: $n,
	onLeave: $n,
	onAfterLeave: $n,
	onLeaveCancelled: $n,
	onBeforeAppear: $n,
	onAppear: $n,
	onAfterAppear: $n,
	onAppearCancelled: $n
}, tr = (e) => {
	let t = e.subTree;
	return t.component ? tr(t.component) : t;
}, nr = {
	name: "BaseTransition",
	props: er,
	setup(e, { slots: t }) {
		let n = Ca(), r = Qn();
		return () => {
			let i = t.default && ur(t.default(), !0);
			if (!i || !i.length) return;
			let a = rr(i), o = /* @__PURE__ */ I(e), { mode: s } = o;
			if (r.isLeaving) return sr(a);
			let c = cr(a);
			if (!c) return sr(a);
			let l = or(c, o, r, n, (e) => l = e);
			c.type !== U && lr(c, l);
			let u = n.subTree && cr(n.subTree);
			if (u && u.type !== U && !ca(u, c) && tr(n).type !== U) {
				let e = or(u, o, r, n);
				if (lr(u, e), s === "out-in" && c.type !== U) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, sr(a);
				s === "in-out" && c.type !== U ? e.delayLeave = (e, t, n) => {
					let i = ar(r, u);
					i[String(u.key)] = u, e[Xn] = () => {
						t(), e[Xn] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function rr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== U) {
			t = n;
			break;
		}
	}
	return t;
}
var ir = nr;
function ar(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function or(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: f, onBeforeLeave: p, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = ar(n, e), C = (e, t) => {
		e && an(e, r, 9, t);
	}, w = (e, t) => {
		let n = t[1];
		C(e, t), d(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, T = {
		mode: o,
		persisted: s,
		beforeEnter(t) {
			let r = c;
			if (!n.isMounted) if (a) r = _ || c;
			else return;
			t[Xn] && t[Xn](!0);
			let i = S[x];
			i && ca(e, i) && i.el[Xn] && i.el[Xn](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = f;
			if (!n.isMounted) if (a) r = v || l, i = y || u, o = b || f;
			else return;
			let s = !1;
			t[Zn] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), T.delayedLeave && T.delayedLeave(), t[Zn] = void 0);
			};
			let c = t[Zn].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Zn] && t[Zn](!0), n.isUnmounting) return r();
			C(p, [t]);
			let a = !1;
			t[Xn] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[Xn] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[Xn].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = or(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return T;
}
function sr(e) {
	if (vr(e)) return e = pa(e), e.children = null, e;
}
function cr(e) {
	if (!vr(e)) return Rn(e.type) && e.children ? rr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function lr(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, lr(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ur(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === H ? (o.patchFlag & 128 && i++, r = r.concat(ur(o.children, t, s))) : (t || o.type !== U) && r.push(s == null ? o : pa(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
/* @__NO_SIDE_EFFECTS__ */
function dr(e, t) {
	return h(e) ? s({ name: e.name }, t, { setup: e }) : e;
}
function fr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function pr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var mr = /* @__PURE__ */ new WeakMap();
function hr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => hr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (_r(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && hr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Ra(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ I(v), b = v === t ? i : (e) => pr(_, e) ? !1 : u(y, e), x = (e, t) => !(t && pr(_, t));
	if (m != null && m !== p) {
		if (gr(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ L(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) rn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ L(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), mr.delete(e);
				};
				t.id = -1, mr.set(e, t), V(t, r);
			} else gr(e), i();
		}
	}
}
function gr(e) {
	let t = mr.get(e);
	t && (t.flags |= 8, mr.delete(e));
}
se().requestIdleCallback, se().cancelIdleCallback;
var _r = (e) => !!e.type.__asyncLoader, vr = (e) => e.type.__isKeepAlive;
function yr(e, t) {
	xr(e, "a", t);
}
function br(e, t) {
	xr(e, "da", t);
}
function xr(e, t, n = Y) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Cr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) vr(e.parent.vnode) && Sr(r, t, n, e), e = e.parent;
	}
}
function Sr(e, t, n, r) {
	let i = Cr(t, e, r, !0);
	Ar(() => {
		c(r[t], i);
	}, n);
}
function Cr(e, t, n = Y, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ve();
			let i = Ea(n), a = an(t, n, e, r);
			return i(), He(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var wr = (e) => (t, n = Y) => {
	(!ka || e === "sp") && Cr(e, (...e) => t(...e), n);
}, Tr = wr("bm"), Er = wr("m"), Dr = wr("bu"), Or = wr("u"), kr = wr("bum"), Ar = wr("um"), jr = wr("sp"), Mr = wr("rtg"), Nr = wr("rtc");
function Pr(e, t = Y) {
	Cr("ec", e, t);
}
var Fr = "components", Ir = /* @__PURE__ */ Symbol.for("v-ndc");
function Lr(e) {
	return g(e) ? Rr(Fr, e, !1) || e : e || Ir;
}
function Rr(e, t, n = !0, r = !1) {
	let i = Cn || Y;
	if (i) {
		let n = i.type;
		if (e === Fr) {
			let e = za(n, !1);
			if (e && (e === t || e === O(t) || e === te(O(t)))) return n;
		}
		let a = zr(i[e] || n[e], t) || zr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function zr(e, t) {
	return e && (e[t] || e[O(t)] || e[te(O(t))]);
}
function Br(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Lt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ zt(e), s = /* @__PURE__ */ Rt(e), e = et(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Ut(Ht(e[n])) : Ht(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (v(e)) if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
	else {
		let n = Object.keys(e);
		i = Array(n.length);
		for (let r = 0, o = n.length; r < o; r++) {
			let o = n[r];
			i[r] = t(e[o], o, r, a && a[r]);
		}
	}
	else i = [];
	return n && (n[r] = i), i;
}
var Vr = (e) => e ? Oa(e) ? Ra(e) : Vr(e.parent) : null, Hr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Vr(e.parent),
	$root: (e) => Vr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Zr(e),
	$forceUpdate: (e) => e.f ||= () => {
		gn(e.update);
	},
	$nextTick: (e) => e.n ||= mn.bind(e.proxy),
	$watch: (e) => Fn.bind(e)
}), Ur = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Wr = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Ur(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Kr && (s[n] = 0);
		}
		let d = Hr[n], f, p;
		if (d) return n === "$attrs" && F(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Ur(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Ur(n, c) || u(o, c) || u(i, c) || u(Hr, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Gr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Kr = !0;
function qr(e) {
	let t = Zr(e), n = e.proxy, i = e.ctx;
	Kr = !1, t.beforeCreate && Yr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: O, serverPrefetch: ee, expose: k, inheritAttrs: te, components: ne, directives: A, filters: re } = t;
	if (u && Jr(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Nt(t));
	}
	if (Kr = !0, o) for (let e in o) {
		let t = o[e], a = X({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) Xr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			kn(t, e[t]);
		});
	}
	f && Yr(f, e, "c");
	function j(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (j(Tr, p), j(Er, m), j(Dr, g), j(Or, _), j(yr, y), j(br, b), j(Pr, O), j(Nr, E), j(Mr, D), j(kr, S), j(Ar, w), j(jr, ee), d(k)) if (k.length) {
		let t = e.exposed ||= {};
		k.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	T && e.render === r && (e.render = T), te != null && (e.inheritAttrs = te), ne && (e.components = ne), A && (e.directives = A), ee && fr(e);
}
function Jr(e, t, n = r) {
	d(e) && (e = ni(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? An(r.from || n, r.default, !0) : An(r.from || n) : An(r), /* @__PURE__ */ L(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Yr(e, t, n) {
	an(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Xr(e, t, n, r) {
	let i = r.includes(".") ? In(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && Nn(i, n);
	} else if (h(e)) Nn(i, e.bind(n));
	else if (v(e)) if (d(e)) e.forEach((e) => Xr(e, t, n, r));
	else {
		let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
		h(r) && Nn(i, r, e);
	}
}
function Zr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Qr(c, e, o, !0)), Qr(c, t, o)), v(t) && a.set(t, c), c;
}
function Qr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Qr(e, a, n, !0), i && i.forEach((t) => Qr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = $r[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var $r = {
	data: ei,
	props: ii,
	emits: ii,
	methods: ri,
	computed: ri,
	beforeCreate: B,
	created: B,
	beforeMount: B,
	mounted: B,
	beforeUpdate: B,
	updated: B,
	beforeDestroy: B,
	beforeUnmount: B,
	destroyed: B,
	unmounted: B,
	activated: B,
	deactivated: B,
	errorCaptured: B,
	serverPrefetch: B,
	components: ri,
	directives: ri,
	watch: ai,
	provide: ei,
	inject: ti
};
function ei(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function ti(e, t) {
	return ri(ni(e), ni(t));
}
function ni(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function B(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ri(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ii(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Gr(e), Gr(t ?? {})) : t;
}
function ai(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = B(e[r], t[r]);
	return n;
}
function oi() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var si = 0;
function ci(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = oi(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: si++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ha,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || q(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Ra(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (an(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = li;
				li = l;
				try {
					return e();
				} finally {
					li = t;
				}
			}
		};
		return l;
	};
}
var li = null, ui = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${O(t)}Modifiers`] || e[`${k(t)}Modifiers`];
function di(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && ui(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = r.map(ie)));
	let c, l = i[c = ne(n)] || i[c = ne(O(n))];
	!l && o && (l = i[c = ne(k(n))]), l && an(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, an(u, e, 6, a);
	}
}
var fi = /* @__PURE__ */ new WeakMap();
function pi(e, t, n = !1) {
	let r = n ? fi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = pi(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function mi(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, k(t)) || u(e, t));
}
function hi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Tn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ha(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = ha(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : gi(c);
		}
	} catch (t) {
		ea.length = 0, on(t, e, 1), v = q(U);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = _i(y, a)), b = pa(b, y, !1, !0));
	}
	return n.dirs && (b = pa(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && lr(b, n.transition), v = b, Tn(_), v;
}
var gi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, _i = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function vi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? yi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (bi(o, r, n) && !mi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? o ? yi(r, o, l) : !0 : !!o;
	return !1;
}
function yi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (bi(t, e, a) && !mi(n, a)) return !0;
	}
	return !1;
}
function bi(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !_e(r, i) : r !== i;
}
function xi({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Si = {}, Ci = () => Object.create(Si), wi = (e) => Object.getPrototypeOf(e) === Si;
function Ti(e, t, n, r = !1) {
	let i = {}, a = Ci();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Di(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	n ? e.props = r ? i : /* @__PURE__ */ Pt(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function Ei(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ I(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (mi(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
				else {
					let t = O(o);
					i[t] = Oi(c, s, t, d, e, !1);
				}
				else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		Di(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = k(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Oi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && Qe(e.attrs, "set", "");
}
function Di(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = O(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : mi(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ I(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Oi(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Oi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ea(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === k(n)) && (r = !0));
	}
	return r;
}
var ki = /* @__PURE__ */ new WeakMap();
function Ai(e, r, i = !1) {
	let a = i ? ki : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = Ai(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = O(c[e]);
		ji(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = O(e);
		if (ji(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				} else n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function ji(e) {
	return e[0] !== "$" && !T(e);
}
var Mi = (e) => e === "_" || e === "_ctx" || e === "$stable", Ni = (e) => d(e) ? e.map(ha) : [ha(e)], Pi = (e, t, n) => {
	if (t._n) return t;
	let r = En((...e) => Ni(t(...e)), n);
	return r._c = !1, r;
}, Fi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Mi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Pi(n, i, r);
		else if (i != null) {
			let e = Ni(i);
			t[n] = () => e;
		}
	}
}, Ii = (e, t) => {
	let n = Ni(t);
	e.slots.default = () => n;
}, Li = (e, t, n) => {
	for (let r in t) (n || !Mi(r)) && (e[r] = t[r]);
}, Ri = (e, t, n) => {
	let r = e.slots = Ci();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Li(r, t, n), n && j(r, "_", e, !0)) : Fi(t, r);
	} else t && Ii(e, t);
}, zi = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Li(a, n, r) : (o = !n.$stable, Fi(n, a)), s = n;
	} else n && (Ii(e, n), s = { default: 1 });
	if (o) for (let e in a) !Mi(e) && s[e] == null && delete a[e];
}, V = Zi;
function Bi(e) {
	return Vi(e);
}
function Vi(e, i) {
	let a = se();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ca(e, t) && (r = ge(e), fe(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Qi:
				y(e, t, n, r);
				break;
			case U:
				b(e, t, n, r);
				break;
			case $i:
				e ?? x(t, n, r, o);
				break;
			case H:
				ne(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? A(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ye);
		}
		u != null && i ? hr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && hr(e.ref, null, a, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) E(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ee(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, E = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, Hi(e, a), s, u), _ && On(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ya(f, r, e);
		}
		_ && On(e, null, r, "beforeMount");
		let v = Wi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && V(() => {
			try {
				f && ya(f, r, e), v && g.enter(d), _ && On(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Xi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) v(null, e[l] = s ? ga(e[l]) : ha(e[l]), t, n, r, i, a, o, s);
	}, ee = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Ui(r, !1), (g = h.onVnodeBeforeUpdate) && ya(g, r, n, e), f && On(n, e, r, "beforeUpdate"), r && Ui(r, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? k(e.dynamicChildren, d, l, r, i, Hi(n, a), o) : s || ce(e, n, l, null, r, i, Hi(n, a), o, !1), u > 0) {
			if (u & 16) te(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && te(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && V(() => {
			g && ya(g, r, n, e), f && On(n, e, r, "updated");
		}, i);
	}, k = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s];
			v(c, l, c.el && (c.type === H || !ca(c, l) || c.shapeFlag & 198) ? m(c.el) : n, null, r, i, a, o, !0);
		}
	}, te = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ne = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (k(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Gi(e, t, !0)) : ce(e, t, n, f, i, a, s, c, l);
	}, A = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : j(t, n, r, i, a, o, c) : ie(e, t, c);
	}, j = (e, t, n, r, i, a, o) => {
		let s = e.component = Sa(e, r, i);
		if (vr(e) && (s.ctx.renderer = ye), Aa(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ae, o), !e.el) {
				let r = s.subTree = q(U);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ae(s, e, t, n, i, a, o);
	}, ie = (e, t, n) => {
		let r = t.component = e.component;
		if (vi(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			oe(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, ae = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = qi(e);
					if (n) {
						t && (t.el = c.el, oe(e, t, o)), n.asyncDep.then(() => {
							V(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Ui(e, !1), t ? (t.el = c.el, oe(e, t, o)) : t = c, n && re(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ya(d, s, t, c), Ui(e, !0);
				let f = hi(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), ge(p), e, i, a), t.el = f.el, u === null && xi(e, f.el), r && V(r, i), (d = t.props && t.props.onVnodeUpdated) && V(() => ya(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = _r(t);
				if (Ui(e, !1), l && re(l), !m && (o = c && c.onVnodeBeforeMount) && ya(o, d, t), Ui(e, !0), s && be) {
					let t = () => {
						e.subTree = hi(e), be(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = hi(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && V(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					V(() => ya(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && _r(d.vnode) && d.vnode.shapeFlag & 256) && e.a && V(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ee(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => gn(u), Ui(e, !0), l();
	}, oe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ei(e, t.props, r, n), zi(e, t.children, n), Ve(), yn(e), He();
	}, ce = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ue(l, d, n, r, i, a, o, s, c);
				return;
			} else if (f & 256) {
				le(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && he(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ue(l, d, n, r, i, a, o, s, c) : he(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, le = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let n = t[p] = l ? ga(t[p]) : ha(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? he(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, ue = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ga(t[u]) : ha(t[u]);
			if (ca(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ga(t[p]) : ha(t[p]);
			if (ca(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ga(t[u]) : ha(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) fe(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ga(t[u]) : ha(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					fe(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && ca(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? fe(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? Ki(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Yi(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? de(n, r, p, 2) : _--);
			}
		}
	}, de = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			de(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, ye);
			return;
		}
		if (c === H) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) de(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === $i) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.beforeEnter(a), o(a, t, n), V(() => l.enter(a), i);
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				a._isLeaving && a[Xn](!0), r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, fe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Ve(), hr(s, null, n, e, !0), He()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !_r(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ya(_, t, e), u & 6) me(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && On(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ye, r) : l && !l.hasOnce && (a !== H || d > 0 && d & 64) ? he(l, t, n, !1, !0) : (a === H && d & 384 || !i && u & 16) && he(c, t, n), r && M(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && V(() => {
			_ && ya(_, t, e), h && On(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, M = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === H) {
			pe(n, r);
			return;
		}
		if (t === $i) {
			C(e);
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, pe = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, me = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ji(c), Ji(l), r && re(r), i.stop(), a && (a.flags |= 8, fe(o, e, t, n)), s && V(s, t), V(() => {
			e.isUnmounted = !0;
		}, t);
	}, he = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) fe(e[o], t, n, r, i);
	}, ge = (e) => {
		if (e.shapeFlag & 6) return ge(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Ln];
		return n ? h(n) : t;
	}, _e = !1, ve = (e, t, n) => {
		let r;
		e == null ? t._vnode && (fe(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, _e ||= (_e = !0, yn(r), bn(), !1);
	}, ye = {
		p: v,
		um: fe,
		m: de,
		r: M,
		mt: j,
		mc: O,
		pc: ce,
		pbc: k,
		n: ge,
		o: e
	}, N, be;
	return i && ([N, be] = i(ye)), {
		render: ve,
		hydrate: N,
		createApp: ci(ve, N)
	};
}
function Hi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ui({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Wi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Gi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ga(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Gi(t, a)), a.type === Qi && (a.patchFlag === -1 && (a = i[e] = ga(a)), a.el = t.el), a.type === U && !a.el && (a.el = t.el);
	}
}
function Ki(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function qi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : qi(t);
}
function Ji(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Yi(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Yi(t.subTree) : null;
}
var Xi = (e) => e.__isSuspense;
function Zi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : vn(e);
}
var H = /* @__PURE__ */ Symbol.for("v-fgt"), Qi = /* @__PURE__ */ Symbol.for("v-txt"), U = /* @__PURE__ */ Symbol.for("v-cmt"), $i = /* @__PURE__ */ Symbol.for("v-stc"), ea = [], ta = null;
function W(e = !1) {
	ea.push(ta = e ? null : []);
}
function na() {
	ea.pop(), ta = ea[ea.length - 1] || null;
}
var ra = 1;
function ia(e, t = !1) {
	ra += e, e < 0 && ta && t && (ta.hasOnce = !0);
}
function aa(e) {
	return e.dynamicChildren = ra > 0 ? ta || n : null, na(), ra > 0 && ta && ta.push(e), e;
}
function G(e, t, n, r, i, a) {
	return aa(K(e, t, n, r, i, a, !0));
}
function oa(e, t, n, r, i) {
	return aa(q(e, t, n, r, i, !0));
}
function sa(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function ca(e, t) {
	return e.type === t.type && e.key === t.key;
}
var la = ({ key: e }) => e ?? null, ua = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ L(e) || h(e) ? {
	i: Cn,
	r: e,
	k: t,
	f: !!n
} : e);
function K(e, t = null, n = null, r = 0, i = null, a = e === H ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && la(t),
		ref: t && ua(t),
		scopeId: wn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: Cn
	};
	return s ? (_a(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), ra > 0 && !o && ta && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && ta.push(c), c;
}
var q = da;
function da(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === Ir) && (e = U), sa(e)) {
		let r = pa(e, t, !0);
		return n && _a(r, n), ra > 0 && !a && ta && (r.shapeFlag & 6 ? ta[ta.indexOf(e)] = r : ta.push(r)), r.patchFlag = -2, r;
	}
	if (Ba(e) && (e = e.__vccOpts), t) {
		t = fa(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = M(e)), v(n) && (/* @__PURE__ */ Bt(n) && !d(n) && (n = s({}, n)), t.style = ce(n));
	}
	let o = g(e) ? 1 : Xi(e) ? 128 : Rn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return K(e, t, n, r, i, o, a, !0);
}
function fa(e) {
	return e ? /* @__PURE__ */ Bt(e) || wi(e) ? s({}, e) : e : null;
}
function pa(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? va(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && la(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(ua(t)) : [a, ua(t)] : ua(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== H ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && pa(e.ssContent),
		ssFallback: e.ssFallback && pa(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && lr(u, c.clone(u)), u;
}
function ma(e = " ", t = 0) {
	return q(Qi, null, e, t);
}
function J(e = "", t = !1) {
	return t ? (W(), oa(U, null, e)) : q(U, null, e);
}
function ha(e) {
	return e == null || typeof e == "boolean" ? q(U) : d(e) ? q(H, null, e.slice()) : sa(e) ? ga(e) : q(Qi, null, String(e));
}
function ga(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : pa(e);
}
function _a(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), _a(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !wi(t) ? t._ctx = Cn : r === 3 && Cn && (Cn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else h(t) ? (t = {
		default: t,
		_ctx: Cn
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [ma(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function va(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = M([t.class, r.class]));
		else if (e === "style") t.style = ce([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ya(e, t, n, r = null) {
	an(e, t, 7, [n, r]);
}
var ba = oi(), xa = 0;
function Sa(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || ba, o = {
		uid: xa++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ce(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Ai(i, a),
		emitsOptions: pi(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = di.bind(null, o), e.ce && e.ce(o), o;
}
var Y = null, Ca = () => Y || Cn, wa, Ta;
{
	let e = se(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	wa = t("__VUE_INSTANCE_SETTERS__", (e) => Y = e), Ta = t("__VUE_SSR_SETTERS__", (e) => ka = e);
}
var Ea = (e) => {
	let t = Y;
	return wa(e), e.scope.on(), () => {
		e.scope.off(), wa(t);
	};
}, Da = () => {
	Y && Y.scope.off(), wa(null);
};
function Oa(e) {
	return e.vnode.shapeFlag & 4;
}
var ka = !1;
function Aa(e, t = !1, n = !1) {
	t && Ta(t);
	let { props: r, children: i } = e.vnode, a = Oa(e);
	Ti(e, r, a, t), Ri(e, i, n || t);
	let o = a ? ja(e, t) : void 0;
	return t && Ta(!1), o;
}
function ja(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Wr);
	let { setup: r } = n;
	if (r) {
		Ve();
		let n = e.setupContext = r.length > 1 ? La(e) : null, i = Ea(e), a = rn(r, e, 0, [e.props, n]), o = y(a);
		if (He(), i(), (o || e.sp) && !_r(e) && fr(e), o) {
			if (a.then(Da, Da), t) return a.then((n) => {
				Ma(e, n, t);
			}).catch((t) => {
				on(t, e, 0);
			});
			e.asyncDep = a;
		} else Ma(e, a, t);
	} else Fa(e, t);
}
function Ma(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Jt(t)), Fa(e, n);
}
var Na, Pa;
function Fa(e, t, n) {
	let i = e.type;
	if (!e.render) {
		if (!t && Na && !i.render) {
			let t = i.template || Zr(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: r } = e.appContext.config, { delimiters: a, compilerOptions: o } = i;
				i.render = Na(t, s(s({
					isCustomElement: n,
					delimiters: a
				}, r), o));
			}
		}
		e.render = i.render || r, Pa && Pa(e);
	}
	{
		let t = Ea(e);
		Ve();
		try {
			qr(e);
		} finally {
			He(), t();
		}
	}
}
var Ia = { get(e, t) {
	return F(e, "get", ""), e[t];
} };
function La(e) {
	return {
		attrs: new Proxy(e.attrs, Ia),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ra(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Jt(Vt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Hr) return Hr[n](e);
		},
		has(e, t) {
			return t in e || t in Hr;
		}
	}) : e.proxy;
}
function za(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ba(e) {
	return h(e) && "__vccOpts" in e;
}
var X = (e, t) => /* @__PURE__ */ Xt(e, t, ka);
function Va(e, t, n) {
	try {
		ia(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? sa(t) ? q(e, null, [t]) : q(e, t) : q(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && sa(n) && (n = [n]), q(e, t, n));
	} finally {
		ia(1);
	}
}
var Ha = "3.5.31", Ua = void 0, Wa = typeof window < "u" && window.trustedTypes;
if (Wa) try {
	Ua = /* @__PURE__ */ Wa.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Ga = Ua ? (e) => Ua.createHTML(e) : (e) => e, Ka = "http://www.w3.org/2000/svg", qa = "http://www.w3.org/1998/Math/MathML", Ja = typeof document < "u" ? document : null, Ya = Ja && /* @__PURE__ */ Ja.createElement("template"), Xa = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Ja.createElementNS(Ka, e) : t === "mathml" ? Ja.createElementNS(qa, e) : n ? Ja.createElement(e, { is: n }) : Ja.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Ja.createTextNode(e),
	createComment: (e) => Ja.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Ja.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			Ya.innerHTML = Ga(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ya.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Za = "transition", Qa = "animation", $a = /* @__PURE__ */ Symbol("_vtc"), eo = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, to = /* @__PURE__ */ s({}, er, eo), no = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = to, e))((e, { slots: t }) => Va(ir, ao(e), t)), ro = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, io = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function ao(e) {
	let t = {};
	for (let n in e) n in eo || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = oo(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterCancelled = r, lo(e, t ? d : c), lo(e, t ? u : o), n && n();
	}, D = (e, t) => {
		e._isLeaving = !1, lo(e, f), lo(e, m), lo(e, p), t && t();
	}, O = (e) => (t, n) => {
		let i = e ? w : y, o = () => E(t, e, n);
		ro(i, [t, o]), uo(() => {
			lo(t, e ? l : a), co(t, e ? d : c), io(i) || po(t, r, g, o);
		});
	};
	return s(t, {
		onBeforeEnter(e) {
			ro(v, [e]), co(e, a), co(e, o);
		},
		onBeforeAppear(e) {
			ro(C, [e]), co(e, l), co(e, u);
		},
		onEnter: O(!1),
		onAppear: O(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => D(e, t);
			co(e, f), e._enterCancelled ? (co(e, p), _o(e)) : (_o(e), co(e, p)), uo(() => {
				e._isLeaving && (lo(e, f), co(e, m), io(x) || po(e, r, _, n));
			}), ro(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), ro(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), ro(T, [e]);
		},
		onLeaveCancelled(e) {
			D(e), ro(S, [e]);
		}
	});
}
function oo(e) {
	if (e == null) return null;
	if (v(e)) return [so(e.enter), so(e.leave)];
	{
		let t = so(e);
		return [t, t];
	}
}
function so(e) {
	return ae(e);
}
function co(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[$a] || (e[$a] = /* @__PURE__ */ new Set())).add(t);
}
function lo(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[$a];
	n && (n.delete(t), n.size || (e[$a] = void 0));
}
function uo(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var fo = 0;
function po(e, t, n, r) {
	let i = e._endId = ++fo, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = mo(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function mo(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${Za}Delay`), a = r(`${Za}Duration`), o = ho(i, a), s = r(`${Qa}Delay`), c = r(`${Qa}Duration`), l = ho(s, c), u = null, d = 0, f = 0;
	t === Za ? o > 0 && (u = Za, d = o, f = a.length) : t === Qa ? l > 0 && (u = Qa, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? Za : Qa : null, f = u ? u === Za ? a.length : c.length : 0);
	let p = u === Za && /\b(?:transform|all)(?:,|$)/.test(r(`${Za}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function ho(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => go(t) + go(e[n])));
}
function go(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function _o(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function vo(e, t, n) {
	let r = e[$a];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var yo = /* @__PURE__ */ Symbol("_vod"), bo = /* @__PURE__ */ Symbol("_vsh"), xo = /* @__PURE__ */ Symbol(""), So = /(?:^|;)\s*display\s*:/;
function Co(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) if (g(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? To(r, t, "");
		}
		else for (let e in t) n[e] ?? To(r, e, "");
		for (let e in n) e === "display" && (a = !0), To(r, e, n[e]);
	} else if (i) {
		if (t !== n) {
			let e = r[xo];
			e && (n += ";" + e), r.cssText = n, a = So.test(n);
		}
	} else t && e.removeAttribute("style");
	yo in e && (e[yo] = a ? r.display : "", e[bo] && (r.display = "none"));
}
var wo = /\s*!important$/;
function To(e, t, n) {
	if (d(n)) n.forEach((n) => To(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = Oo(e, t);
		wo.test(n) ? e.setProperty(k(r), n.replace(wo, ""), "important") : e[r] = n;
	}
}
var Eo = [
	"Webkit",
	"Moz",
	"ms"
], Do = {};
function Oo(e, t) {
	let n = Do[t];
	if (n) return n;
	let r = O(t);
	if (r !== "filter" && r in e) return Do[t] = r;
	r = te(r);
	for (let n = 0; n < Eo.length; n++) {
		let i = Eo[n] + r;
		if (i in e) return Do[t] = i;
	}
	return t;
}
var ko = "http://www.w3.org/1999/xlink";
function Ao(e, t, n, r, i, a = me(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ko, t.slice(6, t.length)) : e.setAttributeNS(ko, t, n) : n == null || a && !he(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function jo(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Ga(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = he(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Mo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function No(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Po = /* @__PURE__ */ Symbol("_vei");
function Fo(e, t, n, r, i = null) {
	let a = e[Po] || (e[Po] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Lo(t);
		r ? Mo(e, n, a[t] = Vo(r, i), s) : o && (No(e, n, o, s), a[t] = void 0);
	}
}
var Io = /(?:Once|Passive|Capture)$/;
function Lo(e) {
	let t;
	if (Io.test(e)) {
		t = {};
		let n;
		for (; n = e.match(Io);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : k(e.slice(2)), t];
}
var Ro = 0, zo = /* @__PURE__ */ Promise.resolve(), Bo = () => Ro ||= (zo.then(() => Ro = 0), Date.now());
function Vo(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		an(Ho(e, n.value), t, 5, [e]);
	};
	return n.value = e, n.attached = Bo(), n;
}
function Ho(e, t) {
	if (d(t)) {
		let n = e.stopImmediatePropagation;
		return e.stopImmediatePropagation = () => {
			n.call(e), e._stopped = !0;
		}, t.map((e) => (t) => !t._stopped && e && e(t));
	} else return t;
}
var Uo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Wo = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? vo(e, r, c) : t === "style" ? Co(e, n, r) : a(t) ? o(t) || Fo(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Go(e, t, r, c)) ? (jo(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ao(e, t, r, c, s, t !== "value")) : e._isVueCE && (Ko(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? jo(e, O(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ao(e, t, r, c));
};
function Go(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Uo(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Uo(t) && g(n) ? !1 : t in e;
}
function Ko(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = O(t);
	return Array.isArray(n) ? n.some((e) => O(e) === r) : Object.keys(n).some((e) => O(e) === r);
}
var qo = /* @__PURE__ */ new WeakMap(), Jo = /* @__PURE__ */ new WeakMap(), Yo = /* @__PURE__ */ Symbol("_moveCb"), Xo = /* @__PURE__ */ Symbol("_enterCb"), Zo = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, to, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Ca(), r = Qn(), i, a;
		return Or(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!ns(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach(Qo), i.forEach($o);
			let r = i.filter(es);
			_o(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				co(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[Yo] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[Yo] = null, lo(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ I(e), s = ao(o), c = o.tag || H;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && (i.push(t), lr(t, or(t, s, r, n)), qo.set(t, ts(t.el)));
			}
			a = t.default ? ur(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && lr(t, or(t, s, r, n));
			}
			return q(c, null, a);
		};
	}
});
function Qo(e) {
	let t = e.el;
	t[Yo] && t[Yo](), t[Xo] && t[Xo]();
}
function $o(e) {
	Jo.set(e, ts(e.el));
}
function es(e) {
	let t = qo.get(e), n = Jo.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function ts(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function ns(e, t, n) {
	let r = e.cloneNode(), i = e[$a];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = mo(r);
	return a.removeChild(r), o;
}
var rs = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => re(t, e) : t;
};
function is(e) {
	e.target.composing = !0;
}
function as(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var os = /* @__PURE__ */ Symbol("_assign");
function ss(e, t, n) {
	return t && (e = e.trim()), n && (e = ie(e)), e;
}
var cs = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[os] = rs(i);
		let a = r || i.props && i.props.type === "number";
		Mo(e, t ? "change" : "input", (t) => {
			t.target.composing || e[os](ss(e.value, n, a));
		}), (n || a) && Mo(e, "change", () => {
			e.value = ss(e.value, n, a);
		}), t || (Mo(e, "compositionstart", is), Mo(e, "compositionend", as), Mo(e, "change", as));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[os] = rs(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ie(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, ls = {
	deep: !0,
	created(e, t, n) {
		e[os] = rs(n), Mo(e, "change", () => {
			let t = e._modelValue, n = ds(e), r = e.checked, i = e[os];
			if (d(t)) {
				let e = ve(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(fs(e, r));
		});
	},
	mounted: us,
	beforeUpdate(e, t, n) {
		e[os] = rs(n), us(e, t, n);
	}
};
function us(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = ve(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = _e(t, fs(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
function ds(e) {
	return "_value" in e ? e._value : e.value;
}
function fs(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var ps = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], ms = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => ps.some((n) => e[`${n}Key`] && !t.includes(n))
}, hs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = ms[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, gs = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, _s = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = k(n.key);
		if (t.some((e) => e === r || gs[e] === r)) return e(n);
	}));
}, vs = /* @__PURE__ */ s({ patchProp: Wo }, Xa), ys;
function bs() {
	return ys ||= Bi(vs);
}
var xs = ((...e) => {
	let t = bs().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Cs(e);
		if (!r) return;
		let i = t._component;
		!h(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ss(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ss(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Cs(e) {
	return g(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/app/context.ts
var ws = Symbol("creator-app");
function Ts() {
	let e = An(ws);
	if (!e) throw Error("Creator app context is unavailable.");
	return e;
}
//#endregion
//#region src/shell/bubble/bubble-feed-bus.ts
var Es = 3e3;
function Ds() {
	let e = /* @__PURE__ */ Nt({
		queue: [],
		unreadCount: 0
	}), t = 0, n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		t !== void 0 && clearTimeout(t);
		let r = setTimeout(() => i(e), Es);
		n.set(e, r);
	}, i = (t) => {
		let r = n.get(t);
		r !== void 0 && (clearTimeout(r), n.delete(t));
		let i = e.queue.findIndex((e) => e.id === t);
		i !== -1 && e.queue.splice(i, 1);
	}, a = (e, t) => e === t ? !0 : !e || !t || e.length !== t.length ? !1 : e.every((e, n) => {
		let r = t[n];
		return e.label === r.label && e.tone === r.tone;
	}), o = (t) => {
		for (let n = e.queue.length - 1; n >= 0; --n) {
			let r = e.queue[n];
			if (r.source === t.source && r.level === t.level && r.title === t.title && r.message === t.message && r.panelTabId === t.panelTabId && a(r.chips, t.chips)) return n;
		}
		return -1;
	};
	return {
		state: e,
		push(n) {
			let i = o(n);
			if (i !== -1) {
				let [t] = e.queue.splice(i, 1);
				t.repeatCount += 1, t.timestampMs = Date.now(), e.queue.push(t), e.unreadCount += 1, r(t.id);
				return;
			}
			let a = {
				...n,
				id: `feed_${Date.now()}_${t}`,
				timestampMs: Date.now(),
				repeatCount: 1
			};
			t += 1, e.queue.push(a), e.unreadCount += 1, r(a.id);
		},
		remove: i,
		markAllRead() {
			e.unreadCount = 0;
		}
	};
}
//#endregion
//#region src/shell/bubble/FloatingBubble.vue?vue&type=script&setup=true&lang.ts
var Os = ["onClick"], ks = { class: "feed-text" }, As = { class: "feed-title-row" }, js = { class: "feed-title" }, Ms = {
	key: 0,
	class: "feed-repeat"
}, Ns = {
	key: 0,
	class: "feed-message"
}, Ps = {
	key: 1,
	class: "feed-chips"
}, Fs = {
	key: 0,
	class: "bubble-code-icon"
}, Is = {
	key: 1,
	class: "bubble-badge"
}, Z = 12, Ls = 12, Rs = 360, zs = 1e3, Bs = 15, Vs = /* @__PURE__ */ dr({
	__name: "FloatingBubble",
	setup(e) {
		let { bubbleBus: t, layout: n, settings: r, shell: i } = Ts(), a = "ontouchstart" in window || navigator.maxTouchPoints > 0, o = a ? 40 : 48, s = () => {
			let e = n.state.safeFrame;
			return {
				x: Math.max(e.left + Z, e.right - o - Z),
				y: Math.max(e.top + Z, e.bottom - o - Z)
			};
		}, c = r.state.bubblePosition ?? s(), l = /* @__PURE__ */ R(c.x), u = /* @__PURE__ */ R(c.y), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(!1), p = X(() => t.state.unreadCount), m = l.value, h = u.value, g = 0, _ = 0, v = 0, y = 0, b = null, x = () => {
			b &&= (clearTimeout(b), null);
		}, S = () => {
			let e = n.state.safeFrame, t = e.left + Z, r = Math.max(t, e.right - o - Z), i = e.top + Z, a = Math.max(i, e.bottom - o - Z);
			l.value = Math.max(t, Math.min(l.value, r)), u.value = Math.max(i, Math.min(u.value, a));
		}, C = () => {
			r.setBubblePosition({
				x: m,
				y: h
			});
		}, w = (e = zs) => {
			a && (x(), !(d.value || i.state.panelOpen) && (b = setTimeout(() => {
				!d.value && !i.state.panelOpen && E();
			}, e)));
		}, T = "right", E = () => {
			if (f.value) return;
			let e = n.state.safeFrame;
			if (e.width <= 0) return;
			m = l.value, h = u.value;
			let t = m + o / 2;
			t - e.left <= e.right - t ? (l.value = e.left - o + Bs, T = "left") : (l.value = e.right - Bs, T = "right"), f.value = !0;
		}, D = (e = !0) => {
			if (!f.value) return;
			let t = n.state.safeFrame;
			T === "left" ? l.value = t.left + Z : l.value = t.right - o - Z, f.value = !1, e && w();
		}, O = () => {
			!a || i.state.panelOpen || (f.value && D(!1), w(Es));
		};
		Nn(() => [
			n.state.safeFrame.left,
			n.state.safeFrame.top,
			n.state.safeFrame.right,
			n.state.safeFrame.bottom
		], () => {
			if (!r.state.bubblePosition) {
				let e = s();
				l.value = e.x, u.value = e.y, m = l.value, h = u.value;
				return;
			}
			f.value || (S(), m = l.value, h = u.value);
		}, { immediate: !0 }), Nn(() => i.state.panelOpen, (e) => {
			e ? (f.value && D(!1), x()) : w();
		}), Nn(() => t.state.unreadCount, (e, t) => {
			e > (t ?? 0) && O();
		}), Er(() => {
			w();
		}), Ar(() => {
			x();
		});
		let ee = (e) => {
			e && i.openPanel(e);
		}, k = X(() => {
			let e = n.state.viewportFrame, t = n.state.safeFrame, r = Math.min(Rs, Math.max(0, t.width - Z * 2)), i = t.left + Z, a = Math.max(i, t.right - r - Z), s = Math.min(Math.max(l.value - r + o - 6, i), a), c = Math.max(u.value - Ls - (t.top + Z), 0), d = Math.max(t.bottom - (u.value + o + Ls + Z), 0), f = c >= 140 || c >= d;
			return r <= 0 ? {
				className: "below",
				style: { display: "none" }
			} : {
				className: f ? "above" : "below",
				style: f ? {
					left: `${s}px`,
					bottom: `${Math.max(0, e.bottom - u.value + Ls)}px`,
					maxWidth: `${r}px`,
					maxHeight: `${c}px`
				} : {
					left: `${s}px`,
					top: `${u.value + o + Ls}px`,
					maxWidth: `${r}px`,
					maxHeight: `${d}px`
				}
			};
		}), te = (e) => {
			f.value && D(!1), d.value = !0, g = e.clientX, _ = e.clientY, v = l.value, y = u.value, e.currentTarget.setPointerCapture(e.pointerId);
		}, ne = (e) => {
			d.value && (l.value = v + (e.clientX - g), u.value = y + (e.clientY - _), S());
		}, A = (e) => {
			d.value && (d.value = !1, e.currentTarget.releasePointerCapture(e.pointerId), m = l.value, h = u.value, C(), w(), Math.abs(e.clientX - g) < 5 && Math.abs(e.clientY - _) < 5 && i.togglePanel());
		}, re = () => {
			f.value ? D() : w();
		}, j = () => {
			w();
		}, ie = X(() => {
			let e = r.state.customBubbleIcon;
			return e ? {
				backgroundImage: `url(${e})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat"
			} : {};
		});
		return (e, n) => (W(), G("div", {
			class: M(["floating-bubble-container", {
				"is-docked": f.value,
				"is-dragging": d.value,
				"is-mobile": Kt(a)
			}]),
			style: ce({
				left: `${l.value}px`,
				top: `${u.value}px`
			})
		}, [K("div", {
			class: M(["feed-stream", k.value.className]),
			style: ce(k.value.style)
		}, [q(Zo, { name: "feed-slide" }, {
			default: En(() => [(W(!0), G(H, null, Br(Kt(t).state.queue, (e) => (W(), G("div", {
				key: e.id,
				class: M(["feed-item", [e.level, {
					clickable: !!e.panelTabId,
					"with-chips": !!e.chips?.length
				}]]),
				onClick: (t) => ee(e.panelTabId)
			}, [K("div", { class: M(["feed-indicator", e.source]) }, null, 2), K("div", ks, [
				K("div", As, [K("span", js, N(e.title), 1), e.repeatCount > 1 ? (W(), G("span", Ms, "x" + N(e.repeatCount), 1)) : J("", !0)]),
				e.message ? (W(), G("span", Ns, N(e.message), 1)) : J("", !0),
				e.chips?.length ? (W(), G("div", Ps, [(W(!0), G(H, null, Br(e.chips, (t, n) => (W(), G("span", {
					key: `${e.id}-${n}-${t.tone}-${t.label}`,
					class: "feed-chip"
				}, [K("span", { class: M(["feed-chip-dot", t.tone]) }, null, 2), K("span", null, N(t.label), 1)]))), 128))])) : J("", !0)
			])], 10, Os))), 128))]),
			_: 1
		})], 6), K("div", {
			class: M(["bubble-btn", { "is-transparent": Kt(r).state.customBubbleBgTransparent && Kt(r).state.customBubbleIcon }]),
			style: ce(ie.value),
			onPointerdown: hs(te, ["stop", "prevent"]),
			onPointermove: ne,
			onPointerup: A,
			onMouseenter: re,
			onMouseleave: j
		}, [Kt(r).state.customBubbleIcon ? J("", !0) : (W(), G("span", Fs, "</>")), p.value > 0 ? (W(), G("span", Is, N(p.value), 1)) : J("", !0)], 38)], 6));
	}
}), Hs = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Us = /* @__PURE__ */ Hs(Vs, [["__scopeId", "data-v-7998d7b1"]]), Ws = { class: "main-panel-header" }, Gs = { class: "main-panel-title" }, Ks = { class: "main-panel-body" }, qs = {
	key: 1,
	class: "main-panel-empty"
}, Js = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "MainPanel",
	setup(e) {
		let { registry: t, shell: n, i18n: r } = Ts(), i = X(() => t.getActiveFeatures()[0] ?? null), a = X(() => i.value ? r.t(i.value.titleKey) : r.t("novelSpice.title"));
		return (e, t) => (W(), G("div", {
			class: "main-panel-backdrop",
			onClick: t[3] ||= (e) => Kt(n).closePanel()
		}, [K("div", {
			class: "main-panel-window",
			onClick: t[2] ||= hs(() => {}, ["stop"])
		}, [K("header", Ws, [K("h2", Gs, N(a.value), 1), K("button", {
			class: "main-panel-close",
			"aria-label": "关闭",
			onClick: t[0] ||= (e) => Kt(n).closePanel()
		}, "✕")]), K("div", Ks, [i.value ? (W(), oa(Lr(i.value.component), {
			key: 0,
			controller: i.value.controller
		}, null, 8, ["controller"])) : (W(), G("div", qs, [
			t[4] ||= K("p", { class: "main-panel-empty-title" }, "小说加料器没有启用", -1),
			t[5] ||= K("p", { class: "main-panel-empty-hint" }, "请到酒馆的扩展设置里开启「小说加料器」。", -1),
			K("button", {
				class: "main-panel-empty-btn",
				onClick: t[1] ||= (e) => Kt(n).closePanel()
			}, "关闭")
		]))])])]));
	}
}), [["__scopeId", "data-v-f8f181ec"]]), Ys = /* @__PURE__ */ dr({
	__name: "App",
	setup(e) {
		let { layout: t, shell: n } = Ts(), r = X(() => n.state.panelOpen), i = X(() => ({
			"--ttce-viewport-left": `${t.state.viewportFrame.left}px`,
			"--ttce-viewport-top": `${t.state.viewportFrame.top}px`,
			"--ttce-viewport-width": `${t.state.viewportFrame.width}px`,
			"--ttce-viewport-height": `${t.state.viewportFrame.height}px`,
			"--ttce-safe-inset-top": `${t.state.safeInsets.top}px`,
			"--ttce-safe-inset-right": `${t.state.safeInsets.right}px`,
			"--ttce-safe-inset-bottom": `${t.state.safeInsets.bottom}px`,
			"--ttce-safe-inset-left": `${t.state.safeInsets.left}px`
		}));
		return (e, t) => (W(), G("div", {
			class: "ttce-shell-root",
			style: ce(i.value)
		}, [q(Us), q(no, { name: "fade" }, {
			default: En(() => [r.value ? (W(), oa(Js, { key: 0 })) : J("", !0)]),
			_: 1
		})], 4));
	}
});
function Xs(e) {
	return {
		bookId: e,
		lastChapterId: null,
		scrollRatio: 0,
		scrollAnchor: null,
		dialog: null,
		updatedAt: Date.now()
	};
}
var Zs = /^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,79}$/;
function Qs(e) {
	let t = Math.random().toString(36).slice(2, 8);
	return `${e}-${Date.now().toString(36)}-${t}`;
}
function $s(e) {
	return typeof e == "string" && Zs.test(e);
}
function ec(e, t) {
	return $s(e) ? e : Qs(t);
}
function tc(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : Date.now();
}
function nc(e) {
	return e.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").replace(/\u0000/g, "");
}
function rc(e, t) {
	return Math.max(0, Math.min(typeof e == "number" && Number.isFinite(e) ? Math.floor(e) : 0, Math.max(0, t)));
}
function ic(e) {
	return e.slice().sort((e, t) => e.anchor - t.anchor || e.order - t.order || e.createdAt - t.createdAt);
}
function ac(e) {
	let t = -1;
	for (let n of e.insertions) n.order > t && (t = n.order);
	return t + 1;
}
function oc(e, t = {}) {
	let n = ic(e.insertions).filter((e) => e.id !== t.excludeInsertionId), r = e.text, i = "", a = 0;
	for (let e of n) {
		let n = rc(e.anchor, r.length);
		n < a || (i += r.slice(a, n), i += t.markInsertions ? `\n【加料开始】\n${e.content}\n【加料结束】\n` : e.content, a = n);
	}
	return i += r.slice(a), i;
}
function sc(e, t, n, r) {
	let i = rc(t, e.text.length), a = ic(e.insertions).filter((e) => e.id !== r), o = 0;
	for (let t of a) {
		let r = rc(t.anchor, e.text.length);
		(r < i || r === i && t.order < n) && (o += t.content.length);
	}
	return i + o;
}
function cc(e, t, n, r) {
	let i = oc(e, { excludeInsertionId: r.excludeInsertionId }), a = sc(e, t, n, r.excludeInsertionId), o = Math.max(0, Math.floor(r.beforeChars)), s = Math.max(0, Math.floor(r.afterChars)), c = i.slice(Math.max(0, a - o), a), l = i.slice(a, a + s), u = i.slice(0, a).split("\n").length, d = i.split("\n").length;
	return {
		before: c,
		after: l,
		mergedOffset: a,
		percent: i.length > 0 ? Math.round(a / i.length * 100) : 0,
		paragraphIndex: u,
		paragraphCount: d
	};
}
function lc(e) {
	let t = ic(e.insertions), n = /* @__PURE__ */ new Map();
	for (let r of t) {
		let t = rc(r.anchor, e.text.length), i = n.get(t);
		i ? i.push(r) : n.set(t, [r]);
	}
	let r = Array.from(n.keys()).sort((e, t) => e - t), i = [], a = 0, o = (t, n) => {
		if (n <= t) return;
		let r = e.text.slice(t, n).split("\n"), a = 0;
		for (let n of r) {
			let r = t + a, o = r + n.length;
			if (n.length > 0) {
				let t = r > 0 ? e.text[r - 1] : "\n";
				i.push({
					kind: "text",
					key: `t-${r}`,
					text: n,
					origStart: r,
					origEnd: o,
					anchorAfter: o,
					continuation: t !== "\n"
				});
			}
			a += n.length + 1;
		}
	};
	for (let e of r) {
		o(a, e);
		for (let t of n.get(e) ?? []) i.push({
			kind: "insert",
			key: `i-${t.id}`,
			insertion: t
		});
		a = e;
	}
	return o(a, e.text.length), i;
}
function uc(e) {
	let t = 0;
	for (let n of e) /\s/.test(n) || (t += 1);
	return t;
}
function dc(e) {
	let t = 0;
	for (let n of e.chapters) t += uc(oc(n));
	return t;
}
function fc(e) {
	let t = 0;
	for (let n of e.chapters) t += n.insertions.length;
	return {
		id: e.id,
		title: e.title,
		chapterCount: e.chapters.length,
		wordCount: dc(e),
		enrichmentCount: t,
		createdAt: e.createdAt,
		updatedAt: e.updatedAt
	};
}
function pc(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = Array.isArray(t.chapters) ? t.chapters : [], r = [];
	for (let e of n) {
		if (!e || typeof e != "object") continue;
		let t = e, n = typeof t.text == "string" ? nc(t.text) : "", i = typeof t.title == "string" && t.title.trim() ? t.title.trim().slice(0, 160) : `第 ${r.length + 1} 章`, a = [], o = Array.isArray(t.insertions) ? t.insertions : [];
		for (let e of o) {
			if (!e || typeof e != "object") continue;
			let t = e, r = typeof t.content == "string" ? nc(t.content) : "";
			if (!r.trim()) continue;
			let i = tc(t.createdAt);
			a.push({
				id: ec(t.id, "ins"),
				anchor: rc(t.anchor, n.length),
				order: typeof t.order == "number" && Number.isFinite(t.order) ? Math.floor(t.order) : a.length,
				content: r,
				createdAt: i,
				updatedAt: typeof t.updatedAt == "number" ? tc(t.updatedAt) : i
			});
		}
		!n.trim() && a.length === 0 || r.push({
			id: ec(t.id, "ch"),
			title: i,
			text: n,
			insertions: a
		});
	}
	if (r.length === 0) return null;
	let i = tc(t.createdAt), a = typeof t.title == "string" && t.title.trim() ? t.title.trim().slice(0, 160) : "未命名小说";
	return {
		id: ec(t.id, "novel"),
		title: a,
		createdAt: i,
		updatedAt: typeof t.updatedAt == "number" ? tc(t.updatedAt) : i,
		chapters: r,
		sourceFileName: typeof t.sourceFileName == "string" ? t.sourceFileName : void 0
	};
}
function mc(e) {
	return typeof e == "string" ? nc(e) : "";
}
function hc(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let n = e, r = typeof t == "string" && t.trim() ? t.trim() : typeof n.bookId == "string" ? n.bookId.trim() : "";
	if (!r) return null;
	let i = n.scrollRatio, a = typeof i == "number" && Number.isFinite(i) ? Math.max(0, Math.min(1, i)) : 0, o = n.scrollAnchor, s = typeof o == "number" && Number.isFinite(o) && o >= 0 ? Math.floor(o) : null, c = typeof n.lastChapterId == "string" && n.lastChapterId.trim() ? n.lastChapterId : null, l = null, u = n.dialog;
	if (u && typeof u == "object" && !Array.isArray(u)) {
		let e = u;
		if (typeof e.chapterId == "string" && e.chapterId.trim()) {
			let t = e.anchor, n = typeof t == "number" && Number.isFinite(t) ? Math.max(0, Math.floor(t)) : 0, r = (Array.isArray(e.draftHistory) ? e.draftHistory : []).filter((e) => typeof e == "string").map((e) => nc(e)).filter((e) => e.trim().length > 0).slice(-30), i = e.rounds, a = typeof i == "number" && Number.isFinite(i) ? Math.max(0, Math.floor(i)) : 0;
			l = {
				chapterId: e.chapterId,
				anchor: n,
				insertionId: typeof e.insertionId == "string" && e.insertionId ? e.insertionId : null,
				selectedText: mc(e.selectedText),
				instruction: mc(e.instruction),
				feedback: mc(e.feedback),
				draft: mc(e.draft),
				draftHistory: r,
				rounds: a,
				manual: !!e.manual
			};
		}
	}
	let d = typeof n.updatedAt == "number" && Number.isFinite(n.updatedAt) && n.updatedAt > 0 ? Math.floor(n.updatedAt) : Date.now();
	return {
		bookId: r,
		lastChapterId: c,
		scrollRatio: a,
		scrollAnchor: s,
		dialog: l,
		updatedAt: d
	};
}
var gc = [
	/^第\s*[0-9０-９零〇一二三四五六七八九十百千万两]+\s*[章节回卷篇集部幕话].{0,60}$/,
	/^(?:chapter|chap\.?|ch\.?)\s*[0-9ivxlcdm]+(?:\s*[:：.\-—]?\s*.{0,60})?$/i,
	/^(?:序章|序言|楔子|引子|前言|尾声|终章|后记|番外[0-9一二三四五六七八九十]*|外传)(?:\s.*|[:：、.．\-—].*)?$/
], _c = 80, vc = 200, yc = 6e3, bc = 3e4;
function xc(e) {
	return e.trim().replace(/^#{1,6}\s+/, "").replace(/^\*\*(.+)\*\*$/, "$1").trim();
}
function Sc(e) {
	let t = xc(e);
	return !t || t.length > _c ? !1 : gc.some((e) => e.test(t));
}
function Cc(e) {
	return e.replace(/\.[^.\\/]+$/, "").trim();
}
function wc(e, t) {
	let n = [], r = "", i = () => {
		r.trim() && n.push(r), r = "";
	};
	for (let a of e.split("\n")) {
		if (a.length > t) {
			i();
			for (let e = 0; e < a.length; e += t) n.push(a.slice(e, e + t));
			continue;
		}
		r.length > 0 && r.length + a.length + 1 > t && i(), r += (r.length > 0 ? "\n" : "") + a;
	}
	return i(), n.filter((e) => e.trim().length > 0);
}
function Tc(e, t) {
	let n = nc(e), r = n.split("\n"), i = [];
	for (let e = 0; e < r.length; e += 1) Sc(r[e]) && i.push(e);
	let a = Cc(t) || "未命名小说", o = [];
	if (i.length === 0) o = wc(n, yc).map((e, t) => ({
		title: `第 ${t + 1} 部分`,
		text: e
	}));
	else {
		let e = r.slice(0, i[0]).join("\n").trim(), t = e.split("\n").map((e) => xc(e)).filter(Boolean);
		t.length > 0 && t[0].length <= 40 && (a = t[0].replace(/^《|》$/g, "")), e.length >= vc && o.push({
			title: "简介 / 序",
			text: e
		});
		for (let e = 0; e < i.length; e += 1) {
			let t = i[e], n = e + 1 < i.length ? i[e + 1] : r.length, a = xc(r[t]), s = r.slice(t + 1, n).join("\n").trim();
			s && o.push({
				title: a,
				text: s
			});
		}
	}
	let s = [];
	for (let e of o) {
		if (e.text.length <= bc) {
			s.push(e);
			continue;
		}
		let t = wc(e.text, bc);
		t.forEach((n, r) => {
			s.push({
				title: `${e.title}（${r + 1}/${t.length}）`,
				text: n
			});
		});
	}
	return s.length === 0 && s.push({
		title: "全文",
		text: n.trim()
	}), {
		title: a,
		chapters: s
	};
}
function Ec(e, t) {
	let n = Tc(e, t), r = Date.now();
	return {
		id: Qs("novel"),
		title: n.title,
		createdAt: r,
		updatedAt: r,
		chapters: n.chapters.map((e) => ({
			id: Qs("ch"),
			title: e.title,
			text: e.text,
			insertions: []
		})),
		sourceFileName: t || void 0
	};
}
function Dc(e, t = {}) {
	let n = [];
	t.includeTitle !== !1 && n.push(`《${e.title}》`);
	for (let r of e.chapters) {
		let e = oc(r, { markInsertions: t.markInsertions });
		n.push(`${r.title}\n\n${e.trim()}`);
	}
	return `${n.join("\n\n\n").trim()}\n`;
}
//#endregion
//#region src/features/novel-spice/prompt.ts
var Oc = "你是一位资深的中文小说编辑兼创作者，擅长在不破坏原作风格和设定的前提下为小说“加料”（补写、扩写、润色）。\n\n写作要求：\n1. 只输出要插入的正文内容，不要输出解释、标题、编号、注释、Markdown 代码块，也不要复述原文。\n2. 严格贴合小说已有的文风、人称、时态、语气、称呼和人物性格。\n3. 内容要与插入点前后的文字自然衔接，不违反既有剧情设定；除非用户要求，不要引入突兀的大转折。\n4. 若提供了“当前草稿”，请在保留其可取之处的基础上按要求继续优化，而不是另起炉灶。\n5. 若提供了“作者关注的原文片段”，要有针对性地围绕它来写。\n6. 可适当使用细节、动作、对话、心理和环境描写，但不要空泛堆砌形容词。";
function kc(e) {
	let t = cc(e.chapter, e.anchor, e.order, {
		beforeChars: e.contextBefore,
		afterChars: e.contextAfter,
		excludeInsertionId: e.excludeInsertionId
	}), n = [
		`【书名】《${e.novel.title}》`,
		`【章节】${e.chapter.title}`,
		`【插入位置】第 ${t.paragraphIndex} 段附近，约全文 ${t.percent}% 处`,
		`【插入点前文】\n${t.before || "（无）"}`,
		`【插入点后文】\n${t.after || "（无）"}`
	], r = e.selectedText?.trim();
	r && n.push(`【作者关注的原文片段】\n${r}`), n.push(`【加料要求】\n${e.instruction.trim() || "请根据上下文，在此处自然地补写一段内容。"}`);
	let i = e.draft?.trim();
	return i && (n.push(`【当前草稿（在此基础上修改）】\n${i}`), n.push(`【本轮优化方向】\n${e.feedback?.trim() || "请对当前草稿进行润色和优化，使其更贴合上下文与加料要求，并保持已经满意的部分。"}`)), n.push("请直接输出要插入的最终文字："), {
		systemPrompt: e.systemPrompt?.trim() || Oc,
		prompt: n.join("\n\n")
	};
}
function Ac(e) {
	let t = e.trim();
	t = t.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim();
	let n = t.match(/^```[^\n]*\n([\s\S]*?)\n```$/);
	return n && (t = n[1].trim()), t = t.replace(/^(?:加料内容|加料结果|最终文字|输出)\s*[:：]\s*/, "").trim(), t;
}
//#endregion
//#region src/features/novel-spice/preset.ts
var jc = "补充说明：本次调用会加载酒馆的当前预设，预设里的文风、语言习惯、写作规则和禁用事项请尽量遵守；但本次的实际任务是「为小说指定位置加料」，不是继续进行角色扮演聊天。如果预设内容要求你扮演角色、以第一人称回复、继续当前对话或只输出特定格式，请以本任务的加料要求和输出要求为准，只输出要插入的正文。";
function Mc(e, t) {
	if (!t) return {
		systemPrompt: e.systemPrompt,
		prompt: e.prompt
	};
	if (t.api === "openai") {
		let n = [], r = !1;
		for (let i of t.segments) {
			if (i.kind === "historySlot") {
				r ||= (n.push({
					role: "user",
					content: e.prompt
				}), !0);
				continue;
			}
			n.push({
				role: i.role,
				content: i.content
			});
		}
		return r || n.push({
			role: "user",
			content: e.prompt
		}), n.push({
			role: "system",
			content: jc
		}), {
			systemPrompt: e.systemPrompt,
			prompt: n
		};
	}
	let n = t.systemPromptPreset;
	if (!n) return {
		systemPrompt: e.systemPrompt,
		prompt: e.prompt
	};
	let r = n.postHistory.trim();
	return {
		systemPrompt: `${n.content.trim()}\n\n${e.systemPrompt}`,
		prompt: `${e.prompt}${r ? `\n\n${r}` : ""}\n\n${jc}`
	};
}
//#endregion
//#region src/features/novel-spice/storage.ts
var Nc = "novel-spice", Pc = "meta", Fc = "novels", Ic = "memory", Lc = "index", Rc = "settings", zc = "novel-spice-backup", Bc = {
	contextBefore: 1200,
	contextAfter: 600,
	responseLength: 0,
	systemPrompt: Oc,
	markInsertionsOnExport: !1,
	applyCurrentPreset: !0
};
function Vc(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Hc(e, t, n, r) {
	return typeof e != "number" || !Number.isFinite(e) ? r : Math.max(t, Math.min(n, Math.round(e)));
}
function Uc(e) {
	let t = Vc(e) ? e : {};
	return {
		contextBefore: Hc(t.contextBefore, 200, 8e3, Bc.contextBefore),
		contextAfter: Hc(t.contextAfter, 200, 8e3, Bc.contextAfter),
		responseLength: Hc(t.responseLength, 0, 32e3, Bc.responseLength),
		systemPrompt: typeof t.systemPrompt == "string" && t.systemPrompt.trim() ? t.systemPrompt : Bc.systemPrompt,
		markInsertionsOnExport: !!t.markInsertionsOnExport,
		applyCurrentPreset: typeof t.applyCurrentPreset == "boolean" ? t.applyCurrentPreset : Bc.applyCurrentPreset
	};
}
function Wc(e) {
	if (!Vc(e) || typeof e.id != "string" || typeof e.title != "string") return null;
	let t = (e) => typeof e == "number" && Number.isFinite(e) ? e : 0;
	return {
		id: e.id,
		title: e.title,
		chapterCount: t(e.chapterCount),
		wordCount: t(e.wordCount),
		enrichmentCount: t(e.enrichmentCount),
		createdAt: t(e.createdAt),
		updatedAt: t(e.updatedAt)
	};
}
function Gc(e) {
	return !Vc(e) || !Array.isArray(e.novels) ? [] : e.novels.map((e) => Wc(e)).filter((e) => e !== null);
}
function Kc(e) {
	let t = e.getExtensionStore(), n = Nc, r = Promise.resolve(), i = (e) => {
		let t = r.then(e, e);
		return r = t.then(() => void 0, () => void 0), t;
	}, a = async () => {
		let e = await t.tryGetJson({
			namespace: n,
			table: Pc,
			key: Lc
		});
		if (e.found) return Gc(e.value);
		let r = await t.listKeys({
			namespace: n,
			table: Fc
		}), i = [];
		for (let e of r) {
			let t = await s(e);
			t && i.push(fc(t));
		}
		return await o(i), i;
	}, o = async (e) => {
		let r = e.slice().sort((e, t) => t.updatedAt - e.updatedAt);
		await t.setJson({
			namespace: n,
			table: Pc,
			key: Lc,
			value: { novels: r }
		});
	}, s = async (e) => {
		let r = await t.tryGetJson({
			namespace: n,
			table: Fc,
			key: e
		});
		return r.found ? pc(r.value) : null;
	}, c = async (e) => {
		let r = await t.tryGetJson({
			namespace: n,
			table: Ic,
			key: e
		});
		return r.found ? hc(r.value, e) : null;
	}, l = async (e) => {
		let t = (await a()).filter((t) => t.id !== e.id);
		t.push(e), await o(t);
	};
	return {
		loadIndex: () => i(async () => (await a()).sort((e, t) => t.updatedAt - e.updatedAt)),
		loadNovel: (e) => i(() => s(e)),
		saveNovel: (e) => i(async () => {
			await t.setJson({
				namespace: n,
				table: Fc,
				key: e.id,
				value: e
			});
			let r = fc(e);
			return await l(r), r;
		}),
		deleteNovel: (e) => i(async () => {
			await t.deleteJson({
				namespace: n,
				table: Fc,
				key: e
			}), await t.deleteJson({
				namespace: n,
				table: Ic,
				key: e
			}), await o((await a()).filter((t) => t.id !== e));
		}),
		loadMemory: (e) => i(() => c(e)),
		saveMemory: (e) => i(async () => {
			let r = hc(e, e.bookId);
			if (!r) throw Error("阅读记忆数据无效，无法保存。");
			await t.setJson({
				namespace: n,
				table: Ic,
				key: r.bookId,
				value: r
			});
		}),
		deleteMemory: (e) => i(async () => {
			await t.deleteJson({
				namespace: n,
				table: Ic,
				key: e
			});
		}),
		loadSettings: () => i(async () => {
			let e = await t.tryGetJson({
				namespace: n,
				table: Pc,
				key: Rc
			});
			return Uc(e.found ? e.value : null);
		}),
		saveSettings: (e) => i(async () => {
			await t.setJson({
				namespace: n,
				table: Pc,
				key: Rc,
				value: Uc(e)
			});
		}),
		exportBackup: () => i(async () => {
			let e = await a(), r = [], i = [];
			for (let t of e) {
				let e = await s(t.id);
				e && r.push(e);
				let n = await c(t.id);
				n && i.push(n);
			}
			let o = await t.tryGetJson({
				namespace: n,
				table: Pc,
				key: Rc
			});
			return {
				format: zc,
				version: 2,
				exportedAt: Date.now(),
				settings: Uc(o.found ? o.value : null),
				novels: r,
				memories: i
			};
		}),
		importBackup: (e) => i(async () => {
			if (!Vc(e) || !Array.isArray(e.novels)) throw Error("不是小说加料器的备份文件（缺少 novels 列表）。");
			if (e.format !== void 0 && e.format !== "novel-spice-backup") throw Error("不是小说加料器的备份文件（format 不匹配）。");
			let r = [];
			for (let t of e.novels) {
				let e = pc(t);
				e && r.push(e);
			}
			if (r.length === 0) throw Error("备份中没有可用的小说数据。");
			let i = await a();
			for (let e of r) await t.setJson({
				namespace: n,
				table: Fc,
				key: e.id,
				value: e
			});
			let s = new Set(r.map((e) => e.id)), c = i.filter((e) => !s.has(e.id));
			for (let e of r) c.push(fc(e));
			await o(c);
			let l = Array.isArray(e.memories) ? e.memories : [], u = /* @__PURE__ */ new Map();
			for (let e of l) {
				let t = hc(e);
				t && s.has(t.bookId) && u.set(t.bookId, t);
			}
			for (let e of r) {
				let r = u.get(e.id);
				r ? await t.setJson({
					namespace: n,
					table: Ic,
					key: e.id,
					value: r
				}) : await t.deleteJson({
					namespace: n,
					table: Ic,
					key: e.id
				});
			}
			let d = null;
			return e.settings !== void 0 && (d = Uc(e.settings), await t.setJson({
				namespace: n,
				table: Pc,
				key: Rc,
				value: d
			})), {
				novels: r,
				settings: d,
				memories: [...u.values()]
			};
		})
	};
}
//#endregion
//#region src/features/novel-spice/download.ts
function qc(e = /* @__PURE__ */ new Date()) {
	let t = (e) => String(e).padStart(2, "0");
	return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`;
}
function Jc(e, t = "novel") {
	return e.replace(/[\\/:*?"<>|]/g, "_").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || t;
}
function Yc(e, t, n = "text/plain;charset=utf-8") {
	let r = new Blob([t], { type: n }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = e, a.rel = "noopener", a.style.display = "none", document.body.appendChild(a), a.click(), a.remove(), window.setTimeout(() => URL.revokeObjectURL(i), 6e4);
}
function Xc(e, t) {
	try {
		return new TextDecoder(t, { fatal: !0 }).decode(e);
	} catch {
		return null;
	}
}
async function Zc(e) {
	let t = await e.arrayBuffer(), n = new Uint8Array(t);
	if (n.length >= 2 && n[0] === 255 && n[1] === 254) return {
		text: new TextDecoder("utf-16le").decode(t),
		encoding: "utf-16le"
	};
	if (n.length >= 2 && n[0] === 254 && n[1] === 255) return {
		text: new TextDecoder("utf-16be").decode(t),
		encoding: "utf-16be"
	};
	if (n.length >= 4 && n.length % 2 == 0) {
		let e = 0, r = 0, i = Math.min(n.length, 4096);
		for (let t = 0; t < i; t += 1) n[t] === 0 && (t % 2 == 0 ? e += 1 : r += 1);
		if (r > i / 4 && e === 0) return {
			text: new TextDecoder("utf-16le").decode(t),
			encoding: "utf-16le"
		};
		if (e > i / 4 && r === 0) return {
			text: new TextDecoder("utf-16be").decode(t),
			encoding: "utf-16be"
		};
	}
	let r = Xc(t, "utf-8");
	if (r !== null) return {
		text: r,
		encoding: "utf-8"
	};
	for (let e of ["gb18030", "big5"]) {
		let n = Xc(t, e);
		if (n !== null && !n.includes("�")) return {
			text: n,
			encoding: e
		};
	}
	return {
		text: new TextDecoder("utf-8").decode(t),
		encoding: "utf-8"
	};
}
//#endregion
//#region src/features/novel-spice/controller.ts
function Qc(e) {
	return e instanceof Error && e.message ? e.message : typeof e == "string" && e ? e : "发生了未知错误。";
}
function $c(e, t, n = !1) {
	return e.length <= t ? e : n ? e.slice(e.length - t) : e.slice(0, t);
}
function el(e) {
	let t = /* @__PURE__ */ Nt({
		ready: !1,
		initError: null,
		busyLabel: null,
		novels: [],
		activeNovel: null,
		activeChapterId: null,
		view: "shelf",
		memory: null,
		pendingScrollRatio: 0,
		pendingScrollAnchor: null,
		scrollRestoreToken: 0,
		settings: { ...Bc },
		settingsDraft: null,
		dialog: null,
		pendingDeleteNovel: null,
		pendingDataImport: null,
		toast: null
	}), n = null, r = null, i = 0, a = () => (n ||= Kc(e.host), n), o = () => {
		r &&= (clearTimeout(r), null), t.toast = null;
	}, s = (e, n = "info") => {
		o(), i += 1, t.toast = {
			id: i,
			text: e,
			tone: n
		}, r = setTimeout(() => {
			t.toast = null, r = null;
		}, n === "error" ? 6e3 : 3500);
	}, c = async (e, n) => {
		if (!t.busyLabel) {
			t.busyLabel = e;
			try {
				await n();
			} catch (e) {
				s(Qc(e), "error");
			} finally {
				t.busyLabel = null;
			}
		}
	}, l = () => !t.activeNovel || !t.activeChapterId ? null : t.activeNovel.chapters.find((e) => e.id === t.activeChapterId) ?? null, u = () => {
		let e = t.dialog;
		return !e || !t.activeNovel ? null : t.activeNovel.chapters.find((t) => t.id === e.target.chapterId) ?? null;
	}, d = () => {
		let e = t.dialog, n = u();
		return !e?.target.insertionId || !n ? null : n.insertions.find((t) => t.id === e.target.insertionId) ?? null;
	}, f = null, p = (e) => (t.memory && t.memory.bookId === e || (t.memory = Xs(e)), t.memory), m = async () => {
		f &&= (clearTimeout(f), null);
		let e = t.memory;
		if (!e) return;
		let n = JSON.parse(JSON.stringify(e));
		try {
			await a().saveMemory(n);
		} catch (e) {
			console.warn("[小说加料器] 保存记忆缓存失败", e);
		}
	}, h = (e = 350) => {
		f && clearTimeout(f), f = setTimeout(() => {
			f = null, m();
		}, e);
	}, g = async () => {
		await m();
	}, _ = () => {
		f &&= (clearTimeout(f), null);
	}, v = (e) => {
		let n = t.activeNovel;
		if (!e || !n) return;
		let r = p(n.id);
		r.dialog = {
			chapterId: e.target.chapterId,
			anchor: e.target.anchor,
			insertionId: e.target.insertionId ?? null,
			selectedText: e.target.selectedText ?? "",
			instruction: e.instruction,
			feedback: e.feedback,
			draft: e.draft,
			draftHistory: e.draftHistory.slice(-30),
			rounds: e.rounds,
			manual: e.manual
		}, r.updatedAt = Date.now();
	}, y = (e, n, r) => {
		let i = t.memory?.dialog;
		return !i || i.chapterId !== e || i.insertionId !== r || r === null && i.anchor !== n ? null : i;
	}, b = (e) => {
		let n = t.activeNovel;
		if (!n) return;
		let r = p(n.id);
		r.lastChapterId = e, r.scrollRatio = 0, r.scrollAnchor = null, r.updatedAt = Date.now(), t.pendingScrollRatio = 0, t.pendingScrollAnchor = null, t.scrollRestoreToken += 1, h(200);
	}, x = (e, n, r, i) => {
		let a = cc(e, n, r, {
			beforeChars: Math.min(t.settings.contextBefore, 600),
			afterChars: Math.min(t.settings.contextAfter, 400),
			excludeInsertionId: i
		});
		return {
			before: $c(a.before, 360, !0),
			after: $c(a.after, 260),
			percent: a.percent,
			paragraphIndex: a.paragraphIndex,
			paragraphCount: a.paragraphCount
		};
	}, S = async () => {
		let e = t.activeNovel;
		if (!e) throw Error("当前没有打开的小说。");
		e.updatedAt = Date.now();
		let n = JSON.parse(JSON.stringify(e)), r = await a().saveNovel(n), i = t.novels.filter((e) => e.id !== r.id);
		return i.push(r), t.novels = i.sort((e, t) => t.updatedAt - e.updatedAt), r;
	}, C = (e, n, r) => {
		t.dialog = null;
		let i = n ?? Xs(e.id);
		i.bookId = e.id;
		let a = (t) => typeof t == "string" && e.chapters.some((e) => e.id === t), o = a(r) ? r : null, s = a(i.lastChapterId) ? i.lastChapterId : null, c = o ?? s ?? e.chapters[0]?.id ?? null, l = c !== null && c === s;
		t.activeNovel = e, t.view = "reader", t.activeChapterId = c, t.memory = i, t.pendingScrollRatio = l ? i.scrollRatio : 0, t.pendingScrollAnchor = l ? i.scrollAnchor : null, t.scrollRestoreToken += 1, l || (i.lastChapterId = c, i.scrollRatio = 0, i.scrollAnchor = null, i.updatedAt = Date.now()), h(200);
	};
	Nn(() => t.dialog, (e) => {
		e && (v(e), h(350));
	}, { deep: !0 });
	let w = async (e) => t.activeNovel?.id === e ? t.activeNovel : a().loadNovel(e), T = (e, n, r) => {
		let i = t.activeNovel?.chapters.find((t) => t.id === e);
		if (!i) return;
		let a = rc(n, i.text.length), o = y(e, a, null), s = ac(i);
		t.dialog = {
			target: {
				chapterId: e,
				anchor: a,
				selectedText: r?.trim() || o?.selectedText.trim() || void 0
			},
			instruction: o?.instruction ?? "",
			feedback: o?.feedback ?? "",
			draft: o?.draft ?? "",
			originalDraft: "",
			draftHistory: o ? o.draftHistory.slice() : [],
			rounds: o?.rounds ?? 0,
			isGenerating: !1,
			manual: o?.manual ?? !1,
			error: null,
			context: x(i, a, s)
		}, v(t.dialog), h(150);
	}, E = (e) => {
		let n = l();
		if (!n) return;
		let r = n.insertions.find((t) => t.id === e);
		if (!r) return;
		let i = y(n.id, r.anchor, r.id);
		t.dialog = {
			target: {
				chapterId: n.id,
				anchor: r.anchor,
				insertionId: r.id
			},
			instruction: i?.instruction ?? "",
			feedback: i?.feedback ?? "",
			draft: i ? i.draft : r.content,
			originalDraft: r.content,
			draftHistory: i ? i.draftHistory.slice() : [],
			rounds: i?.rounds ?? 0,
			isGenerating: !1,
			manual: i?.manual ?? !1,
			error: null,
			context: x(n, r.anchor, r.order, r.id)
		}, v(t.dialog), h(150);
	}, D = () => {
		t.memory?.dialog && (t.memory.dialog = null, t.memory.updatedAt = Date.now(), h(150));
	};
	return {
		state: t,
		async activate() {
			if (!t.ready) try {
				n = Kc(e.host);
				let [r, i] = await Promise.all([n.loadSettings(), n.loadIndex()]);
				t.settings = r, t.novels = i, t.ready = !0, t.initError = null;
			} catch (e) {
				t.initError = Qc(e);
			}
		},
		async deactivate() {
			t.dialog && v(t.dialog), await g(), o(), t.dialog = null, t.settingsDraft = null, t.pendingDeleteNovel = null, t.pendingDataImport = null;
		},
		async importNovelFile(e) {
			await c("正在导入小说…", async () => {
				if (e.size > 50 * 1024 * 1024) throw Error("文件超过 50 MB，暂不支持导入这么大的小说。");
				let n = await Zc(e);
				if (!n.text.trim()) throw Error("文件内容为空。");
				let r = Ec(n.text, e.name), i = await a().saveNovel(r);
				t.novels = [i, ...t.novels.filter((e) => e.id !== i.id)].sort((e, t) => t.updatedAt - e.updatedAt), C(r, Xs(r.id));
				let o = i.wordCount.toLocaleString("zh-CN");
				s(`已导入《${r.title}》：${r.chapters.length} 章，约 ${o} 字（${n.encoding.toUpperCase()}）`, "success");
			});
		},
		async openNovel(e) {
			await c("正在打开小说…", async () => {
				await g();
				let t = await a().loadNovel(e);
				if (!t) throw Error("没有找到这本小说，可能已被删除。");
				C(t, await a().loadMemory(e));
			});
		},
		closeNovel() {
			t.dialog && v(t.dialog), g(), t.dialog = null, t.activeNovel = null, t.activeChapterId = null, t.memory = null, t.pendingScrollRatio = 0, t.pendingScrollAnchor = null, t.scrollRestoreToken += 1, t.view = "shelf";
		},
		requestDeleteNovel(e) {
			t.pendingDeleteNovel = t.novels.find((t) => t.id === e) ?? null;
		},
		cancelDeleteNovel() {
			t.pendingDeleteNovel = null;
		},
		async confirmDeleteNovel() {
			let e = t.pendingDeleteNovel;
			e && await c("正在删除…", async () => {
				t.activeNovel?.id === e.id && _(), await a().deleteNovel(e.id), t.novels = t.novels.filter((t) => t.id !== e.id), t.activeNovel?.id === e.id && (t.dialog = null, t.activeNovel = null, t.activeChapterId = null, t.memory = null, t.pendingScrollRatio = 0, t.pendingScrollAnchor = null, t.scrollRestoreToken += 1, t.view = "shelf"), t.pendingDeleteNovel = null, s(`已删除《${e.title}》`, "success");
			});
		},
		async exportNovel(e) {
			await c("正在导出小说…", async () => {
				let n = await w(e);
				if (!n) throw Error("没有找到这本小说。");
				let r = Dc(n, { markInsertions: t.settings.markInsertionsOnExport }), i = `${Jc(n.title)}.txt`;
				Yc(i, r, "text/plain;charset=utf-8"), s(`已导出 ${i}`, "success");
			});
		},
		async exportAllData() {
			await c("正在打包数据…", async () => {
				let e = await a().exportBackup(), t = JSON.stringify(e, null, 2);
				Yc(`novel-spice-backup-${qc()}.json`, t, "application/json;charset=utf-8"), s(`已导出 ${e.novels.length} 本小说、${e.memories.length} 条记忆与设置`, "success");
			});
		},
		async requestDataImport(e) {
			try {
				if (e.size > 100 * 1024 * 1024) throw Error("备份文件超过 100 MB，无法导入。");
				let n = await Zc(e), r;
				try {
					r = JSON.parse(n.text);
				} catch {
					throw Error("文件不是有效的 JSON。");
				}
				if (!r || typeof r != "object" || !Array.isArray(r.novels)) throw Error("不是小说加料器的备份文件（缺少 novels 列表）。");
				let i = r;
				t.pendingDataImport = {
					fileName: e.name,
					payload: r,
					novelCount: i.novels.length,
					hasSettings: i.settings !== void 0
				};
			} catch (e) {
				s(Qc(e), "error");
			}
		},
		cancelDataImport() {
			t.pendingDataImport = null;
		},
		async confirmDataImport() {
			let e = t.pendingDataImport;
			e && await c("正在导入备份…", async () => {
				await g();
				let n = await a().importBackup(e.payload);
				if (n.settings && (t.settings = { ...n.settings }), t.novels = await a().loadIndex(), t.pendingDataImport = null, t.activeNovel) {
					let e = n.novels.find((e) => e.id === t.activeNovel?.id);
					e && C(e, await a().loadMemory(e.id));
				}
				s(`已导入 ${n.novels.length} 本小说${e.hasSettings ? "（已应用备份中的设置）" : ""}`, "success");
			});
		},
		selectChapter(e) {
			t.activeNovel && t.activeNovel.chapters.some((t) => t.id === e) && t.activeChapterId !== e && (t.activeChapterId = e, b(e));
		},
		goAdjacentChapter(e) {
			let n = t.activeNovel;
			if (!n) return;
			let r = n.chapters.findIndex((e) => e.id === t.activeChapterId);
			if (r < 0) return;
			let i = Math.max(0, Math.min(n.chapters.length - 1, r + e)), a = n.chapters[i];
			a && a.id !== t.activeChapterId && (t.activeChapterId = a.id, b(a.id));
		},
		updateReaderScroll(e, n) {
			let r = t.activeNovel, i = l();
			if (!r || !i) return;
			let a = p(r.id), o = Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0, s = typeof n == "number" && Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
			a.lastChapterId === i.id && Math.abs(a.scrollRatio - o) < 5e-4 && a.scrollAnchor === s || (a.lastChapterId = i.id, a.scrollRatio = Math.round(o * 1e4) / 1e4, a.scrollAnchor = s, a.updatedAt = Date.now(), t.pendingScrollRatio = a.scrollRatio, t.pendingScrollAnchor = a.scrollAnchor, h(350));
		},
		openCreateDialog: T,
		openEditDialog: E,
		closeDialog() {
			t.dialog && (v(t.dialog), h(150)), t.dialog = null;
		},
		discardDialog() {
			t.dialog = null, D();
		},
		resumeRememberedDialog: () => {
			let e = t.activeNovel, n = t.memory?.dialog;
			if (!e || !n) return;
			let r = e.chapters.find((e) => e.id === n.chapterId);
			if (!r) {
				D(), s("上次加料所在的章节已不存在。", "error");
				return;
			}
			if (t.activeChapterId !== r.id && (t.activeChapterId = r.id, b(r.id)), n.insertionId) {
				let e = r.insertions.find((e) => e.id === n.insertionId);
				if (!e) {
					D(), s("上次编辑的加料已被删除。", "error");
					return;
				}
				E(e.id);
				return;
			}
			T(r.id, rc(n.anchor, r.text.length), n.selectedText || void 0);
		},
		clearRememberedDialog: D,
		appendInstruction(e) {
			let n = t.dialog;
			if (!n) return;
			let r = e.trim();
			r && (n.instruction = n.instruction.trim() ? `${n.instruction.trim()}；${r}` : r);
		},
		startManualDraft() {
			let e = t.dialog;
			e && (e.manual = !0, e.error = null);
		},
		async generate(n) {
			let r = t.dialog, i = t.activeNovel, a = u();
			if (!r || !i || !a || r.isGenerating) return;
			let o = !!r.target.insertionId;
			if (n === "fresh" && !o && !r.instruction.trim()) {
				r.error = "请先填写加料要求。";
				return;
			}
			r.isGenerating = !0, r.error = null;
			try {
				let o = d(), s = o ? o.order : ac(a), c = Mc(kc({
					novel: i,
					chapter: a,
					anchor: r.target.anchor,
					order: s,
					instruction: r.instruction,
					draft: n === "optimize" ? r.draft : void 0,
					feedback: n === "optimize" ? r.feedback : void 0,
					selectedText: r.target.selectedText,
					excludeInsertionId: r.target.insertionId,
					contextBefore: t.settings.contextBefore,
					contextAfter: t.settings.contextAfter,
					systemPrompt: t.settings.systemPrompt
				}), t.settings.applyCurrentPreset ? e.host.getCurrentPresetSnapshot() : null), l = Ac(await e.host.generateText({
					systemPrompt: c.systemPrompt,
					prompt: c.prompt,
					responseLength: t.settings.responseLength
				}));
				if (!l) throw Error("AI 返回内容为空，请重试。");
				r.draft.trim() && r.draftHistory.push(r.draft), r.draft = l, r.feedback = "", r.rounds += 1;
			} catch (e) {
				r.error = Qc(e);
			} finally {
				t.dialog === r && (r.isGenerating = !1);
			}
		},
		undoDraft() {
			let e = t.dialog;
			if (!e || e.draftHistory.length === 0) return;
			let n = e.draftHistory.pop();
			n !== void 0 && (e.draft = n);
		},
		async commitDraft() {
			let e = t.dialog, n = t.activeNovel, r = u();
			if (!e || !n || !r) return;
			let i = e.draft.trim();
			if (!i) {
				e.error = "内容为空，无法插入。";
				return;
			}
			if (t.busyLabel) return;
			v(e), h(150), t.busyLabel = "正在保存…";
			let a = e.target.insertionId, o = d(), c = o?.content, l = o?.updatedAt, f = null;
			try {
				let n = Date.now();
				if (a) {
					if (!o) throw Error("找不到要修改的加料，可能已被删除。");
					o.content = i, o.updatedAt = n;
				} else f = Qs("ins"), r.insertions.push({
					id: f,
					anchor: rc(e.target.anchor, r.text.length),
					order: ac(r),
					content: i,
					createdAt: n,
					updatedAt: n
				});
				await S(), t.dialog = null, s(a ? "已保存修改" : "已插入加料", "success");
			} catch (t) {
				o && c !== void 0 && l !== void 0 ? (o.content = c, o.updatedAt = l) : f && (r.insertions = r.insertions.filter((e) => e.id !== f)), e.error = Qc(t);
			} finally {
				t.busyLabel = null;
			}
		},
		async deleteDialogInsertion() {
			let e = t.dialog, n = u(), r = d();
			if (!e || !n || !r || t.busyLabel) return;
			t.busyLabel = "正在删除…";
			let i = n.insertions;
			try {
				n.insertions = n.insertions.filter((e) => e.id !== r.id), await S(), t.memory?.dialog && (t.memory.dialog = null, t.memory.updatedAt = Date.now(), h(150)), t.dialog = null, s("已删除这条加料", "success");
			} catch (t) {
				n.insertions = i, e.error = Qc(t);
			} finally {
				t.busyLabel = null;
			}
		},
		openSettings() {
			t.settingsDraft = { ...t.settings };
		},
		cancelSettings() {
			t.settingsDraft = null;
		},
		resetSettingsDraft() {
			t.settingsDraft = { ...Bc };
		},
		async saveSettings() {
			let e = t.settingsDraft;
			e && await c("正在保存设置…", async () => {
				let n = Uc(e);
				await a().saveSettings(n), t.settings = n, t.settingsDraft = null, s("设置已保存", "success");
			});
		},
		clearToast: o,
		dismissInitError() {
			t.initError = null;
		}
	};
}
//#endregion
//#region src/features/novel-spice/components/NovelShelf.vue?vue&type=script&setup=true&lang.ts
var tl = { class: "ns-shelf" }, nl = { class: "ns-shelf-header" }, rl = { class: "ns-shelf-actions" }, il = {
	key: 0,
	class: "ns-empty"
}, al = {
	key: 1,
	class: "ns-book-list"
}, ol = ["onClick"], sl = { class: "ns-book-title" }, cl = { class: "ns-book-meta" }, ll = { class: "ns-book-meta" }, ul = { class: "ns-book-actions" }, dl = ["onClick"], fl = ["onClick"], pl = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "NovelShelf",
	props: { controller: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ R(null), r = /* @__PURE__ */ R(null);
		function i(e) {
			let n = e.target, r = n.files?.[0];
			n.value = "", r && t.controller.importNovelFile(r);
		}
		function a(e) {
			let n = e.target, r = n.files?.[0];
			n.value = "", r && t.controller.requestDataImport(r);
		}
		function o(e) {
			let t = new Date(e), n = (e) => String(e).padStart(2, "0");
			return `${n(t.getMonth() + 1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`;
		}
		function s(e) {
			return e >= 1e4 ? `${(e / 1e4).toFixed(1)} 万` : String(e);
		}
		return (t, c) => (W(), G("div", tl, [K("header", nl, [
			c[5] ||= K("div", { class: "ns-shelf-heading" }, [K("h2", null, "小说书架"), K("p", null, "上传 TXT / MD 小说，在任意位置调用酒馆 AI 加料")], -1),
			K("div", rl, [
				K("button", {
					class: "ns-btn ns-btn--primary",
					onClick: c[0] ||= (e) => n.value?.click()
				}, "＋ 导入小说"),
				K("button", {
					class: "ns-btn",
					onClick: c[1] ||= (t) => e.controller.openSettings()
				}, "设置"),
				K("button", {
					class: "ns-btn",
					onClick: c[2] ||= (t) => e.controller.exportAllData()
				}, "导出数据"),
				K("button", {
					class: "ns-btn",
					onClick: c[3] ||= (e) => r.value?.click()
				}, "导入数据")
			]),
			K("input", {
				ref_key: "novelInput",
				ref: n,
				class: "ns-hidden-input",
				type: "file",
				accept: ".txt,.md,.text,text/plain,text/markdown",
				onChange: i
			}, null, 544),
			K("input", {
				ref_key: "dataInput",
				ref: r,
				class: "ns-hidden-input",
				type: "file",
				accept: ".json,application/json",
				onChange: a
			}, null, 544)
		]), e.controller.state.novels.length === 0 ? (W(), G("div", il, [
			c[6] ||= K("div", { class: "ns-empty-icon" }, "📖", -1),
			c[7] ||= K("p", { class: "ns-empty-title" }, "还没有小说", -1),
			c[8] ||= K("p", { class: "ns-empty-desc" }, [
				ma(" 点击「＋ 导入小说」选择本地 TXT / MD 文件。"),
				K("br"),
				ma(" 导入后会自动识别章节，然后就可以在任意位置加料了。 ")
			], -1),
			K("button", {
				class: "ns-btn ns-btn--primary",
				onClick: c[4] ||= (e) => n.value?.click()
			}, "导入第一本小说")
		])) : (W(), G("ul", al, [(W(!0), G(H, null, Br(e.controller.state.novels, (t) => (W(), G("li", {
			key: t.id,
			class: "ns-book-card"
		}, [K("button", {
			class: "ns-book-main",
			onClick: (n) => e.controller.openNovel(t.id)
		}, [
			K("span", sl, N(t.title), 1),
			K("span", cl, N(t.chapterCount) + " 章 · " + N(s(t.wordCount)) + " 字 · " + N(t.enrichmentCount > 0 ? `加料 ${t.enrichmentCount} 处` : "尚未加料"), 1),
			K("span", ll, "最近编辑 " + N(o(t.updatedAt)), 1)
		], 8, ol), K("div", ul, [K("button", {
			class: "ns-btn ns-btn--small",
			onClick: (n) => e.controller.exportNovel(t.id)
		}, "导出 TXT", 8, dl), K("button", {
			class: "ns-btn ns-btn--small ns-btn--danger",
			onClick: (n) => e.controller.requestDeleteNovel(t.id)
		}, " 删除 ", 8, fl)])]))), 128))]))]));
	}
}), [["__scopeId", "data-v-ccfe4da2"]]), ml = { class: "ns-reader" }, hl = { class: "ns-reader-head" }, gl = { class: "ns-reader-top" }, _l = ["title"], vl = { class: "ns-reader-top-actions" }, yl = { class: "ns-reader-tools" }, bl = ["disabled"], xl = ["value"], Sl = ["value"], Cl = ["disabled"], wl = {
	key: 0,
	class: "ns-memory-bar"
}, Tl = { class: "ns-memory-preview" }, El = { class: "ns-chapter-title" }, Dl = { class: "ns-chapter-meta-row" }, Ol = { class: "ns-chapter-info" }, kl = {
	key: 0,
	class: "ns-block-text"
}, Al = ["data-orig-start"], jl = ["onClick"], Ml = ["onClick", "onKeydown"], Nl = { class: "ns-insert-time" }, Pl = { class: "ns-insert-content" }, Fl = { class: "ns-chapter-end" }, Il = ["disabled"], Ll = ["disabled"], Rl = {
	key: 0,
	class: "ns-selection-bar"
}, zl = { class: "ns-selection-preview" }, Bl = {
	key: 1,
	class: "ns-reader-missing"
}, Vl = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "NovelReader",
	props: { controller: {} },
	setup(e) {
		let t = e, n = X(() => t.controller.state.activeNovel), r = X(() => {
			let e = n.value;
			return e ? e.chapters.find((e) => e.id === t.controller.state.activeChapterId) ?? e.chapters[0] ?? null : null;
		}), i = X(() => {
			let e = n.value, t = r.value;
			return !e || !t ? -1 : e.chapters.findIndex((e) => e.id === t.id);
		}), a = X(() => r.value ? lc(r.value) : []), o = X(() => r.value ? oc(r.value).length : 0), s = X(() => {
			let e = t.controller.state.memory?.dialog;
			return !e || e.insertionId || !e.instruction.trim() && !e.draft.trim() ? null : e;
		}), c = X(() => {
			let e = s.value;
			if (!e) return "";
			let t = (e.draft.trim() || e.instruction.trim()).replace(/\s+/g, " ");
			return t.length > 26 ? `${t.slice(0, 26)}…` : t;
		}), l = /* @__PURE__ */ R(null), u = /* @__PURE__ */ R(null), d = /* @__PURE__ */ R(null), f = 0;
		function p() {
			return !r.value;
		}
		function m(e) {
			let n = e.target;
			t.controller.selectChapter(n.value), d.value = null;
		}
		function h(e) {
			let n = r.value;
			n && (d.value = null, t.controller.openCreateDialog(n.id, e));
		}
		function g() {
			let e = r.value, n = d.value;
			!e || !n || (d.value = null, t.controller.openCreateDialog(e.id, n.anchor, n.text));
		}
		function _() {
			let e = r.value, t = l.value;
			if (!e || !t) return;
			let n = window.getSelection();
			if (!n || n.isCollapsed || n.rangeCount === 0) return;
			let i = n.getRangeAt(0);
			if (!t.contains(i.commonAncestorContainer)) return;
			let a = n.toString().replace(/[ \t]+\n/g, "\n").trim();
			if (!a) return;
			let o = i.endContainer, s = (o.nodeType === Node.TEXT_NODE ? o.parentElement : o)?.closest("[data-orig-start]");
			if (!s || !t.contains(s)) return;
			let c = Number(s.dataset.origStart ?? "0"), u = document.createRange();
			u.selectNodeContents(s);
			try {
				u.setEnd(o, i.endOffset);
			} catch {
				return;
			}
			let f = rc(c + u.toString().length, e.text.length), p = d.value;
			p && p.anchor === f && p.text === a || (d.value = {
				anchor: f,
				text: a
			});
		}
		function v() {
			f ||= window.requestAnimationFrame(() => {
				f = 0, _();
			});
		}
		let y = null;
		function b() {
			let e = u.value;
			if (!e) return {
				ratio: 0,
				anchor: null
			};
			let t = e.scrollHeight - e.clientHeight, n = t > 0 ? e.scrollTop / t : 0;
			if (e.scrollTop <= 2) return {
				ratio: 0,
				anchor: null
			};
			let r = e.getBoundingClientRect().top, i = null, a = e.querySelectorAll(".ns-para[data-orig-start]");
			for (let e of a) if (e.getBoundingClientRect().bottom > r + 1) {
				let t = Number(e.dataset.origStart);
				i = Number.isFinite(t) ? t : null;
				break;
			}
			return {
				ratio: Math.max(0, Math.min(1, n)),
				anchor: i
			};
		}
		function x() {
			if (!y) return;
			clearTimeout(y), y = null;
			let e = b();
			t.controller.updateReaderScroll(e.ratio, e.anchor);
		}
		function S() {
			y && clearTimeout(y), y = setTimeout(() => {
				y = null;
				let e = b();
				t.controller.updateReaderScroll(e.ratio, e.anchor);
			}, 250);
		}
		function C() {
			let e = u.value;
			if (!e) return;
			let n = t.controller.state.pendingScrollRatio;
			if (n <= .001) {
				e.scrollTop = 0;
				return;
			}
			let r = t.controller.state.pendingScrollAnchor;
			if (r !== null) {
				let t = e.querySelectorAll("[data-orig-start]");
				for (let n of t) if (Number(n.dataset.origStart) === r) {
					let t = n.getBoundingClientRect().top - e.getBoundingClientRect().top + e.scrollTop - 8;
					e.scrollTop = Math.max(0, t);
					return;
				}
			}
			let i = e.scrollHeight - e.clientHeight;
			e.scrollTop = i > 0 ? Math.max(0, Math.min(1, n)) * i : 0;
		}
		async function w() {
			d.value = null, await mn(), window.requestAnimationFrame(C);
		}
		function T() {
			x(), t.controller.closeNovel();
		}
		Nn(() => [
			t.controller.state.activeNovel?.id,
			t.controller.state.activeChapterId,
			t.controller.state.scrollRestoreToken
		], () => {
			y &&= (clearTimeout(y), null), w();
		}), Er(() => {
			document.addEventListener("selectionchange", v), w();
		}), kr(() => {
			x(), document.removeEventListener("selectionchange", v), f && window.cancelAnimationFrame(f);
		});
		function E(e) {
			let t = new Date(e), n = (e) => String(e).padStart(2, "0");
			return `${n(t.getMonth() + 1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`;
		}
		function D(e) {
			let t = e.replace(/\s+/g, " ").trim();
			return t.length > 24 ? `${t.slice(0, 24)}…` : t;
		}
		return (t, f) => (W(), G("div", ml, [n.value && r.value ? (W(), G(H, { key: 0 }, [
			K("header", hl, [
				K("div", gl, [
					K("button", {
						class: "ns-btn ns-btn--small",
						onClick: T
					}, "← 书架"),
					K("div", {
						class: "ns-reader-book",
						title: n.value.title
					}, N(n.value.title), 9, _l),
					K("div", vl, [K("button", {
						class: "ns-btn ns-btn--small",
						onClick: f[0] ||= (t) => e.controller.exportNovel(n.value.id)
					}, "导出"), K("button", {
						class: "ns-btn ns-btn--small",
						onClick: f[1] ||= (t) => e.controller.openSettings()
					}, "设置")])
				]),
				K("div", yl, [
					K("button", {
						class: "ns-btn ns-btn--small",
						disabled: i.value <= 0,
						onClick: f[2] ||= (t) => e.controller.goAdjacentChapter(-1)
					}, " 上一章 ", 8, bl),
					K("select", {
						class: "ns-chapter-select",
						value: r.value.id,
						onChange: m
					}, [(W(!0), G(H, null, Br(n.value.chapters, (e, t) => (W(), G("option", {
						key: e.id,
						value: e.id
					}, N(t + 1) + ". " + N(e.title), 9, Sl))), 128))], 40, xl),
					K("button", {
						class: "ns-btn ns-btn--small",
						disabled: i.value >= n.value.chapters.length - 1,
						onClick: f[3] ||= (t) => e.controller.goAdjacentChapter(1)
					}, " 下一章 ", 8, Cl)
				]),
				s.value ? (W(), G("div", wl, [K("button", {
					class: "ns-memory-main",
					onClick: f[4] ||= (t) => e.controller.resumeRememberedDialog()
				}, [f[11] ||= K("span", { class: "ns-memory-tag" }, "上次加料", -1), K("span", Tl, N(c.value), 1)]), K("button", {
					class: "ns-memory-clear",
					"aria-label": "清除上次加料记忆",
					onClick: f[5] ||= (t) => e.controller.clearRememberedDialog()
				}, " ✕ ")])) : J("", !0)
			]),
			K("div", {
				ref_key: "scrollRef",
				ref: u,
				class: "ns-reader-scroll",
				onScrollPassive: S
			}, [K("article", {
				ref_key: "articleRef",
				ref: l,
				class: "ns-article"
			}, [
				K("h3", El, N(r.value.title), 1),
				K("div", Dl, [K("p", Ol, " 第 " + N(i.value + 1) + " / " + N(n.value.chapters.length) + " 章 · " + N(o.value) + " 字 · 加料 " + N(r.value.insertions.length) + " 处 ", 1), K("button", {
					class: "ns-btn ns-btn--small",
					onClick: f[6] ||= (e) => h(0)
				}, "＋ 开头加料")]),
				f[14] ||= K("p", { class: "ns-read-tip" }, " 点段落末尾的「＋加料」可在该处插入；长按或拖选文字后，点底部按钮可针对选中处加料。 点已有的加料块可以再次编辑或让 AI 优化。 ", -1),
				(W(!0), G(H, null, Br(a.value, (t) => (W(), G(H, { key: t.key }, [t.kind === "text" ? (W(), G("div", kl, [K("p", {
					class: M(["ns-para", { "ns-para--continuation": t.continuation }]),
					"data-orig-start": t.origStart
				}, N(t.text), 11, Al), K("button", {
					class: "ns-inline-plus",
					title: "在此处加料",
					onClick: (e) => h(t.anchorAfter)
				}, " ＋加料 ", 8, jl)])) : (W(), G("div", {
					key: 1,
					class: "ns-insert-block",
					role: "button",
					tabindex: "0",
					onClick: (n) => e.controller.openEditDialog(t.insertion.id),
					onKeydown: _s((n) => e.controller.openEditDialog(t.insertion.id), ["enter"])
				}, [
					f[12] ||= K("span", { class: "ns-insert-tag" }, "✦ 加料", -1),
					K("span", Nl, N(E(t.insertion.updatedAt)), 1),
					f[13] ||= K("span", { class: "ns-insert-edit" }, "编辑 / 优化", -1),
					K("p", Pl, N(t.insertion.content), 1)
				], 40, Ml))], 64))), 128)),
				K("div", Fl, [K("button", {
					class: "ns-btn",
					disabled: i.value <= 0,
					onClick: f[7] ||= (t) => e.controller.goAdjacentChapter(-1)
				}, " 上一章 ", 8, Il), K("button", {
					class: "ns-btn",
					disabled: i.value >= n.value.chapters.length - 1,
					onClick: f[8] ||= (t) => e.controller.goAdjacentChapter(1)
				}, " 下一章 ", 8, Ll)])
			], 512)], 544),
			d.value ? (W(), G("div", Rl, [K("button", {
				class: "ns-selection-main",
				onClick: g
			}, [f[15] ||= K("span", { class: "ns-selection-label" }, "对所选文字加料", -1), K("span", zl, N(D(d.value.text)), 1)]), K("button", {
				class: "ns-selection-close",
				"aria-label": "取消选择",
				onClick: f[9] ||= (e) => d.value = null
			}, "✕")])) : J("", !0)
		], 64)) : p() ? (W(), G("div", Bl, [f[16] ||= K("p", null, "这本小说还没有章节内容。", -1), K("button", {
			class: "ns-btn",
			onClick: f[10] ||= (t) => e.controller.closeNovel()
		}, "返回书架")])) : J("", !0)]));
	}
}), [["__scopeId", "data-v-0b34bac9"]]), Hl = { class: "ns-modal ns-enrich" }, Ul = { class: "ns-modal-head" }, Wl = { class: "ns-enrich-title" }, Gl = { class: "ns-modal-sub" }, Kl = ["disabled"], ql = { class: "ns-modal-body" }, Jl = { class: "ns-location" }, Yl = { class: "ns-location-row" }, Xl = { class: "ns-location-text" }, Zl = {
	key: 0,
	class: "ns-selected-text"
}, Ql = { class: "ns-context-details" }, $l = { class: "ns-context-grid" }, eu = { class: "ns-context-text" }, tu = { class: "ns-context-text" }, nu = ["disabled"], ru = { class: "ns-chips" }, iu = ["disabled", "onClick"], au = {
	key: 0,
	class: "ns-hint-line"
}, ou = {
	key: 0,
	class: "ns-generate-block"
}, su = ["disabled"], cu = {
	key: 0,
	class: "ns-preset-hint"
}, lu = ["disabled"], uu = {
	key: 1,
	class: "ns-draft-section"
}, du = { class: "ns-draft-head" }, fu = {
	key: 0,
	class: "ns-rounds"
}, pu = ["disabled"], mu = { class: "ns-feedback" }, hu = ["disabled"], gu = { class: "ns-draft-actions" }, _u = ["disabled"], vu = ["disabled"], yu = ["disabled"], bu = {
	key: 0,
	class: "ns-generating-hint"
}, xu = {
	key: 2,
	class: "ns-error"
}, Su = { class: "ns-modal-foot" }, Cu = ["disabled"], wu = ["disabled"], Tu = ["disabled"], Eu = {
	key: 0,
	class: "ns-subconfirm"
}, Du = { class: "ns-subconfirm-card" }, Ou = { class: "ns-subconfirm-actions" }, ku = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "EnrichmentDialog",
	props: { controller: {} },
	setup(e) {
		let t = e, n = X(() => t.controller.state.dialog), r = X(() => t.controller.state.activeNovel?.title ?? ""), i = X(() => {
			let e = t.controller.state.activeNovel, r = n.value.target.chapterId;
			return e?.chapters.find((e) => e.id === r)?.title ?? "";
		}), a = X(() => !!n.value.target.insertionId), o = X(() => !!(n.value.draft || n.value.manual)), s = X(() => n.value.draft !== n.value.originalDraft), c = /* @__PURE__ */ R(!1), l = /* @__PURE__ */ R(!1), u = [
			"补充细节描写",
			"增加人物心理活动",
			"加入一段对话",
			"丰富环境与氛围",
			"补充动作细节",
			"更克制一些"
		];
		function d() {
			if (!n.value.isGenerating) {
				if (s.value) {
					c.value = !0;
					return;
				}
				t.controller.closeDialog();
			}
		}
		function f() {
			c.value = !1, t.controller.discardDialog();
		}
		async function p() {
			c.value = !1, await t.controller.generate("fresh");
		}
		async function m() {
			await t.controller.generate("optimize");
		}
		async function h() {
			await t.controller.commitDraft();
		}
		async function g() {
			if (a.value) {
				if (!l.value) {
					l.value = !0;
					return;
				}
				await t.controller.deleteDialogInsertion();
			}
		}
		return (t, s) => (W(), G("div", {
			class: "ns-modal-backdrop",
			onClick: hs(d, ["self"])
		}, [K("div", Hl, [
			K("header", Ul, [K("div", Wl, [K("h3", null, N(a.value ? "编辑加料" : "在这里加料"), 1), K("p", Gl, "《" + N(r.value) + "》 · " + N(i.value), 1)]), K("button", {
				class: "ns-modal-close",
				"aria-label": "关闭",
				disabled: n.value.isGenerating,
				onClick: d
			}, " ✕ ", 8, Kl)]),
			K("div", ql, [
				K("section", Jl, [
					K("div", Yl, [s[6] ||= K("span", { class: "ns-label" }, "插入位置", -1), K("span", Xl, " 第 " + N(n.value.context.paragraphIndex) + " 段附近 · 约全文 " + N(n.value.context.percent) + "% ", 1)]),
					n.value.target.selectedText ? (W(), G("div", Zl, [s[7] ||= K("span", { class: "ns-label" }, "你选中的原文片段", -1), K("p", null, N(n.value.target.selectedText), 1)])) : J("", !0),
					K("details", Ql, [s[10] ||= K("summary", null, "查看插入点上下文", -1), K("div", $l, [K("div", null, [s[8] ||= K("span", { class: "ns-label" }, "前文", -1), K("pre", eu, N(n.value.context.before || "（无）"), 1)]), K("div", null, [s[9] ||= K("span", { class: "ns-label" }, "后文", -1), K("pre", tu, N(n.value.context.after || "（无）"), 1)])])])
				]),
				K("section", null, [
					s[11] ||= K("label", {
						class: "ns-label",
						for: "ns-instruction"
					}, "加料要求", -1),
					Dn(K("textarea", {
						id: "ns-instruction",
						"onUpdate:modelValue": s[0] ||= (e) => n.value.instruction = e,
						class: "ns-textarea",
						rows: "3",
						placeholder: "例如：在这里加入一段女主发现信件后的心理活动，语气克制，带一点不安。",
						disabled: n.value.isGenerating
					}, null, 8, nu), [[cs, n.value.instruction]]),
					K("div", ru, [(W(), G(H, null, Br(u, (t) => K("button", {
						key: t,
						class: "ns-chip",
						disabled: n.value.isGenerating,
						onClick: (n) => e.controller.appendInstruction(t)
					}, N(t), 9, iu)), 64))]),
					a.value ? (W(), G("p", au, " 可以不填要求，直接让 AI 优化现有内容；也可以先写要求再点「重新生成」。 ")) : J("", !0)
				]),
				o.value ? (W(), G("section", uu, [
					K("div", du, [s[12] ||= K("label", {
						class: "ns-label",
						for: "ns-draft"
					}, "加料内容（可以直接手动修改）", -1), n.value.rounds > 0 ? (W(), G("span", fu, "已完成 " + N(n.value.rounds) + " 轮 AI", 1)) : J("", !0)]),
					Dn(K("textarea", {
						id: "ns-draft",
						"onUpdate:modelValue": s[2] ||= (e) => n.value.draft = e,
						class: "ns-textarea ns-draft-textarea",
						rows: "8",
						placeholder: "直接在这里写要插入的正文…",
						disabled: n.value.isGenerating
					}, null, 8, pu), [[cs, n.value.draft]]),
					K("div", mu, [s[13] ||= K("label", {
						class: "ns-label",
						for: "ns-feedback"
					}, "优化方向（可选）", -1), Dn(K("textarea", {
						id: "ns-feedback",
						"onUpdate:modelValue": s[3] ||= (e) => n.value.feedback = e,
						class: "ns-textarea",
						rows: "2",
						placeholder: "例如：再克制一点，少用形容词；或：把对话写得更口语化",
						disabled: n.value.isGenerating
					}, null, 8, hu), [[cs, n.value.feedback]])]),
					K("div", gu, [
						K("button", {
							class: "ns-btn ns-btn--primary",
							disabled: n.value.isGenerating || !n.value.draft.trim(),
							onClick: m
						}, N(n.value.isGenerating ? "AI 优化中…" : "让 AI 继续优化"), 9, _u),
						K("button", {
							class: "ns-btn",
							disabled: n.value.isGenerating,
							onClick: p
						}, " 重新生成 ", 8, vu),
						K("button", {
							class: "ns-btn",
							disabled: n.value.isGenerating || n.value.draftHistory.length === 0,
							onClick: s[4] ||= (t) => e.controller.undoDraft()
						}, " 撤销上一步 ", 8, yu)
					]),
					n.value.isGenerating ? (W(), G("p", bu, " 酒馆正在用当前模型生成，请稍候… ")) : J("", !0)
				])) : (W(), G("section", ou, [
					K("button", {
						class: "ns-btn ns-btn--primary ns-btn--wide",
						disabled: n.value.isGenerating,
						onClick: p
					}, N(n.value.isGenerating ? "AI 正在写…" : "调用酒馆 AI 生成加料"), 9, su),
					e.controller.state.settings.applyCurrentPreset ? (W(), G("p", cu, " 会同时加载酒馆当前的提示词预设；可在设置里关闭。 ")) : J("", !0),
					K("button", {
						class: "ns-manual-link",
						disabled: n.value.isGenerating,
						onClick: s[1] ||= (t) => e.controller.startManualDraft()
					}, " 不调用 AI，直接手动填写 ", 8, lu)
				])),
				n.value.error ? (W(), G("p", xu, N(n.value.error), 1)) : J("", !0)
			]),
			K("footer", Su, [
				a.value ? (W(), G("button", {
					key: 0,
					class: "ns-btn ns-btn--danger",
					disabled: n.value.isGenerating,
					onClick: g
				}, N(l.value ? "再点一次确认删除" : "删除这条加料"), 9, Cu)) : J("", !0),
				s[14] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn",
					disabled: n.value.isGenerating,
					onClick: d
				}, "取消", 8, wu),
				K("button", {
					class: "ns-btn ns-btn--primary",
					disabled: n.value.isGenerating || !n.value.draft.trim(),
					onClick: h
				}, N(a.value ? "保存修改" : "插入到这里"), 9, Tu)
			]),
			c.value ? (W(), G("div", Eu, [K("div", Du, [
				s[15] ||= K("h4", null, "放弃未保存的内容？", -1),
				K("p", null, "当前加料内容还没有" + N(a.value ? "保存" : "插入") + "，关闭后会丢失。", 1),
				K("div", Ou, [K("button", {
					class: "ns-btn",
					onClick: s[5] ||= (e) => c.value = !1
				}, "继续编辑"), K("button", {
					class: "ns-btn ns-btn--danger-solid",
					onClick: f
				}, "丢弃并关闭")])
			])])) : J("", !0)
		])]));
	}
}), [["__scopeId", "data-v-37ac01cc"]]), Au = { class: "ns-modal ns-settings" }, ju = { class: "ns-modal-head" }, Mu = { class: "ns-modal-body" }, Nu = { class: "ns-field-grid" }, Pu = { class: "ns-field" }, Fu = { class: "ns-field" }, Iu = { class: "ns-field" }, Lu = { class: "ns-field" }, Ru = { class: "ns-check-row" }, zu = { class: "ns-check-row" }, Bu = { class: "ns-modal-foot" }, Vu = ["disabled"], Hu = ["disabled"], Uu = ["disabled"], Wu = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "SettingsDialog",
	props: { controller: {} },
	setup(e) {
		let t = e, n = X(() => t.controller.state.settingsDraft), r = X(() => !!t.controller.state.busyLabel);
		return (t, i) => (W(), G("div", {
			class: "ns-modal-backdrop",
			onClick: i[10] ||= hs((t) => e.controller.cancelSettings(), ["self"])
		}, [K("div", Au, [
			K("header", ju, [i[11] ||= K("div", null, [K("h3", null, "加料设置"), K("p", { class: "ns-modal-sub" }, "上下文长度、当前预设、回复长度与系统提示词")], -1), K("button", {
				class: "ns-modal-close",
				"aria-label": "关闭",
				onClick: i[0] ||= (t) => e.controller.cancelSettings()
			}, "✕")]),
			K("div", Mu, [
				K("div", Nu, [
					K("label", Pu, [i[12] ||= K("span", { class: "ns-label" }, "前文取多少字", -1), Dn(K("input", {
						"onUpdate:modelValue": i[1] ||= (e) => n.value.contextBefore = e,
						class: "ns-input",
						type: "number",
						min: "200",
						max: "8000",
						step: "100"
					}, null, 512), [[
						cs,
						n.value.contextBefore,
						void 0,
						{ number: !0 }
					]])]),
					K("label", Fu, [i[13] ||= K("span", { class: "ns-label" }, "后文取多少字", -1), Dn(K("input", {
						"onUpdate:modelValue": i[2] ||= (e) => n.value.contextAfter = e,
						class: "ns-input",
						type: "number",
						min: "200",
						max: "8000",
						step: "100"
					}, null, 512), [[
						cs,
						n.value.contextAfter,
						void 0,
						{ number: !0 }
					]])]),
					K("label", Iu, [
						i[14] ||= K("span", { class: "ns-label" }, "回复长度上限（tokens）", -1),
						Dn(K("input", {
							"onUpdate:modelValue": i[3] ||= (e) => n.value.responseLength = e,
							class: "ns-input",
							type: "number",
							min: "0",
							max: "32000",
							step: "100"
						}, null, 512), [[
							cs,
							n.value.responseLength,
							void 0,
							{ number: !0 }
						]]),
						i[15] ||= K("span", { class: "ns-hint" }, "0 表示使用酒馆当前模型设置", -1)
					])
				]),
				K("label", Lu, [
					i[16] ||= K("span", { class: "ns-label" }, "系统提示词", -1),
					Dn(K("textarea", {
						"onUpdate:modelValue": i[4] ||= (e) => n.value.systemPrompt = e,
						class: "ns-textarea",
						rows: "10",
						spellcheck: "false"
					}, null, 512), [[cs, n.value.systemPrompt]]),
					i[17] ||= K("span", { class: "ns-hint" }, "清空后保存会自动恢复为内置默认提示词。", -1)
				]),
				K("label", Ru, [Dn(K("input", {
					"onUpdate:modelValue": i[5] ||= (e) => n.value.applyCurrentPreset = e,
					type: "checkbox"
				}, null, 512), [[ls, n.value.applyCurrentPreset]]), i[18] ||= K("span", null, "调用 AI 时自动套用酒馆当前预设（聊天补全的提示词条目、文本补全的系统提示词）", -1)]),
				K("label", zu, [Dn(K("input", {
					"onUpdate:modelValue": i[6] ||= (e) => n.value.markInsertionsOnExport = e,
					type: "checkbox"
				}, null, 512), [[ls, n.value.markInsertionsOnExport]]), i[19] ||= K("span", null, "导出 TXT 时用【加料开始】/【加料结束】标记加料内容", -1)]),
				i[20] ||= K("p", { class: "ns-hint" }, "设置和小说数据都只保存在这台设备的酒馆扩展存储中。", -1)
			]),
			K("footer", Bu, [
				K("button", {
					class: "ns-btn",
					disabled: r.value,
					onClick: i[7] ||= (t) => e.controller.resetSettingsDraft()
				}, "恢复默认", 8, Vu),
				i[21] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn",
					disabled: r.value,
					onClick: i[8] ||= (t) => e.controller.cancelSettings()
				}, "取消", 8, Hu),
				K("button", {
					class: "ns-btn ns-btn--primary",
					disabled: r.value,
					onClick: i[9] ||= (t) => e.controller.saveSettings()
				}, "保存", 8, Uu)
			])
		])]));
	}
}), [["__scopeId", "data-v-ac264d9c"]]), Gu = { class: "ns-modal ns-confirm" }, Ku = { class: "ns-modal-head" }, qu = { class: "ns-modal-body" }, Ju = { class: "ns-confirm-message" }, Yu = { class: "ns-modal-foot" }, Xu = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "ConfirmDialog",
	props: {
		title: {},
		message: {},
		confirmLabel: { default: "确定" },
		cancelLabel: { default: "取消" },
		danger: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["confirm", "cancel"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		return (e, t) => (W(), G("div", {
			class: "ns-modal-backdrop",
			onClick: t[2] ||= hs((e) => r("cancel"), ["self"])
		}, [K("div", Gu, [
			K("header", Ku, [K("div", null, [K("h3", null, N(n.title), 1)])]),
			K("div", qu, [K("p", Ju, N(n.message), 1)]),
			K("footer", Yu, [
				t[3] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn",
					onClick: t[0] ||= (e) => r("cancel")
				}, N(n.cancelLabel), 1),
				K("button", {
					class: M(["ns-btn", n.danger ? "ns-btn--danger-solid" : "ns-btn--primary"]),
					onClick: t[1] ||= (e) => r("confirm")
				}, N(n.confirmLabel), 3)
			])
		])]));
	}
}), [["__scopeId", "data-v-1f96d7ba"]]), Zu = { class: "ns-view" }, Qu = {
	key: 0,
	class: "ns-center"
}, $u = {
	key: 1,
	class: "ns-init-error"
}, ed = {
	key: 7,
	class: "ns-busy-overlay"
}, td = { class: "ns-busy-pill" }, nd = [{
	id: "novel-spice",
	area: "novel",
	titleKey: "novelSpice.title",
	descriptionKey: "novelSpice.featureDesc",
	order: 10,
	capabilities: [
		"layout",
		"extension.store",
		"ai"
	],
	defaultEnabled: !0,
	component: /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
		__name: "NovelSpiceView",
		props: { controller: {} },
		setup(e) {
			let t = e, n = X(() => {
				let e = t.controller.state.pendingDataImport;
				return e ? `将导入 ${e.novelCount} 本小说${e.hasSettings ? "及插件设置" : ""}。同 ID 的小说会被覆盖，其余保持不变。` : "";
			});
			return (t, r) => (W(), G("div", Zu, [
				!e.controller.state.ready && !e.controller.state.initError ? (W(), G("div", Qu, " 正在加载书架… ")) : e.controller.state.initError ? (W(), G("div", $u, [
					r[6] ||= K("h3", null, "本地存储不可用", -1),
					K("p", null, N(e.controller.state.initError), 1),
					r[7] ||= K("p", { class: "ns-muted" }, "请确认在 TauriTavern 中运行，并且酒馆版本支持扩展持久化存储。", -1),
					K("button", {
						class: "ns-btn ns-btn--primary",
						onClick: r[0] ||= (t) => e.controller.dismissInitError()
					}, "知道了")
				])) : (W(), G(H, { key: 2 }, [e.controller.state.view === "shelf" ? (W(), oa(pl, {
					key: 0,
					controller: e.controller
				}, null, 8, ["controller"])) : (W(), oa(Vl, {
					key: 1,
					controller: e.controller
				}, null, 8, ["controller"]))], 64)),
				e.controller.state.dialog ? (W(), oa(ku, {
					key: 3,
					controller: e.controller
				}, null, 8, ["controller"])) : J("", !0),
				e.controller.state.settingsDraft ? (W(), oa(Wu, {
					key: 4,
					controller: e.controller
				}, null, 8, ["controller"])) : J("", !0),
				e.controller.state.pendingDeleteNovel ? (W(), oa(Xu, {
					key: 5,
					title: "删除小说",
					message: `确定删除《${e.controller.state.pendingDeleteNovel.title}》吗？其中的加料也会一起删除，且无法恢复。`,
					"confirm-label": "删除",
					danger: "",
					onConfirm: r[1] ||= (t) => e.controller.confirmDeleteNovel(),
					onCancel: r[2] ||= (t) => e.controller.cancelDeleteNovel()
				}, null, 8, ["message"])) : J("", !0),
				e.controller.state.pendingDataImport ? (W(), oa(Xu, {
					key: 6,
					title: "导入插件数据",
					message: n.value,
					"confirm-label": "开始导入",
					onConfirm: r[3] ||= (t) => e.controller.confirmDataImport(),
					onCancel: r[4] ||= (t) => e.controller.cancelDataImport()
				}, null, 8, ["message"])) : J("", !0),
				e.controller.state.busyLabel ? (W(), G("div", ed, [K("div", td, N(e.controller.state.busyLabel), 1)])) : J("", !0),
				q(no, { name: "ns-toast" }, {
					default: En(() => [e.controller.state.toast ? (W(), G("button", {
						key: 0,
						class: M(["ns-toast", `ns-toast--${e.controller.state.toast.tone}`]),
						onClick: r[5] ||= (t) => e.controller.clearToast()
					}, N(e.controller.state.toast.text), 3)) : J("", !0)]),
					_: 1
				})
			]));
		}
	}), [["__scopeId", "data-v-36277c4b"]]),
	createController(e) {
		return el(e);
	}
}];
//#endregion
//#region src/features/catalog.ts
function rd(e) {
	return e.slice().sort((e, t) => e.order - t.order);
}
function id(e) {
	return rd(nd).filter((t) => e.supportsAll(t.capabilities));
}
//#endregion
//#region src/features/registry.ts
function ad(e) {
	let t = /* @__PURE__ */ Nt(id(e.host).map((t) => ({
		id: t.id,
		area: t.area,
		titleKey: t.titleKey,
		descriptionKey: t.descriptionKey,
		order: t.order,
		capabilities: t.capabilities,
		component: t.component,
		controller: t.createController(e),
		enabled: e.settings.isFeatureEnabled(t.id, t.defaultEnabled),
		active: !1
	}))), n = (e) => {
		let n = t.find((t) => t.id === e);
		if (!n) throw Error(`Unknown feature: ${e}`);
		return n;
	}, r = async (e) => {
		e.active ||= (await e.controller.activate(), !0);
	}, i = async (e) => {
		e.active &&= (await e.controller.deactivate(), !1);
	};
	return {
		features: t,
		async activateEnabledFeatures() {
			for (let e of t) e.enabled && await r(e);
		},
		async deactivateAllFeatures() {
			for (let e of t) await i(e);
		},
		async setFeatureEnabled(t, a) {
			let o = n(t);
			if (o.enabled !== a) {
				if (a) {
					await r(o), o.enabled = !0, e.settings.setFeatureEnabled(t, !0);
					return;
				}
				await i(o), o.enabled = !1, e.settings.setFeatureEnabled(t, !1), e.shell.state.activeTab === t && e.shell.setActiveTab("settings");
			}
		},
		getFeaturesByArea(e) {
			return t.filter((t) => t.enabled && t.area === e);
		},
		getActiveFeatures() {
			return t.filter((e) => e.active);
		}
	};
}
//#endregion
//#region src/app/shell-store.ts
function od(e, t) {
	let n = /* @__PURE__ */ Nt({
		panelOpen: !1,
		activeTab: e.state.activeTab
	}), r = (t) => {
		n.activeTab = t, e.setActiveTab(t);
	}, i = (e) => {
		e && r(e), n.panelOpen = !0, t.markAllRead();
	};
	return {
		state: n,
		openPanel: i,
		closePanel() {
			n.panelOpen = !1;
		},
		togglePanel(e) {
			if (n.panelOpen && !e) {
				n.panelOpen = !1;
				return;
			}
			i(e);
		},
		setActiveTab: r
	};
}
//#endregion
//#region src/app/appearance.ts
var sd = ["night", "day"], cd = "night", ld = "ttce:settings";
function ud() {
	return {
		enabled: !0,
		enabledFeatures: {},
		bubblePosition: null,
		activeTab: "settings",
		appearanceMode: cd,
		customBubbleIcon: null,
		customBubbleBgTransparent: !1
	};
}
function dd() {
	let e = localStorage.getItem(ld);
	if (!e) return ud();
	try {
		let t = JSON.parse(e);
		return {
			...ud(),
			...t,
			appearanceMode: t.appearanceMode === "day" ? "day" : cd,
			customBubbleIcon: t.customBubbleIcon ?? null,
			customBubbleBgTransparent: !!t.customBubbleBgTransparent
		};
	} catch {
		return ud();
	}
}
function fd(e) {
	return {
		enabled: e.enabled,
		enabledFeatures: { ...e.enabledFeatures },
		bubblePosition: e.bubblePosition ? { ...e.bubblePosition } : null,
		activeTab: e.activeTab,
		appearanceMode: e.appearanceMode,
		customBubbleIcon: e.customBubbleIcon,
		customBubbleBgTransparent: e.customBubbleBgTransparent
	};
}
function pd() {
	let e = /* @__PURE__ */ Nt(dd()), t = /* @__PURE__ */ new Set(), n = () => {
		localStorage.setItem(ld, JSON.stringify(fd(e)));
	}, r = () => {
		n(), t.forEach((e) => e());
	};
	return {
		state: e,
		subscribe(e) {
			return t.add(e), () => {
				t.delete(e);
			};
		},
		setEnabled(t) {
			e.enabled !== t && (e.enabled = t, r());
		},
		setAppearanceMode(t) {
			e.appearanceMode !== t && (e.appearanceMode = t, r());
		},
		isFeatureEnabled(t, n) {
			return e.enabledFeatures[t] ?? n;
		},
		setFeatureEnabled(t, n) {
			e.enabledFeatures[t] !== n && (e.enabledFeatures[t] = n, r());
		},
		setBubblePosition(t) {
			e.bubblePosition?.x === t.x && e.bubblePosition?.y === t.y || (e.bubblePosition = { ...t }, r());
		},
		setActiveTab(t) {
			e.activeTab !== t && (e.activeTab = t, r());
		},
		setCustomBubbleIcon(t) {
			e.customBubbleIcon !== t && (e.customBubbleIcon = t, r());
		},
		setCustomBubbleBgTransparent(t) {
			e.customBubbleBgTransparent !== t && (e.customBubbleBgTransparent = t, r());
		}
	};
}
//#endregion
//#region src/i18n/zh-hans.ts
var md = {
	"settings.title": "小说加料器",
	"settings.description": "启用或关闭小说加料悬浮助手。更改立即生效。",
	"settings.enableRuntime": "启用小说加料器",
	"settings.enableRuntimeDesc": "显示或隐藏悬浮气泡与小说加料面板。",
	"settings.appearance": "外观",
	"settings.appearanceDesc": "切换扩展的夜间主题与日间主题。",
	"settings.appearanceNight": "夜间",
	"settings.appearanceDay": "日间",
	"settings.area.novel": "小说工具",
	"settings.featureCount": "{n} 个工具",
	"settings.customIcon": "自定义悬浮球图标",
	"settings.customIconDesc": "上传图片替换默认图标。上传动图将跳过裁剪。",
	"settings.transparentBg": "隐藏主题底色",
	"settings.transparentBgDesc": "开启后，透明图片将不会透出日夜模式的主题底色。",
	"settings.uploadIcon": "上传图片",
	"settings.removeIcon": "恢复默认",
	"common.apply": "应用",
	"common.close": "关闭",
	"novelSpice.title": "小说加料器",
	"novelSpice.featureDesc": "上传小说，在任意位置调用酒馆 AI 加料并本地保存"
}, hd = { "zh-Hans": md };
function gd() {
	return "zh-Hans";
}
function _d(e = gd()) {
	let t = hd[e];
	return {
		locale: e,
		t(e, n) {
			let r = t[e];
			if (n) for (let [e, t] of Object.entries(n)) r = r.replace(`{${e}}`, String(t));
			return r;
		}
	};
}
var vd = Symbol("i18n"), yd = 768;
function bd(e = 0, t = 0, n = 0, r = 0) {
	return {
		top: Math.max(0, e),
		right: Math.max(0, t),
		bottom: Math.max(0, n),
		left: Math.max(0, r)
	};
}
function xd(e = 0, t = 0, n = 0, r = 0) {
	let i = Math.max(0, e), a = Math.max(0, t), o = Math.max(0, n), s = Math.max(0, r);
	return {
		left: i,
		top: a,
		width: o,
		height: s,
		right: i + o,
		bottom: a + s
	};
}
function Sd(e, t, n, r, i) {
	e.left = Math.max(0, t), e.top = Math.max(0, n), e.width = Math.max(0, r), e.height = Math.max(0, i), e.right = e.left + e.width, e.bottom = e.top + e.height;
}
function Cd(e, t) {
	let n = t.safeInsets ?? bd();
	e.safeInsets.top = n.top, e.safeInsets.right = n.right, e.safeInsets.bottom = n.bottom, e.safeInsets.left = n.left;
	let r = t.viewport ?? xd();
	Sd(e.viewportFrame, r.left, r.top, r.width, r.height);
	let i = t.safeFrame ?? xd();
	Sd(e.safeFrame, i.left, i.top, i.width, i.height), e.compact = e.safeFrame.width <= yd;
}
async function wd(e) {
	let t = /* @__PURE__ */ Nt({
		compact: !1,
		safeInsets: bd(),
		viewportFrame: xd(),
		safeFrame: xd()
	}), n = null, r = !1, i = () => {
		if (r) throw Error("Layout store is disposed.");
		Cd(t, e.snapshot());
	};
	return i(), n = await e.subscribe((e) => {
		r || Cd(t, e);
	}), {
		state: t,
		refresh: i,
		async dispose() {
			r = !0, await n?.();
		}
	};
}
//#endregion
//#region src/app/create-creator-app.ts
async function Td(e, t = {}) {
	let n = t.settings ?? pd(), r = t.i18n ?? _d();
	if (!e.api.layout) throw Error("Host layout API is unavailable.");
	let i = await wd(e.api.layout), a = Ds(), o = {
		host: e,
		settings: n,
		shell: od(n, a),
		layout: i,
		bubbleBus: a,
		i18n: r
	}, s = ad(o);
	return await s.activateEnabledFeatures(), {
		...o,
		registry: s
	};
}
//#endregion
//#region src/host/api.ts
function Ed() {
	return window.__TAURITAVERN__?.api ?? null;
}
async function Dd() {
	let e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
	e && await e;
}
//#endregion
//#region src/host/client.ts
function Od() {
	try {
		return window.SillyTavern?.getContext?.() ?? null;
	} catch {
		return null;
	}
}
function kd() {
	return typeof Od()?.generateRaw == "function";
}
function Ad(e) {
	let t = /* @__PURE__ */ new Set();
	return e.layout && t.add("layout"), e.extension?.store && t.add("extension.store"), kd() && t.add("ai"), t;
}
var jd = "chatHistory", Md = 100001, Nd = 1e5;
function Pd(e) {
	return e === "user" || e === "assistant" ? e : "system";
}
function Fd(e) {
	if (!Array.isArray(e)) return [];
	let t = e.filter((e) => typeof e == "object" && !!e), n = (e) => t.find((t) => Number(t.character_id) === e), r = n(Md) ?? n(Nd) ?? t[0];
	return Array.isArray(r?.order) ? r.order.filter((e) => typeof e == "object" && !!e) : [];
}
function Id(e) {
	let t = e.chatCompletionSettings, n = [];
	if (t) {
		let e = Array.isArray(t.prompts) ? t.prompts : [], r = /* @__PURE__ */ new Map();
		for (let t of e) t && typeof t.identifier == "string" && r.set(t.identifier, t);
		for (let e of Fd(t.prompt_order)) {
			if (typeof e.identifier != "string") continue;
			if (e.identifier === jd) {
				n.push({ kind: "historySlot" });
				continue;
			}
			if (e.enabled !== !0) continue;
			let t = r.get(e.identifier);
			if (!t || t.marker) continue;
			let i = typeof t.content == "string" ? t.content.trim() : "";
			i && n.push({
				kind: "prompt",
				identifier: e.identifier,
				role: Pd(t.role),
				content: i
			});
		}
	}
	let r = e.powerUserSettings?.sysprompt, i = r?.enabled === !0 && typeof r.content == "string" && r.content.trim() ? {
		name: typeof r.name == "string" ? r.name : null,
		content: r.content,
		postHistory: typeof r.post_history == "string" ? r.post_history : ""
	} : null;
	return {
		api: typeof e.mainApi == "string" ? e.mainApi : null,
		chatPresetName: typeof t?.preset_settings_openai == "string" ? t.preset_settings_openai : null,
		segments: n,
		systemPromptPreset: i
	};
}
function Ld(e = Ed()) {
	if (!e) throw Error("TauriTavern host API is unavailable.");
	let t = Ad(e);
	return {
		api: e,
		capabilities: t,
		supports(e) {
			return t.has(e);
		},
		supportsAll(e) {
			return e.every((e) => t.has(e));
		},
		getExtensionStore() {
			let t = e.extension?.store;
			if (!t) throw Error("当前酒馆版本不支持扩展持久化存储（api.extension.store）。");
			return t;
		},
		hasAiGeneration() {
			return kd();
		},
		getCurrentPresetSnapshot() {
			let e = Od();
			return e ? Id(e) : null;
		},
		async generateText({ systemPrompt: e, prompt: t, responseLength: n }) {
			let r = Od(), i = r?.generateRaw;
			if (typeof i != "function") throw Error("未找到酒馆生成接口（SillyTavern.getContext().generateRaw）。请确认在 TauriTavern 中运行并已配置模型。");
			let a = {
				prompt: t,
				trimNames: !0
			};
			e && (a.systemPrompt = e), typeof n == "number" && n > 0 && (a.responseLength = Math.floor(n));
			let o = await i.call(r, a), s = typeof o == "string" ? o : "";
			if (!s.trim()) throw Error("AI 返回了空内容。");
			return s;
		}
	};
}
//#endregion
//#region src/components/ImageCropper.vue?vue&type=script&setup=true&lang.ts
var Rd = { class: "cropper-root" }, zd = ["data-ttce-appearance"], Bd = { class: "cropper-header" }, Vd = { class: "canvas-container" }, Hd = { class: "controls" }, Ud = [
	"min",
	"max",
	"value"
], Wd = { class: "cropper-footer" }, Q = 300, Gd = 240, Kd = 128, qd = 10, Jd = 10, Yd = .05, Xd = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "ImageCropper",
	props: {
		imageUrl: {},
		i18n: {},
		appearanceMode: {}
	},
	emits: ["crop", "cancel"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ R(null), a = new Image(), o = /* @__PURE__ */ R(1), s = /* @__PURE__ */ R(1), c = /* @__PURE__ */ R({
			x: 0,
			y: 0
		}), l = !1, u = {
			x: 0,
			y: 0
		}, d = 0, f = 0, p = null, m = X(() => Math.max(s.value, Jd)), h = (e, t, n) => Math.min(n, Math.max(t, e)), g = () => {
			if (!d || !f) return;
			o.value = h(o.value, s.value, m.value);
			let e = Math.max(0, (d * o.value - Gd) / 2), t = Math.max(0, (f * o.value - Gd) / 2);
			c.value = {
				x: h(c.value.x, -e, e),
				y: h(c.value.y, -t, t)
			};
		}, _ = (e) => {
			o.value = e, g(), b();
		}, v = (e, t) => {
			c.value = {
				x: c.value.x + e,
				y: c.value.y + t
			}, g(), b();
		}, y = (e) => {
			if (!p) {
				let t = document.createElement("canvas");
				t.width = qd * 2, t.height = qd * 2;
				let n = t.getContext("2d");
				if (!n) throw Error("Canvas 2D context is unavailable.");
				if (n.fillStyle = "#ffffff", n.fillRect(0, 0, t.width, t.height), n.fillStyle = "#cccccc", n.fillRect(0, 0, qd, qd), n.fillRect(qd, qd, qd, qd), p = e.createPattern(t, "repeat"), !p) throw Error("Canvas checker pattern is unavailable.");
			}
			return p;
		}, b = () => {
			let e = i.value;
			if (!e) return;
			let t = e.getContext("2d");
			if (!t) throw Error("Canvas 2D context is unavailable.");
			t.clearRect(0, 0, Q, Q), t.fillStyle = y(t), t.fillRect(0, 0, Q, Q), t.save(), t.translate(Q / 2, Q / 2), t.translate(c.value.x, c.value.y), t.scale(o.value, o.value), t.drawImage(a, -d / 2, -f / 2, d, f), t.restore(), t.fillStyle = "rgba(0, 0, 0, 0.6)", t.beginPath(), t.rect(0, 0, Q, Q), t.arc(Q / 2, Q / 2, Gd / 2, 0, Math.PI * 2, !0), t.fill(), t.strokeStyle = "#fff", t.lineWidth = 2, t.beginPath(), t.arc(Q / 2, Q / 2, Gd / 2, 0, Math.PI * 2), t.stroke();
		}, x = () => {
			a.src = n.imageUrl, a.onload = () => {
				d = a.naturalWidth, f = a.naturalHeight;
				let e = Gd / d, t = Gd / f;
				s.value = Math.max(e, t), o.value = s.value, c.value = {
					x: 0,
					y: 0
				}, b();
			};
		};
		Nn(() => n.imageUrl, x), Er(() => {
			x();
		});
		let S = /* @__PURE__ */ new Map(), C = 0, w = 1, T = () => {
			let e = Array.from(S.values());
			if (e.length < 2) return 0;
			let t = e[0].x - e[1].x, n = e[0].y - e[1].y;
			return Math.sqrt(t * t + n * n);
		}, E = (e) => {
			S.set(e.pointerId, {
				x: e.clientX,
				y: e.clientY
			}), S.size === 1 ? (l = !0, u = {
				x: e.clientX,
				y: e.clientY
			}) : S.size === 2 && (l = !1, C = T(), w = o.value), e.target.setPointerCapture(e.pointerId);
		}, D = (e) => {
			if (S.has(e.pointerId)) {
				if (S.set(e.pointerId, {
					x: e.clientX,
					y: e.clientY
				}), S.size === 1 && l) {
					let t = e.clientX - u.x, n = e.clientY - u.y;
					u = {
						x: e.clientX,
						y: e.clientY
					}, v(t, n);
				} else if (S.size === 2) {
					let e = T();
					C > 0 && _(e / C * w);
				}
			}
		}, O = (e) => {
			if (S.delete(e.pointerId), S.size < 2 && (C = 0), S.size === 1) {
				l = !0;
				let e = Array.from(S.values())[0];
				u = {
					x: e.x,
					y: e.y
				};
			} else S.size === 0 && (l = !1);
			e.target.releasePointerCapture(e.pointerId);
		}, ee = (e) => {
			let t = e.deltaY < 0 ? 1 + Yd : 1 / (1 + Yd);
			_(o.value * t);
		}, k = (e) => {
			_(Number(e.target.value));
		}, te = () => {
			let e = document.createElement("canvas");
			e.width = Kd, e.height = Kd;
			let t = e.getContext("2d");
			if (!t) throw Error("Canvas 2D context is unavailable.");
			t.save(), t.translate(e.width / 2, e.height / 2);
			let n = e.width / Gd;
			t.translate(c.value.x * n, c.value.y * n), t.scale(o.value * n, o.value * n), t.drawImage(a, -d / 2, -f / 2, d, f), t.restore(), r("crop", e.toDataURL("image/png"));
		};
		return (e, t) => (W(), oa(qn, { to: "body" }, [K("div", Rd, [K("div", {
			class: "cropper-overlay",
			onClick: t[0] ||= (e) => r("cancel")
		}), K("div", {
			class: "cropper-modal ttce-theme-root",
			"data-ttce-appearance": n.appearanceMode
		}, [
			K("header", Bd, [K("h3", null, N(n.i18n.t("settings.uploadIcon")), 1), K("button", {
				class: "btn-close",
				onClick: t[1] ||= (e) => r("cancel")
			}, "×")]),
			K("div", Vd, [K("canvas", {
				ref_key: "canvasRef",
				ref: i,
				width: Q,
				height: Q,
				onPointerdown: E,
				onPointermove: D,
				onPointerup: O,
				onPointercancel: O,
				onWheel: hs(ee, ["prevent"])
			}, null, 544)]),
			K("div", Hd, [
				t[3] ||= K("span", { class: "icon" }, "🔍-", -1),
				K("input", {
					type: "range",
					min: s.value,
					max: m.value,
					step: "0.01",
					value: o.value,
					class: "scale-slider",
					onInput: k
				}, null, 40, Ud),
				t[4] ||= K("span", { class: "icon" }, "🔍+", -1)
			]),
			K("footer", Wd, [K("button", {
				class: "btn-cancel",
				onClick: t[2] ||= (e) => r("cancel")
			}, N(n.i18n.t("common.close")), 1), K("button", {
				class: "btn-confirm",
				onClick: te
			}, N(n.i18n.t("common.apply")), 1)])
		], 8, zd)])]));
	}
}), [["__scopeId", "data-v-ca8f9252"]]), Zd = { class: "settings-pane" }, Qd = { class: "settings-header" }, $d = { class: "settings-title" }, ef = { class: "settings-description" }, tf = { class: "settings-card settings-card-master" }, nf = { class: "settings-card-copy" }, rf = ["checked"], af = { class: "settings-group" }, of = { class: "settings-group-header" }, sf = { class: "settings-card appearance-card" }, cf = { class: "settings-card-copy" }, lf = ["aria-label"], uf = ["onClick"], df = { class: "settings-card appearance-card" }, ff = { class: "settings-card-copy" }, pf = { class: "custom-icon-actions appearance-toggle" }, mf = {
	key: 0,
	class: "settings-card"
}, hf = { class: "settings-card-copy" }, gf = ["checked"], _f = { class: "settings-groups" }, vf = { class: "settings-group-header" }, yf = { class: "settings-list" }, bf = { class: "settings-card-copy" }, xf = ["checked", "onChange"], Sf = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "CreatorSettingsPane",
	props: {
		title: {},
		description: {},
		extensionEnabled: { type: Boolean },
		appearanceMode: {},
		customBubbleIcon: {},
		customBubbleBgTransparent: { type: Boolean },
		features: {},
		i18n: {}
	},
	emits: [
		"toggle-extension",
		"set-appearance",
		"toggle-feature",
		"set-custom-icon",
		"set-custom-icon-transparent"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = X(() => n.i18n.t.bind(n.i18n)), a = ["novel"], o = { novel: "settings.area.novel" }, s = {
			night: "settings.appearanceNight",
			day: "settings.appearanceDay"
		}, c = X(() => a.map((e) => ({
			area: e,
			label: i.value(o[e]),
			features: n.features.filter((t) => t.area === e)
		})).filter((e) => e.features.length > 0)), l = X(() => sd.map((e) => ({
			value: e,
			labelKey: s[e]
		}))), u = (e) => {
			r("toggle-extension", e.target.checked);
		}, d = (e) => {
			r("set-appearance", e);
		}, f = (e, t) => {
			r("toggle-feature", {
				id: e,
				enabled: t.target.checked
			});
		}, p = /* @__PURE__ */ R(null), m = /* @__PURE__ */ R(!1), h = /* @__PURE__ */ R(""), g = (e) => {
			let t = e.target.files?.[0];
			if (t) {
				if (t.type === "image/gif") {
					let e = new FileReader();
					e.onload = (e) => {
						r("set-custom-icon", e.target?.result);
					}, e.readAsDataURL(t);
				} else h.value = URL.createObjectURL(t), m.value = !0;
				p.value && (p.value.value = "");
			}
		}, _ = (e) => {
			r("set-custom-icon", e), m.value = !1, URL.revokeObjectURL(h.value);
		}, v = () => {
			m.value = !1, URL.revokeObjectURL(h.value);
		}, y = (e) => {
			r("set-custom-icon-transparent", e.target.checked);
		}, b = () => {
			p.value?.click();
		}, x = () => {
			r("set-custom-icon", null);
		};
		return (e, t) => (W(), G("div", Zd, [
			K("div", Qd, [K("h2", $d, N(n.title), 1), K("p", ef, N(n.description), 1)]),
			K("label", tf, [K("div", nf, [K("strong", null, N(i.value("settings.enableRuntime")), 1), K("span", null, N(i.value("settings.enableRuntimeDesc")), 1)]), K("input", {
				type: "checkbox",
				class: "settings-toggle",
				checked: n.extensionEnabled,
				onChange: u
			}, null, 40, rf)]),
			K("section", af, [
				K("header", of, [K("h3", null, N(i.value("settings.appearance")), 1)]),
				K("div", sf, [K("div", cf, [K("strong", null, N(i.value("settings.appearance")), 1), K("span", null, N(i.value("settings.appearanceDesc")), 1)]), K("div", {
					class: "appearance-toggle",
					role: "group",
					"aria-label": i.value("settings.appearance")
				}, [(W(!0), G(H, null, Br(l.value, (e) => (W(), G("button", {
					key: e.value,
					type: "button",
					class: M(["appearance-option", { active: n.appearanceMode === e.value }]),
					onClick: (t) => d(e.value)
				}, N(i.value(e.labelKey)), 11, uf))), 128))], 8, lf)]),
				K("div", df, [K("div", ff, [K("strong", null, N(i.value("settings.customIcon")), 1), K("span", null, N(i.value("settings.customIconDesc")), 1)]), K("div", pf, [
					K("button", {
						type: "button",
						class: "appearance-option active",
						onClick: b
					}, N(i.value("settings.uploadIcon")), 1),
					n.customBubbleIcon ? (W(), G("button", {
						key: 0,
						type: "button",
						class: "appearance-option",
						onClick: x
					}, N(i.value("settings.removeIcon")), 1)) : J("", !0),
					K("input", {
						type: "file",
						ref_key: "fileInputRef",
						ref: p,
						accept: "image/*",
						style: { display: "none" },
						onChange: g
					}, null, 544)
				])]),
				n.customBubbleIcon ? (W(), G("label", mf, [K("div", hf, [K("strong", null, N(i.value("settings.transparentBg")), 1), K("span", null, N(i.value("settings.transparentBgDesc")), 1)]), K("input", {
					type: "checkbox",
					class: "settings-toggle",
					checked: n.customBubbleBgTransparent,
					onChange: y
				}, null, 40, gf)])) : J("", !0)
			]),
			K("div", _f, [(W(!0), G(H, null, Br(c.value, (e) => (W(), G("section", {
				key: e.area,
				class: "settings-group"
			}, [K("header", vf, [K("h3", null, N(e.label), 1), K("span", null, N(i.value("settings.featureCount", { n: e.features.length })), 1)]), K("div", yf, [(W(!0), G(H, null, Br(e.features, (e) => (W(), G("label", {
				key: e.id,
				class: "settings-card"
			}, [K("div", bf, [K("strong", null, N(i.value(e.titleKey)), 1), K("span", null, N(i.value(e.descriptionKey)), 1)]), K("input", {
				type: "checkbox",
				class: "settings-toggle",
				checked: e.enabled,
				onChange: (t) => f(e.id, t)
			}, null, 40, xf)]))), 128))])]))), 128))]),
			m.value ? (W(), oa(Xd, {
				key: 0,
				"image-url": h.value,
				i18n: n.i18n,
				"appearance-mode": n.appearanceMode,
				onCrop: _,
				onCancel: v
			}, null, 8, [
				"image-url",
				"i18n",
				"appearance-mode"
			])) : J("", !0)
		]));
	}
}), [["__scopeId", "data-v-724d1fff"]]), Cf = { class: "inline-drawer wide100p ttce-settings-drawer" }, wf = { class: "inline-drawer-content" }, Tf = ["data-ttce-appearance"], Ef = /* @__PURE__ */ Hs(/* @__PURE__ */ dr({
	__name: "ExtensionsPagePanel",
	props: {
		settings: {},
		features: {},
		setFeatureEnabled: { type: Function }
	},
	setup(e) {
		let t = e, n = _d(), r = n.t.bind(n), i = X(() => t.features.map((e) => ({
			id: e.id,
			area: e.area,
			titleKey: e.titleKey,
			descriptionKey: e.descriptionKey,
			enabled: t.settings.isFeatureEnabled(e.id, e.defaultEnabled)
		}))), a = (e) => {
			t.settings.setEnabled(e);
		}, o = (e) => {
			t.settings.setAppearanceMode(e);
		}, s = (e) => {
			t.settings.setCustomBubbleIcon(e);
		}, c = (e) => {
			t.settings.setCustomBubbleBgTransparent(e);
		}, l = async ({ id: e, enabled: n }) => {
			await t.setFeatureEnabled(e, n);
		};
		return (e, u) => (W(), G("div", Cf, [u[1] ||= K("div", { class: "inline-drawer-toggle inline-drawer-header" }, [K("div", { class: "ttce-settings-header" }, [K("i", { class: "fa-solid fa-code" }), K("b", null, "TauriTavern Creator Extension")]), K("div", { class: "inline-drawer-icon fa-solid fa-circle-chevron-down down" })], -1), K("div", wf, [K("div", {
			class: "ttce-theme-root ttce-settings-surface",
			"data-ttce-appearance": t.settings.state.appearanceMode
		}, [q(Sf, {
			title: Kt(r)("settings.title"),
			description: Kt(r)("settings.description"),
			"extension-enabled": t.settings.state.enabled,
			"appearance-mode": t.settings.state.appearanceMode,
			"custom-bubble-icon": t.settings.state.customBubbleIcon,
			"custom-bubble-bg-transparent": t.settings.state.customBubbleBgTransparent,
			features: i.value,
			i18n: Kt(n),
			onToggleExtension: a,
			onSetAppearance: o,
			onToggleFeature: u[0] ||= (e) => void l(e),
			onSetCustomIcon: s,
			onSetCustomIconTransparent: c
		}, null, 8, [
			"title",
			"description",
			"extension-enabled",
			"appearance-mode",
			"custom-bubble-icon",
			"custom-bubble-bg-transparent",
			"features",
			"i18n"
		])], 8, Tf)])]));
	}
}), [["__scopeId", "data-v-cb9fd26e"]]), Df = "tauritavern-creator-extension-root", Of = "tauritavern-creator-extension-settings-root", kf = "ttce-theme-root", Af = null, jf = null, Mf = null, Nf = null, Pf = null, Ff = null, $ = null, If = null, Lf = [], Rf = null, zf = Promise.resolve();
function Bf() {
	return document.readyState === "loading" ? new Promise((e) => {
		document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
	}) : Promise.resolve();
}
function Vf(e, t, n) {
	document.getElementById(e)?.remove();
	let r = document.createElement("div");
	return r.id = e, r.className = n, t.appendChild(r), r;
}
function Hf() {
	return document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
}
function Uf() {
	!jf || !$ || (jf.dataset.ttceAppearance = $.state.appearanceMode);
}
async function Wf() {
	if (Af || !Ff || !$ || !$.state.enabled) return;
	let e = await Td(Ff, {
		settings: $,
		i18n: If
	});
	if (!$.state.enabled) {
		try {
			await e.registry.deactivateAllFeatures();
		} finally {
			await e.layout.dispose();
		}
		return;
	}
	Pf = e, jf = Vf(Df, document.body, kf), Uf(), Af = xs(Ys), Af.provide(ws, e), Af.provide(vd, e.i18n), Af.mount(jf);
}
async function Gf() {
	let e = Pf;
	if (Pf = null, e) try {
		await e.registry.deactivateAllFeatures();
	} finally {
		await e.layout.dispose();
	}
	Af?.unmount(), Af = null, jf?.remove(), jf = null;
}
async function Kf() {
	if ($) {
		if ($.state.enabled) {
			await Wf(), Uf();
			return;
		}
		await Gf();
	}
}
function qf() {
	return zf = zf.catch((e) => {
		console.error("[TauriTavern Creator Extension] Runtime lifecycle sync failed.", e);
	}).then(() => Kf()), zf;
}
function Jf() {
	if (Mf || !$) return;
	let e = Hf();
	if (!e) {
		console.warn("[TauriTavern Creator Extension] Extensions settings container is unavailable.");
		return;
	}
	Nf = Vf(Of, e, "extension_container");
	let t = If ?? _d();
	Mf = xs(Ef, {
		settings: $,
		features: Lf,
		setFeatureEnabled: async (e, t) => {
			if (Pf) {
				await Pf.registry.setFeatureEnabled(e, t);
				return;
			}
			$?.setFeatureEnabled(e, t);
		}
	}), Mf.provide(vd, t), Mf.mount(Nf);
}
function Yf() {
	Mf?.unmount(), Mf = null, Nf?.remove(), Nf = null;
}
function Xf() {
	Rf?.(), Rf = null, zf.finally(() => {
		Gf(), Yf();
	});
}
async function Zf() {
	await Bf(), await Dd();
	let e = Ed();
	if (!e) {
		console.error("[TauriTavern Creator Extension] Host API is unavailable.");
		return;
	}
	Ff = Ld(e), $ = pd(), If = _d(), Lf = id(Ff), Jf(), Rf = $.subscribe(() => {
		qf();
	}), await qf(), window.addEventListener("pagehide", Xf, { once: !0 });
}
Zf();
//#endregion

//# sourceMappingURL=index.js.map