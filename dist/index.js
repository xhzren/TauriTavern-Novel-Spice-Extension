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
}, ee = /-\w/g, D = E((e) => e.replace(ee, (e) => e.slice(1).toUpperCase())), O = /\B([A-Z])/g, k = E((e) => e.replace(O, "-$1").toLowerCase()), te = E((e) => e.charAt(0).toUpperCase() + e.slice(1)), ne = E((e) => e ? `on${te(e)}` : ""), re = (e, t) => !Object.is(e, t), ie = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, A = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ae = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, oe = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, se, ce = () => se ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function le(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? pe(r) : le(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	} else if (g(e) || v(e)) return e;
}
var ue = /;(?![^(]*\))/g, de = /:([^]+)/, fe = /\/\*[^]*?\*\//g;
function pe(e) {
	let t = {};
	return e.replace(fe, "").split(ue).forEach((e) => {
		if (e) {
			let n = e.split(de);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function j(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = j(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var me = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", he = /* @__PURE__ */ e(me);
me + "";
function ge(e) {
	return !!e || e === "";
}
function _e(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = ve(e[r], t[r]);
	return n;
}
function ve(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = _(e), r = _(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? _e(e, t) : !1;
	if (n = v(e), r = v(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !ve(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function ye(e, t) {
	return e.findIndex((e) => ve(e, t));
}
var be = (e) => !!(e && e.__v_isRef === !0), M = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? be(e) ? M(e.value) : JSON.stringify(e, xe, 2) : String(e), xe = (e, t) => be(t) ? xe(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Se(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Se(e)) } : _(t) ? Se(t) : v(t) && !d(t) && !C(t) ? String(t) : t, Se = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, Ce, we = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = Ce, !e && Ce && (this.index = (Ce.scopes ||= []).push(this) - 1);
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
			let t = Ce;
			try {
				return Ce = this, e();
			} finally {
				Ce = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Ce, Ce = this);
	}
	off() {
		this._on > 0 && --this._on === 0 && (Ce = this.prevScope, this.prevScope = void 0);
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
function Te() {
	return Ce;
}
var N, Ee = /* @__PURE__ */ new WeakSet(), De = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ce && Ce.active && Ce.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ee.has(this) && (Ee.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || je(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, We(this), Pe(this);
		let e = N, t = Be;
		N = this, Be = !0;
		try {
			return this.fn();
		} finally {
			Fe(this), N = e, Be = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Re(e);
			this.deps = this.depsTail = void 0, We(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ee.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ie(this) && this.run();
	}
	get dirty() {
		return Ie(this);
	}
}, Oe = 0, ke, Ae;
function je(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Ae, Ae = e;
		return;
	}
	e.next = ke, ke = e;
}
function Me() {
	Oe++;
}
function Ne() {
	if (--Oe > 0) return;
	if (Ae) {
		let e = Ae;
		for (Ae = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; ke;) {
		let t = ke;
		for (ke = void 0; t;) {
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
function Pe(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Fe(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Re(r), ze(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ie(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Le(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Le(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ge) || (e.globalVersion = Ge, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ie(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = N, r = Be;
	N = e, Be = !0;
	try {
		Pe(e);
		let n = e.fn(e._value);
		(t.version === 0 || re(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		N = n, Be = r, Fe(e), e.flags &= -3;
	}
}
function Re(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Re(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function ze(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Be = !0, Ve = [];
function He() {
	Ve.push(Be), Be = !1;
}
function Ue() {
	let e = Ve.pop();
	Be = e === void 0 ? !0 : e;
}
function We(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = N;
		N = void 0;
		try {
			t();
		} finally {
			N = e;
		}
	}
}
var Ge = 0, Ke = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, qe = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!N || !Be || N === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== N) t = this.activeLink = new Ke(N, this), N.deps ? (t.prevDep = N.depsTail, N.depsTail.nextDep = t, N.depsTail = t) : N.deps = N.depsTail = t, Je(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = N.depsTail, t.nextDep = void 0, N.depsTail.nextDep = t, N.depsTail = t, N.deps === t && (N.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Ge++, this.notify(e);
	}
	notify(e) {
		Me();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ne();
		}
	}
};
function Je(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Je(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Ye = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ Symbol(""), Ze = /* @__PURE__ */ Symbol(""), Qe = /* @__PURE__ */ Symbol("");
function P(e, t, n) {
	if (Be && N) {
		let t = Ye.get(e);
		t || Ye.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new qe()), r.map = t, r.key = n), r.track();
	}
}
function $e(e, t, n, r, i, a) {
	let o = Ye.get(e);
	if (!o) {
		Ge++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Me(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Qe || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Qe)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Xe)), f(e) && s(o.get(Ze)));
				break;
			case "delete":
				i || (s(o.get(Xe)), f(e) && s(o.get(Ze)));
				break;
			case "set":
				f(e) && s(o.get(Xe));
				break;
		}
	}
	Ne();
}
function et(e) {
	let t = /* @__PURE__ */ F(e);
	return t === e ? t : (P(t, "iterate", Qe), /* @__PURE__ */ Bt(e) ? t : t.map(Ut));
}
function tt(e) {
	return P(e = /* @__PURE__ */ F(e), "iterate", Qe), e;
}
function nt(e, t) {
	return /* @__PURE__ */ zt(e) ? Wt(/* @__PURE__ */ Rt(e) ? Ut(t) : t) : Ut(t);
}
var rt = {
	__proto__: null,
	[Symbol.iterator]() {
		return it(this, Symbol.iterator, (e) => nt(this, e));
	},
	concat(...e) {
		return et(this).concat(...e.map((e) => d(e) ? et(e) : e));
	},
	entries() {
		return it(this, "entries", (e) => (e[1] = nt(this, e[1]), e));
	},
	every(e, t) {
		return ot(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ot(this, "filter", e, t, (e) => e.map((e) => nt(this, e)), arguments);
	},
	find(e, t) {
		return ot(this, "find", e, t, (e) => nt(this, e), arguments);
	},
	findIndex(e, t) {
		return ot(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ot(this, "findLast", e, t, (e) => nt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ot(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ot(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ct(this, "includes", e);
	},
	indexOf(...e) {
		return ct(this, "indexOf", e);
	},
	join(e) {
		return et(this).join(e);
	},
	lastIndexOf(...e) {
		return ct(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ot(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return lt(this, "pop");
	},
	push(...e) {
		return lt(this, "push", e);
	},
	reduce(e, ...t) {
		return st(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return st(this, "reduceRight", e, t);
	},
	shift() {
		return lt(this, "shift");
	},
	some(e, t) {
		return ot(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return lt(this, "splice", e);
	},
	toReversed() {
		return et(this).toReversed();
	},
	toSorted(e) {
		return et(this).toSorted(e);
	},
	toSpliced(...e) {
		return et(this).toSpliced(...e);
	},
	unshift(...e) {
		return lt(this, "unshift", e);
	},
	values() {
		return it(this, "values", (e) => nt(this, e));
	}
};
function it(e, t, n) {
	let r = tt(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Bt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var at = Array.prototype;
function ot(e, t, n, r, i, a) {
	let o = tt(e), s = o !== e && !/* @__PURE__ */ Bt(e), c = o[t];
	if (c !== at[t]) {
		let t = c.apply(e, a);
		return s ? Ut(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, nt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function st(e, t, n, r) {
	let i = tt(e), a = i !== e && !/* @__PURE__ */ Bt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = nt(e, t)), n.call(this, t, nt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? nt(e, c) : c;
}
function ct(e, t, n) {
	let r = /* @__PURE__ */ F(e);
	P(r, "iterate", Qe);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Vt(n[0]) ? (n[0] = /* @__PURE__ */ F(n[0]), r[t](...n)) : i;
}
function lt(e, t, n = []) {
	He(), Me();
	let r = (/* @__PURE__ */ F(e))[t].apply(e, n);
	return Ne(), Ue(), r;
}
var ut = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), dt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function ft(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ F(this);
	return P(t, "has", e), t.hasOwnProperty(e);
}
var pt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? jt : At : i ? kt : Ot).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = rt[t])) return e;
			if (t === "hasOwnProperty") return ft;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ I(e) ? e : n);
		if ((_(t) ? dt.has(t) : ut(t)) || (r || P(e, "get", t), i)) return o;
		if (/* @__PURE__ */ I(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ It(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ It(o) : /* @__PURE__ */ Pt(o) : o;
	}
}, mt = class extends pt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ zt(i);
			if (!/* @__PURE__ */ Bt(n) && !/* @__PURE__ */ zt(n) && (i = /* @__PURE__ */ F(i), n = /* @__PURE__ */ F(n)), !a && /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ I(e) ? e : r);
		return e === /* @__PURE__ */ F(r) && (o ? re(n, i) && $e(e, "set", t, n, i) : $e(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && $e(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!_(t) || !dt.has(t)) && P(e, "has", t), n;
	}
	ownKeys(e) {
		return P(e, "iterate", d(e) ? "length" : Xe), Reflect.ownKeys(e);
	}
}, ht = class extends pt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, gt = /* @__PURE__ */ new mt(), _t = /* @__PURE__ */ new ht(), vt = /* @__PURE__ */ new mt(!0), yt = (e) => e, bt = (e) => Reflect.getPrototypeOf(e);
function xt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ F(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? yt : t ? Wt : Ut;
		return !t && P(a, "iterate", l ? Ze : Xe), s(Object.create(u), { next() {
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
function St(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Ct(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ F(r), a = /* @__PURE__ */ F(n);
			e || (re(n, a) && P(i, "get", n), P(i, "get", a));
			let { has: o } = bt(i), s = t ? yt : e ? Wt : Ut;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && P(/* @__PURE__ */ F(t), "iterate", Xe), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ F(n), i = /* @__PURE__ */ F(t);
			return e || (re(t, i) && P(r, "has", t), P(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ F(a), s = t ? yt : e ? Wt : Ut;
			return !e && P(o, "iterate", Xe), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: St("add"),
		set: St("set"),
		delete: St("delete"),
		clear: St("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ F(this), r = bt(n), i = /* @__PURE__ */ F(e), a = !t && !/* @__PURE__ */ Bt(e) && !/* @__PURE__ */ zt(e) ? i : e;
			return r.has.call(n, a) || re(e, a) && r.has.call(n, e) || re(i, a) && r.has.call(n, i) || (n.add(a), $e(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Bt(n) && !/* @__PURE__ */ zt(n) && (n = /* @__PURE__ */ F(n));
			let r = /* @__PURE__ */ F(this), { has: i, get: a } = bt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ F(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? re(n, s) && $e(r, "set", e, n, s) : $e(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ F(this), { has: n, get: r } = bt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ F(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && $e(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ F(this), t = e.size !== 0, n = e.clear();
			return t && $e(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = xt(r, e, t);
	}), n;
}
function wt(e, t) {
	let n = Ct(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var Tt = { get: /* @__PURE__ */ wt(!1, !1) }, Et = { get: /* @__PURE__ */ wt(!1, !0) }, Dt = { get: /* @__PURE__ */ wt(!0, !1) }, Ot = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap();
function Mt(e) {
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
function Nt(e) {
	return e.__v_skip || !Object.isExtensible(e) ? 0 : Mt(S(e));
}
/* @__NO_SIDE_EFFECTS__ */
function Pt(e) {
	return /* @__PURE__ */ zt(e) ? e : Lt(e, !1, gt, Tt, Ot);
}
/* @__NO_SIDE_EFFECTS__ */
function Ft(e) {
	return Lt(e, !1, vt, Et, kt);
}
/* @__NO_SIDE_EFFECTS__ */
function It(e) {
	return Lt(e, !0, _t, Dt, At);
}
function Lt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
	let a = Nt(e);
	if (a === 0) return e;
	let o = i.get(e);
	if (o) return o;
	let s = new Proxy(e, a === 2 ? r : n);
	return i.set(e, s), s;
}
/* @__NO_SIDE_EFFECTS__ */
function Rt(e) {
	return /* @__PURE__ */ zt(e) ? /* @__PURE__ */ Rt(e.__v_raw) : !!(e && e.__v_isReactive);
}
/* @__NO_SIDE_EFFECTS__ */
function zt(e) {
	return !!(e && e.__v_isReadonly);
}
/* @__NO_SIDE_EFFECTS__ */
function Bt(e) {
	return !!(e && e.__v_isShallow);
}
/* @__NO_SIDE_EFFECTS__ */
function Vt(e) {
	return e ? !!e.__v_raw : !1;
}
/* @__NO_SIDE_EFFECTS__ */
function F(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ F(t) : e;
}
function Ht(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && A(e, "__v_skip", !0), e;
}
var Ut = (e) => v(e) ? /* @__PURE__ */ Pt(e) : e, Wt = (e) => v(e) ? /* @__PURE__ */ It(e) : e;
/* @__NO_SIDE_EFFECTS__ */
function I(e) {
	return e ? e.__v_isRef === !0 : !1;
}
/* @__NO_SIDE_EFFECTS__ */
function L(e) {
	return Gt(e, !1);
}
function Gt(e, t) {
	return /* @__PURE__ */ I(e) ? e : new Kt(e, t);
}
var Kt = class {
	constructor(e, t) {
		this.dep = new qe(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ F(e), this._value = t ? e : Ut(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Bt(e) || /* @__PURE__ */ zt(e);
		e = n ? e : /* @__PURE__ */ F(e), re(e, t) && (this._rawValue = e, this._value = n ? e : Ut(e), this.dep.trigger());
	}
};
function R(e) {
	return /* @__PURE__ */ I(e) ? e.value : e;
}
var qt = {
	get: (e, t, n) => t === "__v_raw" ? e : R(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Jt(e) {
	return /* @__PURE__ */ Rt(e) ? e : new Proxy(e, qt);
}
var Yt = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new qe(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ge - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && N !== this) return je(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Le(this), e && (e.version = this.dep.version), this._value;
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
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ Bt(e) || o === !1 || o === 0 ? nn(e, 1) : nn(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ I(e) ? (g = () => e.value, y = /* @__PURE__ */ Bt(e)) : /* @__PURE__ */ Rt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Rt(e) || /* @__PURE__ */ Bt(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ I(e)) return e.value;
		if (/* @__PURE__ */ Rt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			He();
			try {
				_();
			} finally {
				Ue();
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
	let x = Te(), S = () => {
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
			if (o || y || (b ? e.some((e, t) => re(e, C[t])) : re(e, C))) {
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
	return u && u(w), m = new De(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => en(e, !1, m), _ = m.onStop = () => {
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
	if (n.set(e, t), t--, /* @__PURE__ */ I(e)) nn(e.value, t, n);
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
			He(), rn(o, null, 10, [
				e,
				i,
				a
			]), Ue();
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
function B(e, n) {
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
function Dn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (He(), an(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ue());
	}
}
function On(e, t) {
	if (Y) {
		let n = Y.provides, r = Y.parent && Y.parent.provides;
		r === n && (n = Y.provides = Object.create(r)), n[e] = t;
	}
}
function kn(e, t, n = !1) {
	let r = Ca();
	if (r || ci) {
		let i = ci ? ci._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var An = /* @__PURE__ */ Symbol.for("v-scx"), jn = () => kn(An);
function Mn(e, t, n) {
	return Nn(e, t, n);
}
function Nn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (ka) {
		if (c === "sync") {
			let e = jn();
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
		H(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : gn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = tn(e, n, u);
	return ka && (f ? f.push(h) : d && h()), h;
}
function Pn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Fn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = Ea(this), s = Nn(i, a.bind(r), n);
	return o(), s;
}
function Fn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var In = /* @__PURE__ */ Symbol("_vte"), Ln = (e) => e.__isTeleport, Rn = (e) => e && (e.disabled || e.disabled === ""), zn = (e) => e && (e.defer || e.defer === ""), Bn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Vn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Hn = (e, t) => {
	let n = e && e.to;
	return g(n) ? t ? t(n) : null : n;
}, Un = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g } } = l, _ = Rn(t.props), { shapeFlag: v, children: y, dynamicChildren: b } = t;
		if (e == null) {
			let e = t.el = h(""), l = t.anchor = h("");
			p(e, n, r), p(l, n, r);
			let d = (e, t) => {
				v & 16 && u(y, e, t, i, a, o, s, c);
			}, f = () => {
				let e = t.target = Hn(t.props, m), n = Jn(e, t, h, p);
				e && (o !== "svg" && Bn(e) ? o = "svg" : o !== "mathml" && Vn(e) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(e), _ || (d(e, n), qn(t, !1)));
			};
			_ && (d(n, l), qn(t, !0)), zn(t.props) || a && a.pendingBranch ? (t.el.__isMounted = !1, H(() => {
				t.el.__isMounted === !1 && (f(), delete t.el.__isMounted);
			}, a)) : f();
		} else {
			t.el = e.el, t.targetStart = e.targetStart;
			let u = t.anchor = e.anchor, p = t.target = e.target, h = t.targetAnchor = e.targetAnchor;
			if (e.el.__isMounted === !1) {
				H(() => {
					Un.process(e, t, n, r, i, a, o, s, c, l);
				}, a);
				return;
			}
			let g = Rn(e.props), v = g ? n : p, y = g ? u : h;
			if (o === "svg" || Bn(p) ? o = "svg" : (o === "mathml" || Vn(p)) && (o = "mathml"), b ? (f(e.dynamicChildren, b, v, i, a, o, s), Wi(e, t, !0)) : c || d(e, t, v, y, i, a, o, s, !1), _) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Wn(t, n, u, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = Hn(t.props, m);
				e && Wn(t, e, null, l, 0);
			} else g && Wn(t, p, h, l, 1);
			qn(t, _);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e;
		if (d && (i(l), i(u)), a && i(c), o & 16) {
			let e = a || !Rn(f);
			for (let i = 0; i < s.length; i++) {
				let a = s[i];
				r(a, t, n, e, !!a.dynamicChildren);
			}
		}
	},
	move: Wn,
	hydrate: Gn
};
function Wn(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), (!d || Rn(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function Gn(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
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
	let m = t.target = Hn(t.props, c), h = Rn(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || Jn(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || Jn(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), qn(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var Kn = Un;
function qn(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function Jn(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[In] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var Yn = /* @__PURE__ */ Symbol("_leaveCb"), Xn = /* @__PURE__ */ Symbol("_enterCb");
function Zn() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return Tr(() => {
		e.isMounted = !0;
	}), Or(() => {
		e.isUnmounting = !0;
	}), e;
}
var Qn = [Function, Array], $n = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: Qn,
	onEnter: Qn,
	onAfterEnter: Qn,
	onEnterCancelled: Qn,
	onBeforeLeave: Qn,
	onLeave: Qn,
	onAfterLeave: Qn,
	onLeaveCancelled: Qn,
	onBeforeAppear: Qn,
	onAppear: Qn,
	onAfterAppear: Qn,
	onAppearCancelled: Qn
}, er = (e) => {
	let t = e.subTree;
	return t.component ? er(t.component) : t;
}, tr = {
	name: "BaseTransition",
	props: $n,
	setup(e, { slots: t }) {
		let n = Ca(), r = Zn();
		return () => {
			let i = t.default && lr(t.default(), !0);
			if (!i || !i.length) return;
			let a = nr(i), o = /* @__PURE__ */ F(e), { mode: s } = o;
			if (r.isLeaving) return or(a);
			let c = sr(a);
			if (!c) return or(a);
			let l = ar(c, o, r, n, (e) => l = e);
			c.type !== Qi && cr(c, l);
			let u = n.subTree && sr(n.subTree);
			if (u && u.type !== Qi && !ca(u, c) && er(n).type !== Qi) {
				let e = ar(u, o, r, n);
				if (cr(u, e), s === "out-in" && c.type !== Qi) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, or(a);
				s === "in-out" && c.type !== Qi ? e.delayLeave = (e, t, n) => {
					let i = ir(r, u);
					i[String(u.key)] = u, e[Yn] = () => {
						t(), e[Yn] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function nr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Qi) {
			t = n;
			break;
		}
	}
	return t;
}
var rr = tr;
function ir(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function ar(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: f, onBeforeLeave: p, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = ir(n, e), C = (e, t) => {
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
			t[Yn] && t[Yn](!0);
			let i = S[x];
			i && ca(e, i) && i.el[Yn] && i.el[Yn](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = f;
			if (!n.isMounted) if (a) r = v || l, i = y || u, o = b || f;
			else return;
			let s = !1;
			t[Xn] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), T.delayedLeave && T.delayedLeave(), t[Xn] = void 0);
			};
			let c = t[Xn].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Xn] && t[Xn](!0), n.isUnmounting) return r();
			C(p, [t]);
			let a = !1;
			t[Yn] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[Yn] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[Yn].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = ar(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return T;
}
function or(e) {
	if (_r(e)) return e = pa(e), e.children = null, e;
}
function sr(e) {
	if (!_r(e)) return Ln(e.type) && e.children ? nr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function cr(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, cr(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function lr(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === U ? (o.patchFlag & 128 && i++, r = r.concat(lr(o.children, t, s))) : (t || o.type !== Qi) && r.push(s == null ? o : pa(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
/* @__NO_SIDE_EFFECTS__ */
function ur(e, t) {
	return h(e) ? s({ name: e.name }, t, { setup: e }) : e;
}
function dr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function fr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var pr = /* @__PURE__ */ new WeakMap();
function mr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => mr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (gr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && mr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Ra(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ F(v), b = v === t ? i : (e) => fr(_, e) ? !1 : u(y, e), x = (e, t) => !(t && fr(_, t));
	if (m != null && m !== p) {
		if (hr(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ I(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) rn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ I(p);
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
					i(), pr.delete(e);
				};
				t.id = -1, pr.set(e, t), H(t, r);
			} else hr(e), i();
		}
	}
}
function hr(e) {
	let t = pr.get(e);
	t && (t.flags |= 8, pr.delete(e));
}
ce().requestIdleCallback, ce().cancelIdleCallback;
var gr = (e) => !!e.type.__asyncLoader, _r = (e) => e.type.__isKeepAlive;
function vr(e, t) {
	br(e, "a", t);
}
function yr(e, t) {
	br(e, "da", t);
}
function br(e, t, n = Y) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Sr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) _r(e.parent.vnode) && xr(r, t, n, e), e = e.parent;
	}
}
function xr(e, t, n, r) {
	let i = Sr(t, e, r, !0);
	kr(() => {
		c(r[t], i);
	}, n);
}
function Sr(e, t, n = Y, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			He();
			let i = Ea(n), a = an(t, n, e, r);
			return i(), Ue(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Cr = (e) => (t, n = Y) => {
	(!ka || e === "sp") && Sr(e, (...e) => t(...e), n);
}, wr = Cr("bm"), Tr = Cr("m"), Er = Cr("bu"), Dr = Cr("u"), Or = Cr("bum"), kr = Cr("um"), Ar = Cr("sp"), jr = Cr("rtg"), Mr = Cr("rtc");
function Nr(e, t = Y) {
	Sr("ec", e, t);
}
var Pr = "components", Fr = /* @__PURE__ */ Symbol.for("v-ndc");
function Ir(e) {
	return g(e) ? Lr(Pr, e, !1) || e : e || Fr;
}
function Lr(e, t, n = !0, r = !1) {
	let i = Cn || Y;
	if (i) {
		let n = i.type;
		if (e === Pr) {
			let e = za(n, !1);
			if (e && (e === t || e === D(t) || e === te(D(t)))) return n;
		}
		let a = Rr(i[e] || n[e], t) || Rr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Rr(e, t) {
	return e && (e[t] || e[D(t)] || e[te(D(t))]);
}
function V(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Rt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Bt(e), s = /* @__PURE__ */ zt(e), e = tt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Wt(Ut(e[n])) : Ut(e[n]) : e[n], n, void 0, a && a[n]);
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
var zr = (e) => e ? Oa(e) ? Ra(e) : zr(e.parent) : null, Br = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => zr(e.parent),
	$root: (e) => zr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Yr(e),
	$forceUpdate: (e) => e.f ||= () => {
		gn(e.update);
	},
	$nextTick: (e) => e.n ||= mn.bind(e.proxy),
	$watch: (e) => Pn.bind(e)
}), Vr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Hr = {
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
			else if (Vr(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Wr && (s[n] = 0);
		}
		let d = Br[n], f, p;
		if (d) return n === "$attrs" && P(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Vr(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Vr(n, c) || u(o, c) || u(i, c) || u(Br, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Ur(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Wr = !0;
function Gr(e) {
	let t = Yr(e), n = e.proxy, i = e.ctx;
	Wr = !1, t.beforeCreate && qr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: ee, errorCaptured: D, serverPrefetch: O, expose: k, inheritAttrs: te, components: ne, directives: re, filters: ie } = t;
	if (u && Kr(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Pt(t));
	}
	if (Wr = !0, o) for (let e in o) {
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
	if (c) for (let e in c) Jr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			On(t, e[t]);
		});
	}
	f && qr(f, e, "c");
	function A(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (A(wr, p), A(Tr, m), A(Er, g), A(Dr, _), A(vr, y), A(yr, b), A(Nr, D), A(Mr, E), A(jr, ee), A(Or, S), A(kr, w), A(Ar, O), d(k)) if (k.length) {
		let t = e.exposed ||= {};
		k.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	T && e.render === r && (e.render = T), te != null && (e.inheritAttrs = te), ne && (e.components = ne), re && (e.directives = re), O && dr(e);
}
function Kr(e, t, n = r) {
	d(e) && (e = ei(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? kn(r.from || n, r.default, !0) : kn(r.from || n) : kn(r), /* @__PURE__ */ I(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function qr(e, t, n) {
	an(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Jr(e, t, n, r) {
	let i = r.includes(".") ? Fn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && Mn(i, n);
	} else if (h(e)) Mn(i, e.bind(n));
	else if (v(e)) if (d(e)) e.forEach((e) => Jr(e, t, n, r));
	else {
		let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
		h(r) && Mn(i, r, e);
	}
}
function Yr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Xr(c, e, o, !0)), Xr(c, t, o)), v(t) && a.set(t, c), c;
}
function Xr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Xr(e, a, n, !0), i && i.forEach((t) => Xr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Zr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Zr = {
	data: Qr,
	props: ri,
	emits: ri,
	methods: ni,
	computed: ni,
	beforeCreate: ti,
	created: ti,
	beforeMount: ti,
	mounted: ti,
	beforeUpdate: ti,
	updated: ti,
	beforeDestroy: ti,
	beforeUnmount: ti,
	destroyed: ti,
	unmounted: ti,
	activated: ti,
	deactivated: ti,
	errorCaptured: ti,
	serverPrefetch: ti,
	components: ni,
	directives: ni,
	watch: ii,
	provide: Qr,
	inject: $r
};
function Qr(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function $r(e, t) {
	return ni(ei(e), ei(t));
}
function ei(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function ti(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ni(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ri(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Ur(e), Ur(t ?? {})) : t;
}
function ii(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = ti(e[r], t[r]);
	return n;
}
function ai() {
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
var oi = 0;
function si(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = ai(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: oi++,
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
				let t = ci;
				ci = l;
				try {
					return e();
				} finally {
					ci = t;
				}
			}
		};
		return l;
	};
}
var ci = null, li = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${D(t)}Modifiers`] || e[`${k(t)}Modifiers`];
function ui(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && li(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = r.map(ae)));
	let c, l = i[c = ne(n)] || i[c = ne(D(n))];
	!l && o && (l = i[c = ne(k(n))]), l && an(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, an(u, e, 6, a);
	}
}
var di = /* @__PURE__ */ new WeakMap();
function fi(e, t, n = !1) {
	let r = n ? di : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = fi(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function pi(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, k(t)) || u(e, t));
}
function mi(e) {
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
			}) : e(f, null)), y = t.props ? c : hi(c);
		}
	} catch (t) {
		ea.length = 0, on(t, e, 1), v = q(Qi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = gi(y, a)), b = pa(b, y, !1, !0));
	}
	return n.dirs && (b = pa(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && cr(b, n.transition), v = b, Tn(_), v;
}
var hi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, gi = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function _i(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? vi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (yi(o, r, n) && !pi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? o ? vi(r, o, l) : !0 : !!o;
	return !1;
}
function vi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (yi(t, e, a) && !pi(n, a)) return !0;
	}
	return !1;
}
function yi(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !ve(r, i) : r !== i;
}
function bi({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var xi = {}, Si = () => Object.create(xi), Ci = (e) => Object.getPrototypeOf(e) === xi;
function wi(e, t, n, r = !1) {
	let i = {}, a = Si();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Ei(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	n ? e.props = r ? i : /* @__PURE__ */ Ft(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function Ti(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ F(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (pi(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
				else {
					let t = D(o);
					i[t] = Di(c, s, t, d, e, !1);
				}
				else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		Ei(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = k(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Di(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && $e(e.attrs, "set", "");
}
function Ei(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = D(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : pi(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ F(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Di(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Di(e, t, n, r, i, a) {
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
var Oi = /* @__PURE__ */ new WeakMap();
function ki(e, r, i = !1) {
	let a = i ? Oi : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = ki(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = D(c[e]);
		Ai(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = D(e);
		if (Ai(t)) {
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
function Ai(e) {
	return e[0] !== "$" && !T(e);
}
var ji = (e) => e === "_" || e === "_ctx" || e === "$stable", Mi = (e) => d(e) ? e.map(ha) : [ha(e)], Ni = (e, t, n) => {
	if (t._n) return t;
	let r = En((...e) => Mi(t(...e)), n);
	return r._c = !1, r;
}, Pi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ji(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Ni(n, i, r);
		else if (i != null) {
			let e = Mi(i);
			t[n] = () => e;
		}
	}
}, Fi = (e, t) => {
	let n = Mi(t);
	e.slots.default = () => n;
}, Ii = (e, t, n) => {
	for (let r in t) (n || !ji(r)) && (e[r] = t[r]);
}, Li = (e, t, n) => {
	let r = e.slots = Si();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ii(r, t, n), n && A(r, "_", e, !0)) : Pi(t, r);
	} else t && Fi(e, t);
}, Ri = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Ii(a, n, r) : (o = !n.$stable, Pi(n, a)), s = n;
	} else n && (Fi(e, n), s = { default: 1 });
	if (o) for (let e in a) !ji(e) && s[e] == null && delete a[e];
}, H = Xi;
function zi(e) {
	return Bi(e);
}
function Bi(e, i) {
	let a = ce();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ca(e, t) && (r = _e(e), pe(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Zi:
				y(e, t, n, r);
				break;
			case Qi:
				b(e, t, n, r);
				break;
			case $i:
				e ?? x(t, n, r, o);
				break;
			case U:
				ne(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? re(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, be);
		}
		u != null && i ? mr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && mr(e.ref, null, a, e, !0);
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
				n && n._beginPatch(), O(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, E = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && D(e.children, d, null, r, i, Vi(e, a), s, u), _ && Dn(e, null, r, "created"), ee(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ya(f, r, e);
		}
		_ && Dn(e, null, r, "beforeMount");
		let v = Ui(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && H(() => {
			try {
				f && ya(f, r, e), v && g.enter(d), _ && Dn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, ee = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Yi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ee(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, D = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) v(null, e[l] = s ? ga(e[l]) : ha(e[l]), t, n, r, i, a, o, s);
	}, O = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Hi(r, !1), (g = h.onVnodeBeforeUpdate) && ya(g, r, n, e), f && Dn(n, e, r, "beforeUpdate"), r && Hi(r, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? k(e.dynamicChildren, d, l, r, i, Vi(n, a), o) : s || le(e, n, l, null, r, i, Vi(n, a), o, !1), u > 0) {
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
		((g = h.onVnodeUpdated) || f) && H(() => {
			g && ya(g, r, n, e), f && Dn(n, e, r, "updated");
		}, i);
	}, k = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s];
			v(c, l, c.el && (c.type === U || !ca(c, l) || c.shapeFlag & 198) ? m(c.el) : n, null, r, i, a, o, !0);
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
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), D(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (k(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Wi(e, t, !0)) : le(e, t, n, f, i, a, s, c, l);
	}, re = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : A(t, n, r, i, a, o, c) : ae(e, t, c);
	}, A = (e, t, n, r, i, a, o) => {
		let s = e.component = Sa(e, r, i);
		if (_r(e) && (s.ctx.renderer = be), Aa(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, oe, o), !e.el) {
				let r = s.subTree = q(Qi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else oe(s, e, t, n, i, a, o);
	}, ae = (e, t, n) => {
		let r = t.component = e.component;
		if (_i(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			se(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, oe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Ki(e);
					if (n) {
						t && (t.el = c.el, se(e, t, o)), n.asyncDep.then(() => {
							H(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Hi(e, !1), t ? (t.el = c.el, se(e, t, o)) : t = c, n && ie(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ya(d, s, t, c), Hi(e, !0);
				let f = mi(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), _e(p), e, i, a), t.el = f.el, u === null && bi(e, f.el), r && H(r, i), (d = t.props && t.props.onVnodeUpdated) && H(() => ya(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = gr(t);
				if (Hi(e, !1), l && ie(l), !m && (o = c && c.onVnodeBeforeMount) && ya(o, d, t), Hi(e, !0), s && xe) {
					let t = () => {
						e.subTree = mi(e), xe(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = mi(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && H(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					H(() => ya(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && gr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && H(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new De(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => gn(u), Hi(e, !0), l();
	}, se = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ti(e, t.props, r, n), Ri(e, t.children, n), He(), yn(e), Ue();
	}, le = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				de(l, d, n, r, i, a, o, s, c);
				return;
			} else if (f & 256) {
				ue(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && ge(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? de(l, d, n, r, i, a, o, s, c) : ge(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && D(d, n, r, i, a, o, s, c));
	}, ue = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let n = t[p] = l ? ga(t[p]) : ha(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? ge(e, a, o, !0, !1, f) : D(t, r, i, a, o, s, c, l, f);
	}, de = (e, t, r, i, a, o, s, c, l) => {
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
		} else if (u > p) for (; u <= f;) pe(e[u], a, o, !0), u++;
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
					pe(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && ca(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? pe(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? Gi(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Ji(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? fe(n, r, p, 2) : _--);
			}
		}
	}, fe = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			fe(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, be);
			return;
		}
		if (c === U) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) fe(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === $i) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.beforeEnter(a), o(a, t, n), H(() => l.enter(a), i);
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				a._isLeaving && a[Yn](!0), r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, pe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (He(), mr(s, null, n, e, !0), Ue()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !gr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ya(_, t, e), u & 6) he(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Dn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, be, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? ge(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && ge(c, t, n), r && j(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && H(() => {
			_ && ya(_, t, e), h && Dn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, j = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === U) {
			me(n, r);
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
	}, me = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, he = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		qi(c), qi(l), r && ie(r), i.stop(), a && (a.flags |= 8, pe(o, e, t, n)), s && H(s, t), H(() => {
			e.isUnmounted = !0;
		}, t);
	}, ge = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) pe(e[o], t, n, r, i);
	}, _e = (e) => {
		if (e.shapeFlag & 6) return _e(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[In];
		return n ? h(n) : t;
	}, ve = !1, ye = (e, t, n) => {
		let r;
		e == null ? t._vnode && (pe(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, ve ||= (ve = !0, yn(r), bn(), !1);
	}, be = {
		p: v,
		um: pe,
		m: fe,
		r: j,
		mt: A,
		mc: D,
		pc: le,
		pbc: k,
		n: _e,
		o: e
	}, M, xe;
	return i && ([M, xe] = i(be)), {
		render: ye,
		hydrate: M,
		createApp: si(ye, M)
	};
}
function Vi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Hi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ui(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Wi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ga(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Wi(t, a)), a.type === Zi && (a.patchFlag === -1 && (a = i[e] = ga(a)), a.el = t.el), a.type === Qi && !a.el && (a.el = t.el);
	}
}
function Gi(e) {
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
function Ki(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Ki(t);
}
function qi(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ji(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Ji(t.subTree) : null;
}
var Yi = (e) => e.__isSuspense;
function Xi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : vn(e);
}
var U = /* @__PURE__ */ Symbol.for("v-fgt"), Zi = /* @__PURE__ */ Symbol.for("v-txt"), Qi = /* @__PURE__ */ Symbol.for("v-cmt"), $i = /* @__PURE__ */ Symbol.for("v-stc"), ea = [], ta = null;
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
var la = ({ key: e }) => e ?? null, ua = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ I(e) || h(e) ? {
	i: Cn,
	r: e,
	k: t,
	f: !!n
} : e);
function K(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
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
	if ((!e || e === Fr) && (e = Qi), sa(e)) {
		let r = pa(e, t, !0);
		return n && _a(r, n), ra > 0 && !a && ta && (r.shapeFlag & 6 ? ta[ta.indexOf(e)] = r : ta.push(r)), r.patchFlag = -2, r;
	}
	if (Ba(e) && (e = e.__vccOpts), t) {
		t = fa(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = j(e)), v(n) && (/* @__PURE__ */ Vt(n) && !d(n) && (n = s({}, n)), t.style = le(n));
	}
	let o = g(e) ? 1 : Yi(e) ? 128 : Ln(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return K(e, t, n, r, i, o, a, !0);
}
function fa(e) {
	return e ? /* @__PURE__ */ Vt(e) || Ci(e) ? s({}, e) : e : null;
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
		patchFlag: t && e.type !== U ? o === -1 ? 16 : o | 16 : o,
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
	return c && r && cr(u, c.clone(u)), u;
}
function ma(e = " ", t = 0) {
	return q(Zi, null, e, t);
}
function J(e = "", t = !1) {
	return t ? (W(), oa(Qi, null, e)) : q(Qi, null, e);
}
function ha(e) {
	return e == null || typeof e == "boolean" ? q(Qi) : d(e) ? q(U, null, e.slice()) : sa(e) ? ga(e) : q(Zi, null, String(e));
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
		!r && !Ci(t) ? t._ctx = Cn : r === 3 && Cn && (Cn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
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
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = j([t.class, r.class]));
		else if (e === "style") t.style = le([t.style, r.style]);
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
var ba = ai(), xa = 0;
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
		scope: new we(!0),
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
		propsOptions: ki(i, a),
		emitsOptions: fi(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = ui.bind(null, o), e.ce && e.ce(o), o;
}
var Y = null, Ca = () => Y || Cn, wa, Ta;
{
	let e = ce(), t = (t, n) => {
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
	wi(e, r, a, t), Li(e, i, n || t);
	let o = a ? ja(e, t) : void 0;
	return t && Ta(!1), o;
}
function ja(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Hr);
	let { setup: r } = n;
	if (r) {
		He();
		let n = e.setupContext = r.length > 1 ? La(e) : null, i = Ea(e), a = rn(r, e, 0, [e.props, n]), o = y(a);
		if (Ue(), i(), (o || e.sp) && !gr(e) && dr(e), o) {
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
			let t = i.template || Yr(e).template;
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
		He();
		try {
			Gr(e);
		} finally {
			Ue(), t();
		}
	}
}
var Ia = { get(e, t) {
	return P(e, "get", ""), e[t];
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
	return e.exposed ? e.exposeProxy ||= new Proxy(Jt(Ht(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Br) return Br[n](e);
		},
		has(e, t) {
			return t in e || t in Br;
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
}, to = /* @__PURE__ */ s({}, $n, eo), no = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = to, e))((e, { slots: t }) => Va(rr, ao(e), t)), ro = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, io = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function ao(e) {
	let t = {};
	for (let n in e) n in eo || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = oo(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterCancelled = r, lo(e, t ? d : c), lo(e, t ? u : o), n && n();
	}, ee = (e, t) => {
		e._isLeaving = !1, lo(e, f), lo(e, m), lo(e, p), t && t();
	}, D = (e) => (t, n) => {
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
		onEnter: D(!1),
		onAppear: D(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => ee(e, t);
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
			ee(e), ro(S, [e]);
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
	return oe(e);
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
	let r = D(t);
	if (r !== "filter" && r in e) return Do[t] = r;
	r = te(r);
	for (let n = 0; n < Eo.length; n++) {
		let i = Eo[n] + r;
		if (i in e) return Do[t] = i;
	}
	return t;
}
var ko = "http://www.w3.org/1999/xlink";
function Ao(e, t, n, r, i, a = he(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ko, t.slice(6, t.length)) : e.setAttributeNS(ko, t, n) : n == null || a && !ge(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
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
		r === "boolean" ? n = ge(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
	t === "class" ? vo(e, r, c) : t === "style" ? Co(e, n, r) : a(t) ? o(t) || Fo(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Go(e, t, r, c)) ? (jo(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ao(e, t, r, c, s, t !== "value")) : e._isVueCE && (Ko(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? jo(e, D(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ao(e, t, r, c));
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
	let r = D(t);
	return Array.isArray(n) ? n.some((e) => D(e) === r) : Object.keys(n).some((e) => D(e) === r);
}
var qo = /* @__PURE__ */ new WeakMap(), Jo = /* @__PURE__ */ new WeakMap(), Yo = /* @__PURE__ */ Symbol("_moveCb"), Xo = /* @__PURE__ */ Symbol("_enterCb"), Zo = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, to, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Ca(), r = Zn(), i, a;
		return Dr(() => {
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
			let o = /* @__PURE__ */ F(e), s = ao(o), c = o.tag || U;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && (i.push(t), cr(t, ar(t, s, r, n)), qo.set(t, ts(t.el)));
			}
			a = t.default ? lr(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && cr(t, ar(t, s, r, n));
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
	return d(t) ? (e) => ie(t, e) : t;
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
	return t && (e = e.trim()), n && (e = ae(e)), e;
}
var Z = {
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
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ae(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, cs = {
	deep: !0,
	created(e, t, n) {
		e[os] = rs(n), Mo(e, "change", () => {
			let t = e._modelValue, n = fs(e), r = e.checked, i = e[os];
			if (d(t)) {
				let e = ye(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(ps(e, r));
		});
	},
	mounted: ls,
	beforeUpdate(e, t, n) {
		e[os] = rs(n), ls(e, t, n);
	}
};
function ls(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = ye(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = ve(t, ps(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var us = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = p(t);
		Mo(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ae(fs(e)) : fs(e));
			e[os](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, mn(() => {
				e._assigning = !1;
			});
		}), e[os] = rs(r);
	},
	mounted(e, { value: t }) {
		ds(e, t);
	},
	beforeUpdate(e, t, n) {
		e[os] = rs(n);
	},
	updated(e, { value: t }) {
		e._assigning || ds(e, t);
	}
};
function ds(e, t) {
	let n = e.multiple, r = d(t);
	if (!(n && !r && !p(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = fs(a);
			if (n) if (r) {
				let e = typeof o;
				e === "string" || e === "number" ? a.selected = t.some((e) => String(e) === String(o)) : a.selected = ye(t, o) > -1;
			} else a.selected = t.has(o);
			else if (ve(fs(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function fs(e) {
	return "_value" in e ? e._value : e.value;
}
function ps(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var ms = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], hs = {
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
	exact: (e, t) => ms.some((n) => e[`${n}Key`] && !t.includes(n))
}, gs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = hs[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, _s = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, vs = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = k(n.key);
		if (t.some((e) => e === r || _s[e] === r)) return e(n);
	}));
}, ys = /* @__PURE__ */ s({ patchProp: Wo }, Xa), bs;
function xs() {
	return bs ||= zi(ys);
}
var Ss = ((...e) => {
	let t = xs().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ws(e);
		if (!r) return;
		let i = t._component;
		!h(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Cs(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Cs(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ws(e) {
	return g(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/app/context.ts
var Ts = Symbol("creator-app");
function Es() {
	let e = kn(Ts);
	if (!e) throw Error("Creator app context is unavailable.");
	return e;
}
//#endregion
//#region src/shell/bubble/bubble-feed-bus.ts
var Ds = 3e3;
function Os() {
	let e = /* @__PURE__ */ Pt({
		queue: [],
		unreadCount: 0
	}), t = 0, n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		t !== void 0 && clearTimeout(t);
		let r = setTimeout(() => i(e), Ds);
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
var ks = ["onClick"], As = { class: "feed-text" }, js = { class: "feed-title-row" }, Ms = { class: "feed-title" }, Ns = {
	key: 0,
	class: "feed-repeat"
}, Ps = {
	key: 0,
	class: "feed-message"
}, Fs = {
	key: 1,
	class: "feed-chips"
}, Is = {
	key: 0,
	class: "bubble-code-icon"
}, Ls = {
	key: 1,
	class: "bubble-badge"
}, Rs = 12, zs = 12, Bs = 360, Vs = 1e3, Hs = 15, Us = /* @__PURE__ */ ur({
	__name: "FloatingBubble",
	setup(e) {
		let { bubbleBus: t, layout: n, settings: r, shell: i } = Es(), a = "ontouchstart" in window || navigator.maxTouchPoints > 0, o = a ? 40 : 48, s = () => {
			let e = n.state.safeFrame;
			return {
				x: Math.max(e.left + Rs, e.right - o - Rs),
				y: Math.max(e.top + Rs, e.bottom - o - Rs)
			};
		}, c = r.state.bubblePosition ?? s(), l = /* @__PURE__ */ L(c.x), u = /* @__PURE__ */ L(c.y), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(!1), p = X(() => t.state.unreadCount), m = l.value, h = u.value, g = 0, _ = 0, v = 0, y = 0, b = null, x = () => {
			b &&= (clearTimeout(b), null);
		}, S = () => {
			let e = n.state.safeFrame, t = e.left + Rs, r = Math.max(t, e.right - o - Rs), i = e.top + Rs, a = Math.max(i, e.bottom - o - Rs);
			l.value = Math.max(t, Math.min(l.value, r)), u.value = Math.max(i, Math.min(u.value, a));
		}, C = () => {
			r.setBubblePosition({
				x: m,
				y: h
			});
		}, w = (e = Vs) => {
			a && (x(), !(d.value || i.state.panelOpen) && (b = setTimeout(() => {
				!d.value && !i.state.panelOpen && E();
			}, e)));
		}, T = "right", E = () => {
			if (f.value) return;
			let e = n.state.safeFrame;
			if (e.width <= 0) return;
			m = l.value, h = u.value;
			let t = m + o / 2;
			t - e.left <= e.right - t ? (l.value = e.left - o + Hs, T = "left") : (l.value = e.right - Hs, T = "right"), f.value = !0;
		}, ee = (e = !0) => {
			if (!f.value) return;
			let t = n.state.safeFrame;
			T === "left" ? l.value = t.left + Rs : l.value = t.right - o - Rs, f.value = !1, e && w();
		}, D = () => {
			!a || i.state.panelOpen || (f.value && ee(!1), w(Ds));
		};
		Mn(() => [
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
		}, { immediate: !0 }), Mn(() => i.state.panelOpen, (e) => {
			e ? (f.value && ee(!1), x()) : w();
		}), Mn(() => t.state.unreadCount, (e, t) => {
			e > (t ?? 0) && D();
		}), Tr(() => {
			w();
		}), kr(() => {
			x();
		});
		let O = (e) => {
			e && i.openPanel(e);
		}, k = X(() => {
			let e = n.state.viewportFrame, t = n.state.safeFrame, r = Math.min(Bs, Math.max(0, t.width - Rs * 2)), i = t.left + Rs, a = Math.max(i, t.right - r - Rs), s = Math.min(Math.max(l.value - r + o - 6, i), a), c = Math.max(u.value - zs - (t.top + Rs), 0), d = Math.max(t.bottom - (u.value + o + zs + Rs), 0), f = c >= 140 || c >= d;
			return r <= 0 ? {
				className: "below",
				style: { display: "none" }
			} : {
				className: f ? "above" : "below",
				style: f ? {
					left: `${s}px`,
					bottom: `${Math.max(0, e.bottom - u.value + zs)}px`,
					maxWidth: `${r}px`,
					maxHeight: `${c}px`
				} : {
					left: `${s}px`,
					top: `${u.value + o + zs}px`,
					maxWidth: `${r}px`,
					maxHeight: `${d}px`
				}
			};
		}), te = (e) => {
			f.value && ee(!1), d.value = !0, g = e.clientX, _ = e.clientY, v = l.value, y = u.value, e.currentTarget.setPointerCapture(e.pointerId);
		}, ne = (e) => {
			d.value && (l.value = v + (e.clientX - g), u.value = y + (e.clientY - _), S());
		}, re = (e) => {
			d.value && (d.value = !1, e.currentTarget.releasePointerCapture(e.pointerId), m = l.value, h = u.value, C(), w(), Math.abs(e.clientX - g) < 5 && Math.abs(e.clientY - _) < 5 && i.togglePanel());
		}, ie = () => {
			f.value ? ee() : w();
		}, A = () => {
			w();
		}, ae = X(() => {
			let e = r.state.customBubbleIcon;
			return e ? {
				backgroundImage: `url(${e})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat"
			} : {};
		});
		return (e, n) => (W(), G("div", {
			class: j(["floating-bubble-container", {
				"is-docked": f.value,
				"is-dragging": d.value,
				"is-mobile": R(a)
			}]),
			style: le({
				left: `${l.value}px`,
				top: `${u.value}px`
			})
		}, [K("div", {
			class: j(["feed-stream", k.value.className]),
			style: le(k.value.style)
		}, [q(Zo, { name: "feed-slide" }, {
			default: En(() => [(W(!0), G(U, null, V(R(t).state.queue, (e) => (W(), G("div", {
				key: e.id,
				class: j(["feed-item", [e.level, {
					clickable: !!e.panelTabId,
					"with-chips": !!e.chips?.length
				}]]),
				onClick: (t) => O(e.panelTabId)
			}, [K("div", { class: j(["feed-indicator", e.source]) }, null, 2), K("div", As, [
				K("div", js, [K("span", Ms, M(e.title), 1), e.repeatCount > 1 ? (W(), G("span", Ns, "x" + M(e.repeatCount), 1)) : J("", !0)]),
				e.message ? (W(), G("span", Ps, M(e.message), 1)) : J("", !0),
				e.chips?.length ? (W(), G("div", Fs, [(W(!0), G(U, null, V(e.chips, (t, n) => (W(), G("span", {
					key: `${e.id}-${n}-${t.tone}-${t.label}`,
					class: "feed-chip"
				}, [K("span", { class: j(["feed-chip-dot", t.tone]) }, null, 2), K("span", null, M(t.label), 1)]))), 128))])) : J("", !0)
			])], 10, ks))), 128))]),
			_: 1
		})], 6), K("div", {
			class: j(["bubble-btn", { "is-transparent": R(r).state.customBubbleBgTransparent && R(r).state.customBubbleIcon }]),
			style: le(ae.value),
			onPointerdown: gs(te, ["stop", "prevent"]),
			onPointermove: ne,
			onPointerup: re,
			onMouseenter: ie,
			onMouseleave: A
		}, [R(r).state.customBubbleIcon ? J("", !0) : (W(), G("span", Is, "</>")), p.value > 0 ? (W(), G("span", Ls, M(p.value), 1)) : J("", !0)], 38)], 6));
	}
}), Ws = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Gs = /* @__PURE__ */ Ws(Us, [["__scopeId", "data-v-7998d7b1"]]), Ks = { class: "main-panel-header" }, qs = { class: "main-panel-title" }, Js = { class: "main-panel-body" }, Ys = {
	key: 1,
	class: "main-panel-empty"
}, Xs = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "MainPanel",
	setup(e) {
		let { registry: t, shell: n, i18n: r } = Es(), i = X(() => t.getActiveFeatures()[0] ?? null), a = X(() => i.value ? r.t(i.value.titleKey) : r.t("novelSpice.title"));
		return (e, t) => (W(), G("div", {
			class: "main-panel-backdrop",
			onClick: t[3] ||= (e) => R(n).closePanel()
		}, [K("div", {
			class: "main-panel-window",
			onClick: t[2] ||= gs(() => {}, ["stop"])
		}, [K("header", Ks, [K("h2", qs, M(a.value), 1), K("button", {
			class: "main-panel-close",
			"aria-label": "关闭",
			onClick: t[0] ||= (e) => R(n).closePanel()
		}, "✕")]), K("div", Js, [i.value ? (W(), oa(Ir(i.value.component), {
			key: 0,
			controller: i.value.controller
		}, null, 8, ["controller"])) : (W(), G("div", Ys, [
			t[4] ||= K("p", { class: "main-panel-empty-title" }, "小说加料器没有启用", -1),
			t[5] ||= K("p", { class: "main-panel-empty-hint" }, "请到酒馆的扩展设置里开启「小说加料器」。", -1),
			K("button", {
				class: "main-panel-empty-btn",
				onClick: t[1] ||= (e) => R(n).closePanel()
			}, "关闭")
		]))])])]));
	}
}), [["__scopeId", "data-v-f8f181ec"]]), Zs = /* @__PURE__ */ ur({
	__name: "App",
	setup(e) {
		let { layout: t, shell: n } = Es(), r = X(() => n.state.panelOpen), i = X(() => ({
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
			style: le(i.value)
		}, [q(Gs), q(no, { name: "fade" }, {
			default: En(() => [r.value ? (W(), oa(Xs, { key: 0 })) : J("", !0)]),
			_: 1
		})], 4));
	}
}), Qs = /^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,79}$/, $s = [
	"status",
	"location",
	"identity",
	"appearance",
	"outfit",
	"personality",
	"abilities",
	"knowledge",
	"goal",
	"relations",
	"notes"
], ec = {
	status: "处境/健康",
	location: "位置",
	identity: "身份",
	appearance: "外貌",
	outfit: "衣着",
	personality: "性格",
	abilities: "能力",
	knowledge: "已知信息",
	goal: "目标",
	relations: "关系",
	notes: "其他"
}, tc = 12e3, nc = 2e3, rc = 6e4;
function ic(e) {
	let t = Math.random().toString(36).slice(2, 8);
	return `${e}-${Date.now().toString(36)}-${t}`;
}
function ac(e) {
	return e.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").replace(/\u0000/g, "");
}
function oc(e) {
	return typeof e == "string" ? ac(e).trim() : "";
}
function sc(e) {
	return typeof e == "string" ? ac(e).trim() : "";
}
function cc(e, t = 30) {
	if (!Array.isArray(e)) return [];
	let n = [], r = /* @__PURE__ */ new Set();
	for (let i of e) {
		if (typeof i != "string") continue;
		let e = ac(i).trim();
		if (!(!e || r.has(e)) && (r.add(e), n.push(e), n.length >= t)) break;
	}
	return n;
}
function lc(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : Date.now();
}
function uc(e) {
	return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function dc(e, t) {
	return typeof e == "string" && Qs.test(e) ? e : ic(t);
}
function fc() {
	let e = Date.now();
	return {
		id: ic("char"),
		name: "",
		aliases: [],
		role: "",
		summary: "",
		identity: "",
		appearance: "",
		outfit: "",
		personality: "",
		speechStyle: "",
		abilities: "",
		motivation: "",
		relations: "",
		notes: "",
		tags: [],
		states: [],
		createdAt: e,
		updatedAt: e
	};
}
function pc(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return {};
	let t = e, n = {};
	for (let e of $s) {
		let r = sc(t[e]);
		r && (n[e] = r);
	}
	return n;
}
function mc(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, n = oc(t.chapterId);
	if (!n) return null;
	let r = uc(t.anchor), i = lc(t.createdAt);
	return {
		id: dc(t.id, "cst"),
		chapterId: n,
		anchor: r !== null && r >= 0 ? Math.floor(r) : null,
		source: t.source === "ai" ? "ai" : "manual",
		note: sc(t.note),
		data: pc(t.data),
		createdAt: i,
		updatedAt: typeof t.updatedAt == "number" ? lc(t.updatedAt) : i
	};
}
function hc(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, n = oc(t.name).slice(0, 120);
	if (!n) return null;
	let r = lc(t.createdAt), i = Array.isArray(t.states) ? t.states : [], a = [], o = /* @__PURE__ */ new Set();
	for (let e of i) {
		let t = mc(e);
		if (t) {
			for (; o.has(t.id);) t.id = ic("cst");
			o.add(t.id), a.push(t);
		}
	}
	return {
		id: dc(t.id, "char"),
		name: n,
		aliases: cc(t.aliases).filter((e) => e !== n),
		role: oc(t.role).slice(0, 80),
		summary: sc(t.summary),
		identity: sc(t.identity),
		appearance: sc(t.appearance),
		outfit: sc(t.outfit),
		personality: sc(t.personality),
		speechStyle: sc(t.speechStyle),
		abilities: sc(t.abilities),
		motivation: sc(t.motivation),
		relations: sc(t.relations),
		notes: sc(t.notes),
		tags: cc(t.tags),
		states: a,
		createdAt: r,
		updatedAt: typeof t.updatedAt == "number" ? lc(t.updatedAt) : r
	};
}
function Q(e, t) {
	return t ? e.chapters.findIndex((e) => e.id === t) : -1;
}
function gc(e, t) {
	return Q(e, t.chapterId);
}
function _c(e, t) {
	return e.states.map((e, n) => ({
		state: e,
		index: n,
		chapterIndex: gc(t, e)
	})).filter((e) => e.chapterIndex >= 0).sort((e, t) => e.chapterIndex - t.chapterIndex || e.state.createdAt - t.state.createdAt || e.index - t.index).map((e) => e.state);
}
function vc(e) {
	return {
		status: "",
		location: "",
		identity: e.identity,
		appearance: e.appearance,
		outfit: e.outfit,
		personality: e.personality,
		abilities: e.abilities,
		knowledge: "",
		goal: "",
		relations: e.relations,
		notes: e.notes
	};
}
function yc(e, t) {
	for (let n of $s) {
		let r = t[n];
		typeof r == "string" && r.trim() && (e[n] = r.trim());
	}
}
function bc(e, t, n) {
	let r = vc(e), i = _c(e, t);
	if ("stateId" in n) {
		let e = i.findIndex((e) => e.id === n.stateId);
		if (e < 0) return r;
		for (let t = 0; t <= e; t += 1) yc(r, i[t].data);
		return r;
	}
	let a = Q(t, n.chapterId);
	if (a < 0) return r;
	for (let e of i) {
		if (gc(t, e) > a) break;
		yc(r, e.data);
	}
	return r;
}
function xc(e, t, n) {
	let r = Q(t, n);
	return r < 0 ? [] : _c(e, t).filter((e) => gc(t, e) <= r);
}
function Sc(e, t, n) {
	return xc(e, t, n).slice().reverse();
}
function Cc(e, t, n) {
	let r = xc(e, t, n);
	return r.length > 0 ? r[r.length - 1] : null;
}
var wc = new Set([
	"无变化",
	"不变",
	"同前",
	"同上",
	"与之前相同",
	"没有变化",
	"无更新"
]);
function Tc(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) return {};
	let n = e, r = {};
	for (let e of $s) {
		let i = n[e];
		if (typeof i != "string") continue;
		let a = ac(i).trim();
		!a || wc.has(a) || a !== (t[e] ?? "").trim() && (r[e] = a);
	}
	return r;
}
function Ec(e) {
	return $s.some((t) => !!e[t]?.trim());
}
function Dc(e, t = 120) {
	let n = [];
	for (let t of $s) {
		let r = e[t]?.trim();
		if (r) {
			let e = r.replace(/\s+/g, " ");
			n.push(`${ec[t]}：${e}`);
		}
	}
	if (n.length === 0) return "（未填写变化）";
	let r = n.join("；");
	return r.length > t ? `${r.slice(0, t)}…` : r;
}
function Oc(e, t) {
	let n = Q(e, t);
	if (n < 0) return "未知章节";
	let r = e.chapters[n];
	return `第 ${n + 1} 章《${r.title}》`;
}
function kc(e) {
	let t = [e.name, ...e.aliases].map((e) => e.trim().toLocaleLowerCase()).filter((e) => e.length >= 2);
	return [...new Set(t)];
}
function Ac(e, t) {
	let n = e.toLocaleLowerCase();
	return kc(t).some((e) => n.includes(e));
}
function jc(e, t) {
	return t.trim() ? e.filter((e) => Ac(t, e)) : [];
}
function Mc(e) {
	return {
		bookId: e,
		lastChapterId: null,
		scrollRatio: 0,
		scrollAnchor: null,
		dialog: null,
		updatedAt: Date.now()
	};
}
var Nc = /^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,79}$/;
function Pc(e) {
	let t = Math.random().toString(36).slice(2, 8);
	return `${e}-${Date.now().toString(36)}-${t}`;
}
function Fc(e) {
	return typeof e == "string" && Nc.test(e);
}
function Ic(e, t) {
	return Fc(e) ? e : Pc(t);
}
function Lc(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : Date.now();
}
function Rc(e) {
	return e.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").replace(/\u0000/g, "");
}
function zc(e, t) {
	return Math.max(0, Math.min(typeof e == "number" && Number.isFinite(e) ? Math.floor(e) : 0, Math.max(0, t)));
}
function Bc(e) {
	return e.slice().sort((e, t) => e.anchor - t.anchor || e.order - t.order || e.createdAt - t.createdAt);
}
function Vc(e) {
	let t = -1;
	for (let n of e.insertions) n.order > t && (t = n.order);
	return t + 1;
}
function Hc(e, t = {}) {
	let n = Bc(e.insertions).filter((e) => e.id !== t.excludeInsertionId), r = e.text, i = "", a = 0;
	for (let e of n) {
		let n = zc(e.anchor, r.length);
		n < a || (i += r.slice(a, n), i += t.markInsertions ? `\n【加料开始】\n${e.content}\n【加料结束】\n` : e.content, a = n);
	}
	return i += r.slice(a), i;
}
function Uc(e, t = 300) {
	let n = e.summary?.trim() ?? "";
	if (n) return n;
	let r = e.content.trim();
	return r.length <= t ? r : `${r.slice(0, Math.max(0, t - 1))}…`;
}
function Wc(e, t, n) {
	let r = e.text, i = zc(t, r.length), a = Math.max(0, Math.floor(n.beforeChars)), o = Math.max(0, Math.floor(n.afterChars)), s = Math.max(0, i - a), c = Math.min(r.length, i + o), l = r.slice(s, i), u = r.slice(i, c), d = r.slice(0, i).split("\n").length, f = r.split("\n").length, p = [];
	for (let t of Bc(e.insertions)) {
		if (t.id === n.excludeInsertionId) continue;
		let e = zc(t.anchor, r.length);
		if (e < s || e > c) continue;
		let a = e < i ? "before" : e > i ? "after" : "anchor";
		p.push({
			insertion: t,
			relation: a,
			distance: Math.abs(e - i)
		});
	}
	return {
		before: l,
		after: u,
		anchorOffset: i,
		percent: r.length > 0 ? Math.round(i / r.length * 100) : 0,
		paragraphIndex: d,
		paragraphCount: f,
		nearbyInsertions: p
	};
}
function Gc(e) {
	let t = Bc(e.insertions), n = /* @__PURE__ */ new Map();
	for (let r of t) {
		let t = zc(r.anchor, e.text.length), i = n.get(t);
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
function Kc(e) {
	let t = 0;
	for (let n of e) /\s/.test(n) || (t += 1);
	return t;
}
function qc(e) {
	let t = 0;
	for (let n of e.chapters) t += Kc(Hc(n));
	return t;
}
function Jc(e) {
	let t = 0;
	for (let n of e.chapters) t += n.insertions.length;
	return {
		id: e.id,
		title: e.title,
		chapterCount: e.chapters.length,
		wordCount: qc(e),
		enrichmentCount: t,
		createdAt: e.createdAt,
		updatedAt: e.updatedAt
	};
}
function Yc(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = Array.isArray(t.chapters) ? t.chapters : [], r = [];
	for (let e of n) {
		if (!e || typeof e != "object") continue;
		let t = e, n = typeof t.text == "string" ? Rc(t.text) : "", i = typeof t.title == "string" && t.title.trim() ? t.title.trim().slice(0, 160) : `第 ${r.length + 1} 章`, a = [], o = Array.isArray(t.insertions) ? t.insertions : [];
		for (let e of o) {
			if (!e || typeof e != "object") continue;
			let t = e, r = typeof t.content == "string" ? Rc(t.content) : "";
			if (!r.trim()) continue;
			let i = Lc(t.createdAt), o = typeof t.summary == "string" ? Rc(t.summary).trim() : "";
			a.push({
				id: Ic(t.id, "ins"),
				anchor: zc(t.anchor, n.length),
				order: typeof t.order == "number" && Number.isFinite(t.order) ? Math.floor(t.order) : a.length,
				content: r,
				summary: o,
				createdAt: i,
				updatedAt: typeof t.updatedAt == "number" ? Lc(t.updatedAt) : i
			});
		}
		!n.trim() && a.length === 0 || r.push({
			id: Ic(t.id, "ch"),
			title: i,
			text: n,
			insertions: a
		});
	}
	if (r.length === 0) return null;
	let i = Lc(t.createdAt), a = typeof t.title == "string" && t.title.trim() ? t.title.trim().slice(0, 160) : "未命名小说", o = new Set(r.map((e) => e.id)), s = Array.isArray(t.characters) ? t.characters : [], c = [], l = /* @__PURE__ */ new Set();
	for (let e of s) {
		let t = hc(e);
		t && (l.has(t.id) && (t.id = Pc("char")), l.add(t.id), t.states = t.states.filter((e) => o.has(e.chapterId)), c.push(t));
	}
	return {
		id: Ic(t.id, "novel"),
		title: a,
		createdAt: i,
		updatedAt: typeof t.updatedAt == "number" ? Lc(t.updatedAt) : i,
		chapters: r,
		characters: c,
		sourceFileName: typeof t.sourceFileName == "string" ? t.sourceFileName : void 0
	};
}
function Xc(e) {
	return typeof e == "string" ? Rc(e) : "";
}
function Zc(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let n = e, r = typeof t == "string" && t.trim() ? t.trim() : typeof n.bookId == "string" ? n.bookId.trim() : "";
	if (!r) return null;
	let i = n.scrollRatio, a = typeof i == "number" && Number.isFinite(i) ? Math.max(0, Math.min(1, i)) : 0, o = n.scrollAnchor, s = typeof o == "number" && Number.isFinite(o) && o >= 0 ? Math.floor(o) : null, c = typeof n.lastChapterId == "string" && n.lastChapterId.trim() ? n.lastChapterId : null, l = null, u = n.dialog;
	if (u && typeof u == "object" && !Array.isArray(u)) {
		let e = u;
		if (typeof e.chapterId == "string" && e.chapterId.trim()) {
			let t = e.anchor, n = typeof t == "number" && Number.isFinite(t) ? Math.max(0, Math.floor(t)) : 0, r = (Array.isArray(e.draftHistory) ? e.draftHistory : []).filter((e) => typeof e == "string").map((e) => Rc(e)).filter((e) => e.trim().length > 0).slice(-30), i = (Array.isArray(e.draftSummaryHistory) ? e.draftSummaryHistory : []).filter((e) => typeof e == "string").map((e) => Rc(e)).slice(-30), a = e.rounds, o = typeof a == "number" && Number.isFinite(a) ? Math.max(0, Math.floor(a)) : 0;
			l = {
				chapterId: e.chapterId,
				anchor: n,
				insertionId: typeof e.insertionId == "string" && e.insertionId ? e.insertionId : null,
				selectedText: Xc(e.selectedText),
				instruction: Xc(e.instruction),
				feedback: Xc(e.feedback),
				draft: Xc(e.draft),
				draftSummary: Xc(e.draftSummary),
				draftHistory: r,
				draftSummaryHistory: i,
				rounds: o,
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
var Qc = [
	/^第\s*[0-9０-９零〇一二三四五六七八九十百千万两]+\s*[章节回卷篇集部幕话].{0,60}$/,
	/^(?:chapter|chap\.?|ch\.?)\s*[0-9ivxlcdm]+(?:\s*[:：.\-—]?\s*.{0,60})?$/i,
	/^(?:序章|序言|楔子|引子|前言|尾声|终章|后记|番外[0-9一二三四五六七八九十]*|外传)(?:\s.*|[:：、.．\-—].*)?$/
], $c = 80, el = 200, tl = 6e3, nl = 3e4;
function rl(e) {
	return e.trim().replace(/^#{1,6}\s+/, "").replace(/^\*\*(.+)\*\*$/, "$1").trim();
}
function il(e) {
	let t = rl(e);
	return !t || t.length > $c || /[。！？，；]/.test(t) ? !1 : Qc.some((e) => e.test(t));
}
function al(e) {
	return e.replace(/\.[^.\\/]+$/, "").trim();
}
function ol(e, t) {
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
function sl(e, t) {
	let n = Rc(e), r = n.split("\n"), i = [];
	for (let e = 0; e < r.length; e += 1) il(r[e]) && i.push(e);
	let a = al(t) || "未命名小说", o = [];
	if (i.length === 0) o = ol(n, tl).map((e, t) => ({
		title: `第 ${t + 1} 部分`,
		text: e
	}));
	else {
		let e = r.slice(0, i[0]).join("\n").trim(), t = e.split("\n").map((e) => rl(e)).filter(Boolean);
		t.length > 0 && t[0].length <= 40 && (a = t[0].replace(/^《|》$/g, "")), e.length >= el && o.push({
			title: "简介 / 序",
			text: e
		});
		for (let e = 0; e < i.length; e += 1) {
			let t = i[e], n = e + 1 < i.length ? i[e + 1] : r.length, a = rl(r[t]), s = r.slice(t + 1, n).join("\n").trim();
			s && o.push({
				title: a,
				text: s
			});
		}
	}
	let s = [];
	for (let e of o) {
		if (e.text.length <= nl) {
			s.push(e);
			continue;
		}
		let t = ol(e.text, nl);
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
function cl(e, t) {
	let n = sl(e, t), r = Date.now();
	return {
		id: Pc("novel"),
		title: n.title,
		createdAt: r,
		updatedAt: r,
		chapters: n.chapters.map((e) => ({
			id: Pc("ch"),
			title: e.title,
			text: e.text,
			insertions: []
		})),
		characters: [],
		sourceFileName: t || void 0
	};
}
function ll(e, t = {}) {
	let n = [];
	t.includeTitle !== !1 && n.push(`《${e.title}》`);
	for (let r of e.chapters) {
		let e = Hc(r, { markInsertions: t.markInsertions });
		n.push(`${r.title}\n\n${e.trim()}`);
	}
	return `${n.join("\n\n\n").trim()}\n`;
}
//#endregion
//#region src/features/novel-spice/characterAi.ts
var ul = "你是小说角色状态整理助手。请根据角色基础档案、上一状态（含所在章节）以及从上一状态到当前加料位置之间的原文，判断截至当前加料位置，该角色是否需要新增一条状态记录。\n\n只输出一个 JSON 对象，格式二选一：\n无需新建：{\"needNewState\": false, \"reason\": \"简短原因\"}\n需要新建：{\"needNewState\": true, \"reason\": \"简短原因\", \"state\": {\"status\": \"…\", \"...\": \"…\"}}\n\n规则：\n1. 只记录有原文依据的变化，不要续写、不要补设定、不要猜测原文没有写明的内容。\n2. 只返回相对上一状态发生变化的字段；没有变化的字段不要返回。每个字段填写变化后的完整描述，要能脱离上下文直接读懂。\n3. state 只能使用这些字段：status（处境/健康）、location（位置）、identity（身份）、appearance（外貌/体征）、outfit（衣着）、personality（性格）、abilities（能力）、knowledge（已知信息）、goal（当前目标）、relations（与重要人物的关系）、notes（其他重要事项）。\n4. 外貌、衣着、身份、性格、能力等都可能变化（受伤、换装、伪装、变身、成长等）；有变化就记录。\n5. 只参考当前加料位置之前的原文，不要利用之后的情节，也不要在状态中提前写后续发展。\n6. 没有上一状态时，根据已有的原文建立初始状态；若原文确实没有任何可用信息，返回 {\"needNewState\": false, \"reason\": \"原文不足\"}。\n7. 不要输出 Markdown 代码块、解释、思考过程或任何 JSON 以外的文字。";
function dl(e, t) {
	if (t <= 0) return "";
	if (e.length <= t) return e;
	let n = Math.max(0, e.length - t), r = e.indexOf("\n", n);
	return r >= 0 && r < e.length - 20 && (n = r + 1), `……${e.slice(n).trimStart()}`;
}
function fl(e, t, n) {
	if (n <= 80) return "";
	let r = e.split("\n").map((e) => e.trimEnd()).filter((e) => e.trim().length > 0);
	if (r.length === 0) return "";
	let i = r.join("\n");
	if (i.length <= n) return i;
	if (t.length === 0) return dl(i, n);
	let a = t.map((e) => e.toLocaleLowerCase()), o = Array(r.length).fill(!1), s = !1;
	for (let e = 0; e < r.length; e += 1) {
		let t = r[e].toLocaleLowerCase();
		if (a.some((e) => t.includes(e))) {
			s = !0;
			for (let t = Math.max(0, e - 1); t <= Math.min(r.length - 1, e + 1); t += 1) o[t] = !0;
		}
	}
	if (!s) return "";
	let c = r.map((e, t) => ({
		line: e,
		index: t
	})).filter((e) => o[e.index]), l = c.reduce((e, t) => e + t.line.length + 1, 0), u = 0;
	for (; l > n && u < c.length - 1;) l -= c[u].line.length + 1, u += 1;
	let d = c.slice(u), f = "", p = -1;
	for (let e of d) p >= 0 && e.index > p + 1 && (f += "\n……\n"), f += `${e.line}\n`, p = e.index;
	return f = f.trim(), u > 0 && (f = `……${f}`), f;
}
function pl(e) {
	let { book: t, character: n, previousState: r, currentChapterId: i } = e, a = Q(t, i);
	if (a < 0) return "";
	let o = r ? Q(t, r.chapterId) : -1, s = o >= 0 && o <= a ? o : 0, c = zc(e.currentAnchor, t.chapters[a].text.length), l = [];
	for (let e = s; e <= a; e += 1) {
		let n = t.chapters[e], i = n.text, s = e === a ? c : i.length, u = 0;
		if (r && o === e && (r.anchor === null ? o < a && (u = i.length) : u = zc(r.anchor, i.length)), s <= u) continue;
		let d = i.slice(u, s);
		d.trim() && l.push({
			chapterIndex: e,
			chapterId: n.id,
			chapterTitle: n.title,
			text: d
		});
	}
	if (l.length === 0) return "";
	let u = Math.max(500, Math.floor(e.maxContextChars)), d = (e, t, n) => `【第 ${e.chapterIndex + 1} 章《${e.chapterTitle}》${n ? "（节选）" : ""}】\n${t}`, f = l.map((e) => d(e, e.text, !1)).join("\n\n");
	if (f.length <= u) return f;
	let p = kc(n), m = u, h = /* @__PURE__ */ new Map(), g = (e, t) => {
		let n = d(e, "", !0).length, r = t.length + n + 4;
		return r > m + 20 ? !1 : (h.set(e.chapterIndex, {
			slice: e,
			text: t,
			excerpt: t.trim() !== e.text.trim()
		}), m -= r, !0);
	}, _ = l.find((e) => e.chapterIndex === a);
	if (_) {
		let e = Math.min(6e3, Math.max(500, Math.floor(u * .45)));
		g(_, dl(_.text, e));
	}
	for (let e = l.length - 1; e >= 0 && !(m < 200); --e) {
		let t = l[e];
		if (t.chapterIndex === a) continue;
		let n = fl(t.text, p, Math.max(80, m - 80));
		n && g(t, n);
	}
	if (![...h.values()].some((e) => e.slice.chapterIndex !== a) && m > 300) {
		let e = l.slice().reverse().find((e) => e.chapterIndex !== a);
		e && g(e, dl(e.text, Math.min(1e3, m - 80)));
	}
	return l.filter((e) => h.has(e.chapterIndex)).map((e) => {
		let t = h.get(e.chapterIndex);
		return d(e, t.text, t.excerpt);
	}).join("\n\n");
}
function ml(e) {
	let t = [];
	for (let n of $s) {
		let r = e[n];
		r?.trim() && t.push(`${ec[n]}：${r.trim()}`);
	}
	return t.length > 0 ? t.join("\n") : "（无）";
}
function hl(e) {
	let t = [], n = (e, n) => {
		n.trim() && t.push(`${e}：${n.trim()}`);
	};
	return n("定位", e.role), n("摘要", e.summary), n("身份", e.identity), n("默认外貌", e.appearance), n("默认衣着", e.outfit), n("性格", e.personality), n("说话方式", e.speechStyle), n("能力", e.abilities), n("动机", e.motivation), n("关系", e.relations), n("备注", e.notes), n("标签", e.tags.join("、")), t.length > 0 ? t.join("\n") : "（未填写基础档案）";
}
function gl(e) {
	let { book: t, character: n, previousState: r } = e, i = r ? bc(n, t, { stateId: r.id }) : vc(n), a = pl(e), o = Q(t, e.currentChapterId), s = o >= 0 ? t.chapters[o] : null, c = s && o >= 0 ? `第 ${o + 1} 章《${s.title}》` : "未知章节", l = s ? Math.round(zc(e.currentAnchor, s.text.length) / Math.max(1, s.text.length) * 100) : 0, u = n.aliases.length > 0 ? `（别名：${n.aliases.join("、")}）` : "", d = [`【角色】${n.name}${u}`, `【角色基础档案】\n${hl(n)}`];
	if (r) {
		let e = Oc(t, r.chapterId), n = r.note.trim() ? `\n建立说明：${r.note.trim()}` : "";
		d.push(`【上一状态（${e}）】\n${ml(i)}${n}`);
	} else d.push("【上一状态】\n无历史状态。请根据角色基础档案和下方原文，建立当前章节的初始状态。");
	return d.push(`【当前章节与位置】\n${c}，加料位置约在章节原文的 ${l}% 处（只可参考该位置之前的原文）。`), d.push(`【从上一状态到当前加料位置之间的相关原文】\n${a || "（没有可参考的区间原文）"}`), d.push("请判断截至当前加料位置，该角色是否需要建立新状态；只返回 JSON。"), {
		systemPrompt: e.systemPrompt?.trim() || ul,
		prompt: d.join("\n\n"),
		previousStateData: i,
		materialChars: a.length
	};
}
function _l(e) {
	let t = e.trim();
	t = t.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim();
	let n = t.match(/^```(?:json)?\s*\n?([\s\S]*?)\n?```$/i);
	n && (t = n[1].trim());
	let r = t.indexOf("{"), i = t.lastIndexOf("}");
	if (r < 0 || i <= r) throw Error(`AI 返回的角色状态不是有效 JSON：${t.slice(0, 180)}`);
	let a = t.slice(r, i + 1);
	try {
		return JSON.parse(a);
	} catch {
		throw Error(`AI 返回的角色状态不是有效 JSON：${a.slice(0, 180)}`);
	}
}
function vl(e, t) {
	let n = _l(e);
	if (!n || typeof n != "object" || Array.isArray(n)) throw Error("AI 返回的角色状态不是 JSON 对象。");
	let r = n, i = r.needNewState, a;
	if (typeof i == "boolean") a = i;
	else if (i === "true" || i === "false") a = i === "true";
	else if (i === void 0 && r.state && typeof r.state == "object") a = !0;
	else throw Error("AI 返回的角色状态缺少布尔字段 needNewState。");
	let o = typeof r.reason == "string" ? r.reason.trim() : "";
	if (!a) return {
		needNewState: !1,
		reason: o,
		overrides: {}
	};
	if (!r.state || typeof r.state != "object" || Array.isArray(r.state)) throw Error("AI 返回了 needNewState=true，但缺少 state 对象。");
	let s = Tc(r.state, t);
	return Ec(s) ? {
		needNewState: !0,
		reason: o,
		overrides: s
	} : {
		needNewState: !1,
		reason: o || "与上一状态相比没有字段变化",
		overrides: {}
	};
}
function $(e, t, n) {
	let r = n.trim();
	r && e.push(`${t}：${r}`);
}
function yl(e, t, n) {
	let r = n ? bc(t, e, { stateId: n.id }) : vc(t), i = t.aliases.length > 0 ? `（别名：${t.aliases.join("、")}）` : "", a = t.role.trim() ? `｜定位：${t.role.trim()}` : "", o = [`● ${t.name}${i}${a}`];
	if ($(o, "摘要", t.summary), $(o, "身份", r.identity), $(o, "外貌", r.appearance), $(o, "衣着", r.outfit), $(o, "性格", r.personality), $(o, "说话方式", t.speechStyle), $(o, "能力", r.abilities), $(o, "动机", t.motivation), $(o, "关系", r.relations), n) {
		let t = Q(e, n.chapterId), i = t >= 0 ? e.chapters[t] : null;
		$(o, "状态章节", i ? `第 ${t + 1} 章《${i.title}》` : "未知章节"), $(o, "当前处境", r.status), $(o, "当前位置", r.location), $(o, "已知信息", r.knowledge), $(o, "当前目标", r.goal), $(o, "其他", r.notes);
	} else $(o, "状态章节", "未引用角色状态，仅使用基础档案");
	return o.join("\n");
}
function bl(e, t, n) {
	let r = Cc(e, t, n);
	if (!r) return {
		latest: null,
		gap: null,
		chapterIndex: null
	};
	let i = Q(t, n), a = gc(t, r);
	return {
		latest: r,
		gap: i >= 0 && a >= 0 ? i - a : null,
		chapterIndex: a >= 0 ? a : null
	};
}
var xl = "你是小说角色识别助手。请从给出的章节原文节选中找出有名字或称呼的人物，输出可供用户创建新角色条目的候选列表。\n\n只输出一个 JSON 数组（不要 Markdown 代码块、不要解释、不要思考过程），最多 8 项，按在本段原文中的重要程度排序：\n[{\"name\": \"最常用的名字\", \"aliases\": [\"别名\", \"称呼\"], \"reason\": \"一句话依据（30 字以内）\"}]\n\n规则：\n1. 只列出原文中明确出现、可以指认的人物；不要把地名、组织名、物品名当作人物。\n2. 排除“已有角色”名单里的人物（包括其别名）；如果没有可列出的新人物，输出 []。\n3. 只根据原文，不要猜测没有出现的设定。\n4. name 优先使用全名；没有全名时使用原文中最稳定的称呼。", Sl = "你是小说角色档案整理助手。请根据“目标角色”和下方提供的章节原文节选，为该角色生成角色档案，并给出截至目标章节末尾的初始状态。只能使用原文中有依据的信息；没有依据的字段留空字符串，不要编造。\n\n只输出一个 JSON 对象（不要 Markdown 代码块、不要解释或思考过程）：\n{\n  \"found\": true,\n  \"name\": \"角色名\",\n  \"aliases\": [\"别名\"],\n  \"role\": \"定位（主角/配角/反派等）\",\n  \"summary\": \"1-2 句概括\",\n  \"identity\": \"身份/出身/所属\",\n  \"appearance\": \"基础外貌/体征\",\n  \"outfit\": \"常见衣着\",\n  \"personality\": \"性格/行为准则\",\n  \"speechStyle\": \"说话方式/口头禅\",\n  \"abilities\": \"能力/技能/弱点\",\n  \"motivation\": \"目标/动机/恐惧\",\n  \"relations\": \"与重要人物的关系\",\n  \"notes\": \"其他补充\",\n  \"tags\": [\"标签\"],\n  \"state\": {\n    \"status\": \"处境/健康\",\n    \"location\": \"位置\",\n    \"identity\": \"身份\",\n    \"appearance\": \"外貌\",\n    \"outfit\": \"衣着\",\n    \"personality\": \"性格\",\n    \"abilities\": \"能力\",\n    \"knowledge\": \"已知信息\",\n    \"goal\": \"当前目标\",\n    \"relations\": \"关系\",\n    \"notes\": \"其他重要事项\"\n  },\n  \"reason\": \"简短依据\"\n}\n如果提供的原文中没有该角色，返回 {\"found\": false, \"reason\": \"原文中没有找到该角色\"}。\n\n规则：\n1. 档案描述要归纳原文，不要大段照抄；无法确定的字段留空，不要补写臆测设定。\n2. state 表示截至目标章节末尾（以提供的原文为准）的当前状态。同名状态字段如与档案不同，填写当前值；与档案相同或没有信息时可以留空。\n3. 参考“章节标题线索”和原文节选；原文被省略的部分不要凭空补完。\n4. 只使用目标章节及之前的内容，不要提前写之后的发展。";
function Cl(e) {
	return [...new Set(e.map((e) => e.trim().toLocaleLowerCase()).filter(Boolean))];
}
function wl(e, t) {
	let n = e.toLocaleLowerCase();
	return t.some((e) => n.includes(e));
}
function Tl(e, t, n, r = null) {
	let i = Q(e, t);
	if (i < 0) return "";
	let a = e.chapters[i], o = (e) => `【第 ${i + 1} 章《${a.title}》${e ? "（节选）" : ""}】`, s = Math.max(600, Math.floor(n)), c = a.text;
	if (c.length + o(!1).length + 2 <= s) return `${o(!1)}\n${c}`;
	let l = Math.max(300, s - o(!0).length - 4), u = 0, d = c.length;
	if (r !== null && r > 0) {
		let e = zc(r, c.length);
		u = Math.max(0, e - Math.floor(l * .35));
		let t = c.lastIndexOf("\n", u);
		t >= 0 && (u = t + 1), d = Math.min(c.length, u + l), d >= c.length - 20 && (d = c.length, d - u > l && (u = Math.max(0, d - l)));
	} else d = Math.min(c.length, l);
	let f = c.slice(u, d);
	return u > 0 && (f = `……${f}`), d < c.length && (f = `${f}……`), `${o(!0)}\n${f}`;
}
function El(e, t, n, r) {
	let i = e.chapters[t];
	return `【第 ${t + 1} 章《${i.title}》${r ? "（节选）" : ""}】\n${n}`;
}
function Dl(e, t, n) {
	if (e.length <= n) return e;
	let r = Math.max(200, Math.floor(n * .7)), i = t.length > 0 ? fl(e, t, r) : "";
	if (!i) return dl(e, n);
	let a = n - i.length - 10;
	if (a > 300) {
		let t = dl(e, a), r = t.replace(/^……/, "").trimEnd().slice(-120);
		if (r && !i.includes(r)) {
			let e = `${i}\n……\n${t}`;
			e.length <= n + 40 && (i = e);
		}
	}
	return i.length > n + 60 ? `……${i.slice(-n)}` : i;
}
function Ol(e) {
	let { book: t } = e, n = Q(t, e.targetChapterId);
	if (n < 0) return "";
	let r = Cl(e.tokens), i = Math.max(800, Math.floor(e.maxChars)), a = t.chapters.slice(0, n + 1).map((e, n) => El(t, n, e.text, !1)).join("\n\n");
	if (a.length <= i) return a;
	let o = /* @__PURE__ */ new Map(), s = i, c = (e, n, r) => {
		if (!n.trim()) return !1;
		let i = El(t, e, n, r).length + 4;
		return i > s ? !1 : (o.set(e, {
			text: n,
			excerpt: r
		}), s -= i, !0);
	}, l = t.chapters[n], u = El(t, n, "", !0).length + 4, d = Math.max(300, Math.min(i - u, Math.floor(i * .6))), f = l.text.length <= d ? l.text : Dl(l.text, r, d);
	if (c(n, f, f.trim() !== l.text.trim()), r.length > 0) {
		let e = [];
		for (let i = 0; i < n; i += 1) wl(t.chapters[i].text, r) && e.push(i);
		let i = (e, n) => {
			if (o.has(e) || s < 400) return;
			let i = El(t, e, "", !0).length + 4, a = Math.min(n, s - i);
			if (a < 200) return;
			let l = fl(t.chapters[e].text, r, a);
			l && c(e, l, !0);
		};
		if (e.length > 0) {
			i(e[0], 3e3);
			for (let t = e.length - 1; t >= 1 && !(s < 400); --t) i(e[t], 2500);
		}
		if (![...o.keys()].some((e) => e !== n) && n > 0 && s > 500) {
			let e = n - 1, r = El(t, e, "", !0).length + 4, i = Math.min(1e3, s - r);
			i > 0 && c(e, dl(t.chapters[e].text, i), !0);
		}
	} else if (n > 0) {
		let e = n - 1, r = El(t, e, "", !0).length + 4, i = Math.min(2e3, s - r);
		i > 0 && c(e, dl(t.chapters[e].text, i), !0);
	}
	return [...o.entries()].sort((e, t) => e[0] - t[0]).map(([e, n]) => El(t, e, n.text, n.excerpt)).join("\n\n");
}
function kl(e, t) {
	let n = e.chapters.slice(0, t + 1).map((e, t) => `第 ${t + 1} 章《${e.title}》`).join("；");
	return n.length > 1500 ? `${n.slice(0, 1500)}……` : n;
}
function Al(e) {
	let t = Q(e.book, e.chapterId), n = Tl(e.book, e.chapterId, e.maxContextChars, e.focusAnchor ?? null), r = t >= 0 ? e.book.chapters[t] : null, i = r && t >= 0 ? `第 ${t + 1} 章《${r.title}》` : "未知章节", a = e.existingNames.map((e) => e.trim()).filter(Boolean), o = a.length > 0 ? a.slice(0, 100).join("、") + (a.length > 100 ? " 等" : "") : "（无）";
	return {
		systemPrompt: xl,
		prompt: [
			`【书名】《${e.book.title}》`,
			`【章节】${i}`,
			`【已有角色（不要重复列出）】\n${o}`,
			`【本章原文（可能是节选；……表示省略）】\n${n || "（无）"}`,
			"请列出可新建为角色条目的候选人物，只返回 JSON 数组。"
		].join("\n\n"),
		materialChars: n.length
	};
}
function jl(e) {
	let t = Q(e.book, e.targetChapterId), n = (e.aliases ?? []).map((e) => e.trim()).filter(Boolean), r = Ol({
		book: e.book,
		targetChapterId: e.targetChapterId,
		tokens: [e.name, ...n],
		maxChars: e.maxContextChars
	}), i = t >= 0 ? e.book.chapters[t] : null, a = i && t >= 0 ? `第 ${t + 1} 章《${i.title}》` : "未知章节", o = n.length > 0 ? `（别名：${n.join("、")}）` : "", s = t >= 0 ? kl(e.book, t) : "（无）";
	return {
		systemPrompt: Sl,
		prompt: [
			`【书名】《${e.book.title}》`,
			`【目标角色】${e.name}${o}`,
			`【目标章节】${a}（初始状态的时间点：该章末尾）`,
			`【章节标题线索（截至目标章节）】\n${s}`,
			`【原文材料（含目标章节；超长时为角色相关章节节选，……表示省略）】\n${r || "（没有找到该角色的相关原文）"}`,
			"请根据以上原文生成角色档案与初始状态，只返回 JSON 对象。"
		].join("\n\n"),
		materialChars: r.length
	};
}
function Ml(e) {
	let t = e.trim();
	t = t.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim();
	let n = t.match(/^```(?:json)?\s*\n?([\s\S]*?)\n?```$/i);
	return n && (t = n[1].trim()), t;
}
function Nl(e) {
	let t = Ml(e), n = t.indexOf("{"), r = t.indexOf("["), i = -1, a = "}";
	if (n >= 0 && (r < 0 || n < r) ? (i = n, a = "}") : r >= 0 && (i = r, a = "]"), i < 0) throw Error(`AI 返回的内容不是有效 JSON：${t.slice(0, 180)}`);
	let o = t.lastIndexOf(a);
	if (o <= i) throw Error(`AI 返回的内容不是有效 JSON：${t.slice(0, 180)}`);
	let s = t.slice(i, o + 1);
	try {
		return JSON.parse(s);
	} catch {
		throw Error(`AI 返回的内容不是有效 JSON：${s.slice(0, 180)}`);
	}
}
function Pl(e) {
	return typeof e == "string" ? e.trim() : "";
}
function Fl(e) {
	if (!Array.isArray(e)) return [];
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (typeof r != "string") continue;
		let e = r.trim();
		!e || n.has(e) || (n.add(e), t.push(e));
	}
	return t;
}
function Il(e) {
	let t = Nl(e), n = null;
	if (Array.isArray(t) ? n = t : t && typeof t == "object" && Array.isArray(t.characters) && (n = t.characters), !n) throw Error("AI 返回的角色候选不是 JSON 数组。");
	let r = [], i = /* @__PURE__ */ new Set();
	for (let e of n) {
		if (!e || typeof e != "object" || Array.isArray(e)) continue;
		let t = e, n = Pl(t.name).slice(0, 120);
		if (!(!n || i.has(n)) && (i.add(n), r.push({
			name: n,
			aliases: Fl(t.aliases).filter((e) => e !== n).slice(0, 20),
			reason: Pl(t.reason)
		}), r.length >= 8)) break;
	}
	return r;
}
function Ll(e, t) {
	let n = Nl(e);
	if (!n || typeof n != "object" || Array.isArray(n)) throw Error("AI 返回的角色档案不是 JSON 对象。");
	let r = n, i = r.found, a;
	if (typeof i == "boolean") a = i;
	else if (i === "true" || i === "false") a = i === "true";
	else if (i === void 0) a = [
		"name",
		"summary",
		"identity",
		"appearance",
		"personality"
	].some((e) => Pl(r[e]).length > 0) || !!r.state;
	else throw Error("AI 返回的角色档案缺少布尔字段 found。");
	let o = Pl(r.reason);
	if (!a) return {
		found: !1,
		reason: o || "原文中没有找到该角色",
		profile: null,
		stateOverrides: {}
	};
	let s = t.name.trim(), c = Pl(r.name), l = s || c;
	if (!l) return {
		found: !1,
		reason: o || "AI 没有返回可用的角色名",
		profile: null,
		stateOverrides: {}
	};
	let u = (t.aliases ?? []).map((e) => e.trim()).filter(Boolean), d = Fl(r.aliases), f = fc(), p = hc({
		...r,
		id: f.id,
		name: l,
		aliases: [...u, ...d],
		states: []
	});
	return p ? {
		found: !0,
		reason: o,
		profile: {
			name: p.name,
			aliases: p.aliases,
			role: p.role,
			summary: p.summary,
			identity: p.identity,
			appearance: p.appearance,
			outfit: p.outfit,
			personality: p.personality,
			speechStyle: p.speechStyle,
			abilities: p.abilities,
			motivation: p.motivation,
			relations: p.relations,
			notes: p.notes,
			tags: p.tags
		},
		stateOverrides: r.state && typeof r.state == "object" && !Array.isArray(r.state) ? Tc(r.state, vc(p)) : {}
	} : {
		found: !1,
		reason: o || "AI 返回的角色档案无法解析",
		profile: null,
		stateOverrides: {}
	};
}
var Rl = "你是一位资深的中文小说编辑兼创作者，擅长在不破坏原作风格和设定的前提下为小说“加料”（补写、扩写、润色）。\n\n写作要求：\n1. 严格只输出一个 JSON 对象，格式为 {\"content\":\"要插入的最终文字\",\"summary\":\"这段加料的摘要\"}。content 只放要插入的正文；summary 用 150-300 字概括这段加料的内容、作用与关键信息。不要输出解释、标题、编号、注释，不要使用 Markdown 代码块，也不要复述原文。\n2. 严格贴合小说已有的文风、人称、时态、语气、称呼和人物性格。\n3. 内容要与插入点前后的文字自然衔接，不违反既有剧情设定；除非用户要求，不要引入突兀的大转折。\n4. 若提供了“当前草稿”，请在保留其可取之处的基础上按要求继续优化，而不是另起炉灶。\n5. 若提供了“作者关注的原文片段”，要有针对性地围绕它来写。\n6. 可适当使用细节、动作、对话、心理和环境描写，但不要空泛堆砌形容词。\n7. 若提供了“角色参考”，严格保持角色的身份、性格、说话方式、能力和当前状态一致；不要让角色知道其尚未获知的信息，也不要凭空改动设定。\n8. 上下文中的已有加料会以【加料开始】/【加料结束】包裹并单独提供摘要。它们只是独立参考，不参与原文的上下文结构连贯性：不要把它们当作原文的前后句，也不要重复它们的内容。";
function zl(e) {
	return e.relation === "anchor" ? "与插入点同位置" : `位于插入点${e.relation === "before" ? "前文" : "后文"}，距插入点约 ${e.distance} 字`;
}
function Bl(e) {
	let t = Wc(e.chapter, e.anchor, {
		beforeChars: e.contextBefore,
		afterChars: e.contextAfter,
		excludeInsertionId: e.excludeInsertionId
	}), n = [
		`【书名】《${e.novel.title}》`,
		`【章节】${e.chapter.title}`,
		`【插入位置】第 ${t.paragraphIndex} 段附近，约全文 ${t.percent}% 处`,
		`【插入点前文】\n${t.before || "（无）"}`,
		`【插入点后文】\n${t.after || "（无）"}`
	];
	if (t.nearbyInsertions.length > 0) {
		let e = t.nearbyInsertions.map((e) => {
			let t = Uc(e.insertion);
			return [
				"【加料开始】",
				`位置：${zl(e)}`,
				`摘要：${t}`,
				"【加料结束】"
			].join("\n");
		});
		n.push([
			"【上下文中的已有加料摘要（独立参考，不属于原文）】",
			"以下内容由【加料开始】与【加料结束】包裹，是此前添加的加料摘要（没有摘要的旧加料会用原文节选代替），仅用于了解已有情节与设定。它们不参与原文的上下文结构连贯性：不要把它们当作原文的前后句，也不要重复它们的内容；续写时以【插入点前文】的末尾和【插入点后文】的开头自然衔接。",
			...e
		].join("\n\n"));
	}
	let r = e.selectedText?.trim();
	r && n.push(`【作者关注的原文片段】\n${r}`);
	let i = e.characterReference?.trim();
	i && n.push(`【角色参考（来自角色库，请保持设定与状态一致）】\n${i}`), n.push(`【加料要求】\n${e.instruction.trim() || "请根据上下文，在此处自然地补写一段内容。"}`);
	let a = e.draft?.trim();
	return a && (n.push(`【当前草稿（在此基础上修改）】\n${a}`), n.push(`【本轮优化方向】\n${e.feedback?.trim() || "请对当前草稿进行润色和优化，使其更贴合上下文与加料要求，并保持已经满意的部分。"}`)), n.push([
		"【输出格式（必须遵守）】",
		"请只返回一个 JSON 对象（不要使用 Markdown 代码块，也不要在 JSON 前后输出其他文字）：",
		"{\"content\":\"要插入的最终文字\",\"summary\":\"150-300字的加料内容摘要\"}",
		"content 是要插入的最终正文；summary 只概括这段加料的内容要点及其在上下文中的作用，不要复述原文，也不要包含解释。"
	].join("\n")), {
		systemPrompt: e.systemPrompt?.trim() || Rl,
		prompt: n.join("\n\n")
	};
}
function Vl(e) {
	let t = e.trim();
	t = t.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim();
	let n = t.match(/^```[^\n]*\n([\s\S]*?)\n```$/);
	return n && (t = n[1].trim()), t = t.replace(/^(?:加料内容|加料结果|最终文字|输出)\s*[:：]\s*/, "").trim(), t;
}
function Hl(e) {
	let t = e.indexOf("{");
	if (t < 0) return null;
	let n = 0, r = !1, i = !1;
	for (let a = t; a < e.length; a += 1) {
		let o = e[a];
		if (r) {
			i ? i = !1 : o === "\\" ? i = !0 : o === "\"" && (r = !1);
			continue;
		}
		if (o === "\"") r = !0;
		else if (o === "{") n += 1;
		else if (o === "}" && (--n, n === 0)) return e.slice(t, a + 1);
	}
	return null;
}
function Ul(e) {
	let t = Rc(e).replace(/\s+/g, " ").trim();
	return t.length > 300 ? `${t.slice(0, 299)}…` : t;
}
function Wl(e) {
	let t = e.trim().replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim(), n = Hl(t);
	if (n) try {
		let e = JSON.parse(n);
		if (e && typeof e == "object" && !Array.isArray(e)) {
			let t = e;
			if (typeof t.content == "string") {
				let e = Vl(t.content), n = typeof t.summary == "string" ? Ul(t.summary) : "";
				if (e.trim()) return {
					content: e,
					summary: n
				};
			}
		}
	} catch {}
	return {
		content: Vl(t),
		summary: ""
	};
}
//#endregion
//#region src/features/novel-spice/preset.ts
var Gl = "补充说明：本次调用会加载酒馆的当前预设，预设里的文风、语言习惯、写作规则和禁用事项请尽量遵守；但本次的实际任务是「为小说指定位置加料」，不是继续进行角色扮演聊天。如果预设内容要求你扮演角色、以第一人称回复、继续当前对话或只输出特定格式，请以本任务的加料要求和输出要求为准，只输出要插入的正文。";
function Kl(e, t) {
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
			content: Gl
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
		prompt: `${e.prompt}${r ? `\n\n${r}` : ""}\n\n${Gl}`
	};
}
//#endregion
//#region src/features/novel-spice/storage.ts
var ql = "novel-spice", Jl = "meta", Yl = "novels", Xl = "memory", Zl = "index", Ql = "settings", $l = "novel-spice-backup", eu = {
	contextBefore: 1200,
	contextAfter: 600,
	responseLength: 0,
	systemPrompt: Rl,
	markInsertionsOnExport: !1,
	applyCurrentPreset: !0,
	characterStateSystemPrompt: ul,
	characterStateMaxGap: 10,
	characterStateContextChars: tc
};
function tu(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function nu(e, t, n, r) {
	let i = typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" ? Number(e) : NaN;
	return Number.isFinite(i) ? Math.max(t, Math.min(n, Math.round(i))) : r;
}
function ru(e) {
	let t = tu(e) ? e : {};
	return {
		contextBefore: nu(t.contextBefore, 200, 8e3, eu.contextBefore),
		contextAfter: nu(t.contextAfter, 200, 8e3, eu.contextAfter),
		responseLength: nu(t.responseLength, 0, 32e3, eu.responseLength),
		systemPrompt: typeof t.systemPrompt == "string" && t.systemPrompt.trim() ? t.systemPrompt : eu.systemPrompt,
		markInsertionsOnExport: !!t.markInsertionsOnExport,
		applyCurrentPreset: typeof t.applyCurrentPreset == "boolean" ? t.applyCurrentPreset : eu.applyCurrentPreset,
		characterStateSystemPrompt: typeof t.characterStateSystemPrompt == "string" && t.characterStateSystemPrompt.trim() ? t.characterStateSystemPrompt : eu.characterStateSystemPrompt,
		characterStateMaxGap: nu(t.characterStateMaxGap, 0, 999, eu.characterStateMaxGap),
		characterStateContextChars: nu(t.characterStateContextChars, nc, rc, eu.characterStateContextChars)
	};
}
function iu(e) {
	if (!tu(e) || typeof e.id != "string" || typeof e.title != "string") return null;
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
function au(e) {
	return !tu(e) || !Array.isArray(e.novels) ? [] : e.novels.map((e) => iu(e)).filter((e) => e !== null);
}
function ou(e) {
	let t = e.getExtensionStore(), n = ql, r = Promise.resolve(), i = (e) => {
		let t = r.then(e, e);
		return r = t.then(() => void 0, () => void 0), t;
	}, a = async () => {
		let e = await t.tryGetJson({
			namespace: n,
			table: Jl,
			key: Zl
		});
		if (e.found) return au(e.value);
		let r = await t.listKeys({
			namespace: n,
			table: Yl
		}), i = [];
		for (let e of r) {
			let t = await s(e);
			t && i.push(Jc(t));
		}
		return await o(i), i;
	}, o = async (e) => {
		let r = e.slice().sort((e, t) => t.updatedAt - e.updatedAt);
		await t.setJson({
			namespace: n,
			table: Jl,
			key: Zl,
			value: { novels: r }
		});
	}, s = async (e) => {
		let r = await t.tryGetJson({
			namespace: n,
			table: Yl,
			key: e
		});
		return r.found ? Yc(r.value) : null;
	}, c = async (e) => {
		let r = await t.tryGetJson({
			namespace: n,
			table: Xl,
			key: e
		});
		return r.found ? Zc(r.value, e) : null;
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
				table: Yl,
				key: e.id,
				value: e
			});
			let r = Jc(e);
			return await l(r), r;
		}),
		deleteNovel: (e) => i(async () => {
			await t.deleteJson({
				namespace: n,
				table: Yl,
				key: e
			}), await t.deleteJson({
				namespace: n,
				table: Xl,
				key: e
			}), await o((await a()).filter((t) => t.id !== e));
		}),
		loadMemory: (e) => i(() => c(e)),
		saveMemory: (e) => i(async () => {
			let r = Zc(e, e.bookId);
			if (!r) throw Error("阅读记忆数据无效，无法保存。");
			await t.setJson({
				namespace: n,
				table: Xl,
				key: r.bookId,
				value: r
			});
		}),
		deleteMemory: (e) => i(async () => {
			await t.deleteJson({
				namespace: n,
				table: Xl,
				key: e
			});
		}),
		loadSettings: () => i(async () => {
			let e = await t.tryGetJson({
				namespace: n,
				table: Jl,
				key: Ql
			});
			return ru(e.found ? e.value : null);
		}),
		saveSettings: (e) => i(async () => {
			await t.setJson({
				namespace: n,
				table: Jl,
				key: Ql,
				value: ru(e)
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
				table: Jl,
				key: Ql
			});
			return {
				format: $l,
				version: 3,
				exportedAt: Date.now(),
				settings: ru(o.found ? o.value : null),
				novels: r,
				memories: i
			};
		}),
		importBackup: (e) => i(async () => {
			if (!tu(e) || !Array.isArray(e.novels)) throw Error("不是小说加料器的备份文件（缺少 novels 列表）。");
			if (e.format !== void 0 && e.format !== "novel-spice-backup") throw Error("不是小说加料器的备份文件（format 不匹配）。");
			let r = [];
			for (let t of e.novels) {
				let e = Yc(t);
				e && r.push(e);
			}
			if (r.length === 0) throw Error("备份中没有可用的小说数据。");
			let i = await a();
			for (let e of r) await t.setJson({
				namespace: n,
				table: Yl,
				key: e.id,
				value: e
			});
			let s = new Set(r.map((e) => e.id)), c = i.filter((e) => !s.has(e.id));
			for (let e of r) c.push(Jc(e));
			await o(c);
			let l = Array.isArray(e.memories) ? e.memories : [], u = /* @__PURE__ */ new Map();
			for (let e of l) {
				let t = Zc(e);
				t && s.has(t.bookId) && u.set(t.bookId, t);
			}
			for (let e of r) {
				let r = u.get(e.id);
				r ? await t.setJson({
					namespace: n,
					table: Xl,
					key: e.id,
					value: r
				}) : await t.deleteJson({
					namespace: n,
					table: Xl,
					key: e.id
				});
			}
			let d = null;
			return e.settings !== void 0 && (d = ru(e.settings), await t.setJson({
				namespace: n,
				table: Jl,
				key: Ql,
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
function su(e = /* @__PURE__ */ new Date()) {
	let t = (e) => String(e).padStart(2, "0");
	return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`;
}
function cu(e, t = "novel") {
	return e.replace(/[\\/:*?"<>|]/g, "_").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || t;
}
function lu(e, t, n = "text/plain;charset=utf-8") {
	let r = new Blob([t], { type: n }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = e, a.rel = "noopener", a.style.display = "none", document.body.appendChild(a), a.click(), a.remove(), window.setTimeout(() => URL.revokeObjectURL(i), 6e4);
}
function uu(e, t) {
	try {
		return new TextDecoder(t, { fatal: !0 }).decode(e);
	} catch {
		return null;
	}
}
async function du(e) {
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
	let r = uu(t, "utf-8");
	if (r !== null) return {
		text: r,
		encoding: "utf-8"
	};
	for (let e of ["gb18030", "big5"]) {
		let n = uu(t, e);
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
function fu(e) {
	return e instanceof Error && e.message ? e.message : typeof e == "string" && e ? e : "发生了未知错误。";
}
function pu(e) {
	let t = /* @__PURE__ */ Pt({
		ready: !1,
		initError: null,
		busyLabel: null,
		novels: [],
		activeNovel: null,
		activeChapterId: null,
		view: "shelf",
		characterManagerOpen: !1,
		memory: null,
		pendingScrollRatio: 0,
		pendingScrollAnchor: null,
		scrollRestoreToken: 0,
		settings: { ...eu },
		settingsDraft: null,
		dialog: null,
		pendingDeleteNovel: null,
		pendingDataImport: null,
		toast: null
	}), n = null, r = null, i = 0, a = () => (n ||= ou(e.host), n), o = () => {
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
				s(fu(e), "error");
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
	}, f = null, p = (e) => (t.memory && t.memory.bookId === e || (t.memory = Mc(e)), t.memory), m = async () => {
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
			draftSummary: e.draftSummary,
			draftHistory: e.draftHistory.slice(-30),
			draftSummaryHistory: e.draftSummaryHistory.slice(-30),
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
	}, x = (e, n, r) => {
		let i = Wc(e, n, {
			beforeChars: t.settings.contextBefore,
			afterChars: t.settings.contextAfter,
			excludeInsertionId: r
		});
		return {
			before: i.before,
			after: i.after,
			percent: i.percent,
			paragraphIndex: i.paragraphIndex,
			paragraphCount: i.paragraphCount
		};
	}, S = () => {
		let e = t.dialog, n = u();
		if (!e || !n) return;
		let r = d();
		e.context = x(n, e.target.anchor, r ? e.target.insertionId : void 0);
	}, C = async () => {
		let e = t.activeNovel;
		if (!e) throw Error("当前没有打开的小说。");
		e.updatedAt = Date.now();
		let n = JSON.parse(JSON.stringify(e)), r = await a().saveNovel(n), i = t.novels.filter((e) => e.id !== r.id);
		return i.push(r), t.novels = i.sort((e, t) => t.updatedAt - e.updatedAt), r;
	}, w = (e, n, r) => {
		t.dialog = null, t.characterManagerOpen = !1;
		let i = n ?? Mc(e.id);
		i.bookId = e.id;
		let a = (t) => typeof t == "string" && e.chapters.some((e) => e.id === t), o = a(r) ? r : null, s = a(i.lastChapterId) ? i.lastChapterId : null, c = o ?? s ?? e.chapters[0]?.id ?? null, l = c !== null && c === s;
		t.activeNovel = e, t.view = "reader", t.activeChapterId = c, t.memory = i, t.pendingScrollRatio = l ? i.scrollRatio : 0, t.pendingScrollAnchor = l ? i.scrollAnchor : null, t.scrollRestoreToken += 1, l || (i.lastChapterId = c, i.scrollRatio = 0, i.scrollAnchor = null, i.updatedAt = Date.now()), h(200);
	};
	Mn(() => t.dialog, (e) => {
		e && (v(e), h(350));
	}, { deep: !0 });
	let T = async (e) => t.activeNovel?.id === e ? t.activeNovel : a().loadNovel(e), E = (e, n) => {
		let r = t.activeNovel;
		if (!r) return {
			characterId: e.id,
			characterName: e.name,
			use: "skip",
			stateId: null,
			stateChapterId: null,
			stateChapterIndex: null,
			gap: null,
			needsDecision: !0,
			autoSelected: !1
		};
		let i = bl(e, r, n);
		if (!i.latest || i.gap === null) return {
			characterId: e.id,
			characterName: e.name,
			use: "profile",
			stateId: null,
			stateChapterId: null,
			stateChapterIndex: null,
			gap: null,
			needsDecision: !0,
			autoSelected: !1
		};
		let a = i.gap <= t.settings.characterStateMaxGap;
		return {
			characterId: e.id,
			characterName: e.name,
			use: "state",
			stateId: i.latest.id,
			stateChapterId: i.latest.chapterId,
			stateChapterIndex: i.chapterIndex,
			gap: i.gap,
			needsDecision: !a,
			autoSelected: a
		};
	}, ee = (e, n) => {
		let r = Wc(n, e.target.anchor, {
			beforeChars: t.settings.contextBefore,
			afterChars: t.settings.contextAfter,
			excludeInsertionId: e.target.insertionId
		});
		return [
			r.before,
			e.target.selectedText ?? "",
			r.after,
			...r.nearbyInsertions.map((e) => Uc(e.insertion)),
			e.instruction
		].filter((e) => e.trim()).join("\n");
	}, D = () => {
		let e = t.dialog, n = t.activeNovel, r = u();
		if (!e || !n || !r) return;
		let i = Q(n, r.id), a = [], o = /* @__PURE__ */ new Set();
		for (let s of e.characterPlan) {
			let e = n.characters.find((e) => e.id === s.characterId);
			if (!e || o.has(e.id)) continue;
			o.add(e.id);
			let c = {
				...s,
				characterName: e.name
			};
			if (c.use === "state") {
				let o = e.states.find((e) => e.id === c.stateId), s = o ? gc(n, o) : -1;
				if (!o || s < 0 || s > i) {
					a.push(E(e, r.id));
					continue;
				}
				c.stateChapterId = o.chapterId, c.stateChapterIndex = s, c.gap = i - s, c.autoSelected && c.gap > t.settings.characterStateMaxGap && (c.autoSelected = !1, c.needsDecision = !0);
			}
			a.push(c);
		}
		let s = ee(e, r);
		for (let e of jc(n.characters, s)) o.has(e.id) || (o.add(e.id), a.push(E(e, r.id)));
		e.characterPlan = a;
	}, O = (e, n, r) => {
		let i = t.activeNovel;
		if (!i) return;
		let a = bl(n, i, r);
		if (!a.latest || a.gap === null) {
			e.use = "profile", e.stateId = null, e.stateChapterId = null, e.stateChapterIndex = null, e.gap = null;
			return;
		}
		e.use = "state", e.stateId = a.latest.id, e.stateChapterId = a.latest.chapterId, e.stateChapterIndex = a.chapterIndex, e.gap = a.gap;
	}, k = (e, n, r) => {
		let i = t.activeNovel?.chapters.find((t) => t.id === e);
		if (!i) return;
		let a = zc(n, i.text.length), o = y(e, a, null);
		t.dialog = {
			target: {
				chapterId: e,
				anchor: a,
				selectedText: r?.trim() || o?.selectedText.trim() || void 0
			},
			instruction: o?.instruction ?? "",
			feedback: o?.feedback ?? "",
			draft: o?.draft ?? "",
			draftSummary: o?.draftSummary ?? "",
			originalDraft: "",
			originalSummary: "",
			draftHistory: o ? o.draftHistory.slice() : [],
			draftSummaryHistory: o ? o.draftSummaryHistory.slice() : [],
			rounds: o?.rounds ?? 0,
			isGenerating: !1,
			manual: o?.manual ?? !1,
			error: null,
			context: x(i, a, void 0),
			characterPlan: [],
			characterSetupOpen: !1,
			characterBusyId: null,
			characterError: null,
			characterMessage: null
		}, D(), v(t.dialog), h(150);
	}, te = (e) => {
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
			draftSummary: i ? i.draftSummary : r.summary ?? "",
			originalDraft: r.content,
			originalSummary: r.summary ?? "",
			draftHistory: i ? i.draftHistory.slice() : [],
			draftSummaryHistory: i ? i.draftSummaryHistory.slice() : [],
			rounds: i?.rounds ?? 0,
			isGenerating: !1,
			manual: i?.manual ?? !1,
			error: null,
			context: x(n, r.anchor, r.id),
			characterPlan: [],
			characterSetupOpen: !1,
			characterBusyId: null,
			characterError: null,
			characterMessage: null
		}, D(), v(t.dialog), h(150);
	}, ne = () => {
		t.memory?.dialog && (t.memory.dialog = null, t.memory.updatedAt = Date.now(), h(150));
	};
	return {
		state: t,
		async activate() {
			if (!t.ready) try {
				n = ou(e.host);
				let [r, i] = await Promise.all([n.loadSettings(), n.loadIndex()]);
				t.settings = r, t.novels = i, t.ready = !0, t.initError = null;
			} catch (e) {
				t.initError = fu(e);
			}
		},
		async deactivate() {
			t.dialog && v(t.dialog), await g(), o(), t.dialog = null, t.settingsDraft = null, t.pendingDeleteNovel = null, t.pendingDataImport = null;
		},
		async importNovelFile(e) {
			await c("正在导入小说…", async () => {
				if (e.size > 50 * 1024 * 1024) throw Error("文件超过 50 MB，暂不支持导入这么大的小说。");
				let n = await du(e);
				if (!n.text.trim()) throw Error("文件内容为空。");
				let r = cl(n.text, e.name), i = await a().saveNovel(r);
				t.novels = [i, ...t.novels.filter((e) => e.id !== i.id)].sort((e, t) => t.updatedAt - e.updatedAt), w(r, Mc(r.id));
				let o = i.wordCount.toLocaleString("zh-CN");
				s(`已导入《${r.title}》：${r.chapters.length} 章，约 ${o} 字（${n.encoding.toUpperCase()}）`, "success");
			});
		},
		async openNovel(e) {
			await c("正在打开小说…", async () => {
				await g();
				let t = await a().loadNovel(e);
				if (!t) throw Error("没有找到这本小说，可能已被删除。");
				w(t, await a().loadMemory(e));
			});
		},
		closeNovel() {
			t.dialog && v(t.dialog), g(), t.dialog = null, t.characterManagerOpen = !1, t.activeNovel = null, t.activeChapterId = null, t.memory = null, t.pendingScrollRatio = 0, t.pendingScrollAnchor = null, t.scrollRestoreToken += 1, t.view = "shelf";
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
				t.activeNovel?.id === e.id && _(), await a().deleteNovel(e.id), t.novels = t.novels.filter((t) => t.id !== e.id), t.activeNovel?.id === e.id && (t.dialog = null, t.characterManagerOpen = !1, t.activeNovel = null, t.activeChapterId = null, t.memory = null, t.pendingScrollRatio = 0, t.pendingScrollAnchor = null, t.scrollRestoreToken += 1, t.view = "shelf"), t.pendingDeleteNovel = null, s(`已删除《${e.title}》`, "success");
			});
		},
		async exportNovel(e) {
			await c("正在导出小说…", async () => {
				let n = await T(e);
				if (!n) throw Error("没有找到这本小说。");
				let r = ll(n, { markInsertions: t.settings.markInsertionsOnExport }), i = `${cu(n.title)}.txt`;
				lu(i, r, "text/plain;charset=utf-8"), s(`已导出 ${i}`, "success");
			});
		},
		async exportAllData() {
			await c("正在打包数据…", async () => {
				let e = await a().exportBackup(), t = JSON.stringify(e, null, 2);
				lu(`novel-spice-backup-${su()}.json`, t, "application/json;charset=utf-8"), s(`已导出 ${e.novels.length} 本小说、${e.memories.length} 条记忆与设置`, "success");
			});
		},
		async requestDataImport(e) {
			try {
				if (e.size > 100 * 1024 * 1024) throw Error("备份文件超过 100 MB，无法导入。");
				let n = await du(e), r;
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
				s(fu(e), "error");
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
					e && w(e, await a().loadMemory(e.id));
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
		openCreateDialog: k,
		openEditDialog: te,
		closeDialog() {
			t.dialog && (v(t.dialog), h(150)), t.dialog = null;
		},
		discardDialog() {
			t.dialog = null, ne();
		},
		resumeRememberedDialog: () => {
			let e = t.activeNovel, n = t.memory?.dialog;
			if (!e || !n) return;
			let r = e.chapters.find((e) => e.id === n.chapterId);
			if (!r) {
				ne(), s("上次加料所在的章节已不存在。", "error");
				return;
			}
			if (t.activeChapterId !== r.id && (t.activeChapterId = r.id, b(r.id)), n.insertionId) {
				let e = r.insertions.find((e) => e.id === n.insertionId);
				if (!e) {
					ne(), s("上次编辑的加料已被删除。", "error");
					return;
				}
				te(e.id);
				return;
			}
			k(r.id, zc(n.anchor, r.text.length), n.selectedText || void 0);
		},
		clearRememberedDialog: ne,
		openCharacterSetup() {
			let e = t.dialog;
			!e || e.isGenerating || e.characterBusyId || (D(), e.characterSetupOpen = !0, e.characterError = null, e.characterMessage = null);
		},
		closeCharacterSetup() {
			let e = t.dialog;
			!e || e.characterBusyId || (e.characterSetupOpen = !1);
		},
		addCharacterToDialogPlan(e) {
			let n = t.dialog, r = t.activeNovel, i = u();
			if (!n || !r || !i || n.characterPlan.some((t) => t.characterId === e)) return;
			let a = r.characters.find((t) => t.id === e);
			a && (n.characterPlan = [...n.characterPlan, E(a, i.id)], n.characterError = null, n.characterMessage = null);
		},
		setCharacterPlanStateSelection(e, n) {
			let r = t.dialog, i = t.activeNovel, a = u();
			if (!r || !i || !a) return;
			let o = r.characterPlan.find((t) => t.characterId === e), s = i.characters.find((t) => t.id === e);
			if (!o || !s) return;
			let c = s.states.find((e) => e.id === n), l = c ? gc(i, c) : -1, d = Q(i, a.id);
			if (!c || l < 0 || l > d) {
				r.characterError = "只能选择当前章节或更早章节的状态。";
				return;
			}
			o.use = "state", o.stateId = c.id, o.stateChapterId = c.chapterId, o.stateChapterIndex = l, o.gap = d - l, o.autoSelected = !1, r.characterError = null, r.characterMessage = null;
		},
		confirmCharacterPlanChoice(e) {
			let n = t.dialog, r = t.activeNovel, i = u();
			if (!n || !r || !i) return;
			let a = n.characterPlan.find((t) => t.characterId === e);
			if (a) {
				if (a.use === "state") {
					let t = r.characters.find((t) => t.id === e), o = t?.states.find((e) => e.id === a.stateId), s = o && t ? gc(r, o) : -1, c = Q(r, i.id);
					if (!o || s < 0 || s > c) {
						n.characterError = "请选择一个当前章节或更早的状态。";
						return;
					}
					a.stateChapterId = o.chapterId, a.stateChapterIndex = s, a.gap = c - s;
				}
				a.needsDecision = !1, a.autoSelected = !1, n.characterError = null, n.characterMessage = null;
			}
		},
		chooseCharacterProfile(e) {
			let n = t.dialog;
			if (!n) return;
			let r = n.characterPlan.find((t) => t.characterId === e);
			r && (r.use = "profile", r.stateId = null, r.stateChapterId = null, r.stateChapterIndex = null, r.gap = null, r.needsDecision = !1, r.autoSelected = !1, n.characterError = null, n.characterMessage = null);
		},
		skipCharacter(e) {
			let n = t.dialog;
			if (!n) return;
			let r = n.characterPlan.find((t) => t.characterId === e);
			r && (r.use = "skip", r.stateId = null, r.stateChapterId = null, r.stateChapterIndex = null, r.gap = null, r.needsDecision = !1, r.autoSelected = !1, n.characterError = null, n.characterMessage = null);
		},
		reopenCharacterDecision(e) {
			let n = t.dialog, r = t.activeNovel, i = u();
			if (!n || !r || !i) return;
			let a = n.characterPlan.find((t) => t.characterId === e), o = r.characters.find((t) => t.id === e);
			if (!a || !o) return;
			let s = Q(r, i.id), c = a.use === "state" && a.stateId ? o.states.find((e) => e.id === a.stateId) : null, l = c ? gc(r, c) : -1;
			c && l >= 0 && l <= s ? (a.stateChapterId = c.chapterId, a.stateChapterIndex = l, a.gap = s - l) : O(a, o, i.id), a.needsDecision = !0, a.autoSelected = !1, n.characterError = null, n.characterMessage = null;
		},
		async buildCharacterStateForDialog(n) {
			let r = t.dialog, i = t.activeNovel, a = u();
			if (!r || !i || !a || r.isGenerating || r.characterBusyId || t.busyLabel) return;
			let o = i.characters.find((e) => e.id === n), s = r.characterPlan.find((e) => e.characterId === n);
			if (!(!o || !s)) {
				r.characterBusyId = n, r.characterError = null, r.characterMessage = null;
				try {
					let n = gl({
						book: i,
						character: o,
						previousState: bl(o, i, a.id).latest,
						currentChapterId: a.id,
						currentAnchor: r.target.anchor,
						maxContextChars: t.settings.characterStateContextChars,
						systemPrompt: t.settings.characterStateSystemPrompt
					}), c = vl(await e.host.generateText({
						systemPrompt: n.systemPrompt,
						prompt: n.prompt
					}), n.previousStateData);
					if (t.dialog !== r) return;
					if (c.needNewState) {
						let e = Date.now(), n = {
							id: Pc("cst"),
							chapterId: a.id,
							anchor: r.target.anchor,
							source: "ai",
							note: c.reason || "AI 建立状态",
							data: c.overrides,
							createdAt: e,
							updatedAt: e
						}, l = o.states, u = o.updatedAt;
						o.states = [...l, n], o.updatedAt = e;
						try {
							await C();
						} catch (e) {
							throw o.states = l, o.updatedAt = u, e;
						}
						if (t.dialog !== r) return;
						s.use = "state", s.stateId = n.id, s.stateChapterId = a.id, s.stateChapterIndex = Q(i, a.id), s.gap = 0, s.needsDecision = !1, s.autoSelected = !1, r.characterMessage = `已为「${o.name}」建立${Oc(i, a.id)}的状态。`;
						return;
					}
					let l = bl(o, i, a.id);
					if (l.latest) {
						s.use = "state", s.stateId = l.latest.id, s.stateChapterId = l.latest.chapterId, s.stateChapterIndex = l.chapterIndex, s.gap = l.gap, s.needsDecision = !1, s.autoSelected = !1;
						let e = Oc(i, l.latest.chapterId), t = c.reason ? `（${c.reason}）` : "";
						r.characterMessage = `AI 判断无需为「${o.name}」新建状态，已选用最近状态（${e}）${t}。`;
					} else {
						s.use = "profile", s.stateId = null, s.stateChapterId = null, s.stateChapterIndex = null, s.gap = null, s.needsDecision = !1, s.autoSelected = !1;
						let e = c.reason ? `（${c.reason}）` : "";
						r.characterMessage = `AI 判断无需为「${o.name}」新建状态，当前将仅使用基础档案${e}。`;
					}
				} catch (e) {
					r.characterError = fu(e);
				} finally {
					t.dialog === r && (r.characterBusyId = null);
				}
			}
		},
		async identifyCharactersFromChapter(n) {
			let r = t.activeNovel;
			if (!r) throw Error("请先打开一本小说。");
			if (!r.chapters.some((e) => e.id === n)) throw Error("没有找到这个章节。");
			if (t.busyLabel || t.dialog?.isGenerating || t.dialog?.characterBusyId) throw Error("当前有操作正在进行，请稍后再试。");
			let i = n === t.activeChapterId ? t.memory?.scrollAnchor ?? null : null, a = Al({
				book: r,
				chapterId: n,
				existingNames: r.characters.flatMap((e) => [e.name, ...e.aliases]),
				maxContextChars: t.settings.characterStateContextChars,
				focusAnchor: i
			}), o = Il(await e.host.generateText({
				systemPrompt: a.systemPrompt,
				prompt: a.prompt
			})), s = new Set(r.characters.flatMap((e) => [e.name, ...e.aliases]).map((e) => e.trim().toLocaleLowerCase()).filter(Boolean));
			return o.filter((e) => ![e.name, ...e.aliases].some((e) => s.has(e.toLocaleLowerCase()))).slice(0, 8);
		},
		async generateCharacterProfile(n, r, i) {
			let a = t.activeNovel;
			if (!a) throw Error("请先打开一本小说。");
			if (!a.chapters.some((e) => e.id === n)) throw Error("没有找到这个章节。");
			if (t.busyLabel || t.dialog?.isGenerating || t.dialog?.characterBusyId) throw Error("当前有操作正在进行，请稍后再试。");
			let o = r.trim();
			if (!o) throw Error("请先填写角色名称，或先让 AI 从本章识别角色。");
			let s = i.map((e) => e.trim()).filter(Boolean), c = jl({
				book: a,
				targetChapterId: n,
				name: o,
				aliases: s,
				maxContextChars: t.settings.characterStateContextChars
			});
			return Ll(await e.host.generateText({
				systemPrompt: c.systemPrompt,
				prompt: c.prompt
			}), {
				name: o,
				aliases: s
			});
		},
		openCharacterManager() {
			t.activeNovel && (t.characterManagerOpen = !0);
		},
		closeCharacterManager() {
			t.characterManagerOpen = !1;
		},
		async saveCharacter(e) {
			let n = t.activeNovel;
			if (!n || t.busyLabel) return !1;
			let r = hc(e);
			if (!r) return s("角色名称不能为空。", "error"), !1;
			let i = new Set(n.chapters.map((e) => e.id));
			r.states = r.states.filter((e) => i.has(e.chapterId));
			let a = Date.now(), o = n.characters, c = o.findIndex((e) => e.id === r.id), l = o.slice();
			c >= 0 ? (r.createdAt = o[c].createdAt, r.updatedAt = a, l.splice(c, 1, r)) : (r.updatedAt = a, l.push(r)), n.characters = l, t.busyLabel = "正在保存角色…";
			try {
				return await C(), s("角色已保存", "success"), !0;
			} catch (e) {
				return n.characters = o, s(fu(e), "error"), !1;
			} finally {
				t.busyLabel = null;
			}
		},
		async deleteCharacter(e) {
			let n = t.activeNovel;
			if (!n || t.busyLabel) return !1;
			let r = n.characters, i = r.filter((t) => t.id !== e);
			if (i.length === r.length) return !1;
			n.characters = i, t.busyLabel = "正在删除角色…";
			try {
				return await C(), t.dialog && D(), s("角色已删除", "success"), !0;
			} catch (e) {
				return n.characters = r, s(fu(e), "error"), !1;
			} finally {
				t.busyLabel = null;
			}
		},
		async saveCharacterState(e, n) {
			let r = t.activeNovel;
			if (!r || t.busyLabel) return !1;
			let i = r.characters.find((t) => t.id === e);
			if (!i) return s("没有找到这个角色。", "error"), !1;
			let a = mc(n);
			if (!a) return s("状态缺少所属章节。", "error"), !1;
			if (!r.chapters.some((e) => e.id === a.chapterId)) return s("状态所属的章节不存在。", "error"), !1;
			if (!Ec(a.data)) return s("至少填写一个发生变化的状态字段。", "error"), !1;
			let o = i.states, c = i.updatedAt, l = Date.now(), u = o.findIndex((e) => e.id === a.id), d = o.slice();
			u >= 0 ? (a.createdAt = o[u].createdAt, a.updatedAt = l, d.splice(u, 1, a)) : (a.updatedAt = l, d.push(a)), i.states = d, i.updatedAt = l, t.busyLabel = "正在保存角色状态…";
			try {
				return await C(), t.dialog && D(), s("角色状态已保存", "success"), !0;
			} catch (e) {
				return i.states = o, i.updatedAt = c, s(fu(e), "error"), !1;
			} finally {
				t.busyLabel = null;
			}
		},
		async deleteCharacterState(e, n) {
			let r = t.activeNovel;
			if (!r || t.busyLabel) return !1;
			let i = r.characters.find((t) => t.id === e);
			if (!i) return !1;
			let a = i.states, o = i.updatedAt, c = a.filter((e) => e.id !== n);
			if (c.length === a.length) return !1;
			i.states = c, i.updatedAt = Date.now(), t.busyLabel = "正在删除角色状态…";
			try {
				return await C(), t.dialog && D(), s("角色状态已删除", "success"), !0;
			} catch (e) {
				return i.states = a, i.updatedAt = o, s(fu(e), "error"), !1;
			} finally {
				t.busyLabel = null;
			}
		},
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
			if (r.characterBusyId || t.busyLabel) return;
			D();
			let s = r.characterPlan.filter((e) => e.needsDecision);
			if (s.length > 0) {
				r.characterSetupOpen = !0, r.error = `有 ${s.length} 个角色状态需要确认，请先完成角色状态设置再生成。`;
				return;
			}
			let c = [];
			for (let e of r.characterPlan) {
				if (e.use === "skip") continue;
				let t = i.characters.find((t) => t.id === e.characterId);
				if (!t) continue;
				let n = null;
				if (e.use === "state" && (n = t.states.find((t) => t.id === e.stateId) ?? null, !n)) {
					r.characterSetupOpen = !0, r.error = "角色状态已变化，请重新确认角色状态后再生成。";
					return;
				}
				c.push(yl(i, t, n));
			}
			let l = c.join("\n\n");
			r.isGenerating = !0, r.error = null;
			try {
				let o = Kl(Bl({
					novel: i,
					chapter: a,
					anchor: r.target.anchor,
					instruction: r.instruction,
					draft: n === "optimize" ? r.draft : void 0,
					feedback: n === "optimize" ? r.feedback : void 0,
					selectedText: r.target.selectedText,
					excludeInsertionId: r.target.insertionId,
					contextBefore: t.settings.contextBefore,
					contextAfter: t.settings.contextAfter,
					systemPrompt: t.settings.systemPrompt,
					characterReference: l
				}), t.settings.applyCurrentPreset ? e.host.getCurrentPresetSnapshot() : null), s = Wl(await e.host.generateText({
					systemPrompt: o.systemPrompt,
					prompt: o.prompt,
					responseLength: t.settings.responseLength
				}));
				if (!s.content.trim()) throw Error("AI 返回内容为空，请重试。");
				r.draft.trim() && (r.draftHistory.push(r.draft), r.draftSummaryHistory.push(r.draftSummary)), r.draft = s.content, r.draftSummary = s.summary, r.feedback = "", r.rounds += 1;
			} catch (e) {
				r.error = fu(e);
			} finally {
				t.dialog === r && (r.isGenerating = !1);
			}
		},
		undoDraft() {
			let e = t.dialog;
			if (!e || e.draftHistory.length === 0) return;
			let n = e.draftHistory.pop();
			n !== void 0 && (e.draft = n), e.draftSummary = (e.draftSummaryHistory.length > 0 ? e.draftSummaryHistory.pop() : e.originalSummary) ?? "";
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
			let a = e.target.insertionId, o = d(), c = o?.content, l = o?.updatedAt, f = o?.summary, p = e.draftSummary.trim(), m = null;
			try {
				let n = Date.now();
				if (a) {
					if (!o) throw Error("找不到要修改的加料，可能已被删除。");
					o.content = i, o.summary = p, o.updatedAt = n;
				} else m = Pc("ins"), r.insertions.push({
					id: m,
					anchor: zc(e.target.anchor, r.text.length),
					order: Vc(r),
					content: i,
					summary: p,
					createdAt: n,
					updatedAt: n
				});
				await C(), t.dialog = null, s(a ? "已保存修改" : "已插入加料", "success");
			} catch (t) {
				o && c !== void 0 && l !== void 0 ? (o.content = c, o.updatedAt = l, f === void 0 ? delete o.summary : o.summary = f) : m && (r.insertions = r.insertions.filter((e) => e.id !== m)), e.error = fu(t);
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
				n.insertions = n.insertions.filter((e) => e.id !== r.id), await C(), t.memory?.dialog && (t.memory.dialog = null, t.memory.updatedAt = Date.now(), h(150)), t.dialog = null, s("已删除这条加料", "success");
			} catch (t) {
				n.insertions = i, e.error = fu(t);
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
			t.settingsDraft = { ...eu };
		},
		async saveSettings() {
			let e = t.settingsDraft;
			e && await c("正在保存设置…", async () => {
				let n = ru(e);
				await a().saveSettings(n), t.settings = n, S(), t.settingsDraft = null, s("设置已保存", "success");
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
var mu = { class: "ns-shelf" }, hu = { class: "ns-shelf-header" }, gu = { class: "ns-shelf-actions" }, _u = {
	key: 0,
	class: "ns-empty"
}, vu = {
	key: 1,
	class: "ns-book-list"
}, yu = ["onClick"], bu = { class: "ns-book-title" }, xu = { class: "ns-book-meta" }, Su = { class: "ns-book-meta" }, Cu = { class: "ns-book-actions" }, wu = ["onClick"], Tu = ["onClick"], Eu = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "NovelShelf",
	props: { controller: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ L(null), r = /* @__PURE__ */ L(null);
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
		return (t, c) => (W(), G("div", mu, [K("header", hu, [
			c[5] ||= K("div", { class: "ns-shelf-heading" }, [K("h2", null, "小说书架"), K("p", null, "上传 TXT / MD 小说，在任意位置调用酒馆 AI 加料")], -1),
			K("div", gu, [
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
		]), e.controller.state.novels.length === 0 ? (W(), G("div", _u, [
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
		])) : (W(), G("ul", vu, [(W(!0), G(U, null, V(e.controller.state.novels, (t) => (W(), G("li", {
			key: t.id,
			class: "ns-book-card"
		}, [K("button", {
			class: "ns-book-main",
			onClick: (n) => e.controller.openNovel(t.id)
		}, [
			K("span", bu, M(t.title), 1),
			K("span", xu, M(t.chapterCount) + " 章 · " + M(s(t.wordCount)) + " 字 · " + M(t.enrichmentCount > 0 ? `加料 ${t.enrichmentCount} 处` : "尚未加料"), 1),
			K("span", Su, "最近编辑 " + M(o(t.updatedAt)), 1)
		], 8, yu), K("div", Cu, [K("button", {
			class: "ns-btn ns-btn--small",
			onClick: (n) => e.controller.exportNovel(t.id)
		}, "导出 TXT", 8, wu), K("button", {
			class: "ns-btn ns-btn--small ns-btn--danger",
			onClick: (n) => e.controller.requestDeleteNovel(t.id)
		}, " 删除 ", 8, Tu)])]))), 128))]))]));
	}
}), [["__scopeId", "data-v-ccfe4da2"]]), Du = { class: "ns-reader" }, Ou = { class: "ns-reader-head" }, ku = { class: "ns-reader-top" }, Au = ["title"], ju = { class: "ns-reader-top-actions" }, Mu = { class: "ns-reader-tools" }, Nu = ["disabled"], Pu = ["value"], Fu = ["value"], Iu = ["disabled"], Lu = {
	key: 0,
	class: "ns-memory-bar"
}, Ru = { class: "ns-memory-preview" }, zu = { class: "ns-chapter-title" }, Bu = { class: "ns-chapter-meta-row" }, Vu = { class: "ns-chapter-info" }, Hu = {
	key: 0,
	class: "ns-block-text"
}, Uu = ["data-orig-start"], Wu = ["onClick"], Gu = ["onClick", "onKeydown"], Ku = { class: "ns-insert-time" }, qu = { class: "ns-insert-content" }, Ju = { class: "ns-chapter-end" }, Yu = ["disabled"], Xu = ["disabled"], Zu = {
	key: 0,
	class: "ns-selection-bar"
}, Qu = { class: "ns-selection-preview" }, $u = {
	key: 1,
	class: "ns-reader-missing"
}, ed = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "NovelReader",
	props: { controller: {} },
	setup(e) {
		let t = e, n = X(() => t.controller.state.activeNovel), r = X(() => {
			let e = n.value;
			return e ? e.chapters.find((e) => e.id === t.controller.state.activeChapterId) ?? e.chapters[0] ?? null : null;
		}), i = X(() => {
			let e = n.value, t = r.value;
			return !e || !t ? -1 : e.chapters.findIndex((e) => e.id === t.id);
		}), a = X(() => r.value ? Gc(r.value) : []), o = X(() => r.value ? Hc(r.value).length : 0), s = X(() => {
			let e = t.controller.state.memory?.dialog;
			return !e || e.insertionId || !e.instruction.trim() && !e.draft.trim() ? null : e;
		}), c = X(() => {
			let e = s.value;
			if (!e) return "";
			let t = (e.draft.trim() || e.instruction.trim()).replace(/\s+/g, " ");
			return t.length > 26 ? `${t.slice(0, 26)}…` : t;
		}), l = /* @__PURE__ */ L(null), u = /* @__PURE__ */ L(null), d = /* @__PURE__ */ L(null), f = 0;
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
			let f = zc(c + u.toString().length, e.text.length), p = d.value;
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
		Mn(() => [
			t.controller.state.activeNovel?.id,
			t.controller.state.activeChapterId,
			t.controller.state.scrollRestoreToken
		], () => {
			y &&= (clearTimeout(y), null), w();
		}), Tr(() => {
			document.addEventListener("selectionchange", v), w();
		}), Or(() => {
			x(), document.removeEventListener("selectionchange", v), f && window.cancelAnimationFrame(f);
		});
		function E(e) {
			let t = new Date(e), n = (e) => String(e).padStart(2, "0");
			return `${n(t.getMonth() + 1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`;
		}
		function ee(e) {
			let t = e.replace(/\s+/g, " ").trim();
			return t.length > 24 ? `${t.slice(0, 24)}…` : t;
		}
		return (t, f) => (W(), G("div", Du, [n.value && r.value ? (W(), G(U, { key: 0 }, [
			K("header", Ou, [
				K("div", ku, [
					K("button", {
						class: "ns-btn ns-btn--small",
						onClick: T
					}, "← 书架"),
					K("div", {
						class: "ns-reader-book",
						title: n.value.title
					}, M(n.value.title), 9, Au),
					K("div", ju, [
						K("button", {
							class: "ns-btn ns-btn--small",
							onClick: f[0] ||= (t) => e.controller.openCharacterManager()
						}, " 角色" + M(n.value.characters.length > 0 ? ` (${n.value.characters.length})` : ""), 1),
						K("button", {
							class: "ns-btn ns-btn--small",
							onClick: f[1] ||= (t) => e.controller.exportNovel(n.value.id)
						}, "导出"),
						K("button", {
							class: "ns-btn ns-btn--small",
							onClick: f[2] ||= (t) => e.controller.openSettings()
						}, "设置")
					])
				]),
				K("div", Mu, [
					K("button", {
						class: "ns-btn ns-btn--small",
						disabled: i.value <= 0,
						onClick: f[3] ||= (t) => e.controller.goAdjacentChapter(-1)
					}, " 上一章 ", 8, Nu),
					K("select", {
						class: "ns-chapter-select",
						value: r.value.id,
						onChange: m
					}, [(W(!0), G(U, null, V(n.value.chapters, (e, t) => (W(), G("option", {
						key: e.id,
						value: e.id
					}, M(t + 1) + ". " + M(e.title), 9, Fu))), 128))], 40, Pu),
					K("button", {
						class: "ns-btn ns-btn--small",
						disabled: i.value >= n.value.chapters.length - 1,
						onClick: f[4] ||= (t) => e.controller.goAdjacentChapter(1)
					}, " 下一章 ", 8, Iu)
				]),
				s.value ? (W(), G("div", Lu, [K("button", {
					class: "ns-memory-main",
					onClick: f[5] ||= (t) => e.controller.resumeRememberedDialog()
				}, [f[12] ||= K("span", { class: "ns-memory-tag" }, "上次加料", -1), K("span", Ru, M(c.value), 1)]), K("button", {
					class: "ns-memory-clear",
					"aria-label": "清除上次加料记忆",
					onClick: f[6] ||= (t) => e.controller.clearRememberedDialog()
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
				K("h3", zu, M(r.value.title), 1),
				K("div", Bu, [K("p", Vu, " 第 " + M(i.value + 1) + " / " + M(n.value.chapters.length) + " 章 · " + M(o.value) + " 字 · 加料 " + M(r.value.insertions.length) + " 处 ", 1), K("button", {
					class: "ns-btn ns-btn--small",
					onClick: f[7] ||= (e) => h(0)
				}, "＋ 开头加料")]),
				f[15] ||= K("p", { class: "ns-read-tip" }, " 点段落末尾的「＋加料」可在该处插入；长按或拖选文字后，点底部按钮可针对选中处加料。 点已有的加料块可以再次编辑或让 AI 优化。 ", -1),
				(W(!0), G(U, null, V(a.value, (t) => (W(), G(U, { key: t.key }, [t.kind === "text" ? (W(), G("div", Hu, [K("p", {
					class: j(["ns-para", { "ns-para--continuation": t.continuation }]),
					"data-orig-start": t.origStart
				}, M(t.text), 11, Uu), K("button", {
					class: "ns-inline-plus",
					title: "在此处加料",
					onClick: (e) => h(t.anchorAfter)
				}, " ＋加料 ", 8, Wu)])) : (W(), G("div", {
					key: 1,
					class: "ns-insert-block",
					role: "button",
					tabindex: "0",
					onClick: (n) => e.controller.openEditDialog(t.insertion.id),
					onKeydown: vs((n) => e.controller.openEditDialog(t.insertion.id), ["enter"])
				}, [
					f[13] ||= K("span", { class: "ns-insert-tag" }, "✦ 加料", -1),
					K("span", Ku, M(E(t.insertion.updatedAt)), 1),
					f[14] ||= K("span", { class: "ns-insert-edit" }, "编辑 / 优化", -1),
					K("p", qu, M(t.insertion.content), 1)
				], 40, Gu))], 64))), 128)),
				K("div", Ju, [K("button", {
					class: "ns-btn",
					disabled: i.value <= 0,
					onClick: f[8] ||= (t) => e.controller.goAdjacentChapter(-1)
				}, " 上一章 ", 8, Yu), K("button", {
					class: "ns-btn",
					disabled: i.value >= n.value.chapters.length - 1,
					onClick: f[9] ||= (t) => e.controller.goAdjacentChapter(1)
				}, " 下一章 ", 8, Xu)])
			], 512)], 544),
			d.value ? (W(), G("div", Zu, [K("button", {
				class: "ns-selection-main",
				onClick: g
			}, [f[16] ||= K("span", { class: "ns-selection-label" }, "对所选文字加料", -1), K("span", Qu, M(ee(d.value.text)), 1)]), K("button", {
				class: "ns-selection-close",
				"aria-label": "取消选择",
				onClick: f[10] ||= (e) => d.value = null
			}, "✕")])) : J("", !0)
		], 64)) : p() ? (W(), G("div", $u, [f[17] ||= K("p", null, "这本小说还没有章节内容。", -1), K("button", {
			class: "ns-btn",
			onClick: f[11] ||= (t) => e.controller.closeNovel()
		}, "返回书架")])) : J("", !0)]));
	}
}), [["__scopeId", "data-v-fff2122f"]]), td = {
	class: "ns-char-setup",
	role: "dialog",
	"aria-label": "角色状态设置"
}, nd = { class: "ns-modal-head" }, rd = ["disabled"], id = { class: "ns-modal-body" }, ad = { class: "ns-setup-hint" }, od = {
	key: 0,
	class: "ns-error"
}, sd = {
	key: 1,
	class: "ns-setup-message"
}, cd = {
	key: 2,
	class: "ns-setup-empty"
}, ld = { class: "ns-char-head" }, ud = { class: "ns-char-name" }, dd = ["for"], fd = [
	"id",
	"value",
	"disabled",
	"onChange"
], pd = ["value"], md = {
	key: 1,
	class: "ns-hint-line"
}, hd = { class: "ns-char-actions" }, gd = ["disabled", "onClick"], _d = ["disabled", "onClick"], vd = ["disabled", "onClick"], yd = ["disabled", "onClick"], bd = { class: "ns-char-status" }, xd = { class: "ns-char-actions" }, Sd = ["disabled", "onClick"], Cd = {
	key: 2,
	class: "ns-char-busy"
}, wd = {
	key: 1,
	class: "ns-hint-line"
}, Td = {
	key: 3,
	class: "ns-setup-add"
}, Ed = { class: "ns-setup-add-row" }, Dd = ["disabled"], Od = ["value"], kd = ["disabled"], Ad = {
	key: 4,
	class: "ns-setup-empty"
}, jd = { class: "ns-modal-foot" }, Md = { class: "ns-setup-foot-hint" }, Nd = ["disabled"], Pd = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "CharacterStateSetup",
	props: { controller: {} },
	setup(e) {
		let t = e, n = X(() => t.controller.state.dialog), r = X(() => t.controller.state.activeNovel), i = X(() => n.value.target.chapterId), a = X(() => t.controller.state.settings.characterStateMaxGap), o = X(() => !!n.value.characterBusyId), s = /* @__PURE__ */ L(""), c = X(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of r.value?.characters ?? []) e.set(t.id, t);
			return e;
		}), l = X(() => {
			let e = new Set(n.value.characterPlan.map((e) => e.characterId));
			return (r.value?.characters ?? []).filter((t) => !e.has(t.id));
		});
		function u(e) {
			return c.value.get(e) ?? null;
		}
		function d(e) {
			let t = u(e), n = r.value;
			return !t || !n ? [] : Sc(t, n, i.value);
		}
		function f(e, t) {
			let n = e.replace(/\s+/g, " ").trim();
			return n.length > t ? `${n.slice(0, t)}…` : n;
		}
		function p(e, t) {
			let n = u(e), i = r.value;
			if (!n || !i) return "";
			let a = bc(n, i, { stateId: t.id }), o = [a.status, a.location].map((e) => e.trim()).filter(Boolean), s = o.length > 0 ? o.join(" · ") : Dc(t.data, 36);
			return `${Oc(i, t.chapterId)} · ${f(s, 42)}`;
		}
		function m(e) {
			if (e.use === "skip") return "不注入此角色";
			if (e.use === "profile") return "仅使用基础档案（不引用状态）";
			let t = r.value;
			return `使用 ${t && e.stateChapterId ? Oc(t, e.stateChapterId) : "未知章节"}${e.gap === null ? "" : `，距当前 ${e.gap} 章`}${e.autoSelected ? " · 自动选择" : ""}`;
		}
		function h(e) {
			return e.needsDecision ? "需确认" : e.autoSelected ? "自动使用" : "已确认";
		}
		function g(e) {
			return e.needsDecision ? "ns-char-badge--warn" : e.autoSelected ? "ns-char-badge--auto" : "ns-char-badge--ok";
		}
		function _(e, n) {
			let r = n.target.value;
			t.controller.setCharacterPlanStateSelection(e.characterId, r);
		}
		function v(e) {
			return `AI 正在建立「${e.characterName}」的角色状态，请稍候…`;
		}
		function y() {
			s.value &&= (t.controller.addCharacterToDialogPlan(s.value), "");
		}
		return (t, i) => (W(), G("section", td, [
			K("header", nd, [i[3] ||= K("div", null, [K("h3", null, "角色状态设置"), K("p", { class: "ns-modal-sub" }, "确认加料时要参考的角色状态")], -1), K("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色状态设置",
				disabled: o.value,
				onClick: i[0] ||= (t) => e.controller.closeCharacterSetup()
			}, " ✕ ", 8, rd)]),
			K("div", id, [
				K("p", ad, " 最近状态在 " + M(a.value) + " 章内会自动使用；超过这个间隔或尚无状态时，请选择历史状态，或基于当前章节让 AI 建立状态。 AI 建立状态使用单独的角色状态提示词，只读取当前加料位置之前的原文。 ", 1),
				n.value.characterError ? (W(), G("p", od, M(n.value.characterError), 1)) : J("", !0),
				n.value.characterMessage ? (W(), G("p", sd, M(n.value.characterMessage), 1)) : J("", !0),
				n.value.characterPlan.length === 0 ? (W(), G("div", cd, " 当前章节和加料要求里没有匹配到角色。 ")) : J("", !0),
				(W(!0), G(U, null, V(n.value.characterPlan, (t) => (W(), G("div", {
					key: t.characterId,
					class: j(["ns-char-card", { "ns-char-card--pending": t.needsDecision }])
				}, [K("div", ld, [K("strong", ud, M(t.characterName), 1), K("span", { class: j(["ns-char-badge", g(t)]) }, M(h(t)), 3)]), u(t.characterId) ? (W(), G(U, { key: 0 }, [t.needsDecision ? (W(), G(U, { key: 0 }, [d(t.characterId).length > 0 ? (W(), G(U, { key: 0 }, [K("label", {
					class: "ns-label",
					for: `ns-plan-state-${t.characterId}`
				}, "选择历史状态", 8, dd), K("select", {
					id: `ns-plan-state-${t.characterId}`,
					class: "ns-setup-select",
					value: t.stateId ?? "",
					disabled: o.value,
					onChange: (e) => _(t, e)
				}, [(W(!0), G(U, null, V(d(t.characterId), (e) => (W(), G("option", {
					key: e.id,
					value: e.id
				}, M(p(t.characterId, e)), 9, pd))), 128))], 40, fd)], 64)) : (W(), G("p", md, "尚无历史状态，可以让 AI 基于当前章节建立初始状态。")), K("div", hd, [
					d(t.characterId).length > 0 ? (W(), G("button", {
						key: 0,
						class: "ns-btn ns-btn--small ns-btn--primary",
						disabled: o.value,
						onClick: (n) => e.controller.confirmCharacterPlanChoice(t.characterId)
					}, " 使用所选状态 ", 8, gd)) : J("", !0),
					K("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.buildCharacterStateForDialog(t.characterId)
					}, " 基于当前章节建立状态 ", 8, _d),
					K("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.chooseCharacterProfile(t.characterId)
					}, " 仅用基础档案 ", 8, vd),
					K("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.skipCharacter(t.characterId)
					}, " 不注入 ", 8, yd)
				])], 64)) : (W(), G(U, { key: 1 }, [K("p", bd, M(m(t)), 1), K("div", xd, [K("button", {
					class: "ns-btn ns-btn--small",
					disabled: o.value,
					onClick: (n) => e.controller.reopenCharacterDecision(t.characterId)
				}, " 改选 ", 8, Sd)])], 64)), n.value.characterBusyId === t.characterId ? (W(), G("p", Cd, M(v(t)), 1)) : J("", !0)], 64)) : (W(), G("p", wd, "这个角色已不在角色库中。"))], 2))), 128)),
				l.value.length > 0 ? (W(), G("div", Td, [i[5] ||= K("label", {
					class: "ns-label",
					for: "ns-add-plan-character"
				}, "手动补充角色（自动匹配未涵盖时）", -1), K("div", Ed, [B(K("select", {
					id: "ns-add-plan-character",
					"onUpdate:modelValue": i[1] ||= (e) => s.value = e,
					class: "ns-setup-select",
					disabled: o.value
				}, [i[4] ||= K("option", { value: "" }, "选择角色…", -1), (W(!0), G(U, null, V(l.value, (e) => (W(), G("option", {
					key: e.id,
					value: e.id
				}, M(e.name), 9, Od))), 128))], 8, Dd), [[us, s.value]]), K("button", {
					class: "ns-btn ns-btn--small",
					disabled: o.value || !s.value,
					onClick: y
				}, " 添加 ", 8, kd)])])) : (r.value?.characters.length ?? 0) === 0 ? (W(), G("div", Ad, " 这本书还没有角色。可以先在阅读页点「角色」建立角色库，再回来设置状态。 ")) : J("", !0)
			]),
			K("footer", jd, [
				K("span", Md, M(n.value.characterPlan.filter((e) => e.needsDecision).length > 0 ? `还有 ${n.value.characterPlan.filter((e) => e.needsDecision).length} 个角色待确认` : "全部角色状态已确认"), 1),
				i[6] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn ns-btn--primary",
					disabled: o.value,
					onClick: i[2] ||= (t) => e.controller.closeCharacterSetup()
				}, " 完成 ", 8, Nd)
			])
		]));
	}
}), [["__scopeId", "data-v-49499316"]]), Fd = { class: "ns-modal ns-enrich" }, Id = { class: "ns-modal-head" }, Ld = { class: "ns-enrich-title" }, Rd = { class: "ns-modal-sub" }, zd = ["disabled"], Bd = { class: "ns-modal-body" }, Vd = { class: "ns-location" }, Hd = { class: "ns-location-row" }, Ud = { class: "ns-location-text" }, Wd = {
	key: 0,
	class: "ns-selected-text"
}, Gd = { class: "ns-context-details" }, Kd = { class: "ns-context-grid" }, qd = { class: "ns-context-text" }, Jd = { class: "ns-context-text" }, Yd = {
	key: 0,
	class: "ns-character-strip"
}, Xd = { class: "ns-character-strip-head" }, Zd = ["disabled"], Qd = {
	key: 0,
	class: "ns-hint-line"
}, $d = {
	key: 1,
	class: "ns-character-summary"
}, ef = {
	key: 2,
	class: "ns-character-warning"
}, tf = ["disabled"], nf = { class: "ns-chips" }, rf = ["disabled", "onClick"], af = {
	key: 0,
	class: "ns-hint-line"
}, of = {
	key: 1,
	class: "ns-generate-block"
}, sf = ["disabled"], cf = {
	key: 0,
	class: "ns-preset-hint"
}, lf = ["disabled"], uf = {
	key: 2,
	class: "ns-draft-section"
}, df = { class: "ns-draft-head" }, ff = {
	key: 0,
	class: "ns-rounds"
}, pf = ["disabled"], mf = { class: "ns-feedback" }, hf = ["disabled"], gf = { class: "ns-draft-actions" }, _f = ["disabled"], vf = ["disabled"], yf = ["disabled"], bf = {
	key: 0,
	class: "ns-generating-hint"
}, xf = {
	key: 3,
	class: "ns-error"
}, Sf = { class: "ns-modal-foot" }, Cf = ["disabled"], wf = ["disabled"], Tf = ["disabled"], Ef = {
	key: 1,
	class: "ns-subconfirm"
}, Df = { class: "ns-subconfirm-card" }, Of = { class: "ns-subconfirm-actions" }, kf = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "EnrichmentDialog",
	props: { controller: {} },
	setup(e) {
		let t = e, n = X(() => t.controller.state.dialog), r = X(() => t.controller.state.activeNovel?.title ?? ""), i = X(() => {
			let e = t.controller.state.activeNovel, r = n.value.target.chapterId;
			return e?.chapters.find((e) => e.id === r)?.title ?? "";
		}), a = X(() => !!n.value.target.insertionId), o = X(() => !!(n.value.draft || n.value.manual)), s = X(() => n.value.draft !== n.value.originalDraft || n.value.draftSummary !== n.value.originalSummary), c = X(() => n.value.isGenerating || !!n.value.characterBusyId), l = X(() => n.value.characterPlan ?? []), u = X(() => l.value.filter((e) => e.needsDecision).length), d = X(() => (t.controller.state.activeNovel?.characters.length ?? 0) > 0), f = X(() => l.value.map((e) => e.use === "skip" ? `${e.characterName}（不注入）` : e.use === "profile" ? `${e.characterName}（基础档案）` : e.needsDecision ? `${e.characterName}（待确认）` : `${e.characterName}（${e.autoSelected ? "自动" : "已选"}）`).join("、")), p = /* @__PURE__ */ L(!1), m = /* @__PURE__ */ L(!1), h = [
			"补充细节描写",
			"增加人物心理活动",
			"加入一段对话",
			"丰富环境与氛围",
			"补充动作细节",
			"更克制一些"
		];
		function g() {
			if (!c.value) {
				if (s.value) {
					p.value = !0;
					return;
				}
				t.controller.closeDialog();
			}
		}
		function _() {
			p.value = !1, t.controller.discardDialog();
		}
		async function v() {
			p.value = !1, await t.controller.generate("fresh");
		}
		async function y() {
			await t.controller.generate("optimize");
		}
		async function b() {
			await t.controller.commitDraft();
		}
		async function x() {
			if (a.value) {
				if (!m.value) {
					m.value = !0;
					return;
				}
				await t.controller.deleteDialogInsertion();
			}
		}
		return (t, s) => (W(), G("div", {
			class: "ns-modal-backdrop",
			onClick: gs(g, ["self"])
		}, [K("div", Fd, [
			K("header", Id, [K("div", Ld, [K("h3", null, M(a.value ? "编辑加料" : "在这里加料"), 1), K("p", Rd, "《" + M(r.value) + "》 · " + M(i.value), 1)]), K("button", {
				class: "ns-modal-close",
				"aria-label": "关闭",
				disabled: c.value,
				onClick: g
			}, " ✕ ", 8, zd)]),
			K("div", Bd, [
				K("section", Vd, [
					K("div", Hd, [s[7] ||= K("span", { class: "ns-label" }, "插入位置", -1), K("span", Ud, " 第 " + M(n.value.context.paragraphIndex) + " 段附近 · 约全文 " + M(n.value.context.percent) + "% ", 1)]),
					n.value.target.selectedText ? (W(), G("div", Wd, [s[8] ||= K("span", { class: "ns-label" }, "你选中的原文片段", -1), K("p", null, M(n.value.target.selectedText), 1)])) : J("", !0),
					K("details", Gd, [K("summary", null, " 查看插入点原文上下文（前文 " + M(n.value.context.before.length) + " 字 / 后文 " + M(n.value.context.after.length) + " 字） ", 1), K("div", Kd, [K("div", null, [s[9] ||= K("span", { class: "ns-label" }, "前文", -1), K("pre", qd, M(n.value.context.before || "（无）"), 1)]), K("div", null, [s[10] ||= K("span", { class: "ns-label" }, "后文", -1), K("pre", Jd, M(n.value.context.after || "（无）"), 1)])])])
				]),
				d.value ? (W(), G("section", Yd, [
					K("div", Xd, [s[11] ||= K("span", { class: "ns-label" }, "角色参考", -1), K("button", {
						class: "ns-btn ns-btn--small",
						disabled: c.value,
						onClick: s[0] ||= (t) => e.controller.openCharacterSetup()
					}, " 设置 ", 8, Zd)]),
					l.value.length === 0 ? (W(), G("p", Qd, " 当前章节和加料要求里没有匹配到角色，可点「设置」手动添加。 ")) : (W(), G("p", $d, M(f.value), 1)),
					u.value > 0 ? (W(), G("p", ef, " 有 " + M(u.value) + " 个角色状态待确认，生成前需要先选择或建立状态。 ", 1)) : J("", !0)
				])) : J("", !0),
				K("section", null, [
					s[12] ||= K("label", {
						class: "ns-label",
						for: "ns-instruction"
					}, "加料要求", -1),
					B(K("textarea", {
						id: "ns-instruction",
						"onUpdate:modelValue": s[1] ||= (e) => n.value.instruction = e,
						class: "ns-textarea",
						rows: "3",
						placeholder: "例如：在这里加入一段女主发现信件后的心理活动，语气克制，带一点不安。",
						disabled: c.value
					}, null, 8, tf), [[Z, n.value.instruction]]),
					K("div", nf, [(W(), G(U, null, V(h, (t) => K("button", {
						key: t,
						class: "ns-chip",
						disabled: c.value,
						onClick: (n) => e.controller.appendInstruction(t)
					}, M(t), 9, rf)), 64))]),
					a.value ? (W(), G("p", af, " 可以不填要求，直接让 AI 优化现有内容；也可以先写要求再点「重新生成」。 ")) : J("", !0)
				]),
				o.value ? (W(), G("section", uf, [
					K("div", df, [s[13] ||= K("label", {
						class: "ns-label",
						for: "ns-draft"
					}, "加料内容（可以直接手动修改）", -1), n.value.rounds > 0 ? (W(), G("span", ff, "已完成 " + M(n.value.rounds) + " 轮 AI", 1)) : J("", !0)]),
					B(K("textarea", {
						id: "ns-draft",
						"onUpdate:modelValue": s[3] ||= (e) => n.value.draft = e,
						class: "ns-textarea ns-draft-textarea",
						rows: "8",
						placeholder: "直接在这里写要插入的正文…",
						disabled: c.value
					}, null, 8, pf), [[Z, n.value.draft]]),
					K("div", mf, [s[14] ||= K("label", {
						class: "ns-label",
						for: "ns-feedback"
					}, "优化方向（可选）", -1), B(K("textarea", {
						id: "ns-feedback",
						"onUpdate:modelValue": s[4] ||= (e) => n.value.feedback = e,
						class: "ns-textarea",
						rows: "2",
						placeholder: "例如：再克制一点，少用形容词；或：把对话写得更口语化",
						disabled: c.value
					}, null, 8, hf), [[Z, n.value.feedback]])]),
					K("div", gf, [
						K("button", {
							class: "ns-btn ns-btn--primary",
							disabled: c.value || !n.value.draft.trim(),
							onClick: y
						}, M(n.value.isGenerating ? "AI 优化中…" : "让 AI 继续优化"), 9, _f),
						K("button", {
							class: "ns-btn",
							disabled: c.value,
							onClick: v
						}, " 重新生成 ", 8, vf),
						K("button", {
							class: "ns-btn",
							disabled: c.value || n.value.draftHistory.length === 0,
							onClick: s[5] ||= (t) => e.controller.undoDraft()
						}, " 撤销上一步 ", 8, yf)
					]),
					n.value.isGenerating ? (W(), G("p", bf, " 酒馆正在用当前模型生成，请稍候… ")) : J("", !0)
				])) : (W(), G("section", of, [
					K("button", {
						class: "ns-btn ns-btn--primary ns-btn--wide",
						disabled: c.value,
						onClick: v
					}, M(n.value.isGenerating ? "AI 正在写…" : "调用酒馆 AI 生成加料"), 9, sf),
					e.controller.state.settings.applyCurrentPreset ? (W(), G("p", cf, " 会同时加载酒馆当前的提示词预设；可在设置里关闭。 ")) : J("", !0),
					K("button", {
						class: "ns-manual-link",
						disabled: c.value,
						onClick: s[2] ||= (t) => e.controller.startManualDraft()
					}, " 不调用 AI，直接手动填写 ", 8, lf)
				])),
				n.value.error ? (W(), G("p", xf, M(n.value.error), 1)) : J("", !0)
			]),
			K("footer", Sf, [
				a.value ? (W(), G("button", {
					key: 0,
					class: "ns-btn ns-btn--danger",
					disabled: c.value,
					onClick: x
				}, M(m.value ? "再点一次确认删除" : "删除这条加料"), 9, Cf)) : J("", !0),
				s[15] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn",
					disabled: c.value,
					onClick: g
				}, "取消", 8, wf),
				K("button", {
					class: "ns-btn ns-btn--primary",
					disabled: c.value || !n.value.draft.trim(),
					onClick: b
				}, M(a.value ? "保存修改" : "插入到这里"), 9, Tf)
			]),
			n.value.characterSetupOpen ? (W(), oa(Pd, {
				key: 0,
				controller: e.controller
			}, null, 8, ["controller"])) : J("", !0),
			p.value ? (W(), G("div", Ef, [K("div", Df, [
				s[16] ||= K("h4", null, "放弃未保存的内容？", -1),
				K("p", null, "当前加料内容还没有" + M(a.value ? "保存" : "插入") + "，关闭后会丢失。", 1),
				K("div", Of, [K("button", {
					class: "ns-btn",
					onClick: s[6] ||= (e) => p.value = !1
				}, "继续编辑"), K("button", {
					class: "ns-btn ns-btn--danger-solid",
					onClick: _
				}, "丢弃并关闭")])
			])])) : J("", !0)
		])]));
	}
}), [["__scopeId", "data-v-b9795ee3"]]), Af = { class: "ns-modal ns-settings" }, jf = { class: "ns-modal-head" }, Mf = { class: "ns-modal-body" }, Nf = { class: "ns-field-grid" }, Pf = { class: "ns-field" }, Ff = { class: "ns-field" }, If = { class: "ns-field" }, Lf = { class: "ns-field" }, Rf = { class: "ns-check-row" }, zf = { class: "ns-settings-section" }, Bf = { class: "ns-field-grid" }, Vf = { class: "ns-field" }, Hf = { class: "ns-field" }, Uf = { class: "ns-field" }, Wf = { class: "ns-check-row" }, Gf = { class: "ns-modal-foot" }, Kf = ["disabled"], qf = ["disabled"], Jf = ["disabled"], Yf = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "SettingsDialog",
	props: { controller: {} },
	setup(e) {
		let t = e, n = X(() => t.controller.state.settingsDraft), r = X(() => !!t.controller.state.busyLabel);
		return (t, i) => (W(), G("div", {
			class: "ns-modal-backdrop",
			onClick: i[13] ||= gs((t) => e.controller.cancelSettings(), ["self"])
		}, [K("div", Af, [
			K("header", jf, [i[14] ||= K("div", null, [K("h3", null, "加料设置"), K("p", { class: "ns-modal-sub" }, "上下文长度、当前预设、角色状态与提示词")], -1), K("button", {
				class: "ns-modal-close",
				"aria-label": "关闭",
				onClick: i[0] ||= (t) => e.controller.cancelSettings()
			}, "✕")]),
			K("div", Mf, [
				K("div", Nf, [
					K("label", Pf, [i[15] ||= K("span", { class: "ns-label" }, "前文取多少字", -1), B(K("input", {
						"onUpdate:modelValue": i[1] ||= (e) => n.value.contextBefore = e,
						class: "ns-input",
						type: "number",
						min: "200",
						max: "8000",
						step: "100"
					}, null, 512), [[
						Z,
						n.value.contextBefore,
						void 0,
						{ number: !0 }
					]])]),
					K("label", Ff, [i[16] ||= K("span", { class: "ns-label" }, "后文取多少字", -1), B(K("input", {
						"onUpdate:modelValue": i[2] ||= (e) => n.value.contextAfter = e,
						class: "ns-input",
						type: "number",
						min: "200",
						max: "8000",
						step: "100"
					}, null, 512), [[
						Z,
						n.value.contextAfter,
						void 0,
						{ number: !0 }
					]])]),
					K("label", If, [
						i[17] ||= K("span", { class: "ns-label" }, "回复长度上限（tokens）", -1),
						B(K("input", {
							"onUpdate:modelValue": i[3] ||= (e) => n.value.responseLength = e,
							class: "ns-input",
							type: "number",
							min: "0",
							max: "32000",
							step: "100"
						}, null, 512), [[
							Z,
							n.value.responseLength,
							void 0,
							{ number: !0 }
						]]),
						i[18] ||= K("span", { class: "ns-hint" }, "0 表示使用酒馆当前模型设置", -1)
					])
				]),
				i[30] ||= K("p", { class: "ns-hint" }, " 前文/后文取字用于「加料」，修改保存后立即生效；加料弹窗会按这里的字数显示实际发送的上下文。 ", -1),
				K("label", Lf, [
					i[19] ||= K("span", { class: "ns-label" }, "系统提示词", -1),
					B(K("textarea", {
						"onUpdate:modelValue": i[4] ||= (e) => n.value.systemPrompt = e,
						class: "ns-textarea",
						rows: "10",
						spellcheck: "false"
					}, null, 512), [[Z, n.value.systemPrompt]]),
					i[20] ||= K("span", { class: "ns-hint" }, "清空后保存会自动恢复为内置默认提示词。", -1)
				]),
				K("label", Rf, [B(K("input", {
					"onUpdate:modelValue": i[5] ||= (e) => n.value.applyCurrentPreset = e,
					type: "checkbox"
				}, null, 512), [[cs, n.value.applyCurrentPreset]]), i[21] ||= K("span", null, "调用 AI 时自动套用酒馆当前预设（聊天补全的提示词条目、文本补全的系统提示词）", -1)]),
				K("section", zf, [
					i[28] ||= K("h4", null, "角色状态", -1),
					K("div", Bf, [K("label", Vf, [
						i[22] ||= K("span", { class: "ns-label" }, "自动使用状态的最大章节间隔", -1),
						B(K("input", {
							"onUpdate:modelValue": i[6] ||= (e) => n.value.characterStateMaxGap = e,
							class: "ns-input",
							type: "number",
							min: "0",
							max: "999",
							step: "1"
						}, null, 512), [[
							Z,
							n.value.characterStateMaxGap,
							void 0,
							{ number: !0 }
						]]),
						i[23] ||= K("span", { class: "ns-hint" }, "最近状态与当前章节相差不超过这么多章时自动使用", -1)
					]), K("label", Hf, [
						i[24] ||= K("span", { class: "ns-label" }, "角色 AI 发送的原文上限（字）", -1),
						B(K("input", {
							"onUpdate:modelValue": i[7] ||= (e) => n.value.characterStateContextChars = e,
							class: "ns-input",
							type: "number",
							min: "2000",
							max: "60000",
							step: "1000"
						}, null, 512), [[
							Z,
							n.value.characterStateContextChars,
							void 0,
							{ number: !0 }
						]]),
						i[25] ||= K("span", { class: "ns-hint" }, "用于新建角色与建立状态；超出时保留当前章节、首次出场章节和最近章节的相关节选", -1)
					])]),
					K("label", Uf, [
						i[26] ||= K("span", { class: "ns-label" }, "角色状态提示词", -1),
						B(K("textarea", {
							"onUpdate:modelValue": i[8] ||= (e) => n.value.characterStateSystemPrompt = e,
							class: "ns-textarea",
							rows: "12",
							spellcheck: "false"
						}, null, 512), [[Z, n.value.characterStateSystemPrompt]]),
						i[27] ||= K("span", { class: "ns-hint" }, "只用于建立角色状态，不叠加酒馆聊天预设；清空保存后恢复默认。", -1)
					])
				]),
				K("label", Wf, [B(K("input", {
					"onUpdate:modelValue": i[9] ||= (e) => n.value.markInsertionsOnExport = e,
					type: "checkbox"
				}, null, 512), [[cs, n.value.markInsertionsOnExport]]), i[29] ||= K("span", null, "导出 TXT 时用【加料开始】/【加料结束】标记加料内容", -1)]),
				i[31] ||= K("p", { class: "ns-hint" }, "设置和小说数据都只保存在这台设备的酒馆扩展存储中。", -1)
			]),
			K("footer", Gf, [
				K("button", {
					class: "ns-btn",
					disabled: r.value,
					onClick: i[10] ||= (t) => e.controller.resetSettingsDraft()
				}, "恢复默认", 8, Kf),
				i[32] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn",
					disabled: r.value,
					onClick: i[11] ||= (t) => e.controller.cancelSettings()
				}, "取消", 8, qf),
				K("button", {
					class: "ns-btn ns-btn--primary",
					disabled: r.value,
					onClick: i[12] ||= (t) => e.controller.saveSettings()
				}, "保存", 8, Jf)
			])
		])]));
	}
}), [["__scopeId", "data-v-285fd553"]]), Xf = { class: "ns-modal ns-confirm" }, Zf = { class: "ns-modal-head" }, Qf = { class: "ns-modal-body" }, $f = { class: "ns-confirm-message" }, ep = { class: "ns-modal-foot" }, tp = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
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
			onClick: t[2] ||= gs((e) => r("cancel"), ["self"])
		}, [K("div", Xf, [
			K("header", Zf, [K("div", null, [K("h3", null, M(n.title), 1)])]),
			K("div", Qf, [K("p", $f, M(n.message), 1)]),
			K("footer", ep, [
				t[3] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn",
					onClick: t[0] ||= (e) => r("cancel")
				}, M(n.cancelLabel), 1),
				K("button", {
					class: j(["ns-btn", n.danger ? "ns-btn--danger-solid" : "ns-btn--primary"]),
					onClick: t[1] ||= (e) => r("confirm")
				}, M(n.confirmLabel), 3)
			])
		])]));
	}
}), [["__scopeId", "data-v-1f96d7ba"]]), np = { class: "ns-modal ns-character-manager" }, rp = { class: "ns-modal-head" }, ip = { class: "ns-modal-sub" }, ap = ["disabled"], op = { class: "ns-modal-body" }, sp = {
	key: 0,
	class: "ns-error"
}, cp = { class: "ns-cm-list-head" }, lp = { class: "ns-cm-meta" }, up = ["disabled"], dp = {
	key: 1,
	class: "ns-cm-empty"
}, fp = {
	key: 2,
	class: "ns-cm-cards"
}, pp = ["onClick"], mp = { class: "ns-cm-card-top" }, hp = { class: "ns-cm-name" }, gp = {
	key: 0,
	class: "ns-cm-role"
}, _p = {
	key: 0,
	class: "ns-cm-sub"
}, vp = {
	key: 1,
	class: "ns-cm-summary"
}, yp = { class: "ns-cm-meta" }, bp = { class: "ns-modal-foot" }, xp = ["disabled"], Sp = { class: "ns-modal-head" }, Cp = { class: "ns-cm-title-row" }, wp = { class: "ns-modal-sub" }, Tp = ["disabled"], Ep = { class: "ns-modal-body" }, Dp = {
	key: 0,
	class: "ns-cm-ai"
}, Op = { class: "ns-cm-field" }, kp = ["disabled"], Ap = ["value"], jp = { class: "ns-cm-ai-actions" }, Mp = ["disabled"], Np = ["disabled"], Pp = {
	key: 0,
	class: "ns-cm-ai-busy"
}, Fp = {
	key: 1,
	class: "ns-error"
}, Ip = {
	key: 2,
	class: "ns-cm-hint"
}, Lp = {
	key: 3,
	class: "ns-cm-candidates"
}, Rp = ["disabled", "onClick"], zp = { class: "ns-cm-candidate-head" }, Bp = {
	key: 0,
	class: "ns-cm-sub"
}, Vp = {
	key: 0,
	class: "ns-cm-sub"
}, Hp = {
	key: 4,
	class: "ns-cm-ai-state"
}, Up = { class: "ns-cm-hint" }, Wp = { class: "ns-cm-check" }, Gp = ["disabled"], Kp = {
	key: 1,
	class: "ns-error"
}, qp = { class: "ns-cm-grid" }, Jp = { class: "ns-cm-field" }, Yp = ["disabled"], Xp = { class: "ns-cm-field" }, Zp = ["disabled"], Qp = { class: "ns-cm-field" }, $p = ["disabled"], em = { class: "ns-cm-field" }, tm = ["disabled"], nm = { class: "ns-cm-field" }, rm = ["disabled"], im = { class: "ns-cm-field" }, am = ["disabled"], om = { class: "ns-cm-field" }, sm = ["disabled"], cm = { class: "ns-cm-field" }, lm = ["disabled"], um = { class: "ns-cm-field" }, dm = ["disabled"], fm = { class: "ns-cm-field" }, pm = ["disabled"], mm = { class: "ns-cm-field" }, hm = ["disabled"], gm = { class: "ns-cm-field" }, _m = ["disabled"], vm = { class: "ns-cm-field" }, ym = ["disabled"], bm = { class: "ns-cm-field" }, xm = ["disabled"], Sm = { class: "ns-cm-timeline" }, Cm = { class: "ns-cm-timeline-head" }, wm = ["disabled"], Tm = {
	key: 0,
	class: "ns-cm-hint"
}, Em = {
	key: 1,
	class: "ns-cm-hint"
}, Dm = {
	key: 2,
	class: "ns-cm-empty"
}, Om = {
	key: 3,
	class: "ns-cm-state-list"
}, km = { class: "ns-cm-state-head" }, Am = { class: "ns-cm-source" }, jm = { class: "ns-cm-state-note" }, Mm = { class: "ns-cm-state-summary" }, Nm = { class: "ns-cm-state-actions" }, Pm = ["disabled", "onClick"], Fm = ["disabled", "onClick"], Im = { class: "ns-modal-foot" }, Lm = ["disabled"], Rm = ["disabled"], zm = ["disabled"], Bm = { class: "ns-modal-head" }, Vm = { class: "ns-cm-title-row" }, Hm = { class: "ns-modal-sub" }, Um = ["disabled"], Wm = { class: "ns-modal-body" }, Gm = {
	key: 0,
	class: "ns-error"
}, Km = { class: "ns-cm-field" }, qm = ["disabled"], Jm = ["value"], Ym = { class: "ns-cm-field" }, Xm = ["disabled"], Zm = { class: "ns-cm-state-fields" }, Qm = { class: "ns-label" }, $m = [
	"onUpdate:modelValue",
	"placeholder",
	"disabled"
], eh = { class: "ns-modal-foot" }, th = ["disabled"], nh = ["disabled"], rh = {
	key: 3,
	class: "ns-cm-confirm"
}, ih = { class: "ns-cm-confirm-card" }, ah = { class: "ns-cm-confirm-actions" }, oh = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "CharacterManager",
	props: { controller: {} },
	setup(e) {
		let t = e, n = {
			status: "例：左臂受伤，正在躲避追查",
			location: "例：城北旧书铺二楼",
			identity: "伪装、真实身份揭露等变化",
			appearance: "失明、变身、衰老、伤痕等变化",
			outfit: "换装、伪装服饰、配饰变化",
			personality: "性格或心态变化",
			abilities: "能力、技能、限制的变化",
			knowledge: "已知关键信息，或误信的信息",
			goal: "当前目标与打算",
			relations: "与重要人物的当前关系",
			notes: "其他必须记住的信息（物品、承诺、秘密等）"
		}, r = /* @__PURE__ */ L("list"), i = /* @__PURE__ */ L(null), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(""), s = /* @__PURE__ */ L(""), c = /* @__PURE__ */ L(""), l = /* @__PURE__ */ L(null), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(""), p = /* @__PURE__ */ L(null), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(null), g = /* @__PURE__ */ L(!1), _ = /* @__PURE__ */ L(""), v = /* @__PURE__ */ L(""), y = /* @__PURE__ */ L(""), b = /* @__PURE__ */ L([]), x = /* @__PURE__ */ L(null), S = /* @__PURE__ */ L(!0), C = X(() => t.controller.state.activeNovel), w = X(() => C.value?.characters ?? []), T = X(() => !!t.controller.state.busyLabel), E = X(() => T.value || g.value), ee = X(() => !!a.value?.name.trim() && !E.value), D = X(() => !C.value || !i.value ? null : C.value.characters.find((e) => e.id === i.value) ?? null), O = X(() => !!a.value && ie() !== c.value), k = X(() => !!l.value && JSON.stringify(l.value) !== u.value), te = X(() => {
			let e = D.value, t = C.value;
			return !e || !t ? [] : _c(e, t).slice().reverse();
		});
		function ne(e) {
			return e.split(/[,，、\n;；]+/).map((e) => e.trim()).filter(Boolean);
		}
		function re(e) {
			return JSON.parse(JSON.stringify(e));
		}
		function ie() {
			return JSON.stringify({
				character: a.value,
				aliasesText: o.value,
				tagsText: s.value
			});
		}
		function A() {
			g.value = !1, _.value = "", v.value = "", b.value = [], x.value = null, S.value = !0;
			let e = C.value?.chapters ?? [], n = t.controller.state.activeChapterId;
			y.value = e.some((e) => e.id === n) ? n : e[e.length - 1]?.id ?? "";
		}
		function ae(e) {
			return e instanceof Error ? e.message : String(e);
		}
		function oe(e) {
			a.value = re(e), o.value = e.aliases.join("，"), s.value = e.tags.join("，"), i.value = e.id, c.value = ie();
		}
		function se() {
			f.value = "", p.value = null, m.value = !1, h.value = null;
		}
		function ce(e) {
			let t = C.value;
			if (!t || e.states.length === 0) return "尚无状态";
			let n = _c(e, t), r = n[n.length - 1];
			return `${e.states.length} 条状态 · 最近 ${r ? Oc(t, r.chapterId) : "未知章节"}`;
		}
		function le(e) {
			se(), A(), r.value = "character", oe(e);
		}
		function ue() {
			se(), r.value = "character", i.value = null, a.value = fc(), o.value = "", s.value = "", c.value = ie(), A();
		}
		function de() {
			se(), A(), r.value = "list", i.value = null, a.value = null, l.value = null, o.value = "", s.value = "";
		}
		function fe() {
			se(), r.value = "character", l.value = null, u.value = "", d.value = !1;
		}
		function pe() {
			let e = p.value;
			p.value = null, e === "state" ? fe() : e === "character" ? de() : e === "close" && (de(), t.controller.closeCharacterManager());
		}
		function j() {
			if (r.value === "state") {
				if (k.value) {
					p.value = "state";
					return;
				}
				fe();
				return;
			}
			if (O.value) {
				p.value = "character";
				return;
			}
			de();
		}
		function me() {
			if (!E.value) {
				if (r.value === "state" && k.value || r.value === "character" && O.value) {
					p.value = "close";
					return;
				}
				de(), t.controller.closeCharacterManager();
			}
		}
		async function he() {
			if (!(E.value || !y.value)) {
				g.value = !0, _.value = "", v.value = "", b.value = [], x.value = null;
				try {
					let e = await t.controller.identifyCharactersFromChapter(y.value);
					b.value = e, e.length === 0 && (v.value = "没有识别到角色库之外的新角色。可以填写名称/别名后直接生成档案，或换一个章节再试。");
				} catch (e) {
					_.value = ae(e);
				} finally {
					g.value = !1;
				}
			}
		}
		async function ge(e) {
			let n = a.value;
			if (!n || E.value || !y.value) return;
			let r = (e ?? n.name).trim();
			if (!r) {
				_.value = "请先填写角色名称，或点击“从本章识别角色”。";
				return;
			}
			g.value = !0, _.value = "", v.value = "";
			try {
				let e = await t.controller.generateCharacterProfile(y.value, r, ne(o.value));
				if (!e.found || !e.profile) {
					x.value = null, v.value = e.reason || "原文中没有找到这个角色。";
					return;
				}
				let i = e.profile;
				n.name = i.name, n.aliases = i.aliases, n.role = i.role, n.summary = i.summary, n.identity = i.identity, n.appearance = i.appearance, n.outfit = i.outfit, n.personality = i.personality, n.speechStyle = i.speechStyle, n.abilities = i.abilities, n.motivation = i.motivation, n.relations = i.relations, n.notes = i.notes, n.tags = i.tags, o.value = i.aliases.join("，"), s.value = i.tags.join("，"), b.value = [], Object.keys(e.stateOverrides).length > 0 ? (x.value = {
					chapterId: y.value,
					note: e.reason || "AI 生成角色时的初始状态",
					data: e.stateOverrides
				}, S.value = !0) : x.value = null, v.value = "AI 已生成角色档案，请检查后保存。", f.value = "";
			} catch (e) {
				_.value = ae(e);
			} finally {
				g.value = !1;
			}
		}
		async function _e(e) {
			let t = a.value;
			!t || E.value || (t.name = e.name, o.value = e.aliases.join("，"), b.value = [], await ge(e.name));
		}
		Mn(y, () => {
			b.value = [], x.value = null, S.value = !0, v.value = "", _.value = "";
		});
		async function ve() {
			let e = a.value;
			if (!e || E.value) return;
			let n = e.name.trim();
			if (!n) {
				f.value = "请填写角色名称。";
				return;
			}
			f.value = "";
			let r = {
				...e,
				name: n,
				aliases: ne(o.value).filter((e) => e !== n),
				tags: ne(s.value),
				states: D.value?.states ?? []
			};
			if (!D.value && x.value && S.value) {
				let e = x.value;
				if (C.value?.chapters.some((t) => t.id === e.chapterId)) {
					let t = Date.now();
					r.states = [...r.states, {
						id: Pc("cst"),
						chapterId: e.chapterId,
						anchor: null,
						source: "ai",
						note: e.note,
						data: e.data,
						createdAt: t,
						updatedAt: t
					}];
				}
			}
			if (!await t.controller.saveCharacter(r)) return;
			let i = C.value?.characters.find((e) => e.id === r.id);
			i && (oe(i), x.value = null, b.value = [], v.value = "", _.value = "");
		}
		async function ye() {
			if (!(!i.value || E.value)) {
				if (!m.value) {
					m.value = !0;
					return;
				}
				await t.controller.deleteCharacter(i.value) && de();
			}
		}
		function be() {
			let e = {};
			for (let t of $s) e[t] = "";
			return e;
		}
		function xe(e) {
			let t = be();
			for (let n of $s) t[n] = e.data[n] ?? "";
			return {
				id: e.id,
				chapterId: e.chapterId,
				anchor: e.anchor,
				source: e.source,
				note: e.note,
				createdAt: e.createdAt,
				updatedAt: e.updatedAt,
				data: t
			};
		}
		function Se() {
			if (O.value) {
				f.value = "请先保存角色档案，再编辑状态时间线。";
				return;
			}
			if (!D.value || !C.value) {
				f.value = "请先保存角色，再添加状态。";
				return;
			}
			se(), l.value = {
				id: "",
				chapterId: C.value.chapters.some((e) => e.id === t.controller.state.activeChapterId) ? t.controller.state.activeChapterId : C.value.chapters[C.value.chapters.length - 1]?.id ?? "",
				anchor: null,
				source: "manual",
				note: "",
				createdAt: Date.now(),
				updatedAt: Date.now(),
				data: be()
			}, u.value = JSON.stringify(l.value), d.value = !0, r.value = "state";
		}
		function Ce(e) {
			if (O.value) {
				f.value = "请先保存角色档案，再编辑状态时间线。";
				return;
			}
			se(), l.value = xe(e), u.value = JSON.stringify(l.value), d.value = !1, r.value = "state";
		}
		async function we() {
			let e = l.value, n = i.value;
			if (!e || !n) return;
			if (!e.chapterId) {
				f.value = "请选择状态所属章节。";
				return;
			}
			let r = {}, a = !1;
			for (let t of $s) {
				let n = e.data[t].trim();
				n && (r[t] = n, a = !0);
			}
			if (!a) {
				f.value = "至少填写一个发生变化的状态字段。留空表示继承上一状态或角色档案。";
				return;
			}
			f.value = "";
			let o = {
				id: e.id,
				chapterId: e.chapterId,
				anchor: e.anchor,
				source: e.source,
				note: e.note.trim(),
				data: r,
				createdAt: e.createdAt,
				updatedAt: Date.now()
			};
			if (!await t.controller.saveCharacterState(n, o)) return;
			let s = C.value?.characters.find((e) => e.id === n);
			s && oe(s), fe();
		}
		async function Te(e) {
			let n = i.value;
			if (!(!n || E.value)) {
				if (h.value !== e.id) {
					h.value = e.id;
					return;
				}
				if (await t.controller.deleteCharacterState(n, e.id)) {
					h.value = null;
					let e = C.value?.characters.find((e) => e.id === n);
					e && oe(e);
				}
			}
		}
		function N(e) {
			return e.note.trim() ? e.note.trim() : e.source === "ai" ? "AI 建立" : "手动建立";
		}
		return (e, t) => (W(), G("div", {
			class: "ns-modal-backdrop",
			onClick: gs(me, ["self"])
		}, [K("div", np, [r.value === "list" ? (W(), G(U, { key: 0 }, [
			K("header", rp, [K("div", null, [t[20] ||= K("h3", null, "角色库", -1), K("p", ip, "《" + M(C.value?.title) + "》 · 每本书独立角色库与状态时间线", 1)]), K("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: E.value,
				onClick: me
			}, "✕", 8, ap)]),
			K("div", op, [
				t[21] ||= K("p", { class: "ns-cm-hint" }, " 角色档案保存默认设定；状态时间线按章节记录变化（只保存变化的字段，互相继承），加料时会按章节使用对应状态。 ", -1),
				f.value ? (W(), G("p", sp, M(f.value), 1)) : J("", !0),
				K("div", cp, [K("span", lp, M(w.value.length) + " 个角色", 1), K("button", {
					class: "ns-btn ns-btn--small ns-btn--primary",
					disabled: E.value,
					onClick: ue
				}, " ＋ 新建角色 ", 8, up)]),
				w.value.length === 0 ? (W(), G("div", dp, " 还没有角色。新建角色后，可以在加料前选择它的历史状态，或让 AI 基于当前章节建立状态。 ")) : (W(), G("div", fp, [(W(!0), G(U, null, V(w.value, (e) => (W(), G("button", {
					key: e.id,
					class: "ns-cm-card",
					onClick: (t) => le(e)
				}, [
					K("div", mp, [K("strong", hp, M(e.name), 1), e.role ? (W(), G("span", gp, M(e.role), 1)) : J("", !0)]),
					e.aliases.length > 0 ? (W(), G("p", _p, " 别名：" + M(e.aliases.join("、")), 1)) : J("", !0),
					e.summary ? (W(), G("p", vp, M(e.summary), 1)) : J("", !0),
					K("span", yp, M(ce(e)), 1)
				], 8, pp))), 128))]))
			]),
			K("footer", bp, [t[22] ||= K("span", { class: "ns-spacer" }, null, -1), K("button", {
				class: "ns-btn",
				disabled: E.value,
				onClick: me
			}, "关闭", 8, xp)])
		], 64)) : r.value === "character" && a.value ? (W(), G(U, { key: 1 }, [
			K("header", Sp, [K("div", Cp, [K("button", {
				class: "ns-modal-close ns-cm-back",
				"aria-label": "返回角色列表",
				onClick: j
			}, "←"), K("div", null, [K("h3", null, M(D.value ? "编辑角色" : "新建角色"), 1), K("p", wp, M(D.value ? "档案与状态时间线" : "保存后可添加状态"), 1)])]), K("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: E.value,
				onClick: me
			}, "✕", 8, Tp)]),
			K("div", Ep, [
				D.value ? J("", !0) : (W(), G("section", Dp, [
					t[27] ||= K("div", { class: "ns-cm-ai-head" }, [K("h4", null, "AI 生成角色"), K("span", { class: "ns-cm-sub" }, "以所选章节为时间点")], -1),
					t[28] ||= K("p", { class: "ns-cm-hint" }, " 名称/别名已填写时，AI 只检索这个角色；名称为空时，可以先从本章识别候选。 发送内容为所选章节及之前与角色相关的章节节选；篇幅不够时优先保留所选章节、首次出场章节和最近出现的章节，章节标题线索会列出全部章名。 ", -1),
					K("label", Op, [t[23] ||= K("span", { class: "ns-label" }, "起始章节（初始状态记录在该章末尾）", -1), B(K("select", {
						"onUpdate:modelValue": t[0] ||= (e) => y.value = e,
						class: "ns-cm-input",
						disabled: E.value
					}, [(W(!0), G(U, null, V(C.value?.chapters ?? [], (e, t) => (W(), G("option", {
						key: e.id,
						value: e.id
					}, " 第 " + M(t + 1) + " 章《" + M(e.title) + "》 ", 9, Ap))), 128))], 8, kp), [[us, y.value]])]),
					K("div", jp, [K("button", {
						class: "ns-btn ns-btn--small",
						disabled: E.value,
						onClick: he
					}, "从本章识别角色", 8, Mp), K("button", {
						class: "ns-btn ns-btn--small ns-btn--primary",
						disabled: !ee.value,
						onClick: t[1] ||= (e) => ge()
					}, " 根据名称生成档案 ", 8, Np)]),
					g.value ? (W(), G("p", Pp, "AI 正在处理，请稍候…")) : J("", !0),
					_.value ? (W(), G("p", Fp, M(_.value), 1)) : J("", !0),
					v.value ? (W(), G("p", Ip, M(v.value), 1)) : J("", !0),
					b.value.length ? (W(), G("div", Lp, [t[24] ||= K("p", { class: "ns-cm-hint" }, "选择要创建的角色（会自动继续生成档案）：", -1), (W(!0), G(U, null, V(b.value, (e) => (W(), G("button", {
						key: e.name,
						class: "ns-cm-candidate",
						disabled: E.value,
						onClick: (t) => _e(e)
					}, [K("span", zp, [K("strong", null, M(e.name), 1), e.aliases.length ? (W(), G("span", Bp, "（" + M(e.aliases.join("、")) + "）", 1)) : J("", !0)]), e.reason ? (W(), G("span", Vp, M(e.reason), 1)) : J("", !0)], 8, Rp))), 128))])) : J("", !0),
					x.value ? (W(), G("div", Hp, [K("p", Up, [
						K("strong", null, "初始状态（" + M(C.value ? R(Oc)(C.value, x.value.chapterId) : "所选章节") + "）", 1),
						t[25] ||= K("br", null, null, -1),
						ma(" " + M(R(Dc)(x.value.data, 140)), 1)
					]), K("label", Wp, [B(K("input", {
						"onUpdate:modelValue": t[2] ||= (e) => S.value = e,
						type: "checkbox",
						disabled: E.value
					}, null, 8, Gp), [[cs, S.value]]), t[26] ||= K("span", null, "保存角色时同时创建该章节的初始状态", -1)])])) : J("", !0)
				])),
				f.value ? (W(), G("p", Kp, M(f.value), 1)) : J("", !0),
				t[44] ||= K("p", { class: "ns-cm-hint" }, " 档案是默认值；身份、外貌、衣着、性格、能力、关系等可以在状态时间线里按章节覆盖。 ", -1),
				K("div", qp, [
					K("label", Jp, [t[29] ||= K("span", { class: "ns-label" }, "名称 *", -1), B(K("input", {
						"onUpdate:modelValue": t[3] ||= (e) => a.value.name = e,
						class: "ns-cm-input",
						maxlength: "120",
						placeholder: "例如：林青",
						disabled: E.value
					}, null, 8, Yp), [[Z, a.value.name]])]),
					K("label", Xp, [t[30] ||= K("span", { class: "ns-label" }, "定位", -1), B(K("input", {
						"onUpdate:modelValue": t[4] ||= (e) => a.value.role = e,
						class: "ns-cm-input",
						maxlength: "80",
						placeholder: "主角 / 配角 / 反派…",
						disabled: E.value
					}, null, 8, Zp), [[Z, a.value.role]])]),
					K("label", Qp, [t[31] ||= K("span", { class: "ns-label" }, "别名 / 称呼", -1), B(K("input", {
						"onUpdate:modelValue": t[5] ||= (e) => o.value = e,
						class: "ns-cm-input",
						placeholder: "青儿、阿青（逗号或顿号分隔）",
						disabled: E.value
					}, null, 8, $p), [[Z, o.value]])]),
					K("label", em, [t[32] ||= K("span", { class: "ns-label" }, "标签", -1), B(K("input", {
						"onUpdate:modelValue": t[6] ||= (e) => s.value = e,
						class: "ns-cm-input",
						placeholder: "用逗号分隔",
						disabled: E.value
					}, null, 8, tm), [[Z, s.value]])])
				]),
				K("label", nm, [t[33] ||= K("span", { class: "ns-label" }, "摘要 / 一句话定位", -1), B(K("textarea", {
					"onUpdate:modelValue": t[7] ||= (e) => a.value.summary = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, rm), [[Z, a.value.summary]])]),
				K("label", im, [t[34] ||= K("span", { class: "ns-label" }, "身份 / 出身 / 所属", -1), B(K("textarea", {
					"onUpdate:modelValue": t[8] ||= (e) => a.value.identity = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, am), [[Z, a.value.identity]])]),
				K("label", om, [t[35] ||= K("span", { class: "ns-label" }, "默认外貌 / 体征", -1), B(K("textarea", {
					"onUpdate:modelValue": t[9] ||= (e) => a.value.appearance = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, sm), [[Z, a.value.appearance]])]),
				K("label", cm, [t[36] ||= K("span", { class: "ns-label" }, "默认衣着", -1), B(K("textarea", {
					"onUpdate:modelValue": t[10] ||= (e) => a.value.outfit = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, lm), [[Z, a.value.outfit]])]),
				K("label", um, [t[37] ||= K("span", { class: "ns-label" }, "性格 / 行为准则", -1), B(K("textarea", {
					"onUpdate:modelValue": t[11] ||= (e) => a.value.personality = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, dm), [[Z, a.value.personality]])]),
				K("label", fm, [t[38] ||= K("span", { class: "ns-label" }, "说话方式 / 口头禅", -1), B(K("textarea", {
					"onUpdate:modelValue": t[12] ||= (e) => a.value.speechStyle = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, pm), [[Z, a.value.speechStyle]])]),
				K("label", mm, [t[39] ||= K("span", { class: "ns-label" }, "能力 / 技能 / 弱点", -1), B(K("textarea", {
					"onUpdate:modelValue": t[13] ||= (e) => a.value.abilities = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, hm), [[Z, a.value.abilities]])]),
				K("label", gm, [t[40] ||= K("span", { class: "ns-label" }, "目标 / 动机 / 恐惧", -1), B(K("textarea", {
					"onUpdate:modelValue": t[14] ||= (e) => a.value.motivation = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, _m), [[Z, a.value.motivation]])]),
				K("label", vm, [t[41] ||= K("span", { class: "ns-label" }, "关系", -1), B(K("textarea", {
					"onUpdate:modelValue": t[15] ||= (e) => a.value.relations = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, ym), [[Z, a.value.relations]])]),
				K("label", bm, [t[42] ||= K("span", { class: "ns-label" }, "备注", -1), B(K("textarea", {
					"onUpdate:modelValue": t[16] ||= (e) => a.value.notes = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, xm), [[Z, a.value.notes]])]),
				K("section", Sm, [
					K("div", Cm, [K("div", null, [K("h4", null, "状态时间线（" + M(D.value?.states.length ?? 0) + "）", 1), t[43] ||= K("p", { class: "ns-cm-hint" }, " 状态只保存相对上一状态发生变化的字段；没有填写的字段继承上一状态或角色档案。 ", -1)]), K("button", {
						class: "ns-btn ns-btn--small",
						disabled: E.value || O.value || !D.value,
						onClick: Se
					}, " ＋ 添加状态 ", 8, wm)]),
					O.value ? (W(), G("p", Tm, "保存角色档案后才能修改状态时间线。")) : J("", !0),
					D.value ? te.value.length === 0 ? (W(), G("p", Dm, " 还没有状态。可以在加料时让 AI 建立，也可以手动添加。 ")) : (W(), G("div", Om, [(W(!0), G(U, null, V(te.value, (e) => (W(), G("div", {
						key: e.id,
						class: "ns-cm-state"
					}, [
						K("div", km, [K("strong", null, M(C.value ? R(Oc)(C.value, e.chapterId) : "未知章节"), 1), K("span", Am, M(e.source === "ai" ? "AI" : "手动"), 1)]),
						K("p", jm, M(N(e)), 1),
						K("p", Mm, M(R(Dc)(e.data, 100)), 1),
						K("div", Nm, [K("button", {
							class: "ns-btn ns-btn--small",
							disabled: E.value || O.value,
							onClick: (t) => Ce(e)
						}, " 编辑 ", 8, Pm), K("button", {
							class: "ns-btn ns-btn--small ns-btn--danger",
							disabled: E.value || O.value,
							onClick: (t) => Te(e)
						}, M(h.value === e.id ? "再点确认" : "删除"), 9, Fm)])
					]))), 128))])) : (W(), G("p", Em, "请先保存角色，再添加状态。"))
				])
			]),
			K("footer", Im, [
				D.value ? (W(), G("button", {
					key: 0,
					class: "ns-btn ns-btn--danger",
					disabled: E.value,
					onClick: ye
				}, M(m.value ? "再点确认删除" : "删除角色"), 9, Lm)) : J("", !0),
				t[45] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn",
					disabled: E.value,
					onClick: j
				}, "返回列表", 8, Rm),
				K("button", {
					class: "ns-btn ns-btn--primary",
					disabled: E.value,
					onClick: ve
				}, "保存角色", 8, zm)
			])
		], 64)) : r.value === "state" && l.value ? (W(), G(U, { key: 2 }, [
			K("header", Bm, [K("div", Vm, [K("button", {
				class: "ns-modal-close ns-cm-back",
				"aria-label": "返回角色",
				onClick: j
			}, "←"), K("div", null, [K("h3", null, M(d.value ? "添加角色状态" : "编辑角色状态"), 1), K("p", Hm, M(D.value?.name) + " · " + M(l.value.source === "ai" ? "AI 建立" : "手动建立"), 1)])]), K("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: E.value,
				onClick: me
			}, "✕", 8, Um)]),
			K("div", Wm, [
				f.value ? (W(), G("p", Gm, M(f.value), 1)) : J("", !0),
				K("label", Km, [t[46] ||= K("span", { class: "ns-label" }, "所属章节", -1), B(K("select", {
					"onUpdate:modelValue": t[17] ||= (e) => l.value.chapterId = e,
					class: "ns-cm-input",
					disabled: E.value
				}, [(W(!0), G(U, null, V(C.value?.chapters ?? [], (e, t) => (W(), G("option", {
					key: e.id,
					value: e.id
				}, " 第 " + M(t + 1) + " 章《" + M(e.title) + "》 ", 9, Jm))), 128))], 8, qm), [[us, l.value.chapterId]])]),
				K("label", Ym, [t[47] ||= K("span", { class: "ns-label" }, "说明 / 判断依据（可选）", -1), B(K("textarea", {
					"onUpdate:modelValue": t[18] ||= (e) => l.value.note = e,
					class: "ns-cm-textarea",
					rows: "2",
					placeholder: "为什么在这里记录这条状态",
					disabled: E.value
				}, null, 8, Xm), [[Z, l.value.note]])]),
				t[48] ||= K("p", { class: "ns-cm-hint" }, " 留空表示不改变（继承上一状态或角色档案）。每个填写的字段请写变化后的完整内容。 ", -1),
				K("div", Zm, [(W(!0), G(U, null, V(R($s), (e) => (W(), G("label", {
					key: e,
					class: "ns-cm-field"
				}, [K("span", Qm, M(R(ec)[e]), 1), B(K("textarea", {
					"onUpdate:modelValue": (t) => l.value.data[e] = t,
					class: "ns-cm-textarea",
					rows: "2",
					placeholder: n[e],
					disabled: E.value
				}, null, 8, $m), [[Z, l.value.data[e]]])]))), 128))])
			]),
			K("footer", eh, [
				t[49] ||= K("span", { class: "ns-spacer" }, null, -1),
				K("button", {
					class: "ns-btn",
					disabled: E.value,
					onClick: j
				}, "取消", 8, th),
				K("button", {
					class: "ns-btn ns-btn--primary",
					disabled: E.value,
					onClick: we
				}, "保存状态", 8, nh)
			])
		], 64)) : J("", !0), p.value ? (W(), G("div", rh, [K("div", ih, [
			t[50] ||= K("h4", null, "放弃未保存的更改？", -1),
			t[51] ||= K("p", null, "当前角色档案或状态还没有保存，丢弃后无法恢复。", -1),
			K("div", ah, [K("button", {
				class: "ns-btn",
				onClick: t[19] ||= (e) => p.value = null
			}, "继续编辑"), K("button", {
				class: "ns-btn ns-btn--danger-solid",
				onClick: pe
			}, "丢弃")])
		])])) : J("", !0)])]));
	}
}), [["__scopeId", "data-v-af179d36"]]), sh = { class: "ns-view" }, ch = {
	key: 0,
	class: "ns-center"
}, lh = {
	key: 1,
	class: "ns-init-error"
}, uh = {
	key: 8,
	class: "ns-busy-overlay"
}, dh = { class: "ns-busy-pill" }, fh = [{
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
	component: /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
		__name: "NovelSpiceView",
		props: { controller: {} },
		setup(e) {
			let t = e, n = X(() => {
				let e = t.controller.state.pendingDataImport;
				return e ? `将导入 ${e.novelCount} 本小说${e.hasSettings ? "及插件设置" : ""}。同 ID 的小说会被覆盖，其余保持不变。` : "";
			});
			return (t, r) => (W(), G("div", sh, [
				!e.controller.state.ready && !e.controller.state.initError ? (W(), G("div", ch, " 正在加载书架… ")) : e.controller.state.initError ? (W(), G("div", lh, [
					r[6] ||= K("h3", null, "本地存储不可用", -1),
					K("p", null, M(e.controller.state.initError), 1),
					r[7] ||= K("p", { class: "ns-muted" }, "请确认在 TauriTavern 中运行，并且酒馆版本支持扩展持久化存储。", -1),
					K("button", {
						class: "ns-btn ns-btn--primary",
						onClick: r[0] ||= (t) => e.controller.dismissInitError()
					}, "知道了")
				])) : (W(), G(U, { key: 2 }, [e.controller.state.view === "shelf" ? (W(), oa(Eu, {
					key: 0,
					controller: e.controller
				}, null, 8, ["controller"])) : (W(), oa(ed, {
					key: 1,
					controller: e.controller
				}, null, 8, ["controller"]))], 64)),
				e.controller.state.dialog ? (W(), oa(kf, {
					key: 3,
					controller: e.controller
				}, null, 8, ["controller"])) : J("", !0),
				e.controller.state.settingsDraft ? (W(), oa(Yf, {
					key: 4,
					controller: e.controller
				}, null, 8, ["controller"])) : J("", !0),
				e.controller.state.characterManagerOpen ? (W(), oa(oh, {
					key: 5,
					controller: e.controller
				}, null, 8, ["controller"])) : J("", !0),
				e.controller.state.pendingDeleteNovel ? (W(), oa(tp, {
					key: 6,
					title: "删除小说",
					message: `确定删除《${e.controller.state.pendingDeleteNovel.title}》吗？其中的加料也会一起删除，且无法恢复。`,
					"confirm-label": "删除",
					danger: "",
					onConfirm: r[1] ||= (t) => e.controller.confirmDeleteNovel(),
					onCancel: r[2] ||= (t) => e.controller.cancelDeleteNovel()
				}, null, 8, ["message"])) : J("", !0),
				e.controller.state.pendingDataImport ? (W(), oa(tp, {
					key: 7,
					title: "导入插件数据",
					message: n.value,
					"confirm-label": "开始导入",
					onConfirm: r[3] ||= (t) => e.controller.confirmDataImport(),
					onCancel: r[4] ||= (t) => e.controller.cancelDataImport()
				}, null, 8, ["message"])) : J("", !0),
				e.controller.state.busyLabel ? (W(), G("div", uh, [K("div", dh, M(e.controller.state.busyLabel), 1)])) : J("", !0),
				q(no, { name: "ns-toast" }, {
					default: En(() => [e.controller.state.toast ? (W(), G("button", {
						key: 0,
						class: j(["ns-toast", `ns-toast--${e.controller.state.toast.tone}`]),
						onClick: r[5] ||= (t) => e.controller.clearToast()
					}, M(e.controller.state.toast.text), 3)) : J("", !0)]),
					_: 1
				})
			]));
		}
	}), [["__scopeId", "data-v-78b375c8"]]),
	createController(e) {
		return pu(e);
	}
}];
//#endregion
//#region src/features/catalog.ts
function ph(e) {
	return e.slice().sort((e, t) => e.order - t.order);
}
function mh(e) {
	return ph(fh).filter((t) => e.supportsAll(t.capabilities));
}
//#endregion
//#region src/features/registry.ts
function hh(e) {
	let t = /* @__PURE__ */ Pt(mh(e.host).map((t) => ({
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
function gh(e, t) {
	let n = /* @__PURE__ */ Pt({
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
var _h = ["night", "day"], vh = "night", yh = "ttce:settings";
function bh() {
	return {
		enabled: !0,
		enabledFeatures: {},
		bubblePosition: null,
		activeTab: "settings",
		appearanceMode: vh,
		customBubbleIcon: null,
		customBubbleBgTransparent: !1
	};
}
function xh() {
	let e = localStorage.getItem(yh);
	if (!e) return bh();
	try {
		let t = JSON.parse(e);
		return {
			...bh(),
			...t,
			appearanceMode: t.appearanceMode === "day" ? "day" : vh,
			customBubbleIcon: t.customBubbleIcon ?? null,
			customBubbleBgTransparent: !!t.customBubbleBgTransparent
		};
	} catch {
		return bh();
	}
}
function Sh(e) {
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
function Ch() {
	let e = /* @__PURE__ */ Pt(xh()), t = /* @__PURE__ */ new Set(), n = () => {
		localStorage.setItem(yh, JSON.stringify(Sh(e)));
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
var wh = {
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
}, Th = { "zh-Hans": wh };
function Eh() {
	return "zh-Hans";
}
function Dh(e = Eh()) {
	let t = Th[e];
	return {
		locale: e,
		t(e, n) {
			let r = t[e];
			if (n) for (let [e, t] of Object.entries(n)) r = r.replace(`{${e}}`, String(t));
			return r;
		}
	};
}
var Oh = Symbol("i18n"), kh = 768;
function Ah(e = 0, t = 0, n = 0, r = 0) {
	return {
		top: Math.max(0, e),
		right: Math.max(0, t),
		bottom: Math.max(0, n),
		left: Math.max(0, r)
	};
}
function jh(e = 0, t = 0, n = 0, r = 0) {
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
function Mh(e, t, n, r, i) {
	e.left = Math.max(0, t), e.top = Math.max(0, n), e.width = Math.max(0, r), e.height = Math.max(0, i), e.right = e.left + e.width, e.bottom = e.top + e.height;
}
function Nh(e, t) {
	let n = t.safeInsets ?? Ah();
	e.safeInsets.top = n.top, e.safeInsets.right = n.right, e.safeInsets.bottom = n.bottom, e.safeInsets.left = n.left;
	let r = t.viewport ?? jh();
	Mh(e.viewportFrame, r.left, r.top, r.width, r.height);
	let i = t.safeFrame ?? jh();
	Mh(e.safeFrame, i.left, i.top, i.width, i.height), e.compact = e.safeFrame.width <= kh;
}
async function Ph(e) {
	let t = /* @__PURE__ */ Pt({
		compact: !1,
		safeInsets: Ah(),
		viewportFrame: jh(),
		safeFrame: jh()
	}), n = null, r = !1, i = () => {
		if (r) throw Error("Layout store is disposed.");
		Nh(t, e.snapshot());
	};
	return i(), n = await e.subscribe((e) => {
		r || Nh(t, e);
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
async function Fh(e, t = {}) {
	let n = t.settings ?? Ch(), r = t.i18n ?? Dh();
	if (!e.api.layout) throw Error("Host layout API is unavailable.");
	let i = await Ph(e.api.layout), a = Os(), o = {
		host: e,
		settings: n,
		shell: gh(n, a),
		layout: i,
		bubbleBus: a,
		i18n: r
	}, s = hh(o);
	return await s.activateEnabledFeatures(), {
		...o,
		registry: s
	};
}
//#endregion
//#region src/host/api.ts
function Ih() {
	return window.__TAURITAVERN__?.api ?? null;
}
async function Lh() {
	let e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
	e && await e;
}
//#endregion
//#region src/host/client.ts
function Rh() {
	try {
		return window.SillyTavern?.getContext?.() ?? null;
	} catch {
		return null;
	}
}
function zh() {
	return typeof Rh()?.generateRaw == "function";
}
function Bh(e) {
	let t = /* @__PURE__ */ new Set();
	return e.layout && t.add("layout"), e.extension?.store && t.add("extension.store"), zh() && t.add("ai"), t;
}
var Vh = "chatHistory", Hh = 100001, Uh = 1e5;
function Wh(e) {
	return e === "user" || e === "assistant" ? e : "system";
}
function Gh(e) {
	if (!Array.isArray(e)) return [];
	let t = e.filter((e) => typeof e == "object" && !!e), n = (e) => t.find((t) => Number(t.character_id) === e), r = n(Hh) ?? n(Uh) ?? t[0];
	return Array.isArray(r?.order) ? r.order.filter((e) => typeof e == "object" && !!e) : [];
}
function Kh(e) {
	let t = e.chatCompletionSettings, n = [];
	if (t) {
		let e = Array.isArray(t.prompts) ? t.prompts : [], r = /* @__PURE__ */ new Map();
		for (let t of e) t && typeof t.identifier == "string" && r.set(t.identifier, t);
		for (let e of Gh(t.prompt_order)) {
			if (typeof e.identifier != "string") continue;
			if (e.identifier === Vh) {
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
				role: Wh(t.role),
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
function qh(e = Ih()) {
	if (!e) throw Error("TauriTavern host API is unavailable.");
	let t = Bh(e);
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
			return zh();
		},
		getCurrentPresetSnapshot() {
			let e = Rh();
			return e ? Kh(e) : null;
		},
		async generateText({ systemPrompt: e, prompt: t, responseLength: n }) {
			let r = Rh(), i = r?.generateRaw;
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
var Jh = { class: "cropper-root" }, Yh = ["data-ttce-appearance"], Xh = { class: "cropper-header" }, Zh = { class: "canvas-container" }, Qh = { class: "controls" }, $h = [
	"min",
	"max",
	"value"
], eg = { class: "cropper-footer" }, tg = 300, ng = 240, rg = 128, ig = 10, ag = 10, og = .05, sg = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "ImageCropper",
	props: {
		imageUrl: {},
		i18n: {},
		appearanceMode: {}
	},
	emits: ["crop", "cancel"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ L(null), a = new Image(), o = /* @__PURE__ */ L(1), s = /* @__PURE__ */ L(1), c = /* @__PURE__ */ L({
			x: 0,
			y: 0
		}), l = !1, u = {
			x: 0,
			y: 0
		}, d = 0, f = 0, p = null, m = X(() => Math.max(s.value, ag)), h = (e, t, n) => Math.min(n, Math.max(t, e)), g = () => {
			if (!d || !f) return;
			o.value = h(o.value, s.value, m.value);
			let e = Math.max(0, (d * o.value - ng) / 2), t = Math.max(0, (f * o.value - ng) / 2);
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
				t.width = ig * 2, t.height = ig * 2;
				let n = t.getContext("2d");
				if (!n) throw Error("Canvas 2D context is unavailable.");
				if (n.fillStyle = "#ffffff", n.fillRect(0, 0, t.width, t.height), n.fillStyle = "#cccccc", n.fillRect(0, 0, ig, ig), n.fillRect(ig, ig, ig, ig), p = e.createPattern(t, "repeat"), !p) throw Error("Canvas checker pattern is unavailable.");
			}
			return p;
		}, b = () => {
			let e = i.value;
			if (!e) return;
			let t = e.getContext("2d");
			if (!t) throw Error("Canvas 2D context is unavailable.");
			t.clearRect(0, 0, tg, tg), t.fillStyle = y(t), t.fillRect(0, 0, tg, tg), t.save(), t.translate(tg / 2, tg / 2), t.translate(c.value.x, c.value.y), t.scale(o.value, o.value), t.drawImage(a, -d / 2, -f / 2, d, f), t.restore(), t.fillStyle = "rgba(0, 0, 0, 0.6)", t.beginPath(), t.rect(0, 0, tg, tg), t.arc(tg / 2, tg / 2, ng / 2, 0, Math.PI * 2, !0), t.fill(), t.strokeStyle = "#fff", t.lineWidth = 2, t.beginPath(), t.arc(tg / 2, tg / 2, ng / 2, 0, Math.PI * 2), t.stroke();
		}, x = () => {
			a.src = n.imageUrl, a.onload = () => {
				d = a.naturalWidth, f = a.naturalHeight;
				let e = ng / d, t = ng / f;
				s.value = Math.max(e, t), o.value = s.value, c.value = {
					x: 0,
					y: 0
				}, b();
			};
		};
		Mn(() => n.imageUrl, x), Tr(() => {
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
		}, ee = (e) => {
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
		}, D = (e) => {
			if (S.delete(e.pointerId), S.size < 2 && (C = 0), S.size === 1) {
				l = !0;
				let e = Array.from(S.values())[0];
				u = {
					x: e.x,
					y: e.y
				};
			} else S.size === 0 && (l = !1);
			e.target.releasePointerCapture(e.pointerId);
		}, O = (e) => {
			let t = e.deltaY < 0 ? 1 + og : 1 / (1 + og);
			_(o.value * t);
		}, k = (e) => {
			_(Number(e.target.value));
		}, te = () => {
			let e = document.createElement("canvas");
			e.width = rg, e.height = rg;
			let t = e.getContext("2d");
			if (!t) throw Error("Canvas 2D context is unavailable.");
			t.save(), t.translate(e.width / 2, e.height / 2);
			let n = e.width / ng;
			t.translate(c.value.x * n, c.value.y * n), t.scale(o.value * n, o.value * n), t.drawImage(a, -d / 2, -f / 2, d, f), t.restore(), r("crop", e.toDataURL("image/png"));
		};
		return (e, t) => (W(), oa(Kn, { to: "body" }, [K("div", Jh, [K("div", {
			class: "cropper-overlay",
			onClick: t[0] ||= (e) => r("cancel")
		}), K("div", {
			class: "cropper-modal ttce-theme-root",
			"data-ttce-appearance": n.appearanceMode
		}, [
			K("header", Xh, [K("h3", null, M(n.i18n.t("settings.uploadIcon")), 1), K("button", {
				class: "btn-close",
				onClick: t[1] ||= (e) => r("cancel")
			}, "×")]),
			K("div", Zh, [K("canvas", {
				ref_key: "canvasRef",
				ref: i,
				width: tg,
				height: tg,
				onPointerdown: E,
				onPointermove: ee,
				onPointerup: D,
				onPointercancel: D,
				onWheel: gs(O, ["prevent"])
			}, null, 544)]),
			K("div", Qh, [
				t[3] ||= K("span", { class: "icon" }, "🔍-", -1),
				K("input", {
					type: "range",
					min: s.value,
					max: m.value,
					step: "0.01",
					value: o.value,
					class: "scale-slider",
					onInput: k
				}, null, 40, $h),
				t[4] ||= K("span", { class: "icon" }, "🔍+", -1)
			]),
			K("footer", eg, [K("button", {
				class: "btn-cancel",
				onClick: t[2] ||= (e) => r("cancel")
			}, M(n.i18n.t("common.close")), 1), K("button", {
				class: "btn-confirm",
				onClick: te
			}, M(n.i18n.t("common.apply")), 1)])
		], 8, Yh)])]));
	}
}), [["__scopeId", "data-v-ca8f9252"]]), cg = { class: "settings-pane" }, lg = { class: "settings-header" }, ug = { class: "settings-title" }, dg = { class: "settings-description" }, fg = { class: "settings-card settings-card-master" }, pg = { class: "settings-card-copy" }, mg = ["checked"], hg = { class: "settings-group" }, gg = { class: "settings-group-header" }, _g = { class: "settings-card appearance-card" }, vg = { class: "settings-card-copy" }, yg = ["aria-label"], bg = ["onClick"], xg = { class: "settings-card appearance-card" }, Sg = { class: "settings-card-copy" }, Cg = { class: "custom-icon-actions appearance-toggle" }, wg = {
	key: 0,
	class: "settings-card"
}, Tg = { class: "settings-card-copy" }, Eg = ["checked"], Dg = { class: "settings-groups" }, Og = { class: "settings-group-header" }, kg = { class: "settings-list" }, Ag = { class: "settings-card-copy" }, jg = ["checked", "onChange"], Mg = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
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
		})).filter((e) => e.features.length > 0)), l = X(() => _h.map((e) => ({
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
		}, p = /* @__PURE__ */ L(null), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(""), g = (e) => {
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
		return (e, t) => (W(), G("div", cg, [
			K("div", lg, [K("h2", ug, M(n.title), 1), K("p", dg, M(n.description), 1)]),
			K("label", fg, [K("div", pg, [K("strong", null, M(i.value("settings.enableRuntime")), 1), K("span", null, M(i.value("settings.enableRuntimeDesc")), 1)]), K("input", {
				type: "checkbox",
				class: "settings-toggle",
				checked: n.extensionEnabled,
				onChange: u
			}, null, 40, mg)]),
			K("section", hg, [
				K("header", gg, [K("h3", null, M(i.value("settings.appearance")), 1)]),
				K("div", _g, [K("div", vg, [K("strong", null, M(i.value("settings.appearance")), 1), K("span", null, M(i.value("settings.appearanceDesc")), 1)]), K("div", {
					class: "appearance-toggle",
					role: "group",
					"aria-label": i.value("settings.appearance")
				}, [(W(!0), G(U, null, V(l.value, (e) => (W(), G("button", {
					key: e.value,
					type: "button",
					class: j(["appearance-option", { active: n.appearanceMode === e.value }]),
					onClick: (t) => d(e.value)
				}, M(i.value(e.labelKey)), 11, bg))), 128))], 8, yg)]),
				K("div", xg, [K("div", Sg, [K("strong", null, M(i.value("settings.customIcon")), 1), K("span", null, M(i.value("settings.customIconDesc")), 1)]), K("div", Cg, [
					K("button", {
						type: "button",
						class: "appearance-option active",
						onClick: b
					}, M(i.value("settings.uploadIcon")), 1),
					n.customBubbleIcon ? (W(), G("button", {
						key: 0,
						type: "button",
						class: "appearance-option",
						onClick: x
					}, M(i.value("settings.removeIcon")), 1)) : J("", !0),
					K("input", {
						type: "file",
						ref_key: "fileInputRef",
						ref: p,
						accept: "image/*",
						style: { display: "none" },
						onChange: g
					}, null, 544)
				])]),
				n.customBubbleIcon ? (W(), G("label", wg, [K("div", Tg, [K("strong", null, M(i.value("settings.transparentBg")), 1), K("span", null, M(i.value("settings.transparentBgDesc")), 1)]), K("input", {
					type: "checkbox",
					class: "settings-toggle",
					checked: n.customBubbleBgTransparent,
					onChange: y
				}, null, 40, Eg)])) : J("", !0)
			]),
			K("div", Dg, [(W(!0), G(U, null, V(c.value, (e) => (W(), G("section", {
				key: e.area,
				class: "settings-group"
			}, [K("header", Og, [K("h3", null, M(e.label), 1), K("span", null, M(i.value("settings.featureCount", { n: e.features.length })), 1)]), K("div", kg, [(W(!0), G(U, null, V(e.features, (e) => (W(), G("label", {
				key: e.id,
				class: "settings-card"
			}, [K("div", Ag, [K("strong", null, M(i.value(e.titleKey)), 1), K("span", null, M(i.value(e.descriptionKey)), 1)]), K("input", {
				type: "checkbox",
				class: "settings-toggle",
				checked: e.enabled,
				onChange: (t) => f(e.id, t)
			}, null, 40, jg)]))), 128))])]))), 128))]),
			m.value ? (W(), oa(sg, {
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
}), [["__scopeId", "data-v-724d1fff"]]), Ng = { class: "inline-drawer wide100p ttce-settings-drawer" }, Pg = { class: "inline-drawer-content" }, Fg = ["data-ttce-appearance"], Ig = /* @__PURE__ */ Ws(/* @__PURE__ */ ur({
	__name: "ExtensionsPagePanel",
	props: {
		settings: {},
		features: {},
		setFeatureEnabled: { type: Function }
	},
	setup(e) {
		let t = e, n = Dh(), r = n.t.bind(n), i = X(() => t.features.map((e) => ({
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
		return (e, u) => (W(), G("div", Ng, [u[1] ||= K("div", { class: "inline-drawer-toggle inline-drawer-header" }, [K("div", { class: "ttce-settings-header" }, [K("i", { class: "fa-solid fa-code" }), K("b", null, "TauriTavern Creator Extension")]), K("div", { class: "inline-drawer-icon fa-solid fa-circle-chevron-down down" })], -1), K("div", Pg, [K("div", {
			class: "ttce-theme-root ttce-settings-surface",
			"data-ttce-appearance": t.settings.state.appearanceMode
		}, [q(Mg, {
			title: R(r)("settings.title"),
			description: R(r)("settings.description"),
			"extension-enabled": t.settings.state.enabled,
			"appearance-mode": t.settings.state.appearanceMode,
			"custom-bubble-icon": t.settings.state.customBubbleIcon,
			"custom-bubble-bg-transparent": t.settings.state.customBubbleBgTransparent,
			features: i.value,
			i18n: R(n),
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
		])], 8, Fg)])]));
	}
}), [["__scopeId", "data-v-cb9fd26e"]]), Lg = "tauritavern-creator-extension-root", Rg = "tauritavern-creator-extension-settings-root", zg = "ttce-theme-root", Bg = null, Vg = null, Hg = null, Ug = null, Wg = null, Gg = null, Kg = null, qg = null, Jg = [], Yg = null, Xg = Promise.resolve();
function Zg() {
	return document.readyState === "loading" ? new Promise((e) => {
		document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
	}) : Promise.resolve();
}
function Qg(e, t, n) {
	document.getElementById(e)?.remove();
	let r = document.createElement("div");
	return r.id = e, r.className = n, t.appendChild(r), r;
}
function $g() {
	return document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
}
function e_() {
	!Vg || !Kg || (Vg.dataset.ttceAppearance = Kg.state.appearanceMode);
}
async function t_() {
	if (Bg || !Gg || !Kg || !Kg.state.enabled) return;
	let e = await Fh(Gg, {
		settings: Kg,
		i18n: qg
	});
	if (!Kg.state.enabled) {
		try {
			await e.registry.deactivateAllFeatures();
		} finally {
			await e.layout.dispose();
		}
		return;
	}
	Wg = e, Vg = Qg(Lg, document.body, zg), e_(), Bg = Ss(Zs), Bg.provide(Ts, e), Bg.provide(Oh, e.i18n), Bg.mount(Vg);
}
async function n_() {
	let e = Wg;
	if (Wg = null, e) try {
		await e.registry.deactivateAllFeatures();
	} finally {
		await e.layout.dispose();
	}
	Bg?.unmount(), Bg = null, Vg?.remove(), Vg = null;
}
async function r_() {
	if (Kg) {
		if (Kg.state.enabled) {
			await t_(), e_();
			return;
		}
		await n_();
	}
}
function i_() {
	return Xg = Xg.catch((e) => {
		console.error("[TauriTavern Creator Extension] Runtime lifecycle sync failed.", e);
	}).then(() => r_()), Xg;
}
function a_() {
	if (Hg || !Kg) return;
	let e = $g();
	if (!e) {
		console.warn("[TauriTavern Creator Extension] Extensions settings container is unavailable.");
		return;
	}
	Ug = Qg(Rg, e, "extension_container");
	let t = qg ?? Dh();
	Hg = Ss(Ig, {
		settings: Kg,
		features: Jg,
		setFeatureEnabled: async (e, t) => {
			if (Wg) {
				await Wg.registry.setFeatureEnabled(e, t);
				return;
			}
			Kg?.setFeatureEnabled(e, t);
		}
	}), Hg.provide(Oh, t), Hg.mount(Ug);
}
function o_() {
	Hg?.unmount(), Hg = null, Ug?.remove(), Ug = null;
}
function s_() {
	Yg?.(), Yg = null, Xg.finally(() => {
		n_(), o_();
	});
}
async function c_() {
	await Zg(), await Lh();
	let e = Ih();
	if (!e) {
		console.error("[TauriTavern Creator Extension] Host API is unavailable.");
		return;
	}
	Gg = qh(e), Kg = Ch(), qg = Dh(), Jg = mh(Gg), a_(), Yg = Kg.subscribe(() => {
		i_();
	}), await i_(), window.addEventListener("pagehide", s_, { once: !0 });
}
c_();
//#endregion

//# sourceMappingURL=index.js.map