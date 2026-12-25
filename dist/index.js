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
}, D = /-\w/g, O = E((e) => e.replace(D, (e) => e.slice(1).toUpperCase())), ee = /\B([A-Z])/g, k = E((e) => e.replace(ee, "-$1").toLowerCase()), A = E((e) => e.charAt(0).toUpperCase() + e.slice(1)), te = E((e) => e ? `on${A(e)}` : ""), j = (e, t) => !Object.is(e, t), ne = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, M = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, re = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ie = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, ae, oe = () => ae ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function se(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? de(r) : se(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	} else if (g(e) || v(e)) return e;
}
var ce = /;(?![^(]*\))/g, le = /:([^]+)/, ue = /\/\*[^]*?\*\//g;
function de(e) {
	let t = {};
	return e.replace(ue, "").split(ce).forEach((e) => {
		if (e) {
			let n = e.split(le);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function N(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = N(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var fe = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", pe = /* @__PURE__ */ e(fe);
fe + "";
function me(e) {
	return !!e || e === "";
}
function he(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = ge(e[r], t[r]);
	return n;
}
function ge(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = _(e), r = _(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? he(e, t) : !1;
	if (n = v(e), r = v(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !ge(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function _e(e, t) {
	return e.findIndex((e) => ge(e, t));
}
var ve = (e) => !!(e && e.__v_isRef === !0), P = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ve(e) ? P(e.value) : JSON.stringify(e, ye, 2) : String(e), ye = (e, t) => ve(t) ? ye(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[be(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => be(e)) } : _(t) ? be(t) : v(t) && !d(t) && !C(t) ? String(t) : t, be = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, xe, Se = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = xe, !e && xe && (this.index = (xe.scopes ||= []).push(this) - 1);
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
			let t = xe;
			try {
				return xe = this, e();
			} finally {
				xe = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = xe, xe = this);
	}
	off() {
		this._on > 0 && --this._on === 0 && (xe = this.prevScope, this.prevScope = void 0);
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
function Ce() {
	return xe;
}
var F, we = /* @__PURE__ */ new WeakSet(), Te = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xe && xe.active && xe.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, we.has(this) && (we.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ke(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, He(this), Me(this);
		let e = F, t = Re;
		F = this, Re = !0;
		try {
			return this.fn();
		} finally {
			Ne(this), F = e, Re = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ie(e);
			this.deps = this.depsTail = void 0, He(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? we.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Pe(this) && this.run();
	}
	get dirty() {
		return Pe(this);
	}
}, Ee = 0, De, Oe;
function ke(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Oe, Oe = e;
		return;
	}
	e.next = De, De = e;
}
function Ae() {
	Ee++;
}
function je() {
	if (--Ee > 0) return;
	if (Oe) {
		let e = Oe;
		for (Oe = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; De;) {
		let t = De;
		for (De = void 0; t;) {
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
function Me(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ne(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ie(r), Le(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Pe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Fe(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Fe(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ue) || (e.globalVersion = Ue, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Pe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = F, r = Re;
	F = e, Re = !0;
	try {
		Me(e);
		let n = e.fn(e._value);
		(t.version === 0 || j(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		F = n, Re = r, Ne(e), e.flags &= -3;
	}
}
function Ie(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ie(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Le(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Re = !0, ze = [];
function Be() {
	ze.push(Re), Re = !1;
}
function Ve() {
	let e = ze.pop();
	Re = e === void 0 ? !0 : e;
}
function He(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = F;
		F = void 0;
		try {
			t();
		} finally {
			F = e;
		}
	}
}
var Ue = 0, We = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Ge = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!F || !Re || F === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== F) t = this.activeLink = new We(F, this), F.deps ? (t.prevDep = F.depsTail, F.depsTail.nextDep = t, F.depsTail = t) : F.deps = F.depsTail = t, Ke(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = F.depsTail, t.nextDep = void 0, F.depsTail.nextDep = t, F.depsTail = t, F.deps === t && (F.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Ue++, this.notify(e);
	}
	notify(e) {
		Ae();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			je();
		}
	}
};
function Ke(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ke(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var qe = /* @__PURE__ */ new WeakMap(), Je = /* @__PURE__ */ Symbol(""), Ye = /* @__PURE__ */ Symbol(""), Xe = /* @__PURE__ */ Symbol("");
function I(e, t, n) {
	if (Re && F) {
		let t = qe.get(e);
		t || qe.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Ge()), r.map = t, r.key = n), r.track();
	}
}
function Ze(e, t, n, r, i, a) {
	let o = qe.get(e);
	if (!o) {
		Ue++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ae(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Xe || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Xe)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Je)), f(e) && s(o.get(Ye)));
				break;
			case "delete":
				i || (s(o.get(Je)), f(e) && s(o.get(Ye)));
				break;
			case "set":
				f(e) && s(o.get(Je));
				break;
		}
	}
	je();
}
function Qe(e) {
	let t = /* @__PURE__ */ L(e);
	return t === e ? t : (I(t, "iterate", Xe), /* @__PURE__ */ Rt(e) ? t : t.map(Vt));
}
function $e(e) {
	return I(e = /* @__PURE__ */ L(e), "iterate", Xe), e;
}
function et(e, t) {
	return /* @__PURE__ */ Lt(e) ? Ht(/* @__PURE__ */ It(e) ? Vt(t) : t) : Vt(t);
}
var tt = {
	__proto__: null,
	[Symbol.iterator]() {
		return nt(this, Symbol.iterator, (e) => et(this, e));
	},
	concat(...e) {
		return Qe(this).concat(...e.map((e) => d(e) ? Qe(e) : e));
	},
	entries() {
		return nt(this, "entries", (e) => (e[1] = et(this, e[1]), e));
	},
	every(e, t) {
		return it(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return it(this, "filter", e, t, (e) => e.map((e) => et(this, e)), arguments);
	},
	find(e, t) {
		return it(this, "find", e, t, (e) => et(this, e), arguments);
	},
	findIndex(e, t) {
		return it(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return it(this, "findLast", e, t, (e) => et(this, e), arguments);
	},
	findLastIndex(e, t) {
		return it(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return it(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ot(this, "includes", e);
	},
	indexOf(...e) {
		return ot(this, "indexOf", e);
	},
	join(e) {
		return Qe(this).join(e);
	},
	lastIndexOf(...e) {
		return ot(this, "lastIndexOf", e);
	},
	map(e, t) {
		return it(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return st(this, "pop");
	},
	push(...e) {
		return st(this, "push", e);
	},
	reduce(e, ...t) {
		return at(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return at(this, "reduceRight", e, t);
	},
	shift() {
		return st(this, "shift");
	},
	some(e, t) {
		return it(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return st(this, "splice", e);
	},
	toReversed() {
		return Qe(this).toReversed();
	},
	toSorted(e) {
		return Qe(this).toSorted(e);
	},
	toSpliced(...e) {
		return Qe(this).toSpliced(...e);
	},
	unshift(...e) {
		return st(this, "unshift", e);
	},
	values() {
		return nt(this, "values", (e) => et(this, e));
	}
};
function nt(e, t, n) {
	let r = $e(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Rt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var rt = Array.prototype;
function it(e, t, n, r, i, a) {
	let o = $e(e), s = o !== e && !/* @__PURE__ */ Rt(e), c = o[t];
	if (c !== rt[t]) {
		let t = c.apply(e, a);
		return s ? Vt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, et(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function at(e, t, n, r) {
	let i = $e(e), a = i !== e && !/* @__PURE__ */ Rt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = et(e, t)), n.call(this, t, et(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? et(e, c) : c;
}
function ot(e, t, n) {
	let r = /* @__PURE__ */ L(e);
	I(r, "iterate", Xe);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ zt(n[0]) ? (n[0] = /* @__PURE__ */ L(n[0]), r[t](...n)) : i;
}
function st(e, t, n = []) {
	Be(), Ae();
	let r = (/* @__PURE__ */ L(e))[t].apply(e, n);
	return je(), Ve(), r;
}
var ct = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), lt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function ut(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ L(this);
	return I(t, "has", e), t.hasOwnProperty(e);
}
var dt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? kt : Ot : i ? Dt : Et).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = tt[t])) return e;
			if (t === "hasOwnProperty") return ut;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ R(e) ? e : n);
		if ((_(t) ? lt.has(t) : ct(t)) || (r || I(e, "get", t), i)) return o;
		if (/* @__PURE__ */ R(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Pt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Pt(o) : /* @__PURE__ */ Mt(o) : o;
	}
}, ft = class extends dt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Lt(i);
			if (!/* @__PURE__ */ Rt(n) && !/* @__PURE__ */ Lt(n) && (i = /* @__PURE__ */ L(i), n = /* @__PURE__ */ L(n)), !a && /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ R(e) ? e : r);
		return e === /* @__PURE__ */ L(r) && (o ? j(n, i) && Ze(e, "set", t, n, i) : Ze(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Ze(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!_(t) || !lt.has(t)) && I(e, "has", t), n;
	}
	ownKeys(e) {
		return I(e, "iterate", d(e) ? "length" : Je), Reflect.ownKeys(e);
	}
}, pt = class extends dt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, mt = /* @__PURE__ */ new ft(), ht = /* @__PURE__ */ new pt(), gt = /* @__PURE__ */ new ft(!0), _t = (e) => e, vt = (e) => Reflect.getPrototypeOf(e);
function yt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ L(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? _t : t ? Ht : Vt;
		return !t && I(a, "iterate", l ? Ye : Je), s(Object.create(u), { next() {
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
function bt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function xt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ L(r), a = /* @__PURE__ */ L(n);
			e || (j(n, a) && I(i, "get", n), I(i, "get", a));
			let { has: o } = vt(i), s = t ? _t : e ? Ht : Vt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && I(/* @__PURE__ */ L(t), "iterate", Je), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ L(n), i = /* @__PURE__ */ L(t);
			return e || (j(t, i) && I(r, "has", t), I(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ L(a), s = t ? _t : e ? Ht : Vt;
			return !e && I(o, "iterate", Je), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: bt("add"),
		set: bt("set"),
		delete: bt("delete"),
		clear: bt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ L(this), r = vt(n), i = /* @__PURE__ */ L(e), a = !t && !/* @__PURE__ */ Rt(e) && !/* @__PURE__ */ Lt(e) ? i : e;
			return r.has.call(n, a) || j(e, a) && r.has.call(n, e) || j(i, a) && r.has.call(n, i) || (n.add(a), Ze(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Rt(n) && !/* @__PURE__ */ Lt(n) && (n = /* @__PURE__ */ L(n));
			let r = /* @__PURE__ */ L(this), { has: i, get: a } = vt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ L(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? j(n, s) && Ze(r, "set", e, n, s) : Ze(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ L(this), { has: n, get: r } = vt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ L(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Ze(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ L(this), t = e.size !== 0, n = e.clear();
			return t && Ze(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = yt(r, e, t);
	}), n;
}
function St(e, t) {
	let n = xt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var Ct = { get: /* @__PURE__ */ St(!1, !1) }, wt = { get: /* @__PURE__ */ St(!1, !0) }, Tt = { get: /* @__PURE__ */ St(!0, !1) }, Et = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap();
function At(e) {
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
function jt(e) {
	return e.__v_skip || !Object.isExtensible(e) ? 0 : At(S(e));
}
/* @__NO_SIDE_EFFECTS__ */
function Mt(e) {
	return /* @__PURE__ */ Lt(e) ? e : Ft(e, !1, mt, Ct, Et);
}
/* @__NO_SIDE_EFFECTS__ */
function Nt(e) {
	return Ft(e, !1, gt, wt, Dt);
}
/* @__NO_SIDE_EFFECTS__ */
function Pt(e) {
	return Ft(e, !0, ht, Tt, Ot);
}
function Ft(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
	let a = jt(e);
	if (a === 0) return e;
	let o = i.get(e);
	if (o) return o;
	let s = new Proxy(e, a === 2 ? r : n);
	return i.set(e, s), s;
}
/* @__NO_SIDE_EFFECTS__ */
function It(e) {
	return /* @__PURE__ */ Lt(e) ? /* @__PURE__ */ It(e.__v_raw) : !!(e && e.__v_isReactive);
}
/* @__NO_SIDE_EFFECTS__ */
function Lt(e) {
	return !!(e && e.__v_isReadonly);
}
/* @__NO_SIDE_EFFECTS__ */
function Rt(e) {
	return !!(e && e.__v_isShallow);
}
/* @__NO_SIDE_EFFECTS__ */
function zt(e) {
	return e ? !!e.__v_raw : !1;
}
/* @__NO_SIDE_EFFECTS__ */
function L(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ L(t) : e;
}
function Bt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && M(e, "__v_skip", !0), e;
}
var Vt = (e) => v(e) ? /* @__PURE__ */ Mt(e) : e, Ht = (e) => v(e) ? /* @__PURE__ */ Pt(e) : e;
/* @__NO_SIDE_EFFECTS__ */
function R(e) {
	return e ? e.__v_isRef === !0 : !1;
}
/* @__NO_SIDE_EFFECTS__ */
function z(e) {
	return Ut(e, !1);
}
function Ut(e, t) {
	return /* @__PURE__ */ R(e) ? e : new Wt(e, t);
}
var Wt = class {
	constructor(e, t) {
		this.dep = new Ge(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ L(e), this._value = t ? e : Vt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Rt(e) || /* @__PURE__ */ Lt(e);
		e = n ? e : /* @__PURE__ */ L(e), j(e, t) && (this._rawValue = e, this._value = n ? e : Vt(e), this.dep.trigger());
	}
};
function B(e) {
	return /* @__PURE__ */ R(e) ? e.value : e;
}
var Gt = {
	get: (e, t, n) => t === "__v_raw" ? e : B(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Kt(e) {
	return /* @__PURE__ */ It(e) ? e : new Proxy(e, Gt);
}
var qt = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ge(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ue - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && F !== this) return ke(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Fe(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
/* @__NO_SIDE_EFFECTS__ */
function Jt(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new qt(r, i, n);
}
var Yt = {}, Xt = /* @__PURE__ */ new WeakMap(), Zt = void 0;
function Qt(e, t = !1, n = Zt) {
	if (n) {
		let t = Xt.get(n);
		t || Xt.set(n, t = []), t.push(e);
	}
}
function $t(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ Rt(e) || o === !1 || o === 0 ? en(e, 1) : en(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ R(e) ? (g = () => e.value, y = /* @__PURE__ */ Rt(e)) : /* @__PURE__ */ It(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ It(e) || /* @__PURE__ */ Rt(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ R(e)) return e.value;
		if (/* @__PURE__ */ It(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Be();
			try {
				_();
			} finally {
				Ve();
			}
		}
		let t = Zt;
		Zt = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			Zt = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? Infinity : o;
		g = () => en(e(), t);
	}
	let x = Ce(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			e(...t), S();
		};
	}
	let C = b ? Array(e.length).fill(Yt) : Yt, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) if (n) {
			let e = m.run();
			if (o || y || (b ? e.some((e, t) => j(e, C[t])) : j(e, C))) {
				_ && _();
				let t = Zt;
				Zt = m;
				try {
					let t = [
						e,
						C === Yt ? void 0 : b && C[0] === Yt ? [] : C,
						v
					];
					C = e, f ? f(n, 3, t) : n(...t);
				} finally {
					Zt = t;
				}
			}
		} else m.run();
	};
	return u && u(w), m = new Te(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => Qt(e, !1, m), _ = m.onStop = () => {
		let e = Xt.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			Xt.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function en(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ R(e)) en(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) en(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		en(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) en(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && en(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function tn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		rn(e, t, n);
	}
}
function nn(e, t, n, r) {
	if (h(e)) {
		let i = tn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			rn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(nn(e[a], t, n, r));
		return i;
	}
}
function rn(e, n, r, i = !0) {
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
			Be(), tn(o, null, 10, [
				e,
				i,
				a
			]), Ve();
			return;
		}
	}
	an(e, r, a, i, s);
}
function an(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var on = [], sn = -1, cn = [], ln = null, un = 0, dn = /* @__PURE__ */ Promise.resolve(), fn = null;
function pn(e) {
	let t = fn || dn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function mn(e) {
	let t = sn + 1, n = on.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = on[r], a = bn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function hn(e) {
	if (!(e.flags & 1)) {
		let t = bn(e), n = on[on.length - 1];
		!n || !(e.flags & 2) && t >= bn(n) ? on.push(e) : on.splice(mn(t), 0, e), e.flags |= 1, gn();
	}
}
function gn() {
	fn ||= dn.then(xn);
}
function _n(e) {
	d(e) ? cn.push(...e) : ln && e.id === -1 ? ln.splice(un + 1, 0, e) : e.flags & 1 || (cn.push(e), e.flags |= 1), gn();
}
function vn(e, t, n = sn + 1) {
	for (; n < on.length; n++) {
		let t = on[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			on.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function yn(e) {
	if (cn.length) {
		let e = [...new Set(cn)].sort((e, t) => bn(e) - bn(t));
		if (cn.length = 0, ln) {
			ln.push(...e);
			return;
		}
		for (ln = e, un = 0; un < ln.length; un++) {
			let e = ln[un];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		ln = null, un = 0;
	}
}
var bn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function xn(e) {
	try {
		for (sn = 0; sn < on.length; sn++) {
			let e = on[sn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), tn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; sn < on.length; sn++) {
			let e = on[sn];
			e && (e.flags &= -2);
		}
		sn = -1, on.length = 0, yn(e), fn = null, (on.length || cn.length) && xn(e);
	}
}
var Sn = null, Cn = null;
function wn(e) {
	let t = Sn;
	return Sn = e, Cn = e && e.type.__scopeId || null, t;
}
function Tn(e, t = Sn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ra(-1);
		let i = wn(t), a;
		try {
			a = e(...n);
		} finally {
			wn(i), r._d && ra(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function V(e, n) {
	if (Sn === null) return e;
	let r = La(Sn), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && en(o), i.push({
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
function En(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Be(), nn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ve());
	}
}
function Dn(e, t) {
	if (X) {
		let n = X.provides, r = X.parent && X.parent.provides;
		r === n && (n = X.provides = Object.create(r)), n[e] = t;
	}
}
function On(e, t, n = !1) {
	let r = Sa();
	if (r || si) {
		let i = si ? si._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var kn = /* @__PURE__ */ Symbol.for("v-scx"), An = () => On(kn);
function jn(e, t, n) {
	return Mn(e, t, n);
}
function Mn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (Oa) {
		if (c === "sync") {
			let e = An();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = X;
	u.call = (e, t, n) => nn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		U(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : hn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = $t(e, n, u);
	return Oa && (f ? f.push(h) : d && h()), h;
}
function Nn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Pn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = Ta(this), s = Mn(i, a.bind(r), n);
	return o(), s;
}
function Pn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Fn = /* @__PURE__ */ Symbol("_vte"), In = (e) => e.__isTeleport, Ln = (e) => e && (e.disabled || e.disabled === ""), Rn = (e) => e && (e.defer || e.defer === ""), zn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Bn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Vn = (e, t) => {
	let n = e && e.to;
	return g(n) ? t ? t(n) : null : n;
}, Hn = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g } } = l, _ = Ln(t.props), { shapeFlag: v, children: y, dynamicChildren: b } = t;
		if (e == null) {
			let e = t.el = h(""), l = t.anchor = h("");
			p(e, n, r), p(l, n, r);
			let d = (e, t) => {
				v & 16 && u(y, e, t, i, a, o, s, c);
			}, f = () => {
				let e = t.target = Vn(t.props, m), n = qn(e, t, h, p);
				e && (o !== "svg" && zn(e) ? o = "svg" : o !== "mathml" && Bn(e) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(e), _ || (d(e, n), Kn(t, !1)));
			};
			_ && (d(n, l), Kn(t, !0)), Rn(t.props) || a && a.pendingBranch ? (t.el.__isMounted = !1, U(() => {
				t.el.__isMounted === !1 && (f(), delete t.el.__isMounted);
			}, a)) : f();
		} else {
			t.el = e.el, t.targetStart = e.targetStart;
			let u = t.anchor = e.anchor, p = t.target = e.target, h = t.targetAnchor = e.targetAnchor;
			if (e.el.__isMounted === !1) {
				U(() => {
					Hn.process(e, t, n, r, i, a, o, s, c, l);
				}, a);
				return;
			}
			let g = Ln(e.props), v = g ? n : p, y = g ? u : h;
			if (o === "svg" || zn(p) ? o = "svg" : (o === "mathml" || Bn(p)) && (o = "mathml"), b ? (f(e.dynamicChildren, b, v, i, a, o, s), Ui(e, t, !0)) : c || d(e, t, v, y, i, a, o, s, !1), _) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Un(t, n, u, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = Vn(t.props, m);
				e && Un(t, e, null, l, 0);
			} else g && Un(t, p, h, l, 1);
			Kn(t, _);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e;
		if (d && (i(l), i(u)), a && i(c), o & 16) {
			let e = a || !Ln(f);
			for (let i = 0; i < s.length; i++) {
				let a = s[i];
				r(a, t, n, e, !!a.dynamicChildren);
			}
		}
	},
	move: Un,
	hydrate: Wn
};
function Un(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), (!d || Ln(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function Wn(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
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
	let m = t.target = Vn(t.props, c), h = Ln(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || qn(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || qn(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), Kn(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var Gn = Hn;
function Kn(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function qn(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Fn] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var Jn = /* @__PURE__ */ Symbol("_leaveCb"), Yn = /* @__PURE__ */ Symbol("_enterCb");
function Xn() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return wr(() => {
		e.isMounted = !0;
	}), Dr(() => {
		e.isUnmounting = !0;
	}), e;
}
var Zn = [Function, Array], Qn = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: Zn,
	onEnter: Zn,
	onAfterEnter: Zn,
	onEnterCancelled: Zn,
	onBeforeLeave: Zn,
	onLeave: Zn,
	onAfterLeave: Zn,
	onLeaveCancelled: Zn,
	onBeforeAppear: Zn,
	onAppear: Zn,
	onAfterAppear: Zn,
	onAppearCancelled: Zn
}, $n = (e) => {
	let t = e.subTree;
	return t.component ? $n(t.component) : t;
}, er = {
	name: "BaseTransition",
	props: Qn,
	setup(e, { slots: t }) {
		let n = Sa(), r = Xn();
		return () => {
			let i = t.default && cr(t.default(), !0);
			if (!i || !i.length) return;
			let a = tr(i), o = /* @__PURE__ */ L(e), { mode: s } = o;
			if (r.isLeaving) return ar(a);
			let c = or(a);
			if (!c) return ar(a);
			let l = ir(c, o, r, n, (e) => l = e);
			c.type !== Zi && sr(c, l);
			let u = n.subTree && or(n.subTree);
			if (u && u.type !== Zi && !sa(u, c) && $n(n).type !== Zi) {
				let e = ir(u, o, r, n);
				if (sr(u, e), s === "out-in" && c.type !== Zi) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, ar(a);
				s === "in-out" && c.type !== Zi ? e.delayLeave = (e, t, n) => {
					let i = rr(r, u);
					i[String(u.key)] = u, e[Jn] = () => {
						t(), e[Jn] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function tr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Zi) {
			t = n;
			break;
		}
	}
	return t;
}
var nr = er;
function rr(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function ir(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: f, onBeforeLeave: p, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = rr(n, e), C = (e, t) => {
		e && nn(e, r, 9, t);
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
			t[Jn] && t[Jn](!0);
			let i = S[x];
			i && sa(e, i) && i.el[Jn] && i.el[Jn](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = f;
			if (!n.isMounted) if (a) r = v || l, i = y || u, o = b || f;
			else return;
			let s = !1;
			t[Yn] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), T.delayedLeave && T.delayedLeave(), t[Yn] = void 0);
			};
			let c = t[Yn].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Yn] && t[Yn](!0), n.isUnmounting) return r();
			C(p, [t]);
			let a = !1;
			t[Jn] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[Jn] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[Jn].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = ir(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return T;
}
function ar(e) {
	if (gr(e)) return e = fa(e), e.children = null, e;
}
function or(e) {
	if (!gr(e)) return In(e.type) && e.children ? tr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function sr(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, sr(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function cr(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === W ? (o.patchFlag & 128 && i++, r = r.concat(cr(o.children, t, s))) : (t || o.type !== Zi) && r.push(s == null ? o : fa(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
/* @__NO_SIDE_EFFECTS__ */
function lr(e, t) {
	return h(e) ? s({ name: e.name }, t, { setup: e }) : e;
}
function ur(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function dr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var fr = /* @__PURE__ */ new WeakMap();
function pr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => pr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (hr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && pr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? La(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ L(v), b = v === t ? i : (e) => dr(_, e) ? !1 : u(y, e), x = (e, t) => !(t && dr(_, t));
	if (m != null && m !== p) {
		if (mr(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ R(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) tn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ R(p);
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
					i(), fr.delete(e);
				};
				t.id = -1, fr.set(e, t), U(t, r);
			} else mr(e), i();
		}
	}
}
function mr(e) {
	let t = fr.get(e);
	t && (t.flags |= 8, fr.delete(e));
}
oe().requestIdleCallback, oe().cancelIdleCallback;
var hr = (e) => !!e.type.__asyncLoader, gr = (e) => e.type.__isKeepAlive;
function _r(e, t) {
	yr(e, "a", t);
}
function vr(e, t) {
	yr(e, "da", t);
}
function yr(e, t, n = X) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (xr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) gr(e.parent.vnode) && br(r, t, n, e), e = e.parent;
	}
}
function br(e, t, n, r) {
	let i = xr(t, e, r, !0);
	Or(() => {
		c(r[t], i);
	}, n);
}
function xr(e, t, n = X, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Be();
			let i = Ta(n), a = nn(t, n, e, r);
			return i(), Ve(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Sr = (e) => (t, n = X) => {
	(!Oa || e === "sp") && xr(e, (...e) => t(...e), n);
}, Cr = Sr("bm"), wr = Sr("m"), Tr = Sr("bu"), Er = Sr("u"), Dr = Sr("bum"), Or = Sr("um"), kr = Sr("sp"), Ar = Sr("rtg"), jr = Sr("rtc");
function Mr(e, t = X) {
	xr("ec", e, t);
}
var Nr = "components", Pr = /* @__PURE__ */ Symbol.for("v-ndc");
function Fr(e) {
	return g(e) ? Ir(Nr, e, !1) || e : e || Pr;
}
function Ir(e, t, n = !0, r = !1) {
	let i = Sn || X;
	if (i) {
		let n = i.type;
		if (e === Nr) {
			let e = Ra(n, !1);
			if (e && (e === t || e === O(t) || e === A(O(t)))) return n;
		}
		let a = Lr(i[e] || n[e], t) || Lr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Lr(e, t) {
	return e && (e[t] || e[O(t)] || e[A(O(t))]);
}
function H(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ It(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Rt(e), s = /* @__PURE__ */ Lt(e), e = $e(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Ht(Vt(e[n])) : Vt(e[n]) : e[n], n, void 0, a && a[n]);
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
var Rr = (e) => e ? Da(e) ? La(e) : Rr(e.parent) : null, zr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Rr(e.parent),
	$root: (e) => Rr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Jr(e),
	$forceUpdate: (e) => e.f ||= () => {
		hn(e.update);
	},
	$nextTick: (e) => e.n ||= pn.bind(e.proxy),
	$watch: (e) => Nn.bind(e)
}), Br = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Vr = {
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
			else if (Br(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Ur && (s[n] = 0);
		}
		let d = zr[n], f, p;
		if (d) return n === "$attrs" && I(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Br(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Br(n, c) || u(o, c) || u(i, c) || u(zr, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Hr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Ur = !0;
function Wr(e) {
	let t = Jr(e), n = e.proxy, i = e.ctx;
	Ur = !1, t.beforeCreate && Kr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: O, serverPrefetch: ee, expose: k, inheritAttrs: A, components: te, directives: j, filters: ne } = t;
	if (u && Gr(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Mt(t));
	}
	if (Ur = !0, o) for (let e in o) {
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
	if (c) for (let e in c) qr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Dn(t, e[t]);
		});
	}
	f && Kr(f, e, "c");
	function M(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (M(Cr, p), M(wr, m), M(Tr, g), M(Er, _), M(_r, y), M(vr, b), M(Mr, O), M(jr, E), M(Ar, D), M(Dr, S), M(Or, w), M(kr, ee), d(k)) if (k.length) {
		let t = e.exposed ||= {};
		k.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	T && e.render === r && (e.render = T), A != null && (e.inheritAttrs = A), te && (e.components = te), j && (e.directives = j), ee && ur(e);
}
function Gr(e, t, n = r) {
	d(e) && (e = $r(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? On(r.from || n, r.default, !0) : On(r.from || n) : On(r), /* @__PURE__ */ R(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Kr(e, t, n) {
	nn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function qr(e, t, n, r) {
	let i = r.includes(".") ? Pn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && jn(i, n);
	} else if (h(e)) jn(i, e.bind(n));
	else if (v(e)) if (d(e)) e.forEach((e) => qr(e, t, n, r));
	else {
		let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
		h(r) && jn(i, r, e);
	}
}
function Jr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Yr(c, e, o, !0)), Yr(c, t, o)), v(t) && a.set(t, c), c;
}
function Yr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Yr(e, a, n, !0), i && i.forEach((t) => Yr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Xr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Xr = {
	data: Zr,
	props: ni,
	emits: ni,
	methods: ti,
	computed: ti,
	beforeCreate: ei,
	created: ei,
	beforeMount: ei,
	mounted: ei,
	beforeUpdate: ei,
	updated: ei,
	beforeDestroy: ei,
	beforeUnmount: ei,
	destroyed: ei,
	unmounted: ei,
	activated: ei,
	deactivated: ei,
	errorCaptured: ei,
	serverPrefetch: ei,
	components: ti,
	directives: ti,
	watch: ri,
	provide: Zr,
	inject: Qr
};
function Zr(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Qr(e, t) {
	return ti($r(e), $r(t));
}
function $r(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function ei(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ti(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ni(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Hr(e), Hr(t ?? {})) : t;
}
function ri(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = ei(e[r], t[r]);
	return n;
}
function ii() {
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
var ai = 0;
function oi(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = ii(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: ai++,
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
					let u = l._ceVNode || J(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, La(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (nn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = si;
				si = l;
				try {
					return e();
				} finally {
					si = t;
				}
			}
		};
		return l;
	};
}
var si = null, ci = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${O(t)}Modifiers`] || e[`${k(t)}Modifiers`];
function li(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && ci(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = r.map(re)));
	let c, l = i[c = te(n)] || i[c = te(O(n))];
	!l && o && (l = i[c = te(k(n))]), l && nn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, nn(u, e, 6, a);
	}
}
var ui = /* @__PURE__ */ new WeakMap();
function di(e, t, n = !1) {
	let r = n ? ui : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = di(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function fi(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, k(t)) || u(e, t));
}
function pi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = wn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ma(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = ma(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : mi(c);
		}
	} catch (t) {
		$i.length = 0, rn(t, e, 1), v = J(Zi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = hi(y, a)), b = fa(b, y, !1, !0));
	}
	return n.dirs && (b = fa(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && sr(b, n.transition), v = b, wn(_), v;
}
var mi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, hi = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function gi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? _i(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (vi(o, r, n) && !fi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? o ? _i(r, o, l) : !0 : !!o;
	return !1;
}
function _i(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (vi(t, e, a) && !fi(n, a)) return !0;
	}
	return !1;
}
function vi(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !ge(r, i) : r !== i;
}
function yi({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var bi = {}, xi = () => Object.create(bi), Si = (e) => Object.getPrototypeOf(e) === bi;
function Ci(e, t, n, r = !1) {
	let i = {}, a = xi();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Ti(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	n ? e.props = r ? i : /* @__PURE__ */ Nt(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function wi(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ L(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (fi(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
				else {
					let t = O(o);
					i[t] = Ei(c, s, t, d, e, !1);
				}
				else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		Ti(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = k(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Ei(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && Ze(e.attrs, "set", "");
}
function Ti(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = O(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : fi(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ L(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Ei(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Ei(e, t, n, r, i, a) {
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
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === k(n)) && (r = !0));
	}
	return r;
}
var Di = /* @__PURE__ */ new WeakMap();
function Oi(e, r, i = !1) {
	let a = i ? Di : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = Oi(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = O(c[e]);
		ki(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = O(e);
		if (ki(t)) {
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
function ki(e) {
	return e[0] !== "$" && !T(e);
}
var Ai = (e) => e === "_" || e === "_ctx" || e === "$stable", ji = (e) => d(e) ? e.map(ma) : [ma(e)], Mi = (e, t, n) => {
	if (t._n) return t;
	let r = Tn((...e) => ji(t(...e)), n);
	return r._c = !1, r;
}, Ni = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ai(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Mi(n, i, r);
		else if (i != null) {
			let e = ji(i);
			t[n] = () => e;
		}
	}
}, Pi = (e, t) => {
	let n = ji(t);
	e.slots.default = () => n;
}, Fi = (e, t, n) => {
	for (let r in t) (n || !Ai(r)) && (e[r] = t[r]);
}, Ii = (e, t, n) => {
	let r = e.slots = xi();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Fi(r, t, n), n && M(r, "_", e, !0)) : Ni(t, r);
	} else t && Pi(e, t);
}, Li = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Fi(a, n, r) : (o = !n.$stable, Ni(n, a)), s = n;
	} else n && (Pi(e, n), s = { default: 1 });
	if (o) for (let e in a) !Ai(e) && s[e] == null && delete a[e];
}, U = Yi;
function Ri(e) {
	return zi(e);
}
function zi(e, i) {
	let a = oe();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !sa(e, t) && (r = he(e), de(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Xi:
				y(e, t, n, r);
				break;
			case Zi:
				b(e, t, n, r);
				break;
			case Qi:
				e ?? x(t, n, r, o);
				break;
			case W:
				te(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? j(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ve);
		}
		u != null && i ? pr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && pr(e.ref, null, a, e, !0);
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
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, Bi(e, a), s, u), _ && En(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && va(f, r, e);
		}
		_ && En(e, null, r, "beforeMount");
		let v = Hi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && U(() => {
			try {
				f && va(f, r, e), v && g.enter(d), _ && En(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Ji(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) v(null, e[l] = s ? ha(e[l]) : ma(e[l]), t, n, r, i, a, o, s);
	}, ee = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Vi(r, !1), (g = h.onVnodeBeforeUpdate) && va(g, r, n, e), f && En(n, e, r, "beforeUpdate"), r && Vi(r, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? k(e.dynamicChildren, d, l, r, i, Bi(n, a), o) : s || se(e, n, l, null, r, i, Bi(n, a), o, !1), u > 0) {
			if (u & 16) A(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && A(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && U(() => {
			g && va(g, r, n, e), f && En(n, e, r, "updated");
		}, i);
	}, k = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s];
			v(c, l, c.el && (c.type === W || !sa(c, l) || c.shapeFlag & 198) ? m(c.el) : n, null, r, i, a, o, !0);
		}
	}, A = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, te = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (k(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Ui(e, t, !0)) : se(e, t, n, f, i, a, s, c, l);
	}, j = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : M(t, n, r, i, a, o, c) : re(e, t, c);
	}, M = (e, t, n, r, i, a, o) => {
		let s = e.component = xa(e, r, i);
		if (gr(e) && (s.ctx.renderer = ve), ka(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ie, o), !e.el) {
				let r = s.subTree = J(Zi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ie(s, e, t, n, i, a, o);
	}, re = (e, t, n) => {
		let r = t.component = e.component;
		if (gi(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			ae(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, ie = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Gi(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							U(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Vi(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && ne(n), (d = t.props && t.props.onVnodeBeforeUpdate) && va(d, s, t, c), Vi(e, !0);
				let f = pi(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), he(p), e, i, a), t.el = f.el, u === null && yi(e, f.el), r && U(r, i), (d = t.props && t.props.onVnodeUpdated) && U(() => va(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = hr(t);
				if (Vi(e, !1), l && ne(l), !m && (o = c && c.onVnodeBeforeMount) && va(o, d, t), Vi(e, !0), s && ye) {
					let t = () => {
						e.subTree = pi(e), ye(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = pi(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && U(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					U(() => va(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && hr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && U(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Te(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => hn(u), Vi(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, wi(e, t.props, r, n), Li(e, t.children, n), Be(), vn(e), Ve();
	}, se = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				le(l, d, n, r, i, a, o, s, c);
				return;
			} else if (f & 256) {
				ce(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && me(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? le(l, d, n, r, i, a, o, s, c) : me(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, ce = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let n = t[p] = l ? ha(t[p]) : ma(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? me(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, le = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ha(t[u]) : ma(t[u]);
			if (sa(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ha(t[p]) : ma(t[p]);
			if (sa(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ha(t[u]) : ma(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) de(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ha(t[u]) : ma(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					de(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && sa(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? de(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? Wi(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || qi(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? ue(n, r, p, 2) : _--);
			}
		}
	}, ue = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			ue(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, ve);
			return;
		}
		if (c === W) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ue(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === Qi) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.beforeEnter(a), o(a, t, n), U(() => l.enter(a), i);
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				a._isLeaving && a[Jn](!0), r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, de = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Be(), pr(s, null, n, e, !0), Ve()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !hr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && va(_, t, e), u & 6) pe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && En(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ve, r) : l && !l.hasOnce && (a !== W || d > 0 && d & 64) ? me(l, t, n, !1, !0) : (a === W && d & 384 || !i && u & 16) && me(c, t, n), r && N(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && U(() => {
			_ && va(_, t, e), h && En(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, N = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === W) {
			fe(n, r);
			return;
		}
		if (t === Qi) {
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
	}, fe = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, pe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ki(c), Ki(l), r && ne(r), i.stop(), a && (a.flags |= 8, de(o, e, t, n)), s && U(s, t), U(() => {
			e.isUnmounted = !0;
		}, t);
	}, me = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) de(e[o], t, n, r, i);
	}, he = (e) => {
		if (e.shapeFlag & 6) return he(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Fn];
		return n ? h(n) : t;
	}, ge = !1, _e = (e, t, n) => {
		let r;
		e == null ? t._vnode && (de(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, ge ||= (ge = !0, vn(r), yn(), !1);
	}, ve = {
		p: v,
		um: de,
		m: ue,
		r: N,
		mt: M,
		mc: O,
		pc: se,
		pbc: k,
		n: he,
		o: e
	}, P, ye;
	return i && ([P, ye] = i(ve)), {
		render: _e,
		hydrate: P,
		createApp: oi(_e, P)
	};
}
function Bi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Vi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Hi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ui(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ha(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Ui(t, a)), a.type === Xi && (a.patchFlag === -1 && (a = i[e] = ha(a)), a.el = t.el), a.type === Zi && !a.el && (a.el = t.el);
	}
}
function Wi(e) {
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
function Gi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Gi(t);
}
function Ki(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function qi(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? qi(t.subTree) : null;
}
var Ji = (e) => e.__isSuspense;
function Yi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : _n(e);
}
var W = /* @__PURE__ */ Symbol.for("v-fgt"), Xi = /* @__PURE__ */ Symbol.for("v-txt"), Zi = /* @__PURE__ */ Symbol.for("v-cmt"), Qi = /* @__PURE__ */ Symbol.for("v-stc"), $i = [], ea = null;
function G(e = !1) {
	$i.push(ea = e ? null : []);
}
function ta() {
	$i.pop(), ea = $i[$i.length - 1] || null;
}
var na = 1;
function ra(e, t = !1) {
	na += e, e < 0 && ea && t && (ea.hasOnce = !0);
}
function ia(e) {
	return e.dynamicChildren = na > 0 ? ea || n : null, ta(), na > 0 && ea && ea.push(e), e;
}
function K(e, t, n, r, i, a) {
	return ia(q(e, t, n, r, i, a, !0));
}
function aa(e, t, n, r, i) {
	return ia(J(e, t, n, r, i, !0));
}
function oa(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function sa(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ca = ({ key: e }) => e ?? null, la = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ R(e) || h(e) ? {
	i: Sn,
	r: e,
	k: t,
	f: !!n
} : e);
function q(e, t = null, n = null, r = 0, i = null, a = e === W ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ca(t),
		ref: t && la(t),
		scopeId: Cn,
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
		ctx: Sn
	};
	return s ? (ga(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), na > 0 && !o && ea && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && ea.push(c), c;
}
var J = ua;
function ua(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === Pr) && (e = Zi), oa(e)) {
		let r = fa(e, t, !0);
		return n && ga(r, n), na > 0 && !a && ea && (r.shapeFlag & 6 ? ea[ea.indexOf(e)] = r : ea.push(r)), r.patchFlag = -2, r;
	}
	if (za(e) && (e = e.__vccOpts), t) {
		t = da(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = N(e)), v(n) && (/* @__PURE__ */ zt(n) && !d(n) && (n = s({}, n)), t.style = se(n));
	}
	let o = g(e) ? 1 : Ji(e) ? 128 : In(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return q(e, t, n, r, i, o, a, !0);
}
function da(e) {
	return e ? /* @__PURE__ */ zt(e) || Si(e) ? s({}, e) : e : null;
}
function fa(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? _a(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ca(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(la(t)) : [a, la(t)] : la(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== W ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && fa(e.ssContent),
		ssFallback: e.ssFallback && fa(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && sr(u, c.clone(u)), u;
}
function pa(e = " ", t = 0) {
	return J(Xi, null, e, t);
}
function Y(e = "", t = !1) {
	return t ? (G(), aa(Zi, null, e)) : J(Zi, null, e);
}
function ma(e) {
	return e == null || typeof e == "boolean" ? J(Zi) : d(e) ? J(W, null, e.slice()) : oa(e) ? ha(e) : J(Xi, null, String(e));
}
function ha(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : fa(e);
}
function ga(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), ga(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !Si(t) ? t._ctx = Sn : r === 3 && Sn && (Sn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else h(t) ? (t = {
		default: t,
		_ctx: Sn
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [pa(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function _a(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = N([t.class, r.class]));
		else if (e === "style") t.style = se([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function va(e, t, n, r = null) {
	nn(e, t, 7, [n, r]);
}
var ya = ii(), ba = 0;
function xa(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || ya, o = {
		uid: ba++,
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
		scope: new Se(!0),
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
		propsOptions: Oi(i, a),
		emitsOptions: di(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = li.bind(null, o), e.ce && e.ce(o), o;
}
var X = null, Sa = () => X || Sn, Ca, wa;
{
	let e = oe(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Ca = t("__VUE_INSTANCE_SETTERS__", (e) => X = e), wa = t("__VUE_SSR_SETTERS__", (e) => Oa = e);
}
var Ta = (e) => {
	let t = X;
	return Ca(e), e.scope.on(), () => {
		e.scope.off(), Ca(t);
	};
}, Ea = () => {
	X && X.scope.off(), Ca(null);
};
function Da(e) {
	return e.vnode.shapeFlag & 4;
}
var Oa = !1;
function ka(e, t = !1, n = !1) {
	t && wa(t);
	let { props: r, children: i } = e.vnode, a = Da(e);
	Ci(e, r, a, t), Ii(e, i, n || t);
	let o = a ? Aa(e, t) : void 0;
	return t && wa(!1), o;
}
function Aa(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Vr);
	let { setup: r } = n;
	if (r) {
		Be();
		let n = e.setupContext = r.length > 1 ? Ia(e) : null, i = Ta(e), a = tn(r, e, 0, [e.props, n]), o = y(a);
		if (Ve(), i(), (o || e.sp) && !hr(e) && ur(e), o) {
			if (a.then(Ea, Ea), t) return a.then((n) => {
				ja(e, n, t);
			}).catch((t) => {
				rn(t, e, 0);
			});
			e.asyncDep = a;
		} else ja(e, a, t);
	} else Pa(e, t);
}
function ja(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Kt(t)), Pa(e, n);
}
var Ma, Na;
function Pa(e, t, n) {
	let i = e.type;
	if (!e.render) {
		if (!t && Ma && !i.render) {
			let t = i.template || Jr(e).template;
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
		Be();
		try {
			Wr(e);
		} finally {
			Ve(), t();
		}
	}
}
var Fa = { get(e, t) {
	return I(e, "get", ""), e[t];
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
	return e.exposed ? e.exposeProxy ||= new Proxy(Kt(Bt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in zr) return zr[n](e);
		},
		has(e, t) {
			return t in e || t in zr;
		}
	}) : e.proxy;
}
function Ra(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function za(e) {
	return h(e) && "__vccOpts" in e;
}
var Z = (e, t) => /* @__PURE__ */ Jt(e, t, Oa);
function Ba(e, t, n) {
	try {
		ra(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? oa(t) ? J(e, null, [t]) : J(e, t) : J(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && oa(n) && (n = [n]), J(e, t, n));
	} finally {
		ra(1);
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
}, eo = /* @__PURE__ */ s({}, Qn, $a), to = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = eo, e))((e, { slots: t }) => Ba(nr, io(e), t)), no = (e, t = []) => {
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
	return ie(e);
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
var vo = /* @__PURE__ */ Symbol("_vod"), yo = /* @__PURE__ */ Symbol("_vsh"), bo = /* @__PURE__ */ Symbol(""), xo = /(?:^|;)\s*display\s*:/;
function So(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) if (g(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? wo(r, t, "");
		}
		else for (let e in t) n[e] ?? wo(r, e, "");
		for (let e in n) e === "display" && (a = !0), wo(r, e, n[e]);
	} else if (i) {
		if (t !== n) {
			let e = r[bo];
			e && (n += ";" + e), r.cssText = n, a = xo.test(n);
		}
	} else t && e.removeAttribute("style");
	vo in e && (e[vo] = a ? r.display : "", e[yo] && (r.display = "none"));
}
var Co = /\s*!important$/;
function wo(e, t, n) {
	if (d(n)) n.forEach((n) => wo(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = Do(e, t);
		Co.test(n) ? e.setProperty(k(r), n.replace(Co, ""), "important") : e[r] = n;
	}
}
var To = [
	"Webkit",
	"Moz",
	"ms"
], Eo = {};
function Do(e, t) {
	let n = Eo[t];
	if (n) return n;
	let r = O(t);
	if (r !== "filter" && r in e) return Eo[t] = r;
	r = A(r);
	for (let n = 0; n < To.length; n++) {
		let i = To[n] + r;
		if (i in e) return Eo[t] = i;
	}
	return t;
}
var Oo = "http://www.w3.org/1999/xlink";
function ko(e, t, n, r, i, a = pe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Oo, t.slice(6, t.length)) : e.setAttributeNS(Oo, t, n) : n == null || a && !me(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Ao(e, t, n, r, i) {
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
		r === "boolean" ? n = me(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function jo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Mo(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var No = /* @__PURE__ */ Symbol("_vei");
function Po(e, t, n, r, i = null) {
	let a = e[No] || (e[No] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Io(t);
		r ? jo(e, n, a[t] = Bo(r, i), s) : o && (Mo(e, n, o, s), a[t] = void 0);
	}
}
var Fo = /(?:Once|Passive|Capture)$/;
function Io(e) {
	let t;
	if (Fo.test(e)) {
		t = {};
		let n;
		for (; n = e.match(Fo);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : k(e.slice(2)), t];
}
var Lo = 0, Ro = /* @__PURE__ */ Promise.resolve(), zo = () => Lo ||= (Ro.then(() => Lo = 0), Date.now());
function Bo(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		nn(Vo(e, n.value), t, 5, [e]);
	};
	return n.value = e, n.attached = zo(), n;
}
function Vo(e, t) {
	if (d(t)) {
		let n = e.stopImmediatePropagation;
		return e.stopImmediatePropagation = () => {
			n.call(e), e._stopped = !0;
		}, t.map((e) => (t) => !t._stopped && e && e(t));
	} else return t;
}
var Ho = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Uo = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? _o(e, r, c) : t === "style" ? So(e, n, r) : a(t) ? o(t) || Po(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Wo(e, t, r, c)) ? (Ao(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ko(e, t, r, c, s, t !== "value")) : e._isVueCE && (Go(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Ao(e, O(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ko(e, t, r, c));
};
function Wo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ho(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ho(t) && g(n) ? !1 : t in e;
}
function Go(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = O(t);
	return Array.isArray(n) ? n.some((e) => O(e) === r) : Object.keys(n).some((e) => O(e) === r);
}
var Ko = /* @__PURE__ */ new WeakMap(), qo = /* @__PURE__ */ new WeakMap(), Jo = /* @__PURE__ */ Symbol("_moveCb"), Yo = /* @__PURE__ */ Symbol("_enterCb"), Xo = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, eo, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Sa(), r = Xn(), i, a;
		return Er(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!ts(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach(Zo), i.forEach(Qo);
			let r = i.filter($o);
			go(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				so(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[Jo] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[Jo] = null, co(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ L(e), s = io(o), c = o.tag || W;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && (i.push(t), sr(t, ir(t, s, r, n)), Ko.set(t, es(t.el)));
			}
			a = t.default ? cr(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && sr(t, ir(t, s, r, n));
			}
			return J(c, null, a);
		};
	}
});
function Zo(e) {
	let t = e.el;
	t[Jo] && t[Jo](), t[Yo] && t[Yo]();
}
function Qo(e) {
	qo.set(e, es(e.el));
}
function $o(e) {
	let t = Ko.get(e), n = qo.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function es(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function ts(e, t, n) {
	let r = e.cloneNode(), i = e[Qa];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = po(r);
	return a.removeChild(r), o;
}
var ns = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => ne(t, e) : t;
};
function rs(e) {
	e.target.composing = !0;
}
function is(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var as = /* @__PURE__ */ Symbol("_assign");
function os(e, t, n) {
	return t && (e = e.trim()), n && (e = re(e)), e;
}
var Q = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[as] = ns(i);
		let a = r || i.props && i.props.type === "number";
		jo(e, t ? "change" : "input", (t) => {
			t.target.composing || e[as](os(e.value, n, a));
		}), (n || a) && jo(e, "change", () => {
			e.value = os(e.value, n, a);
		}), t || (jo(e, "compositionstart", rs), jo(e, "compositionend", is), jo(e, "change", is));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[as] = ns(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? re(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, ss = {
	deep: !0,
	created(e, t, n) {
		e[as] = ns(n), jo(e, "change", () => {
			let t = e._modelValue, n = ds(e), r = e.checked, i = e[as];
			if (d(t)) {
				let e = _e(t, n), a = e !== -1;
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
	mounted: cs,
	beforeUpdate(e, t, n) {
		e[as] = ns(n), cs(e, t, n);
	}
};
function cs(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = _e(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = ge(t, fs(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var ls = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = p(t);
		jo(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? re(ds(e)) : ds(e));
			e[as](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, pn(() => {
				e._assigning = !1;
			});
		}), e[as] = ns(r);
	},
	mounted(e, { value: t }) {
		us(e, t);
	},
	beforeUpdate(e, t, n) {
		e[as] = ns(n);
	},
	updated(e, { value: t }) {
		e._assigning || us(e, t);
	}
};
function us(e, t) {
	let n = e.multiple, r = d(t);
	if (!(n && !r && !p(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = ds(a);
			if (n) if (r) {
				let e = typeof o;
				e === "string" || e === "number" ? a.selected = t.some((e) => String(e) === String(o)) : a.selected = _e(t, o) > -1;
			} else a.selected = t.has(o);
			else if (ge(ds(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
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
}, vs = /* @__PURE__ */ s({ patchProp: Uo }, Ya), ys;
function bs() {
	return ys ||= Ri(vs);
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
	let e = On(ws);
	if (!e) throw Error("Creator app context is unavailable.");
	return e;
}
//#endregion
//#region src/shell/bubble/bubble-feed-bus.ts
var Es = 3e3;
function Ds() {
	let e = /* @__PURE__ */ Mt({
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
}, Ls = 12, Rs = 12, zs = 360, Bs = 1e3, Vs = 15, Hs = /* @__PURE__ */ lr({
	__name: "FloatingBubble",
	setup(e) {
		let { bubbleBus: t, layout: n, settings: r, shell: i } = Ts(), a = "ontouchstart" in window || navigator.maxTouchPoints > 0, o = a ? 40 : 48, s = () => {
			let e = n.state.safeFrame;
			return {
				x: Math.max(e.left + Ls, e.right - o - Ls),
				y: Math.max(e.top + Ls, e.bottom - o - Ls)
			};
		}, c = r.state.bubblePosition ?? s(), l = /* @__PURE__ */ z(c.x), u = /* @__PURE__ */ z(c.y), d = /* @__PURE__ */ z(!1), f = /* @__PURE__ */ z(!1), p = Z(() => t.state.unreadCount), m = l.value, h = u.value, g = 0, _ = 0, v = 0, y = 0, b = null, x = () => {
			b &&= (clearTimeout(b), null);
		}, S = () => {
			let e = n.state.safeFrame, t = e.left + Ls, r = Math.max(t, e.right - o - Ls), i = e.top + Ls, a = Math.max(i, e.bottom - o - Ls);
			l.value = Math.max(t, Math.min(l.value, r)), u.value = Math.max(i, Math.min(u.value, a));
		}, C = () => {
			r.setBubblePosition({
				x: m,
				y: h
			});
		}, w = (e = Bs) => {
			a && (x(), !(d.value || i.state.panelOpen) && (b = setTimeout(() => {
				!d.value && !i.state.panelOpen && E();
			}, e)));
		}, T = "right", E = () => {
			if (f.value) return;
			let e = n.state.safeFrame;
			if (e.width <= 0) return;
			m = l.value, h = u.value;
			let t = m + o / 2;
			t - e.left <= e.right - t ? (l.value = e.left - o + Vs, T = "left") : (l.value = e.right - Vs, T = "right"), f.value = !0;
		}, D = (e = !0) => {
			if (!f.value) return;
			let t = n.state.safeFrame;
			T === "left" ? l.value = t.left + Ls : l.value = t.right - o - Ls, f.value = !1, e && w();
		}, O = () => {
			!a || i.state.panelOpen || (f.value && D(!1), w(Es));
		};
		jn(() => [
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
		}, { immediate: !0 }), jn(() => i.state.panelOpen, (e) => {
			e ? (f.value && D(!1), x()) : w();
		}), jn(() => t.state.unreadCount, (e, t) => {
			e > (t ?? 0) && O();
		}), wr(() => {
			w();
		}), Or(() => {
			x();
		});
		let ee = (e) => {
			e && i.openPanel(e);
		}, k = Z(() => {
			let e = n.state.viewportFrame, t = n.state.safeFrame, r = Math.min(zs, Math.max(0, t.width - Ls * 2)), i = t.left + Ls, a = Math.max(i, t.right - r - Ls), s = Math.min(Math.max(l.value - r + o - 6, i), a), c = Math.max(u.value - Rs - (t.top + Ls), 0), d = Math.max(t.bottom - (u.value + o + Rs + Ls), 0), f = c >= 140 || c >= d;
			return r <= 0 ? {
				className: "below",
				style: { display: "none" }
			} : {
				className: f ? "above" : "below",
				style: f ? {
					left: `${s}px`,
					bottom: `${Math.max(0, e.bottom - u.value + Rs)}px`,
					maxWidth: `${r}px`,
					maxHeight: `${c}px`
				} : {
					left: `${s}px`,
					top: `${u.value + o + Rs}px`,
					maxWidth: `${r}px`,
					maxHeight: `${d}px`
				}
			};
		}), A = (e) => {
			f.value && D(!1), d.value = !0, g = e.clientX, _ = e.clientY, v = l.value, y = u.value, e.currentTarget.setPointerCapture(e.pointerId);
		}, te = (e) => {
			d.value && (l.value = v + (e.clientX - g), u.value = y + (e.clientY - _), S());
		}, j = (e) => {
			d.value && (d.value = !1, e.currentTarget.releasePointerCapture(e.pointerId), m = l.value, h = u.value, C(), w(), Math.abs(e.clientX - g) < 5 && Math.abs(e.clientY - _) < 5 && i.togglePanel());
		}, ne = () => {
			f.value ? D() : w();
		}, M = () => {
			w();
		}, re = Z(() => {
			let e = r.state.customBubbleIcon;
			return e ? {
				backgroundImage: `url(${e})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat"
			} : {};
		});
		return (e, n) => (G(), K("div", {
			class: N(["floating-bubble-container", {
				"is-docked": f.value,
				"is-dragging": d.value,
				"is-mobile": B(a)
			}]),
			style: se({
				left: `${l.value}px`,
				top: `${u.value}px`
			})
		}, [q("div", {
			class: N(["feed-stream", k.value.className]),
			style: se(k.value.style)
		}, [J(Xo, { name: "feed-slide" }, {
			default: Tn(() => [(G(!0), K(W, null, H(B(t).state.queue, (e) => (G(), K("div", {
				key: e.id,
				class: N(["feed-item", [e.level, {
					clickable: !!e.panelTabId,
					"with-chips": !!e.chips?.length
				}]]),
				onClick: (t) => ee(e.panelTabId)
			}, [q("div", { class: N(["feed-indicator", e.source]) }, null, 2), q("div", ks, [
				q("div", As, [q("span", js, P(e.title), 1), e.repeatCount > 1 ? (G(), K("span", Ms, "x" + P(e.repeatCount), 1)) : Y("", !0)]),
				e.message ? (G(), K("span", Ns, P(e.message), 1)) : Y("", !0),
				e.chips?.length ? (G(), K("div", Ps, [(G(!0), K(W, null, H(e.chips, (t, n) => (G(), K("span", {
					key: `${e.id}-${n}-${t.tone}-${t.label}`,
					class: "feed-chip"
				}, [q("span", { class: N(["feed-chip-dot", t.tone]) }, null, 2), q("span", null, P(t.label), 1)]))), 128))])) : Y("", !0)
			])], 10, Os))), 128))]),
			_: 1
		})], 6), q("div", {
			class: N(["bubble-btn", { "is-transparent": B(r).state.customBubbleBgTransparent && B(r).state.customBubbleIcon }]),
			style: se(re.value),
			onPointerdown: hs(A, ["stop", "prevent"]),
			onPointermove: te,
			onPointerup: j,
			onMouseenter: ne,
			onMouseleave: M
		}, [B(r).state.customBubbleIcon ? Y("", !0) : (G(), K("span", Fs, "</>")), p.value > 0 ? (G(), K("span", Is, P(p.value), 1)) : Y("", !0)], 38)], 6));
	}
}), Us = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ws = /* @__PURE__ */ Us(Hs, [["__scopeId", "data-v-7998d7b1"]]), Gs = { class: "main-panel-header" }, Ks = { class: "main-panel-title" }, qs = { class: "main-panel-body" }, Js = {
	key: 1,
	class: "main-panel-empty"
}, Ys = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
	__name: "MainPanel",
	setup(e) {
		let { registry: t, shell: n, i18n: r } = Ts(), i = Z(() => t.getActiveFeatures()[0] ?? null), a = Z(() => i.value ? r.t(i.value.titleKey) : r.t("novelSpice.title"));
		return (e, t) => (G(), K("div", {
			class: "main-panel-backdrop",
			onClick: t[3] ||= (e) => B(n).closePanel()
		}, [q("div", {
			class: "main-panel-window",
			onClick: t[2] ||= hs(() => {}, ["stop"])
		}, [q("header", Gs, [q("h2", Ks, P(a.value), 1), q("button", {
			class: "main-panel-close",
			"aria-label": "关闭",
			onClick: t[0] ||= (e) => B(n).closePanel()
		}, "✕")]), q("div", qs, [i.value ? (G(), aa(Fr(i.value.component), {
			key: 0,
			controller: i.value.controller
		}, null, 8, ["controller"])) : (G(), K("div", Js, [
			t[4] ||= q("p", { class: "main-panel-empty-title" }, "小说加料器没有启用", -1),
			t[5] ||= q("p", { class: "main-panel-empty-hint" }, "请到酒馆的扩展设置里开启「小说加料器」。", -1),
			q("button", {
				class: "main-panel-empty-btn",
				onClick: t[1] ||= (e) => B(n).closePanel()
			}, "关闭")
		]))])])]));
	}
}), [["__scopeId", "data-v-f8f181ec"]]), Xs = /* @__PURE__ */ lr({
	__name: "App",
	setup(e) {
		let { layout: t, shell: n } = Ts(), r = Z(() => n.state.panelOpen), i = Z(() => ({
			"--ttce-viewport-left": `${t.state.viewportFrame.left}px`,
			"--ttce-viewport-top": `${t.state.viewportFrame.top}px`,
			"--ttce-viewport-width": `${t.state.viewportFrame.width}px`,
			"--ttce-viewport-height": `${t.state.viewportFrame.height}px`,
			"--ttce-safe-inset-top": `${t.state.safeInsets.top}px`,
			"--ttce-safe-inset-right": `${t.state.safeInsets.right}px`,
			"--ttce-safe-inset-bottom": `${t.state.safeInsets.bottom}px`,
			"--ttce-safe-inset-left": `${t.state.safeInsets.left}px`
		}));
		return (e, t) => (G(), K("div", {
			class: "ttce-shell-root",
			style: se(i.value)
		}, [J(Ws), J(to, { name: "fade" }, {
			default: Tn(() => [r.value ? (G(), aa(Ys, { key: 0 })) : Y("", !0)]),
			_: 1
		})], 4));
	}
}), Zs = /^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,79}$/, Qs = [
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
], $s = {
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
}, ec = 12e3, tc = 2e3, nc = 6e4;
function rc(e) {
	let t = Math.random().toString(36).slice(2, 8);
	return `${e}-${Date.now().toString(36)}-${t}`;
}
function ic(e) {
	return e.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").replace(/\u0000/g, "");
}
function ac(e) {
	return typeof e == "string" ? ic(e).trim() : "";
}
function oc(e) {
	return typeof e == "string" ? ic(e).trim() : "";
}
function sc(e, t = 30) {
	if (!Array.isArray(e)) return [];
	let n = [], r = /* @__PURE__ */ new Set();
	for (let i of e) {
		if (typeof i != "string") continue;
		let e = ic(i).trim();
		if (!(!e || r.has(e)) && (r.add(e), n.push(e), n.length >= t)) break;
	}
	return n;
}
function cc(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : Date.now();
}
function lc(e) {
	return typeof e == "number" && Number.isFinite(e) ? e : null;
}
function uc(e, t) {
	return typeof e == "string" && Zs.test(e) ? e : rc(t);
}
function dc() {
	let e = Date.now();
	return {
		id: rc("char"),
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
function fc(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return {};
	let t = e, n = {};
	for (let e of Qs) {
		let r = oc(t[e]);
		r && (n[e] = r);
	}
	return n;
}
function pc(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, n = ac(t.chapterId);
	if (!n) return null;
	let r = lc(t.anchor), i = cc(t.createdAt);
	return {
		id: uc(t.id, "cst"),
		chapterId: n,
		anchor: r !== null && r >= 0 ? Math.floor(r) : null,
		source: t.source === "ai" ? "ai" : "manual",
		note: oc(t.note),
		data: fc(t.data),
		createdAt: i,
		updatedAt: typeof t.updatedAt == "number" ? cc(t.updatedAt) : i
	};
}
function mc(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, n = ac(t.name).slice(0, 120);
	if (!n) return null;
	let r = cc(t.createdAt), i = Array.isArray(t.states) ? t.states : [], a = [], o = /* @__PURE__ */ new Set();
	for (let e of i) {
		let t = pc(e);
		if (t) {
			for (; o.has(t.id);) t.id = rc("cst");
			o.add(t.id), a.push(t);
		}
	}
	return {
		id: uc(t.id, "char"),
		name: n,
		aliases: sc(t.aliases).filter((e) => e !== n),
		role: ac(t.role).slice(0, 80),
		summary: oc(t.summary),
		identity: oc(t.identity),
		appearance: oc(t.appearance),
		outfit: oc(t.outfit),
		personality: oc(t.personality),
		speechStyle: oc(t.speechStyle),
		abilities: oc(t.abilities),
		motivation: oc(t.motivation),
		relations: oc(t.relations),
		notes: oc(t.notes),
		tags: sc(t.tags),
		states: a,
		createdAt: r,
		updatedAt: typeof t.updatedAt == "number" ? cc(t.updatedAt) : r
	};
}
function hc(e, t) {
	return t ? e.chapters.findIndex((e) => e.id === t) : -1;
}
function gc(e, t) {
	return hc(e, t.chapterId);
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
	for (let n of Qs) {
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
	let a = hc(t, n.chapterId);
	if (a < 0) return r;
	for (let e of i) {
		if (gc(t, e) > a) break;
		yc(r, e.data);
	}
	return r;
}
function xc(e, t, n) {
	let r = hc(t, n);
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
	for (let e of Qs) {
		let i = n[e];
		if (typeof i != "string") continue;
		let a = ic(i).trim();
		!a || wc.has(a) || a !== (t[e] ?? "").trim() && (r[e] = a);
	}
	return r;
}
function Ec(e) {
	return Qs.some((t) => !!e[t]?.trim());
}
function Dc(e, t = 120) {
	let n = [];
	for (let t of Qs) {
		let r = e[t]?.trim();
		if (r) {
			let e = r.replace(/\s+/g, " ");
			n.push(`${$s[t]}：${e}`);
		}
	}
	if (n.length === 0) return "（未填写变化）";
	let r = n.join("；");
	return r.length > t ? `${r.slice(0, t)}…` : r;
}
function Oc(e, t) {
	let n = hc(e, t);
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
function Uc(e, t, n, r) {
	let i = zc(t, e.text.length), a = Bc(e.insertions).filter((e) => e.id !== r), o = 0;
	for (let t of a) {
		let r = zc(t.anchor, e.text.length);
		(r < i || r === i && t.order < n) && (o += t.content.length);
	}
	return i + o;
}
function Wc(e, t, n, r) {
	let i = Hc(e, { excludeInsertionId: r.excludeInsertionId }), a = Uc(e, t, n, r.excludeInsertionId), o = Math.max(0, Math.floor(r.beforeChars)), s = Math.max(0, Math.floor(r.afterChars)), c = i.slice(Math.max(0, a - o), a), l = i.slice(a, a + s), u = i.slice(0, a).split("\n").length, d = i.split("\n").length;
	return {
		before: c,
		after: l,
		mergedOffset: a,
		percent: i.length > 0 ? Math.round(a / i.length * 100) : 0,
		paragraphIndex: u,
		paragraphCount: d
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
			let i = Lc(t.createdAt);
			a.push({
				id: Ic(t.id, "ins"),
				anchor: zc(t.anchor, n.length),
				order: typeof t.order == "number" && Number.isFinite(t.order) ? Math.floor(t.order) : a.length,
				content: r,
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
		let t = mc(e);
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
			let t = e.anchor, n = typeof t == "number" && Number.isFinite(t) ? Math.max(0, Math.floor(t)) : 0, r = (Array.isArray(e.draftHistory) ? e.draftHistory : []).filter((e) => typeof e == "string").map((e) => Rc(e)).filter((e) => e.trim().length > 0).slice(-30), i = e.rounds, a = typeof i == "number" && Number.isFinite(i) ? Math.max(0, Math.floor(i)) : 0;
			l = {
				chapterId: e.chapterId,
				anchor: n,
				insertionId: typeof e.insertionId == "string" && e.insertionId ? e.insertionId : null,
				selectedText: Xc(e.selectedText),
				instruction: Xc(e.instruction),
				feedback: Xc(e.feedback),
				draft: Xc(e.draft),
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
	let { book: t, character: n, previousState: r, currentChapterId: i } = e, a = hc(t, i);
	if (a < 0) return "";
	let o = r ? hc(t, r.chapterId) : -1, s = o >= 0 && o <= a ? o : 0, c = zc(e.currentAnchor, t.chapters[a].text.length), l = [];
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
	for (let n of Qs) {
		let r = e[n];
		r?.trim() && t.push(`${$s[n]}：${r.trim()}`);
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
	let { book: t, character: n, previousState: r } = e, i = r ? bc(n, t, { stateId: r.id }) : vc(n), a = pl(e), o = hc(t, e.currentChapterId), s = o >= 0 ? t.chapters[o] : null, c = s && o >= 0 ? `第 ${o + 1} 章《${s.title}》` : "未知章节", l = s ? Math.round(zc(e.currentAnchor, s.text.length) / Math.max(1, s.text.length) * 100) : 0, u = n.aliases.length > 0 ? `（别名：${n.aliases.join("、")}）` : "", d = [`【角色】${n.name}${u}`, `【角色基础档案】\n${hl(n)}`];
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
		let t = hc(e, n.chapterId), i = t >= 0 ? e.chapters[t] : null;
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
	let i = hc(t, n), a = gc(t, r);
	return {
		latest: r,
		gap: i >= 0 && a >= 0 ? i - a : null,
		chapterIndex: a >= 0 ? a : null
	};
}
//#endregion
//#region src/features/novel-spice/prompt.ts
var xl = "你是一位资深的中文小说编辑兼创作者，擅长在不破坏原作风格和设定的前提下为小说“加料”（补写、扩写、润色）。\n\n写作要求：\n1. 只输出要插入的正文内容，不要输出解释、标题、编号、注释、Markdown 代码块，也不要复述原文。\n2. 严格贴合小说已有的文风、人称、时态、语气、称呼和人物性格。\n3. 内容要与插入点前后的文字自然衔接，不违反既有剧情设定；除非用户要求，不要引入突兀的大转折。\n4. 若提供了“当前草稿”，请在保留其可取之处的基础上按要求继续优化，而不是另起炉灶。\n5. 若提供了“作者关注的原文片段”，要有针对性地围绕它来写。\n6. 可适当使用细节、动作、对话、心理和环境描写，但不要空泛堆砌形容词。\n7. 若提供了“角色参考”，严格保持角色的身份、性格、说话方式、能力和当前状态一致；不要让角色知道其尚未获知的信息，也不要凭空改动设定。";
function Sl(e) {
	let t = Wc(e.chapter, e.anchor, e.order, {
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
	r && n.push(`【作者关注的原文片段】\n${r}`);
	let i = e.characterReference?.trim();
	i && n.push(`【角色参考（来自角色库，请保持设定与状态一致）】\n${i}`), n.push(`【加料要求】\n${e.instruction.trim() || "请根据上下文，在此处自然地补写一段内容。"}`);
	let a = e.draft?.trim();
	return a && (n.push(`【当前草稿（在此基础上修改）】\n${a}`), n.push(`【本轮优化方向】\n${e.feedback?.trim() || "请对当前草稿进行润色和优化，使其更贴合上下文与加料要求，并保持已经满意的部分。"}`)), n.push("请直接输出要插入的最终文字："), {
		systemPrompt: e.systemPrompt?.trim() || xl,
		prompt: n.join("\n\n")
	};
}
function Cl(e) {
	let t = e.trim();
	t = t.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, "").trim();
	let n = t.match(/^```[^\n]*\n([\s\S]*?)\n```$/);
	return n && (t = n[1].trim()), t = t.replace(/^(?:加料内容|加料结果|最终文字|输出)\s*[:：]\s*/, "").trim(), t;
}
//#endregion
//#region src/features/novel-spice/preset.ts
var wl = "补充说明：本次调用会加载酒馆的当前预设，预设里的文风、语言习惯、写作规则和禁用事项请尽量遵守；但本次的实际任务是「为小说指定位置加料」，不是继续进行角色扮演聊天。如果预设内容要求你扮演角色、以第一人称回复、继续当前对话或只输出特定格式，请以本任务的加料要求和输出要求为准，只输出要插入的正文。";
function Tl(e, t) {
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
			content: wl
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
		prompt: `${e.prompt}${r ? `\n\n${r}` : ""}\n\n${wl}`
	};
}
//#endregion
//#region src/features/novel-spice/storage.ts
var El = "novel-spice", Dl = "meta", Ol = "novels", kl = "memory", Al = "index", jl = "settings", Ml = "novel-spice-backup", Nl = {
	contextBefore: 1200,
	contextAfter: 600,
	responseLength: 0,
	systemPrompt: xl,
	markInsertionsOnExport: !1,
	applyCurrentPreset: !0,
	characterStateSystemPrompt: ul,
	characterStateMaxGap: 10,
	characterStateContextChars: ec
};
function Pl(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Fl(e, t, n, r) {
	return typeof e != "number" || !Number.isFinite(e) ? r : Math.max(t, Math.min(n, Math.round(e)));
}
function Il(e) {
	let t = Pl(e) ? e : {};
	return {
		contextBefore: Fl(t.contextBefore, 200, 8e3, Nl.contextBefore),
		contextAfter: Fl(t.contextAfter, 200, 8e3, Nl.contextAfter),
		responseLength: Fl(t.responseLength, 0, 32e3, Nl.responseLength),
		systemPrompt: typeof t.systemPrompt == "string" && t.systemPrompt.trim() ? t.systemPrompt : Nl.systemPrompt,
		markInsertionsOnExport: !!t.markInsertionsOnExport,
		applyCurrentPreset: typeof t.applyCurrentPreset == "boolean" ? t.applyCurrentPreset : Nl.applyCurrentPreset,
		characterStateSystemPrompt: typeof t.characterStateSystemPrompt == "string" && t.characterStateSystemPrompt.trim() ? t.characterStateSystemPrompt : Nl.characterStateSystemPrompt,
		characterStateMaxGap: Fl(t.characterStateMaxGap, 0, 999, Nl.characterStateMaxGap),
		characterStateContextChars: Fl(t.characterStateContextChars, tc, nc, Nl.characterStateContextChars)
	};
}
function Ll(e) {
	if (!Pl(e) || typeof e.id != "string" || typeof e.title != "string") return null;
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
function Rl(e) {
	return !Pl(e) || !Array.isArray(e.novels) ? [] : e.novels.map((e) => Ll(e)).filter((e) => e !== null);
}
function zl(e) {
	let t = e.getExtensionStore(), n = El, r = Promise.resolve(), i = (e) => {
		let t = r.then(e, e);
		return r = t.then(() => void 0, () => void 0), t;
	}, a = async () => {
		let e = await t.tryGetJson({
			namespace: n,
			table: Dl,
			key: Al
		});
		if (e.found) return Rl(e.value);
		let r = await t.listKeys({
			namespace: n,
			table: Ol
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
			table: Dl,
			key: Al,
			value: { novels: r }
		});
	}, s = async (e) => {
		let r = await t.tryGetJson({
			namespace: n,
			table: Ol,
			key: e
		});
		return r.found ? Yc(r.value) : null;
	}, c = async (e) => {
		let r = await t.tryGetJson({
			namespace: n,
			table: kl,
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
				table: Ol,
				key: e.id,
				value: e
			});
			let r = Jc(e);
			return await l(r), r;
		}),
		deleteNovel: (e) => i(async () => {
			await t.deleteJson({
				namespace: n,
				table: Ol,
				key: e
			}), await t.deleteJson({
				namespace: n,
				table: kl,
				key: e
			}), await o((await a()).filter((t) => t.id !== e));
		}),
		loadMemory: (e) => i(() => c(e)),
		saveMemory: (e) => i(async () => {
			let r = Zc(e, e.bookId);
			if (!r) throw Error("阅读记忆数据无效，无法保存。");
			await t.setJson({
				namespace: n,
				table: kl,
				key: r.bookId,
				value: r
			});
		}),
		deleteMemory: (e) => i(async () => {
			await t.deleteJson({
				namespace: n,
				table: kl,
				key: e
			});
		}),
		loadSettings: () => i(async () => {
			let e = await t.tryGetJson({
				namespace: n,
				table: Dl,
				key: jl
			});
			return Il(e.found ? e.value : null);
		}),
		saveSettings: (e) => i(async () => {
			await t.setJson({
				namespace: n,
				table: Dl,
				key: jl,
				value: Il(e)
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
				table: Dl,
				key: jl
			});
			return {
				format: Ml,
				version: 3,
				exportedAt: Date.now(),
				settings: Il(o.found ? o.value : null),
				novels: r,
				memories: i
			};
		}),
		importBackup: (e) => i(async () => {
			if (!Pl(e) || !Array.isArray(e.novels)) throw Error("不是小说加料器的备份文件（缺少 novels 列表）。");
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
				table: Ol,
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
					table: kl,
					key: e.id,
					value: r
				}) : await t.deleteJson({
					namespace: n,
					table: kl,
					key: e.id
				});
			}
			let d = null;
			return e.settings !== void 0 && (d = Il(e.settings), await t.setJson({
				namespace: n,
				table: Dl,
				key: jl,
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
function Bl(e = /* @__PURE__ */ new Date()) {
	let t = (e) => String(e).padStart(2, "0");
	return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`;
}
function Vl(e, t = "novel") {
	return e.replace(/[\\/:*?"<>|]/g, "_").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || t;
}
function Hl(e, t, n = "text/plain;charset=utf-8") {
	let r = new Blob([t], { type: n }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = e, a.rel = "noopener", a.style.display = "none", document.body.appendChild(a), a.click(), a.remove(), window.setTimeout(() => URL.revokeObjectURL(i), 6e4);
}
function Ul(e, t) {
	try {
		return new TextDecoder(t, { fatal: !0 }).decode(e);
	} catch {
		return null;
	}
}
async function Wl(e) {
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
	let r = Ul(t, "utf-8");
	if (r !== null) return {
		text: r,
		encoding: "utf-8"
	};
	for (let e of ["gb18030", "big5"]) {
		let n = Ul(t, e);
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
function Gl(e) {
	return e instanceof Error && e.message ? e.message : typeof e == "string" && e ? e : "发生了未知错误。";
}
function Kl(e, t, n = !1) {
	return e.length <= t ? e : n ? e.slice(e.length - t) : e.slice(0, t);
}
function ql(e) {
	let t = /* @__PURE__ */ Mt({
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
		settings: { ...Nl },
		settingsDraft: null,
		dialog: null,
		pendingDeleteNovel: null,
		pendingDataImport: null,
		toast: null
	}), n = null, r = null, i = 0, a = () => (n ||= zl(e.host), n), o = () => {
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
				s(Gl(e), "error");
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
		let a = Wc(e, n, r, {
			beforeChars: Math.min(t.settings.contextBefore, 600),
			afterChars: Math.min(t.settings.contextAfter, 400),
			excludeInsertionId: i
		});
		return {
			before: Kl(a.before, 360, !0),
			after: Kl(a.after, 260),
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
		t.dialog = null, t.characterManagerOpen = !1;
		let i = n ?? Mc(e.id);
		i.bookId = e.id;
		let a = (t) => typeof t == "string" && e.chapters.some((e) => e.id === t), o = a(r) ? r : null, s = a(i.lastChapterId) ? i.lastChapterId : null, c = o ?? s ?? e.chapters[0]?.id ?? null, l = c !== null && c === s;
		t.activeNovel = e, t.view = "reader", t.activeChapterId = c, t.memory = i, t.pendingScrollRatio = l ? i.scrollRatio : 0, t.pendingScrollAnchor = l ? i.scrollAnchor : null, t.scrollRestoreToken += 1, l || (i.lastChapterId = c, i.scrollRatio = 0, i.scrollAnchor = null, i.updatedAt = Date.now()), h(200);
	};
	jn(() => t.dialog, (e) => {
		e && (v(e), h(350));
	}, { deep: !0 });
	let w = async (e) => t.activeNovel?.id === e ? t.activeNovel : a().loadNovel(e), T = (e, n) => {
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
	}, E = (e, n) => {
		let r = e.target.insertionId ? n.insertions.find((t) => t.id === e.target.insertionId) : null, i = r ? r.order : Vc(n), a = Wc(n, e.target.anchor, i, {
			beforeChars: t.settings.contextBefore,
			afterChars: t.settings.contextAfter,
			excludeInsertionId: e.target.insertionId
		});
		return [
			a.before,
			e.target.selectedText ?? "",
			a.after,
			e.instruction
		].filter((e) => e.trim()).join("\n");
	}, D = () => {
		let e = t.dialog, n = t.activeNovel, r = u();
		if (!e || !n || !r) return;
		let i = hc(n, r.id), a = [], o = /* @__PURE__ */ new Set();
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
					a.push(T(e, r.id));
					continue;
				}
				c.stateChapterId = o.chapterId, c.stateChapterIndex = s, c.gap = i - s, c.autoSelected && c.gap > t.settings.characterStateMaxGap && (c.autoSelected = !1, c.needsDecision = !0);
			}
			a.push(c);
		}
		let s = E(e, r);
		for (let e of jc(n.characters, s)) o.has(e.id) || (o.add(e.id), a.push(T(e, r.id)));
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
	}, ee = (e, n, r) => {
		let i = t.activeNovel?.chapters.find((t) => t.id === e);
		if (!i) return;
		let a = zc(n, i.text.length), o = y(e, a, null), s = Vc(i);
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
			context: x(i, a, s),
			characterPlan: [],
			characterSetupOpen: !1,
			characterBusyId: null,
			characterError: null,
			characterMessage: null
		}, D(), v(t.dialog), h(150);
	}, k = (e) => {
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
			context: x(n, r.anchor, r.order, r.id),
			characterPlan: [],
			characterSetupOpen: !1,
			characterBusyId: null,
			characterError: null,
			characterMessage: null
		}, D(), v(t.dialog), h(150);
	}, A = () => {
		t.memory?.dialog && (t.memory.dialog = null, t.memory.updatedAt = Date.now(), h(150));
	};
	return {
		state: t,
		async activate() {
			if (!t.ready) try {
				n = zl(e.host);
				let [r, i] = await Promise.all([n.loadSettings(), n.loadIndex()]);
				t.settings = r, t.novels = i, t.ready = !0, t.initError = null;
			} catch (e) {
				t.initError = Gl(e);
			}
		},
		async deactivate() {
			t.dialog && v(t.dialog), await g(), o(), t.dialog = null, t.settingsDraft = null, t.pendingDeleteNovel = null, t.pendingDataImport = null;
		},
		async importNovelFile(e) {
			await c("正在导入小说…", async () => {
				if (e.size > 50 * 1024 * 1024) throw Error("文件超过 50 MB，暂不支持导入这么大的小说。");
				let n = await Wl(e);
				if (!n.text.trim()) throw Error("文件内容为空。");
				let r = cl(n.text, e.name), i = await a().saveNovel(r);
				t.novels = [i, ...t.novels.filter((e) => e.id !== i.id)].sort((e, t) => t.updatedAt - e.updatedAt), C(r, Mc(r.id));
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
				let n = await w(e);
				if (!n) throw Error("没有找到这本小说。");
				let r = ll(n, { markInsertions: t.settings.markInsertionsOnExport }), i = `${Vl(n.title)}.txt`;
				Hl(i, r, "text/plain;charset=utf-8"), s(`已导出 ${i}`, "success");
			});
		},
		async exportAllData() {
			await c("正在打包数据…", async () => {
				let e = await a().exportBackup(), t = JSON.stringify(e, null, 2);
				Hl(`novel-spice-backup-${Bl()}.json`, t, "application/json;charset=utf-8"), s(`已导出 ${e.novels.length} 本小说、${e.memories.length} 条记忆与设置`, "success");
			});
		},
		async requestDataImport(e) {
			try {
				if (e.size > 100 * 1024 * 1024) throw Error("备份文件超过 100 MB，无法导入。");
				let n = await Wl(e), r;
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
				s(Gl(e), "error");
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
		openCreateDialog: ee,
		openEditDialog: k,
		closeDialog() {
			t.dialog && (v(t.dialog), h(150)), t.dialog = null;
		},
		discardDialog() {
			t.dialog = null, A();
		},
		resumeRememberedDialog: () => {
			let e = t.activeNovel, n = t.memory?.dialog;
			if (!e || !n) return;
			let r = e.chapters.find((e) => e.id === n.chapterId);
			if (!r) {
				A(), s("上次加料所在的章节已不存在。", "error");
				return;
			}
			if (t.activeChapterId !== r.id && (t.activeChapterId = r.id, b(r.id)), n.insertionId) {
				let e = r.insertions.find((e) => e.id === n.insertionId);
				if (!e) {
					A(), s("上次编辑的加料已被删除。", "error");
					return;
				}
				k(e.id);
				return;
			}
			ee(r.id, zc(n.anchor, r.text.length), n.selectedText || void 0);
		},
		clearRememberedDialog: A,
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
			a && (n.characterPlan = [...n.characterPlan, T(a, i.id)], n.characterError = null, n.characterMessage = null);
		},
		setCharacterPlanStateSelection(e, n) {
			let r = t.dialog, i = t.activeNovel, a = u();
			if (!r || !i || !a) return;
			let o = r.characterPlan.find((t) => t.characterId === e), s = i.characters.find((t) => t.id === e);
			if (!o || !s) return;
			let c = s.states.find((e) => e.id === n), l = c ? gc(i, c) : -1, d = hc(i, a.id);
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
					let t = r.characters.find((t) => t.id === e), o = t?.states.find((e) => e.id === a.stateId), s = o && t ? gc(r, o) : -1, c = hc(r, i.id);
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
			let s = hc(r, i.id), c = a.use === "state" && a.stateId ? o.states.find((e) => e.id === a.stateId) : null, l = c ? gc(r, c) : -1;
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
							await S();
						} catch (e) {
							throw o.states = l, o.updatedAt = u, e;
						}
						if (t.dialog !== r) return;
						s.use = "state", s.stateId = n.id, s.stateChapterId = a.id, s.stateChapterIndex = hc(i, a.id), s.gap = 0, s.needsDecision = !1, s.autoSelected = !1, r.characterMessage = `已为「${o.name}」建立${Oc(i, a.id)}的状态。`;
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
					r.characterError = Gl(e);
				} finally {
					t.dialog === r && (r.characterBusyId = null);
				}
			}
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
			let r = mc(e);
			if (!r) return s("角色名称不能为空。", "error"), !1;
			let i = new Set(n.chapters.map((e) => e.id));
			r.states = r.states.filter((e) => i.has(e.chapterId));
			let a = Date.now(), o = n.characters, c = o.findIndex((e) => e.id === r.id), l = o.slice();
			c >= 0 ? (r.createdAt = o[c].createdAt, r.updatedAt = a, l.splice(c, 1, r)) : (r.updatedAt = a, l.push(r)), n.characters = l, t.busyLabel = "正在保存角色…";
			try {
				return await S(), s("角色已保存", "success"), !0;
			} catch (e) {
				return n.characters = o, s(Gl(e), "error"), !1;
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
				return await S(), t.dialog && D(), s("角色已删除", "success"), !0;
			} catch (e) {
				return n.characters = r, s(Gl(e), "error"), !1;
			} finally {
				t.busyLabel = null;
			}
		},
		async saveCharacterState(e, n) {
			let r = t.activeNovel;
			if (!r || t.busyLabel) return !1;
			let i = r.characters.find((t) => t.id === e);
			if (!i) return s("没有找到这个角色。", "error"), !1;
			let a = pc(n);
			if (!a) return s("状态缺少所属章节。", "error"), !1;
			if (!r.chapters.some((e) => e.id === a.chapterId)) return s("状态所属的章节不存在。", "error"), !1;
			if (!Ec(a.data)) return s("至少填写一个发生变化的状态字段。", "error"), !1;
			let o = i.states, c = i.updatedAt, l = Date.now(), u = o.findIndex((e) => e.id === a.id), d = o.slice();
			u >= 0 ? (a.createdAt = o[u].createdAt, a.updatedAt = l, d.splice(u, 1, a)) : (a.updatedAt = l, d.push(a)), i.states = d, i.updatedAt = l, t.busyLabel = "正在保存角色状态…";
			try {
				return await S(), t.dialog && D(), s("角色状态已保存", "success"), !0;
			} catch (e) {
				return i.states = o, i.updatedAt = c, s(Gl(e), "error"), !1;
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
				return await S(), t.dialog && D(), s("角色状态已删除", "success"), !0;
			} catch (e) {
				return i.states = a, i.updatedAt = o, s(Gl(e), "error"), !1;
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
				let o = d(), s = o ? o.order : Vc(a), c = Tl(Sl({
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
					systemPrompt: t.settings.systemPrompt,
					characterReference: l
				}), t.settings.applyCurrentPreset ? e.host.getCurrentPresetSnapshot() : null), u = Cl(await e.host.generateText({
					systemPrompt: c.systemPrompt,
					prompt: c.prompt,
					responseLength: t.settings.responseLength
				}));
				if (!u) throw Error("AI 返回内容为空，请重试。");
				r.draft.trim() && r.draftHistory.push(r.draft), r.draft = u, r.feedback = "", r.rounds += 1;
			} catch (e) {
				r.error = Gl(e);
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
				} else f = Pc("ins"), r.insertions.push({
					id: f,
					anchor: zc(e.target.anchor, r.text.length),
					order: Vc(r),
					content: i,
					createdAt: n,
					updatedAt: n
				});
				await S(), t.dialog = null, s(a ? "已保存修改" : "已插入加料", "success");
			} catch (t) {
				o && c !== void 0 && l !== void 0 ? (o.content = c, o.updatedAt = l) : f && (r.insertions = r.insertions.filter((e) => e.id !== f)), e.error = Gl(t);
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
				n.insertions = i, e.error = Gl(t);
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
			t.settingsDraft = { ...Nl };
		},
		async saveSettings() {
			let e = t.settingsDraft;
			e && await c("正在保存设置…", async () => {
				let n = Il(e);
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
var Jl = { class: "ns-shelf" }, Yl = { class: "ns-shelf-header" }, Xl = { class: "ns-shelf-actions" }, Zl = {
	key: 0,
	class: "ns-empty"
}, Ql = {
	key: 1,
	class: "ns-book-list"
}, $l = ["onClick"], eu = { class: "ns-book-title" }, tu = { class: "ns-book-meta" }, nu = { class: "ns-book-meta" }, ru = { class: "ns-book-actions" }, iu = ["onClick"], au = ["onClick"], ou = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
	__name: "NovelShelf",
	props: { controller: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ z(null), r = /* @__PURE__ */ z(null);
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
		return (t, c) => (G(), K("div", Jl, [q("header", Yl, [
			c[5] ||= q("div", { class: "ns-shelf-heading" }, [q("h2", null, "小说书架"), q("p", null, "上传 TXT / MD 小说，在任意位置调用酒馆 AI 加料")], -1),
			q("div", Xl, [
				q("button", {
					class: "ns-btn ns-btn--primary",
					onClick: c[0] ||= (e) => n.value?.click()
				}, "＋ 导入小说"),
				q("button", {
					class: "ns-btn",
					onClick: c[1] ||= (t) => e.controller.openSettings()
				}, "设置"),
				q("button", {
					class: "ns-btn",
					onClick: c[2] ||= (t) => e.controller.exportAllData()
				}, "导出数据"),
				q("button", {
					class: "ns-btn",
					onClick: c[3] ||= (e) => r.value?.click()
				}, "导入数据")
			]),
			q("input", {
				ref_key: "novelInput",
				ref: n,
				class: "ns-hidden-input",
				type: "file",
				accept: ".txt,.md,.text,text/plain,text/markdown",
				onChange: i
			}, null, 544),
			q("input", {
				ref_key: "dataInput",
				ref: r,
				class: "ns-hidden-input",
				type: "file",
				accept: ".json,application/json",
				onChange: a
			}, null, 544)
		]), e.controller.state.novels.length === 0 ? (G(), K("div", Zl, [
			c[6] ||= q("div", { class: "ns-empty-icon" }, "📖", -1),
			c[7] ||= q("p", { class: "ns-empty-title" }, "还没有小说", -1),
			c[8] ||= q("p", { class: "ns-empty-desc" }, [
				pa(" 点击「＋ 导入小说」选择本地 TXT / MD 文件。"),
				q("br"),
				pa(" 导入后会自动识别章节，然后就可以在任意位置加料了。 ")
			], -1),
			q("button", {
				class: "ns-btn ns-btn--primary",
				onClick: c[4] ||= (e) => n.value?.click()
			}, "导入第一本小说")
		])) : (G(), K("ul", Ql, [(G(!0), K(W, null, H(e.controller.state.novels, (t) => (G(), K("li", {
			key: t.id,
			class: "ns-book-card"
		}, [q("button", {
			class: "ns-book-main",
			onClick: (n) => e.controller.openNovel(t.id)
		}, [
			q("span", eu, P(t.title), 1),
			q("span", tu, P(t.chapterCount) + " 章 · " + P(s(t.wordCount)) + " 字 · " + P(t.enrichmentCount > 0 ? `加料 ${t.enrichmentCount} 处` : "尚未加料"), 1),
			q("span", nu, "最近编辑 " + P(o(t.updatedAt)), 1)
		], 8, $l), q("div", ru, [q("button", {
			class: "ns-btn ns-btn--small",
			onClick: (n) => e.controller.exportNovel(t.id)
		}, "导出 TXT", 8, iu), q("button", {
			class: "ns-btn ns-btn--small ns-btn--danger",
			onClick: (n) => e.controller.requestDeleteNovel(t.id)
		}, " 删除 ", 8, au)])]))), 128))]))]));
	}
}), [["__scopeId", "data-v-ccfe4da2"]]), su = { class: "ns-reader" }, cu = { class: "ns-reader-head" }, lu = { class: "ns-reader-top" }, uu = ["title"], du = { class: "ns-reader-top-actions" }, fu = { class: "ns-reader-tools" }, pu = ["disabled"], mu = ["value"], hu = ["value"], gu = ["disabled"], _u = {
	key: 0,
	class: "ns-memory-bar"
}, vu = { class: "ns-memory-preview" }, yu = { class: "ns-chapter-title" }, bu = { class: "ns-chapter-meta-row" }, xu = { class: "ns-chapter-info" }, Su = {
	key: 0,
	class: "ns-block-text"
}, Cu = ["data-orig-start"], wu = ["onClick"], Tu = ["onClick", "onKeydown"], Eu = { class: "ns-insert-time" }, Du = { class: "ns-insert-content" }, Ou = { class: "ns-chapter-end" }, ku = ["disabled"], Au = ["disabled"], ju = {
	key: 0,
	class: "ns-selection-bar"
}, Mu = { class: "ns-selection-preview" }, Nu = {
	key: 1,
	class: "ns-reader-missing"
}, Pu = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
	__name: "NovelReader",
	props: { controller: {} },
	setup(e) {
		let t = e, n = Z(() => t.controller.state.activeNovel), r = Z(() => {
			let e = n.value;
			return e ? e.chapters.find((e) => e.id === t.controller.state.activeChapterId) ?? e.chapters[0] ?? null : null;
		}), i = Z(() => {
			let e = n.value, t = r.value;
			return !e || !t ? -1 : e.chapters.findIndex((e) => e.id === t.id);
		}), a = Z(() => r.value ? Gc(r.value) : []), o = Z(() => r.value ? Hc(r.value).length : 0), s = Z(() => {
			let e = t.controller.state.memory?.dialog;
			return !e || e.insertionId || !e.instruction.trim() && !e.draft.trim() ? null : e;
		}), c = Z(() => {
			let e = s.value;
			if (!e) return "";
			let t = (e.draft.trim() || e.instruction.trim()).replace(/\s+/g, " ");
			return t.length > 26 ? `${t.slice(0, 26)}…` : t;
		}), l = /* @__PURE__ */ z(null), u = /* @__PURE__ */ z(null), d = /* @__PURE__ */ z(null), f = 0;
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
			d.value = null, await pn(), window.requestAnimationFrame(C);
		}
		function T() {
			x(), t.controller.closeNovel();
		}
		jn(() => [
			t.controller.state.activeNovel?.id,
			t.controller.state.activeChapterId,
			t.controller.state.scrollRestoreToken
		], () => {
			y &&= (clearTimeout(y), null), w();
		}), wr(() => {
			document.addEventListener("selectionchange", v), w();
		}), Dr(() => {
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
		return (t, f) => (G(), K("div", su, [n.value && r.value ? (G(), K(W, { key: 0 }, [
			q("header", cu, [
				q("div", lu, [
					q("button", {
						class: "ns-btn ns-btn--small",
						onClick: T
					}, "← 书架"),
					q("div", {
						class: "ns-reader-book",
						title: n.value.title
					}, P(n.value.title), 9, uu),
					q("div", du, [
						q("button", {
							class: "ns-btn ns-btn--small",
							onClick: f[0] ||= (t) => e.controller.openCharacterManager()
						}, " 角色" + P(n.value.characters.length > 0 ? ` (${n.value.characters.length})` : ""), 1),
						q("button", {
							class: "ns-btn ns-btn--small",
							onClick: f[1] ||= (t) => e.controller.exportNovel(n.value.id)
						}, "导出"),
						q("button", {
							class: "ns-btn ns-btn--small",
							onClick: f[2] ||= (t) => e.controller.openSettings()
						}, "设置")
					])
				]),
				q("div", fu, [
					q("button", {
						class: "ns-btn ns-btn--small",
						disabled: i.value <= 0,
						onClick: f[3] ||= (t) => e.controller.goAdjacentChapter(-1)
					}, " 上一章 ", 8, pu),
					q("select", {
						class: "ns-chapter-select",
						value: r.value.id,
						onChange: m
					}, [(G(!0), K(W, null, H(n.value.chapters, (e, t) => (G(), K("option", {
						key: e.id,
						value: e.id
					}, P(t + 1) + ". " + P(e.title), 9, hu))), 128))], 40, mu),
					q("button", {
						class: "ns-btn ns-btn--small",
						disabled: i.value >= n.value.chapters.length - 1,
						onClick: f[4] ||= (t) => e.controller.goAdjacentChapter(1)
					}, " 下一章 ", 8, gu)
				]),
				s.value ? (G(), K("div", _u, [q("button", {
					class: "ns-memory-main",
					onClick: f[5] ||= (t) => e.controller.resumeRememberedDialog()
				}, [f[12] ||= q("span", { class: "ns-memory-tag" }, "上次加料", -1), q("span", vu, P(c.value), 1)]), q("button", {
					class: "ns-memory-clear",
					"aria-label": "清除上次加料记忆",
					onClick: f[6] ||= (t) => e.controller.clearRememberedDialog()
				}, " ✕ ")])) : Y("", !0)
			]),
			q("div", {
				ref_key: "scrollRef",
				ref: u,
				class: "ns-reader-scroll",
				onScrollPassive: S
			}, [q("article", {
				ref_key: "articleRef",
				ref: l,
				class: "ns-article"
			}, [
				q("h3", yu, P(r.value.title), 1),
				q("div", bu, [q("p", xu, " 第 " + P(i.value + 1) + " / " + P(n.value.chapters.length) + " 章 · " + P(o.value) + " 字 · 加料 " + P(r.value.insertions.length) + " 处 ", 1), q("button", {
					class: "ns-btn ns-btn--small",
					onClick: f[7] ||= (e) => h(0)
				}, "＋ 开头加料")]),
				f[15] ||= q("p", { class: "ns-read-tip" }, " 点段落末尾的「＋加料」可在该处插入；长按或拖选文字后，点底部按钮可针对选中处加料。 点已有的加料块可以再次编辑或让 AI 优化。 ", -1),
				(G(!0), K(W, null, H(a.value, (t) => (G(), K(W, { key: t.key }, [t.kind === "text" ? (G(), K("div", Su, [q("p", {
					class: N(["ns-para", { "ns-para--continuation": t.continuation }]),
					"data-orig-start": t.origStart
				}, P(t.text), 11, Cu), q("button", {
					class: "ns-inline-plus",
					title: "在此处加料",
					onClick: (e) => h(t.anchorAfter)
				}, " ＋加料 ", 8, wu)])) : (G(), K("div", {
					key: 1,
					class: "ns-insert-block",
					role: "button",
					tabindex: "0",
					onClick: (n) => e.controller.openEditDialog(t.insertion.id),
					onKeydown: _s((n) => e.controller.openEditDialog(t.insertion.id), ["enter"])
				}, [
					f[13] ||= q("span", { class: "ns-insert-tag" }, "✦ 加料", -1),
					q("span", Eu, P(E(t.insertion.updatedAt)), 1),
					f[14] ||= q("span", { class: "ns-insert-edit" }, "编辑 / 优化", -1),
					q("p", Du, P(t.insertion.content), 1)
				], 40, Tu))], 64))), 128)),
				q("div", Ou, [q("button", {
					class: "ns-btn",
					disabled: i.value <= 0,
					onClick: f[8] ||= (t) => e.controller.goAdjacentChapter(-1)
				}, " 上一章 ", 8, ku), q("button", {
					class: "ns-btn",
					disabled: i.value >= n.value.chapters.length - 1,
					onClick: f[9] ||= (t) => e.controller.goAdjacentChapter(1)
				}, " 下一章 ", 8, Au)])
			], 512)], 544),
			d.value ? (G(), K("div", ju, [q("button", {
				class: "ns-selection-main",
				onClick: g
			}, [f[16] ||= q("span", { class: "ns-selection-label" }, "对所选文字加料", -1), q("span", Mu, P(D(d.value.text)), 1)]), q("button", {
				class: "ns-selection-close",
				"aria-label": "取消选择",
				onClick: f[10] ||= (e) => d.value = null
			}, "✕")])) : Y("", !0)
		], 64)) : p() ? (G(), K("div", Nu, [f[17] ||= q("p", null, "这本小说还没有章节内容。", -1), q("button", {
			class: "ns-btn",
			onClick: f[11] ||= (t) => e.controller.closeNovel()
		}, "返回书架")])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-fff2122f"]]), Fu = {
	class: "ns-char-setup",
	role: "dialog",
	"aria-label": "角色状态设置"
}, Iu = { class: "ns-modal-head" }, Lu = ["disabled"], Ru = { class: "ns-modal-body" }, zu = { class: "ns-setup-hint" }, Bu = {
	key: 0,
	class: "ns-error"
}, Vu = {
	key: 1,
	class: "ns-setup-message"
}, Hu = {
	key: 2,
	class: "ns-setup-empty"
}, Uu = { class: "ns-char-head" }, Wu = { class: "ns-char-name" }, Gu = ["for"], Ku = [
	"id",
	"value",
	"disabled",
	"onChange"
], qu = ["value"], Ju = {
	key: 1,
	class: "ns-hint-line"
}, Yu = { class: "ns-char-actions" }, Xu = ["disabled", "onClick"], Zu = ["disabled", "onClick"], Qu = ["disabled", "onClick"], $u = ["disabled", "onClick"], ed = { class: "ns-char-status" }, td = { class: "ns-char-actions" }, nd = ["disabled", "onClick"], rd = {
	key: 2,
	class: "ns-char-busy"
}, id = {
	key: 1,
	class: "ns-hint-line"
}, ad = {
	key: 3,
	class: "ns-setup-add"
}, od = { class: "ns-setup-add-row" }, sd = ["disabled"], cd = ["value"], ld = ["disabled"], ud = {
	key: 4,
	class: "ns-setup-empty"
}, dd = { class: "ns-modal-foot" }, fd = { class: "ns-setup-foot-hint" }, pd = ["disabled"], md = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
	__name: "CharacterStateSetup",
	props: { controller: {} },
	setup(e) {
		let t = e, n = Z(() => t.controller.state.dialog), r = Z(() => t.controller.state.activeNovel), i = Z(() => n.value.target.chapterId), a = Z(() => t.controller.state.settings.characterStateMaxGap), o = Z(() => !!n.value.characterBusyId), s = /* @__PURE__ */ z(""), c = Z(() => {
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
		return (t, i) => (G(), K("section", Fu, [
			q("header", Iu, [i[3] ||= q("div", null, [q("h3", null, "角色状态设置"), q("p", { class: "ns-modal-sub" }, "确认加料时要参考的角色状态")], -1), q("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色状态设置",
				disabled: o.value,
				onClick: i[0] ||= (t) => e.controller.closeCharacterSetup()
			}, " ✕ ", 8, Lu)]),
			q("div", Ru, [
				q("p", zu, " 最近状态在 " + P(a.value) + " 章内会自动使用；超过这个间隔或尚无状态时，请选择历史状态，或基于当前章节让 AI 建立状态。 AI 建立状态使用单独的角色状态提示词，只读取当前加料位置之前的原文。 ", 1),
				n.value.characterError ? (G(), K("p", Bu, P(n.value.characterError), 1)) : Y("", !0),
				n.value.characterMessage ? (G(), K("p", Vu, P(n.value.characterMessage), 1)) : Y("", !0),
				n.value.characterPlan.length === 0 ? (G(), K("div", Hu, " 当前章节和加料要求里没有匹配到角色。 ")) : Y("", !0),
				(G(!0), K(W, null, H(n.value.characterPlan, (t) => (G(), K("div", {
					key: t.characterId,
					class: N(["ns-char-card", { "ns-char-card--pending": t.needsDecision }])
				}, [q("div", Uu, [q("strong", Wu, P(t.characterName), 1), q("span", { class: N(["ns-char-badge", g(t)]) }, P(h(t)), 3)]), u(t.characterId) ? (G(), K(W, { key: 0 }, [t.needsDecision ? (G(), K(W, { key: 0 }, [d(t.characterId).length > 0 ? (G(), K(W, { key: 0 }, [q("label", {
					class: "ns-label",
					for: `ns-plan-state-${t.characterId}`
				}, "选择历史状态", 8, Gu), q("select", {
					id: `ns-plan-state-${t.characterId}`,
					class: "ns-setup-select",
					value: t.stateId ?? "",
					disabled: o.value,
					onChange: (e) => _(t, e)
				}, [(G(!0), K(W, null, H(d(t.characterId), (e) => (G(), K("option", {
					key: e.id,
					value: e.id
				}, P(p(t.characterId, e)), 9, qu))), 128))], 40, Ku)], 64)) : (G(), K("p", Ju, "尚无历史状态，可以让 AI 基于当前章节建立初始状态。")), q("div", Yu, [
					d(t.characterId).length > 0 ? (G(), K("button", {
						key: 0,
						class: "ns-btn ns-btn--small ns-btn--primary",
						disabled: o.value,
						onClick: (n) => e.controller.confirmCharacterPlanChoice(t.characterId)
					}, " 使用所选状态 ", 8, Xu)) : Y("", !0),
					q("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.buildCharacterStateForDialog(t.characterId)
					}, " 基于当前章节建立状态 ", 8, Zu),
					q("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.chooseCharacterProfile(t.characterId)
					}, " 仅用基础档案 ", 8, Qu),
					q("button", {
						class: "ns-btn ns-btn--small",
						disabled: o.value,
						onClick: (n) => e.controller.skipCharacter(t.characterId)
					}, " 不注入 ", 8, $u)
				])], 64)) : (G(), K(W, { key: 1 }, [q("p", ed, P(m(t)), 1), q("div", td, [q("button", {
					class: "ns-btn ns-btn--small",
					disabled: o.value,
					onClick: (n) => e.controller.reopenCharacterDecision(t.characterId)
				}, " 改选 ", 8, nd)])], 64)), n.value.characterBusyId === t.characterId ? (G(), K("p", rd, P(v(t)), 1)) : Y("", !0)], 64)) : (G(), K("p", id, "这个角色已不在角色库中。"))], 2))), 128)),
				l.value.length > 0 ? (G(), K("div", ad, [i[5] ||= q("label", {
					class: "ns-label",
					for: "ns-add-plan-character"
				}, "手动补充角色（自动匹配未涵盖时）", -1), q("div", od, [V(q("select", {
					id: "ns-add-plan-character",
					"onUpdate:modelValue": i[1] ||= (e) => s.value = e,
					class: "ns-setup-select",
					disabled: o.value
				}, [i[4] ||= q("option", { value: "" }, "选择角色…", -1), (G(!0), K(W, null, H(l.value, (e) => (G(), K("option", {
					key: e.id,
					value: e.id
				}, P(e.name), 9, cd))), 128))], 8, sd), [[ls, s.value]]), q("button", {
					class: "ns-btn ns-btn--small",
					disabled: o.value || !s.value,
					onClick: y
				}, " 添加 ", 8, ld)])])) : (r.value?.characters.length ?? 0) === 0 ? (G(), K("div", ud, " 这本书还没有角色。可以先在阅读页点「角色」建立角色库，再回来设置状态。 ")) : Y("", !0)
			]),
			q("footer", dd, [
				q("span", fd, P(n.value.characterPlan.filter((e) => e.needsDecision).length > 0 ? `还有 ${n.value.characterPlan.filter((e) => e.needsDecision).length} 个角色待确认` : "全部角色状态已确认"), 1),
				i[6] ||= q("span", { class: "ns-spacer" }, null, -1),
				q("button", {
					class: "ns-btn ns-btn--primary",
					disabled: o.value,
					onClick: i[2] ||= (t) => e.controller.closeCharacterSetup()
				}, " 完成 ", 8, pd)
			])
		]));
	}
}), [["__scopeId", "data-v-49499316"]]), hd = { class: "ns-modal ns-enrich" }, gd = { class: "ns-modal-head" }, _d = { class: "ns-enrich-title" }, vd = { class: "ns-modal-sub" }, yd = ["disabled"], bd = { class: "ns-modal-body" }, xd = { class: "ns-location" }, Sd = { class: "ns-location-row" }, Cd = { class: "ns-location-text" }, wd = {
	key: 0,
	class: "ns-selected-text"
}, Td = { class: "ns-context-details" }, Ed = { class: "ns-context-grid" }, Dd = { class: "ns-context-text" }, Od = { class: "ns-context-text" }, kd = {
	key: 0,
	class: "ns-character-strip"
}, Ad = { class: "ns-character-strip-head" }, jd = ["disabled"], Md = {
	key: 0,
	class: "ns-hint-line"
}, Nd = {
	key: 1,
	class: "ns-character-summary"
}, Pd = {
	key: 2,
	class: "ns-character-warning"
}, Fd = ["disabled"], Id = { class: "ns-chips" }, Ld = ["disabled", "onClick"], Rd = {
	key: 0,
	class: "ns-hint-line"
}, zd = {
	key: 1,
	class: "ns-generate-block"
}, Bd = ["disabled"], Vd = {
	key: 0,
	class: "ns-preset-hint"
}, Hd = ["disabled"], Ud = {
	key: 2,
	class: "ns-draft-section"
}, Wd = { class: "ns-draft-head" }, Gd = {
	key: 0,
	class: "ns-rounds"
}, Kd = ["disabled"], qd = { class: "ns-feedback" }, Jd = ["disabled"], Yd = { class: "ns-draft-actions" }, Xd = ["disabled"], Zd = ["disabled"], Qd = ["disabled"], $d = {
	key: 0,
	class: "ns-generating-hint"
}, ef = {
	key: 3,
	class: "ns-error"
}, tf = { class: "ns-modal-foot" }, nf = ["disabled"], rf = ["disabled"], af = ["disabled"], of = {
	key: 1,
	class: "ns-subconfirm"
}, sf = { class: "ns-subconfirm-card" }, cf = { class: "ns-subconfirm-actions" }, lf = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
	__name: "EnrichmentDialog",
	props: { controller: {} },
	setup(e) {
		let t = e, n = Z(() => t.controller.state.dialog), r = Z(() => t.controller.state.activeNovel?.title ?? ""), i = Z(() => {
			let e = t.controller.state.activeNovel, r = n.value.target.chapterId;
			return e?.chapters.find((e) => e.id === r)?.title ?? "";
		}), a = Z(() => !!n.value.target.insertionId), o = Z(() => !!(n.value.draft || n.value.manual)), s = Z(() => n.value.draft !== n.value.originalDraft), c = Z(() => n.value.isGenerating || !!n.value.characterBusyId), l = Z(() => n.value.characterPlan ?? []), u = Z(() => l.value.filter((e) => e.needsDecision).length), d = Z(() => (t.controller.state.activeNovel?.characters.length ?? 0) > 0), f = Z(() => l.value.map((e) => e.use === "skip" ? `${e.characterName}（不注入）` : e.use === "profile" ? `${e.characterName}（基础档案）` : e.needsDecision ? `${e.characterName}（待确认）` : `${e.characterName}（${e.autoSelected ? "自动" : "已选"}）`).join("、")), p = /* @__PURE__ */ z(!1), m = /* @__PURE__ */ z(!1), h = [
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
		return (t, s) => (G(), K("div", {
			class: "ns-modal-backdrop",
			onClick: hs(g, ["self"])
		}, [q("div", hd, [
			q("header", gd, [q("div", _d, [q("h3", null, P(a.value ? "编辑加料" : "在这里加料"), 1), q("p", vd, "《" + P(r.value) + "》 · " + P(i.value), 1)]), q("button", {
				class: "ns-modal-close",
				"aria-label": "关闭",
				disabled: c.value,
				onClick: g
			}, " ✕ ", 8, yd)]),
			q("div", bd, [
				q("section", xd, [
					q("div", Sd, [s[7] ||= q("span", { class: "ns-label" }, "插入位置", -1), q("span", Cd, " 第 " + P(n.value.context.paragraphIndex) + " 段附近 · 约全文 " + P(n.value.context.percent) + "% ", 1)]),
					n.value.target.selectedText ? (G(), K("div", wd, [s[8] ||= q("span", { class: "ns-label" }, "你选中的原文片段", -1), q("p", null, P(n.value.target.selectedText), 1)])) : Y("", !0),
					q("details", Td, [s[11] ||= q("summary", null, "查看插入点上下文", -1), q("div", Ed, [q("div", null, [s[9] ||= q("span", { class: "ns-label" }, "前文", -1), q("pre", Dd, P(n.value.context.before || "（无）"), 1)]), q("div", null, [s[10] ||= q("span", { class: "ns-label" }, "后文", -1), q("pre", Od, P(n.value.context.after || "（无）"), 1)])])])
				]),
				d.value ? (G(), K("section", kd, [
					q("div", Ad, [s[12] ||= q("span", { class: "ns-label" }, "角色参考", -1), q("button", {
						class: "ns-btn ns-btn--small",
						disabled: c.value,
						onClick: s[0] ||= (t) => e.controller.openCharacterSetup()
					}, " 设置 ", 8, jd)]),
					l.value.length === 0 ? (G(), K("p", Md, " 当前章节和加料要求里没有匹配到角色，可点「设置」手动添加。 ")) : (G(), K("p", Nd, P(f.value), 1)),
					u.value > 0 ? (G(), K("p", Pd, " 有 " + P(u.value) + " 个角色状态待确认，生成前需要先选择或建立状态。 ", 1)) : Y("", !0)
				])) : Y("", !0),
				q("section", null, [
					s[13] ||= q("label", {
						class: "ns-label",
						for: "ns-instruction"
					}, "加料要求", -1),
					V(q("textarea", {
						id: "ns-instruction",
						"onUpdate:modelValue": s[1] ||= (e) => n.value.instruction = e,
						class: "ns-textarea",
						rows: "3",
						placeholder: "例如：在这里加入一段女主发现信件后的心理活动，语气克制，带一点不安。",
						disabled: c.value
					}, null, 8, Fd), [[Q, n.value.instruction]]),
					q("div", Id, [(G(), K(W, null, H(h, (t) => q("button", {
						key: t,
						class: "ns-chip",
						disabled: c.value,
						onClick: (n) => e.controller.appendInstruction(t)
					}, P(t), 9, Ld)), 64))]),
					a.value ? (G(), K("p", Rd, " 可以不填要求，直接让 AI 优化现有内容；也可以先写要求再点「重新生成」。 ")) : Y("", !0)
				]),
				o.value ? (G(), K("section", Ud, [
					q("div", Wd, [s[14] ||= q("label", {
						class: "ns-label",
						for: "ns-draft"
					}, "加料内容（可以直接手动修改）", -1), n.value.rounds > 0 ? (G(), K("span", Gd, "已完成 " + P(n.value.rounds) + " 轮 AI", 1)) : Y("", !0)]),
					V(q("textarea", {
						id: "ns-draft",
						"onUpdate:modelValue": s[3] ||= (e) => n.value.draft = e,
						class: "ns-textarea ns-draft-textarea",
						rows: "8",
						placeholder: "直接在这里写要插入的正文…",
						disabled: c.value
					}, null, 8, Kd), [[Q, n.value.draft]]),
					q("div", qd, [s[15] ||= q("label", {
						class: "ns-label",
						for: "ns-feedback"
					}, "优化方向（可选）", -1), V(q("textarea", {
						id: "ns-feedback",
						"onUpdate:modelValue": s[4] ||= (e) => n.value.feedback = e,
						class: "ns-textarea",
						rows: "2",
						placeholder: "例如：再克制一点，少用形容词；或：把对话写得更口语化",
						disabled: c.value
					}, null, 8, Jd), [[Q, n.value.feedback]])]),
					q("div", Yd, [
						q("button", {
							class: "ns-btn ns-btn--primary",
							disabled: c.value || !n.value.draft.trim(),
							onClick: y
						}, P(n.value.isGenerating ? "AI 优化中…" : "让 AI 继续优化"), 9, Xd),
						q("button", {
							class: "ns-btn",
							disabled: c.value,
							onClick: v
						}, " 重新生成 ", 8, Zd),
						q("button", {
							class: "ns-btn",
							disabled: c.value || n.value.draftHistory.length === 0,
							onClick: s[5] ||= (t) => e.controller.undoDraft()
						}, " 撤销上一步 ", 8, Qd)
					]),
					n.value.isGenerating ? (G(), K("p", $d, " 酒馆正在用当前模型生成，请稍候… ")) : Y("", !0)
				])) : (G(), K("section", zd, [
					q("button", {
						class: "ns-btn ns-btn--primary ns-btn--wide",
						disabled: c.value,
						onClick: v
					}, P(n.value.isGenerating ? "AI 正在写…" : "调用酒馆 AI 生成加料"), 9, Bd),
					e.controller.state.settings.applyCurrentPreset ? (G(), K("p", Vd, " 会同时加载酒馆当前的提示词预设；可在设置里关闭。 ")) : Y("", !0),
					q("button", {
						class: "ns-manual-link",
						disabled: c.value,
						onClick: s[2] ||= (t) => e.controller.startManualDraft()
					}, " 不调用 AI，直接手动填写 ", 8, Hd)
				])),
				n.value.error ? (G(), K("p", ef, P(n.value.error), 1)) : Y("", !0)
			]),
			q("footer", tf, [
				a.value ? (G(), K("button", {
					key: 0,
					class: "ns-btn ns-btn--danger",
					disabled: c.value,
					onClick: x
				}, P(m.value ? "再点一次确认删除" : "删除这条加料"), 9, nf)) : Y("", !0),
				s[16] ||= q("span", { class: "ns-spacer" }, null, -1),
				q("button", {
					class: "ns-btn",
					disabled: c.value,
					onClick: g
				}, "取消", 8, rf),
				q("button", {
					class: "ns-btn ns-btn--primary",
					disabled: c.value || !n.value.draft.trim(),
					onClick: b
				}, P(a.value ? "保存修改" : "插入到这里"), 9, af)
			]),
			n.value.characterSetupOpen ? (G(), aa(md, {
				key: 0,
				controller: e.controller
			}, null, 8, ["controller"])) : Y("", !0),
			p.value ? (G(), K("div", of, [q("div", sf, [
				s[17] ||= q("h4", null, "放弃未保存的内容？", -1),
				q("p", null, "当前加料内容还没有" + P(a.value ? "保存" : "插入") + "，关闭后会丢失。", 1),
				q("div", cf, [q("button", {
					class: "ns-btn",
					onClick: s[6] ||= (e) => p.value = !1
				}, "继续编辑"), q("button", {
					class: "ns-btn ns-btn--danger-solid",
					onClick: _
				}, "丢弃并关闭")])
			])])) : Y("", !0)
		])]));
	}
}), [["__scopeId", "data-v-bd44c525"]]), uf = { class: "ns-modal ns-settings" }, df = { class: "ns-modal-head" }, ff = { class: "ns-modal-body" }, pf = { class: "ns-field-grid" }, mf = { class: "ns-field" }, hf = { class: "ns-field" }, gf = { class: "ns-field" }, _f = { class: "ns-field" }, vf = { class: "ns-check-row" }, yf = { class: "ns-settings-section" }, bf = { class: "ns-field-grid" }, xf = { class: "ns-field" }, Sf = { class: "ns-field" }, Cf = { class: "ns-field" }, wf = { class: "ns-check-row" }, Tf = { class: "ns-modal-foot" }, Ef = ["disabled"], Df = ["disabled"], Of = ["disabled"], kf = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
	__name: "SettingsDialog",
	props: { controller: {} },
	setup(e) {
		let t = e, n = Z(() => t.controller.state.settingsDraft), r = Z(() => !!t.controller.state.busyLabel);
		return (t, i) => (G(), K("div", {
			class: "ns-modal-backdrop",
			onClick: i[13] ||= hs((t) => e.controller.cancelSettings(), ["self"])
		}, [q("div", uf, [
			q("header", df, [i[14] ||= q("div", null, [q("h3", null, "加料设置"), q("p", { class: "ns-modal-sub" }, "上下文长度、当前预设、角色状态与提示词")], -1), q("button", {
				class: "ns-modal-close",
				"aria-label": "关闭",
				onClick: i[0] ||= (t) => e.controller.cancelSettings()
			}, "✕")]),
			q("div", ff, [
				q("div", pf, [
					q("label", mf, [i[15] ||= q("span", { class: "ns-label" }, "前文取多少字", -1), V(q("input", {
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
					q("label", hf, [i[16] ||= q("span", { class: "ns-label" }, "后文取多少字", -1), V(q("input", {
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
					q("label", gf, [
						i[17] ||= q("span", { class: "ns-label" }, "回复长度上限（tokens）", -1),
						V(q("input", {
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
						i[18] ||= q("span", { class: "ns-hint" }, "0 表示使用酒馆当前模型设置", -1)
					])
				]),
				q("label", _f, [
					i[19] ||= q("span", { class: "ns-label" }, "系统提示词", -1),
					V(q("textarea", {
						"onUpdate:modelValue": i[4] ||= (e) => n.value.systemPrompt = e,
						class: "ns-textarea",
						rows: "10",
						spellcheck: "false"
					}, null, 512), [[Q, n.value.systemPrompt]]),
					i[20] ||= q("span", { class: "ns-hint" }, "清空后保存会自动恢复为内置默认提示词。", -1)
				]),
				q("label", vf, [V(q("input", {
					"onUpdate:modelValue": i[5] ||= (e) => n.value.applyCurrentPreset = e,
					type: "checkbox"
				}, null, 512), [[ss, n.value.applyCurrentPreset]]), i[21] ||= q("span", null, "调用 AI 时自动套用酒馆当前预设（聊天补全的提示词条目、文本补全的系统提示词）", -1)]),
				q("section", yf, [
					i[28] ||= q("h4", null, "角色状态", -1),
					q("div", bf, [q("label", xf, [
						i[22] ||= q("span", { class: "ns-label" }, "自动使用状态的最大章节间隔", -1),
						V(q("input", {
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
						i[23] ||= q("span", { class: "ns-hint" }, "最近状态与当前章节相差不超过这么多章时自动使用", -1)
					]), q("label", Sf, [
						i[24] ||= q("span", { class: "ns-label" }, "建立状态时发送的原文上限（字）", -1),
						V(q("input", {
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
						i[25] ||= q("span", { class: "ns-hint" }, "超出时只节选与角色相关的段落和当前章节前半段", -1)
					])]),
					q("label", Cf, [
						i[26] ||= q("span", { class: "ns-label" }, "角色状态提示词", -1),
						V(q("textarea", {
							"onUpdate:modelValue": i[8] ||= (e) => n.value.characterStateSystemPrompt = e,
							class: "ns-textarea",
							rows: "12",
							spellcheck: "false"
						}, null, 512), [[Q, n.value.characterStateSystemPrompt]]),
						i[27] ||= q("span", { class: "ns-hint" }, "只用于建立角色状态，不叠加酒馆聊天预设；清空保存后恢复默认。", -1)
					])
				]),
				q("label", wf, [V(q("input", {
					"onUpdate:modelValue": i[9] ||= (e) => n.value.markInsertionsOnExport = e,
					type: "checkbox"
				}, null, 512), [[ss, n.value.markInsertionsOnExport]]), i[29] ||= q("span", null, "导出 TXT 时用【加料开始】/【加料结束】标记加料内容", -1)]),
				i[30] ||= q("p", { class: "ns-hint" }, "设置和小说数据都只保存在这台设备的酒馆扩展存储中。", -1)
			]),
			q("footer", Tf, [
				q("button", {
					class: "ns-btn",
					disabled: r.value,
					onClick: i[10] ||= (t) => e.controller.resetSettingsDraft()
				}, "恢复默认", 8, Ef),
				i[31] ||= q("span", { class: "ns-spacer" }, null, -1),
				q("button", {
					class: "ns-btn",
					disabled: r.value,
					onClick: i[11] ||= (t) => e.controller.cancelSettings()
				}, "取消", 8, Df),
				q("button", {
					class: "ns-btn ns-btn--primary",
					disabled: r.value,
					onClick: i[12] ||= (t) => e.controller.saveSettings()
				}, "保存", 8, Of)
			])
		])]));
	}
}), [["__scopeId", "data-v-32c2f9fe"]]), Af = { class: "ns-modal ns-confirm" }, jf = { class: "ns-modal-head" }, Mf = { class: "ns-modal-body" }, Nf = { class: "ns-confirm-message" }, Pf = { class: "ns-modal-foot" }, Ff = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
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
		return (e, t) => (G(), K("div", {
			class: "ns-modal-backdrop",
			onClick: t[2] ||= hs((e) => r("cancel"), ["self"])
		}, [q("div", Af, [
			q("header", jf, [q("div", null, [q("h3", null, P(n.title), 1)])]),
			q("div", Mf, [q("p", Nf, P(n.message), 1)]),
			q("footer", Pf, [
				t[3] ||= q("span", { class: "ns-spacer" }, null, -1),
				q("button", {
					class: "ns-btn",
					onClick: t[0] ||= (e) => r("cancel")
				}, P(n.cancelLabel), 1),
				q("button", {
					class: N(["ns-btn", n.danger ? "ns-btn--danger-solid" : "ns-btn--primary"]),
					onClick: t[1] ||= (e) => r("confirm")
				}, P(n.confirmLabel), 3)
			])
		])]));
	}
}), [["__scopeId", "data-v-1f96d7ba"]]), If = { class: "ns-modal ns-character-manager" }, Lf = { class: "ns-modal-head" }, Rf = { class: "ns-modal-sub" }, zf = ["disabled"], Bf = { class: "ns-modal-body" }, Vf = {
	key: 0,
	class: "ns-error"
}, Hf = { class: "ns-cm-list-head" }, Uf = { class: "ns-cm-meta" }, Wf = ["disabled"], Gf = {
	key: 1,
	class: "ns-cm-empty"
}, Kf = {
	key: 2,
	class: "ns-cm-cards"
}, qf = ["onClick"], Jf = { class: "ns-cm-card-top" }, Yf = { class: "ns-cm-name" }, Xf = {
	key: 0,
	class: "ns-cm-role"
}, Zf = {
	key: 0,
	class: "ns-cm-sub"
}, Qf = {
	key: 1,
	class: "ns-cm-summary"
}, $f = { class: "ns-cm-meta" }, ep = { class: "ns-modal-foot" }, tp = ["disabled"], np = { class: "ns-modal-head" }, rp = { class: "ns-cm-title-row" }, ip = { class: "ns-modal-sub" }, ap = ["disabled"], op = { class: "ns-modal-body" }, sp = {
	key: 0,
	class: "ns-error"
}, cp = { class: "ns-cm-grid" }, lp = { class: "ns-cm-field" }, up = ["disabled"], dp = { class: "ns-cm-field" }, fp = ["disabled"], pp = { class: "ns-cm-field" }, mp = ["disabled"], hp = { class: "ns-cm-field" }, gp = ["disabled"], _p = { class: "ns-cm-field" }, vp = ["disabled"], yp = { class: "ns-cm-field" }, bp = ["disabled"], xp = { class: "ns-cm-field" }, Sp = ["disabled"], Cp = { class: "ns-cm-field" }, wp = ["disabled"], Tp = { class: "ns-cm-field" }, Ep = ["disabled"], Dp = { class: "ns-cm-field" }, Op = ["disabled"], kp = { class: "ns-cm-field" }, Ap = ["disabled"], jp = { class: "ns-cm-field" }, Mp = ["disabled"], Np = { class: "ns-cm-field" }, Pp = ["disabled"], Fp = { class: "ns-cm-field" }, Ip = ["disabled"], Lp = { class: "ns-cm-timeline" }, Rp = { class: "ns-cm-timeline-head" }, zp = ["disabled"], Bp = {
	key: 0,
	class: "ns-cm-hint"
}, Vp = {
	key: 1,
	class: "ns-cm-hint"
}, Hp = {
	key: 2,
	class: "ns-cm-empty"
}, Up = {
	key: 3,
	class: "ns-cm-state-list"
}, Wp = { class: "ns-cm-state-head" }, Gp = { class: "ns-cm-source" }, Kp = { class: "ns-cm-state-note" }, qp = { class: "ns-cm-state-summary" }, Jp = { class: "ns-cm-state-actions" }, Yp = ["disabled", "onClick"], Xp = ["disabled", "onClick"], Zp = { class: "ns-modal-foot" }, Qp = ["disabled"], $p = ["disabled"], em = ["disabled"], tm = { class: "ns-modal-head" }, nm = { class: "ns-cm-title-row" }, rm = { class: "ns-modal-sub" }, im = ["disabled"], am = { class: "ns-modal-body" }, om = {
	key: 0,
	class: "ns-error"
}, sm = { class: "ns-cm-field" }, cm = ["disabled"], lm = ["value"], um = { class: "ns-cm-field" }, dm = ["disabled"], fm = { class: "ns-cm-state-fields" }, pm = { class: "ns-label" }, mm = [
	"onUpdate:modelValue",
	"placeholder",
	"disabled"
], hm = { class: "ns-modal-foot" }, gm = ["disabled"], _m = ["disabled"], vm = {
	key: 3,
	class: "ns-cm-confirm"
}, ym = { class: "ns-cm-confirm-card" }, bm = { class: "ns-cm-confirm-actions" }, xm = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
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
		}, r = /* @__PURE__ */ z("list"), i = /* @__PURE__ */ z(null), a = /* @__PURE__ */ z(null), o = /* @__PURE__ */ z(""), s = /* @__PURE__ */ z(""), c = /* @__PURE__ */ z(""), l = /* @__PURE__ */ z(null), u = /* @__PURE__ */ z(""), d = /* @__PURE__ */ z(!1), f = /* @__PURE__ */ z(""), p = /* @__PURE__ */ z(null), m = /* @__PURE__ */ z(!1), h = /* @__PURE__ */ z(null), g = Z(() => t.controller.state.activeNovel), _ = Z(() => g.value?.characters ?? []), v = Z(() => !!t.controller.state.busyLabel), y = Z(() => !g.value || !i.value ? null : g.value.characters.find((e) => e.id === i.value) ?? null), b = Z(() => !!a.value && T() !== c.value), x = Z(() => !!l.value && JSON.stringify(l.value) !== u.value), S = Z(() => {
			let e = y.value, t = g.value;
			return !e || !t ? [] : _c(e, t).slice().reverse();
		});
		function C(e) {
			return e.split(/[,，、\n;；]+/).map((e) => e.trim()).filter(Boolean);
		}
		function w(e) {
			return JSON.parse(JSON.stringify(e));
		}
		function T() {
			return JSON.stringify({
				character: a.value,
				aliasesText: o.value,
				tagsText: s.value
			});
		}
		function E(e) {
			a.value = w(e), o.value = e.aliases.join("，"), s.value = e.tags.join("，"), i.value = e.id, c.value = T();
		}
		function D() {
			f.value = "", p.value = null, m.value = !1, h.value = null;
		}
		function O(e) {
			let t = g.value;
			if (!t || e.states.length === 0) return "尚无状态";
			let n = _c(e, t), r = n[n.length - 1];
			return `${e.states.length} 条状态 · 最近 ${r ? Oc(t, r.chapterId) : "未知章节"}`;
		}
		function ee(e) {
			D(), r.value = "character", E(e);
		}
		function k() {
			D(), r.value = "character", i.value = null, a.value = dc(), o.value = "", s.value = "", c.value = T();
		}
		function A() {
			D(), r.value = "list", i.value = null, a.value = null, l.value = null, o.value = "", s.value = "";
		}
		function te() {
			D(), r.value = "character", l.value = null, u.value = "", d.value = !1;
		}
		function j() {
			let e = p.value;
			p.value = null, e === "state" ? te() : e === "character" ? A() : e === "close" && (A(), t.controller.closeCharacterManager());
		}
		function ne() {
			if (r.value === "state") {
				if (x.value) {
					p.value = "state";
					return;
				}
				te();
				return;
			}
			if (b.value) {
				p.value = "character";
				return;
			}
			A();
		}
		function M() {
			if (!v.value) {
				if (r.value === "state" && x.value || r.value === "character" && b.value) {
					p.value = "close";
					return;
				}
				A(), t.controller.closeCharacterManager();
			}
		}
		async function re() {
			let e = a.value;
			if (!e) return;
			let n = e.name.trim();
			if (!n) {
				f.value = "请填写角色名称。";
				return;
			}
			f.value = "";
			let r = {
				...e,
				name: n,
				aliases: C(o.value).filter((e) => e !== n),
				tags: C(s.value),
				states: y.value?.states ?? []
			};
			if (!await t.controller.saveCharacter(r)) return;
			let i = g.value?.characters.find((e) => e.id === r.id);
			i && E(i);
		}
		async function ie() {
			if (!(!i.value || v.value)) {
				if (!m.value) {
					m.value = !0;
					return;
				}
				await t.controller.deleteCharacter(i.value) && A();
			}
		}
		function ae() {
			let e = {};
			for (let t of Qs) e[t] = "";
			return e;
		}
		function oe(e) {
			let t = ae();
			for (let n of Qs) t[n] = e.data[n] ?? "";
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
		function se() {
			if (b.value) {
				f.value = "请先保存角色档案，再编辑状态时间线。";
				return;
			}
			if (!y.value || !g.value) {
				f.value = "请先保存角色，再添加状态。";
				return;
			}
			D(), l.value = {
				id: "",
				chapterId: g.value.chapters.some((e) => e.id === t.controller.state.activeChapterId) ? t.controller.state.activeChapterId : g.value.chapters[g.value.chapters.length - 1]?.id ?? "",
				anchor: null,
				source: "manual",
				note: "",
				createdAt: Date.now(),
				updatedAt: Date.now(),
				data: ae()
			}, u.value = JSON.stringify(l.value), d.value = !0, r.value = "state";
		}
		function ce(e) {
			if (b.value) {
				f.value = "请先保存角色档案，再编辑状态时间线。";
				return;
			}
			D(), l.value = oe(e), u.value = JSON.stringify(l.value), d.value = !1, r.value = "state";
		}
		async function le() {
			let e = l.value, n = i.value;
			if (!e || !n) return;
			if (!e.chapterId) {
				f.value = "请选择状态所属章节。";
				return;
			}
			let r = {}, a = !1;
			for (let t of Qs) {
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
			let s = g.value?.characters.find((e) => e.id === n);
			s && E(s), te();
		}
		async function ue(e) {
			let n = i.value;
			if (!(!n || v.value)) {
				if (h.value !== e.id) {
					h.value = e.id;
					return;
				}
				if (await t.controller.deleteCharacterState(n, e.id)) {
					h.value = null;
					let e = g.value?.characters.find((e) => e.id === n);
					e && E(e);
				}
			}
		}
		function de(e) {
			return e.note.trim() ? e.note.trim() : e.source === "ai" ? "AI 建立" : "手动建立";
		}
		return (e, t) => (G(), K("div", {
			class: "ns-modal-backdrop",
			onClick: hs(M, ["self"])
		}, [q("div", If, [r.value === "list" ? (G(), K(W, { key: 0 }, [
			q("header", Lf, [q("div", null, [t[17] ||= q("h3", null, "角色库", -1), q("p", Rf, "《" + P(g.value?.title) + "》 · 每本书独立角色库与状态时间线", 1)]), q("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: v.value,
				onClick: M
			}, "✕", 8, zf)]),
			q("div", Bf, [
				t[18] ||= q("p", { class: "ns-cm-hint" }, " 角色档案保存默认设定；状态时间线按章节记录变化（只保存变化的字段，互相继承），加料时会按章节使用对应状态。 ", -1),
				f.value ? (G(), K("p", Vf, P(f.value), 1)) : Y("", !0),
				q("div", Hf, [q("span", Uf, P(_.value.length) + " 个角色", 1), q("button", {
					class: "ns-btn ns-btn--small ns-btn--primary",
					disabled: v.value,
					onClick: k
				}, " ＋ 新建角色 ", 8, Wf)]),
				_.value.length === 0 ? (G(), K("div", Gf, " 还没有角色。新建角色后，可以在加料前选择它的历史状态，或让 AI 基于当前章节建立状态。 ")) : (G(), K("div", Kf, [(G(!0), K(W, null, H(_.value, (e) => (G(), K("button", {
					key: e.id,
					class: "ns-cm-card",
					onClick: (t) => ee(e)
				}, [
					q("div", Jf, [q("strong", Yf, P(e.name), 1), e.role ? (G(), K("span", Xf, P(e.role), 1)) : Y("", !0)]),
					e.aliases.length > 0 ? (G(), K("p", Zf, " 别名：" + P(e.aliases.join("、")), 1)) : Y("", !0),
					e.summary ? (G(), K("p", Qf, P(e.summary), 1)) : Y("", !0),
					q("span", $f, P(O(e)), 1)
				], 8, qf))), 128))]))
			]),
			q("footer", ep, [t[19] ||= q("span", { class: "ns-spacer" }, null, -1), q("button", {
				class: "ns-btn",
				disabled: v.value,
				onClick: M
			}, "关闭", 8, tp)])
		], 64)) : r.value === "character" && a.value ? (G(), K(W, { key: 1 }, [
			q("header", np, [q("div", rp, [q("button", {
				class: "ns-modal-close ns-cm-back",
				"aria-label": "返回角色列表",
				onClick: ne
			}, "←"), q("div", null, [q("h3", null, P(y.value ? "编辑角色" : "新建角色"), 1), q("p", ip, P(y.value ? "档案与状态时间线" : "保存后可添加状态"), 1)])]), q("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: v.value,
				onClick: M
			}, "✕", 8, ap)]),
			q("div", op, [
				f.value ? (G(), K("p", sp, P(f.value), 1)) : Y("", !0),
				t[35] ||= q("p", { class: "ns-cm-hint" }, " 档案是默认值；身份、外貌、衣着、性格、能力、关系等可以在状态时间线里按章节覆盖。 ", -1),
				q("div", cp, [
					q("label", lp, [t[20] ||= q("span", { class: "ns-label" }, "名称 *", -1), V(q("input", {
						"onUpdate:modelValue": t[0] ||= (e) => a.value.name = e,
						class: "ns-cm-input",
						maxlength: "120",
						placeholder: "例如：林青",
						disabled: v.value
					}, null, 8, up), [[Q, a.value.name]])]),
					q("label", dp, [t[21] ||= q("span", { class: "ns-label" }, "定位", -1), V(q("input", {
						"onUpdate:modelValue": t[1] ||= (e) => a.value.role = e,
						class: "ns-cm-input",
						maxlength: "80",
						placeholder: "主角 / 配角 / 反派…",
						disabled: v.value
					}, null, 8, fp), [[Q, a.value.role]])]),
					q("label", pp, [t[22] ||= q("span", { class: "ns-label" }, "别名 / 称呼", -1), V(q("input", {
						"onUpdate:modelValue": t[2] ||= (e) => o.value = e,
						class: "ns-cm-input",
						placeholder: "青儿、阿青（逗号或顿号分隔）",
						disabled: v.value
					}, null, 8, mp), [[Q, o.value]])]),
					q("label", hp, [t[23] ||= q("span", { class: "ns-label" }, "标签", -1), V(q("input", {
						"onUpdate:modelValue": t[3] ||= (e) => s.value = e,
						class: "ns-cm-input",
						placeholder: "用逗号分隔",
						disabled: v.value
					}, null, 8, gp), [[Q, s.value]])])
				]),
				q("label", _p, [t[24] ||= q("span", { class: "ns-label" }, "摘要 / 一句话定位", -1), V(q("textarea", {
					"onUpdate:modelValue": t[4] ||= (e) => a.value.summary = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, vp), [[Q, a.value.summary]])]),
				q("label", yp, [t[25] ||= q("span", { class: "ns-label" }, "身份 / 出身 / 所属", -1), V(q("textarea", {
					"onUpdate:modelValue": t[5] ||= (e) => a.value.identity = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, bp), [[Q, a.value.identity]])]),
				q("label", xp, [t[26] ||= q("span", { class: "ns-label" }, "默认外貌 / 体征", -1), V(q("textarea", {
					"onUpdate:modelValue": t[6] ||= (e) => a.value.appearance = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, Sp), [[Q, a.value.appearance]])]),
				q("label", Cp, [t[27] ||= q("span", { class: "ns-label" }, "默认衣着", -1), V(q("textarea", {
					"onUpdate:modelValue": t[7] ||= (e) => a.value.outfit = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, wp), [[Q, a.value.outfit]])]),
				q("label", Tp, [t[28] ||= q("span", { class: "ns-label" }, "性格 / 行为准则", -1), V(q("textarea", {
					"onUpdate:modelValue": t[8] ||= (e) => a.value.personality = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, Ep), [[Q, a.value.personality]])]),
				q("label", Dp, [t[29] ||= q("span", { class: "ns-label" }, "说话方式 / 口头禅", -1), V(q("textarea", {
					"onUpdate:modelValue": t[9] ||= (e) => a.value.speechStyle = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, Op), [[Q, a.value.speechStyle]])]),
				q("label", kp, [t[30] ||= q("span", { class: "ns-label" }, "能力 / 技能 / 弱点", -1), V(q("textarea", {
					"onUpdate:modelValue": t[10] ||= (e) => a.value.abilities = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, Ap), [[Q, a.value.abilities]])]),
				q("label", jp, [t[31] ||= q("span", { class: "ns-label" }, "目标 / 动机 / 恐惧", -1), V(q("textarea", {
					"onUpdate:modelValue": t[11] ||= (e) => a.value.motivation = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, Mp), [[Q, a.value.motivation]])]),
				q("label", Np, [t[32] ||= q("span", { class: "ns-label" }, "关系", -1), V(q("textarea", {
					"onUpdate:modelValue": t[12] ||= (e) => a.value.relations = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, Pp), [[Q, a.value.relations]])]),
				q("label", Fp, [t[33] ||= q("span", { class: "ns-label" }, "备注", -1), V(q("textarea", {
					"onUpdate:modelValue": t[13] ||= (e) => a.value.notes = e,
					class: "ns-cm-textarea",
					rows: "2",
					disabled: v.value
				}, null, 8, Ip), [[Q, a.value.notes]])]),
				q("section", Lp, [
					q("div", Rp, [q("div", null, [q("h4", null, "状态时间线（" + P(y.value?.states.length ?? 0) + "）", 1), t[34] ||= q("p", { class: "ns-cm-hint" }, " 状态只保存相对上一状态发生变化的字段；没有填写的字段继承上一状态或角色档案。 ", -1)]), q("button", {
						class: "ns-btn ns-btn--small",
						disabled: v.value || b.value || !y.value,
						onClick: se
					}, " ＋ 添加状态 ", 8, zp)]),
					b.value ? (G(), K("p", Bp, "保存角色档案后才能修改状态时间线。")) : Y("", !0),
					y.value ? S.value.length === 0 ? (G(), K("p", Hp, " 还没有状态。可以在加料时让 AI 建立，也可以手动添加。 ")) : (G(), K("div", Up, [(G(!0), K(W, null, H(S.value, (e) => (G(), K("div", {
						key: e.id,
						class: "ns-cm-state"
					}, [
						q("div", Wp, [q("strong", null, P(g.value ? B(Oc)(g.value, e.chapterId) : "未知章节"), 1), q("span", Gp, P(e.source === "ai" ? "AI" : "手动"), 1)]),
						q("p", Kp, P(de(e)), 1),
						q("p", qp, P(B(Dc)(e.data, 100)), 1),
						q("div", Jp, [q("button", {
							class: "ns-btn ns-btn--small",
							disabled: v.value || b.value,
							onClick: (t) => ce(e)
						}, " 编辑 ", 8, Yp), q("button", {
							class: "ns-btn ns-btn--small ns-btn--danger",
							disabled: v.value || b.value,
							onClick: (t) => ue(e)
						}, P(h.value === e.id ? "再点确认" : "删除"), 9, Xp)])
					]))), 128))])) : (G(), K("p", Vp, "请先保存角色，再添加状态。"))
				])
			]),
			q("footer", Zp, [
				y.value ? (G(), K("button", {
					key: 0,
					class: "ns-btn ns-btn--danger",
					disabled: v.value,
					onClick: ie
				}, P(m.value ? "再点确认删除" : "删除角色"), 9, Qp)) : Y("", !0),
				t[36] ||= q("span", { class: "ns-spacer" }, null, -1),
				q("button", {
					class: "ns-btn",
					disabled: v.value,
					onClick: ne
				}, "返回列表", 8, $p),
				q("button", {
					class: "ns-btn ns-btn--primary",
					disabled: v.value,
					onClick: re
				}, "保存角色", 8, em)
			])
		], 64)) : r.value === "state" && l.value ? (G(), K(W, { key: 2 }, [
			q("header", tm, [q("div", nm, [q("button", {
				class: "ns-modal-close ns-cm-back",
				"aria-label": "返回角色",
				onClick: ne
			}, "←"), q("div", null, [q("h3", null, P(d.value ? "添加角色状态" : "编辑角色状态"), 1), q("p", rm, P(y.value?.name) + " · " + P(l.value.source === "ai" ? "AI 建立" : "手动建立"), 1)])]), q("button", {
				class: "ns-modal-close",
				"aria-label": "关闭角色库",
				disabled: v.value,
				onClick: M
			}, "✕", 8, im)]),
			q("div", am, [
				f.value ? (G(), K("p", om, P(f.value), 1)) : Y("", !0),
				q("label", sm, [t[37] ||= q("span", { class: "ns-label" }, "所属章节", -1), V(q("select", {
					"onUpdate:modelValue": t[14] ||= (e) => l.value.chapterId = e,
					class: "ns-cm-input",
					disabled: v.value
				}, [(G(!0), K(W, null, H(g.value?.chapters ?? [], (e, t) => (G(), K("option", {
					key: e.id,
					value: e.id
				}, " 第 " + P(t + 1) + " 章《" + P(e.title) + "》 ", 9, lm))), 128))], 8, cm), [[ls, l.value.chapterId]])]),
				q("label", um, [t[38] ||= q("span", { class: "ns-label" }, "说明 / 判断依据（可选）", -1), V(q("textarea", {
					"onUpdate:modelValue": t[15] ||= (e) => l.value.note = e,
					class: "ns-cm-textarea",
					rows: "2",
					placeholder: "为什么在这里记录这条状态",
					disabled: v.value
				}, null, 8, dm), [[Q, l.value.note]])]),
				t[39] ||= q("p", { class: "ns-cm-hint" }, " 留空表示不改变（继承上一状态或角色档案）。每个填写的字段请写变化后的完整内容。 ", -1),
				q("div", fm, [(G(!0), K(W, null, H(B(Qs), (e) => (G(), K("label", {
					key: e,
					class: "ns-cm-field"
				}, [q("span", pm, P(B($s)[e]), 1), V(q("textarea", {
					"onUpdate:modelValue": (t) => l.value.data[e] = t,
					class: "ns-cm-textarea",
					rows: "2",
					placeholder: n[e],
					disabled: v.value
				}, null, 8, mm), [[Q, l.value.data[e]]])]))), 128))])
			]),
			q("footer", hm, [
				t[40] ||= q("span", { class: "ns-spacer" }, null, -1),
				q("button", {
					class: "ns-btn",
					disabled: v.value,
					onClick: ne
				}, "取消", 8, gm),
				q("button", {
					class: "ns-btn ns-btn--primary",
					disabled: v.value,
					onClick: le
				}, "保存状态", 8, _m)
			])
		], 64)) : Y("", !0), p.value ? (G(), K("div", vm, [q("div", ym, [
			t[41] ||= q("h4", null, "放弃未保存的更改？", -1),
			t[42] ||= q("p", null, "当前角色档案或状态还没有保存，丢弃后无法恢复。", -1),
			q("div", bm, [q("button", {
				class: "ns-btn",
				onClick: t[16] ||= (e) => p.value = null
			}, "继续编辑"), q("button", {
				class: "ns-btn ns-btn--danger-solid",
				onClick: j
			}, "丢弃")])
		])])) : Y("", !0)])]));
	}
}), [["__scopeId", "data-v-d4d4f462"]]), Sm = { class: "ns-view" }, Cm = {
	key: 0,
	class: "ns-center"
}, wm = {
	key: 1,
	class: "ns-init-error"
}, Tm = {
	key: 8,
	class: "ns-busy-overlay"
}, Em = { class: "ns-busy-pill" }, Dm = [{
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
	component: /* @__PURE__ */ Us(/* @__PURE__ */ lr({
		__name: "NovelSpiceView",
		props: { controller: {} },
		setup(e) {
			let t = e, n = Z(() => {
				let e = t.controller.state.pendingDataImport;
				return e ? `将导入 ${e.novelCount} 本小说${e.hasSettings ? "及插件设置" : ""}。同 ID 的小说会被覆盖，其余保持不变。` : "";
			});
			return (t, r) => (G(), K("div", Sm, [
				!e.controller.state.ready && !e.controller.state.initError ? (G(), K("div", Cm, " 正在加载书架… ")) : e.controller.state.initError ? (G(), K("div", wm, [
					r[6] ||= q("h3", null, "本地存储不可用", -1),
					q("p", null, P(e.controller.state.initError), 1),
					r[7] ||= q("p", { class: "ns-muted" }, "请确认在 TauriTavern 中运行，并且酒馆版本支持扩展持久化存储。", -1),
					q("button", {
						class: "ns-btn ns-btn--primary",
						onClick: r[0] ||= (t) => e.controller.dismissInitError()
					}, "知道了")
				])) : (G(), K(W, { key: 2 }, [e.controller.state.view === "shelf" ? (G(), aa(ou, {
					key: 0,
					controller: e.controller
				}, null, 8, ["controller"])) : (G(), aa(Pu, {
					key: 1,
					controller: e.controller
				}, null, 8, ["controller"]))], 64)),
				e.controller.state.dialog ? (G(), aa(lf, {
					key: 3,
					controller: e.controller
				}, null, 8, ["controller"])) : Y("", !0),
				e.controller.state.settingsDraft ? (G(), aa(kf, {
					key: 4,
					controller: e.controller
				}, null, 8, ["controller"])) : Y("", !0),
				e.controller.state.characterManagerOpen ? (G(), aa(xm, {
					key: 5,
					controller: e.controller
				}, null, 8, ["controller"])) : Y("", !0),
				e.controller.state.pendingDeleteNovel ? (G(), aa(Ff, {
					key: 6,
					title: "删除小说",
					message: `确定删除《${e.controller.state.pendingDeleteNovel.title}》吗？其中的加料也会一起删除，且无法恢复。`,
					"confirm-label": "删除",
					danger: "",
					onConfirm: r[1] ||= (t) => e.controller.confirmDeleteNovel(),
					onCancel: r[2] ||= (t) => e.controller.cancelDeleteNovel()
				}, null, 8, ["message"])) : Y("", !0),
				e.controller.state.pendingDataImport ? (G(), aa(Ff, {
					key: 7,
					title: "导入插件数据",
					message: n.value,
					"confirm-label": "开始导入",
					onConfirm: r[3] ||= (t) => e.controller.confirmDataImport(),
					onCancel: r[4] ||= (t) => e.controller.cancelDataImport()
				}, null, 8, ["message"])) : Y("", !0),
				e.controller.state.busyLabel ? (G(), K("div", Tm, [q("div", Em, P(e.controller.state.busyLabel), 1)])) : Y("", !0),
				J(to, { name: "ns-toast" }, {
					default: Tn(() => [e.controller.state.toast ? (G(), K("button", {
						key: 0,
						class: N(["ns-toast", `ns-toast--${e.controller.state.toast.tone}`]),
						onClick: r[5] ||= (t) => e.controller.clearToast()
					}, P(e.controller.state.toast.text), 3)) : Y("", !0)]),
					_: 1
				})
			]));
		}
	}), [["__scopeId", "data-v-78b375c8"]]),
	createController(e) {
		return ql(e);
	}
}];
//#endregion
//#region src/features/catalog.ts
function Om(e) {
	return e.slice().sort((e, t) => e.order - t.order);
}
function km(e) {
	return Om(Dm).filter((t) => e.supportsAll(t.capabilities));
}
//#endregion
//#region src/features/registry.ts
function Am(e) {
	let t = /* @__PURE__ */ Mt(km(e.host).map((t) => ({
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
function jm(e, t) {
	let n = /* @__PURE__ */ Mt({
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
var Mm = ["night", "day"], Nm = "night", Pm = "ttce:settings";
function Fm() {
	return {
		enabled: !0,
		enabledFeatures: {},
		bubblePosition: null,
		activeTab: "settings",
		appearanceMode: Nm,
		customBubbleIcon: null,
		customBubbleBgTransparent: !1
	};
}
function Im() {
	let e = localStorage.getItem(Pm);
	if (!e) return Fm();
	try {
		let t = JSON.parse(e);
		return {
			...Fm(),
			...t,
			appearanceMode: t.appearanceMode === "day" ? "day" : Nm,
			customBubbleIcon: t.customBubbleIcon ?? null,
			customBubbleBgTransparent: !!t.customBubbleBgTransparent
		};
	} catch {
		return Fm();
	}
}
function Lm(e) {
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
function Rm() {
	let e = /* @__PURE__ */ Mt(Im()), t = /* @__PURE__ */ new Set(), n = () => {
		localStorage.setItem(Pm, JSON.stringify(Lm(e)));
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
var zm = {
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
}, Bm = { "zh-Hans": zm };
function Vm() {
	return "zh-Hans";
}
function Hm(e = Vm()) {
	let t = Bm[e];
	return {
		locale: e,
		t(e, n) {
			let r = t[e];
			if (n) for (let [e, t] of Object.entries(n)) r = r.replace(`{${e}}`, String(t));
			return r;
		}
	};
}
var Um = Symbol("i18n"), Wm = 768;
function Gm(e = 0, t = 0, n = 0, r = 0) {
	return {
		top: Math.max(0, e),
		right: Math.max(0, t),
		bottom: Math.max(0, n),
		left: Math.max(0, r)
	};
}
function Km(e = 0, t = 0, n = 0, r = 0) {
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
function qm(e, t, n, r, i) {
	e.left = Math.max(0, t), e.top = Math.max(0, n), e.width = Math.max(0, r), e.height = Math.max(0, i), e.right = e.left + e.width, e.bottom = e.top + e.height;
}
function Jm(e, t) {
	let n = t.safeInsets ?? Gm();
	e.safeInsets.top = n.top, e.safeInsets.right = n.right, e.safeInsets.bottom = n.bottom, e.safeInsets.left = n.left;
	let r = t.viewport ?? Km();
	qm(e.viewportFrame, r.left, r.top, r.width, r.height);
	let i = t.safeFrame ?? Km();
	qm(e.safeFrame, i.left, i.top, i.width, i.height), e.compact = e.safeFrame.width <= Wm;
}
async function Ym(e) {
	let t = /* @__PURE__ */ Mt({
		compact: !1,
		safeInsets: Gm(),
		viewportFrame: Km(),
		safeFrame: Km()
	}), n = null, r = !1, i = () => {
		if (r) throw Error("Layout store is disposed.");
		Jm(t, e.snapshot());
	};
	return i(), n = await e.subscribe((e) => {
		r || Jm(t, e);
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
async function Xm(e, t = {}) {
	let n = t.settings ?? Rm(), r = t.i18n ?? Hm();
	if (!e.api.layout) throw Error("Host layout API is unavailable.");
	let i = await Ym(e.api.layout), a = Ds(), o = {
		host: e,
		settings: n,
		shell: jm(n, a),
		layout: i,
		bubbleBus: a,
		i18n: r
	}, s = Am(o);
	return await s.activateEnabledFeatures(), {
		...o,
		registry: s
	};
}
//#endregion
//#region src/host/api.ts
function Zm() {
	return window.__TAURITAVERN__?.api ?? null;
}
async function Qm() {
	let e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
	e && await e;
}
//#endregion
//#region src/host/client.ts
function $m() {
	try {
		return window.SillyTavern?.getContext?.() ?? null;
	} catch {
		return null;
	}
}
function eh() {
	return typeof $m()?.generateRaw == "function";
}
function th(e) {
	let t = /* @__PURE__ */ new Set();
	return e.layout && t.add("layout"), e.extension?.store && t.add("extension.store"), eh() && t.add("ai"), t;
}
var nh = "chatHistory", rh = 100001, ih = 1e5;
function ah(e) {
	return e === "user" || e === "assistant" ? e : "system";
}
function oh(e) {
	if (!Array.isArray(e)) return [];
	let t = e.filter((e) => typeof e == "object" && !!e), n = (e) => t.find((t) => Number(t.character_id) === e), r = n(rh) ?? n(ih) ?? t[0];
	return Array.isArray(r?.order) ? r.order.filter((e) => typeof e == "object" && !!e) : [];
}
function sh(e) {
	let t = e.chatCompletionSettings, n = [];
	if (t) {
		let e = Array.isArray(t.prompts) ? t.prompts : [], r = /* @__PURE__ */ new Map();
		for (let t of e) t && typeof t.identifier == "string" && r.set(t.identifier, t);
		for (let e of oh(t.prompt_order)) {
			if (typeof e.identifier != "string") continue;
			if (e.identifier === nh) {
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
				role: ah(t.role),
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
function ch(e = Zm()) {
	if (!e) throw Error("TauriTavern host API is unavailable.");
	let t = th(e);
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
			return eh();
		},
		getCurrentPresetSnapshot() {
			let e = $m();
			return e ? sh(e) : null;
		},
		async generateText({ systemPrompt: e, prompt: t, responseLength: n }) {
			let r = $m(), i = r?.generateRaw;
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
var lh = { class: "cropper-root" }, uh = ["data-ttce-appearance"], dh = { class: "cropper-header" }, fh = { class: "canvas-container" }, ph = { class: "controls" }, mh = [
	"min",
	"max",
	"value"
], hh = { class: "cropper-footer" }, gh = 300, _h = 240, vh = 128, yh = 10, bh = 10, xh = .05, Sh = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
	__name: "ImageCropper",
	props: {
		imageUrl: {},
		i18n: {},
		appearanceMode: {}
	},
	emits: ["crop", "cancel"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ z(null), a = new Image(), o = /* @__PURE__ */ z(1), s = /* @__PURE__ */ z(1), c = /* @__PURE__ */ z({
			x: 0,
			y: 0
		}), l = !1, u = {
			x: 0,
			y: 0
		}, d = 0, f = 0, p = null, m = Z(() => Math.max(s.value, bh)), h = (e, t, n) => Math.min(n, Math.max(t, e)), g = () => {
			if (!d || !f) return;
			o.value = h(o.value, s.value, m.value);
			let e = Math.max(0, (d * o.value - _h) / 2), t = Math.max(0, (f * o.value - _h) / 2);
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
				t.width = yh * 2, t.height = yh * 2;
				let n = t.getContext("2d");
				if (!n) throw Error("Canvas 2D context is unavailable.");
				if (n.fillStyle = "#ffffff", n.fillRect(0, 0, t.width, t.height), n.fillStyle = "#cccccc", n.fillRect(0, 0, yh, yh), n.fillRect(yh, yh, yh, yh), p = e.createPattern(t, "repeat"), !p) throw Error("Canvas checker pattern is unavailable.");
			}
			return p;
		}, b = () => {
			let e = i.value;
			if (!e) return;
			let t = e.getContext("2d");
			if (!t) throw Error("Canvas 2D context is unavailable.");
			t.clearRect(0, 0, gh, gh), t.fillStyle = y(t), t.fillRect(0, 0, gh, gh), t.save(), t.translate(gh / 2, gh / 2), t.translate(c.value.x, c.value.y), t.scale(o.value, o.value), t.drawImage(a, -d / 2, -f / 2, d, f), t.restore(), t.fillStyle = "rgba(0, 0, 0, 0.6)", t.beginPath(), t.rect(0, 0, gh, gh), t.arc(gh / 2, gh / 2, _h / 2, 0, Math.PI * 2, !0), t.fill(), t.strokeStyle = "#fff", t.lineWidth = 2, t.beginPath(), t.arc(gh / 2, gh / 2, _h / 2, 0, Math.PI * 2), t.stroke();
		}, x = () => {
			a.src = n.imageUrl, a.onload = () => {
				d = a.naturalWidth, f = a.naturalHeight;
				let e = _h / d, t = _h / f;
				s.value = Math.max(e, t), o.value = s.value, c.value = {
					x: 0,
					y: 0
				}, b();
			};
		};
		jn(() => n.imageUrl, x), wr(() => {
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
			let t = e.deltaY < 0 ? 1 + xh : 1 / (1 + xh);
			_(o.value * t);
		}, k = (e) => {
			_(Number(e.target.value));
		}, A = () => {
			let e = document.createElement("canvas");
			e.width = vh, e.height = vh;
			let t = e.getContext("2d");
			if (!t) throw Error("Canvas 2D context is unavailable.");
			t.save(), t.translate(e.width / 2, e.height / 2);
			let n = e.width / _h;
			t.translate(c.value.x * n, c.value.y * n), t.scale(o.value * n, o.value * n), t.drawImage(a, -d / 2, -f / 2, d, f), t.restore(), r("crop", e.toDataURL("image/png"));
		};
		return (e, t) => (G(), aa(Gn, { to: "body" }, [q("div", lh, [q("div", {
			class: "cropper-overlay",
			onClick: t[0] ||= (e) => r("cancel")
		}), q("div", {
			class: "cropper-modal ttce-theme-root",
			"data-ttce-appearance": n.appearanceMode
		}, [
			q("header", dh, [q("h3", null, P(n.i18n.t("settings.uploadIcon")), 1), q("button", {
				class: "btn-close",
				onClick: t[1] ||= (e) => r("cancel")
			}, "×")]),
			q("div", fh, [q("canvas", {
				ref_key: "canvasRef",
				ref: i,
				width: gh,
				height: gh,
				onPointerdown: E,
				onPointermove: D,
				onPointerup: O,
				onPointercancel: O,
				onWheel: hs(ee, ["prevent"])
			}, null, 544)]),
			q("div", ph, [
				t[3] ||= q("span", { class: "icon" }, "🔍-", -1),
				q("input", {
					type: "range",
					min: s.value,
					max: m.value,
					step: "0.01",
					value: o.value,
					class: "scale-slider",
					onInput: k
				}, null, 40, mh),
				t[4] ||= q("span", { class: "icon" }, "🔍+", -1)
			]),
			q("footer", hh, [q("button", {
				class: "btn-cancel",
				onClick: t[2] ||= (e) => r("cancel")
			}, P(n.i18n.t("common.close")), 1), q("button", {
				class: "btn-confirm",
				onClick: A
			}, P(n.i18n.t("common.apply")), 1)])
		], 8, uh)])]));
	}
}), [["__scopeId", "data-v-ca8f9252"]]), Ch = { class: "settings-pane" }, wh = { class: "settings-header" }, Th = { class: "settings-title" }, Eh = { class: "settings-description" }, Dh = { class: "settings-card settings-card-master" }, Oh = { class: "settings-card-copy" }, kh = ["checked"], Ah = { class: "settings-group" }, jh = { class: "settings-group-header" }, Mh = { class: "settings-card appearance-card" }, Nh = { class: "settings-card-copy" }, Ph = ["aria-label"], Fh = ["onClick"], Ih = { class: "settings-card appearance-card" }, Lh = { class: "settings-card-copy" }, Rh = { class: "custom-icon-actions appearance-toggle" }, zh = {
	key: 0,
	class: "settings-card"
}, Bh = { class: "settings-card-copy" }, Vh = ["checked"], Hh = { class: "settings-groups" }, Uh = { class: "settings-group-header" }, Wh = { class: "settings-list" }, Gh = { class: "settings-card-copy" }, Kh = ["checked", "onChange"], qh = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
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
		})).filter((e) => e.features.length > 0)), l = Z(() => Mm.map((e) => ({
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
		}, p = /* @__PURE__ */ z(null), m = /* @__PURE__ */ z(!1), h = /* @__PURE__ */ z(""), g = (e) => {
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
		return (e, t) => (G(), K("div", Ch, [
			q("div", wh, [q("h2", Th, P(n.title), 1), q("p", Eh, P(n.description), 1)]),
			q("label", Dh, [q("div", Oh, [q("strong", null, P(i.value("settings.enableRuntime")), 1), q("span", null, P(i.value("settings.enableRuntimeDesc")), 1)]), q("input", {
				type: "checkbox",
				class: "settings-toggle",
				checked: n.extensionEnabled,
				onChange: u
			}, null, 40, kh)]),
			q("section", Ah, [
				q("header", jh, [q("h3", null, P(i.value("settings.appearance")), 1)]),
				q("div", Mh, [q("div", Nh, [q("strong", null, P(i.value("settings.appearance")), 1), q("span", null, P(i.value("settings.appearanceDesc")), 1)]), q("div", {
					class: "appearance-toggle",
					role: "group",
					"aria-label": i.value("settings.appearance")
				}, [(G(!0), K(W, null, H(l.value, (e) => (G(), K("button", {
					key: e.value,
					type: "button",
					class: N(["appearance-option", { active: n.appearanceMode === e.value }]),
					onClick: (t) => d(e.value)
				}, P(i.value(e.labelKey)), 11, Fh))), 128))], 8, Ph)]),
				q("div", Ih, [q("div", Lh, [q("strong", null, P(i.value("settings.customIcon")), 1), q("span", null, P(i.value("settings.customIconDesc")), 1)]), q("div", Rh, [
					q("button", {
						type: "button",
						class: "appearance-option active",
						onClick: b
					}, P(i.value("settings.uploadIcon")), 1),
					n.customBubbleIcon ? (G(), K("button", {
						key: 0,
						type: "button",
						class: "appearance-option",
						onClick: x
					}, P(i.value("settings.removeIcon")), 1)) : Y("", !0),
					q("input", {
						type: "file",
						ref_key: "fileInputRef",
						ref: p,
						accept: "image/*",
						style: { display: "none" },
						onChange: g
					}, null, 544)
				])]),
				n.customBubbleIcon ? (G(), K("label", zh, [q("div", Bh, [q("strong", null, P(i.value("settings.transparentBg")), 1), q("span", null, P(i.value("settings.transparentBgDesc")), 1)]), q("input", {
					type: "checkbox",
					class: "settings-toggle",
					checked: n.customBubbleBgTransparent,
					onChange: y
				}, null, 40, Vh)])) : Y("", !0)
			]),
			q("div", Hh, [(G(!0), K(W, null, H(c.value, (e) => (G(), K("section", {
				key: e.area,
				class: "settings-group"
			}, [q("header", Uh, [q("h3", null, P(e.label), 1), q("span", null, P(i.value("settings.featureCount", { n: e.features.length })), 1)]), q("div", Wh, [(G(!0), K(W, null, H(e.features, (e) => (G(), K("label", {
				key: e.id,
				class: "settings-card"
			}, [q("div", Gh, [q("strong", null, P(i.value(e.titleKey)), 1), q("span", null, P(i.value(e.descriptionKey)), 1)]), q("input", {
				type: "checkbox",
				class: "settings-toggle",
				checked: e.enabled,
				onChange: (t) => f(e.id, t)
			}, null, 40, Kh)]))), 128))])]))), 128))]),
			m.value ? (G(), aa(Sh, {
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
			])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-724d1fff"]]), Jh = { class: "inline-drawer wide100p ttce-settings-drawer" }, Yh = { class: "inline-drawer-content" }, Xh = ["data-ttce-appearance"], Zh = /* @__PURE__ */ Us(/* @__PURE__ */ lr({
	__name: "ExtensionsPagePanel",
	props: {
		settings: {},
		features: {},
		setFeatureEnabled: { type: Function }
	},
	setup(e) {
		let t = e, n = Hm(), r = n.t.bind(n), i = Z(() => t.features.map((e) => ({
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
		return (e, u) => (G(), K("div", Jh, [u[1] ||= q("div", { class: "inline-drawer-toggle inline-drawer-header" }, [q("div", { class: "ttce-settings-header" }, [q("i", { class: "fa-solid fa-code" }), q("b", null, "TauriTavern Creator Extension")]), q("div", { class: "inline-drawer-icon fa-solid fa-circle-chevron-down down" })], -1), q("div", Yh, [q("div", {
			class: "ttce-theme-root ttce-settings-surface",
			"data-ttce-appearance": t.settings.state.appearanceMode
		}, [J(qh, {
			title: B(r)("settings.title"),
			description: B(r)("settings.description"),
			"extension-enabled": t.settings.state.enabled,
			"appearance-mode": t.settings.state.appearanceMode,
			"custom-bubble-icon": t.settings.state.customBubbleIcon,
			"custom-bubble-bg-transparent": t.settings.state.customBubbleBgTransparent,
			features: i.value,
			i18n: B(n),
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
		])], 8, Xh)])]));
	}
}), [["__scopeId", "data-v-cb9fd26e"]]), Qh = "tauritavern-creator-extension-root", $h = "tauritavern-creator-extension-settings-root", eg = "ttce-theme-root", tg = null, ng = null, rg = null, ig = null, ag = null, og = null, sg = null, cg = null, lg = [], ug = null, dg = Promise.resolve();
function fg() {
	return document.readyState === "loading" ? new Promise((e) => {
		document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
	}) : Promise.resolve();
}
function pg(e, t, n) {
	document.getElementById(e)?.remove();
	let r = document.createElement("div");
	return r.id = e, r.className = n, t.appendChild(r), r;
}
function mg() {
	return document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
}
function hg() {
	!ng || !sg || (ng.dataset.ttceAppearance = sg.state.appearanceMode);
}
async function gg() {
	if (tg || !og || !sg || !sg.state.enabled) return;
	let e = await Xm(og, {
		settings: sg,
		i18n: cg
	});
	if (!sg.state.enabled) {
		try {
			await e.registry.deactivateAllFeatures();
		} finally {
			await e.layout.dispose();
		}
		return;
	}
	ag = e, ng = pg(Qh, document.body, eg), hg(), tg = xs(Xs), tg.provide(ws, e), tg.provide(Um, e.i18n), tg.mount(ng);
}
async function _g() {
	let e = ag;
	if (ag = null, e) try {
		await e.registry.deactivateAllFeatures();
	} finally {
		await e.layout.dispose();
	}
	tg?.unmount(), tg = null, ng?.remove(), ng = null;
}
async function vg() {
	if (sg) {
		if (sg.state.enabled) {
			await gg(), hg();
			return;
		}
		await _g();
	}
}
function yg() {
	return dg = dg.catch((e) => {
		console.error("[TauriTavern Creator Extension] Runtime lifecycle sync failed.", e);
	}).then(() => vg()), dg;
}
function bg() {
	if (rg || !sg) return;
	let e = mg();
	if (!e) {
		console.warn("[TauriTavern Creator Extension] Extensions settings container is unavailable.");
		return;
	}
	ig = pg($h, e, "extension_container");
	let t = cg ?? Hm();
	rg = xs(Zh, {
		settings: sg,
		features: lg,
		setFeatureEnabled: async (e, t) => {
			if (ag) {
				await ag.registry.setFeatureEnabled(e, t);
				return;
			}
			sg?.setFeatureEnabled(e, t);
		}
	}), rg.provide(Um, t), rg.mount(ig);
}
function xg() {
	rg?.unmount(), rg = null, ig?.remove(), ig = null;
}
function Sg() {
	ug?.(), ug = null, dg.finally(() => {
		_g(), xg();
	});
}
async function Cg() {
	await fg(), await Qm();
	let e = Zm();
	if (!e) {
		console.error("[TauriTavern Creator Extension] Host API is unavailable.");
		return;
	}
	og = ch(e), sg = Rm(), cg = Hm(), lg = km(og), bg(), ug = sg.subscribe(() => {
		yg();
	}), await yg(), window.addEventListener("pagehide", Sg, { once: !0 });
}
Cg();
//#endregion

//# sourceMappingURL=index.js.map