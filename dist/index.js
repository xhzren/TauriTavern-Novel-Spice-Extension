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
}, D = /-\w/g, O = E((e) => e.replace(D, (e) => e.slice(1).toUpperCase())), k = /\B([A-Z])/g, A = E((e) => e.replace(k, "-$1").toLowerCase()), j = E((e) => e.charAt(0).toUpperCase() + e.slice(1)), M = E((e) => e ? `on${j(e)}` : ""), N = (e, t) => !Object.is(e, t), ee = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, P = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, te = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ne = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, re, ie = () => re ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function F(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? ce(r) : F(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	} else if (g(e) || v(e)) return e;
}
var ae = /;(?![^(]*\))/g, oe = /:([^]+)/, se = /\/\*[^]*?\*\//g;
function ce(e) {
	let t = {};
	return e.replace(se, "").split(ae).forEach((e) => {
		if (e) {
			let n = e.split(oe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function I(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = I(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var le = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ue = /* @__PURE__ */ e(le);
le + "";
function de(e) {
	return !!e || e === "";
}
function fe(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = pe(e[r], t[r]);
	return n;
}
function pe(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = _(e), r = _(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? fe(e, t) : !1;
	if (n = v(e), r = v(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !pe(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function me(e, t) {
	return e.findIndex((e) => pe(e, t));
}
var he = (e) => !!(e && e.__v_isRef === !0), L = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? he(e) ? L(e.value) : JSON.stringify(e, ge, 2) : String(e), ge = (e, t) => he(t) ? ge(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[_e(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => _e(e)) } : _(t) ? _e(t) : v(t) && !d(t) && !C(t) ? String(t) : t, _e = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, ve, ye = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = ve, !e && ve && (this.index = (ve.scopes ||= []).push(this) - 1);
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
			let t = ve;
			try {
				return ve = this, e();
			} finally {
				ve = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = ve, ve = this);
	}
	off() {
		this._on > 0 && --this._on === 0 && (ve = this.prevScope, this.prevScope = void 0);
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
function be() {
	return ve;
}
var R, xe = /* @__PURE__ */ new WeakSet(), Se = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ve && ve.active && ve.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, xe.has(this) && (xe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ee(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, ze(this), ke(this);
		let e = R, t = Fe;
		R = this, Fe = !0;
		try {
			return this.fn();
		} finally {
			Ae(this), R = e, Fe = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ne(e);
			this.deps = this.depsTail = void 0, ze(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? xe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		je(this) && this.run();
	}
	get dirty() {
		return je(this);
	}
}, Ce = 0, we, Te;
function Ee(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Te, Te = e;
		return;
	}
	e.next = we, we = e;
}
function De() {
	Ce++;
}
function Oe() {
	if (--Ce > 0) return;
	if (Te) {
		let e = Te;
		for (Te = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; we;) {
		let t = we;
		for (we = void 0; t;) {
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
function ke(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ae(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ne(r), Pe(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function je(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Me(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Me(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Be) || (e.globalVersion = Be, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !je(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = R, r = Fe;
	R = e, Fe = !0;
	try {
		ke(e);
		let n = e.fn(e._value);
		(t.version === 0 || N(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		R = n, Fe = r, Ae(e), e.flags &= -3;
	}
}
function Ne(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ne(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Pe(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Fe = !0, Ie = [];
function Le() {
	Ie.push(Fe), Fe = !1;
}
function Re() {
	let e = Ie.pop();
	Fe = e === void 0 ? !0 : e;
}
function ze(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = R;
		R = void 0;
		try {
			t();
		} finally {
			R = e;
		}
	}
}
var Be = 0, Ve = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, He = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!R || !Fe || R === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== R) t = this.activeLink = new Ve(R, this), R.deps ? (t.prevDep = R.depsTail, R.depsTail.nextDep = t, R.depsTail = t) : R.deps = R.depsTail = t, Ue(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = R.depsTail, t.nextDep = void 0, R.depsTail.nextDep = t, R.depsTail = t, R.deps === t && (R.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Be++, this.notify(e);
	}
	notify(e) {
		De();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Oe();
		}
	}
};
function Ue(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ue(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var We = /* @__PURE__ */ new WeakMap(), Ge = /* @__PURE__ */ Symbol(""), Ke = /* @__PURE__ */ Symbol(""), qe = /* @__PURE__ */ Symbol("");
function Je(e, t, n) {
	if (Fe && R) {
		let t = We.get(e);
		t || We.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new He()), r.map = t, r.key = n), r.track();
	}
}
function Ye(e, t, n, r, i, a) {
	let o = We.get(e);
	if (!o) {
		Be++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (De(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === qe || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(qe)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Ge)), f(e) && s(o.get(Ke)));
				break;
			case "delete":
				i || (s(o.get(Ge)), f(e) && s(o.get(Ke)));
				break;
			case "set":
				f(e) && s(o.get(Ge));
				break;
		}
	}
	Oe();
}
function Xe(e) {
	let t = /* @__PURE__ */ z(e);
	return t === e ? t : (Je(t, "iterate", qe), /* @__PURE__ */ It(e) ? t : t.map(zt));
}
function Ze(e) {
	return Je(e = /* @__PURE__ */ z(e), "iterate", qe), e;
}
function Qe(e, t) {
	return /* @__PURE__ */ Ft(e) ? Bt(/* @__PURE__ */ Pt(e) ? zt(t) : t) : zt(t);
}
var $e = {
	__proto__: null,
	[Symbol.iterator]() {
		return et(this, Symbol.iterator, (e) => Qe(this, e));
	},
	concat(...e) {
		return Xe(this).concat(...e.map((e) => d(e) ? Xe(e) : e));
	},
	entries() {
		return et(this, "entries", (e) => (e[1] = Qe(this, e[1]), e));
	},
	every(e, t) {
		return nt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return nt(this, "filter", e, t, (e) => e.map((e) => Qe(this, e)), arguments);
	},
	find(e, t) {
		return nt(this, "find", e, t, (e) => Qe(this, e), arguments);
	},
	findIndex(e, t) {
		return nt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return nt(this, "findLast", e, t, (e) => Qe(this, e), arguments);
	},
	findLastIndex(e, t) {
		return nt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return nt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return it(this, "includes", e);
	},
	indexOf(...e) {
		return it(this, "indexOf", e);
	},
	join(e) {
		return Xe(this).join(e);
	},
	lastIndexOf(...e) {
		return it(this, "lastIndexOf", e);
	},
	map(e, t) {
		return nt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return at(this, "pop");
	},
	push(...e) {
		return at(this, "push", e);
	},
	reduce(e, ...t) {
		return rt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return rt(this, "reduceRight", e, t);
	},
	shift() {
		return at(this, "shift");
	},
	some(e, t) {
		return nt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return at(this, "splice", e);
	},
	toReversed() {
		return Xe(this).toReversed();
	},
	toSorted(e) {
		return Xe(this).toSorted(e);
	},
	toSpliced(...e) {
		return Xe(this).toSpliced(...e);
	},
	unshift(...e) {
		return at(this, "unshift", e);
	},
	values() {
		return et(this, "values", (e) => Qe(this, e));
	}
};
function et(e, t, n) {
	let r = Ze(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ It(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var tt = Array.prototype;
function nt(e, t, n, r, i, a) {
	let o = Ze(e), s = o !== e && !/* @__PURE__ */ It(e), c = o[t];
	if (c !== tt[t]) {
		let t = c.apply(e, a);
		return s ? zt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Qe(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function rt(e, t, n, r) {
	let i = Ze(e), a = i !== e && !/* @__PURE__ */ It(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Qe(e, t)), n.call(this, t, Qe(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Qe(e, c) : c;
}
function it(e, t, n) {
	let r = /* @__PURE__ */ z(e);
	Je(r, "iterate", qe);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Lt(n[0]) ? (n[0] = /* @__PURE__ */ z(n[0]), r[t](...n)) : i;
}
function at(e, t, n = []) {
	Le(), De();
	let r = (/* @__PURE__ */ z(e))[t].apply(e, n);
	return Oe(), Re(), r;
}
var ot = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), st = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function ct(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ z(this);
	return Je(t, "has", e), t.hasOwnProperty(e);
}
var lt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Dt : Et : i ? Tt : wt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = $e[t])) return e;
			if (t === "hasOwnProperty") return ct;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Vt(e) ? e : n);
		if ((_(t) ? st.has(t) : ot(t)) || (r || Je(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Vt(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Mt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Mt(o) : /* @__PURE__ */ At(o) : o;
	}
}, ut = class extends lt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Ft(i);
			if (!/* @__PURE__ */ It(n) && !/* @__PURE__ */ Ft(n) && (i = /* @__PURE__ */ z(i), n = /* @__PURE__ */ z(n)), !a && /* @__PURE__ */ Vt(i) && !/* @__PURE__ */ Vt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Vt(e) ? e : r);
		return e === /* @__PURE__ */ z(r) && (o ? N(n, i) && Ye(e, "set", t, n, i) : Ye(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Ye(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!_(t) || !st.has(t)) && Je(e, "has", t), n;
	}
	ownKeys(e) {
		return Je(e, "iterate", d(e) ? "length" : Ge), Reflect.ownKeys(e);
	}
}, dt = class extends lt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, ft = /* @__PURE__ */ new ut(), pt = /* @__PURE__ */ new dt(), mt = /* @__PURE__ */ new ut(!0), ht = (e) => e, gt = (e) => Reflect.getPrototypeOf(e);
function _t(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ z(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? ht : t ? Bt : zt;
		return !t && Je(a, "iterate", l ? Ke : Ge), s(Object.create(u), { next() {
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
function vt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function yt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ z(r), a = /* @__PURE__ */ z(n);
			e || (N(n, a) && Je(i, "get", n), Je(i, "get", a));
			let { has: o } = gt(i), s = t ? ht : e ? Bt : zt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && Je(/* @__PURE__ */ z(t), "iterate", Ge), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ z(n), i = /* @__PURE__ */ z(t);
			return e || (N(t, i) && Je(r, "has", t), Je(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ z(a), s = t ? ht : e ? Bt : zt;
			return !e && Je(o, "iterate", Ge), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: vt("add"),
		set: vt("set"),
		delete: vt("delete"),
		clear: vt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ z(this), r = gt(n), i = /* @__PURE__ */ z(e), a = !t && !/* @__PURE__ */ It(e) && !/* @__PURE__ */ Ft(e) ? i : e;
			return r.has.call(n, a) || N(e, a) && r.has.call(n, e) || N(i, a) && r.has.call(n, i) || (n.add(a), Ye(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ It(n) && !/* @__PURE__ */ Ft(n) && (n = /* @__PURE__ */ z(n));
			let r = /* @__PURE__ */ z(this), { has: i, get: a } = gt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ z(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? N(n, s) && Ye(r, "set", e, n, s) : Ye(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ z(this), { has: n, get: r } = gt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ z(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Ye(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ z(this), t = e.size !== 0, n = e.clear();
			return t && Ye(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = _t(r, e, t);
	}), n;
}
function bt(e, t) {
	let n = yt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var xt = { get: /* @__PURE__ */ bt(!1, !1) }, St = { get: /* @__PURE__ */ bt(!1, !0) }, Ct = { get: /* @__PURE__ */ bt(!0, !1) }, wt = /* @__PURE__ */ new WeakMap(), Tt = /* @__PURE__ */ new WeakMap(), Et = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap();
function Ot(e) {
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
function kt(e) {
	return e.__v_skip || !Object.isExtensible(e) ? 0 : Ot(S(e));
}
/* @__NO_SIDE_EFFECTS__ */
function At(e) {
	return /* @__PURE__ */ Ft(e) ? e : Nt(e, !1, ft, xt, wt);
}
/* @__NO_SIDE_EFFECTS__ */
function jt(e) {
	return Nt(e, !1, mt, St, Tt);
}
/* @__NO_SIDE_EFFECTS__ */
function Mt(e) {
	return Nt(e, !0, pt, Ct, Et);
}
function Nt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
	let a = kt(e);
	if (a === 0) return e;
	let o = i.get(e);
	if (o) return o;
	let s = new Proxy(e, a === 2 ? r : n);
	return i.set(e, s), s;
}
/* @__NO_SIDE_EFFECTS__ */
function Pt(e) {
	return /* @__PURE__ */ Ft(e) ? /* @__PURE__ */ Pt(e.__v_raw) : !!(e && e.__v_isReactive);
}
/* @__NO_SIDE_EFFECTS__ */
function Ft(e) {
	return !!(e && e.__v_isReadonly);
}
/* @__NO_SIDE_EFFECTS__ */
function It(e) {
	return !!(e && e.__v_isShallow);
}
/* @__NO_SIDE_EFFECTS__ */
function Lt(e) {
	return e ? !!e.__v_raw : !1;
}
/* @__NO_SIDE_EFFECTS__ */
function z(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ z(t) : e;
}
function Rt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && P(e, "__v_skip", !0), e;
}
var zt = (e) => v(e) ? /* @__PURE__ */ At(e) : e, Bt = (e) => v(e) ? /* @__PURE__ */ Mt(e) : e;
/* @__NO_SIDE_EFFECTS__ */
function Vt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
/* @__NO_SIDE_EFFECTS__ */
function B(e) {
	return Ht(e, !1);
}
function Ht(e, t) {
	return /* @__PURE__ */ Vt(e) ? e : new Ut(e, t);
}
var Ut = class {
	constructor(e, t) {
		this.dep = new He(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ z(e), this._value = t ? e : zt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ It(e) || /* @__PURE__ */ Ft(e);
		e = n ? e : /* @__PURE__ */ z(e), N(e, t) && (this._rawValue = e, this._value = n ? e : zt(e), this.dep.trigger());
	}
};
function V(e) {
	return /* @__PURE__ */ Vt(e) ? e.value : e;
}
var Wt = {
	get: (e, t, n) => t === "__v_raw" ? e : V(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Vt(i) && !/* @__PURE__ */ Vt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Gt(e) {
	return /* @__PURE__ */ Pt(e) ? e : new Proxy(e, Wt);
}
var Kt = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new He(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Be - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && R !== this) return Ee(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Me(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
/* @__NO_SIDE_EFFECTS__ */
function qt(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new Kt(r, i, n);
}
var Jt = {}, Yt = /* @__PURE__ */ new WeakMap(), Xt = void 0;
function Zt(e, t = !1, n = Xt) {
	if (n) {
		let t = Yt.get(n);
		t || Yt.set(n, t = []), t.push(e);
	}
}
function Qt(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ It(e) || o === !1 || o === 0 ? $t(e, 1) : $t(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ Vt(e) ? (g = () => e.value, y = /* @__PURE__ */ It(e)) : /* @__PURE__ */ Pt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Pt(e) || /* @__PURE__ */ It(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ Vt(e)) return e.value;
		if (/* @__PURE__ */ Pt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Le();
			try {
				_();
			} finally {
				Re();
			}
		}
		let t = Xt;
		Xt = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			Xt = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? Infinity : o;
		g = () => $t(e(), t);
	}
	let x = be(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			e(...t), S();
		};
	}
	let C = b ? Array(e.length).fill(Jt) : Jt, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) if (n) {
			let e = m.run();
			if (o || y || (b ? e.some((e, t) => N(e, C[t])) : N(e, C))) {
				_ && _();
				let t = Xt;
				Xt = m;
				try {
					let t = [
						e,
						C === Jt ? void 0 : b && C[0] === Jt ? [] : C,
						v
					];
					C = e, f ? f(n, 3, t) : n(...t);
				} finally {
					Xt = t;
				}
			}
		} else m.run();
	};
	return u && u(w), m = new Se(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => Zt(e, !1, m), _ = m.onStop = () => {
		let e = Yt.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			Yt.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function $t(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Vt(e)) $t(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) $t(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		$t(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) $t(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && $t(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function en(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		nn(e, t, n);
	}
}
function tn(e, t, n, r) {
	if (h(e)) {
		let i = en(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			nn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(tn(e[a], t, n, r));
		return i;
	}
}
function nn(e, n, r, i = !0) {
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
			Le(), en(o, null, 10, [
				e,
				i,
				a
			]), Re();
			return;
		}
	}
	rn(e, r, a, i, s);
}
function rn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var an = [], on = -1, sn = [], cn = null, ln = 0, un = /* @__PURE__ */ Promise.resolve(), dn = null;
function fn(e) {
	let t = dn || un;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function pn(e) {
	let t = on + 1, n = an.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = an[r], a = yn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function mn(e) {
	if (!(e.flags & 1)) {
		let t = yn(e), n = an[an.length - 1];
		!n || !(e.flags & 2) && t >= yn(n) ? an.push(e) : an.splice(pn(t), 0, e), e.flags |= 1, hn();
	}
}
function hn() {
	dn ||= un.then(bn);
}
function gn(e) {
	d(e) ? sn.push(...e) : cn && e.id === -1 ? cn.splice(ln + 1, 0, e) : e.flags & 1 || (sn.push(e), e.flags |= 1), hn();
}
function _n(e, t, n = on + 1) {
	for (; n < an.length; n++) {
		let t = an[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			an.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function vn(e) {
	if (sn.length) {
		let e = [...new Set(sn)].sort((e, t) => yn(e) - yn(t));
		if (sn.length = 0, cn) {
			cn.push(...e);
			return;
		}
		for (cn = e, ln = 0; ln < cn.length; ln++) {
			let e = cn[ln];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		cn = null, ln = 0;
	}
}
var yn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function bn(e) {
	try {
		for (on = 0; on < an.length; on++) {
			let e = an[on];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), en(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; on < an.length; on++) {
			let e = an[on];
			e && (e.flags &= -2);
		}
		on = -1, an.length = 0, vn(e), dn = null, (an.length || sn.length) && bn(e);
	}
}
var xn = null, Sn = null;
function Cn(e) {
	let t = xn;
	return xn = e, Sn = e && e.type.__scopeId || null, t;
}
function wn(e, t = xn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && na(-1);
		let i = Cn(t), a;
		try {
			a = e(...n);
		} finally {
			Cn(i), r._d && na(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function H(e, n) {
	if (xn === null) return e;
	let r = La(xn), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && $t(o), i.push({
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
function Tn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Le(), tn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Re());
	}
}
function En(e, t) {
	if (xa) {
		let n = xa.provides, r = xa.parent && xa.parent.provides;
		r === n && (n = xa.provides = Object.create(r)), n[e] = t;
	}
}
function Dn(e, t, n = !1) {
	let r = Sa();
	if (r || oi) {
		let i = oi ? oi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var On = /* @__PURE__ */ Symbol.for("v-scx"), kn = () => Dn(On);
function An(e, t, n) {
	return jn(e, t, n);
}
function jn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (Oa) {
		if (c === "sync") {
			let e = kn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = xa;
	u.call = (e, t, n) => tn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		W(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : mn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = Qt(e, n, u);
	return Oa && (f ? f.push(h) : d && h()), h;
}
function Mn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Nn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = Ta(this), s = jn(i, a.bind(r), n);
	return o(), s;
}
function Nn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Pn = /* @__PURE__ */ Symbol("_vte"), Fn = (e) => e.__isTeleport, In = (e) => e && (e.disabled || e.disabled === ""), Ln = (e) => e && (e.defer || e.defer === ""), Rn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, zn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Bn = (e, t) => {
	let n = e && e.to;
	return g(n) ? t ? t(n) : null : n;
}, Vn = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g } } = l, _ = In(t.props), { shapeFlag: v, children: y, dynamicChildren: b } = t;
		if (e == null) {
			let e = t.el = h(""), l = t.anchor = h("");
			p(e, n, r), p(l, n, r);
			let d = (e, t) => {
				v & 16 && u(y, e, t, i, a, o, s, c);
			}, f = () => {
				let e = t.target = Bn(t.props, m), n = Kn(e, t, h, p);
				e && (o !== "svg" && Rn(e) ? o = "svg" : o !== "mathml" && zn(e) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(e), _ || (d(e, n), Gn(t, !1)));
			};
			_ && (d(n, l), Gn(t, !0)), Ln(t.props) || a && a.pendingBranch ? (t.el.__isMounted = !1, W(() => {
				t.el.__isMounted === !1 && (f(), delete t.el.__isMounted);
			}, a)) : f();
		} else {
			t.el = e.el, t.targetStart = e.targetStart;
			let u = t.anchor = e.anchor, p = t.target = e.target, h = t.targetAnchor = e.targetAnchor;
			if (e.el.__isMounted === !1) {
				W(() => {
					Vn.process(e, t, n, r, i, a, o, s, c, l);
				}, a);
				return;
			}
			let g = In(e.props), v = g ? n : p, y = g ? u : h;
			if (o === "svg" || Rn(p) ? o = "svg" : (o === "mathml" || zn(p)) && (o = "mathml"), b ? (f(e.dynamicChildren, b, v, i, a, o, s), Hi(e, t, !0)) : c || d(e, t, v, y, i, a, o, s, !1), _) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Hn(t, n, u, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = Bn(t.props, m);
				e && Hn(t, e, null, l, 0);
			} else g && Hn(t, p, h, l, 1);
			Gn(t, _);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e;
		if (d && (i(l), i(u)), a && i(c), o & 16) {
			let e = a || !In(f);
			for (let i = 0; i < s.length; i++) {
				let a = s[i];
				r(a, t, n, e, !!a.dynamicChildren);
			}
		}
	},
	move: Hn,
	hydrate: Un
};
function Hn(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), (!d || In(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function Un(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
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
	let m = t.target = Bn(t.props, c), h = In(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || Kn(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || Kn(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), Gn(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var Wn = Vn;
function Gn(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function Kn(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Pn] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var qn = /* @__PURE__ */ Symbol("_leaveCb"), Jn = /* @__PURE__ */ Symbol("_enterCb");
function Yn() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return Cr(() => {
		e.isMounted = !0;
	}), Er(() => {
		e.isUnmounting = !0;
	}), e;
}
var Xn = [Function, Array], Zn = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: Xn,
	onEnter: Xn,
	onAfterEnter: Xn,
	onEnterCancelled: Xn,
	onBeforeLeave: Xn,
	onLeave: Xn,
	onAfterLeave: Xn,
	onLeaveCancelled: Xn,
	onBeforeAppear: Xn,
	onAppear: Xn,
	onAfterAppear: Xn,
	onAppearCancelled: Xn
}, Qn = (e) => {
	let t = e.subTree;
	return t.component ? Qn(t.component) : t;
}, $n = {
	name: "BaseTransition",
	props: Zn,
	setup(e, { slots: t }) {
		let n = Sa(), r = Yn();
		return () => {
			let i = t.default && sr(t.default(), !0);
			if (!i || !i.length) return;
			let a = er(i), o = /* @__PURE__ */ z(e), { mode: s } = o;
			if (r.isLeaving) return ir(a);
			let c = ar(a);
			if (!c) return ir(a);
			let l = rr(c, o, r, n, (e) => l = e);
			c.type !== Xi && or(c, l);
			let u = n.subTree && ar(n.subTree);
			if (u && u.type !== Xi && !oa(u, c) && Qn(n).type !== Xi) {
				let e = rr(u, o, r, n);
				if (or(u, e), s === "out-in" && c.type !== Xi) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, ir(a);
				s === "in-out" && c.type !== Xi ? e.delayLeave = (e, t, n) => {
					let i = nr(r, u);
					i[String(u.key)] = u, e[qn] = () => {
						t(), e[qn] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function er(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Xi) {
			t = n;
			break;
		}
	}
	return t;
}
var tr = $n;
function nr(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function rr(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: f, onBeforeLeave: p, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = nr(n, e), C = (e, t) => {
		e && tn(e, r, 9, t);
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
			t[qn] && t[qn](!0);
			let i = S[x];
			i && oa(e, i) && i.el[qn] && i.el[qn](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = f;
			if (!n.isMounted) if (a) r = v || l, i = y || u, o = b || f;
			else return;
			let s = !1;
			t[Jn] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), T.delayedLeave && T.delayedLeave(), t[Jn] = void 0);
			};
			let c = t[Jn].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Jn] && t[Jn](!0), n.isUnmounting) return r();
			C(p, [t]);
			let a = !1;
			t[qn] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[qn] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[qn].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = rr(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return T;
}
function ir(e) {
	if (hr(e)) return e = da(e), e.children = null, e;
}
function ar(e) {
	if (!hr(e)) return Fn(e.type) && e.children ? er(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function or(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, or(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function sr(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === G ? (o.patchFlag & 128 && i++, r = r.concat(sr(o.children, t, s))) : (t || o.type !== Xi) && r.push(s == null ? o : da(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
/* @__NO_SIDE_EFFECTS__ */
function cr(e, t) {
	return h(e) ? s({ name: e.name }, t, { setup: e }) : e;
}
function lr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ur(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var dr = /* @__PURE__ */ new WeakMap();
function fr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => fr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (mr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && fr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? La(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ z(v), b = v === t ? i : (e) => ur(_, e) ? !1 : u(y, e), x = (e, t) => !(t && ur(_, t));
	if (m != null && m !== p) {
		if (pr(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ Vt(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) en(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ Vt(p);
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
					i(), dr.delete(e);
				};
				t.id = -1, dr.set(e, t), W(t, r);
			} else pr(e), i();
		}
	}
}
function pr(e) {
	let t = dr.get(e);
	t && (t.flags |= 8, dr.delete(e));
}
ie().requestIdleCallback, ie().cancelIdleCallback;
var mr = (e) => !!e.type.__asyncLoader, hr = (e) => e.type.__isKeepAlive;
function gr(e, t) {
	vr(e, "a", t);
}
function _r(e, t) {
	vr(e, "da", t);
}
function vr(e, t, n = xa) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (br(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) hr(e.parent.vnode) && yr(r, t, n, e), e = e.parent;
	}
}
function yr(e, t, n, r) {
	let i = br(t, e, r, !0);
	Dr(() => {
		c(r[t], i);
	}, n);
}
function br(e, t, n = xa, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Le();
			let i = Ta(n), a = tn(t, n, e, r);
			return i(), Re(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var xr = (e) => (t, n = xa) => {
	(!Oa || e === "sp") && br(e, (...e) => t(...e), n);
}, Sr = xr("bm"), Cr = xr("m"), wr = xr("bu"), Tr = xr("u"), Er = xr("bum"), Dr = xr("um"), Or = xr("sp"), kr = xr("rtg"), Ar = xr("rtc");
function jr(e, t = xa) {
	br("ec", e, t);
}
var Mr = "components", Nr = /* @__PURE__ */ Symbol.for("v-ndc");
function Pr(e) {
	return g(e) ? Fr(Mr, e, !1) || e : e || Nr;
}
function Fr(e, t, n = !0, r = !1) {
	let i = xn || xa;
	if (i) {
		let n = i.type;
		if (e === Mr) {
			let e = Ra(n, !1);
			if (e && (e === t || e === O(t) || e === j(O(t)))) return n;
		}
		let a = Ir(i[e] || n[e], t) || Ir(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Ir(e, t) {
	return e && (e[t] || e[O(t)] || e[j(O(t))]);
}
function U(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Pt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ It(e), s = /* @__PURE__ */ Ft(e), e = Ze(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Bt(zt(e[n])) : zt(e[n]) : e[n], n, void 0, a && a[n]);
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
var Lr = (e) => e ? Da(e) ? La(e) : Lr(e.parent) : null, Rr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Lr(e.parent),
	$root: (e) => Lr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => qr(e),
	$forceUpdate: (e) => e.f ||= () => {
		mn(e.update);
	},
	$nextTick: (e) => e.n ||= fn.bind(e.proxy),
	$watch: (e) => Mn.bind(e)
}), zr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Br = {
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
			else if (zr(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Hr && (s[n] = 0);
		}
		let d = Rr[n], f, p;
		if (d) return n === "$attrs" && Je(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return zr(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || zr(n, c) || u(o, c) || u(i, c) || u(Rr, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Vr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Hr = !0;
function Ur(e) {
	let t = qr(e), n = e.proxy, i = e.ctx;
	Hr = !1, t.beforeCreate && Gr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: O, serverPrefetch: k, expose: A, inheritAttrs: j, components: M, directives: N, filters: ee } = t;
	if (u && Wr(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ At(t));
	}
	if (Hr = !0, o) for (let e in o) {
		let t = o[e], a = Z({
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
	if (c) for (let e in c) Kr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			En(t, e[t]);
		});
	}
	f && Gr(f, e, "c");
	function P(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (P(Sr, p), P(Cr, m), P(wr, g), P(Tr, _), P(gr, y), P(_r, b), P(jr, O), P(Ar, E), P(kr, D), P(Er, S), P(Dr, w), P(Or, k), d(A)) if (A.length) {
		let t = e.exposed ||= {};
		A.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	T && e.render === r && (e.render = T), j != null && (e.inheritAttrs = j), M && (e.components = M), N && (e.directives = N), k && lr(e);
}
function Wr(e, t, n = r) {
	d(e) && (e = Qr(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? Dn(r.from || n, r.default, !0) : Dn(r.from || n) : Dn(r), /* @__PURE__ */ Vt(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Gr(e, t, n) {
	tn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Kr(e, t, n, r) {
	let i = r.includes(".") ? Nn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && An(i, n);
	} else if (h(e)) An(i, e.bind(n));
	else if (v(e)) if (d(e)) e.forEach((e) => Kr(e, t, n, r));
	else {
		let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
		h(r) && An(i, r, e);
	}
}
function qr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Jr(c, e, o, !0)), Jr(c, t, o)), v(t) && a.set(t, c), c;
}
function Jr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Jr(e, a, n, !0), i && i.forEach((t) => Jr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Yr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Yr = {
	data: Xr,
	props: ti,
	emits: ti,
	methods: ei,
	computed: ei,
	beforeCreate: $r,
	created: $r,
	beforeMount: $r,
	mounted: $r,
	beforeUpdate: $r,
	updated: $r,
	beforeDestroy: $r,
	beforeUnmount: $r,
	destroyed: $r,
	unmounted: $r,
	activated: $r,
	deactivated: $r,
	errorCaptured: $r,
	serverPrefetch: $r,
	components: ei,
	directives: ei,
	watch: ni,
	provide: Xr,
	inject: Zr
};
function Xr(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Zr(e, t) {
	return ei(Qr(e), Qr(t));
}
function Qr(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function $r(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ei(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ti(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Vr(e), Vr(t ?? {})) : t;
}
function ni(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = $r(e[r], t[r]);
	return n;
}
function ri() {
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
var ii = 0;
function ai(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = ri(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: ii++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Va,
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
					let u = l._ceVNode || Y(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, La(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (tn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = oi;
				oi = l;
				try {
					return e();
				} finally {
					oi = t;
				}
			}
		};
		return l;
	};
}
var oi = null, si = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${O(t)}Modifiers`] || e[`${A(t)}Modifiers`];
function ci(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && si(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = r.map(te)));
	let c, l = i[c = M(n)] || i[c = M(O(n))];
	!l && o && (l = i[c = M(A(n))]), l && tn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, tn(u, e, 6, a);
	}
}
var li = /* @__PURE__ */ new WeakMap();
function ui(e, t, n = !1) {
	let r = n ? li : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = ui(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function di(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, A(t)) || u(e, t));
}
function fi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Cn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = pa(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = pa(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : pi(c);
		}
	} catch (t) {
		Qi.length = 0, nn(t, e, 1), v = Y(Xi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = mi(y, a)), b = da(b, y, !1, !0));
	}
	return n.dirs && (b = da(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && or(b, n.transition), v = b, Cn(_), v;
}
var pi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, mi = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function hi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? gi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (_i(o, r, n) && !di(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? o ? gi(r, o, l) : !0 : !!o;
	return !1;
}
function gi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (_i(t, e, a) && !di(n, a)) return !0;
	}
	return !1;
}
function _i(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !pe(r, i) : r !== i;
}
function vi({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var yi = {}, bi = () => Object.create(yi), xi = (e) => Object.getPrototypeOf(e) === yi;
function Si(e, t, n, r = !1) {
	let i = {}, a = bi();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), wi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	n ? e.props = r ? i : /* @__PURE__ */ jt(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function Ci(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ z(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (di(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
				else {
					let t = O(o);
					i[t] = Ti(c, s, t, d, e, !1);
				}
				else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		wi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = A(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Ti(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && Ye(e.attrs, "set", "");
}
function wi(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = O(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : di(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ z(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Ti(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Ti(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ta(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === A(n)) && (r = !0));
	}
	return r;
}
var Ei = /* @__PURE__ */ new WeakMap();
function Di(e, r, i = !1) {
	let a = i ? Ei : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = Di(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = O(c[e]);
		Oi(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = O(e);
		if (Oi(t)) {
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
function Oi(e) {
	return e[0] !== "$" && !T(e);
}
var ki = (e) => e === "_" || e === "_ctx" || e === "$stable", Ai = (e) => d(e) ? e.map(pa) : [pa(e)], ji = (e, t, n) => {
	if (t._n) return t;
	let r = wn((...e) => Ai(t(...e)), n);
	return r._c = !1, r;
}, Mi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ki(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = ji(n, i, r);
		else if (i != null) {
			let e = Ai(i);
			t[n] = () => e;
		}
	}
}, Ni = (e, t) => {
	let n = Ai(t);
	e.slots.default = () => n;
}, Pi = (e, t, n) => {
	for (let r in t) (n || !ki(r)) && (e[r] = t[r]);
}, Fi = (e, t, n) => {
	let r = e.slots = bi();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Pi(r, t, n), n && P(r, "_", e, !0)) : Mi(t, r);
	} else t && Ni(e, t);
}, Ii = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Pi(a, n, r) : (o = !n.$stable, Mi(n, a)), s = n;
	} else n && (Ni(e, n), s = { default: 1 });
	if (o) for (let e in a) !ki(e) && s[e] == null && delete a[e];
}, W = Ji;
function Li(e) {
	return Ri(e);
}
function Ri(e, i) {
	let a = ie();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !oa(e, t) && (r = fe(e), ce(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Yi:
				y(e, t, n, r);
				break;
			case Xi:
				b(e, t, n, r);
				break;
			case Zi:
				e ?? x(t, n, r, o);
				break;
			case G:
				M(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? N(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, he);
		}
		u != null && i ? fr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && fr(e.ref, null, a, e, !0);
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
				n && n._beginPatch(), k(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, E = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, zi(e, a), s, u), _ && Tn(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && _a(f, r, e);
		}
		_ && Tn(e, null, r, "beforeMount");
		let v = Vi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && W(() => {
			try {
				f && _a(f, r, e), v && g.enter(d), _ && Tn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || qi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) v(null, e[l] = s ? ma(e[l]) : pa(e[l]), t, n, r, i, a, o, s);
	}, k = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Bi(r, !1), (g = h.onVnodeBeforeUpdate) && _a(g, r, n, e), f && Tn(n, e, r, "beforeUpdate"), r && Bi(r, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, r, i, zi(n, a), o) : s || F(e, n, l, null, r, i, zi(n, a), o, !1), u > 0) {
			if (u & 16) j(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && j(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && W(() => {
			g && _a(g, r, n, e), f && Tn(n, e, r, "updated");
		}, i);
	}, A = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s];
			v(c, l, c.el && (c.type === G || !oa(c, l) || c.shapeFlag & 198) ? m(c.el) : n, null, r, i, a, o, !0);
		}
	}, j = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, M = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Hi(e, t, !0)) : F(e, t, n, f, i, a, s, c, l);
	}, N = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : P(t, n, r, i, a, o, c) : te(e, t, c);
	}, P = (e, t, n, r, i, a, o) => {
		let s = e.component = ba(e, r, i);
		if (hr(e) && (s.ctx.renderer = he), ka(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ne, o), !e.el) {
				let r = s.subTree = Y(Xi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ne(s, e, t, n, i, a, o);
	}, te = (e, t, n) => {
		let r = t.component = e.component;
		if (hi(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			re(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, ne = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Wi(e);
					if (n) {
						t && (t.el = c.el, re(e, t, o)), n.asyncDep.then(() => {
							W(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Bi(e, !1), t ? (t.el = c.el, re(e, t, o)) : t = c, n && ee(n), (d = t.props && t.props.onVnodeBeforeUpdate) && _a(d, s, t, c), Bi(e, !0);
				let f = fi(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), fe(p), e, i, a), t.el = f.el, u === null && vi(e, f.el), r && W(r, i), (d = t.props && t.props.onVnodeUpdated) && W(() => _a(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = mr(t);
				if (Bi(e, !1), l && ee(l), !m && (o = c && c.onVnodeBeforeMount) && _a(o, d, t), Bi(e, !0), s && ge) {
					let t = () => {
						e.subTree = fi(e), ge(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = fi(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && W(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					W(() => _a(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && mr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && W(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Se(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => mn(u), Bi(e, !0), l();
	}, re = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ci(e, t.props, r, n), Ii(e, t.children, n), Le(), _n(e), Re();
	}, F = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				oe(l, d, n, r, i, a, o, s, c);
				return;
			} else if (f & 256) {
				ae(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && de(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? oe(l, d, n, r, i, a, o, s, c) : de(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, ae = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let n = t[p] = l ? ma(t[p]) : pa(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? de(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, oe = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ma(t[u]) : pa(t[u]);
			if (oa(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ma(t[p]) : pa(t[p]);
			if (oa(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ma(t[u]) : pa(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ce(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ma(t[u]) : pa(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					ce(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && oa(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ce(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? Ui(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Ki(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? se(n, r, p, 2) : _--);
			}
		}
	}, se = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			se(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, he);
			return;
		}
		if (c === G) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) se(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === Zi) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.beforeEnter(a), o(a, t, n), W(() => l.enter(a), i);
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				a._isLeaving && a[qn](!0), r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, ce = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Le(), fr(s, null, n, e, !0), Re()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !mr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && _a(_, t, e), u & 6) ue(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Tn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, he, r) : l && !l.hasOnce && (a !== G || d > 0 && d & 64) ? de(l, t, n, !1, !0) : (a === G && d & 384 || !i && u & 16) && de(c, t, n), r && I(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && W(() => {
			_ && _a(_, t, e), h && Tn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, I = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === G) {
			le(n, r);
			return;
		}
		if (t === Zi) {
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
	}, le = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ue = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Gi(c), Gi(l), r && ee(r), i.stop(), a && (a.flags |= 8, ce(o, e, t, n)), s && W(s, t), W(() => {
			e.isUnmounted = !0;
		}, t);
	}, de = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ce(e[o], t, n, r, i);
	}, fe = (e) => {
		if (e.shapeFlag & 6) return fe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Pn];
		return n ? h(n) : t;
	}, pe = !1, me = (e, t, n) => {
		let r;
		e == null ? t._vnode && (ce(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, pe ||= (pe = !0, _n(r), vn(), !1);
	}, he = {
		p: v,
		um: ce,
		m: se,
		r: I,
		mt: P,
		mc: O,
		pc: F,
		pbc: A,
		n: fe,
		o: e
	}, L, ge;
	return i && ([L, ge] = i(he)), {
		render: me,
		hydrate: L,
		createApp: ai(me, L)
	};
}
function zi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Bi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Vi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Hi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ma(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Hi(t, a)), a.type === Yi && (a.patchFlag === -1 && (a = i[e] = ma(a)), a.el = t.el), a.type === Xi && !a.el && (a.el = t.el);
	}
}
function Ui(e) {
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
function Wi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Wi(t);
}
function Gi(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ki(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Ki(t.subTree) : null;
}
var qi = (e) => e.__isSuspense;
function Ji(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : gn(e);
}
var G = /* @__PURE__ */ Symbol.for("v-fgt"), Yi = /* @__PURE__ */ Symbol.for("v-txt"), Xi = /* @__PURE__ */ Symbol.for("v-cmt"), Zi = /* @__PURE__ */ Symbol.for("v-stc"), Qi = [], $i = null;
function K(e = !1) {
	Qi.push($i = e ? null : []);
}
function ea() {
	Qi.pop(), $i = Qi[Qi.length - 1] || null;
}
var ta = 1;
function na(e, t = !1) {
	ta += e, e < 0 && $i && t && ($i.hasOnce = !0);
}
function ra(e) {
	return e.dynamicChildren = ta > 0 ? $i || n : null, ea(), ta > 0 && $i && $i.push(e), e;
}
function q(e, t, n, r, i, a) {
	return ra(J(e, t, n, r, i, a, !0));
}
function ia(e, t, n, r, i) {
	return ra(Y(e, t, n, r, i, !0));
}
function aa(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function oa(e, t) {
	return e.type === t.type && e.key === t.key;
}
var sa = ({ key: e }) => e ?? null, ca = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ Vt(e) || h(e) ? {
	i: xn,
	r: e,
	k: t,
	f: !!n
} : e);
function J(e, t = null, n = null, r = 0, i = null, a = e === G ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && sa(t),
		ref: t && ca(t),
		scopeId: Sn,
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
		ctx: xn
	};
	return s ? (ha(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), ta > 0 && !o && $i && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && $i.push(c), c;
}
var Y = la;
function la(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === Nr) && (e = Xi), aa(e)) {
		let r = da(e, t, !0);
		return n && ha(r, n), ta > 0 && !a && $i && (r.shapeFlag & 6 ? $i[$i.indexOf(e)] = r : $i.push(r)), r.patchFlag = -2, r;
	}
	if (za(e) && (e = e.__vccOpts), t) {
		t = ua(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = I(e)), v(n) && (/* @__PURE__ */ Lt(n) && !d(n) && (n = s({}, n)), t.style = F(n));
	}
	let o = g(e) ? 1 : qi(e) ? 128 : Fn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return J(e, t, n, r, i, o, a, !0);
}
function ua(e) {
	return e ? /* @__PURE__ */ Lt(e) || xi(e) ? s({}, e) : e : null;
}
function da(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ga(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && sa(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(ca(t)) : [a, ca(t)] : ca(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== G ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && da(e.ssContent),
		ssFallback: e.ssFallback && da(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && or(u, c.clone(u)), u;
}
function fa(e = " ", t = 0) {
	return Y(Yi, null, e, t);
}
function X(e = "", t = !1) {
	return t ? (K(), ia(Xi, null, e)) : Y(Xi, null, e);
}
function pa(e) {
	return e == null || typeof e == "boolean" ? Y(Xi) : d(e) ? Y(G, null, e.slice()) : aa(e) ? ma(e) : Y(Yi, null, String(e));
}
function ma(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : da(e);
}
function ha(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), ha(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !xi(t) ? t._ctx = xn : r === 3 && xn && (xn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else h(t) ? (t = {
		default: t,
		_ctx: xn
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [fa(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function ga(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = I([t.class, r.class]));
		else if (e === "style") t.style = F([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function _a(e, t, n, r = null) {
	tn(e, t, 7, [n, r]);
}
var va = ri(), ya = 0;
function ba(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || va, o = {
		uid: ya++,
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
		scope: new ye(!0),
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
		propsOptions: Di(i, a),
		emitsOptions: ui(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = ci.bind(null, o), e.ce && e.ce(o), o;
}
var xa = null, Sa = () => xa || xn, Ca, wa;
{
	let e = ie(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Ca = t("__VUE_INSTANCE_SETTERS__", (e) => xa = e), wa = t("__VUE_SSR_SETTERS__", (e) => Oa = e);
}
var Ta = (e) => {
	let t = xa;
	return Ca(e), e.scope.on(), () => {
		e.scope.off(), Ca(t);
	};
}, Ea = () => {
	xa && xa.scope.off(), Ca(null);
};
function Da(e) {
	return e.vnode.shapeFlag & 4;
}
var Oa = !1;
function ka(e, t = !1, n = !1) {
	t && wa(t);
	let { props: r, children: i } = e.vnode, a = Da(e);
	Si(e, r, a, t), Fi(e, i, n || t);
	let o = a ? Aa(e, t) : void 0;
	return t && wa(!1), o;
}
function Aa(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Br);
	let { setup: r } = n;
	if (r) {
		Le();
		let n = e.setupContext = r.length > 1 ? Ia(e) : null, i = Ta(e), a = en(r, e, 0, [e.props, n]), o = y(a);
		if (Re(), i(), (o || e.sp) && !mr(e) && lr(e), o) {
			if (a.then(Ea, Ea), t) return a.then((n) => {
				ja(e, n, t);
			}).catch((t) => {
				nn(t, e, 0);
			});
			e.asyncDep = a;
		} else ja(e, a, t);
	} else Pa(e, t);
}
function ja(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Gt(t)), Pa(e, n);
}
var Ma, Na;
function Pa(e, t, n) {
	let i = e.type;
	if (!e.render) {
		if (!t && Ma && !i.render) {
			let t = i.template || qr(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: r } = e.appContext.config, { delimiters: a, compilerOptions: o } = i;
				i.render = Ma(t, s(s({
					isCustomElement: n,
					delimiters: a
				}, r), o));
			}
		}
		e.render = i.render || r, Na && Na(e);
	}
	{
		let t = Ta(e);
		Le();
		try {
			Ur(e);
		} finally {
			Re(), t();
		}
	}
}
var Fa = { get(e, t) {
	return Je(e, "get", ""), e[t];
} };
function Ia(e) {
	return {
		attrs: new Proxy(e.attrs, Fa),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function La(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Gt(Rt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Rr) return Rr[n](e);
		},
		has(e, t) {
			return t in e || t in Rr;
		}
	}) : e.proxy;
}
function Ra(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function za(e) {
	return h(e) && "__vccOpts" in e;
}
var Z = (e, t) => /* @__PURE__ */ qt(e, t, Oa);
function Ba(e, t, n) {
	try {
		na(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? aa(t) ? Y(e, null, [t]) : Y(e, t) : Y(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && aa(n) && (n = [n]), Y(e, t, n));
	} finally {
		na(1);
	}
}
var Va = "3.5.31", Ha = void 0, Ua = typeof window < "u" && window.trustedTypes;
if (Ua) try {
	Ha = /* @__PURE__ */ Ua.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Wa = Ha ? (e) => Ha.createHTML(e) : (e) => e, Ga = "http://www.w3.org/2000/svg", Ka = "http://www.w3.org/1998/Math/MathML", qa = typeof document < "u" ? document : null, Ja = qa && /* @__PURE__ */ qa.createElement("template"), Ya = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? qa.createElementNS(Ga, e) : t === "mathml" ? qa.createElementNS(Ka, e) : n ? qa.createElement(e, { is: n }) : qa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => qa.createTextNode(e),
	createComment: (e) => qa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => qa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			Ja.innerHTML = Wa(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ja.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Xa = "transition", Za = "animation", Qa = /* @__PURE__ */ Symbol("_vtc"), $a = {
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
}, eo = /* @__PURE__ */ s({}, Zn, $a), to = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = eo, e))((e, { slots: t }) => Ba(tr, io(e), t)), no = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, ro = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function io(e) {
	let t = {};
	for (let n in e) n in $a || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = ao(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterCancelled = r, co(e, t ? d : c), co(e, t ? u : o), n && n();
	}, D = (e, t) => {
		e._isLeaving = !1, co(e, f), co(e, m), co(e, p), t && t();
	}, O = (e) => (t, n) => {
		let i = e ? w : y, o = () => E(t, e, n);
		no(i, [t, o]), lo(() => {
			co(t, e ? l : a), so(t, e ? d : c), ro(i) || fo(t, r, g, o);
		});
	};
	return s(t, {
		onBeforeEnter(e) {
			no(v, [e]), so(e, a), so(e, o);
		},
		onBeforeAppear(e) {
			no(C, [e]), so(e, l), so(e, u);
		},
		onEnter: O(!1),
		onAppear: O(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => D(e, t);
			so(e, f), e._enterCancelled ? (so(e, p), go(e)) : (go(e), so(e, p)), lo(() => {
				e._isLeaving && (co(e, f), so(e, m), ro(x) || fo(e, r, _, n));
			}), no(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), no(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), no(T, [e]);
		},
		onLeaveCancelled(e) {
			D(e), no(S, [e]);
		}
	});
}
function ao(e) {
	if (e == null) return null;
	if (v(e)) return [oo(e.enter), oo(e.leave)];
	{
		let t = oo(e);
		return [t, t];
	}
}
function oo(e) {
	return ne(e);
}
function so(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[Qa] || (e[Qa] = /* @__PURE__ */ new Set())).add(t);
}
function co(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[Qa];
	n && (n.delete(t), n.size || (e[Qa] = void 0));
}
function lo(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var uo = 0;
function fo(e, t, n, r) {
	let i = e._endId = ++uo, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = po(e, t);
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
function po(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${Xa}Delay`), a = r(`${Xa}Duration`), o = mo(i, a), s = r(`${Za}Delay`), c = r(`${Za}Duration`), l = mo(s, c), u = null, d = 0, f = 0;
	t === Xa ? o > 0 && (u = Xa, d = o, f = a.length) : t === Za ? l > 0 && (u = Za, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? Xa : Za : null, f = u ? u === Xa ? a.length : c.length : 0);
	let p = u === Xa && /\b(?:transform|all)(?:,|$)/.test(r(`${Xa}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function mo(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => ho(t) + ho(e[n])));
}
function ho(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function go(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function _o(e, t, n) {
	let r = e[Qa];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var vo = /* @__PURE__ */ Symbol("_vod"), yo = /* @__PURE__ */ Symbol("_vsh"), bo = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[vo] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : xo(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), xo(e, !0), r.enter(e)) : r.leave(e, () => {
			xo(e, !1);
		}) : xo(e, t));
	},
	beforeUnmount(e, { value: t }) {
		xo(e, t);
	}
};
function xo(e, t) {
	e.style.display = t ? e[vo] : "none", e[yo] = !t;
}
var So = /* @__PURE__ */ Symbol(""), Co = /(?:^|;)\s*display\s*:/;
function wo(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) if (g(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? Eo(r, t, "");
		}
		else for (let e in t) n[e] ?? Eo(r, e, "");
		for (let e in n) e === "display" && (a = !0), Eo(r, e, n[e]);
	} else if (i) {
		if (t !== n) {
			let e = r[So];
			e && (n += ";" + e), r.cssText = n, a = Co.test(n);
		}
	} else t && e.removeAttribute("style");
	vo in e && (e[vo] = a ? r.display : "", e[yo] && (r.display = "none"));
}
var To = /\s*!important$/;
function Eo(e, t, n) {
	if (d(n)) n.forEach((n) => Eo(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = ko(e, t);
		To.test(n) ? e.setProperty(A(r), n.replace(To, ""), "important") : e[r] = n;
	}
}
var Do = [
	"Webkit",
	"Moz",
	"ms"
], Oo = {};
function ko(e, t) {
	let n = Oo[t];
	if (n) return n;
	let r = O(t);
	if (r !== "filter" && r in e) return Oo[t] = r;
	r = j(r);
	for (let n = 0; n < Do.length; n++) {
		let i = Do[n] + r;
		if (i in e) return Oo[t] = i;
	}
	return t;
}
var Ao = "http://www.w3.org/1999/xlink";
function jo(e, t, n, r, i, a = ue(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ao, t.slice(6, t.length)) : e.setAttributeNS(Ao, t, n) : n == null || a && !de(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Mo(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Wa(n) : n);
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
		r === "boolean" ? n = de(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function No(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Po(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Fo = /* @__PURE__ */ Symbol("_vei");
function Io(e, t, n, r, i = null) {
	let a = e[Fo] || (e[Fo] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Ro(t);
		r ? No(e, n, a[t] = Ho(r, i), s) : o && (Po(e, n, o, s), a[t] = void 0);
	}
}
var Lo = /(?:Once|Passive|Capture)$/;
function Ro(e) {
	let t;
	if (Lo.test(e)) {
		t = {};
		let n;
		for (; n = e.match(Lo);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : A(e.slice(2)), t];
}
var zo = 0, Bo = /* @__PURE__ */ Promise.resolve(), Vo = () => zo ||= (Bo.then(() => zo = 0), Date.now());
function Ho(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		tn(Uo(e, n.value), t, 5, [e]);
	};
	return n.value = e, n.attached = Vo(), n;
}
function Uo(e, t) {
	if (d(t)) {
		let n = e.stopImmediatePropagation;
		return e.stopImmediatePropagation = () => {
			n.call(e), e._stopped = !0;
		}, t.map((e) => (t) => !t._stopped && e && e(t));
	} else return t;
}
var Wo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Go = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? _o(e, r, c) : t === "style" ? wo(e, n, r) : a(t) ? o(t) || Io(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ko(e, t, r, c)) ? (Mo(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && jo(e, t, r, c, s, t !== "value")) : e._isVueCE && (qo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Mo(e, O(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), jo(e, t, r, c));
};
function Ko(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Wo(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Wo(t) && g(n) ? !1 : t in e;
}
function qo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = O(t);
	return Array.isArray(n) ? n.some((e) => O(e) === r) : Object.keys(n).some((e) => O(e) === r);
}
var Jo = /* @__PURE__ */ new WeakMap(), Yo = /* @__PURE__ */ new WeakMap(), Xo = /* @__PURE__ */ Symbol("_moveCb"), Zo = /* @__PURE__ */ Symbol("_enterCb"), Qo = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, eo, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Sa(), r = Yn(), i, a;
		return Tr(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!rs(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach($o), i.forEach(es);
			let r = i.filter(ts);
			go(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				so(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[Xo] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[Xo] = null, co(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ z(e), s = io(o), c = o.tag || G;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && (i.push(t), or(t, rr(t, s, r, n)), Jo.set(t, ns(t.el)));
			}
			a = t.default ? sr(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && or(t, rr(t, s, r, n));
			}
			return Y(c, null, a);
		};
	}
});
function $o(e) {
	let t = e.el;
	t[Xo] && t[Xo](), t[Zo] && t[Zo]();
}
function es(e) {
	Yo.set(e, ns(e.el));
}
function ts(e) {
	let t = Jo.get(e), n = Yo.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function ns(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function rs(e, t, n) {
	let r = e.cloneNode(), i = e[Qa];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = po(r);
	return a.removeChild(r), o;
}
var is = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => ee(t, e) : t;
};
function as(e) {
	e.target.composing = !0;
}
function os(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var ss = /* @__PURE__ */ Symbol("_assign");
function cs(e, t, n) {
	return t && (e = e.trim()), n && (e = te(e)), e;
}
var Q = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[ss] = is(i);
		let a = r || i.props && i.props.type === "number";
		No(e, t ? "change" : "input", (t) => {
			t.target.composing || e[ss](cs(e.value, n, a));
		}), (n || a) && No(e, "change", () => {
			e.value = cs(e.value, n, a);
		}), t || (No(e, "compositionstart", as), No(e, "compositionend", os), No(e, "change", os));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[ss] = is(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? te(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, ls = {
	deep: !0,
	created(e, t, n) {
		e[ss] = is(n), No(e, "change", () => {
			let t = e._modelValue, n = ps(e), r = e.checked, i = e[ss];
			if (d(t)) {
				let e = me(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(ms(e, r));
		});
	},
	mounted: us,
	beforeUpdate(e, t, n) {
		e[ss] = is(n), us(e, t, n);
	}
};
function us(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = me(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = pe(t, ms(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var ds = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = p(t);
		No(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? te(ps(e)) : ps(e));
			e[ss](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, fn(() => {
				e._assigning = !1;
			});
		}), e[ss] = is(r);
	},
	mounted(e, { value: t }) {
		fs(e, t);
	},
	beforeUpdate(e, t, n) {
		e[ss] = is(n);
	},
	updated(e, { value: t }) {
		e._assigning || fs(e, t);
	}
};
function fs(e, t) {
	let n = e.multiple, r = d(t);
	if (!(n && !r && !p(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = ps(a);
			if (n) if (r) {
				let e = typeof o;
				e === "string" || e === "number" ? a.selected = t.some((e) => String(e) === String(o)) : a.selected = me(t, o) > -1;
			} else a.selected = t.has(o);
			else if (pe(ps(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function ps(e) {
	return "_value" in e ? e._value : e.value;
}
function ms(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var hs = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], gs = {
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
	exact: (e, t) => hs.some((n) => e[`${n}Key`] && !t.includes(n))
}, _s = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = gs[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, vs = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, ys = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = A(n.key);
		if (t.some((e) => e === r || vs[e] === r)) return e(n);
	}));
}, bs = /* @__PURE__ */ s({ patchProp: Go }, Ya), xs;
function Ss() {
	return xs ||= Li(bs);
}
var Cs = ((...e) => {
	let t = Ss().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Ts(e);
		if (!r) return;
		let i = t._component;
		!h(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, ws(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function ws(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Ts(e) {
	return g(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/app/context.ts
var Es = Symbol("creator-app");
function Ds() {
	let e = Dn(Es);
	if (!e) throw Error("Creator app context is unavailable.");
	return e;
}
//#endregion
//#region src/shell/bubble/bubble-feed-bus.ts
var Os = 3e3;
function ks() {
	let e = /* @__PURE__ */ At({
		queue: [],
		unreadCount: 0
	}), t = 0, n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		t !== void 0 && clearTimeout(t);
		let r = setTimeout(() => i(e), Os);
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
var As = ["onClick"], js = { class: "feed-text" }, Ms = { class: "feed-title-row" }, Ns = { class: "feed-title" }, Ps = {
	key: 0,
	class: "feed-repeat"
}, Fs = {
	key: 0,
	class: "feed-message"
}, Is = {
	key: 1,
	class: "feed-chips"
}, Ls = {
	key: 0,
	class: "bubble-code-icon"
}, Rs = {
	key: 1,
	class: "bubble-badge"
}, zs = 12, Bs = 12, Vs = 360, Hs = 1e3, Us = 15, Ws = /* @__PURE__ */ cr({
	__name: "FloatingBubble",
	setup(e) {
		let { bubbleBus: t, layout: n, settings: r, shell: i } = Ds(), a = "ontouchstart" in window || navigator.maxTouchPoints > 0, o = a ? 40 : 48, s = () => {
			let e = n.state.safeFrame;
			return {
				x: Math.max(e.left + zs, e.right - o - zs),
				y: Math.max(e.top + zs, e.bottom - o - zs)
			};
		}, c = r.state.bubblePosition ?? s(), l = /* @__PURE__ */ B(c.x), u = /* @__PURE__ */ B(c.y), d = /* @__PURE__ */ B(!1), f = /* @__PURE__ */ B(!1), p = Z(() => t.state.unreadCount), m = l.value, h = u.value, g = 0, _ = 0, v = 0, y = 0, b = null, x = () => {
			b &&= (clearTimeout(b), null);
		}, S = () => {
			let e = n.state.safeFrame, t = e.left + zs, r = Math.max(t, e.right - o - zs), i = e.top + zs, a = Math.max(i, e.bottom - o - zs);
			l.value = Math.max(t, Math.min(l.value, r)), u.value = Math.max(i, Math.min(u.value, a));
		}, C = () => {
			r.setBubblePosition({
				x: m,
				y: h
			});
		}, w = (e = Hs) => {
			a && (x(), !(d.value || i.state.panelOpen) && (b = setTimeout(() => {
				!d.value && !i.state.panelOpen && E();
			}, e)));
		}, T = "right", E = () => {
			if (f.value) return;
			let e = n.state.safeFrame;
			if (e.width <= 0) return;
			m = l.value, h = u.value;
			let t = m + o / 2;
			t - e.left <= e.right - t ? (l.value = e.left - o + Us, T = "left") : (l.value = e.right - Us, T = "right"), f.value = !0;
		}, D = (e = !0) => {
			if (!f.value) return;
			let t = n.state.safeFrame;
			T === "left" ? l.value = t.left + zs : l.value = t.right - o - zs, f.value = !1, e && w();
		}, O = () => {
			!a || i.state.panelOpen || (f.value && D(!1), w(Os));
		};
		An(() => [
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
		}, { immediate: !0 }), An(() => i.state.panelOpen, (e) => {
			e ? (f.value && D(!1), x()) : w();
		}), An(() => t.state.unreadCount, (e, t) => {
			e > (t ?? 0) && O();
		}), Cr(() => {
			w();
		}), Dr(() => {
			x();
		});
		let k = (e) => {
			e && i.openPanel(e);
		}, A = Z(() => {
			let e = n.state.viewportFrame, t = n.state.safeFrame, r = Math.min(Vs, Math.max(0, t.width - zs * 2)), i = t.left + zs, a = Math.max(i, t.right - r - zs), s = Math.min(Math.max(l.value - r + o - 6, i), a), c = Math.max(u.value - Bs - (t.top + zs), 0), d = Math.max(t.bottom - (u.value + o + Bs + zs), 0), f = c >= 140 || c >= d;
			return r <= 0 ? {
				className: "below",
				style: { display: "none" }
			} : {
				className: f ? "above" : "below",
				style: f ? {
					left: `${s}px`,
					bottom: `${Math.max(0, e.bottom - u.value + Bs)}px`,
					maxWidth: `${r}px`,
					maxHeight: `${c}px`
				} : {
					left: `${s}px`,
					top: `${u.value + o + Bs}px`,
					maxWidth: `${r}px`,
					maxHeight: `${d}px`
				}
			};
		}), j = (e) => {
			f.value && D(!1), d.value = !0, g = e.clientX, _ = e.clientY, v = l.value, y = u.value, e.currentTarget.setPointerCapture(e.pointerId);
		}, M = (e) => {
			d.value && (l.value = v + (e.clientX - g), u.value = y + (e.clientY - _), S());
		}, N = (e) => {
			d.value && (d.value = !1, e.currentTarget.releasePointerCapture(e.pointerId), m = l.value, h = u.value, C(), w(), Math.abs(e.clientX - g) < 5 && Math.abs(e.clientY - _) < 5 && i.togglePanel());
		}, ee = () => {
			f.value ? D() : w();
		}, P = () => {
			w();
		}, te = Z(() => {
			let e = r.state.customBubbleIcon;
			return e ? {
				backgroundImage: `url(${e})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat"
			} : {};
		});
		return (e, n) => (K(), q("div", {
			class: I(["floating-bubble-container", {
				"is-docked": f.value,
				"is-dragging": d.value,
				"is-mobile": V(a)
			}]),
			style: F({
				left: `${l.value}px`,
				top: `${u.value}px`
			})
		}, [J("div", {
			class: I(["feed-stream", A.value.className]),
			style: F(A.value.style)
		}, [Y(Qo, { name: "feed-slide" }, {
			default: wn(() => [(K(!0), q(G, null, U(V(t).state.queue, (e) => (K(), q("div", {
				key: e.id,
				class: I(["feed-item", [e.level, {
					clickable: !!e.panelTabId,
					"with-chips": !!e.chips?.length
				}]]),
				onClick: (t) => k(e.panelTabId)
			}, [J("div", { class: I(["feed-indicator", e.source]) }, null, 2), J("div", js, [
				J("div", Ms, [J("span", Ns, L(e.title), 1), e.repeatCount > 1 ? (K(), q("span", Ps, "x" + L(e.repeatCount), 1)) : X("", !0)]),
				e.message ? (K(), q("span", Fs, L(e.message), 1)) : X("", !0),
				e.chips?.length ? (K(), q("div", Is, [(K(!0), q(G, null, U(e.chips, (t, n) => (K(), q("span", {
					key: `${e.id}-${n}-${t.tone}-${t.label}`,
					class: "feed-chip"
				}, [J("span", { class: I(["feed-chip-dot", t.tone]) }, null, 2), J("span", null, L(t.label), 1)]))), 128))])) : X("", !0)
			])], 10, As))), 128))]),
			_: 1
		})], 6), J("div", {
			class: I(["bubble-btn", { "is-transparent": V(r).state.customBubbleBgTransparent && V(r).state.customBubbleIcon }]),
			style: F(te.value),
			onPointerdown: _s(j, ["stop", "prevent"]),
			onPointermove: M,
			onPointerup: N,
			onMouseenter: ee,
			onMouseleave: P
		}, [V(r).state.customBubbleIcon ? X("", !0) : (K(), q("span", Ls, "</>")), p.value > 0 ? (K(), q("span", Rs, L(p.value), 1)) : X("", !0)], 38)], 6));
	}
}), Gs = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ks = /* @__PURE__ */ Gs(Ws, [["__scopeId", "data-v-7998d7b1"]]), qs = {
	key: 0,
	class: "main-panel-header"
}, Js = { class: "main-panel-title" }, Ys = {
	key: 1,
	class: "main-panel-empty"
}, Xs = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
	__name: "MainPanel",
	setup(e) {
		let { registry: t, shell: n, i18n: r } = Ds(), i = Z(() => t.getActiveFeatures()[0] ?? null), a = Z(() => i.value ? r.t(i.value.titleKey) : r.t("novelSpice.title")), o = Z(() => {
			let e = i.value;
			return !e || e.id !== "novel-spice" ? !1 : e.controller.state?.view === "reader";
		});
		return (e, t) => (K(), q("div", {
			class: "main-panel-backdrop",
			onClick: t[3] ||= (e) => V(n).closePanel()
		}, [J("div", {
			class: "main-panel-window",
			onClick: t[2] ||= _s(() => {}, ["stop"])
		}, [o.value ? X("", !0) : (K(), q("header", qs, [J("h2", Js, L(a.value), 1), J("button", {
			class: "main-panel-close",
			"aria-label": "关闭",
			onClick: t[0] ||= (e) => V(n).closePanel()
		}, "✕")])), J("div", { class: I(["main-panel-body", { "main-panel-body--reader": o.value }]) }, [i.value ? (K(), ia(Pr(i.value.component), {
			key: 0,
			controller: i.value.controller
		}, null, 8, ["controller"])) : (K(), q("div", Ys, [
			t[4] ||= J("p", { class: "main-panel-empty-title" }, "小说加料器没有启用", -1),
			t[5] ||= J("p", { class: "main-panel-empty-hint" }, "请到酒馆的扩展设置里开启「小说加料器」。", -1),
			J("button", {
				class: "main-panel-empty-btn",
				onClick: t[1] ||= (e) => V(n).closePanel()
			}, "关闭")
		]))], 2)])]));
	}
}), [["__scopeId", "data-v-b0681355"]]), Zs = /* @__PURE__ */ cr({
	__name: "App",
	setup(e) {
		let { layout: t, shell: n } = Ds(), r = Z(() => n.state.panelOpen), i = Z(() => ({
			"--ttce-viewport-left": `${t.state.viewportFrame.left}px`,
			"--ttce-viewport-top": `${t.state.viewportFrame.top}px`,
			"--ttce-viewport-width": `${t.state.viewportFrame.width}px`,
			"--ttce-viewport-height": `${t.state.viewportFrame.height}px`,
			"--ttce-safe-inset-top": `${t.state.safeInsets.top}px`,
			"--ttce-safe-inset-right": `${t.state.safeInsets.right}px`,
			"--ttce-safe-inset-bottom": `${t.state.safeInsets.bottom}px`,
			"--ttce-safe-inset-left": `${t.state.safeInsets.left}px`
		}));
		return (e, t) => (K(), q("div", {
			class: "ttce-shell-root",
			style: F(i.value)
		}, [Y(Ks), Y(to, { name: "fade" }, {
			default: wn(() => [r.value ? (K(), ia(Xs, { key: 0 })) : X("", !0)]),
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
function $(e, t) {
	return t ? e.chapters.findIndex((e) => e.id === t) : -1;
}
function gc(e, t) {
	return $(e, t.chapterId);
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
	let a = $(t, n.chapterId);
	if (a < 0) return r;
	for (let e of i) {
		if (gc(t, e) > a) break;
		yc(r, e.data);
	}
	return r;
}
function xc(e, t, n) {
	let r = $(t, n);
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
	let n = $(e, t);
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
var ul = "你是小说角色状态整理助手。请根据角色基础档案、上一状态（含所在章节）以及从上一状态到目标位置（加料位置或所选章节末尾，以用户消息中的目标位置为准）之间的原文，判断截至该目标位置，该角色是否需要新增一条状态记录。\n\n只输出一个 JSON 对象，格式二选一：\n无需新建：{\"needNewState\": false, \"reason\": \"简短原因\"}\n需要新建：{\"needNewState\": true, \"reason\": \"简短原因\", \"state\": {\"status\": \"…\", \"...\": \"…\"}}\n\n规则：\n1. 只记录有原文依据的变化，不要续写、不要补设定、不要猜测原文没有写明的内容。\n2. 只返回相对上一状态发生变化的字段；没有变化的字段不要返回。每个字段填写变化后的完整描述，要能脱离上下文直接读懂。\n3. state 只能使用这些字段：status（处境/健康）、location（位置）、identity（身份）、appearance（外貌/体征）、outfit（衣着）、personality（性格）、abilities（能力）、knowledge（已知信息）、goal（当前目标）、relations（与重要人物的关系）、notes（其他重要事项）。\n4. 外貌、衣着、身份、性格、能力等都可能变化（受伤、换装、伪装、变身、成长等）；有变化就记录。\n5. 只参考目标位置之前的原文，不要利用之后的情节，也不要在状态中提前写后续发展。\n6. 没有上一状态时，根据已有的原文建立初始状态；若原文确实没有任何可用信息，返回 {\"needNewState\": false, \"reason\": \"原文不足\"}。\n7. 不要输出 Markdown 代码块、解释、思考过程或任何 JSON 以外的文字。";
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
	let { book: t, character: n, previousState: r, currentChapterId: i } = e, a = $(t, i);
	if (a < 0) return "";
	let o = r ? $(t, r.chapterId) : -1, s = o >= 0 && o <= a ? o : 0, c = zc(e.currentAnchor, t.chapters[a].text.length), l = [];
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
	let { book: t, character: n, previousState: r } = e, i = e.scope === "chapter", a = r ? bc(n, t, { stateId: r.id }) : vc(n), o = $(t, e.currentChapterId), s = o >= 0 ? t.chapters[o] : null, c = i && s ? s.text.length : zc(e.currentAnchor, s?.text.length ?? 0), l = pl({
		...e,
		currentAnchor: c
	}), u = s && o >= 0 ? `第 ${o + 1} 章《${s.title}》` : "未知章节", d = s ? Math.round(c / Math.max(1, s.text.length) * 100) : 0, f = n.aliases.length > 0 ? `（别名：${n.aliases.join("、")}）` : "", p = [`【角色】${n.name}${f}`, `【角色基础档案】\n${hl(n)}`];
	if (r) {
		let e = Oc(t, r.chapterId), n = r.note.trim() ? `\n建立说明：${r.note.trim()}` : "";
		p.push(`【上一状态（${e}）】\n${ml(a)}${n}`);
	} else p.push("【上一状态】\n无历史状态。请根据角色基础档案和下方原文，建立当前章节的初始状态。");
	return p.push(i ? `【当前章节与位置】\n${u}，目标位置为所选章节末尾（只可参考该章节及之前的原文）。` : `【当前章节与位置】\n${u}，加料位置约在章节原文的 ${d}% 处（只可参考该位置之前的原文）。`), p.push(`【从上一状态到${i ? "所选章节末尾" : "当前加料位置"}之间的相关原文】\n${l || "（没有可参考的区间原文）"}`), i && p.push("【说明】\n本次是角色库的「添加状态」，目标位置是所选章节末尾；若系统提示词提到加料位置，按所选章节末尾理解。"), p.push(i ? "请判断截至所选章节末尾，该角色是否需要新增一条状态记录；只返回 JSON。" : "请判断截至当前加料位置，该角色是否需要建立新状态；只返回 JSON。"), {
		systemPrompt: e.systemPrompt?.trim() || ul,
		prompt: p.join("\n\n"),
		previousStateData: a,
		materialChars: l.length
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
function yl(e, t, n) {
	let r = n.trim();
	r && e.push(`${t}：${r}`);
}
function bl(e, t, n) {
	let r = n ? bc(t, e, { stateId: n.id }) : vc(t), i = t.aliases.length > 0 ? `（别名：${t.aliases.join("、")}）` : "", a = t.role.trim() ? `｜定位：${t.role.trim()}` : "", o = [`● ${t.name}${i}${a}`];
	if (yl(o, "摘要", t.summary), yl(o, "身份", r.identity), yl(o, "外貌", r.appearance), yl(o, "衣着", r.outfit), yl(o, "性格", r.personality), yl(o, "说话方式", t.speechStyle), yl(o, "能力", r.abilities), yl(o, "动机", t.motivation), yl(o, "关系", r.relations), n) {
		let t = $(e, n.chapterId), i = t >= 0 ? e.chapters[t] : null;
		yl(o, "状态章节", i ? `第 ${t + 1} 章《${i.title}》` : "未知章节"), yl(o, "当前处境", r.status), yl(o, "当前位置", r.location), yl(o, "已知信息", r.knowledge), yl(o, "当前目标", r.goal), yl(o, "其他", r.notes);
	} else yl(o, "状态章节", "未引用角色状态，仅使用基础档案");
	return o.join("\n");
}
function xl(e, t, n) {
	let r = Cc(e, t, n);
	if (!r) return {
		latest: null,
		gap: null,
		chapterIndex: null
	};
	let i = $(t, n), a = gc(t, r);
	return {
		latest: r,
		gap: i >= 0 && a >= 0 ? i - a : null,
		chapterIndex: a >= 0 ? a : null
	};
}
var Sl = "你是小说角色识别助手。请从给出的章节原文节选中找出有名字或称呼的人物，输出可供用户创建新角色条目的候选列表。\n\n只输出一个 JSON 数组（不要 Markdown 代码块、不要解释、不要思考过程），最多 8 项，按在本段原文中的重要程度排序：\n[{\"name\": \"最常用的名字\", \"aliases\": [\"别名\", \"称呼\"], \"reason\": \"一句话依据（30 字以内）\"}]\n\n规则：\n1. 只列出原文中明确出现、可以指认的人物；不要把地名、组织名、物品名当作人物。\n2. 排除“已有角色”名单里的人物（包括其别名）；如果没有可列出的新人物，输出 []。\n3. 只根据原文，不要猜测没有出现的设定。\n4. name 优先使用全名；没有全名时使用原文中最稳定的称呼。", Cl = "你是小说角色档案整理助手。请根据“目标角色”和下方提供的章节原文节选，为该角色生成角色档案，并给出截至目标章节末尾的初始状态。只能使用原文中有依据的信息；没有依据的字段留空字符串，不要编造。\n\n只输出一个 JSON 对象（不要 Markdown 代码块、不要解释或思考过程）：\n{\n  \"found\": true,\n  \"name\": \"角色名\",\n  \"aliases\": [\"别名\"],\n  \"role\": \"定位（主角/配角/反派等）\",\n  \"summary\": \"1-2 句概括\",\n  \"identity\": \"身份/出身/所属\",\n  \"appearance\": \"基础外貌/体征\",\n  \"outfit\": \"常见衣着\",\n  \"personality\": \"性格/行为准则\",\n  \"speechStyle\": \"说话方式/口头禅\",\n  \"abilities\": \"能力/技能/弱点\",\n  \"motivation\": \"目标/动机/恐惧\",\n  \"relations\": \"与重要人物的关系\",\n  \"notes\": \"其他补充\",\n  \"tags\": [\"标签\"],\n  \"state\": {\n    \"status\": \"处境/健康\",\n    \"location\": \"位置\",\n    \"identity\": \"身份\",\n    \"appearance\": \"外貌\",\n    \"outfit\": \"衣着\",\n    \"personality\": \"性格\",\n    \"abilities\": \"能力\",\n    \"knowledge\": \"已知信息\",\n    \"goal\": \"当前目标\",\n    \"relations\": \"关系\",\n    \"notes\": \"其他重要事项\"\n  },\n  \"reason\": \"简短依据\"\n}\n如果提供的原文中没有该角色，返回 {\"found\": false, \"reason\": \"原文中没有找到该角色\"}。\n\n规则：\n1. 档案描述要归纳原文，不要大段照抄；无法确定的字段留空，不要补写臆测设定。\n2. state 表示截至目标章节末尾（以提供的原文为准）的当前状态。同名状态字段如与档案不同，填写当前值；与档案相同或没有信息时可以留空。\n3. 参考“章节标题线索”和原文节选；原文被省略的部分不要凭空补完。\n4. 只使用目标章节及之前的内容，不要提前写之后的发展。";
function wl(e) {
	return [...new Set(e.map((e) => e.trim().toLocaleLowerCase()).filter(Boolean))];
}
function Tl(e, t) {
	let n = e.toLocaleLowerCase();
	return t.some((e) => n.includes(e));
}
function El(e, t, n, r = null) {
	let i = $(e, t);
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
function Dl(e, t, n, r) {
	let i = e.chapters[t];
	return `【第 ${t + 1} 章《${i.title}》${r ? "（节选）" : ""}】\n${n}`;
}
function Ol(e, t, n) {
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
function kl(e) {
	let { book: t } = e, n = $(t, e.targetChapterId);
	if (n < 0) return "";
	let r = wl(e.tokens), i = Math.max(800, Math.floor(e.maxChars)), a = t.chapters.slice(0, n + 1).map((e, n) => Dl(t, n, e.text, !1)).join("\n\n");
	if (a.length <= i) return a;
	let o = /* @__PURE__ */ new Map(), s = i, c = (e, n, r) => {
		if (!n.trim()) return !1;
		let i = Dl(t, e, n, r).length + 4;
		return i > s ? !1 : (o.set(e, {
			text: n,
			excerpt: r
		}), s -= i, !0);
	}, l = t.chapters[n], u = Dl(t, n, "", !0).length + 4, d = Math.max(300, Math.min(i - u, Math.floor(i * .6))), f = l.text.length <= d ? l.text : Ol(l.text, r, d);
	if (c(n, f, f.trim() !== l.text.trim()), r.length > 0) {
		let e = [];
		for (let i = 0; i < n; i += 1) Tl(t.chapters[i].text, r) && e.push(i);
		let i = (e, n) => {
			if (o.has(e) || s < 400) return;
			let i = Dl(t, e, "", !0).length + 4, a = Math.min(n, s - i);
			if (a < 200) return;
			let l = fl(t.chapters[e].text, r, a);
			l && c(e, l, !0);
		};
		if (e.length > 0) {
			i(e[0], 3e3);
			for (let t = e.length - 1; t >= 1 && !(s < 400); --t) i(e[t], 2500);
		}
		if (![...o.keys()].some((e) => e !== n) && n > 0 && s > 500) {
			let e = n - 1, r = Dl(t, e, "", !0).length + 4, i = Math.min(1e3, s - r);
			i > 0 && c(e, dl(t.chapters[e].text, i), !0);
		}
	} else if (n > 0) {
		let e = n - 1, r = Dl(t, e, "", !0).length + 4, i = Math.min(2e3, s - r);
		i > 0 && c(e, dl(t.chapters[e].text, i), !0);
	}
	return [...o.entries()].sort((e, t) => e[0] - t[0]).map(([e, n]) => Dl(t, e, n.text, n.excerpt)).join("\n\n");
}
function Al(e, t) {
	let n = e.chapters.slice(0, t + 1).map((e, t) => `第 ${t + 1} 章《${e.title}》`).join("；");
	return n.length > 1500 ? `${n.slice(0, 1500)}……` : n;
}
function jl(e) {
	let t = $(e.book, e.chapterId), n = El(e.book, e.chapterId, e.maxContextChars, e.focusAnchor ?? null), r = t >= 0 ? e.book.chapters[t] : null, i = r && t >= 0 ? `第 ${t + 1} 章《${r.title}》` : "未知章节", a = e.existingNames.map((e) => e.trim()).filter(Boolean), o = a.length > 0 ? a.slice(0, 100).join("、") + (a.length > 100 ? " 等" : "") : "（无）";
	return {
		systemPrompt: Sl,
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
function Ml(e) {
	let t = $(e.book, e.targetChapterId), n = (e.aliases ?? []).map((e) => e.trim()).filter(Boolean), r = kl({
		book: e.book,
		targetChapterId: e.targetChapterId,
		tokens: [e.name, ...n],
		maxChars: e.maxContextChars
	}), i = t >= 0 ? e.book.chapters[t] : null, a = i && t >= 0 ? `第 ${t + 1} 章《${i.title}》` : "未知章节", o = n.length > 0 ? `（别名：${n.join("、")}）` : "", s = t >= 0 ? Al(e.book, t) : "（无）";
	return {
		systemPrompt: Cl,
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
function Nl(e) {
	let t = e.trim();
	t = t.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim();
	let n = t.match(/^```(?:json)?\s*\n?([\s\S]*?)\n?```$/i);
	return n && (t = n[1].trim()), t;
}
function Pl(e) {
	let t = Nl(e), n = t.indexOf("{"), r = t.indexOf("["), i = -1, a = "}";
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
function Fl(e) {
	return typeof e == "string" ? e.trim() : "";
}
function Il(e) {
	if (!Array.isArray(e)) return [];
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (typeof r != "string") continue;
		let e = r.trim();
		!e || n.has(e) || (n.add(e), t.push(e));
	}
	return t;
}
function Ll(e) {
	let t = Pl(e), n = null;
	if (Array.isArray(t) ? n = t : t && typeof t == "object" && Array.isArray(t.characters) && (n = t.characters), !n) throw Error("AI 返回的角色候选不是 JSON 数组。");
	let r = [], i = /* @__PURE__ */ new Set();
	for (let e of n) {
		if (!e || typeof e != "object" || Array.isArray(e)) continue;
		let t = e, n = Fl(t.name).slice(0, 120);
		if (!(!n || i.has(n)) && (i.add(n), r.push({
			name: n,
			aliases: Il(t.aliases).filter((e) => e !== n).slice(0, 20),
			reason: Fl(t.reason)
		}), r.length >= 8)) break;
	}
	return r;
}
function Rl(e, t) {
	let n = Pl(e);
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
	].some((e) => Fl(r[e]).length > 0) || !!r.state;
	else throw Error("AI 返回的角色档案缺少布尔字段 found。");
	let o = Fl(r.reason);
	if (!a) return {
		found: !1,
		reason: o || "原文中没有找到该角色",
		profile: null,
		stateOverrides: {}
	};
	let s = t.name.trim(), c = Fl(r.name), l = s || c;
	if (!l) return {
		found: !1,
		reason: o || "AI 没有返回可用的角色名",
		profile: null,
		stateOverrides: {}
	};
	let u = (t.aliases ?? []).map((e) => e.trim()).filter(Boolean), d = Il(r.aliases), f = fc(), p = hc({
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
var zl = "你是一位资深的中文小说编辑兼创作者，擅长在不破坏原作风格和设定的前提下为小说“加料”（补写、扩写、润色）。\n\n写作要求：\n1. 严格只输出一个 JSON 对象，格式为 {\"content\":\"要插入的最终文字\",\"summary\":\"这段加料的摘要\"}。content 只放要插入的正文；summary 用 150-300 字概括这段加料的内容、作用与关键信息。不要输出解释、标题、编号、注释，不要使用 Markdown 代码块，也不要复述原文。\n2. 严格贴合小说已有的文风、人称、时态、语气、称呼和人物性格。\n3. 内容要与插入点前后的文字自然衔接，不违反既有剧情设定；除非用户要求，不要引入突兀的大转折。\n4. 若提供了“当前草稿”，请在保留其可取之处的基础上按要求继续优化，而不是另起炉灶。\n5. 若提供了“作者关注的原文片段”，要有针对性地围绕它来写。\n6. 可适当使用细节、动作、对话、心理和环境描写，但不要空泛堆砌形容词。\n7. 若提供了“角色参考”，严格保持角色的身份、性格、说话方式、能力和当前状态一致；不要让角色知道其尚未获知的信息，也不要凭空改动设定。\n8. 上下文中的已有加料会以【加料开始】/【加料结束】包裹并单独提供摘要。它们只是独立参考，不参与原文的上下文结构连贯性：不要把它们当作原文的前后句，也不要重复它们的内容。";
function Bl(e) {
	return e.relation === "anchor" ? "与插入点同位置" : `位于插入点${e.relation === "before" ? "前文" : "后文"}，距插入点约 ${e.distance} 字`;
}
function Vl(e) {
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
				`位置：${Bl(e)}`,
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
		systemPrompt: e.systemPrompt?.trim() || zl,
		prompt: n.join("\n\n")
	};
}
function Hl(e) {
	let t = e.trim();
	t = t.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim();
	let n = t.match(/^```[^\n]*\n([\s\S]*?)\n```$/);
	return n && (t = n[1].trim()), t = t.replace(/^(?:加料内容|加料结果|最终文字|输出)\s*[:：]\s*/, "").trim(), t;
}
function Ul(e) {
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
function Wl(e) {
	let t = Rc(e).replace(/\s+/g, " ").trim();
	return t.length > 300 ? `${t.slice(0, 299)}…` : t;
}
function Gl(e) {
	let t = e.trim().replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim(), n = Ul(t);
	if (n) try {
		let e = JSON.parse(n);
		if (e && typeof e == "object" && !Array.isArray(e)) {
			let t = e;
			if (typeof t.content == "string") {
				let e = Hl(t.content), n = typeof t.summary == "string" ? Wl(t.summary) : "";
				if (e.trim()) return {
					content: e,
					summary: n
				};
			}
		}
	} catch {}
	return {
		content: Hl(t),
		summary: ""
	};
}
//#endregion
//#region src/features/novel-spice/preset.ts
var Kl = "补充说明：本次调用会加载酒馆的当前预设，预设里的文风、语言习惯、写作规则和禁用事项请尽量遵守；但本次的实际任务是「为小说指定位置加料」，不是继续进行角色扮演聊天。如果预设内容要求你扮演角色、以第一人称回复、继续当前对话或只输出特定格式，请以本任务的加料要求和输出要求为准，只输出要插入的正文。";
function ql(e, t) {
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
			content: Kl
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
		prompt: `${e.prompt}${r ? `\n\n${r}` : ""}\n\n${Kl}`
	};
}
//#endregion
//#region src/features/novel-spice/storage.ts
var Jl = "novel-spice", Yl = "meta", Xl = "novels", Zl = "memory", Ql = "index", $l = "settings", eu = "novel-spice-backup", tu = {
	contextBefore: 1200,
	contextAfter: 600,
	responseLength: 0,
	systemPrompt: zl,
	markInsertionsOnExport: !1,
	applyCurrentPreset: !0,
	characterStateSystemPrompt: ul,
	characterStateMaxGap: 10,
	characterStateContextChars: tc
};
function nu(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ru(e, t, n, r) {
	let i = typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" ? Number(e) : NaN;
	return Number.isFinite(i) ? Math.max(t, Math.min(n, Math.round(i))) : r;
}
function iu(e) {
	let t = nu(e) ? e : {};
	return {
		contextBefore: ru(t.contextBefore, 200, 8e3, tu.contextBefore),
		contextAfter: ru(t.contextAfter, 200, 8e3, tu.contextAfter),
		responseLength: ru(t.responseLength, 0, 32e3, tu.responseLength),
		systemPrompt: typeof t.systemPrompt == "string" && t.systemPrompt.trim() ? t.systemPrompt : tu.systemPrompt,
		markInsertionsOnExport: !!t.markInsertionsOnExport,
		applyCurrentPreset: typeof t.applyCurrentPreset == "boolean" ? t.applyCurrentPreset : tu.applyCurrentPreset,
		characterStateSystemPrompt: typeof t.characterStateSystemPrompt == "string" && t.characterStateSystemPrompt.trim() ? t.characterStateSystemPrompt : tu.characterStateSystemPrompt,
		characterStateMaxGap: ru(t.characterStateMaxGap, 0, 999, tu.characterStateMaxGap),
		characterStateContextChars: ru(t.characterStateContextChars, nc, rc, tu.characterStateContextChars)
	};
}
function au(e) {
	if (!nu(e) || typeof e.id != "string" || typeof e.title != "string") return null;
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
function ou(e) {
	return !nu(e) || !Array.isArray(e.novels) ? [] : e.novels.map((e) => au(e)).filter((e) => e !== null);
}
function su(e) {
	let t = e.getExtensionStore(), n = Jl, r = Promise.resolve(), i = (e) => {
		let t = r.then(e, e);
		return r = t.then(() => void 0, () => void 0), t;
	}, a = async () => {
		let e = await t.tryGetJson({
			namespace: n,
			table: Yl,
			key: Ql
		});
		if (e.found) return ou(e.value);
		let r = await t.listKeys({
			namespace: n,
			table: Xl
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
			table: Yl,
			key: Ql,
			value: { novels: r }
		});
	}, s = async (e) => {
		let r = await t.tryGetJson({
			namespace: n,
			table: Xl,
			key: e
		});
		return r.found ? Yc(r.value) : null;
	}, c = async (e) => {
		let r = await t.tryGetJson({
			namespace: n,
			table: Zl,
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
				table: Xl,
				key: e.id,
				value: e
			});
			let r = Jc(e);
			return await l(r), r;
		}),
		deleteNovel: (e) => i(async () => {
			await t.deleteJson({
				namespace: n,
				table: Xl,
				key: e
			}), await t.deleteJson({
				namespace: n,
				table: Zl,
				key: e
			}), await o((await a()).filter((t) => t.id !== e));
		}),
		loadMemory: (e) => i(() => c(e)),
		saveMemory: (e) => i(async () => {
			let r = Zc(e, e.bookId);
			if (!r) throw Error("阅读记忆数据无效，无法保存。");
			await t.setJson({
				namespace: n,
				table: Zl,
				key: r.bookId,
				value: r
			});
		}),
		deleteMemory: (e) => i(async () => {
			await t.deleteJson({
				namespace: n,
				table: Zl,
				key: e
			});
		}),
		loadSettings: () => i(async () => {
			let e = await t.tryGetJson({
				namespace: n,
				table: Yl,
				key: $l
			});
			return iu(e.found ? e.value : null);
		}),
		saveSettings: (e) => i(async () => {
			await t.setJson({
				namespace: n,
				table: Yl,
				key: $l,
				value: iu(e)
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
				table: Yl,
				key: $l
			});
			return {
				format: eu,
				version: 3,
				exportedAt: Date.now(),
				settings: iu(o.found ? o.value : null),
				novels: r,
				memories: i
			};
		}),
		importBackup: (e) => i(async () => {
			if (!nu(e) || !Array.isArray(e.novels)) throw Error("不是小说加料器的备份文件（缺少 novels 列表）。");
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
				table: Xl,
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
					table: Zl,
					key: e.id,
					value: r
				}) : await t.deleteJson({
					namespace: n,
					table: Zl,
					key: e.id
				});
			}
			let d = null;
			return e.settings !== void 0 && (d = iu(e.settings), await t.setJson({
				namespace: n,
				table: Yl,
				key: $l,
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
function cu(e = /* @__PURE__ */ new Date()) {
	let t = (e) => String(e).padStart(2, "0");
	return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`;
}
function lu(e, t = "novel") {
	return e.replace(/[\\/:*?"<>|]/g, "_").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || t;
}
function uu(e, t, n = "text/plain;charset=utf-8") {
	let r = new Blob([t], { type: n }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = e, a.rel = "noopener", a.style.display = "none", document.body.appendChild(a), a.click(), a.remove(), window.setTimeout(() => URL.revokeObjectURL(i), 6e4);
}
function du(e, t) {
	try {
		return new TextDecoder(t, { fatal: !0 }).decode(e);
	} catch {
		return null;
	}
}
async function fu(e) {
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
	let r = du(t, "utf-8");
	if (r !== null) return {
		text: r,
		encoding: "utf-8"
	};
	for (let e of ["gb18030", "big5"]) {
		let n = du(t, e);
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
function pu(e) {
	return e instanceof Error && e.message ? e.message : typeof e == "string" && e ? e : "发生了未知错误。";
}
function mu(e) {
	let t = /* @__PURE__ */ At({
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
		settings: { ...tu },
		settingsDraft: null,
		dialog: null,
		pendingDeleteNovel: null,
		pendingDataImport: null,
		toast: null
	}), n = null, r = null, i = 0, a = () => (n ||= su(e.host), n), o = () => {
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
				s(pu(e), "error");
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
	An(() => t.dialog, (e) => {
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
		let i = xl(e, r, n);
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
	}, D = (e, n) => {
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
	}, O = () => {
		let e = t.dialog, n = t.activeNovel, r = u();
		if (!e || !n || !r) return;
		let i = $(n, r.id), a = [], o = /* @__PURE__ */ new Set();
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
		let s = D(e, r);
		for (let e of jc(n.characters, s)) o.has(e.id) || (o.add(e.id), a.push(E(e, r.id)));
		e.characterPlan = a;
	}, k = (e, n, r) => {
		let i = t.activeNovel;
		if (!i) return;
		let a = xl(n, i, r);
		if (!a.latest || a.gap === null) {
			e.use = "profile", e.stateId = null, e.stateChapterId = null, e.stateChapterIndex = null, e.gap = null;
			return;
		}
		e.use = "state", e.stateId = a.latest.id, e.stateChapterId = a.latest.chapterId, e.stateChapterIndex = a.chapterIndex, e.gap = a.gap;
	}, A = (e, n, r) => {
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
		}, O(), v(t.dialog), h(150);
	}, j = (e) => {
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
		}, O(), v(t.dialog), h(150);
	}, M = () => {
		t.memory?.dialog && (t.memory.dialog = null, t.memory.updatedAt = Date.now(), h(150));
	};
	return {
		state: t,
		async activate() {
			if (!t.ready) try {
				n = su(e.host);
				let [r, i] = await Promise.all([n.loadSettings(), n.loadIndex()]);
				t.settings = r, t.novels = i, t.ready = !0, t.initError = null;
			} catch (e) {
				t.initError = pu(e);
			}
		},
		async deactivate() {
			t.dialog && v(t.dialog), await g(), o(), t.dialog = null, t.settingsDraft = null, t.pendingDeleteNovel = null, t.pendingDataImport = null;
		},
		async importNovelFile(e) {
			await c("正在导入小说…", async () => {
				if (e.size > 50 * 1024 * 1024) throw Error("文件超过 50 MB，暂不支持导入这么大的小说。");
				let n = await fu(e);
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
				let r = ll(n, { markInsertions: t.settings.markInsertionsOnExport }), i = `${lu(n.title)}.txt`;
				uu(i, r, "text/plain;charset=utf-8"), s(`已导出 ${i}`, "success");
			});
		},
		async exportAllData() {
			await c("正在打包数据…", async () => {
				let e = await a().exportBackup(), t = JSON.stringify(e, null, 2);
				uu(`novel-spice-backup-${cu()}.json`, t, "application/json;charset=utf-8"), s(`已导出 ${e.novels.length} 本小说、${e.memories.length} 条记忆与设置`, "success");
			});
		},
		async requestDataImport(e) {
			try {
				if (e.size > 100 * 1024 * 1024) throw Error("备份文件超过 100 MB，无法导入。");
				let n = await fu(e), r;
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
				s(pu(e), "error");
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
		openCreateDialog: A,
		openEditDialog: j,
		closeDialog() {
			t.dialog && (v(t.dialog), h(150)), t.dialog = null;
		},
		discardDialog() {
			t.dialog = null, M();
		},
		resumeRememberedDialog: () => {
			let e = t.activeNovel, n = t.memory?.dialog;
			if (!e || !n) return;
			let r = e.chapters.find((e) => e.id === n.chapterId);
			if (!r) {
				M(), s("上次加料所在的章节已不存在。", "error");
				return;
			}
			if (t.activeChapterId !== r.id && (t.activeChapterId = r.id, b(r.id)), n.insertionId) {
				let e = r.insertions.find((e) => e.id === n.insertionId);
				if (!e) {
					M(), s("上次编辑的加料已被删除。", "error");
					return;
				}
				j(e.id);
				return;
			}
			A(r.id, zc(n.anchor, r.text.length), n.selectedText || void 0);
		},
		clearRememberedDialog: M,
		openCharacterSetup() {
			let e = t.dialog;
			!e || e.isGenerating || e.characterBusyId || (O(), e.characterSetupOpen = !0, e.characterError = null, e.characterMessage = null);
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
			let c = s.states.find((e) => e.id === n), l = c ? gc(i, c) : -1, d = $(i, a.id);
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
					let t = r.characters.find((t) => t.id === e), o = t?.states.find((e) => e.id === a.stateId), s = o && t ? gc(r, o) : -1, c = $(r, i.id);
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
			let s = $(r, i.id), c = a.use === "state" && a.stateId ? o.states.find((e) => e.id === a.stateId) : null, l = c ? gc(r, c) : -1;
			c && l >= 0 && l <= s ? (a.stateChapterId = c.chapterId, a.stateChapterIndex = l, a.gap = s - l) : k(a, o, i.id), a.needsDecision = !0, a.autoSelected = !1, n.characterError = null, n.characterMessage = null;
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
						previousState: xl(o, i, a.id).latest,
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
						s.use = "state", s.stateId = n.id, s.stateChapterId = a.id, s.stateChapterIndex = $(i, a.id), s.gap = 0, s.needsDecision = !1, s.autoSelected = !1, r.characterMessage = `已为「${o.name}」建立${Oc(i, a.id)}的状态。`;
						return;
					}
					let l = xl(o, i, a.id);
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
					r.characterError = pu(e);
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
			let i = n === t.activeChapterId ? t.memory?.scrollAnchor ?? null : null, a = jl({
				book: r,
				chapterId: n,
				existingNames: r.characters.flatMap((e) => [e.name, ...e.aliases]),
				maxContextChars: t.settings.characterStateContextChars,
				focusAnchor: i
			}), o = Ll(await e.host.generateText({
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
			let s = i.map((e) => e.trim()).filter(Boolean), c = Ml({
				book: a,
				targetChapterId: n,
				name: o,
				aliases: s,
				maxContextChars: t.settings.characterStateContextChars
			});
			return Rl(await e.host.generateText({
				systemPrompt: c.systemPrompt,
				prompt: c.prompt
			}), {
				name: o,
				aliases: s
			});
		},
		async generateCharacterStateForChapter(n, r) {
			let i = t.activeNovel;
			if (!i) throw Error("请先打开一本小说。");
			let a = i.characters.find((e) => e.id === n);
			if (!a) throw Error("没有找到这个角色。");
			let o = i.chapters.find((e) => e.id === r);
			if (!o) throw Error("没有找到这个章节。");
			if (t.busyLabel || t.dialog?.isGenerating || t.dialog?.characterBusyId) throw Error("当前有操作正在进行，请稍后再试。");
			let s = xl(a, i, r), c = gl({
				book: i,
				character: a,
				previousState: s.latest,
				currentChapterId: r,
				currentAnchor: o.text.length,
				maxContextChars: t.settings.characterStateContextChars,
				systemPrompt: t.settings.characterStateSystemPrompt,
				scope: "chapter"
			});
			return {
				...vl(await e.host.generateText({
					systemPrompt: c.systemPrompt,
					prompt: c.prompt
				}), c.previousStateData),
				previousStateId: s.latest?.id ?? null,
				previousChapterId: s.latest?.chapterId ?? null,
				materialChars: c.materialChars
			};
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
				return n.characters = o, s(pu(e), "error"), !1;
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
				return await C(), t.dialog && O(), s("角色已删除", "success"), !0;
			} catch (e) {
				return n.characters = r, s(pu(e), "error"), !1;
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
				return await C(), t.dialog && O(), s("角色状态已保存", "success"), !0;
			} catch (e) {
				return i.states = o, i.updatedAt = c, s(pu(e), "error"), !1;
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
				return await C(), t.dialog && O(), s("角色状态已删除", "success"), !0;
			} catch (e) {
				return i.states = a, i.updatedAt = o, s(pu(e), "error"), !1;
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
			O();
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
				c.push(bl(i, t, n));
			}
			let l = c.join("\n\n");
			r.isGenerating = !0, r.error = null;
			try {
				let o = ql(Vl({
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
				}), t.settings.applyCurrentPreset ? e.host.getCurrentPresetSnapshot() : null), s = Gl(await e.host.generateText({
					systemPrompt: o.systemPrompt,
					prompt: o.prompt,
					responseLength: t.settings.responseLength
				}));
				if (!s.content.trim()) throw Error("AI 返回内容为空，请重试。");
				r.draft.trim() && (r.draftHistory.push(r.draft), r.draftSummaryHistory.push(r.draftSummary)), r.draft = s.content, r.draftSummary = s.summary, r.feedback = "", r.rounds += 1;
			} catch (e) {
				r.error = pu(e);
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
				o && c !== void 0 && l !== void 0 ? (o.content = c, o.updatedAt = l, f === void 0 ? delete o.summary : o.summary = f) : m && (r.insertions = r.insertions.filter((e) => e.id !== m)), e.error = pu(t);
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
				n.insertions = i, e.error = pu(t);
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
			t.settingsDraft = { ...tu };
		},
		async saveSettings() {
			let e = t.settingsDraft;
			e && await c("正在保存设置…", async () => {
				let n = iu(e);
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
var hu = { class: "ns-shelf" }, gu = { class: "ns-shelf-header" }, _u = { class: "ns-shelf-actions" }, vu = {
	key: 0,
	class: "ns-empty"
}, yu = {
	key: 1,
	class: "ns-book-list"
}, bu = ["onClick"], xu = { class: "ns-book-title" }, Su = { class: "ns-book-meta" }, Cu = { class: "ns-book-meta" }, wu = { class: "ns-book-actions" }, Tu = ["onClick"], Eu = ["onClick"], Du = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
	__name: "NovelShelf",
	props: { controller: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ B(null), r = /* @__PURE__ */ B(null);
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
		return (t, c) => (K(), q("div", hu, [J("header", gu, [
			c[5] ||= J("div", { class: "ns-shelf-heading" }, [J("h2", null, "小说书架"), J("p", null, "上传 TXT / MD 小说，在任意位置调用酒馆 AI 加料")], -1),
			J("div", _u, [
				J("button", {
					class: "ns-btn ns-btn--primary",
					onClick: c[0] ||= (e) => n.value?.click()
				}, "＋ 导入小说"),
				J("button", {
					class: "ns-btn",
					onClick: c[1] ||= (t) => e.controller.openSettings()
				}, "设置"),
				J("button", {
					class: "ns-btn",
					onClick: c[2] ||= (t) => e.controller.exportAllData()
				}, "导出数据"),
				J("button", {
					class: "ns-btn",
					onClick: c[3] ||= (e) => r.value?.click()
				}, "导入数据")
			]),
			J("input", {
				ref_key: "novelInput",
				ref: n,
				class: "ns-hidden-input",
				type: "file",
				accept: ".txt,.md,.text,text/plain,text/markdown",
				onChange: i
			}, null, 544),
			J("input", {
				ref_key: "dataInput",
				ref: r,
				class: "ns-hidden-input",
				type: "file",
				accept: ".json,application/json",
				onChange: a
			}, null, 544)
		]), e.controller.state.novels.length === 0 ? (K(), q("div", vu, [
			c[6] ||= J("div", { class: "ns-empty-icon" }, "📖", -1),
			c[7] ||= J("p", { class: "ns-empty-title" }, "还没有小说", -1),
			c[8] ||= J("p", { class: "ns-empty-desc" }, [
				fa(" 点击「＋ 导入小说」选择本地 TXT / MD 文件。"),
				J("br"),
				fa(" 导入后会自动识别章节，然后就可以在任意位置加料了。 ")
			], -1),
			J("button", {
				class: "ns-btn ns-btn--primary",
				onClick: c[4] ||= (e) => n.value?.click()
			}, "导入第一本小说")
		])) : (K(), q("ul", yu, [(K(!0), q(G, null, U(e.controller.state.novels, (t) => (K(), q("li", {
			key: t.id,
			class: "ns-book-card"
		}, [J("button", {
			class: "ns-book-main",
			onClick: (n) => e.controller.openNovel(t.id)
		}, [
			J("span", xu, L(t.title), 1),
			J("span", Su, L(t.chapterCount) + " 章 · " + L(s(t.wordCount)) + " 字 · " + L(t.enrichmentCount > 0 ? `加料 ${t.enrichmentCount} 处` : "尚未加料"), 1),
			J("span", Cu, "最近编辑 " + L(o(t.updatedAt)), 1)
		], 8, bu), J("div", wu, [J("button", {
			class: "ns-btn ns-btn--small",
			onClick: (n) => e.controller.exportNovel(t.id)
		}, "导出 TXT", 8, Tu), J("button", {
			class: "ns-btn ns-btn--small ns-btn--danger",
			onClick: (n) => e.controller.requestDeleteNovel(t.id)
		}, " 删除 ", 8, Eu)])]))), 128))]))]));
	}
}), [["__scopeId", "data-v-ccfe4da2"]]), Ou = ["data-reader-bg"], ku = ["title"], Au = { class: "ns-topbar-actions" }, ju = {
	key: 0,
	class: "ns-memory-bar"
}, Mu = { class: "ns-memory-preview" }, Nu = { class: "ns-chapter-head" }, Pu = { class: "ns-chapter-kicker" }, Fu = {
	key: 0,
	class: "ns-chapter-tools-meta"
}, Iu = {
	key: 1,
	class: "ns-tools-hint"
}, Lu = {
	key: 0,
	class: "ns-block-text"
}, Ru = ["data-orig-start"], zu = ["onClick"], Bu = ["onClick", "onKeydown"], Vu = [
	"aria-expanded",
	"aria-label",
	"onClick"
], Hu = { class: "ns-insert-meta" }, Uu = {
	key: 0,
	class: "ns-insert-fold-hint"
}, Wu = { class: "ns-chapter-end" }, Gu = { class: "ns-end-actions" }, Ku = ["disabled"], qu = ["disabled"], Ju = {
	class: "ns-reading-progress",
	"aria-hidden": "true"
}, Yu = {
	key: 0,
	class: "ns-selection-bar"
}, Xu = { class: "ns-selection-preview" }, Zu = {
	class: "ns-sheet ns-directory-sheet",
	role: "dialog",
	"aria-label": "目录"
}, Qu = { class: "ns-sheet-head" }, $u = { class: "ns-sheet-sub" }, ed = { class: "ns-directory-quick" }, td = { class: "ns-directory-list" }, nd = ["onClick"], rd = { class: "ns-dir-index" }, id = { class: "ns-dir-title" }, ad = {
	key: 0,
	class: "ns-dir-current"
}, od = {
	class: "ns-sheet ns-reader-settings",
	role: "dialog",
	"aria-label": "阅读设置"
}, sd = { class: "ns-sheet-head" }, cd = { class: "ns-settings-body" }, ld = { class: "ns-setting-block ns-bg-block" }, ud = { class: "ns-setting-label" }, dd = ["aria-pressed"], fd = {
	class: "ns-bg-grid",
	role: "group",
	"aria-label": "背景颜色"
}, pd = [
	"aria-pressed",
	"aria-label",
	"onClick"
], md = { class: "ns-bg-label" }, hd = { class: "ns-setting-block" }, gd = { class: "ns-setting-label" }, _d = { class: "ns-setting-value" }, vd = { class: "ns-slider-row" }, yd = { class: "ns-setting-block" }, bd = { class: "ns-setting-label" }, xd = { class: "ns-setting-value" }, Sd = { class: "ns-slider-row" }, Cd = { class: "ns-setting-block" }, wd = { class: "ns-setting-label" }, Td = { class: "ns-setting-value" }, Ed = { class: "ns-slider-row" }, Dd = { class: "ns-setting-block" }, Od = { class: "ns-setting-label" }, kd = { class: "ns-setting-value" }, Ad = { class: "ns-slider-row" }, jd = { class: "ns-setting-row" }, Md = { class: "ns-segment" }, Nd = ["onClick"], Pd = { class: "ns-setting-row" }, Fd = ["aria-checked"], Id = { class: "ns-settings-foot" }, Ld = {
	class: "ns-sheet ns-add-choice",
	role: "dialog",
	"aria-label": "选择加料位置"
}, Rd = { class: "ns-add-choice-body" }, zd = { class: "ns-add-choice-quote" }, Bd = {
	key: 1,
	class: "ns-reader-missing"
}, Vd = "novel-spice-reader-prefs-v1", Hd = "novel-spice-reader-collapsed-v1", Ud = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
	__name: "NovelReader",
	props: { controller: {} },
	setup(e) {
		let t = e, n = [
			{
				id: "white",
				label: "白色",
				swatch: "#ffffff",
				paper: "#ffffff",
				soft: "#f1f1f0",
				sheet: "#ffffff"
			},
			{
				id: "paper",
				label: "暖纸",
				swatch: "#f6f5f2",
				paper: "#f6f5f2",
				soft: "#eeece6",
				sheet: "#fbfaf7"
			},
			{
				id: "green",
				label: "浅绿",
				swatch: "#e8f0e2",
				paper: "#e8f0e2",
				soft: "#dee8d6",
				sheet: "#eff5ea"
			},
			{
				id: "cream",
				label: "米黄",
				swatch: "#f7efdf",
				paper: "#f7efdf",
				soft: "#eee4d1",
				sheet: "#fbf5e9"
			},
			{
				id: "blue",
				label: "浅蓝",
				swatch: "#e9f1f6",
				paper: "#e9f1f6",
				soft: "#dee9f0",
				sheet: "#f0f6fa"
			},
			{
				id: "pink",
				label: "淡粉",
				swatch: "#f7ebed",
				paper: "#f7ebed",
				soft: "#eee0e3",
				sheet: "#faf2f3"
			}
		], r = {
			fontSize: 21,
			lineHeight: 1.95,
			paragraphGap: .9,
			pagePadding: 24,
			firstLineIndent: !0,
			fontFamily: "system",
			background: "auto"
		}, i = {
			system: "system-ui, -apple-system, \"PingFang SC\", \"Noto Sans CJK SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif",
			serif: "\"Noto Serif CJK SC\", \"Songti SC\", \"Source Han Serif SC\", \"SimSun\", serif",
			kai: "\"Kaiti SC\", \"STKaiti\", \"KaiTi\", \"FangSong\", serif"
		}, a = [
			{
				key: "system",
				label: "系统"
			},
			{
				key: "serif",
				label: "宋体"
			},
			{
				key: "kai",
				label: "楷体"
			}
		];
		function o(e) {
			return e === "auto" || n.some((t) => t.id === e);
		}
		function s(e, t) {
			let n = e.replace("#", "");
			if (n.length !== 6) return e;
			let r = Number.parseInt(n.slice(0, 2), 16), i = Number.parseInt(n.slice(2, 4), 16), a = Number.parseInt(n.slice(4, 6), 16);
			return [
				r,
				i,
				a
			].some((e) => Number.isNaN(e)) ? e : `rgba(${r}, ${i}, ${a}, ${t})`;
		}
		function c(e) {
			if (e === "auto") return {};
			let t = n.find((t) => t.id === e);
			return t ? {
				"--ns-paper": t.paper,
				"--ns-paper-soft": t.soft,
				"--ns-paper-glass": s(t.paper, .9),
				"--ns-ink": "#1f1e1c",
				"--ns-muted": "#8f8a80",
				"--ns-subtle": "#b8b3a8",
				"--ns-hairline": "rgba(31, 30, 28, 0.08)",
				"--ns-track": "rgba(31, 30, 28, 0.1)",
				"--ns-accent": "#4f7899",
				"--ns-accent-soft": "rgba(79, 120, 153, 0.12)",
				"--ns-button-bg": "#4f7899",
				"--ns-button-text": "#ffffff",
				"--ns-enrich": "#8d6b3f",
				"--ns-enrich-bg": "rgba(141, 107, 63, 0.075)",
				"--ns-enrich-border": "rgba(141, 107, 63, 0.14)",
				"--ns-sheet-bg": t.sheet,
				"--ns-thumb-bg": "#ffffff",
				"--ns-thumb-border": "rgba(31, 30, 28, 0.12)",
				"--ns-shadow": "0 14px 44px rgba(25, 22, 18, 0.18)"
			} : {};
		}
		function l(e, t, n, r) {
			return typeof e != "number" || !Number.isFinite(e) ? r : Math.min(n, Math.max(t, e));
		}
		function u() {
			let e = { ...r };
			if (typeof localStorage > "u") return e;
			try {
				let t = JSON.parse(localStorage.getItem(Vd) ?? "null");
				return !t || typeof t != "object" ? e : {
					fontSize: l(t.fontSize, 14, 30, e.fontSize),
					lineHeight: l(t.lineHeight, 1.4, 2.6, e.lineHeight),
					paragraphGap: l(t.paragraphGap, .2, 1.6, e.paragraphGap),
					pagePadding: l(t.pagePadding, 16, 36, e.pagePadding),
					firstLineIndent: typeof t.firstLineIndent == "boolean" ? t.firstLineIndent : e.firstLineIndent,
					fontFamily: t.fontFamily === "serif" || t.fontFamily === "kai" ? t.fontFamily : "system",
					background: o(t.background) ? t.background : e.background
				};
			} catch {
				return e;
			}
		}
		let d = /* @__PURE__ */ At(u());
		An(d, () => {
			try {
				typeof localStorage < "u" && localStorage.setItem(Vd, JSON.stringify(d));
			} catch {}
		}, { deep: !0 });
		let f = Z(() => ({
			"--ns-font-size": `${d.fontSize}px`,
			"--ns-line-height": String(d.lineHeight),
			"--ns-paragraph-gap": `${d.paragraphGap}em`,
			"--ns-page-padding": `${d.pagePadding}px`,
			"--ns-indent": d.firstLineIndent ? "2em" : "0",
			"--ns-font-family": i[d.fontFamily],
			...c(d.background)
		}));
		function p(e, t, n) {
			let r = (e - t) / Math.max(1e-4, n - t);
			return `${Math.round(Math.max(0, Math.min(1, r)) * 100)}%`;
		}
		function m() {
			Object.assign(d, r);
		}
		function h() {
			if (typeof localStorage > "u") return [];
			try {
				let e = JSON.parse(localStorage.getItem(Hd) ?? "[]");
				return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
			} catch {
				return [];
			}
		}
		let g = /* @__PURE__ */ At(new Set(h()));
		function _(e) {
			return g.has(e);
		}
		function v(e) {
			g.has(e) ? g.delete(e) : g.add(e);
			try {
				typeof localStorage < "u" && localStorage.setItem(Hd, JSON.stringify([...g]));
			} catch {}
		}
		let y = Z(() => t.controller.state.activeNovel), b = Z(() => {
			let e = y.value;
			return e ? e.chapters.find((e) => e.id === t.controller.state.activeChapterId) ?? e.chapters[0] ?? null : null;
		}), x = Z(() => {
			let e = y.value, t = b.value;
			return !e || !t ? -1 : e.chapters.findIndex((e) => e.id === t.id);
		}), S = Z(() => b.value ? Gc(b.value) : []), C = Z(() => b.value?.text.length ?? 0), w = Z(() => {
			let e = t.controller.state.memory?.dialog;
			return !e || e.insertionId || !e.instruction.trim() && !e.draft.trim() ? null : e;
		}), T = Z(() => {
			let e = w.value;
			if (!e) return "";
			let t = (e.draft.trim() || e.instruction.trim()).replace(/\s+/g, " ");
			return t.length > 26 ? `${t.slice(0, 26)}…` : t;
		}), E = /* @__PURE__ */ B(null), D = /* @__PURE__ */ B(null), O = /* @__PURE__ */ B(null), k = /* @__PURE__ */ B(!1), A = /* @__PURE__ */ B(null), j = /* @__PURE__ */ B(!1), M = /* @__PURE__ */ B(!1), N = /* @__PURE__ */ B(!0), ee = /* @__PURE__ */ B(0), P = 0, te = 0, ne = Z(() => {
			let e = C.value;
			return e <= 0 ? 0 : Math.max(0, Math.min(e, Math.round(ee.value * e)));
		});
		function re() {
			return !b.value;
		}
		function ie() {
			N.value = !0, A.value = null, j.value = !1, k.value = !0;
		}
		function ae() {
			N.value = !0, A.value = null, k.value = !1, j.value = !0;
		}
		function oe() {
			M.value = !M.value, M.value || (O.value = null, A.value = null);
		}
		function se(e) {
			k.value = !1, N.value = !0, O.value = null, A.value = null, b.value?.id !== e && (xe(), t.controller.selectChapter(e));
		}
		function ce(e) {
			xe(), t.controller.goAdjacentChapter(e);
		}
		function le(e) {
			let t = e.target;
			if (!t || t.closest("button, a, input, select, textarea, .ns-insert-block, .ns-memory-bar")) return;
			let n = window.getSelection();
			n && !n.isCollapsed || O.value || (N.value = !N.value);
		}
		function ue() {
			k.value = !1, t.controller.openCharacterManager();
		}
		function de() {
			k.value = !1;
			let e = y.value;
			e && t.controller.exportNovel(e.id);
		}
		function fe() {
			k.value = !1, t.controller.openSettings();
		}
		function pe(e) {
			let n = b.value;
			n && (O.value = null, t.controller.openCreateDialog(n.id, e));
		}
		function me(e) {
			let t = b.value;
			if (!t) return;
			let n = e.text.replace(/\s+/g, " ").trim();
			A.value = {
				chapterId: t.id,
				snippet: n.length > 80 ? `${n.slice(0, 80)}…` : n,
				beforeAnchor: e.origStart,
				afterAnchor: e.anchorAfter
			}, O.value = null;
		}
		function he() {
			A.value = null;
		}
		function ge(e) {
			let t = A.value, n = b.value;
			A.value = null, !(!t || !n || n.id !== t.chapterId) && pe(e === "above" ? t.beforeAnchor : t.afterAnchor);
		}
		function _e() {
			let e = b.value, n = O.value;
			!e || !n || (O.value = null, t.controller.openCreateDialog(e.id, n.anchor, n.text));
		}
		function ve() {
			let e = b.value, t = E.value;
			if (!e || !t) return;
			let n = window.getSelection();
			if (!n || n.isCollapsed || n.rangeCount === 0) return;
			let r = n.getRangeAt(0);
			if (!t.contains(r.commonAncestorContainer)) return;
			let i = n.toString().replace(/[ \t]+\n/g, "\n").trim();
			if (!i) return;
			let a = r.endContainer, o = (a.nodeType === Node.TEXT_NODE ? a.parentElement : a)?.closest("[data-orig-start]");
			if (!o || !t.contains(o)) return;
			let s = Number(o.dataset.origStart ?? "0"), c = document.createRange();
			c.selectNodeContents(o);
			try {
				c.setEnd(a, r.endOffset);
			} catch {
				return;
			}
			let l = zc(s + c.toString().length, e.text.length), u = O.value;
			u && u.anchor === l && u.text === i || (O.value = {
				anchor: l,
				text: i
			});
		}
		function ye() {
			P ||= window.requestAnimationFrame(() => {
				P = 0, ve();
			});
		}
		let be = null;
		function R() {
			let e = D.value;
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
		function xe() {
			if (!be) return;
			clearTimeout(be), be = null;
			let e = R();
			t.controller.updateReaderScroll(e.ratio, e.anchor);
		}
		function Se() {
			let e = D.value;
			if (e) {
				let t = e.scrollHeight - e.clientHeight;
				ee.value = t > 0 ? Math.max(0, Math.min(1, e.scrollTop / t)) : 0;
				let n = e.scrollTop;
				n > te + 14 && n > 96 ? N.value = !1 : n < te - 6 && (N.value = !0), te = n;
			}
			be && clearTimeout(be), be = setTimeout(() => {
				be = null;
				let e = R();
				t.controller.updateReaderScroll(e.ratio, e.anchor);
			}, 250);
		}
		function Ce() {
			let e = D.value;
			if (!e) return;
			let n = t.controller.state.pendingScrollRatio;
			if (n <= .001) e.scrollTop = 0;
			else {
				let r = t.controller.state.pendingScrollAnchor, i = !1;
				if (r !== null) {
					let t = e.querySelectorAll("[data-orig-start]");
					for (let n of t) if (Number(n.dataset.origStart) === r) {
						let t = n.getBoundingClientRect().top - e.getBoundingClientRect().top + e.scrollTop - 8;
						e.scrollTop = Math.max(0, t), i = !0;
						break;
					}
				}
				if (!i) {
					let t = e.scrollHeight - e.clientHeight;
					e.scrollTop = t > 0 ? Math.max(0, Math.min(1, n)) * t : 0;
				}
			}
			ee.value = R().ratio, N.value = !0, te = e.scrollTop;
		}
		async function we() {
			O.value = null, await fn(), window.requestAnimationFrame(() => {
				Ce();
			});
		}
		function Te() {
			xe(), t.controller.closeNovel();
		}
		An(() => [
			t.controller.state.activeNovel?.id,
			t.controller.state.activeChapterId,
			t.controller.state.scrollRestoreToken
		], () => {
			be &&= (clearTimeout(be), null), k.value = !1, j.value = !1, A.value = null, M.value = !1, N.value = !0, te = 0, we();
		}), Cr(() => {
			document.addEventListener("selectionchange", ye), we();
		}), Er(() => {
			xe(), document.removeEventListener("selectionchange", ye), P && window.cancelAnimationFrame(P);
		});
		function Ee(e) {
			let t = e.replace(/\s+/g, " ").trim();
			return t.length > 24 ? `${t.slice(0, 24)}…` : t;
		}
		return (t, r) => (K(), q("div", {
			class: "ns-reader",
			style: F(f.value),
			"data-reader-bg": d.background
		}, [y.value && b.value ? (K(), q(G, { key: 0 }, [
			J("header", { class: I(["ns-topbar", { "ns-topbar--hidden": !N.value }]) }, [
				J("button", {
					class: "ns-topbar-btn ns-back-btn",
					"aria-label": "返回书架",
					onClick: Te
				}, [...r[21] ||= [J("svg", {
					viewBox: "0 0 24 24",
					width: "22",
					height: "22",
					"aria-hidden": "true"
				}, [J("path", {
					d: "M15 4.5 7.5 12 15 19.5",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.7",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				})], -1)]]),
				J("span", {
					class: "ns-book-name",
					title: y.value.title
				}, L(y.value.title), 9, ku),
				J("div", Au, [
					J("button", {
						class: "ns-topbar-btn ns-topbar-text-btn",
						onClick: ie
					}, "目录"),
					J("button", {
						class: "ns-topbar-btn ns-aa-btn",
						"aria-label": "字体与间距设置",
						onClick: ae
					}, "Aa"),
					J("button", {
						class: I(["ns-topbar-btn ns-topbar-text-btn", { "is-active": M.value }]),
						"aria-label": "切换加料工具",
						onClick: oe
					}, " 加料 ", 2)
				])
			], 2),
			J("div", {
				ref_key: "scrollRef",
				ref: D,
				class: "ns-reader-scroll",
				onScrollPassive: Se,
				onClick: le
			}, [J("article", {
				ref_key: "articleRef",
				ref: E,
				class: "ns-article"
			}, [
				w.value ? (K(), q("div", ju, [J("button", {
					class: "ns-memory-main",
					onClick: r[0] ||= (t) => e.controller.resumeRememberedDialog()
				}, [r[22] ||= J("span", { class: "ns-memory-tag" }, "上次加料", -1), J("span", Mu, L(T.value), 1)]), J("button", {
					class: "ns-memory-clear",
					"aria-label": "清除上次加料记忆",
					onClick: r[1] ||= (t) => e.controller.clearRememberedDialog()
				}, " ✕ ")])) : X("", !0),
				J("div", Nu, [J("p", Pu, L(b.value.title), 1), M.value ? (K(), q("p", Fu, " 第 " + L(x.value + 1) + " / " + L(y.value.chapters.length) + " 章 · " + L(C.value) + " 字 · 加料 " + L(b.value.insertions.length) + " 处 ", 1)) : X("", !0)]),
				M.value ? (K(), q("div", Iu, [r[23] ||= J("span", null, "点段落右侧的「＋」可选择加到这段文字的上方或下方；长按或拖选文字可对选中处加料。点已有加料块可再次编辑。", -1), J("button", {
					class: "ns-start-add-btn",
					onClick: r[2] ||= (e) => pe(0)
				}, "开头加料")])) : X("", !0),
				(K(!0), q(G, null, U(S.value, (t) => (K(), q(G, { key: t.key }, [t.kind === "text" ? (K(), q("div", Lu, [J("p", {
					class: I(["ns-para", { "ns-para--continuation": t.continuation }]),
					"data-orig-start": t.origStart
				}, L(t.text), 11, Ru), H(J("button", {
					class: "ns-inline-plus",
					title: "选择加料位置",
					"aria-label": "选择加料位置",
					onClick: (e) => me(t)
				}, "＋加料", 8, zu), [[bo, M.value]])])) : (K(), q("div", {
					key: 1,
					class: I(["ns-insert-block", { "ns-insert-block--collapsed": _(t.insertion.id) }]),
					role: "button",
					tabindex: "0",
					onClick: (n) => e.controller.openEditDialog(t.insertion.id),
					onKeydown: ys((n) => e.controller.openEditDialog(t.insertion.id), ["enter"])
				}, [
					J("button", {
						class: I(["ns-insert-toggle", { "is-collapsed": _(t.insertion.id) }]),
						"aria-expanded": !_(t.insertion.id),
						"aria-label": _(t.insertion.id) ? "展开加料内容" : "折叠加料内容",
						onClick: _s((e) => v(t.insertion.id), ["stop"]),
						onKeydown: r[3] ||= ys(_s(() => {}, ["stop"]), ["enter"])
					}, [...r[24] ||= [J("svg", {
						viewBox: "0 0 24 24",
						width: "16",
						height: "16",
						"aria-hidden": "true"
					}, [J("path", {
						d: "M6 9l6 6 6-6",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.8",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					})], -1)]], 42, Vu),
					J("div", Hu, [
						r[25] ||= J("span", { class: "ns-insert-tag" }, "✦ 加料", -1),
						_(t.insertion.id) ? (K(), q("span", Uu, "已折叠")) : X("", !0),
						r[26] ||= J("span", { class: "ns-insert-edit" }, "轻点编辑", -1)
					]),
					H(J("p", { class: "ns-insert-content" }, L(t.insertion.content), 513), [[bo, !_(t.insertion.id)]])
				], 42, Bu))], 64))), 128)),
				J("div", Wu, [r[27] ||= J("div", { class: "ns-end-mark" }, [
					J("span"),
					J("em", null, "本章完"),
					J("span")
				], -1), J("div", Gu, [J("button", {
					class: "ns-end-btn",
					disabled: x.value <= 0,
					onClick: r[4] ||= (e) => ce(-1)
				}, " ‹ 上一章 ", 8, Ku), J("button", {
					class: "ns-end-btn ns-end-btn--primary",
					disabled: x.value >= y.value.chapters.length - 1,
					onClick: r[5] ||= (e) => ce(1)
				}, " 下一章 › ", 8, qu)])])
			], 512)], 544),
			J("div", Ju, L(ne.value) + " / " + L(C.value), 1),
			O.value ? (K(), q("div", Yu, [J("button", {
				class: "ns-selection-main",
				onClick: _e
			}, [r[28] ||= J("span", { class: "ns-selection-label" }, "对所选文字加料", -1), J("span", Xu, L(Ee(O.value.text)), 1)]), J("button", {
				class: "ns-selection-close",
				"aria-label": "取消选择",
				onClick: r[6] ||= (e) => O.value = null
			}, "✕")])) : X("", !0),
			Y(to, { name: "ns-sheet" }, {
				default: wn(() => [k.value ? (K(), q("div", {
					key: 0,
					class: "ns-sheet-backdrop",
					onClick: r[8] ||= _s((e) => k.value = !1, ["self"])
				}, [J("section", Zu, [
					J("header", Qu, [J("div", null, [r[29] ||= J("h3", null, "目录", -1), J("p", $u, L(y.value.title) + " · 共 " + L(y.value.chapters.length) + " 章", 1)]), J("button", {
						class: "ns-sheet-close",
						"aria-label": "关闭目录",
						onClick: r[7] ||= (e) => k.value = !1
					}, "✕")]),
					J("div", ed, [
						J("button", {
							class: "ns-quick-btn",
							onClick: ue
						}, " 角色" + L(y.value.characters.length > 0 ? ` (${y.value.characters.length})` : ""), 1),
						J("button", {
							class: "ns-quick-btn",
							onClick: de
						}, "导出 TXT"),
						J("button", {
							class: "ns-quick-btn",
							onClick: fe
						}, "更多设置")
					]),
					J("div", td, [(K(!0), q(G, null, U(y.value.chapters, (e, t) => (K(), q("button", {
						key: e.id,
						class: I(["ns-dir-item", { "is-current": e.id === b.value.id }]),
						onClick: (t) => se(e.id)
					}, [
						J("span", rd, L(t + 1), 1),
						J("span", id, L(e.title), 1),
						e.id === b.value.id ? (K(), q("span", ad, "在读")) : X("", !0)
					], 10, nd))), 128))])
				])])) : X("", !0)]),
				_: 1
			}),
			Y(to, { name: "ns-sheet" }, {
				default: wn(() => [j.value ? (K(), q("div", {
					key: 0,
					class: "ns-sheet-backdrop",
					onClick: r[17] ||= _s((e) => j.value = !1, ["self"])
				}, [J("section", od, [
					J("header", sd, [r[30] ||= J("div", null, [J("h3", null, "阅读设置"), J("p", { class: "ns-sheet-sub" }, "背景、字号与间距")], -1), J("button", {
						class: "ns-sheet-close",
						"aria-label": "关闭阅读设置",
						onClick: r[9] ||= (e) => j.value = !1
					}, "✕")]),
					J("div", cd, [
						J("div", ld, [J("div", ud, [r[31] ||= J("span", null, "背景", -1), J("button", {
							class: I(["ns-auto-bg-btn", { "is-active": d.background === "auto" }]),
							"aria-pressed": d.background === "auto",
							onClick: r[10] ||= (e) => d.background = "auto"
						}, " 跟随日夜 ", 10, dd)]), J("div", fd, [(K(), q(G, null, U(n, (e) => J("button", {
							key: e.id,
							class: I(["ns-bg-option", { "is-active": d.background === e.id }]),
							"aria-pressed": d.background === e.id,
							"aria-label": `背景：${e.label}`,
							onClick: (t) => d.background = e.id
						}, [J("span", {
							class: "ns-bg-swatch",
							style: F({ background: e.swatch }),
							"aria-hidden": "true"
						}, null, 4), J("span", md, L(e.label), 1)], 10, pd)), 64))])]),
						J("div", hd, [J("div", gd, [r[32] ||= J("span", null, "字号", -1), J("span", _d, L(d.fontSize) + " px", 1)]), J("div", vd, [
							r[33] ||= J("span", { class: "ns-slider-end ns-slider-end--small" }, "A", -1),
							H(J("input", {
								"onUpdate:modelValue": r[11] ||= (e) => d.fontSize = e,
								class: "ns-range",
								type: "range",
								min: "14",
								max: "30",
								step: "1",
								"aria-label": "字号",
								style: F({ "--ns-range-progress": p(d.fontSize, 14, 30) })
							}, null, 4), [[
								Q,
								d.fontSize,
								void 0,
								{ number: !0 }
							]]),
							r[34] ||= J("span", { class: "ns-slider-end ns-slider-end--large" }, "A", -1)
						])]),
						J("div", yd, [J("div", bd, [r[35] ||= J("span", null, "行距", -1), J("span", xd, L(d.lineHeight.toFixed(2)), 1)]), J("div", Sd, [
							r[36] ||= J("span", { class: "ns-slider-end" }, "紧", -1),
							H(J("input", {
								"onUpdate:modelValue": r[12] ||= (e) => d.lineHeight = e,
								class: "ns-range",
								type: "range",
								min: "1.4",
								max: "2.6",
								step: "0.05",
								"aria-label": "行距",
								style: F({ "--ns-range-progress": p(d.lineHeight, 1.4, 2.6) })
							}, null, 4), [[
								Q,
								d.lineHeight,
								void 0,
								{ number: !0 }
							]]),
							r[37] ||= J("span", { class: "ns-slider-end" }, "松", -1)
						])]),
						J("div", Cd, [J("div", wd, [r[38] ||= J("span", null, "段距", -1), J("span", Td, L(d.paragraphGap.toFixed(1)) + " em", 1)]), J("div", Ed, [
							r[39] ||= J("span", { class: "ns-slider-end" }, "窄", -1),
							H(J("input", {
								"onUpdate:modelValue": r[13] ||= (e) => d.paragraphGap = e,
								class: "ns-range",
								type: "range",
								min: "0.2",
								max: "1.6",
								step: "0.1",
								"aria-label": "段落间距",
								style: F({ "--ns-range-progress": p(d.paragraphGap, .2, 1.6) })
							}, null, 4), [[
								Q,
								d.paragraphGap,
								void 0,
								{ number: !0 }
							]]),
							r[40] ||= J("span", { class: "ns-slider-end" }, "宽", -1)
						])]),
						J("div", Dd, [J("div", Od, [r[41] ||= J("span", null, "左右边距", -1), J("span", kd, L(d.pagePadding) + " px", 1)]), J("div", Ad, [
							r[42] ||= J("span", { class: "ns-slider-end" }, "窄", -1),
							H(J("input", {
								"onUpdate:modelValue": r[14] ||= (e) => d.pagePadding = e,
								class: "ns-range",
								type: "range",
								min: "16",
								max: "36",
								step: "2",
								"aria-label": "左右边距",
								style: F({ "--ns-range-progress": p(d.pagePadding, 16, 36) })
							}, null, 4), [[
								Q,
								d.pagePadding,
								void 0,
								{ number: !0 }
							]]),
							r[43] ||= J("span", { class: "ns-slider-end" }, "宽", -1)
						])]),
						J("div", jd, [r[44] ||= J("span", { class: "ns-setting-name" }, "字体", -1), J("div", Md, [(K(), q(G, null, U(a, (e) => J("button", {
							key: e.key,
							class: I(["ns-segment-btn", { "is-active": d.fontFamily === e.key }]),
							onClick: (t) => d.fontFamily = e.key
						}, L(e.label), 11, Nd)), 64))])]),
						J("div", Pd, [r[46] ||= J("span", { class: "ns-setting-name" }, "首行缩进", -1), J("button", {
							class: I(["ns-switch", { "is-on": d.firstLineIndent }]),
							role: "switch",
							"aria-checked": d.firstLineIndent,
							"aria-label": "首行缩进",
							onClick: r[15] ||= (e) => d.firstLineIndent = !d.firstLineIndent
						}, [...r[45] ||= [J("span", { class: "ns-switch-thumb" }, null, -1)]], 10, Fd)])
					]),
					J("footer", Id, [J("button", {
						class: "ns-reset-btn",
						onClick: m
					}, "恢复默认"), J("button", {
						class: "ns-done-btn",
						onClick: r[16] ||= (e) => j.value = !1
					}, "完成")])
				])])) : X("", !0)]),
				_: 1
			}),
			Y(to, { name: "ns-sheet" }, {
				default: wn(() => [A.value ? (K(), q("div", {
					key: 0,
					class: "ns-sheet-backdrop",
					onClick: _s(he, ["self"])
				}, [J("section", Ld, [J("header", { class: "ns-sheet-head" }, [r[47] ||= J("div", null, [J("h3", null, "在哪里加料？"), J("p", { class: "ns-sheet-sub" }, "选择插入到这段文字的上方还是下方")], -1), J("button", {
					class: "ns-sheet-close",
					"aria-label": "关闭位置选择",
					onClick: he
				}, "✕")]), J("div", Rd, [
					J("p", zd, L(A.value.snippet), 1),
					J("button", {
						class: "ns-add-choice-btn",
						onClick: r[18] ||= (e) => ge("above")
					}, [...r[48] ||= [J("span", {
						class: "ns-add-choice-icon",
						"aria-hidden": "true"
					}, [J("svg", {
						viewBox: "0 0 24 24",
						width: "18",
						height: "18"
					}, [J("path", {
						d: "M12 19V5M6 11l6-6 6 6",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.8",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					})])], -1), J("span", { class: "ns-add-choice-copy" }, [J("span", { class: "ns-add-choice-title" }, "在文本上方加料"), J("span", { class: "ns-add-choice-desc" }, "插入到这段文字的上面")], -1)]]),
					J("button", {
						class: "ns-add-choice-btn",
						onClick: r[19] ||= (e) => ge("below")
					}, [...r[49] ||= [J("span", {
						class: "ns-add-choice-icon",
						"aria-hidden": "true"
					}, [J("svg", {
						viewBox: "0 0 24 24",
						width: "18",
						height: "18"
					}, [J("path", {
						d: "M12 5v14M6 13l6 6 6-6",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.8",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					})])], -1), J("span", { class: "ns-add-choice-copy" }, [J("span", { class: "ns-add-choice-title" }, "在文本下方加料"), J("span", { class: "ns-add-choice-desc" }, "插入到这段文字的下面")], -1)]])
				])])])) : X("", !0)]),
				_: 1
			})
		], 64)) : re() ? (K(), q("div", Bd, [r[50] ||= J("p", null, "这本小说还没有章节内容。", -1), J("button", {
			class: "ns-missing-btn",
			onClick: r[20] ||= (t) => e.controller.closeNovel()
		}, "返回书架")])) : X("", !0)], 12, Ou));
	}
}), [["__scopeId", "data-v-af909e36"]]), Wd = {
	class: "ns-char-setup",
	role: "dialog",
	"aria-label": "角色状态设置"
}, Gd = { class: "ns-modal-head" }, Kd = ["disabled"], qd = { class: "ns-modal-body" }, Jd = { class: "ns-setup-hint" }, Yd = {
	key: 0,
	class: "ns-error"
}, Xd = {
	key: 1,
	class: "ns-setup-message"
}, Zd = {
	key: 2,
	class: "ns-setup-empty"
}, Qd = { class: "ns-char-head" }, $d = { class: "ns-char-name" }, ef = ["for"], tf = [
	"id",
	"value",
	"disabled",
	"onChange"
], nf = ["value"], rf = {
	key: 1,
	class: "ns-hint-line"
}, af = { class: "ns-char-actions" }, of = ["disabled", "onClick"], sf = ["disabled", "onClick"], cf = ["disabled", "onClick"], lf = ["disabled", "onClick"], uf = { class: "ns-char-status" }, df = { class: "ns-char-actions" }, ff = ["disabled", "onClick"], pf = {
	key: 2,
	class: "ns-char-busy"
}, mf = {
	key: 1,
	class: "ns-hint-line"
}, hf = {
	key: 3,
	class: "ns-setup-add"
}, gf = { class: "ns-setup-add-row" }, _f = ["disabled"], vf = ["value"], yf = ["disabled"], bf = {
	key: 4,
	class: "ns-setup-empty"
}, xf = { class: "ns-modal-foot" }, Sf = { class: "ns-setup-foot-hint" }, Cf = ["disabled"], wf = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
	__name: "CharacterStateSetup",
	props: { controller: {} },
	setup(e) {
		let t = e, n = Z(() => t.controller.state.dialog), r = Z(() => t.controller.state.activeNovel), i = Z(() => n.value.target.chapterId), a = Z(() => t.controller.state.settings.characterStateMaxGap), o = Z(() => !!n.value.characterBusyId), s = /* @__PURE__ */ B(""), c = Z(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of r.value?.characters ?? []) e.set(t.id, t);
			return e;
		}), l = Z(() => {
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
		return (t, i) => (K(), q("section", Wd, [
			J("header", Gd, [i[3] ||= J("div", null, [J("h3", null, "角色状态设置"), J("p", { class: "ns-modal-sub" }, "确认加料时要参考的角色状态")], -1), J("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色状态设置",
				disabled: o.value,
				onClick: i[0] ||= (t) => e.controller.closeCharacterSetup()
			}, " ✕ ", 8, Kd)]),
			J("div", qd, [
				J("p", Jd, " 最近状态在 " + L(a.value) + " 章内会自动使用；超过这个间隔或尚无状态时，请选择历史状态，或基于当前章节让 AI 建立状态。 AI 建立状态使用单独的角色状态提示词，只读取当前加料位置之前的原文。 ", 1),
				n.value.characterError ? (K(), q("p", Yd, L(n.value.characterError), 1)) : X("", !0),
				n.value.characterMessage ? (K(), q("p", Xd, L(n.value.characterMessage), 1)) : X("", !0),
				n.value.characterPlan.length === 0 ? (K(), q("div", Zd, " 当前章节和加料要求里没有匹配到角色。 ")) : X("", !0),
				(K(!0), q(G, null, U(n.value.characterPlan, (t) => (K(), q("div", {
					key: t.characterId,
					class: I(["ns-char-card", { "ns-char-card--pending": t.needsDecision }])
				}, [J("div", Qd, [J("strong", $d, L(t.characterName), 1), J("span", { class: I(["ns-char-badge", g(t)]) }, L(h(t)), 3)]), u(t.characterId) ? (K(), q(G, { key: 0 }, [t.needsDecision ? (K(), q(G, { key: 0 }, [d(t.characterId).length > 0 ? (K(), q(G, { key: 0 }, [J("label", {
					class: "ns-label",
					for: `ns-plan-state-${t.characterId}`
				}, "选择历史状态", 8, ef), J("select", {
					id: `ns-plan-state-${t.characterId}`,
					class: "ns-setup-select",
					value: t.stateId ?? "",
					disabled: o.value,
					onChange: (e) => _(t, e)
				}, [(K(!0), q(G, null, U(d(t.characterId), (e) => (K(), q("option", {
					key: e.id,
					value: e.id
				}, L(p(t.characterId, e)), 9, nf))), 128))], 40, tf)], 64)) : (K(), q("p", rf, "尚无历史状态，可以让 AI 基于当前章节建立初始状态。")), J("div", af, [
					d(t.characterId).length > 0 ? (K(), q("button", {
						key: 0,
						class: "ns-btn ns-btn--small ns-btn--primary",
						disabled: o.value,
						onClick: (n) => e.controller.confirmCharacterPlanChoice(t.characterId)
					}, " 使用所选状态 ", 8, of)) : X("", !0),
					J("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.buildCharacterStateForDialog(t.characterId)
					}, " 基于当前章节建立状态 ", 8, sf),
					J("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.chooseCharacterProfile(t.characterId)
					}, " 仅用基础档案 ", 8, cf),
					J("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.skipCharacter(t.characterId)
					}, " 不注入 ", 8, lf)
				])], 64)) : (K(), q(G, { key: 1 }, [J("p", uf, L(m(t)), 1), J("div", df, [J("button", {
					class: "ns-btn ns-btn--small",
					disabled: o.value,
					onClick: (n) => e.controller.reopenCharacterDecision(t.characterId)
				}, " 改选 ", 8, ff)])], 64)), n.value.characterBusyId === t.characterId ? (K(), q("p", pf, L(v(t)), 1)) : X("", !0)], 64)) : (K(), q("p", mf, "这个角色已不在角色库中。"))], 2))), 128)),
				l.value.length > 0 ? (K(), q("div", hf, [i[5] ||= J("label", {
					class: "ns-label",
					for: "ns-add-plan-character"
				}, "手动补充角色（自动匹配未涵盖时）", -1), J("div", gf, [H(J("select", {
					id: "ns-add-plan-character",
					"onUpdate:modelValue": i[1] ||= (e) => s.value = e,
					class: "ns-setup-select",
					disabled: o.value
				}, [i[4] ||= J("option", { value: "" }, "选择角色…", -1), (K(!0), q(G, null, U(l.value, (e) => (K(), q("option", {
					key: e.id,
					value: e.id
				}, L(e.name), 9, vf))), 128))], 8, _f), [[ds, s.value]]), J("button", {
					class: "ns-btn ns-btn--small",
					disabled: o.value || !s.value,
					onClick: y
				}, " 添加 ", 8, yf)])])) : (r.value?.characters.length ?? 0) === 0 ? (K(), q("div", bf, " 这本书还没有角色。可以先在阅读页点「角色」建立角色库，再回来设置状态。 ")) : X("", !0)
			]),
			J("footer", xf, [
				J("span", Sf, L(n.value.characterPlan.filter((e) => e.needsDecision).length > 0 ? `还有 ${n.value.characterPlan.filter((e) => e.needsDecision).length} 个角色待确认` : "全部角色状态已确认"), 1),
				i[6] ||= J("span", { class: "ns-spacer" }, null, -1),
				J("button", {
					class: "ns-btn ns-btn--primary",
					disabled: o.value,
					onClick: i[2] ||= (t) => e.controller.closeCharacterSetup()
				}, " 完成 ", 8, Cf)
			])
		]));
	}
}), [["__scopeId", "data-v-49499316"]]), Tf = { class: "ns-modal ns-enrich" }, Ef = { class: "ns-modal-head" }, Df = { class: "ns-enrich-title" }, Of = { class: "ns-modal-sub" }, kf = ["disabled"], Af = { class: "ns-modal-body" }, jf = { class: "ns-location" }, Mf = { class: "ns-location-row" }, Nf = { class: "ns-location-text" }, Pf = {
	key: 0,
	class: "ns-selected-text"
}, Ff = { class: "ns-context-details" }, If = { class: "ns-context-grid" }, Lf = { class: "ns-context-text" }, Rf = { class: "ns-context-text" }, zf = {
	key: 0,
	class: "ns-character-strip"
}, Bf = { class: "ns-character-strip-head" }, Vf = ["disabled"], Hf = {
	key: 0,
	class: "ns-hint-line"
}, Uf = {
	key: 1,
	class: "ns-character-summary"
}, Wf = {
	key: 2,
	class: "ns-character-warning"
}, Gf = ["disabled"], Kf = { class: "ns-chips" }, qf = ["disabled", "onClick"], Jf = {
	key: 0,
	class: "ns-hint-line"
}, Yf = {
	key: 1,
	class: "ns-generate-block"
}, Xf = ["disabled"], Zf = {
	key: 0,
	class: "ns-preset-hint"
}, Qf = ["disabled"], $f = {
	key: 2,
	class: "ns-draft-section"
}, ep = { class: "ns-draft-head" }, tp = {
	key: 0,
	class: "ns-rounds"
}, np = ["disabled"], rp = { class: "ns-feedback" }, ip = ["disabled"], ap = { class: "ns-draft-actions" }, op = ["disabled"], sp = ["disabled"], cp = ["disabled"], lp = {
	key: 0,
	class: "ns-generating-hint"
}, up = {
	key: 3,
	class: "ns-error"
}, dp = { class: "ns-modal-foot" }, fp = ["disabled"], pp = ["disabled"], mp = ["disabled"], hp = {
	key: 1,
	class: "ns-subconfirm"
}, gp = { class: "ns-subconfirm-card" }, _p = { class: "ns-subconfirm-actions" }, vp = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
	__name: "EnrichmentDialog",
	props: { controller: {} },
	setup(e) {
		let t = e, n = Z(() => t.controller.state.dialog), r = Z(() => t.controller.state.activeNovel?.title ?? ""), i = Z(() => {
			let e = t.controller.state.activeNovel, r = n.value.target.chapterId;
			return e?.chapters.find((e) => e.id === r)?.title ?? "";
		}), a = Z(() => !!n.value.target.insertionId), o = Z(() => !!(n.value.draft || n.value.manual)), s = Z(() => n.value.draft !== n.value.originalDraft || n.value.draftSummary !== n.value.originalSummary), c = Z(() => n.value.isGenerating || !!n.value.characterBusyId), l = Z(() => n.value.characterPlan ?? []), u = Z(() => l.value.filter((e) => e.needsDecision).length), d = Z(() => (t.controller.state.activeNovel?.characters.length ?? 0) > 0), f = Z(() => l.value.map((e) => e.use === "skip" ? `${e.characterName}（不注入）` : e.use === "profile" ? `${e.characterName}（基础档案）` : e.needsDecision ? `${e.characterName}（待确认）` : `${e.characterName}（${e.autoSelected ? "自动" : "已选"}）`).join("、")), p = /* @__PURE__ */ B(!1), m = /* @__PURE__ */ B(!1), h = /* @__PURE__ */ B(null), g = /* @__PURE__ */ B(null), _ = /* @__PURE__ */ B(null), v = 0, y = !1;
		function b() {
			return [
				h.value,
				g.value,
				_.value
			].filter((e) => !!e);
		}
		function x(e) {
			let t = e.scrollTop, n = e.offsetHeight - e.clientHeight;
			e.style.height = "auto", e.style.height = `${e.scrollHeight + n}px`, e.scrollTop = t;
		}
		function S() {
			for (let e of b()) x(e);
		}
		function C() {
			y || v || typeof window > "u" || (v = window.requestAnimationFrame(() => {
				v = 0, y || S();
			}));
		}
		function w(e) {
			let t = e.target;
			t && x(t);
		}
		An(() => [
			n.value?.instruction,
			n.value?.draft,
			n.value?.feedback,
			n.value?.manual,
			n.value?.rounds,
			o.value
		], () => {
			fn(() => {
				b().length > 0 && C();
			});
		}), Cr(() => {
			C(), window.addEventListener("resize", C);
		}), Er(() => {
			y = !0, window.removeEventListener("resize", C), v &&= (window.cancelAnimationFrame(v), 0);
		});
		let T = [
			"补充细节描写",
			"增加人物心理活动",
			"加入一段对话",
			"丰富环境与氛围",
			"补充动作细节",
			"更克制一些"
		];
		function E() {
			if (!c.value) {
				if (s.value) {
					p.value = !0;
					return;
				}
				t.controller.closeDialog();
			}
		}
		function D() {
			p.value = !1, t.controller.discardDialog();
		}
		async function O() {
			p.value = !1, await t.controller.generate("fresh");
		}
		async function k() {
			await t.controller.generate("optimize");
		}
		async function A() {
			await t.controller.commitDraft();
		}
		async function j() {
			if (a.value) {
				if (!m.value) {
					m.value = !0;
					return;
				}
				await t.controller.deleteDialogInsertion();
			}
		}
		return (t, s) => (K(), q("div", {
			class: "ns-modal-backdrop",
			onClick: _s(E, ["self"])
		}, [J("div", Tf, [
			J("header", Ef, [J("div", Df, [J("h3", null, L(a.value ? "编辑加料" : "在这里加料"), 1), J("p", Of, "《" + L(r.value) + "》 · " + L(i.value), 1)]), J("button", {
				class: "ns-modal-close",
				"aria-label": "关闭",
				disabled: c.value,
				onClick: E
			}, " ✕ ", 8, kf)]),
			J("div", Af, [
				J("section", jf, [
					J("div", Mf, [s[7] ||= J("span", { class: "ns-label" }, "插入位置", -1), J("span", Nf, " 第 " + L(n.value.context.paragraphIndex) + " 段附近 · 约全文 " + L(n.value.context.percent) + "% ", 1)]),
					n.value.target.selectedText ? (K(), q("div", Pf, [s[8] ||= J("span", { class: "ns-label" }, "你选中的原文片段", -1), J("p", null, L(n.value.target.selectedText), 1)])) : X("", !0),
					J("details", Ff, [J("summary", null, " 查看插入点原文上下文（前文 " + L(n.value.context.before.length) + " 字 / 后文 " + L(n.value.context.after.length) + " 字） ", 1), J("div", If, [J("div", null, [s[9] ||= J("span", { class: "ns-label" }, "前文", -1), J("pre", Lf, L(n.value.context.before || "（无）"), 1)]), J("div", null, [s[10] ||= J("span", { class: "ns-label" }, "后文", -1), J("pre", Rf, L(n.value.context.after || "（无）"), 1)])])])
				]),
				d.value ? (K(), q("section", zf, [
					J("div", Bf, [s[11] ||= J("span", { class: "ns-label" }, "角色参考", -1), J("button", {
						class: "ns-btn ns-btn--small",
						disabled: c.value,
						onClick: s[0] ||= (t) => e.controller.openCharacterSetup()
					}, " 设置 ", 8, Vf)]),
					l.value.length === 0 ? (K(), q("p", Hf, " 当前章节和加料要求里没有匹配到角色，可点「设置」手动添加。 ")) : (K(), q("p", Uf, L(f.value), 1)),
					u.value > 0 ? (K(), q("p", Wf, " 有 " + L(u.value) + " 个角色状态待确认，生成前需要先选择或建立状态。 ", 1)) : X("", !0)
				])) : X("", !0),
				J("section", null, [
					s[12] ||= J("label", {
						class: "ns-label",
						for: "ns-instruction"
					}, "加料要求", -1),
					H(J("textarea", {
						id: "ns-instruction",
						ref_key: "instructionEl",
						ref: h,
						"onUpdate:modelValue": s[1] ||= (e) => n.value.instruction = e,
						class: "ns-textarea ns-textarea--grow",
						rows: "3",
						placeholder: "例如：在这里加入一段女主发现信件后的心理活动，语气克制，带一点不安。",
						disabled: c.value,
						onInput: w
					}, null, 40, Gf), [[Q, n.value.instruction]]),
					J("div", Kf, [(K(), q(G, null, U(T, (t) => J("button", {
						key: t,
						class: "ns-chip",
						disabled: c.value,
						onClick: (n) => e.controller.appendInstruction(t)
					}, L(t), 9, qf)), 64))]),
					a.value ? (K(), q("p", Jf, " 可以不填要求，直接让 AI 优化现有内容；也可以先写要求再点「重新生成」。 ")) : X("", !0)
				]),
				o.value ? (K(), q("section", $f, [
					J("div", ep, [s[13] ||= J("label", {
						class: "ns-label",
						for: "ns-draft"
					}, "加料内容（可以直接手动修改）", -1), n.value.rounds > 0 ? (K(), q("span", tp, "已完成 " + L(n.value.rounds) + " 轮 AI", 1)) : X("", !0)]),
					H(J("textarea", {
						id: "ns-draft",
						ref_key: "draftEl",
						ref: g,
						"onUpdate:modelValue": s[3] ||= (e) => n.value.draft = e,
						class: "ns-textarea ns-textarea--grow ns-draft-textarea",
						rows: "8",
						placeholder: "直接在这里写要插入的正文…",
						disabled: c.value,
						onInput: w
					}, null, 40, np), [[Q, n.value.draft]]),
					J("div", rp, [s[14] ||= J("label", {
						class: "ns-label",
						for: "ns-feedback"
					}, "优化方向（可选）", -1), H(J("textarea", {
						id: "ns-feedback",
						ref_key: "feedbackEl",
						ref: _,
						"onUpdate:modelValue": s[4] ||= (e) => n.value.feedback = e,
						class: "ns-textarea ns-textarea--grow",
						rows: "2",
						placeholder: "例如：再克制一点，少用形容词；或：把对话写得更口语化",
						disabled: c.value,
						onInput: w
					}, null, 40, ip), [[Q, n.value.feedback]])]),
					J("div", ap, [
						J("button", {
							class: "ns-btn ns-btn--primary",
							disabled: c.value || !n.value.draft.trim(),
							onClick: k
						}, L(n.value.isGenerating ? "AI 优化中…" : "让 AI 继续优化"), 9, op),
						J("button", {
							class: "ns-btn",
							disabled: c.value,
							onClick: O
						}, " 重新生成 ", 8, sp),
						J("button", {
							class: "ns-btn",
							disabled: c.value || n.value.draftHistory.length === 0,
							onClick: s[5] ||= (t) => e.controller.undoDraft()
						}, " 撤销上一步 ", 8, cp)
					]),
					n.value.isGenerating ? (K(), q("p", lp, " 酒馆正在用当前模型生成，请稍候… ")) : X("", !0)
				])) : (K(), q("section", Yf, [
					J("button", {
						class: "ns-btn ns-btn--primary ns-btn--wide",
						disabled: c.value,
						onClick: O
					}, L(n.value.isGenerating ? "AI 正在写…" : "调用酒馆 AI 生成加料"), 9, Xf),
					e.controller.state.settings.applyCurrentPreset ? (K(), q("p", Zf, " 会同时加载酒馆当前的提示词预设；可在设置里关闭。 ")) : X("", !0),
					J("button", {
						class: "ns-manual-link",
						disabled: c.value,
						onClick: s[2] ||= (t) => e.controller.startManualDraft()
					}, " 不调用 AI，直接手动填写 ", 8, Qf)
				])),
				n.value.error ? (K(), q("p", up, L(n.value.error), 1)) : X("", !0)
			]),
			J("footer", dp, [
				a.value ? (K(), q("button", {
					key: 0,
					class: "ns-btn ns-btn--danger",
					disabled: c.value,
					onClick: j
				}, L(m.value ? "再点一次确认删除" : "删除这条加料"), 9, fp)) : X("", !0),
				s[15] ||= J("span", { class: "ns-spacer" }, null, -1),
				J("button", {
					class: "ns-btn",
					disabled: c.value,
					onClick: E
				}, "取消", 8, pp),
				J("button", {
					class: "ns-btn ns-btn--primary",
					disabled: c.value || !n.value.draft.trim(),
					onClick: A
				}, L(a.value ? "保存修改" : "插入到这里"), 9, mp)
			]),
			n.value.characterSetupOpen ? (K(), ia(wf, {
				key: 0,
				controller: e.controller
			}, null, 8, ["controller"])) : X("", !0),
			p.value ? (K(), q("div", hp, [J("div", gp, [
				s[16] ||= J("h4", null, "放弃未保存的内容？", -1),
				J("p", null, "当前加料内容还没有" + L(a.value ? "保存" : "插入") + "，关闭后会丢失。", 1),
				J("div", _p, [J("button", {
					class: "ns-btn",
					onClick: s[6] ||= (e) => p.value = !1
				}, "继续编辑"), J("button", {
					class: "ns-btn ns-btn--danger-solid",
					onClick: D
				}, "丢弃并关闭")])
			])])) : X("", !0)
		])]));
	}
}), [["__scopeId", "data-v-9563ed93"]]), yp = { class: "ns-modal ns-settings" }, bp = { class: "ns-modal-head" }, xp = { class: "ns-modal-body" }, Sp = { class: "ns-field-grid" }, Cp = { class: "ns-field" }, wp = { class: "ns-field" }, Tp = { class: "ns-field" }, Ep = { class: "ns-field" }, Dp = { class: "ns-check-row" }, Op = { class: "ns-settings-section" }, kp = { class: "ns-field-grid" }, Ap = { class: "ns-field" }, jp = { class: "ns-field" }, Mp = { class: "ns-field" }, Np = { class: "ns-check-row" }, Pp = { class: "ns-modal-foot" }, Fp = ["disabled"], Ip = ["disabled"], Lp = ["disabled"], Rp = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
	__name: "SettingsDialog",
	props: { controller: {} },
	setup(e) {
		let t = e, n = Z(() => t.controller.state.settingsDraft), r = Z(() => !!t.controller.state.busyLabel);
		return (t, i) => (K(), q("div", {
			class: "ns-modal-backdrop",
			onClick: i[13] ||= _s((t) => e.controller.cancelSettings(), ["self"])
		}, [J("div", yp, [
			J("header", bp, [i[14] ||= J("div", null, [J("h3", null, "加料设置"), J("p", { class: "ns-modal-sub" }, "上下文长度、当前预设、角色状态与提示词")], -1), J("button", {
				class: "ns-modal-close",
				"aria-label": "关闭",
				onClick: i[0] ||= (t) => e.controller.cancelSettings()
			}, "✕")]),
			J("div", xp, [
				J("div", Sp, [
					J("label", Cp, [i[15] ||= J("span", { class: "ns-label" }, "前文取多少字", -1), H(J("input", {
						"onUpdate:modelValue": i[1] ||= (e) => n.value.contextBefore = e,
						class: "ns-input",
						type: "number",
						min: "200",
						max: "8000",
						step: "100"
					}, null, 512), [[
						Q,
						n.value.contextBefore,
						void 0,
						{ number: !0 }
					]])]),
					J("label", wp, [i[16] ||= J("span", { class: "ns-label" }, "后文取多少字", -1), H(J("input", {
						"onUpdate:modelValue": i[2] ||= (e) => n.value.contextAfter = e,
						class: "ns-input",
						type: "number",
						min: "200",
						max: "8000",
						step: "100"
					}, null, 512), [[
						Q,
						n.value.contextAfter,
						void 0,
						{ number: !0 }
					]])]),
					J("label", Tp, [
						i[17] ||= J("span", { class: "ns-label" }, "回复长度上限（tokens）", -1),
						H(J("input", {
							"onUpdate:modelValue": i[3] ||= (e) => n.value.responseLength = e,
							class: "ns-input",
							type: "number",
							min: "0",
							max: "32000",
							step: "100"
						}, null, 512), [[
							Q,
							n.value.responseLength,
							void 0,
							{ number: !0 }
						]]),
						i[18] ||= J("span", { class: "ns-hint" }, "0 表示使用酒馆当前模型设置", -1)
					])
				]),
				i[30] ||= J("p", { class: "ns-hint" }, " 前文/后文取字用于「加料」，修改保存后立即生效；加料弹窗会按这里的字数显示实际发送的上下文。 ", -1),
				J("label", Ep, [
					i[19] ||= J("span", { class: "ns-label" }, "系统提示词", -1),
					H(J("textarea", {
						"onUpdate:modelValue": i[4] ||= (e) => n.value.systemPrompt = e,
						class: "ns-textarea",
						rows: "10",
						spellcheck: "false"
					}, null, 512), [[Q, n.value.systemPrompt]]),
					i[20] ||= J("span", { class: "ns-hint" }, "清空后保存会自动恢复为内置默认提示词。", -1)
				]),
				J("label", Dp, [H(J("input", {
					"onUpdate:modelValue": i[5] ||= (e) => n.value.applyCurrentPreset = e,
					type: "checkbox"
				}, null, 512), [[ls, n.value.applyCurrentPreset]]), i[21] ||= J("span", null, "调用 AI 时自动套用酒馆当前预设（聊天补全的提示词条目、文本补全的系统提示词）", -1)]),
				J("section", Op, [
					i[28] ||= J("h4", null, "角色状态", -1),
					J("div", kp, [J("label", Ap, [
						i[22] ||= J("span", { class: "ns-label" }, "自动使用状态的最大章节间隔", -1),
						H(J("input", {
							"onUpdate:modelValue": i[6] ||= (e) => n.value.characterStateMaxGap = e,
							class: "ns-input",
							type: "number",
							min: "0",
							max: "999",
							step: "1"
						}, null, 512), [[
							Q,
							n.value.characterStateMaxGap,
							void 0,
							{ number: !0 }
						]]),
						i[23] ||= J("span", { class: "ns-hint" }, "最近状态与当前章节相差不超过这么多章时自动使用", -1)
					]), J("label", jp, [
						i[24] ||= J("span", { class: "ns-label" }, "角色 AI 发送的原文上限（字）", -1),
						H(J("input", {
							"onUpdate:modelValue": i[7] ||= (e) => n.value.characterStateContextChars = e,
							class: "ns-input",
							type: "number",
							min: "2000",
							max: "60000",
							step: "1000"
						}, null, 512), [[
							Q,
							n.value.characterStateContextChars,
							void 0,
							{ number: !0 }
						]]),
						i[25] ||= J("span", { class: "ns-hint" }, "用于新建角色与建立状态；超出时保留当前章节、首次出场章节和最近章节的相关节选", -1)
					])]),
					J("label", Mp, [
						i[26] ||= J("span", { class: "ns-label" }, "角色状态提示词", -1),
						H(J("textarea", {
							"onUpdate:modelValue": i[8] ||= (e) => n.value.characterStateSystemPrompt = e,
							class: "ns-textarea",
							rows: "12",
							spellcheck: "false"
						}, null, 512), [[Q, n.value.characterStateSystemPrompt]]),
						i[27] ||= J("span", { class: "ns-hint" }, "只用于建立角色状态，不叠加酒馆聊天预设；清空保存后恢复默认。", -1)
					])
				]),
				J("label", Np, [H(J("input", {
					"onUpdate:modelValue": i[9] ||= (e) => n.value.markInsertionsOnExport = e,
					type: "checkbox"
				}, null, 512), [[ls, n.value.markInsertionsOnExport]]), i[29] ||= J("span", null, "导出 TXT 时用【加料开始】/【加料结束】标记加料内容", -1)]),
				i[31] ||= J("p", { class: "ns-hint" }, "设置和小说数据都只保存在这台设备的酒馆扩展存储中。", -1)
			]),
			J("footer", Pp, [
				J("button", {
					class: "ns-btn",
					disabled: r.value,
					onClick: i[10] ||= (t) => e.controller.resetSettingsDraft()
				}, "恢复默认", 8, Fp),
				i[32] ||= J("span", { class: "ns-spacer" }, null, -1),
				J("button", {
					class: "ns-btn",
					disabled: r.value,
					onClick: i[11] ||= (t) => e.controller.cancelSettings()
				}, "取消", 8, Ip),
				J("button", {
					class: "ns-btn ns-btn--primary",
					disabled: r.value,
					onClick: i[12] ||= (t) => e.controller.saveSettings()
				}, "保存", 8, Lp)
			])
		])]));
	}
}), [["__scopeId", "data-v-285fd553"]]), zp = { class: "ns-modal ns-confirm" }, Bp = { class: "ns-modal-head" }, Vp = { class: "ns-modal-body" }, Hp = { class: "ns-confirm-message" }, Up = { class: "ns-modal-foot" }, Wp = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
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
		return (e, t) => (K(), q("div", {
			class: "ns-modal-backdrop",
			onClick: t[2] ||= _s((e) => r("cancel"), ["self"])
		}, [J("div", zp, [
			J("header", Bp, [J("div", null, [J("h3", null, L(n.title), 1)])]),
			J("div", Vp, [J("p", Hp, L(n.message), 1)]),
			J("footer", Up, [
				t[3] ||= J("span", { class: "ns-spacer" }, null, -1),
				J("button", {
					class: "ns-btn",
					onClick: t[0] ||= (e) => r("cancel")
				}, L(n.cancelLabel), 1),
				J("button", {
					class: I(["ns-btn", n.danger ? "ns-btn--danger-solid" : "ns-btn--primary"]),
					onClick: t[1] ||= (e) => r("confirm")
				}, L(n.confirmLabel), 3)
			])
		])]));
	}
}), [["__scopeId", "data-v-1f96d7ba"]]), Gp = { class: "ns-modal ns-character-manager" }, Kp = { class: "ns-modal-head" }, qp = { class: "ns-modal-sub" }, Jp = ["disabled"], Yp = { class: "ns-modal-body" }, Xp = {
	key: 0,
	class: "ns-error"
}, Zp = { class: "ns-cm-list-head" }, Qp = { class: "ns-cm-meta" }, $p = ["disabled"], em = {
	key: 1,
	class: "ns-cm-empty"
}, tm = {
	key: 2,
	class: "ns-cm-cards"
}, nm = ["onClick"], rm = { class: "ns-cm-card-top" }, im = { class: "ns-cm-name" }, am = {
	key: 0,
	class: "ns-cm-role"
}, om = {
	key: 0,
	class: "ns-cm-sub"
}, sm = {
	key: 1,
	class: "ns-cm-summary"
}, cm = { class: "ns-cm-meta" }, lm = { class: "ns-modal-foot" }, um = ["disabled"], dm = { class: "ns-modal-head" }, fm = { class: "ns-cm-title-row" }, pm = { class: "ns-modal-sub" }, mm = ["disabled"], hm = { class: "ns-modal-body" }, gm = {
	key: 0,
	class: "ns-cm-ai"
}, _m = { class: "ns-cm-field" }, vm = ["disabled"], ym = ["value"], bm = { class: "ns-cm-ai-actions" }, xm = ["disabled"], Sm = ["disabled"], Cm = {
	key: 0,
	class: "ns-cm-ai-busy"
}, wm = {
	key: 1,
	class: "ns-error"
}, Tm = {
	key: 2,
	class: "ns-cm-hint"
}, Em = {
	key: 3,
	class: "ns-cm-candidates"
}, Dm = ["disabled", "onClick"], Om = { class: "ns-cm-candidate-head" }, km = {
	key: 0,
	class: "ns-cm-sub"
}, Am = {
	key: 0,
	class: "ns-cm-sub"
}, jm = {
	key: 4,
	class: "ns-cm-ai-state"
}, Mm = { class: "ns-cm-hint" }, Nm = { class: "ns-cm-check" }, Pm = ["disabled"], Fm = {
	key: 1,
	class: "ns-error"
}, Im = { class: "ns-cm-grid" }, Lm = { class: "ns-cm-field" }, Rm = ["disabled"], zm = { class: "ns-cm-field" }, Bm = ["disabled"], Vm = { class: "ns-cm-field" }, Hm = ["disabled"], Um = { class: "ns-cm-field" }, Wm = ["disabled"], Gm = { class: "ns-cm-field" }, Km = ["disabled"], qm = { class: "ns-cm-field" }, Jm = ["disabled"], Ym = { class: "ns-cm-field" }, Xm = ["disabled"], Zm = { class: "ns-cm-field" }, Qm = ["disabled"], $m = { class: "ns-cm-field" }, eh = ["disabled"], th = { class: "ns-cm-field" }, nh = ["disabled"], rh = { class: "ns-cm-field" }, ih = ["disabled"], ah = { class: "ns-cm-field" }, oh = ["disabled"], sh = { class: "ns-cm-field" }, ch = ["disabled"], lh = { class: "ns-cm-field" }, uh = ["disabled"], dh = { class: "ns-cm-timeline" }, fh = { class: "ns-cm-timeline-head" }, ph = ["disabled"], mh = {
	key: 0,
	class: "ns-cm-hint"
}, hh = {
	key: 1,
	class: "ns-cm-hint"
}, gh = {
	key: 2,
	class: "ns-cm-empty"
}, _h = {
	key: 3,
	class: "ns-cm-state-list"
}, vh = { class: "ns-cm-state-head" }, yh = { class: "ns-cm-source" }, bh = { class: "ns-cm-state-note" }, xh = { class: "ns-cm-state-summary" }, Sh = { class: "ns-cm-state-actions" }, Ch = ["disabled", "onClick"], wh = ["disabled", "onClick"], Th = { class: "ns-modal-foot" }, Eh = ["disabled"], Dh = ["disabled"], Oh = ["disabled"], kh = { class: "ns-modal-head" }, Ah = { class: "ns-cm-title-row" }, jh = ["disabled"], Mh = { class: "ns-modal-sub" }, Nh = ["disabled"], Ph = { class: "ns-modal-body" }, Fh = {
	key: 0,
	class: "ns-error"
}, Ih = { class: "ns-cm-field" }, Lh = ["disabled"], Rh = ["value"], zh = {
	key: 1,
	class: "ns-cm-ai"
}, Bh = { class: "ns-cm-ai-actions" }, Vh = ["disabled"], Hh = {
	key: 0,
	class: "ns-cm-ai-busy"
}, Uh = {
	key: 1,
	class: "ns-error"
}, Wh = {
	key: 2,
	class: "ns-cm-hint"
}, Gh = { class: "ns-cm-field" }, Kh = ["disabled"], qh = { class: "ns-cm-state-fields" }, Jh = { class: "ns-label" }, Yh = [
	"onUpdate:modelValue",
	"placeholder",
	"disabled"
], Xh = { class: "ns-modal-foot" }, Zh = ["disabled"], Qh = ["disabled"], $h = {
	key: 3,
	class: "ns-cm-confirm"
}, eg = { class: "ns-cm-confirm-card" }, tg = { class: "ns-cm-confirm-actions" }, ng = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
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
		}, r = /* @__PURE__ */ B("list"), i = /* @__PURE__ */ B(null), a = /* @__PURE__ */ B(null), o = /* @__PURE__ */ B(""), s = /* @__PURE__ */ B(""), c = /* @__PURE__ */ B(""), l = /* @__PURE__ */ B(null), u = /* @__PURE__ */ B(""), d = /* @__PURE__ */ B(!1), f = /* @__PURE__ */ B(""), p = /* @__PURE__ */ B(null), m = /* @__PURE__ */ B(!1), h = /* @__PURE__ */ B(null), g = /* @__PURE__ */ B(!1), _ = /* @__PURE__ */ B(""), v = /* @__PURE__ */ B(""), y = /* @__PURE__ */ B(""), b = /* @__PURE__ */ B([]), x = /* @__PURE__ */ B(null), S = /* @__PURE__ */ B(!0), C = Z(() => t.controller.state.activeNovel), w = Z(() => C.value?.characters ?? []), T = Z(() => !!t.controller.state.busyLabel), E = Z(() => T.value || g.value), D = Z(() => !!a.value?.name.trim() && !E.value), O = Z(() => !C.value || !i.value ? null : C.value.characters.find((e) => e.id === i.value) ?? null), k = Z(() => !!a.value && ee() !== c.value), A = Z(() => !!l.value && JSON.stringify(l.value) !== u.value), j = Z(() => {
			let e = O.value, t = C.value;
			return !e || !t ? [] : _c(e, t).slice().reverse();
		});
		function M(e) {
			return e.split(/[,，、\n;；]+/).map((e) => e.trim()).filter(Boolean);
		}
		function N(e) {
			return JSON.parse(JSON.stringify(e));
		}
		function ee() {
			return JSON.stringify({
				character: a.value,
				aliasesText: o.value,
				tagsText: s.value
			});
		}
		function P() {
			g.value = !1, _.value = "", v.value = "", b.value = [], x.value = null, S.value = !0;
			let e = C.value?.chapters ?? [], n = t.controller.state.activeChapterId;
			y.value = e.some((e) => e.id === n) ? n : e[e.length - 1]?.id ?? "";
		}
		function te(e) {
			return e instanceof Error ? e.message : String(e);
		}
		function ne(e) {
			a.value = N(e), o.value = e.aliases.join("，"), s.value = e.tags.join("，"), i.value = e.id, c.value = ee();
		}
		function re() {
			f.value = "", p.value = null, m.value = !1, h.value = null;
		}
		function ie(e) {
			let t = C.value;
			if (!t || e.states.length === 0) return "尚无状态";
			let n = _c(e, t), r = n[n.length - 1];
			return `${e.states.length} 条状态 · 最近 ${r ? Oc(t, r.chapterId) : "未知章节"}`;
		}
		function F(e) {
			re(), P(), r.value = "character", ne(e);
		}
		function ae() {
			re(), r.value = "character", i.value = null, a.value = fc(), o.value = "", s.value = "", c.value = ee(), P();
		}
		function oe() {
			re(), P(), r.value = "list", i.value = null, a.value = null, l.value = null, o.value = "", s.value = "";
		}
		function se() {
			re(), ce(), r.value = "character", l.value = null, u.value = "", d.value = !1;
		}
		function ce() {
			_.value = "", v.value = "";
		}
		function I() {
			let e = p.value;
			p.value = null, e === "state" ? se() : e === "character" ? oe() : e === "close" && (oe(), t.controller.closeCharacterManager());
		}
		function le() {
			if (r.value === "state") {
				if (A.value) {
					p.value = "state";
					return;
				}
				se();
				return;
			}
			if (k.value) {
				p.value = "character";
				return;
			}
			oe();
		}
		function ue() {
			if (!E.value) {
				if (r.value === "state" && A.value || r.value === "character" && k.value) {
					p.value = "close";
					return;
				}
				oe(), t.controller.closeCharacterManager();
			}
		}
		async function de() {
			if (!(E.value || !y.value)) {
				g.value = !0, _.value = "", v.value = "", b.value = [], x.value = null;
				try {
					let e = await t.controller.identifyCharactersFromChapter(y.value);
					b.value = e, e.length === 0 && (v.value = "没有识别到角色库之外的新角色。可以填写名称/别名后直接生成档案，或换一个章节再试。");
				} catch (e) {
					_.value = te(e);
				} finally {
					g.value = !1;
				}
			}
		}
		async function fe(e) {
			let n = a.value;
			if (!n || E.value || !y.value) return;
			let r = (e ?? n.name).trim();
			if (!r) {
				_.value = "请先填写角色名称，或点击“从本章识别角色”。";
				return;
			}
			g.value = !0, _.value = "", v.value = "";
			try {
				let e = await t.controller.generateCharacterProfile(y.value, r, M(o.value));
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
				_.value = te(e);
			} finally {
				g.value = !1;
			}
		}
		async function pe(e) {
			let t = a.value;
			!t || E.value || (t.name = e.name, o.value = e.aliases.join("，"), b.value = [], await fe(e.name));
		}
		An(() => l.value?.chapterId, () => {
			r.value === "state" && ce();
		}), An(y, () => {
			b.value = [], x.value = null, S.value = !0, v.value = "", _.value = "";
		});
		async function me() {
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
				aliases: M(o.value).filter((e) => e !== n),
				tags: M(s.value),
				states: O.value?.states ?? []
			};
			if (!O.value && x.value && S.value) {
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
			i && (ne(i), x.value = null, b.value = [], v.value = "", _.value = "");
		}
		async function he() {
			if (!(!i.value || E.value)) {
				if (!m.value) {
					m.value = !0;
					return;
				}
				await t.controller.deleteCharacter(i.value) && oe();
			}
		}
		function ge() {
			let e = {};
			for (let t of $s) e[t] = "";
			return e;
		}
		function _e(e) {
			let t = ge();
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
		function ve() {
			if (k.value) {
				f.value = "请先保存角色档案，再编辑状态时间线。";
				return;
			}
			if (!O.value || !C.value) {
				f.value = "请先保存角色，再添加状态。";
				return;
			}
			re(), l.value = {
				id: "",
				chapterId: C.value.chapters.some((e) => e.id === t.controller.state.activeChapterId) ? t.controller.state.activeChapterId : C.value.chapters[C.value.chapters.length - 1]?.id ?? "",
				anchor: null,
				source: "manual",
				note: "",
				createdAt: Date.now(),
				updatedAt: Date.now(),
				data: ge()
			}, u.value = JSON.stringify(l.value), d.value = !0, ce(), r.value = "state";
		}
		function ye(e) {
			if (k.value) {
				f.value = "请先保存角色档案，再编辑状态时间线。";
				return;
			}
			re(), l.value = _e(e), u.value = JSON.stringify(l.value), d.value = !1, ce(), r.value = "state";
		}
		async function be() {
			let e = l.value, n = i.value;
			if (!e || !n || E.value || !d.value) return;
			if (!e.chapterId) {
				_.value = "请先选择状态所属章节。";
				return;
			}
			let a = e.chapterId, o = (C.value?.chapters ?? []).findIndex((e) => e.id === a);
			g.value = !0, _.value = "", v.value = "";
			try {
				let i = await t.controller.generateCharacterStateForChapter(n, a);
				if (r.value !== "state" || l.value !== e || e.chapterId !== a) return;
				if (!i.needNewState) {
					v.value = i.reason ? `AI 判断截至所选章节末尾无需新增状态：${i.reason}` : "AI 判断截至所选章节末尾无需新增状态。";
					return;
				}
				let s = ge(), c = 0;
				for (let e of $s) {
					let t = i.overrides[e];
					typeof t == "string" && t.trim() && (s[e] = t, c += 1);
				}
				e.data = s, e.note = i.reason.trim() || e.note, e.source = "ai", v.value = `AI 已根据${(() => {
					if (!i.previousChapterId || !C.value) return "角色基础档案";
					let e = C.value.chapters.findIndex((e) => e.id === i.previousChapterId);
					return e >= 0 ? `第 ${e + 1} 章的状态` : "上一状态";
				})()}到${o >= 0 ? `第 ${o + 1} 章` : "所选章节"}末尾的相关原文生成状态（${c} 个字段），可修改后保存。`;
			} catch (t) {
				r.value === "state" && l.value === e && (_.value = te(t));
			} finally {
				g.value = !1;
			}
		}
		async function R() {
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
			s && ne(s), se();
		}
		async function xe(e) {
			let n = i.value;
			if (!(!n || E.value)) {
				if (h.value !== e.id) {
					h.value = e.id;
					return;
				}
				if (await t.controller.deleteCharacterState(n, e.id)) {
					h.value = null;
					let e = C.value?.characters.find((e) => e.id === n);
					e && ne(e);
				}
			}
		}
		function Se(e) {
			return e.note.trim() ? e.note.trim() : e.source === "ai" ? "AI 建立" : "手动建立";
		}
		return (e, t) => (K(), q("div", {
			class: "ns-modal-backdrop",
			onClick: _s(ue, ["self"])
		}, [J("div", Gp, [r.value === "list" ? (K(), q(G, { key: 0 }, [
			J("header", Kp, [J("div", null, [t[20] ||= J("h3", null, "角色库", -1), J("p", qp, "《" + L(C.value?.title) + "》 · 每本书独立角色库与状态时间线", 1)]), J("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: E.value,
				onClick: ue
			}, "✕", 8, Jp)]),
			J("div", Yp, [
				t[21] ||= J("p", { class: "ns-cm-hint" }, " 角色档案保存默认设定；状态时间线按章节记录变化（只保存变化的字段，互相继承），加料时会按章节使用对应状态。 ", -1),
				f.value ? (K(), q("p", Xp, L(f.value), 1)) : X("", !0),
				J("div", Zp, [J("span", Qp, L(w.value.length) + " 个角色", 1), J("button", {
					class: "ns-btn ns-btn--small ns-btn--primary",
					disabled: E.value,
					onClick: ae
				}, " ＋ 新建角色 ", 8, $p)]),
				w.value.length === 0 ? (K(), q("div", em, " 还没有角色。新建角色后，可以在加料前选择它的历史状态，或让 AI 基于当前章节建立状态。 ")) : (K(), q("div", tm, [(K(!0), q(G, null, U(w.value, (e) => (K(), q("button", {
					key: e.id,
					class: "ns-cm-card",
					onClick: (t) => F(e)
				}, [
					J("div", rm, [J("strong", im, L(e.name), 1), e.role ? (K(), q("span", am, L(e.role), 1)) : X("", !0)]),
					e.aliases.length > 0 ? (K(), q("p", om, " 别名：" + L(e.aliases.join("、")), 1)) : X("", !0),
					e.summary ? (K(), q("p", sm, L(e.summary), 1)) : X("", !0),
					J("span", cm, L(ie(e)), 1)
				], 8, nm))), 128))]))
			]),
			J("footer", lm, [t[22] ||= J("span", { class: "ns-spacer" }, null, -1), J("button", {
				class: "ns-btn",
				disabled: E.value,
				onClick: ue
			}, "关闭", 8, um)])
		], 64)) : r.value === "character" && a.value ? (K(), q(G, { key: 1 }, [
			J("header", dm, [J("div", fm, [J("button", {
				class: "ns-modal-close ns-cm-back",
				"aria-label": "返回角色列表",
				onClick: le
			}, "←"), J("div", null, [J("h3", null, L(O.value ? "编辑角色" : "新建角色"), 1), J("p", pm, L(O.value ? "档案与状态时间线" : "保存后可添加状态"), 1)])]), J("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: E.value,
				onClick: ue
			}, "✕", 8, mm)]),
			J("div", hm, [
				O.value ? X("", !0) : (K(), q("section", gm, [
					t[27] ||= J("div", { class: "ns-cm-ai-head" }, [J("h4", null, "AI 生成角色"), J("span", { class: "ns-cm-sub" }, "以所选章节为时间点")], -1),
					t[28] ||= J("p", { class: "ns-cm-hint" }, " 名称/别名已填写时，AI 只检索这个角色；名称为空时，可以先从本章识别候选。 发送内容为所选章节及之前与角色相关的章节节选；篇幅不够时优先保留所选章节、首次出场章节和最近出现的章节，章节标题线索会列出全部章名。 ", -1),
					J("label", _m, [t[23] ||= J("span", { class: "ns-label" }, "起始章节（初始状态记录在该章末尾）", -1), H(J("select", {
						"onUpdate:modelValue": t[0] ||= (e) => y.value = e,
						class: "ns-cm-input",
						disabled: E.value
					}, [(K(!0), q(G, null, U(C.value?.chapters ?? [], (e, t) => (K(), q("option", {
						key: e.id,
						value: e.id
					}, " 第 " + L(t + 1) + " 章《" + L(e.title) + "》 ", 9, ym))), 128))], 8, vm), [[ds, y.value]])]),
					J("div", bm, [J("button", {
						class: "ns-btn ns-btn--small",
						disabled: E.value,
						onClick: de
					}, "从本章识别角色", 8, xm), J("button", {
						class: "ns-btn ns-btn--small ns-btn--primary",
						disabled: !D.value,
						onClick: t[1] ||= (e) => fe()
					}, " 根据名称生成档案 ", 8, Sm)]),
					g.value ? (K(), q("p", Cm, "AI 正在处理，请稍候…")) : X("", !0),
					_.value ? (K(), q("p", wm, L(_.value), 1)) : X("", !0),
					v.value ? (K(), q("p", Tm, L(v.value), 1)) : X("", !0),
					b.value.length ? (K(), q("div", Em, [t[24] ||= J("p", { class: "ns-cm-hint" }, "选择要创建的角色（会自动继续生成档案）：", -1), (K(!0), q(G, null, U(b.value, (e) => (K(), q("button", {
						key: e.name,
						class: "ns-cm-candidate",
						disabled: E.value,
						onClick: (t) => pe(e)
					}, [J("span", Om, [J("strong", null, L(e.name), 1), e.aliases.length ? (K(), q("span", km, "（" + L(e.aliases.join("、")) + "）", 1)) : X("", !0)]), e.reason ? (K(), q("span", Am, L(e.reason), 1)) : X("", !0)], 8, Dm))), 128))])) : X("", !0),
					x.value ? (K(), q("div", jm, [J("p", Mm, [
						J("strong", null, "初始状态（" + L(C.value ? V(Oc)(C.value, x.value.chapterId) : "所选章节") + "）", 1),
						t[25] ||= J("br", null, null, -1),
						fa(" " + L(V(Dc)(x.value.data, 140)), 1)
					]), J("label", Nm, [H(J("input", {
						"onUpdate:modelValue": t[2] ||= (e) => S.value = e,
						type: "checkbox",
						disabled: E.value
					}, null, 8, Pm), [[ls, S.value]]), t[26] ||= J("span", null, "保存角色时同时创建该章节的初始状态", -1)])])) : X("", !0)
				])),
				f.value ? (K(), q("p", Fm, L(f.value), 1)) : X("", !0),
				t[44] ||= J("p", { class: "ns-cm-hint" }, " 档案是默认值；身份、外貌、衣着、性格、能力、关系等可以在状态时间线里按章节覆盖。 ", -1),
				J("div", Im, [
					J("label", Lm, [t[29] ||= J("span", { class: "ns-label" }, "名称 *", -1), H(J("input", {
						"onUpdate:modelValue": t[3] ||= (e) => a.value.name = e,
						class: "ns-cm-input",
						maxlength: "120",
						placeholder: "例如：林青",
						disabled: E.value
					}, null, 8, Rm), [[Q, a.value.name]])]),
					J("label", zm, [t[30] ||= J("span", { class: "ns-label" }, "定位", -1), H(J("input", {
						"onUpdate:modelValue": t[4] ||= (e) => a.value.role = e,
						class: "ns-cm-input",
						maxlength: "80",
						placeholder: "主角 / 配角 / 反派…",
						disabled: E.value
					}, null, 8, Bm), [[Q, a.value.role]])]),
					J("label", Vm, [t[31] ||= J("span", { class: "ns-label" }, "别名 / 称呼", -1), H(J("input", {
						"onUpdate:modelValue": t[5] ||= (e) => o.value = e,
						class: "ns-cm-input",
						placeholder: "青儿、阿青（逗号或顿号分隔）",
						disabled: E.value
					}, null, 8, Hm), [[Q, o.value]])]),
					J("label", Um, [t[32] ||= J("span", { class: "ns-label" }, "标签", -1), H(J("input", {
						"onUpdate:modelValue": t[6] ||= (e) => s.value = e,
						class: "ns-cm-input",
						placeholder: "用逗号分隔",
						disabled: E.value
					}, null, 8, Wm), [[Q, s.value]])])
				]),
				J("label", Gm, [t[33] ||= J("span", { class: "ns-label" }, "摘要 / 一句话定位", -1), H(J("textarea", {
					"onUpdate:modelValue": t[7] ||= (e) => a.value.summary = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, Km), [[Q, a.value.summary]])]),
				J("label", qm, [t[34] ||= J("span", { class: "ns-label" }, "身份 / 出身 / 所属", -1), H(J("textarea", {
					"onUpdate:modelValue": t[8] ||= (e) => a.value.identity = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, Jm), [[Q, a.value.identity]])]),
				J("label", Ym, [t[35] ||= J("span", { class: "ns-label" }, "默认外貌 / 体征", -1), H(J("textarea", {
					"onUpdate:modelValue": t[9] ||= (e) => a.value.appearance = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, Xm), [[Q, a.value.appearance]])]),
				J("label", Zm, [t[36] ||= J("span", { class: "ns-label" }, "默认衣着", -1), H(J("textarea", {
					"onUpdate:modelValue": t[10] ||= (e) => a.value.outfit = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, Qm), [[Q, a.value.outfit]])]),
				J("label", $m, [t[37] ||= J("span", { class: "ns-label" }, "性格 / 行为准则", -1), H(J("textarea", {
					"onUpdate:modelValue": t[11] ||= (e) => a.value.personality = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, eh), [[Q, a.value.personality]])]),
				J("label", th, [t[38] ||= J("span", { class: "ns-label" }, "说话方式 / 口头禅", -1), H(J("textarea", {
					"onUpdate:modelValue": t[12] ||= (e) => a.value.speechStyle = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, nh), [[Q, a.value.speechStyle]])]),
				J("label", rh, [t[39] ||= J("span", { class: "ns-label" }, "能力 / 技能 / 弱点", -1), H(J("textarea", {
					"onUpdate:modelValue": t[13] ||= (e) => a.value.abilities = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, ih), [[Q, a.value.abilities]])]),
				J("label", ah, [t[40] ||= J("span", { class: "ns-label" }, "目标 / 动机 / 恐惧", -1), H(J("textarea", {
					"onUpdate:modelValue": t[14] ||= (e) => a.value.motivation = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, oh), [[Q, a.value.motivation]])]),
				J("label", sh, [t[41] ||= J("span", { class: "ns-label" }, "关系", -1), H(J("textarea", {
					"onUpdate:modelValue": t[15] ||= (e) => a.value.relations = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, ch), [[Q, a.value.relations]])]),
				J("label", lh, [t[42] ||= J("span", { class: "ns-label" }, "备注", -1), H(J("textarea", {
					"onUpdate:modelValue": t[16] ||= (e) => a.value.notes = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: E.value
				}, null, 8, uh), [[Q, a.value.notes]])]),
				J("section", dh, [
					J("div", fh, [J("div", null, [J("h4", null, "状态时间线（" + L(O.value?.states.length ?? 0) + "）", 1), t[43] ||= J("p", { class: "ns-cm-hint" }, " 状态只保存相对上一状态发生变化的字段；没有填写的字段继承上一状态或角色档案。 ", -1)]), J("button", {
						class: "ns-btn ns-btn--small",
						disabled: E.value || k.value || !O.value,
						onClick: ve
					}, " ＋ 添加状态 ", 8, ph)]),
					k.value ? (K(), q("p", mh, "保存角色档案后才能修改状态时间线。")) : X("", !0),
					O.value ? j.value.length === 0 ? (K(), q("p", gh, " 还没有状态。可以在加料时让 AI 建立，也可以手动添加。 ")) : (K(), q("div", _h, [(K(!0), q(G, null, U(j.value, (e) => (K(), q("div", {
						key: e.id,
						class: "ns-cm-state"
					}, [
						J("div", vh, [J("strong", null, L(C.value ? V(Oc)(C.value, e.chapterId) : "未知章节"), 1), J("span", yh, L(e.source === "ai" ? "AI" : "手动"), 1)]),
						J("p", bh, L(Se(e)), 1),
						J("p", xh, L(V(Dc)(e.data, 100)), 1),
						J("div", Sh, [J("button", {
							class: "ns-btn ns-btn--small",
							disabled: E.value || k.value,
							onClick: (t) => ye(e)
						}, " 编辑 ", 8, Ch), J("button", {
							class: "ns-btn ns-btn--small ns-btn--danger",
							disabled: E.value || k.value,
							onClick: (t) => xe(e)
						}, L(h.value === e.id ? "再点确认" : "删除"), 9, wh)])
					]))), 128))])) : (K(), q("p", hh, "请先保存角色，再添加状态。"))
				])
			]),
			J("footer", Th, [
				O.value ? (K(), q("button", {
					key: 0,
					class: "ns-btn ns-btn--danger",
					disabled: E.value,
					onClick: he
				}, L(m.value ? "再点确认删除" : "删除角色"), 9, Eh)) : X("", !0),
				t[45] ||= J("span", { class: "ns-spacer" }, null, -1),
				J("button", {
					class: "ns-btn",
					disabled: E.value,
					onClick: le
				}, "返回列表", 8, Dh),
				J("button", {
					class: "ns-btn ns-btn--primary",
					disabled: E.value,
					onClick: me
				}, "保存角色", 8, Oh)
			])
		], 64)) : r.value === "state" && l.value ? (K(), q(G, { key: 2 }, [
			J("header", kh, [J("div", Ah, [J("button", {
				class: "ns-modal-close ns-cm-back",
				"aria-label": "返回角色",
				disabled: E.value,
				onClick: le
			}, "←", 8, jh), J("div", null, [J("h3", null, L(d.value ? "添加角色状态" : "编辑角色状态"), 1), J("p", Mh, L(O.value?.name) + " · " + L(l.value.source === "ai" ? "AI 建立" : "手动建立"), 1)])]), J("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: E.value,
				onClick: ue
			}, "✕", 8, Nh)]),
			J("div", Ph, [
				f.value ? (K(), q("p", Fh, L(f.value), 1)) : X("", !0),
				J("label", Ih, [t[46] ||= J("span", { class: "ns-label" }, "所属章节", -1), H(J("select", {
					"onUpdate:modelValue": t[17] ||= (e) => l.value.chapterId = e,
					class: "ns-cm-input",
					disabled: E.value
				}, [(K(!0), q(G, null, U(C.value?.chapters ?? [], (e, t) => (K(), q("option", {
					key: e.id,
					value: e.id
				}, " 第 " + L(t + 1) + " 章《" + L(e.title) + "》 ", 9, Rh))), 128))], 8, Lh), [[ds, l.value.chapterId]])]),
				d.value ? (K(), q("section", zh, [
					t[47] ||= J("div", { class: "ns-cm-ai-head" }, [J("h4", null, "AI 生成状态")], -1),
					t[48] ||= J("p", { class: "ns-cm-hint" }, " 会读取上一状态所在章节到所选章节末尾之间的相关原文，自动填写下方发生变化的状态字段。 生成结果会覆盖当前已填写内容，可继续修改后再保存。 ", -1),
					J("div", Bh, [J("button", {
						class: "ns-btn ns-btn--small ns-btn--primary",
						disabled: E.value || !l.value.chapterId,
						onClick: be
					}, L(g.value ? "AI 正在生成状态…" : "AI 自动生成状态"), 9, Vh)]),
					g.value ? (K(), q("p", Hh, "AI 正在读取相关章节并整理状态，请稍候…")) : X("", !0),
					_.value ? (K(), q("p", Uh, L(_.value), 1)) : X("", !0),
					v.value ? (K(), q("p", Wh, L(v.value), 1)) : X("", !0)
				])) : X("", !0),
				J("label", Gh, [t[49] ||= J("span", { class: "ns-label" }, "说明 / 判断依据（可选）", -1), H(J("textarea", {
					"onUpdate:modelValue": t[18] ||= (e) => l.value.note = e,
					class: "ns-cm-textarea",
					rows: "2",
					placeholder: "为什么在这里记录这条状态",
					disabled: E.value
				}, null, 8, Kh), [[Q, l.value.note]])]),
				t[50] ||= J("p", { class: "ns-cm-hint" }, " 留空表示不改变（继承上一状态或角色档案）。每个填写的字段请写变化后的完整内容。 ", -1),
				J("div", qh, [(K(!0), q(G, null, U(V($s), (e) => (K(), q("label", {
					key: e,
					class: "ns-cm-field"
				}, [J("span", Jh, L(V(ec)[e]), 1), H(J("textarea", {
					"onUpdate:modelValue": (t) => l.value.data[e] = t,
					class: "ns-cm-textarea",
					rows: "2",
					placeholder: n[e],
					disabled: E.value
				}, null, 8, Yh), [[Q, l.value.data[e]]])]))), 128))])
			]),
			J("footer", Xh, [
				t[51] ||= J("span", { class: "ns-spacer" }, null, -1),
				J("button", {
					class: "ns-btn",
					disabled: E.value,
					onClick: le
				}, "取消", 8, Zh),
				J("button", {
					class: "ns-btn ns-btn--primary",
					disabled: E.value,
					onClick: R
				}, "保存状态", 8, Qh)
			])
		], 64)) : X("", !0), p.value ? (K(), q("div", $h, [J("div", eg, [
			t[52] ||= J("h4", null, "放弃未保存的更改？", -1),
			t[53] ||= J("p", null, "当前角色档案或状态还没有保存，丢弃后无法恢复。", -1),
			J("div", tg, [J("button", {
				class: "ns-btn",
				onClick: t[19] ||= (e) => p.value = null
			}, "继续编辑"), J("button", {
				class: "ns-btn ns-btn--danger-solid",
				onClick: I
			}, "丢弃")])
		])])) : X("", !0)])]));
	}
}), [["__scopeId", "data-v-55a33525"]]), rg = { class: "ns-view" }, ig = {
	key: 0,
	class: "ns-center"
}, ag = {
	key: 1,
	class: "ns-init-error"
}, og = {
	key: 8,
	class: "ns-busy-overlay"
}, sg = { class: "ns-busy-pill" }, cg = [{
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
	component: /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
		__name: "NovelSpiceView",
		props: { controller: {} },
		setup(e) {
			let t = e, n = Z(() => {
				let e = t.controller.state.pendingDataImport;
				return e ? `将导入 ${e.novelCount} 本小说${e.hasSettings ? "及插件设置" : ""}。同 ID 的小说会被覆盖，其余保持不变。` : "";
			});
			return (t, r) => (K(), q("div", rg, [
				!e.controller.state.ready && !e.controller.state.initError ? (K(), q("div", ig, " 正在加载书架… ")) : e.controller.state.initError ? (K(), q("div", ag, [
					r[6] ||= J("h3", null, "本地存储不可用", -1),
					J("p", null, L(e.controller.state.initError), 1),
					r[7] ||= J("p", { class: "ns-muted" }, "请确认在 TauriTavern 中运行，并且酒馆版本支持扩展持久化存储。", -1),
					J("button", {
						class: "ns-btn ns-btn--primary",
						onClick: r[0] ||= (t) => e.controller.dismissInitError()
					}, "知道了")
				])) : (K(), q(G, { key: 2 }, [e.controller.state.view === "shelf" ? (K(), ia(Du, {
					key: 0,
					controller: e.controller
				}, null, 8, ["controller"])) : (K(), ia(Ud, {
					key: 1,
					controller: e.controller
				}, null, 8, ["controller"]))], 64)),
				e.controller.state.dialog ? (K(), ia(vp, {
					key: 3,
					controller: e.controller
				}, null, 8, ["controller"])) : X("", !0),
				e.controller.state.settingsDraft ? (K(), ia(Rp, {
					key: 4,
					controller: e.controller
				}, null, 8, ["controller"])) : X("", !0),
				e.controller.state.characterManagerOpen ? (K(), ia(ng, {
					key: 5,
					controller: e.controller
				}, null, 8, ["controller"])) : X("", !0),
				e.controller.state.pendingDeleteNovel ? (K(), ia(Wp, {
					key: 6,
					title: "删除小说",
					message: `确定删除《${e.controller.state.pendingDeleteNovel.title}》吗？其中的加料也会一起删除，且无法恢复。`,
					"confirm-label": "删除",
					danger: "",
					onConfirm: r[1] ||= (t) => e.controller.confirmDeleteNovel(),
					onCancel: r[2] ||= (t) => e.controller.cancelDeleteNovel()
				}, null, 8, ["message"])) : X("", !0),
				e.controller.state.pendingDataImport ? (K(), ia(Wp, {
					key: 7,
					title: "导入插件数据",
					message: n.value,
					"confirm-label": "开始导入",
					onConfirm: r[3] ||= (t) => e.controller.confirmDataImport(),
					onCancel: r[4] ||= (t) => e.controller.cancelDataImport()
				}, null, 8, ["message"])) : X("", !0),
				e.controller.state.busyLabel ? (K(), q("div", og, [J("div", sg, L(e.controller.state.busyLabel), 1)])) : X("", !0),
				Y(to, { name: "ns-toast" }, {
					default: wn(() => [e.controller.state.toast ? (K(), q("button", {
						key: 0,
						class: I(["ns-toast", `ns-toast--${e.controller.state.toast.tone}`]),
						onClick: r[5] ||= (t) => e.controller.clearToast()
					}, L(e.controller.state.toast.text), 3)) : X("", !0)]),
					_: 1
				})
			]));
		}
	}), [["__scopeId", "data-v-78b375c8"]]),
	createController(e) {
		return mu(e);
	}
}];
//#endregion
//#region src/features/catalog.ts
function lg(e) {
	return e.slice().sort((e, t) => e.order - t.order);
}
function ug(e) {
	return lg(cg).filter((t) => e.supportsAll(t.capabilities));
}
//#endregion
//#region src/features/registry.ts
function dg(e) {
	let t = /* @__PURE__ */ At(ug(e.host).map((t) => ({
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
function fg(e, t) {
	let n = /* @__PURE__ */ At({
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
var pg = ["night", "day"], mg = "night", hg = "ttce:settings";
function gg() {
	return {
		enabled: !0,
		enabledFeatures: {},
		bubblePosition: null,
		activeTab: "settings",
		appearanceMode: mg,
		customBubbleIcon: null,
		customBubbleBgTransparent: !1
	};
}
function _g() {
	let e = localStorage.getItem(hg);
	if (!e) return gg();
	try {
		let t = JSON.parse(e);
		return {
			...gg(),
			...t,
			appearanceMode: t.appearanceMode === "day" ? "day" : mg,
			customBubbleIcon: t.customBubbleIcon ?? null,
			customBubbleBgTransparent: !!t.customBubbleBgTransparent
		};
	} catch {
		return gg();
	}
}
function vg(e) {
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
function yg() {
	let e = /* @__PURE__ */ At(_g()), t = /* @__PURE__ */ new Set(), n = () => {
		localStorage.setItem(hg, JSON.stringify(vg(e)));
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
var bg = {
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
}, xg = { "zh-Hans": bg };
function Sg() {
	return "zh-Hans";
}
function Cg(e = Sg()) {
	let t = xg[e];
	return {
		locale: e,
		t(e, n) {
			let r = t[e];
			if (n) for (let [e, t] of Object.entries(n)) r = r.replace(`{${e}}`, String(t));
			return r;
		}
	};
}
var wg = Symbol("i18n"), Tg = 768;
function Eg(e = 0, t = 0, n = 0, r = 0) {
	return {
		top: Math.max(0, e),
		right: Math.max(0, t),
		bottom: Math.max(0, n),
		left: Math.max(0, r)
	};
}
function Dg(e = 0, t = 0, n = 0, r = 0) {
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
function Og(e, t, n, r, i) {
	e.left = Math.max(0, t), e.top = Math.max(0, n), e.width = Math.max(0, r), e.height = Math.max(0, i), e.right = e.left + e.width, e.bottom = e.top + e.height;
}
function kg(e, t) {
	let n = t.safeInsets ?? Eg();
	e.safeInsets.top = n.top, e.safeInsets.right = n.right, e.safeInsets.bottom = n.bottom, e.safeInsets.left = n.left;
	let r = t.viewport ?? Dg();
	Og(e.viewportFrame, r.left, r.top, r.width, r.height);
	let i = t.safeFrame ?? Dg();
	Og(e.safeFrame, i.left, i.top, i.width, i.height), e.compact = e.safeFrame.width <= Tg;
}
async function Ag(e) {
	let t = /* @__PURE__ */ At({
		compact: !1,
		safeInsets: Eg(),
		viewportFrame: Dg(),
		safeFrame: Dg()
	}), n = null, r = !1, i = () => {
		if (r) throw Error("Layout store is disposed.");
		kg(t, e.snapshot());
	};
	return i(), n = await e.subscribe((e) => {
		r || kg(t, e);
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
async function jg(e, t = {}) {
	let n = t.settings ?? yg(), r = t.i18n ?? Cg();
	if (!e.api.layout) throw Error("Host layout API is unavailable.");
	let i = await Ag(e.api.layout), a = ks(), o = {
		host: e,
		settings: n,
		shell: fg(n, a),
		layout: i,
		bubbleBus: a,
		i18n: r
	}, s = dg(o);
	return await s.activateEnabledFeatures(), {
		...o,
		registry: s
	};
}
//#endregion
//#region src/host/api.ts
function Mg() {
	return window.__TAURITAVERN__?.api ?? null;
}
async function Ng() {
	let e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
	e && await e;
}
//#endregion
//#region src/host/client.ts
function Pg() {
	try {
		return window.SillyTavern?.getContext?.() ?? null;
	} catch {
		return null;
	}
}
function Fg() {
	return typeof Pg()?.generateRaw == "function";
}
function Ig(e) {
	let t = /* @__PURE__ */ new Set();
	return e.layout && t.add("layout"), e.extension?.store && t.add("extension.store"), Fg() && t.add("ai"), t;
}
var Lg = "chatHistory", Rg = 100001, zg = 1e5;
function Bg(e) {
	return e === "user" || e === "assistant" ? e : "system";
}
function Vg(e) {
	if (!Array.isArray(e)) return [];
	let t = e.filter((e) => typeof e == "object" && !!e), n = (e) => t.find((t) => Number(t.character_id) === e), r = n(Rg) ?? n(zg) ?? t[0];
	return Array.isArray(r?.order) ? r.order.filter((e) => typeof e == "object" && !!e) : [];
}
function Hg(e) {
	let t = e.chatCompletionSettings, n = [];
	if (t) {
		let e = Array.isArray(t.prompts) ? t.prompts : [], r = /* @__PURE__ */ new Map();
		for (let t of e) t && typeof t.identifier == "string" && r.set(t.identifier, t);
		for (let e of Vg(t.prompt_order)) {
			if (typeof e.identifier != "string") continue;
			if (e.identifier === Lg) {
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
				role: Bg(t.role),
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
function Ug(e = Mg()) {
	if (!e) throw Error("TauriTavern host API is unavailable.");
	let t = Ig(e);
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
			return Fg();
		},
		getCurrentPresetSnapshot() {
			let e = Pg();
			return e ? Hg(e) : null;
		},
		async generateText({ systemPrompt: e, prompt: t, responseLength: n }) {
			let r = Pg(), i = r?.generateRaw;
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
var Wg = { class: "cropper-root" }, Gg = ["data-ttce-appearance"], Kg = { class: "cropper-header" }, qg = { class: "canvas-container" }, Jg = { class: "controls" }, Yg = [
	"min",
	"max",
	"value"
], Xg = { class: "cropper-footer" }, Zg = 300, Qg = 240, $g = 128, e_ = 10, t_ = 10, n_ = .05, r_ = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
	__name: "ImageCropper",
	props: {
		imageUrl: {},
		i18n: {},
		appearanceMode: {}
	},
	emits: ["crop", "cancel"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ B(null), a = new Image(), o = /* @__PURE__ */ B(1), s = /* @__PURE__ */ B(1), c = /* @__PURE__ */ B({
			x: 0,
			y: 0
		}), l = !1, u = {
			x: 0,
			y: 0
		}, d = 0, f = 0, p = null, m = Z(() => Math.max(s.value, t_)), h = (e, t, n) => Math.min(n, Math.max(t, e)), g = () => {
			if (!d || !f) return;
			o.value = h(o.value, s.value, m.value);
			let e = Math.max(0, (d * o.value - Qg) / 2), t = Math.max(0, (f * o.value - Qg) / 2);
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
				t.width = e_ * 2, t.height = e_ * 2;
				let n = t.getContext("2d");
				if (!n) throw Error("Canvas 2D context is unavailable.");
				if (n.fillStyle = "#ffffff", n.fillRect(0, 0, t.width, t.height), n.fillStyle = "#cccccc", n.fillRect(0, 0, e_, e_), n.fillRect(e_, e_, e_, e_), p = e.createPattern(t, "repeat"), !p) throw Error("Canvas checker pattern is unavailable.");
			}
			return p;
		}, b = () => {
			let e = i.value;
			if (!e) return;
			let t = e.getContext("2d");
			if (!t) throw Error("Canvas 2D context is unavailable.");
			t.clearRect(0, 0, Zg, Zg), t.fillStyle = y(t), t.fillRect(0, 0, Zg, Zg), t.save(), t.translate(Zg / 2, Zg / 2), t.translate(c.value.x, c.value.y), t.scale(o.value, o.value), t.drawImage(a, -d / 2, -f / 2, d, f), t.restore(), t.fillStyle = "rgba(0, 0, 0, 0.6)", t.beginPath(), t.rect(0, 0, Zg, Zg), t.arc(Zg / 2, Zg / 2, Qg / 2, 0, Math.PI * 2, !0), t.fill(), t.strokeStyle = "#fff", t.lineWidth = 2, t.beginPath(), t.arc(Zg / 2, Zg / 2, Qg / 2, 0, Math.PI * 2), t.stroke();
		}, x = () => {
			a.src = n.imageUrl, a.onload = () => {
				d = a.naturalWidth, f = a.naturalHeight;
				let e = Qg / d, t = Qg / f;
				s.value = Math.max(e, t), o.value = s.value, c.value = {
					x: 0,
					y: 0
				}, b();
			};
		};
		An(() => n.imageUrl, x), Cr(() => {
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
		}, k = (e) => {
			let t = e.deltaY < 0 ? 1 + n_ : 1 / (1 + n_);
			_(o.value * t);
		}, A = (e) => {
			_(Number(e.target.value));
		}, j = () => {
			let e = document.createElement("canvas");
			e.width = $g, e.height = $g;
			let t = e.getContext("2d");
			if (!t) throw Error("Canvas 2D context is unavailable.");
			t.save(), t.translate(e.width / 2, e.height / 2);
			let n = e.width / Qg;
			t.translate(c.value.x * n, c.value.y * n), t.scale(o.value * n, o.value * n), t.drawImage(a, -d / 2, -f / 2, d, f), t.restore(), r("crop", e.toDataURL("image/png"));
		};
		return (e, t) => (K(), ia(Wn, { to: "body" }, [J("div", Wg, [J("div", {
			class: "cropper-overlay",
			onClick: t[0] ||= (e) => r("cancel")
		}), J("div", {
			class: "cropper-modal ttce-theme-root",
			"data-ttce-appearance": n.appearanceMode
		}, [
			J("header", Kg, [J("h3", null, L(n.i18n.t("settings.uploadIcon")), 1), J("button", {
				class: "btn-close",
				onClick: t[1] ||= (e) => r("cancel")
			}, "×")]),
			J("div", qg, [J("canvas", {
				ref_key: "canvasRef",
				ref: i,
				width: Zg,
				height: Zg,
				onPointerdown: E,
				onPointermove: D,
				onPointerup: O,
				onPointercancel: O,
				onWheel: _s(k, ["prevent"])
			}, null, 544)]),
			J("div", Jg, [
				t[3] ||= J("span", { class: "icon" }, "🔍-", -1),
				J("input", {
					type: "range",
					min: s.value,
					max: m.value,
					step: "0.01",
					value: o.value,
					class: "scale-slider",
					onInput: A
				}, null, 40, Yg),
				t[4] ||= J("span", { class: "icon" }, "🔍+", -1)
			]),
			J("footer", Xg, [J("button", {
				class: "btn-cancel",
				onClick: t[2] ||= (e) => r("cancel")
			}, L(n.i18n.t("common.close")), 1), J("button", {
				class: "btn-confirm",
				onClick: j
			}, L(n.i18n.t("common.apply")), 1)])
		], 8, Gg)])]));
	}
}), [["__scopeId", "data-v-ca8f9252"]]), i_ = { class: "settings-pane" }, a_ = { class: "settings-header" }, o_ = { class: "settings-title" }, s_ = { class: "settings-description" }, c_ = { class: "settings-card settings-card-master" }, l_ = { class: "settings-card-copy" }, u_ = ["checked"], d_ = { class: "settings-group" }, f_ = { class: "settings-group-header" }, p_ = { class: "settings-card appearance-card" }, m_ = { class: "settings-card-copy" }, h_ = ["aria-label"], g_ = ["onClick"], __ = { class: "settings-card appearance-card" }, v_ = { class: "settings-card-copy" }, y_ = { class: "custom-icon-actions appearance-toggle" }, b_ = {
	key: 0,
	class: "settings-card"
}, x_ = { class: "settings-card-copy" }, S_ = ["checked"], C_ = { class: "settings-groups" }, w_ = { class: "settings-group-header" }, T_ = { class: "settings-list" }, E_ = { class: "settings-card-copy" }, D_ = ["checked", "onChange"], O_ = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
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
		let n = e, r = t, i = Z(() => n.i18n.t.bind(n.i18n)), a = ["novel"], o = { novel: "settings.area.novel" }, s = {
			night: "settings.appearanceNight",
			day: "settings.appearanceDay"
		}, c = Z(() => a.map((e) => ({
			area: e,
			label: i.value(o[e]),
			features: n.features.filter((t) => t.area === e)
		})).filter((e) => e.features.length > 0)), l = Z(() => pg.map((e) => ({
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
		}, p = /* @__PURE__ */ B(null), m = /* @__PURE__ */ B(!1), h = /* @__PURE__ */ B(""), g = (e) => {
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
		return (e, t) => (K(), q("div", i_, [
			J("div", a_, [J("h2", o_, L(n.title), 1), J("p", s_, L(n.description), 1)]),
			J("label", c_, [J("div", l_, [J("strong", null, L(i.value("settings.enableRuntime")), 1), J("span", null, L(i.value("settings.enableRuntimeDesc")), 1)]), J("input", {
				type: "checkbox",
				class: "settings-toggle",
				checked: n.extensionEnabled,
				onChange: u
			}, null, 40, u_)]),
			J("section", d_, [
				J("header", f_, [J("h3", null, L(i.value("settings.appearance")), 1)]),
				J("div", p_, [J("div", m_, [J("strong", null, L(i.value("settings.appearance")), 1), J("span", null, L(i.value("settings.appearanceDesc")), 1)]), J("div", {
					class: "appearance-toggle",
					role: "group",
					"aria-label": i.value("settings.appearance")
				}, [(K(!0), q(G, null, U(l.value, (e) => (K(), q("button", {
					key: e.value,
					type: "button",
					class: I(["appearance-option", { active: n.appearanceMode === e.value }]),
					onClick: (t) => d(e.value)
				}, L(i.value(e.labelKey)), 11, g_))), 128))], 8, h_)]),
				J("div", __, [J("div", v_, [J("strong", null, L(i.value("settings.customIcon")), 1), J("span", null, L(i.value("settings.customIconDesc")), 1)]), J("div", y_, [
					J("button", {
						type: "button",
						class: "appearance-option active",
						onClick: b
					}, L(i.value("settings.uploadIcon")), 1),
					n.customBubbleIcon ? (K(), q("button", {
						key: 0,
						type: "button",
						class: "appearance-option",
						onClick: x
					}, L(i.value("settings.removeIcon")), 1)) : X("", !0),
					J("input", {
						type: "file",
						ref_key: "fileInputRef",
						ref: p,
						accept: "image/*",
						style: { display: "none" },
						onChange: g
					}, null, 544)
				])]),
				n.customBubbleIcon ? (K(), q("label", b_, [J("div", x_, [J("strong", null, L(i.value("settings.transparentBg")), 1), J("span", null, L(i.value("settings.transparentBgDesc")), 1)]), J("input", {
					type: "checkbox",
					class: "settings-toggle",
					checked: n.customBubbleBgTransparent,
					onChange: y
				}, null, 40, S_)])) : X("", !0)
			]),
			J("div", C_, [(K(!0), q(G, null, U(c.value, (e) => (K(), q("section", {
				key: e.area,
				class: "settings-group"
			}, [J("header", w_, [J("h3", null, L(e.label), 1), J("span", null, L(i.value("settings.featureCount", { n: e.features.length })), 1)]), J("div", T_, [(K(!0), q(G, null, U(e.features, (e) => (K(), q("label", {
				key: e.id,
				class: "settings-card"
			}, [J("div", E_, [J("strong", null, L(i.value(e.titleKey)), 1), J("span", null, L(i.value(e.descriptionKey)), 1)]), J("input", {
				type: "checkbox",
				class: "settings-toggle",
				checked: e.enabled,
				onChange: (t) => f(e.id, t)
			}, null, 40, D_)]))), 128))])]))), 128))]),
			m.value ? (K(), ia(r_, {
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
			])) : X("", !0)
		]));
	}
}), [["__scopeId", "data-v-724d1fff"]]), k_ = { class: "inline-drawer wide100p ttce-settings-drawer" }, A_ = { class: "inline-drawer-content" }, j_ = ["data-ttce-appearance"], M_ = /* @__PURE__ */ Gs(/* @__PURE__ */ cr({
	__name: "ExtensionsPagePanel",
	props: {
		settings: {},
		features: {},
		setFeatureEnabled: { type: Function }
	},
	setup(e) {
		let t = e, n = Cg(), r = n.t.bind(n), i = Z(() => t.features.map((e) => ({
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
		return (e, u) => (K(), q("div", k_, [u[1] ||= J("div", { class: "inline-drawer-toggle inline-drawer-header" }, [J("div", { class: "ttce-settings-header" }, [J("i", { class: "fa-solid fa-code" }), J("b", null, "TauriTavern Creator Extension")]), J("div", { class: "inline-drawer-icon fa-solid fa-circle-chevron-down down" })], -1), J("div", A_, [J("div", {
			class: "ttce-theme-root ttce-settings-surface",
			"data-ttce-appearance": t.settings.state.appearanceMode
		}, [Y(O_, {
			title: V(r)("settings.title"),
			description: V(r)("settings.description"),
			"extension-enabled": t.settings.state.enabled,
			"appearance-mode": t.settings.state.appearanceMode,
			"custom-bubble-icon": t.settings.state.customBubbleIcon,
			"custom-bubble-bg-transparent": t.settings.state.customBubbleBgTransparent,
			features: i.value,
			i18n: V(n),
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
		])], 8, j_)])]));
	}
}), [["__scopeId", "data-v-cb9fd26e"]]), N_ = "tauritavern-creator-extension-root", P_ = "tauritavern-creator-extension-settings-root", F_ = "ttce-theme-root", I_ = null, L_ = null, R_ = null, z_ = null, B_ = null, V_ = null, H_ = null, U_ = null, W_ = [], G_ = null, K_ = Promise.resolve();
function q_() {
	return document.readyState === "loading" ? new Promise((e) => {
		document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
	}) : Promise.resolve();
}
function J_(e, t, n) {
	document.getElementById(e)?.remove();
	let r = document.createElement("div");
	return r.id = e, r.className = n, t.appendChild(r), r;
}
function Y_() {
	return document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
}
function X_() {
	!L_ || !H_ || (L_.dataset.ttceAppearance = H_.state.appearanceMode);
}
async function Z_() {
	if (I_ || !V_ || !H_ || !H_.state.enabled) return;
	let e = await jg(V_, {
		settings: H_,
		i18n: U_
	});
	if (!H_.state.enabled) {
		try {
			await e.registry.deactivateAllFeatures();
		} finally {
			await e.layout.dispose();
		}
		return;
	}
	B_ = e, L_ = J_(N_, document.body, F_), X_(), I_ = Cs(Zs), I_.provide(Es, e), I_.provide(wg, e.i18n), I_.mount(L_);
}
async function Q_() {
	let e = B_;
	if (B_ = null, e) try {
		await e.registry.deactivateAllFeatures();
	} finally {
		await e.layout.dispose();
	}
	I_?.unmount(), I_ = null, L_?.remove(), L_ = null;
}
async function $_() {
	if (H_) {
		if (H_.state.enabled) {
			await Z_(), X_();
			return;
		}
		await Q_();
	}
}
function ev() {
	return K_ = K_.catch((e) => {
		console.error("[TauriTavern Creator Extension] Runtime lifecycle sync failed.", e);
	}).then(() => $_()), K_;
}
function tv() {
	if (R_ || !H_) return;
	let e = Y_();
	if (!e) {
		console.warn("[TauriTavern Creator Extension] Extensions settings container is unavailable.");
		return;
	}
	z_ = J_(P_, e, "extension_container");
	let t = U_ ?? Cg();
	R_ = Cs(M_, {
		settings: H_,
		features: W_,
		setFeatureEnabled: async (e, t) => {
			if (B_) {
				await B_.registry.setFeatureEnabled(e, t);
				return;
			}
			H_?.setFeatureEnabled(e, t);
		}
	}), R_.provide(wg, t), R_.mount(z_);
}
function nv() {
	R_?.unmount(), R_ = null, z_?.remove(), z_ = null;
}
function rv() {
	G_?.(), G_ = null, K_.finally(() => {
		Q_(), nv();
	});
}
async function iv() {
	await q_(), await Ng();
	let e = Mg();
	if (!e) {
		console.error("[TauriTavern Creator Extension] Host API is unavailable.");
		return;
	}
	V_ = Ug(e), H_ = yg(), U_ = Cg(), W_ = ug(V_), tv(), G_ = H_.subscribe(() => {
		ev();
	}), await ev(), window.addEventListener("pagehide", rv, { once: !0 });
}
iv();
//#endregion

//# sourceMappingURL=index.js.map