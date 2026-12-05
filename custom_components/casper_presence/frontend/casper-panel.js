// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, s = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: c, defineProperty: l, getOwnPropertyDescriptor: u, getOwnPropertyNames: d, getOwnPropertySymbols: f, getPrototypeOf: p } = Object, m = globalThis, h = m.trustedTypes, g = h ? h.emptyScript : "", _ = m.reactiveElementPolyfillSupport, v = (e, t) => e, y = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? g : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, b = (e, t) => !c(e, t), x = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	useDefault: !1,
	hasChanged: b
};
Symbol.metadata ??= Symbol("metadata"), m.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var S = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = x) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && l(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = u(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? x;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = p(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...d(e), ...f(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(s(e));
		} else e !== void 0 && t.push(s(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return o(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? y : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? y : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? b)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[v("elementProperties")] = /* @__PURE__ */ new Map(), S[v("finalized")] = /* @__PURE__ */ new Map(), _?.({ ReactiveElement: S }), (m.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var C = globalThis, ee = (e) => e, te = C.trustedTypes, w = te ? te.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ne = "$lit$", T = `lit$${Math.random().toFixed(9).slice(2)}$`, re = "?" + T, ie = `<${re}>`, E = document, ae = () => E.createComment(""), oe = (e) => e === null || typeof e != "object" && typeof e != "function", se = Array.isArray, ce = (e) => se(e) || typeof e?.[Symbol.iterator] == "function", le = "[ 	\n\f\r]", ue = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, fe = />/g, pe = RegExp(`>|${le}(?:([^\\s"'>=/]+)(${le}*=${le}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), me = /'/g, he = /"/g, ge = /^(?:script|style|textarea|title)$/i, _e = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), ve = Symbol.for("lit-noChange"), D = Symbol.for("lit-nothing"), ye = /* @__PURE__ */ new WeakMap(), be = E.createTreeWalker(E, 129);
function xe(e, t) {
	if (!se(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return w === void 0 ? t : w.createHTML(t);
}
var Se = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ue;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === ue ? c[1] === "!--" ? o = de : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = pe) : (ge.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = pe) : o = fe : o === pe ? c[0] === ">" ? (o = i ?? ue, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? pe : c[3] === "\"" ? he : me) : o === he || o === me ? o = pe : o === de || o === fe ? o = ue : (o = pe, i = void 0);
		let d = o === pe && e[t + 1].startsWith("/>") ? " " : "";
		a += o === ue ? n + ie : l >= 0 ? (r.push(s), n.slice(0, l) + ne + n.slice(l) + T + d) : n + T + (l === -2 ? t : d);
	}
	return [xe(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Ce = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Se(t, n);
		if (this.el = e.createElement(l, r), be.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = be.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ne)) {
					let t = u[o++], n = i.getAttribute(e).split(T), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Oe : r[1] === "?" ? ke : r[1] === "@" ? Ae : De
					}), i.removeAttribute(e);
				} else e.startsWith(T) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ge.test(i.tagName)) {
					let e = i.textContent.split(T), t = e.length - 1;
					if (t > 0) {
						i.textContent = te ? te.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], ae()), be.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], ae());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === re) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(T, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += T.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = E.createElement("template");
		return n.innerHTML = e, n;
	}
};
function we(e, t, n = e, r) {
	if (t === ve) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = oe(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = we(e, i._$AS(e, t.values), i, r)), t;
}
var Te = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? E).importNode(t, !0);
		be.currentNode = r;
		let i = be.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new Ee(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new je(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = be.nextNode(), a++);
		}
		return be.currentNode = E, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, Ee = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = D, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = we(this, e, t), oe(e) ? e === D || e == null || e === "" ? (this._$AH !== D && this._$AR(), this._$AH = D) : e !== this._$AH && e !== ve && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ce(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== D && oe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ce.createElement(xe(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Te(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ye.get(e.strings);
		return t === void 0 && ye.set(e.strings, t = new Ce(e)), t;
	}
	k(t) {
		se(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(ae()), this.O(ae()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ee(e).nextSibling;
			ee(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, De = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = D, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = D;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = we(this, e, t, 0), a = !oe(e) || e !== this._$AH && e !== ve, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = we(this, r[n + o], t, o), s === ve && (s = this._$AH[o]), a ||= !oe(s) || s !== this._$AH[o], s === D ? e = D : e !== D && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === D ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Oe = class extends De {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === D ? void 0 : e;
	}
}, ke = class extends De {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== D);
	}
}, Ae = class extends De {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = we(this, e, t, 0) ?? D) === ve) return;
		let n = this._$AH, r = e === D && n !== D || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== D && (n === D || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, je = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		we(this, e);
	}
};
(0, C.litHtmlPolyfillSupport)?.(Ce, Ee), (C.litHtmlVersions ??= []).push("3.3.3");
var Me = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new Ee(t.insertBefore(ae(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Ne = globalThis, Pe = class extends S {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Me(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return ve;
	}
};
Pe._$litElement$ = !0, Pe.finalized = !0, Ne.litElementHydrateSupport?.({ LitElement: Pe }), (0, Ne.litElementPolyfillSupport)?.({ LitElement: Pe }), (Ne.litElementVersions ??= []).push("4.2.2");
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Fe(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var O = {}, Ie = [], Le = () => {}, Re = () => !1, ze = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Be = (e) => e.startsWith("onUpdate:"), k = Object.assign, Ve = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, He = Object.prototype.hasOwnProperty, A = (e, t) => He.call(e, t), j = Array.isArray, Ue = (e) => Ye(e) === "[object Map]", We = (e) => Ye(e) === "[object Set]", Ge = (e) => Ye(e) === "[object Date]", M = (e) => typeof e == "function", N = (e) => typeof e == "string", Ke = (e) => typeof e == "symbol", P = (e) => typeof e == "object" && !!e, qe = (e) => (P(e) || M(e)) && M(e.then) && M(e.catch), Je = Object.prototype.toString, Ye = (e) => Je.call(e), Xe = (e) => Ye(e).slice(8, -1), Ze = (e) => Ye(e) === "[object Object]", Qe = (e) => N(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, $e = /* @__PURE__ */ Fe(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), et = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, tt = /-\w/g, nt = /* @__PURE__ */ et((e) => e.replace(tt, (e) => e.slice(1).toUpperCase())), rt = /\B([A-Z])/g, it = /* @__PURE__ */ et((e) => e.replace(rt, "-$1").toLowerCase()), at = /* @__PURE__ */ et((e) => e.charAt(0).toUpperCase() + e.slice(1)), ot = /* @__PURE__ */ et((e) => e ? `on${at(e)}` : ""), st = (e, t) => !Object.is(e, t), ct = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, lt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ut = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, dt, ft = () => dt ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function pt(e) {
	if (j(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = N(r) ? _t(r) : pt(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (N(e) || P(e)) return e;
}
var mt = /;(?![^(]*\))/g, ht = /:([^]+)/, gt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function _t(e) {
	let t = {};
	return e.replace(gt, (e) => e.startsWith("/*") ? "" : e).split(mt).forEach((e) => {
		if (e) {
			let n = e.split(ht);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function vt(e) {
	let t = "";
	if (N(e)) t = e;
	else if (j(e)) for (let n = 0; n < e.length; n++) {
		let r = vt(e[n]);
		r && (t += r + " ");
	}
	else if (P(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var yt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", bt = /* @__PURE__ */ Fe(yt);
yt + "";
function xt(e) {
	return !!e || e === "";
}
function St(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Et(e[i], t[i], n);
	return r;
}
function Ct(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Et(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function wt(e, t, n) {
	let r = Ue(e), i = Ue(t);
	if (r || i || (r = We(e), i = We(t), r || i)) return r && i ? Ct(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !Et(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function Tt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Et(e, t, n) {
	if (e === t) return !0;
	let r = Ge(e), i = Ge(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Ke(e), i = Ke(t), r || i ? e === t : (r = j(e), i = j(t), r || i ? r && i ? Tt(e, t, n, St) : !1 : (r = P(e), i = P(t), r || i ? !r || !i ? !1 : Tt(e, t, n, wt) : String(e) === String(t))));
}
function Dt(e, t) {
	return e.findIndex((e) => Et(e, t));
}
var Ot = (e) => !!(e && e.__v_isRef === !0), F = (e) => N(e) ? e : e == null ? "" : j(e) || P(e) && (e.toString === Je || !M(e.toString)) ? Ot(e) ? F(e.value) : JSON.stringify(e, kt, 2) : String(e), kt = (e, t) => Ot(t) ? kt(e, t.value) : Ue(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[At(t, r) + " =>"] = n, e), {}) } : We(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => At(e)) } : Ke(t) ? At(t) : P(t) && !j(t) && !Ze(t) ? String(t) : t, At = (e, t = "") => Ke(e) ? `Symbol(${e.description ?? t})` : e, I, jt = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && I && (I.active ? (this.parent = I, this.index = (I.scopes || (I.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = I;
			try {
				return I = this, e();
			} finally {
				I = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = I, I = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (I === this) I = this.prevScope;
			else {
				let e = I;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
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
function Mt(e) {
	return new jt(e);
}
function Nt() {
	return I;
}
function Pt(e, t = !1) {
	I && (I.active ? I.cleanups.push(e) : e());
}
var L, Ft = /* @__PURE__ */ new WeakSet(), It = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, I && (I.active ? I.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ft.has(this) && (Ft.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Bt(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, $t(this), Ut(this);
		let e = L, t = Yt;
		L = this, Yt = !0;
		try {
			return this.fn();
		} finally {
			Wt(this), L = e, Yt = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) qt(e);
			this.deps = this.depsTail = void 0, $t(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ft.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Gt(this) && this.run();
	}
	get dirty() {
		return Gt(this);
	}
}, Lt = 0, Rt, zt;
function Bt(e, t = !1) {
	e.flags |= 8, t ? (e.next = zt, zt = e) : (e.next = Rt, Rt = e);
}
function Vt() {
	Lt++;
}
function Ht() {
	if (--Lt > 0) return;
	if (zt) {
		let e = zt;
		for (zt = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Rt;) {
		let t = Rt;
		for (Rt = void 0; t;) {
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
function Ut(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Wt(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), qt(r), Jt(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Gt(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Kt(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Kt(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === en) || (e.globalVersion = en, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Gt(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = L, r = Yt;
	L = e, Yt = !0;
	try {
		Ut(e);
		let n = e.fn(e._value);
		(t.version === 0 || st(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		L = n, Yt = r, Wt(e), e.flags &= -3;
	}
}
function qt(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) qt(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Jt(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Yt = !0, Xt = [];
function Zt() {
	Xt.push(Yt), Yt = !1;
}
function Qt() {
	let e = Xt.pop();
	Yt = e === void 0 || e;
}
function $t(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = L;
		L = void 0;
		try {
			t();
		} finally {
			L = e;
		}
	}
}
var en = 0, tn = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, nn = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!L || !Yt || L === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== L) t = this.activeLink = new tn(L, this), L.deps ? (t.prevDep = L.depsTail, L.depsTail.nextDep = t, L.depsTail = t) : L.deps = L.depsTail = t, rn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = L.depsTail, t.nextDep = void 0, L.depsTail.nextDep = t, L.depsTail = t, L.deps === t && (L.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, en++, this.notify(e);
	}
	notify(e) {
		Vt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ht();
		}
	}
};
function rn(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) rn(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var an = /* @__PURE__ */ new WeakMap(), on = /* @__PURE__ */ Symbol(""), sn = /* @__PURE__ */ Symbol(""), cn = /* @__PURE__ */ Symbol("");
function ln(e, t, n) {
	if (Yt && L) {
		let t = an.get(e);
		t || an.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new nn()), r.map = t, r.key = n), r.track();
	}
}
function un(e, t, n, r, i, a) {
	let o = an.get(e);
	if (!o) {
		en++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Vt(), t === "clear") o.forEach(s);
	else {
		let i = j(e), a = i && Qe(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === cn || !Ke(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(cn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(on)), Ue(e) && s(o.get(sn)));
				break;
			case "delete":
				i || (s(o.get(on)), Ue(e) && s(o.get(sn)));
				break;
			case "set": Ue(e) && s(o.get(on));
		}
	}
	Ht();
}
function dn(e) {
	let t = /* @__PURE__ */ R(e);
	return t === e || (ln(t, "iterate", cn), /* @__PURE__ */ Zn(e)) ? t : /* @__PURE__ */ Xn(e) ? /* @__PURE__ */ Yn(e) ? t.map((e) => tr(er(e))) : t.map(tr) : t.map(er);
}
function fn(e) {
	return ln(e = /* @__PURE__ */ R(e), "iterate", cn), e;
}
function pn(e, t) {
	return /* @__PURE__ */ Xn(e) ? tr(/* @__PURE__ */ Yn(e) ? er(t) : t) : er(t);
}
var mn = {
	__proto__: null,
	[Symbol.iterator]() {
		return hn(this, Symbol.iterator, (e) => pn(this, e));
	},
	concat(...e) {
		return dn(this).concat(...e.map((e) => j(e) ? dn(e) : e));
	},
	entries() {
		return hn(this, "entries", (e) => (e[1] = pn(this, e[1]), e));
	},
	every(e, t) {
		return vn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return vn(this, "filter", e, t, (e) => e.map((e) => pn(this, e)), arguments);
	},
	find(e, t) {
		return vn(this, "find", e, t, (e) => pn(this, e), arguments);
	},
	findIndex(e, t) {
		return vn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return vn(this, "findLast", e, t, (e) => pn(this, e), arguments);
	},
	findLastIndex(e, t) {
		return vn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return vn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return bn(this, "includes", e);
	},
	indexOf(...e) {
		return bn(this, "indexOf", e);
	},
	join(e) {
		return dn(this).join(e);
	},
	lastIndexOf(...e) {
		return bn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return vn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return xn(this, "pop");
	},
	push(...e) {
		return xn(this, "push", e);
	},
	reduce(e, ...t) {
		return yn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return yn(this, "reduceRight", e, t);
	},
	shift() {
		return xn(this, "shift");
	},
	some(e, t) {
		return vn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return xn(this, "splice", e);
	},
	toReversed() {
		return dn(this).toReversed();
	},
	toSorted(e) {
		return dn(this).toSorted(e);
	},
	toSpliced(...e) {
		return dn(this).toSpliced(...e);
	},
	unshift(...e) {
		return xn(this, "unshift", e);
	},
	values() {
		return hn(this, "values", (e) => pn(this, e));
	}
};
function hn(e, t, n) {
	let r = fn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ Zn(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => gn(a.next(), n), i !== _n[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => gn(a._next(), n);
	}
	return a;
}
function gn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var _n = Array.prototype;
function vn(e, t, n, r, i, a) {
	let o = fn(e), s = o !== e && !/* @__PURE__ */ Zn(e), c = o[t];
	if (c !== _n[t]) {
		let t = c.apply(e, a);
		return s ? er(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, pn(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function yn(e, t, n, r) {
	let i = fn(e), a = i !== e && !/* @__PURE__ */ Zn(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = pn(e, t)), n.call(this, t, pn(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? pn(e, c) : c;
}
function bn(e, t, n) {
	let r = /* @__PURE__ */ R(e);
	ln(r, "iterate", cn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Qn(n[0]) ? (n[0] = /* @__PURE__ */ R(n[0]), r[t](...n)) : i;
}
function xn(e, t, n = []) {
	Zt(), Vt();
	let r = (/* @__PURE__ */ R(e))[t].apply(e, n);
	return Ht(), Qt(), r;
}
var Sn = /* @__PURE__ */ Fe("__proto__,__v_isRef,__isVue"), Cn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ke));
function wn(e) {
	Ke(e) || (e = String(e));
	let t = /* @__PURE__ */ R(this);
	return ln(t, "has", e), t.hasOwnProperty(e);
}
var Tn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Un : Hn : i ? Vn : Bn).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = j(e);
		if (!r) {
			let e;
			if (a && (e = mn[t])) return e;
			if (t === "hasOwnProperty") return wn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ nr(e) ? e : n);
		if ((Ke(t) ? Cn.has(t) : Sn(t)) || (r || ln(e, "get", t), i)) return o;
		if (/* @__PURE__ */ nr(o)) {
			let e = a && Qe(t) ? o : o.value;
			return r && P(e) ? /* @__PURE__ */ qn(e) : e;
		}
		return P(o) ? r ? /* @__PURE__ */ qn(o) : /* @__PURE__ */ Gn(o) : o;
	}
}, En = class extends Tn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = j(e) && Qe(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Xn(i);
			if (!/* @__PURE__ */ Zn(n) && !/* @__PURE__ */ Xn(n) && (i = /* @__PURE__ */ R(i), n = /* @__PURE__ */ R(n)), !a && /* @__PURE__ */ nr(i) && !/* @__PURE__ */ nr(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : A(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ nr(e) ? e : r);
		return e === /* @__PURE__ */ R(r) && s && (o ? st(n, i) && un(e, "set", t, n, i) : un(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = A(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && un(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Ke(t) && Cn.has(t) || ln(e, "has", t), n;
	}
	ownKeys(e) {
		return ln(e, "iterate", j(e) ? "length" : on), Reflect.ownKeys(e);
	}
}, Dn = class extends Tn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, On = /* @__PURE__ */ new En(), kn = /* @__PURE__ */ new Dn(), An = /* @__PURE__ */ new En(!0), jn = (e) => e, Mn = (e) => Reflect.getPrototypeOf(e);
function Nn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ R(i), o = Ue(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? jn : t ? tr : er;
		return !t && ln(a, "iterate", c ? sn : on), k(Object.create(l), { next() {
			let { value: e, done: t } = l.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [u(e[0]), u(e[1])] : u(e),
				done: t
			};
		} });
	};
}
function Pn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Fn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ R(r), a = /* @__PURE__ */ R(n);
			e || (st(n, a) && ln(i, "get", n), ln(i, "get", a));
			let { has: o } = Mn(i), s = t ? jn : e ? tr : er;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && ln(/* @__PURE__ */ R(t), "iterate", on), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ R(n), i = /* @__PURE__ */ R(t);
			return e || (st(t, i) && ln(r, "has", t), ln(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ R(a), s = t ? jn : e ? tr : er;
			return !e && ln(o, "iterate", on), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return k(n, e ? {
		add: Pn("add"),
		set: Pn("set"),
		delete: Pn("delete"),
		clear: Pn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ R(this), r = Mn(n), i = /* @__PURE__ */ R(e), a = !t && !/* @__PURE__ */ Zn(e) && !/* @__PURE__ */ Xn(e) ? i : e;
			return r.has.call(n, a) || st(e, a) && r.has.call(n, e) || st(i, a) && r.has.call(n, i) || (n.add(a), un(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ Zn(n) || /* @__PURE__ */ Xn(n) || (n = /* @__PURE__ */ R(n));
			let r = /* @__PURE__ */ R(this), { has: i, get: a } = Mn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ R(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? st(n, s) && un(r, "set", e, n, s) : un(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ R(this), { has: n, get: r } = Mn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ R(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && un(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ R(this), t = e.size !== 0, n = e.clear();
			return t && un(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Nn(r, e, t);
	}), n;
}
function In(e, t) {
	let n = Fn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(A(n, i) && i in r ? n : r, i, a);
}
var Ln = { get: /* @__PURE__ */ In(!1, !1) }, Rn = { get: /* @__PURE__ */ In(!1, !0) }, zn = { get: /* @__PURE__ */ In(!0, !1) }, Bn = /* @__PURE__ */ new WeakMap(), Vn = /* @__PURE__ */ new WeakMap(), Hn = /* @__PURE__ */ new WeakMap(), Un = /* @__PURE__ */ new WeakMap();
function Wn(e) {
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
// @__NO_SIDE_EFFECTS__
function Gn(e) {
	return /* @__PURE__ */ Xn(e) ? e : Jn(e, !1, On, Ln, Bn);
}
// @__NO_SIDE_EFFECTS__
function Kn(e) {
	return Jn(e, !1, An, Rn, Vn);
}
// @__NO_SIDE_EFFECTS__
function qn(e) {
	return Jn(e, !0, kn, zn, Hn);
}
function Jn(e, t, n, r, i) {
	if (!P(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Wn(Xe(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Yn(e) {
	return /* @__PURE__ */ Xn(e) ? /* @__PURE__ */ Yn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Xn(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Qn(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function R(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ R(t) : e;
}
function $n(e) {
	return !A(e, "__v_skip") && Object.isExtensible(e) && lt(e, "__v_skip", !0), e;
}
var er = (e) => P(e) ? /* @__PURE__ */ Gn(e) : e, tr = (e) => P(e) ? /* @__PURE__ */ qn(e) : e;
// @__NO_SIDE_EFFECTS__
function nr(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function rr(e) {
	return ar(e, !1);
}
// @__NO_SIDE_EFFECTS__
function ir(e) {
	return ar(e, !0);
}
function ar(e, t) {
	return /* @__PURE__ */ nr(e) ? e : new or(e, t);
}
var or = class {
	constructor(e, t) {
		this.dep = new nn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ R(e), this._value = t ? e : er(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Zn(e) || /* @__PURE__ */ Xn(e);
		e = n ? e : /* @__PURE__ */ R(e), st(e, t) && (this._rawValue = e, this._value = n ? e : er(e), this.dep.trigger());
	}
};
function z(e) {
	return /* @__PURE__ */ nr(e) ? e.value : e;
}
var sr = {
	get: (e, t, n) => t === "__v_raw" ? e : z(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ nr(i) && !/* @__PURE__ */ nr(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function cr(e) {
	return /* @__PURE__ */ Yn(e) ? e : new Proxy(e, sr);
}
var lr = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new nn(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function ur(e) {
	return new lr(e);
}
var dr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new nn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = en - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && L !== this) return Bt(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Kt(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function fr(e, t, n = !1) {
	let r, i;
	return M(e) ? r = e : (r = e.get, i = e.set), new dr(r, i, n);
}
var pr = {}, mr = /* @__PURE__ */ new WeakMap(), hr = void 0;
function gr(e, t = !1, n = hr) {
	if (n) {
		let t = mr.get(n);
		t || mr.set(n, t = []), t.push(e);
	}
}
function _r(e, t, n = O) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ Zn(e) || i === !1 || i === 0 ? vr(e, 1) : vr(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ nr(e) ? (d = () => e.value, m = /* @__PURE__ */ Zn(e)) : /* @__PURE__ */ Yn(e) ? (d = () => l(e), m = !0) : j(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ Yn(e) || /* @__PURE__ */ Zn(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ nr(e)) return e.value;
		if (/* @__PURE__ */ Yn(e)) return l(e);
		if (M(e)) return c ? c(e, 2) : e();
	})) : d = M(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			Zt();
			try {
				f();
			} finally {
				Qt();
			}
		}
		let t = hr;
		hr = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			hr = t;
		}
	} : Le, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => vr(e(), t);
	}
	let g = Nt(), _ = () => {
		u.stop(), g && g.active && Ve(g.effects, u);
	};
	if (a && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				_();
			}
		};
	}
	let v = h ? Array(e.length).fill(pr) : pr, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => st(e, v[t])) : st(n, v))) {
					let e = hr;
					Zt();
					try {
						f && f(), hr = u;
						let e = [
							n,
							v === pr ? void 0 : h && v[0] === pr ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						hr = e, Qt();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new It(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => gr(e, !1, u), f = u.onStop = () => {
		let e = mr.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			mr.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function vr(e, t = 1e400, n) {
	if (t <= 0 || !P(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ nr(e)) vr(e.value, t, n);
	else if (j(e)) for (let r = 0; r < e.length; r++) vr(e[r], t, n);
	else if (We(e) || Ue(e)) e.forEach((e) => {
		vr(e, t, n);
	});
	else if (Ze(e)) {
		for (let r in e) vr(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && vr(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function yr(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		xr(e, t, n);
	}
}
function br(e, t, n, r) {
	if (M(e)) {
		let i = yr(e, t, n, r);
		return i && qe(i) && i.catch((e) => {
			xr(e, t, n, void 0, !0);
		}), i;
	}
	if (j(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(br(e[a], t, n, r));
		return i;
	}
}
function xr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || O;
	if (t) {
		let r = t.parent, a = t.proxy, s = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!i || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, a, s) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			Zt(), yr(o, null, 10, [
				e,
				a,
				s
			]), Qt();
			return;
		}
	}
	Sr(e, n, a, r, s);
}
function Sr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Cr = [], wr = -1, Tr = [], Er = null, Dr = 0, Or = /* @__PURE__ */ Promise.resolve(), kr = null;
function Ar(e) {
	let t = kr || Or;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function jr(e) {
	let t = wr + 1, n = Cr.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Cr[r], a = zr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Mr(e) {
	if (!(e.flags & 1)) {
		let t = zr(e), n = Cr[Cr.length - 1];
		!n || !(e.flags & 2) && t >= zr(n) ? Cr.push(e) : Cr.splice(jr(t), 0, e), e.flags |= 1, Nr();
	}
}
function Nr() {
	kr ||= Or.then(Br);
}
function Pr(e) {
	if (!j(e)) Er && e.id === -1 ? Er.splice(Dr + 1, 0, e) : e.flags & 1 || (Tr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Tr.push(e[t]);
	Nr();
}
function Fr(e, t, n, r = wr + 1) {
	for (; r < Cr.length; r++) {
		let n = Cr[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			Cr.splice(r, 1), r = e ? r - 1 : wr, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Ir(e, t, n = 0) {
	if (Tr.length) {
		let e = Tr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Tr.length; i++) {
				let a = Tr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Tr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => zr(e) - zr(t));
		if (Tr.length = r, Er) {
			for (let e = 0; e < i.length; e++) Er.push(i[e]);
			return;
		}
		for (Er = i, Dr = 0; Dr < Er.length; Dr++) {
			let e = Er[Dr];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Er = null, Dr = 0;
	}
}
var Lr = !1;
function Rr(e, t) {
	if (Lr) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Tr);
	e(), Lr = !0;
	try {
		Fr(void 0, t), Ir(void 0, n, t);
	} finally {
		Lr = !1;
	}
}
var zr = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Br(e) {
	try {
		for (wr = 0; wr < Cr.length; wr++) {
			let e = Cr[wr];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), yr(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; wr < Cr.length; wr++) {
			let e = Cr[wr];
			e && (e.flags &= -2);
		}
		wr = -1, Cr.length = 0, Ir(e), kr = null, (Cr.length || Tr.length) && Br(e);
	}
}
var Vr = null, Hr = null;
function Ur(e) {
	let t = Vr;
	return Vr = e, Hr = e && e.type.__scopeId || null, t;
}
function Wr(e, t = Vr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && so(-1);
		let i = Ur(t), a = ro.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = ro.length; e > a; e--) ao();
			Ur(i), r._d && so(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Gr(e, t) {
	if (Vr === null) return e;
	let n = Go(Vr), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = O] = t[e];
		i && (M(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && vr(a), r.push({
			dir: i,
			instance: n,
			value: a,
			oldValue: void 0,
			arg: o,
			modifiers: s
		}));
	}
	return e;
}
function Kr(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let s = 0; s < a.length; s++) {
		let c = a[s];
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = k({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (Zt(), br(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), Qt());
	}
}
function qr(e, t) {
	if (Ao) {
		let n = Ao.provides, r = Ao.parent && Ao.parent.provides;
		r === n && (n = Ao.provides = Object.create(r)), n[e] = t;
	}
}
function Jr(e, t, n = !1) {
	let r = jo();
	if (r || sa) {
		let i = sa ? sa._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && M(t) ? t.call(r && r.proxy) : t;
	}
}
var Yr = /* @__PURE__ */ Symbol.for("v-scx"), Xr = () => Jr(Yr);
function Zr(e, t) {
	return $r(e, null, { flush: "sync" });
}
function Qr(e, t, n) {
	return $r(e, t, n);
}
function $r(e, t, n = O) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = k({}, n), c = t && r || !t && a !== "post", l;
	if (Lo) {
		if (a === "sync") {
			let e = Xr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = Le, e.resume = Le, e.pause = Le, e;
		}
	}
	let u = Ao;
	s.call = (e, t, n) => br(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, Ba(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Mr(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = _r(e, t, s);
	return Lo && (l ? l.push(f) : c && f()), f;
}
function ei(e, t, n) {
	let r = this.proxy, i = N(e) ? e.includes(".") ? ti(r, e) : () => r[e] : e.bind(r, r), a;
	M(t) ? a = t : (a = t.handler, n = t);
	let o = Po(this), s = $r(i, a.bind(r), n);
	return o(), s;
}
function ti(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var ni = /* @__PURE__ */ Symbol("_vte"), ri = (e) => e.__isTeleport, ii = /* @__PURE__ */ Symbol("_leaveCb");
function ai(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== to) {
			t = n;
			break;
		}
	}
	return t;
}
function oi(e) {
	if (!gi(e)) return ri(e.type) && e.children ? ai(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && M(n.default)) return n.default();
	}
}
function si(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		si(ri(n.type) && oi(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && si(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === B && j(e.children)) {
		let n = ha(e.children, !1);
		n && si(n, t);
	}
}
function ci(e) {
	if (e.component) return ci(e.component.subTree);
	if (e.type === B) {
		let t = j(e.children) && ha(e.children, !1);
		return t ? ci(t) : void 0;
	}
	if (e.type !== to) return e;
}
// @__NO_SIDE_EFFECTS__
function li(e, t) {
	return M(e) ? /* @__PURE__ */ k({ name: e.name }, t, { setup: e }) : e;
}
function ui(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function di(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var fi = /* @__PURE__ */ new WeakMap();
function pi(e, t, n, r, i = !1) {
	if (j(e)) {
		e.forEach((e, a) => pi(e, t && (j(t) ? t[a] : t), n, r, i));
		return;
	}
	if (hi(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && pi(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Go(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === O ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ R(d), p = d === O ? Re : (e) => !di(u, e) && A(f, e), m = (e, t) => !(t && di(u, t));
	if (l != null && l !== c) {
		if (mi(t), N(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ nr(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (M(c)) yr(c, s, 12, [o, u]);
	else {
		let t = N(c), r = /* @__PURE__ */ nr(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) j(n) && Ve(n, a);
					else if (j(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), fi.delete(e);
				};
				t.id = -1, fi.set(e, t), Ba(t, n);
			} else mi(e), s();
		}
	}
}
function mi(e) {
	let t = fi.get(e);
	t && (t.flags |= 8, fi.delete(e));
}
ft().requestIdleCallback, ft().cancelIdleCallback;
var hi = (e) => !!e.type.__asyncLoader, gi = (e) => e.type.__isKeepAlive;
function _i(e, t) {
	yi(e, "a", t);
}
function vi(e, t) {
	yi(e, "da", t);
}
function yi(e, t, n = Ao) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (xi(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) gi(e.parent.vnode) && bi(r, t, n, e), e = e.parent;
	}
}
function bi(e, t, n, r) {
	let i = xi(t, e, r, !0), a = xi("um", () => Ve(r[t], i), n);
	a.flags = 16;
}
function xi(e, t, n = Ao, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Zt();
			let i = Po(n), a = br(t, n, e, r);
			return i(), Qt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Si = (e) => (t, n = Ao) => {
	Lo && e !== "sp" || xi(e, (...e) => t(...e), n);
}, Ci = Si("bm"), wi = Si("m"), Ti = Si("bu"), Ei = Si("u"), Di = Si("bum"), Oi = Si("um"), ki = Si("sp"), Ai = Si("rtg"), ji = Si("rtc");
function Mi(e, t = Ao) {
	xi("ec", e, t);
}
var Ni = /* @__PURE__ */ Symbol.for("v-ndc");
function Pi(e, t, n, r) {
	let i, a = n && n[r], o = j(e);
	if (o || N(e)) {
		let n = o && /* @__PURE__ */ Yn(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Zn(e), s = /* @__PURE__ */ Xn(e), e = fn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? tr(er(e[n])) : er(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (P(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function Fi(e, t, n, r, i, a) {
	if (n ??= {}, Vr.ce || Vr.parent && hi(Vr.parent) && Vr.parent.ce) {
		let e = a != null && n.key == null ? k({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), V(), lo(B, null, [ho("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let s = ro.length;
	V();
	let c;
	try {
		let i = o && Ii(o(n)), s = n.key || a || i && i.key;
		c = lo(B, { key: (s && !Ke(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = ro.length; e > s; e--) ao();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
}
function Ii(e) {
	return e.some((e) => !uo(e) || !(e.type === to || e.type === B && !Ii(e.children))) ? e : null;
}
var Li = (e) => e ? Io(e) ? Go(e) : Li(e.parent) : null, Ri = /* @__PURE__ */ k(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Li(e.parent),
	$root: (e) => Li(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Ji(e),
	$forceUpdate: (e) => e.f ||= () => {
		Mr(e.update);
	},
	$nextTick: (e) => e.n ||= Ar.bind(e.proxy),
	$watch: (e) => ei.bind(e)
}), zi = (e, t) => e !== O && !e.__isScriptSetup && A(e, t), Bi = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: a, accessCache: o, type: s, appContext: c } = e;
		if (t[0] !== "$") {
			let e = o[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return a[t];
			}
			else if (zi(r, t)) return o[t] = 1, r[t];
			else if (i !== O && A(i, t)) return o[t] = 2, i[t];
			else if (A(a, t)) return o[t] = 3, a[t];
			else if (n !== O && A(n, t)) return o[t] = 4, n[t];
			else Ui && (o[t] = 0);
		}
		let l = Ri[t], u, d;
		if (l) return t === "$attrs" && ln(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== O && A(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, A(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return zi(i, t) ? (i[t] = n, !0) : r !== O && A(r, t) ? (r[t] = n, !0) : A(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== O && s[0] !== "$" && A(e, s) || zi(t, s) || A(a, s) || A(r, s) || A(Ri, s) || A(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? A(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Vi(e) {
	return j(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Hi(e, t) {
	return !e || !t ? e || t : j(e) && j(t) ? e.concat(t) : k({}, Vi(e), Vi(t));
}
var Ui = !0;
function Wi(e) {
	let t = Ji(e), n = e.proxy, r = e.ctx;
	Ui = !1, t.beforeCreate && Ki(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: S, renderTriggered: C, errorCaptured: ee, serverPrefetch: te, expose: w, inheritAttrs: ne, components: T, directives: re, filters: ie } = t;
	if (l && Gi(l, r, null), o) for (let e in o) {
		let t = o[e];
		M(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		P(t) && (e.data = /* @__PURE__ */ Gn(t));
	}
	if (Ui = !0, a) for (let e in a) {
		let t = a[e], i = qo({
			get: M(t) ? t.bind(n, n) : M(t.get) ? t.get.bind(n, n) : Le,
			set: !M(t) && M(t.set) ? t.set.bind(n) : Le
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) qi(s[e], r, n, e);
	if (c) {
		let e = M(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			qr(t, e[t]);
		});
	}
	u && Ki(u, e, "c");
	function E(e, t) {
		j(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (E(Ci, d), E(wi, f), E(Ti, p), E(Ei, m), E(_i, h), E(vi, g), E(Mi, ee), E(ji, S), E(Ai, C), E(Di, v), E(Oi, b), E(ki, te), j(w)) {
		if (w.length) {
			let t = e.exposed ||= {};
			w.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	x && e.render === Le && (e.render = x), ne != null && (e.inheritAttrs = ne), T && (e.components = T), re && (e.directives = re), te && ui(e);
}
function Gi(e, t, n = Le) {
	j(e) && (e = $i(e));
	for (let n in e) {
		let r = e[n], i;
		i = P(r) ? "default" in r ? Jr(r.from || n, r.default, !0) : Jr(r.from || n) : Jr(r), /* @__PURE__ */ nr(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Ki(e, t, n) {
	br(j(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function qi(e, t, n, r) {
	let i = r.includes(".") ? ti(n, r) : () => n[r];
	if (N(e)) {
		let n = t[e];
		M(n) && Qr(i, n);
	} else if (M(e)) Qr(i, e.bind(n));
	else if (P(e)) {
		if (j(e)) e.forEach((e) => qi(e, t, n, r));
		else {
			let r = M(e.handler) ? e.handler.bind(n) : t[e.handler];
			M(r) && Qr(i, r, e);
		}
	}
}
function Ji(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Yi(c, e, o, !0)), Yi(c, t, o)), P(t) && a.set(t, c), c;
}
function Yi(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Yi(e, a, n, !0), i && i.forEach((t) => Yi(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Xi[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Xi = {
	data: Zi,
	props: na,
	emits: na,
	methods: ta,
	computed: ta,
	beforeCreate: ea,
	created: ea,
	beforeMount: ea,
	mounted: ea,
	beforeUpdate: ea,
	updated: ea,
	beforeDestroy: ea,
	beforeUnmount: ea,
	destroyed: ea,
	unmounted: ea,
	activated: ea,
	deactivated: ea,
	errorCaptured: ea,
	serverPrefetch: ea,
	components: ta,
	directives: ta,
	watch: ra,
	provide: Zi,
	inject: Qi
};
function Zi(e, t) {
	return t ? e ? function() {
		return k(M(e) ? e.call(this, this) : e, M(t) ? t.call(this, this) : t);
	} : t : e;
}
function Qi(e, t) {
	return ta($i(e), $i(t));
}
function $i(e) {
	if (j(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function ea(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ta(e, t) {
	return e ? k(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function na(e, t) {
	return e ? j(e) && j(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : k(/* @__PURE__ */ Object.create(null), Vi(e), Vi(t ?? {})) : t;
}
function ra(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = k(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = ea(e[r], t[r]);
	return n;
}
function ia() {
	return {
		app: null,
		config: {
			isNativeTag: Re,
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
var aa = 0;
function oa(e, t) {
	return function(n, r = null) {
		M(n) || (n = k({}, n)), r != null && !P(r) && (r = null);
		let i = ia(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: aa++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Yo,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && M(e.install) ? (a.add(e), e.install(c, ...t)) : M(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || ho(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Go(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (br(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = sa;
				sa = c;
				try {
					return e();
				} finally {
					sa = t;
				}
			}
		};
		return c;
	};
}
var sa = null;
function ca(e, t, n = O) {
	let r = jo(), i = nt(t), a = it(t), o = la(e, i), s = ur((o, s) => {
		let c, l = O, u;
		return Zr(() => {
			let t = e[i];
			st(c, t) && (c = t, s());
		}), {
			get() {
				return o(), n.get ? n.get(c) : c;
			},
			set(e) {
				let o = n.set ? n.set(e) : e;
				if (!st(o, c) && !(l !== O && st(e, l))) return;
				let d = r.vnode.props, f = !!(d && (t in d || i in d || a in d) && (`onUpdate:${t}` in d || `onUpdate:${i}` in d || `onUpdate:${a}` in d));
				f || (c = e, s()), r.emit(`update:${t}`, o), st(e, l) && (st(e, o) && !st(o, u) || f && l !== O && !st(o, c)) && s(), l = e, u = o;
			}
		};
	});
	return s[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? o || O : s,
				done: !1
			} : { done: !0 };
		} };
	}, s;
}
var la = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${nt(t)}Modifiers`] || e[`${it(t)}Modifiers`];
function ua(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || O, i = n, a = t.startsWith("update:"), o = a && la(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => N(e) ? e.trim() : e)), o.number && (i = i.map(ut)));
	let s, c = r[s = ot(t)] || r[s = ot(nt(t))];
	!c && a && (c = r[s = ot(it(t))]), c && br(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, br(l, e, 6, i);
	}
}
var da = /* @__PURE__ */ new WeakMap();
function fa(e, t, n = !1) {
	let r = n ? da : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!M(e)) {
		let r = (e) => {
			let n = fa(e, t, !0);
			n && (s = !0, k(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (P(e) && r.set(e, null), null) : (j(a) ? a.forEach((e) => o[e] = null) : k(o, a), P(e) && r.set(e, o), o);
}
function pa(e, t) {
	return !e || !ze(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), A(e, t[0].toLowerCase() + t.slice(1)) || A(e, it(t)) || A(e, t));
}
function ma(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Ur(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = xo(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = xo(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : ga(s);
		}
	} catch (t) {
		ro.length = 0, xr(t, e, 1), _ = ho(to);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(Be) && (v = _a(v, a)), y = vo(y, v, !1, !0));
	}
	return n.dirs && (y = vo(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && si(ri(y.type) && oi(y) || y, n.transition), _ = y, Ur(g), _;
}
function ha(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (uo(r)) {
			if (r.type !== to || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ga = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || ze(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, _a = (e, t) => {
	let n = {};
	for (let r in e) Be(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function va(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ya(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ba(o, r, n) && !pa(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ya(r, o, l) : !!o;
	return !1;
}
function ya(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!A(e, a) || ba(t, e, a) && !pa(n, a)) return !0;
	}
	return !1;
}
function ba(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && P(r) && P(i) ? !Et(r, i) : r !== i;
}
function xa({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Sa = {}, Ca = () => Object.create(Sa), wa = (e) => Object.getPrototypeOf(e) === Sa;
function Ta(e, t, n, r = !1) {
	let i = {}, a = Ca();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Da(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Kn(i) : e.type.props ? i : a, e.attrs = a;
}
function Ea(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ R(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (pa(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (A(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = nt(o);
						i[t] = Oa(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Da(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (A(t, a) || (r = it(a)) !== a && A(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Oa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && A(t, e) || (delete a[e], l = !0);
	}
	l && un(e.attrs, "set", "");
}
function Da(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if ($e(c)) continue;
		let l = t[c], u;
		i && A(i, u = nt(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : pa(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ R(n), r = s || O;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Oa(i, t, s, r[s], e, !A(r, s));
		}
	}
	return o;
}
function Oa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = A(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && M(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Po(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === it(n)) && (r = !0));
	}
	return r;
}
var ka = /* @__PURE__ */ new WeakMap();
function Aa(e, t, n = !1) {
	let r = n ? ka : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!M(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Aa(e, t, !0);
			k(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return P(e) && r.set(e, Ie), Ie;
	if (j(a)) for (let e = 0; e < a.length; e++) {
		let t = nt(a[e]);
		ja(t) && (o[t] = O);
	}
	else if (a) for (let e in a) {
		let t = nt(e);
		if (ja(t)) {
			let n = a[e], r = o[t] = j(n) || M(n) ? { type: n } : k({}, n), i = r.type, c = !1, l = !0;
			if (j(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = M(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = M(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || A(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return P(e) && r.set(e, l), l;
}
function ja(e) {
	return e[0] !== "$" && !$e(e);
}
var Ma = (e) => e === "_" || e === "_ctx" || e === "$stable", Na = (e) => j(e) ? e.map(xo) : [xo(e)], Pa = (e, t, n) => {
	if (t._n) return t;
	let r = Wr((...e) => Na(t(...e)), n);
	return r._c = !1, r;
}, Fa = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ma(n)) continue;
		let i = e[n];
		if (M(i)) t[n] = Pa(n, i, r);
		else if (i != null) {
			let e = Na(i);
			t[n] = () => e;
		}
	}
}, Ia = (e, t) => {
	let n = Na(t);
	e.slots.default = () => n;
}, La = (e, t, n) => {
	for (let r in t) (n || !Ma(r)) && (e[r] = t[r]);
}, Ra = (e, t, n) => {
	let r = e.slots = Ca();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (La(r, t, n), n && lt(r, "_", e, !0)) : Fa(t, r);
	} else t && Ia(e, t);
}, za = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = O;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : La(i, t, n) : (a = !t.$stable, Fa(t, i)), o = t;
	} else t && (Ia(e, t), o = { default: 1 });
	if (a) for (let e in i) !Ma(e) && o[e] == null && delete i[e];
}, Ba = $a;
function Va(e) {
	return Ha(e);
}
function Ha(e, t) {
	let n = ft();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = Le, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !fo(e, t) && (r = ge(e), de(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Ie && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case eo:
				g(e, t, n, r);
				break;
			case to:
				_(e, t, n, r);
				break;
			case no:
				e ?? v(t, n, r, o);
				break;
			case B:
				T(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? re(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ve);
		}
		u != null && i ? pi(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && pi(e.ref, null, a, e, !0);
	}, g = (e, t, n, i) => {
		if (e == null) r(t.el = s(t.children), n, i);
		else {
			let n = t.el = e.el;
			t.children !== e.children && l(n, t.children);
		}
	}, _ = (e, t, n, i) => {
		e == null ? r(t.el = c(t.children || ""), n, i) : t.el = e.el;
	}, v = (e, t, n, r) => {
		[e.el, e.anchor] = m(e.children, t, n, r, e.el, e.anchor);
	}, y = ({ el: e, anchor: t }, n, i) => {
		let a;
		for (; e && e !== t;) a = f(e), r(e, n, i), e = a;
		r(t, n, i);
	}, b = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, x = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) S(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), te(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, S = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ee(e.children, f, null, i, s, Ua(e, c), l, d), _ && Kr(e, null, i, "created"), C(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !$e(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && To(p, i, e);
		}
		_ && Kr(e, null, i, "beforeMount");
		let v = Ga(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[Qa] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && Ba(() => {
			try {
				p && To(p, i, e), v && g.enter(f), _ && Kr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, C = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Za(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				C(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ee = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? So(e[l]) : xo(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, te = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || O, m = t.props || O, h;
		if (n && Wa(n, !1), (h = m.onVnodeBeforeUpdate) && To(h, n, t, e), f && Kr(t, e, n, "beforeUpdate"), n && Wa(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? w(e.dynamicChildren, d, c, n, r, Ua(t, i), o) : s || se(e, t, c, null, n, r, Ua(t, i), o, !1), l > 0) {
			if (l & 16) ne(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && ne(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && Ba(() => {
			h && To(h, n, t, e), f && Kr(t, e, n, "updated");
		}, r);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Xa(c), f = u && (c.type === B || !fo(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, ne = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== O) for (let o in t) !$e(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if ($e(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, T = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ee(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Ka(e, t, !0)) : se(e, t, n, f, a, o, c, l, u);
	}, re = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ie(t, n, r, i, a, o, c) : E(e, t, c);
	}, ie = (e, t, n, r, i, a, o) => {
		let s = e.component = ko(e, r, i);
		if (gi(e) && (s.ctx.renderer = ve), Ro(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ae, o, a), !e.el) {
				let r = s.subTree = ho(to);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ae(s, e, t, n, i, a, o);
	}, E = (e, t, n) => {
		let r = t.component = e.component;
		if (va(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, oe(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ae = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Ja(e);
					if (n) {
						t && (t.el = c.el, oe(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? Ba(t, i) : l());
							};
							t.flags = 48, Ba(t, i);
						});
						return;
					}
				}
				let u = t, f;
				Wa(e, !1), t ? (t.el = c.el, oe(e, t, o)) : t = c, n && ct(n), (f = t.props && t.props.onVnodeBeforeUpdate) && To(f, s, t, c), Wa(e, !0);
				let p = ma(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || Xa(m)), ge(m), e, i, a), t.el = p.el, u === null && xa(e, p.el), r && Ba(r, i), (f = t.props && t.props.onVnodeUpdated) && Ba(() => To(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = hi(t);
				if (Wa(e, !1), l && ct(l), !m && (o = c && c.onVnodeBeforeMount) && To(o, d, t), Wa(e, !0), s && ye) {
					let t = () => {
						e.subTree = ma(e), ye(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ma(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Ba(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Ba(() => To(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && hi(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Ba(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new It(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Mr(u), Wa(e, !0), l();
	}, oe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ea(e, t.props, r, n), za(e, t.children, n), Zt(), Fr(e), Qt();
	}, se = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				le(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				ce(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && he(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? le(l, f, n, r, i, a, o, s, c) : he(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ee(f, n, r, i, a, o, s, c));
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		e ||= Ie, t ||= Ie;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? So(t[f]) : xo(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? he(e, i, a, !0, !1, d) : ee(t, n, r, i, a, o, s, c, d);
	}, le = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? So(t[l]) : xo(t[l]);
			if (fo(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? So(t[f]) : xo(t[f]);
			if (fo(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? So(t[l]) : xo(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) de(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? So(t[l]) : xo(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, S = Array(y);
			for (l = 0; l < y; l++) S[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					de(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && fo(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? de(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let C = b ? qa(S) : Ie;
			for (_ = C.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Xa(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== C[_] ? ue(d, n, p, 2) : _--);
			}
		}
	}, ue = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ue(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, ve);
		else if (c === B) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ue(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === no) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[ii] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), Ba(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[ii];
					s._isLeaving && s[ii](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, de = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Zt(), pi(s, null, n, e, !0), Qt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !hi(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && To(_, t, e), u & 6) me(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Kr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ve, r) : l && !l.hasOnce && (a !== B || d > 0 && d & 64) ? he(l, t, n, !1, !0) : (a === B && d & 384 || !i && u & 16) && he(c, t, n), r && fe(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Ba(() => {
			_ && To(_, t, e), h && Kr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, fe = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === B;
		if (o && !a) {
			pe(n, r);
			return;
		}
		if (t === no) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? ci(e) : e, c = () => {
			o ? d(n) && pe(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, pe = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, me = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ya(c), Ya(l), r && ct(r), i.stop(), a ? (a.flags |= 8, de(o, e, t, n)) : o && (o.transition = e.vnode.transition, de(o, e, t, n)), s && Ba(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, Ba(u, t);
	}, he = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) de(e[o], t, n, r, i);
	}, ge = (e) => {
		if (e.shapeFlag & 6) return ge(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[ni];
		return n ? f(n) : t;
	}, _e = (e, t, n) => {
		Rr(() => {
			e == null ? t._vnode && de(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Oo());
	}, ve = {
		p: h,
		um: de,
		m: ue,
		r: fe,
		mt: ie,
		mc: ee,
		pc: se,
		pbc: w,
		n: ge,
		o: e
	}, D, ye;
	return t && ([D, ye] = t(ve)), {
		render: _e,
		hydrate: D,
		createApp: oa(_e, D)
	};
}
function Ua({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Wa({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ga(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ka(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (j(r) && j(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = So(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Ka(t, a)), a.type === eo && (a.patchFlag === -1 && (a = i[e] = So(a)), a.el = t.el), a.type === to && !a.el && (a.el = t.el);
	}
}
function qa(e) {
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
function Ja(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Ja(t);
}
function Ya(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Xa(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Xa(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Xa(n.activeBranch) : null;
}
var Za = (e) => e.__isSuspense, Qa = /* @__PURE__ */ Symbol("_deferredEnter");
function $a(e, t) {
	t && t.pendingBranch ? j(e) ? t.effects.push(...e) : t.effects.push(e) : Pr(e);
}
var B = /* @__PURE__ */ Symbol.for("v-fgt"), eo = /* @__PURE__ */ Symbol.for("v-txt"), to = /* @__PURE__ */ Symbol.for("v-cmt"), no = /* @__PURE__ */ Symbol.for("v-stc"), ro = [], io = null;
function V(e = !1) {
	ro.push(io = e ? null : []);
}
function ao() {
	ro.pop(), io = ro[ro.length - 1] || null;
}
var oo = 1;
function so(e, t = !1) {
	oo += e, e < 0 && io && t && (io.hasOnce = !0);
}
function co(e) {
	return e.dynamicChildren = oo > 0 ? io || Ie : null, ao(), oo > 0 && io && io.push(e), e;
}
function H(e, t, n, r, i, a) {
	return co(U(e, t, n, r, i, a, !0));
}
function lo(e, t, n, r, i) {
	return co(ho(e, t, n, r, i, !0));
}
function uo(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function fo(e, t) {
	return e.type === t.type && e.key === t.key;
}
var po = ({ key: e }) => e ?? null, mo = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : N(e) || /* @__PURE__ */ nr(e) || M(e) ? {
	i: Vr,
	r: e,
	k: t,
	f: !!n
} : e);
function U(e, t = null, n = null, r = 0, i = null, a = e === B ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && po(t),
		ref: t && mo(t),
		scopeId: Hr,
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
		ctx: Vr
	};
	return s ? (Co(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= N(n) ? 8 : 16), oo > 0 && !o && io && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && io.push(c), c;
}
var ho = go;
function go(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Ni || (e = to), uo(e)) {
		let r = vo(e, t, !0);
		return n && Co(r, n), oo > 0 && !a && io && (r.shapeFlag & 6 ? io[io.indexOf(e)] = r : io.push(r)), r.patchFlag = -2, r;
	}
	if (Ko(e) && (e = e.__vccOpts), t) {
		t = _o(t);
		let { class: e, style: n } = t;
		e && !N(e) && (t.class = vt(e)), P(n) && (/* @__PURE__ */ Qn(n) && !j(n) && (n = k({}, n)), t.style = pt(n));
	}
	let o = N(e) ? 1 : Za(e) ? 128 : ri(e) ? 64 : P(e) ? 4 : M(e) ? 2 : 0;
	return U(e, t, n, r, i, o, a, !0);
}
function _o(e) {
	return e ? /* @__PURE__ */ Qn(e) ? k({}, e) : wa(e) ? k({}, e[Ho] || e) : e : null;
}
function vo(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? wo(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && po(l),
		ref: t && t.ref ? n && a ? j(a) ? a.concat(mo(t)) : [a, mo(t)] : mo(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== B ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && vo(e.ssContent),
		ssFallback: e.ssFallback && vo(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && si(u, c.clone(u)), u;
}
function yo(e = " ", t = 0) {
	return ho(eo, null, e, t);
}
function bo(e = "", t = !1) {
	return t ? (V(), lo(to, null, e)) : ho(to, null, e);
}
function xo(e) {
	return e == null || typeof e == "boolean" ? ho(to) : j(e) ? ho(B, null, e.slice()) : uo(e) ? So(e) : ho(eo, null, String(e));
}
function So(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : vo(e);
}
function Co(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (j(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Co(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !wa(t) ? t._ctx = Vr : r === 3 && Vr && (Vr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (M(t)) {
		if (r & 65) {
			Co(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Vr
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [yo(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function wo(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = vt([t.class, r.class]));
		else if (e === "style") t.style = pt([t.style, r.style]);
		else if (ze(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(j(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !Be(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function To(e, t, n, r = null) {
	br(e, t, 7, [n, r]);
}
var Eo = /* @__PURE__ */ ia(), Do = 0;
function Oo() {
	return Do;
}
function ko(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Eo, a = {
		uid: Do++,
		vnode: e,
		type: r,
		parent: t,
		appContext: i,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new jt(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(i.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Aa(r, i),
		emitsOptions: fa(r, i),
		emit: null,
		emitted: null,
		propsDefaults: O,
		inheritAttrs: r.inheritAttrs,
		ctx: O,
		data: O,
		props: O,
		attrs: O,
		slots: O,
		refs: O,
		setupState: O,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = ua.bind(null, a), e.ce && e.ce(a), a;
}
var Ao = null, jo = () => Ao || Vr, Mo, No;
{
	let e = ft(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Mo = t("__VUE_INSTANCE_SETTERS__", (e) => Ao = e), No = t("__VUE_SSR_SETTERS__", (e) => Lo = e);
}
var Po = (e) => {
	let t = Ao;
	return Mo(e), e.scope.on(), () => {
		e.scope.off(), Mo(t);
	};
}, Fo = () => {
	Ao && Ao.scope.off(), Mo(null);
};
function Io(e) {
	return e.vnode.shapeFlag & 4;
}
var Lo = !1;
function Ro(e, t = !1, n = !1) {
	t && No(t);
	let { props: r, children: i } = e.vnode, a = Io(e);
	Ta(e, r, a, t), Ra(e, i, n || t);
	let o = a ? zo(e, t) : void 0;
	return t && No(!1), o;
}
function zo(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Bi);
	let { setup: r } = n;
	if (r) {
		Zt();
		let n = e.setupContext = r.length > 1 ? Wo(e) : null, i = Po(e), a = yr(r, e, 0, [e.props, n]), o = qe(a);
		if (Qt(), i(), (o || e.sp) && !hi(e) && ui(e), o) {
			if (a.then(Fo, Fo), t) return a.then((n) => {
				No(!0);
				try {
					Bo(e, n, t);
				} finally {
					No(!1);
				}
			}).catch((t) => {
				xr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Bo(e, a, t);
	} else Vo(e, t);
}
function Bo(e, t, n) {
	M(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : P(t) && (e.setupState = cr(t)), Vo(e, n);
}
function Vo(e, t, n) {
	let r = e.type;
	e.render ||= r.render || Le;
	{
		let t = Po(e);
		Zt();
		try {
			Wi(e);
		} finally {
			Qt(), t();
		}
	}
}
var Ho = /* @__PURE__ */ Symbol(), Uo = { get(e, t) {
	return ln(e, "get", ""), t === Ho ? e : e[t];
} };
function Wo(e) {
	return {
		attrs: new Proxy(e.attrs, Uo),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Go(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(cr($n(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ri) return Ri[n](e);
		},
		has(e, t) {
			return t in e || t in Ri;
		}
	}) : e.proxy;
}
function Ko(e) {
	return M(e) && "__vccOpts" in e;
}
var qo = (e, t) => /* @__PURE__ */ fr(e, t, Lo);
function Jo(e, t, n) {
	try {
		so(-1);
		let r = arguments.length;
		return r === 2 ? P(t) && !j(t) ? uo(t) ? ho(e, null, [t]) : ho(e, t) : ho(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && uo(n) && (n = [n]), ho(e, t, n));
	} finally {
		so(1);
	}
}
var Yo = "3.5.45", Xo = void 0, Zo = typeof window < "u" && window.trustedTypes;
if (Zo) try {
	Xo = /* @__PURE__ */ Zo.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Qo = Xo ? (e) => Xo.createHTML(e) : (e) => e, $o = "http://www.w3.org/2000/svg", es = "http://www.w3.org/1998/Math/MathML", ts = typeof document < "u" ? document : null, ns = ts && /* @__PURE__ */ ts.createElement("template"), rs = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ts.createElementNS($o, e) : t === "mathml" ? ts.createElementNS(es, e) : n ? ts.createElement(e, { is: n }) : ts.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ts.createTextNode(e),
	createComment: (e) => ts.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ts.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ns.innerHTML = Qo(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ns.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, is = /* @__PURE__ */ Symbol("_vtc");
function as(e, t, n) {
	let r = e[is];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var os = /* @__PURE__ */ Symbol("_vod"), ss = /* @__PURE__ */ Symbol("_vsh"), cs = /* @__PURE__ */ Symbol(""), ls = /(?:^|;)\s*display\s*:/;
function us(e, t, n) {
	let r = e.style, i = N(n), a = !1;
	if (n && !i) {
		if (t) {
			if (N(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? fs(r, t, "");
			}
			else for (let e in t) n[e] ?? fs(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? fs(r, i, "") : gs(e, i, !N(t) && t ? t[i] : void 0, o) || fs(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[cs];
			e && (n += ";" + e), r.cssText = n, a = ls.test(n);
		}
	} else t && e.removeAttribute("style");
	os in e && (i && t === n || (e[os] = a ? r.display : ""), e[ss] && (r.display = "none"));
}
var ds = /\s*!important$/;
function fs(e, t, n) {
	if (j(n)) n.forEach((n) => fs(e, t, n));
	else if (n ??= "", t.startsWith("--")) ds.test(n) ? e.setProperty(t, n.replace(ds, ""), "important") : e.setProperty(t, n);
	else {
		let r = hs(e, t);
		ds.test(n) ? e.setProperty(it(r), n.replace(ds, ""), "important") : e[r] = n;
	}
}
var ps = [
	"Webkit",
	"Moz",
	"ms"
], ms = {};
function hs(e, t) {
	let n = ms[t];
	if (n) return n;
	let r = nt(t);
	if (r !== "filter" && r in e) return ms[t] = r;
	r = at(r);
	for (let n = 0; n < ps.length; n++) {
		let i = ps[n] + r;
		if (i in e) return ms[t] = i;
	}
	return t;
}
function gs(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && N(r) && n === r;
}
var _s = "http://www.w3.org/1999/xlink";
function vs(e, t, n, r, i, a = bt(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(_s, t.slice(6, t.length)) : e.setAttributeNS(_s, t, n) : n == null || a && !xt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Ke(n) ? String(n) : n);
}
function ys(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Qo(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = xt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function bs(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function xs(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Ss = /* @__PURE__ */ Symbol("_vei");
function Cs(e, t, n, r, i = null) {
	let a = e[Ss] || (e[Ss] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Es(t);
		r ? bs(e, n, a[t] = As(r, i), s) : o && (xs(e, n, o, s), a[t] = void 0);
	}
}
var ws = /(Once|Passive|Capture)$/, Ts = /^on:?(?:Once|Passive|Capture)$/;
function Es(e) {
	let t, n;
	for (; (n = e.match(ws)) && !Ts.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : it(e.slice(2)), t];
}
var Ds = 0, Os = /* @__PURE__ */ Promise.resolve(), ks = () => Ds ||= (Os.then(() => Ds = 0), Date.now());
function As(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (j(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && br(e, t, 5, a);
			}
		} else br(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ks(), n;
}
var js = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ms = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? as(e, r, o) : t === "style" ? us(e, n, r) : ze(t) ? Be(t) || Cs(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ns(e, t, r, o)) ? (ys(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || vs(e, t, r, o, a, t !== "value")) : e._isVueCE && (Ps(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !N(r))) ? ys(e, nt(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), vs(e, t, r, o));
};
function Ns(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && js(t) && M(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return js(t) && N(n) ? !1 : t in e;
}
function Ps(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = nt(t);
	return Array.isArray(n) ? n.some((e) => nt(e) === r) : Object.keys(n).some((e) => nt(e) === r);
}
var Fs = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return j(t) ? (e) => ct(t, e) : t;
};
function Is(e) {
	e.target.composing = !0;
}
function Ls(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Rs = /* @__PURE__ */ Symbol("_assign"), zs = /* @__PURE__ */ Symbol("_initialValue");
function Bs(e, t, n) {
	return t && (e = e.trim()), n && (e = ut(e)), e;
}
var Vs = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[zs] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[zs] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Rs] = Fs(i);
		let a = r || i.props && i.props.type === "number";
		bs(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Rs](Bs(e.value, n, a));
		}), (n || a) && bs(e, "change", () => {
			e.value = Bs(e.value, n, a);
		}), t || (bs(e, "compositionstart", Is), bs(e, "compositionend", Ls), bs(e, "change", Ls));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[zs];
		delete e[zs], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Rs](Bs(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Rs] = Fs(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ut(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Hs = {
	deep: !0,
	created(e, t, n) {
		e[Rs] = Fs(n), bs(e, "change", () => {
			let t = e._modelValue, n = qs(e), r = e.checked, i = e[Rs];
			if (j(t)) {
				let e = Dt(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (We(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Js(e, r));
		});
	},
	mounted: Us,
	beforeUpdate(e, t, n) {
		e[Rs] = Fs(n), Us(e, t, n);
	}
};
function Us(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (j(t)) i = Dt(t, r.props.value) > -1;
	else if (We(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Et(t, Js(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Ws = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, bs(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ut(qs(e)) : qs(e)), r = e.multiple, i = r ? We(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? j(i) ? t.slice() : t : i];
			try {
				e[Rs](i);
			} finally {
				Ar(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[Rs] = Fs(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		Ks(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Rs] = Fs(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && Gs(t, r[1], r[0]) || Ks(e, t, n);
	}
};
function Gs(e, t, n) {
	if (!n || j(e)) return Et(e, t);
	if (We(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Ks(e, t, n = !1) {
	let r = e.multiple, i = j(t);
	if (!r || i || We(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = qs(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : Dt(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(ut(s));
			} else if (Et(qs(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function qs(e) {
	return "_value" in e ? e._value : e.value;
}
function Js(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Ys = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Xs = {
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
	exact: (e, t) => Ys.some((n) => e[`${n}Key`] && !t.includes(n))
}, Zs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Xs[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Qs = /* @__PURE__ */ k({ patchProp: Ms }, rs), $s;
function ec() {
	return $s ||= Va(Qs);
}
var tc = ((...e) => {
	let t = ec().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = rc(e);
		if (!r) return;
		let i = t._component;
		M(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, nc(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function nc(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function rc(e) {
	return N(e) ? document.querySelector(e) : e;
}
// node_modules/@intlify/shared/dist/shared.mjs
var ic = typeof window < "u", ac = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), oc = (e, t, n) => sc({
	l: e,
	k: t,
	s: n
}), sc = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), cc = (e) => typeof e == "number" && isFinite(e), lc = (e) => xc(e) === "[object Date]", uc = (e) => xc(e) === "[object RegExp]", dc = (e) => Z(e) && Object.keys(e).length === 0, W = Object.assign, fc = Object.create, G = (e = null) => fc(e), pc, mc = () => pc ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : G(), hc = Object.prototype.hasOwnProperty;
function gc(e, t) {
	return hc.call(e, t);
}
function _c(e, t) {
	let n = e[t];
	return gc(e, t) ? n : void 0;
}
function vc(e) {
	return gc(Object.prototype, e);
}
var K = Array.isArray, q = (e) => typeof e == "function", J = (e) => typeof e == "string", Y = (e) => typeof e == "boolean", X = (e) => typeof e == "object" && !!e, yc = (e) => X(e) && q(e.then) && q(e.catch), bc = Object.prototype.toString, xc = (e) => bc.call(e), Z = (e) => xc(e) === "[object Object]", Sc = (e) => e == null ? "" : K(e) || Z(e) && e.toString === bc ? JSON.stringify(e, null, 2) : String(e);
function Cc(e, t = "") {
	return e.reduce((e, n, r) => r === 0 ? e + n : e + t + n, "");
}
function wc(e, t) {
	typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function Tc(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Ec(e) {
	return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var Dc = /^javascript:/i, Oc = /^(?:href|xlink:href|src|action|formaction)$/i, kc = /&#(?:x([0-9a-f]+)|(\d+));?/gi, Ac = /&(?:Tab|NewLine);/g, jc = /&colon;?/gi, Mc = /[\u0000-\u0020\u007f-\u009f]/g, Nc = /^on\w/i, Pc = /^srcdoc$/i, Fc = /^(?:base|animate|set|script|plaintext)$/i, Ic = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Lc = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Rc = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, zc = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Bc(e, t, n) {
	let r = t || n;
	if (!r) return e;
	let i = Number.parseInt(r, t ? 16 : 10);
	return i <= 127 ? String.fromCharCode(i) : e;
}
function Vc(e) {
	let t = e.replace(kc, Bc).replace(Ac, "").replace(jc, ":").replace(Mc, "");
	return Dc.test(t);
}
function Hc(e) {
	let t = /url\s*\(/gi, n = "", r = 0, i;
	for (; (i = t.exec(e)) !== null;) {
		let a = i.index, o = t.lastIndex - 1, s = o + 1, c = 1, l = null;
		for (; s < e.length; s++) {
			let t = e[s];
			if (l) t === l && (l = null);
			else if (t === "\"" || t === "'") l = t;
			else if (t === "(") c++;
			else if (t === ")" && (c--, c === 0)) break;
		}
		if (c !== 0) break;
		let u = e.slice(o + 1, s).trim(), d = u.startsWith("\"") && u.endsWith("\"") || u.startsWith("'") && u.endsWith("'") ? u.slice(1, -1).trim() : u;
		n += e.slice(r, a), n += Vc(d) ? "url(about:blank)" : e.slice(a, s + 1), r = s + 1;
	}
	return n + e.slice(r);
}
function Uc(e, t) {
	return Oc.test(e) && Vc(t) ? "about:blank" : Ec(e.toLowerCase() === "style" ? Hc(t) : t);
}
function Wc(e) {
	return e.replace(/</g, "&lt;");
}
function Gc(e, t, n, r) {
	let i = e;
	if (Nc.test(e) ? (r.eventHandler = !0, i = `&#111;n${e.slice(2)}`) : Pc.test(e) && (r.srcdoc = !0, i = `&#115;${e.slice(1)}`), t === void 0) return i;
	let a = n || "";
	return `${i}=${a}${Uc(e, t)}${a}`;
}
var Kc = 0, qc = 1, Jc = 2, Yc = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Xc = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Zc = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Qc = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, $c = /^(?:foreignobject|desc|title)$/, el = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, tl = /^(?:mi|mo|mn|ms|mtext)$/, nl = /^(?:text\/html|application\/xhtml\+xml)$/i;
function rl(e) {
	return e.replace(/[A-Z]+/g, (e) => e.toLowerCase());
}
function il(e, t) {
	return !!e && e.namespace !== Kc && (!e.integration || tl.test(e.name) && (t === "mglyph" || t === "malignmark")) && (e.name !== "annotation-xml" || t !== "svg");
}
function al(e, t) {
	return Xc.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function ol(e, t, n) {
	let r = "";
	for (let i = e.length - 1; i >= t; i--) {
		let t = e[i];
		t.namespace === Kc && t.name === "form" ? n[t.part] = Wc(n[t.part]) : r += `</${t.name}>`;
	}
	return e.length = t, r;
}
function sl(e, t) {
	let n = e.length;
	for (; n > 0 && e[n - 1].namespace !== Kc && !e[n - 1].integration;) n--;
	return ol(e, n, t);
}
function cl(e, t, n, r, i) {
	let a = t.length + 1, o = "", s = e[e.length - 1];
	if (il(s, n)) {
		if (!al(n, r)) return i || e.push({
			name: n,
			namespace: s.namespace,
			integration: s.namespace === qc ? $c.test(n) : tl.test(n) || n === "annotation-xml" && nl.test((r.get("encoding") || "").replace(kc, Bc)),
			part: a
		}), o;
		o = sl(e, t);
	}
	if (Zc.test(n)) for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		if (r.namespace === Kc ? Qc.test(r.name) : r.integration) break;
		if (r.namespace === Kc && r.name === "p") {
			o += ol(e, n, t);
			break;
		}
	}
	if (!el.test(n)) return n === "svg" || n === "math" ? i || e.push({
		name: n,
		namespace: n === "svg" ? qc : Jc,
		integration: !1,
		part: a
	}) : Yc.test(n) || e.push({
		name: n,
		namespace: Kc,
		integration: !1,
		part: a
	}), o;
}
function ll(e, t, n) {
	let r = "";
	(n === "p" || n === "br") && (r = sl(e, t));
	let i = e.length - 1;
	for (; i >= 0 && e[i].namespace !== Kc && e[i].name !== n;) i--;
	if (!(i >= 0 && e[i].namespace !== Kc)) for (; i >= 0 && (e[i].namespace !== Kc || e[i].name !== n);) i--;
	return i < 0 ? n === "br" || n === "p" ? r : void 0 : (r += ol(e, i + 1, t), e.length = i, r);
}
function ul(e, t, n) {
	Lc.lastIndex = t;
	let r = Lc.exec(e);
	if (!r) return;
	let [, i, a] = r, o = r[0], s = /* @__PURE__ */ new Map(), c;
	for (Rc.lastIndex = Lc.lastIndex; c = Rc.exec(e);) {
		let [r, l, u, d, f, p, m, h] = c;
		if (u) {
			let n = Rc.lastIndex;
			return [
				i ? e.slice(t, n) : o + r,
				a,
				n,
				!i && l.endsWith("/"),
				s
			];
		}
		if (f && !m) break;
		if (!i) {
			let e = f ? p : h, t = rl(d);
			s.has(t) || s.set(t, e || ""), o += l + Gc(d, e, f, n);
		}
	}
	return [
		o,
		a,
		-1,
		!1,
		s
	];
}
function dl(e, t, n) {
	for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
		let t = ul(e, r, {});
		if (t && t[1].toLowerCase() === n.toLowerCase()) return t[2] === -1 ? -1 : r;
	}
	return -1;
}
function fl(e) {
	let t = {}, n = [], r = [], i = 0, a;
	for (; (a = e.indexOf("<", i)) !== -1;) {
		n.push(e.slice(i, a)), i = a + 1;
		let o = ul(e, a, t);
		if (o) {
			let [s, c, l, u, d] = o;
			if (l === -1) {
				t.unclosed = !0, n.push(Wc(e.slice(a))), i = e.length;
				break;
			}
			if (i = l, s[1] === "/") {
				let e = ll(r, n, rl(c));
				e === void 0 ? t.closed = !0 : (e && (t.closed = !0), n.push(e + s));
			} else if (Fc.test(c)) t.element = !0, n.push(Wc(s));
			else {
				let a = "";
				if (Ic.test(c)) {
					let r = dl(e, l, c);
					if (r === -1) {
						t.unclosed = !0, n.push(Wc(s));
						continue;
					}
					a = Wc(e.slice(l, r)), i = r;
				}
				let o = cl(r, n, rl(c), d, u);
				o === void 0 ? (t.closed = !0, n.push(Wc(s) + a)) : n.push(o, s + a);
			}
		} else zc.lastIndex = a, zc.test(e) ? (n.push(e.slice(a, zc.lastIndex)), i = zc.lastIndex) : (e.startsWith("<!--", a) && (t.unclosed = !0), n.push("&lt;"));
	}
	n.push(e.slice(i));
	for (let e = r.length - 1; e >= 0; e--) {
		let i = r[e];
		t.closed = !0, i.namespace === Kc && i.name === "form" ? n[i.part] = Wc(n[i.part]) : n.push(`</${i.name}>`);
	}
	return n.join("");
}
var pl = (e) => !X(e) || K(e);
function ml(e, t) {
	if (pl(e) || pl(t) || t === Object.prototype) throw Error("Invalid value");
	let n = [{
		src: e,
		des: t
	}];
	for (; n.length;) {
		let { src: e, des: t } = n.pop();
		Object.keys(e).forEach((r) => {
			if (r === "__proto__") return;
			let i = e[r];
			if (K(i)) {
				let e = [];
				e.length = i.length, t[r] = e, n.push({
					src: i,
					des: e
				});
			} else X(i) ? ((!X(t[r]) || K(t[r])) && (t[r] = G()), n.push({
				src: i,
				des: t[r]
			})) : t[r] = i;
		});
	}
}
// node_modules/@intlify/message-compiler/dist/message-compiler.mjs
function hl(e, t, n) {
	return {
		line: e,
		column: t,
		offset: n
	};
}
function gl(e, t, n) {
	let r = {
		start: e,
		end: t
	};
	return n != null && (r.source = n), r;
}
var Q = {
	EXPECTED_TOKEN: 1,
	INVALID_TOKEN_IN_PLACEHOLDER: 2,
	UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
	UNKNOWN_ESCAPE_SEQUENCE: 4,
	INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
	UNBALANCED_CLOSING_BRACE: 6,
	UNTERMINATED_CLOSING_BRACE: 7,
	EMPTY_PLACEHOLDER: 8,
	NOT_ALLOW_NEST_PLACEHOLDER: 9,
	INVALID_LINKED_FORMAT: 10,
	MUST_HAVE_MESSAGES_IN_PLURAL: 11,
	UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
	UNEXPECTED_EMPTY_LINKED_KEY: 13,
	UNEXPECTED_LEXICAL_ANALYSIS: 14,
	UNHANDLED_CODEGEN_NODE_TYPE: 15,
	UNHANDLED_MINIFIER_NODE_TYPE: 16
};
Q.EXPECTED_TOKEN, Q.INVALID_TOKEN_IN_PLACEHOLDER, Q.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, Q.UNKNOWN_ESCAPE_SEQUENCE, Q.INVALID_UNICODE_ESCAPE_SEQUENCE, Q.UNBALANCED_CLOSING_BRACE, Q.UNTERMINATED_CLOSING_BRACE, Q.EMPTY_PLACEHOLDER, Q.NOT_ALLOW_NEST_PLACEHOLDER, Q.INVALID_LINKED_FORMAT, Q.MUST_HAVE_MESSAGES_IN_PLURAL, Q.UNEXPECTED_EMPTY_LINKED_MODIFIER, Q.UNEXPECTED_EMPTY_LINKED_KEY, Q.UNEXPECTED_LEXICAL_ANALYSIS, Q.UNHANDLED_CODEGEN_NODE_TYPE, Q.UNHANDLED_MINIFIER_NODE_TYPE;
function _l(e, t, n = {}) {
	let { domain: r, messages: i, args: a } = n, o = SyntaxError(String(e));
	return o.code = e, t && (o.location = t), o.domain = r, o;
}
function vl(e) {
	throw e;
}
var yl = " ", bl = "\r", xl = "\n", Sl = "\u2028", Cl = "\u2029";
function wl(e) {
	let t = e, n = 0, r = 1, i = 1, a = 0, o = (e) => t[e] === bl && t[e + 1] === xl, s = (e) => t[e] === xl, c = (e) => t[e] === Cl, l = (e) => t[e] === Sl, u = (e) => o(e) || s(e) || c(e) || l(e), d = () => n, f = () => r, p = () => i, m = () => a, h = (e) => o(e) || c(e) || l(e) ? xl : t[e], g = () => h(n), _ = () => h(n + a);
	function v() {
		return a = 0, u(n) && (r++, i = 0), o(n) && n++, n++, i++, t[n];
	}
	function y() {
		return o(n + a) && a++, a++, t[n + a];
	}
	function b() {
		n = 0, r = 1, i = 1, a = 0;
	}
	function x(e = 0) {
		a = e;
	}
	function S() {
		let e = n + a;
		for (; e !== n;) v();
		a = 0;
	}
	return {
		index: d,
		line: f,
		column: p,
		peekOffset: m,
		charAt: h,
		currentChar: g,
		currentPeek: _,
		next: v,
		peek: y,
		reset: b,
		resetPeek: x,
		skipToPeek: S
	};
}
var Tl = void 0, El = "	", Dl = "'", Ol = "tokenizer";
function kl(e, t = {}) {
	let n = t.location !== !1, r = wl(e), i = () => r.index(), a = () => hl(r.line(), r.column(), r.index()), o = a(), s = i(), c = {
		currentType: 13,
		offset: s,
		startLoc: o,
		endLoc: o,
		lastType: 13,
		lastOffset: s,
		lastStartLoc: o,
		lastEndLoc: o,
		braceNest: 0,
		inLinked: !1,
		text: ""
	}, l = () => c, { onError: u } = t;
	function d(e, t, r, ...i) {
		let a = l();
		if (t.column += r, t.offset += r, u) {
			let r = _l(e, n ? gl(a.startLoc, t) : null, {
				domain: Ol,
				args: i
			});
			u(r);
		}
	}
	function f(e, t, r) {
		e.endLoc = a(), e.currentType = t;
		let i = { type: t };
		return n && (i.loc = gl(e.startLoc, e.endLoc)), r != null && (i.value = r), i;
	}
	let p = (e) => f(e, 13);
	function m(e, t) {
		return e.currentChar() === t ? (e.next(), t) : (d(Q.EXPECTED_TOKEN, a(), 0, t), "");
	}
	function h(e) {
		let t = "";
		for (; e.currentPeek() === yl || e.currentPeek() === xl;) t += e.currentPeek(), e.peek();
		return t;
	}
	function g(e) {
		let t = h(e);
		return e.skipToPeek(), t;
	}
	function _(e) {
		if (e === Tl) return !1;
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t === 95;
	}
	function v(e) {
		if (e === Tl) return !1;
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57;
	}
	function y(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e);
		let r = _(e.currentPeek());
		return e.resetPeek(), r;
	}
	function b(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e);
		let r = v(e.currentPeek() === "-" ? e.peek() : e.currentPeek());
		return e.resetPeek(), r;
	}
	function x(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e);
		let r = e.currentPeek() === Dl;
		return e.resetPeek(), r;
	}
	function S(e, t) {
		let { currentType: n } = t;
		if (n !== 7) return !1;
		h(e);
		let r = e.currentPeek() === ".";
		return e.resetPeek(), r;
	}
	function C(e, t) {
		let { currentType: n } = t;
		if (n !== 8) return !1;
		h(e);
		let r = _(e.currentPeek());
		return e.resetPeek(), r;
	}
	function ee(e, t) {
		let { currentType: n } = t;
		if (n !== 7 && n !== 11) return !1;
		h(e);
		let r = e.currentPeek() === ":";
		return e.resetPeek(), r;
	}
	function te(e, t) {
		let { currentType: n } = t;
		if (n !== 9) return !1;
		let r = () => {
			let t = e.currentPeek();
			return t === "{" ? _(e.peek()) : t === "@" || t === "|" || t === ":" || t === "." || t === yl || !t ? !1 : t === xl ? (e.peek(), r()) : ne(e, !1);
		}, i = r();
		return e.resetPeek(), i;
	}
	function w(e) {
		h(e);
		let t = e.currentPeek() === "|";
		return e.resetPeek(), t;
	}
	function ne(e, t = !0) {
		let n = (t = !1, r = "") => {
			let i = e.currentPeek();
			return i === "{" || i === "@" || !i ? t : i === "|" ? r !== yl && r !== xl : i === yl ? (e.peek(), n(!0, yl)) : i !== xl || (e.peek(), n(!0, xl));
		}, r = n();
		return t && e.resetPeek(), r;
	}
	function T(e, t) {
		let n = e.currentChar();
		if (n !== Tl) return t(n) ? (e.next(), n) : null;
	}
	function re(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36;
	}
	function ie(e) {
		return T(e, re);
	}
	function E(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36 || t === 45;
	}
	function ae(e) {
		return T(e, E);
	}
	function oe(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57;
	}
	function se(e) {
		return T(e, oe);
	}
	function ce(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57 || t >= 65 && t <= 70 || t >= 97 && t <= 102;
	}
	function le(e) {
		return T(e, ce);
	}
	function ue(e) {
		let t = "", n = "";
		for (; t = se(e);) n += t;
		return n;
	}
	function de(e) {
		let t = "";
		for (;;) {
			let n = e.currentChar();
			if (n === "\\") {
				let r = e.peek();
				r === "{" || r === "}" || r === "@" || r === "|" || r === "\\" ? (t += n + r, e.next(), e.next()) : (e.resetPeek(), t += n, e.next());
			} else if (n === "{" || n === "}" || n === "@" || n === "|" || !n) break;
			else if (n === yl || n === xl) {
				if (ne(e)) t += n, e.next();
				else if (w(e)) break;
				else t += n, e.next();
			} else t += n, e.next();
		}
		return t;
	}
	function fe(e) {
		g(e);
		let t = "", n = "";
		for (; t = ae(e);) n += t;
		let r = e.currentChar();
		if (r && r !== "}" && r !== Tl && r !== yl && r !== xl && r !== "　") {
			let t = D(e);
			return d(Q.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n + t), n + t;
		}
		return e.currentChar() === Tl && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n;
	}
	function pe(e) {
		g(e);
		let t = "";
		return e.currentChar() === "-" ? (e.next(), t += `-${ue(e)}`) : t += ue(e), e.currentChar() === Tl && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), t;
	}
	function me(e) {
		return e !== Dl && e !== xl;
	}
	function he(e) {
		g(e), m(e, "'");
		let t = "", n = "";
		for (; t = T(e, me);) n += t === "\\" ? ge(e) : t;
		let r = e.currentChar();
		return r === xl || r === Tl ? (d(Q.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, a(), 0), r === xl && (e.next(), m(e, "'")), n) : (m(e, "'"), n);
	}
	function ge(e) {
		let t = e.currentChar();
		switch (t) {
			case "\\":
			case "'": return e.next(), `\\${t}`;
			case "u": return _e(e, t, 4);
			case "U": return _e(e, t, 6);
			default: return d(Q.UNKNOWN_ESCAPE_SEQUENCE, a(), 0, t), "";
		}
	}
	function _e(e, t, n) {
		m(e, t);
		let r = "";
		for (let i = 0; i < n; i++) {
			let n = le(e);
			if (!n) {
				d(Q.INVALID_UNICODE_ESCAPE_SEQUENCE, a(), 0, `\\${t}${r}${e.currentChar()}`);
				break;
			}
			r += n;
		}
		return `\\${t}${r}`;
	}
	function ve(e) {
		return e !== "{" && e !== "}" && e !== yl && e !== xl;
	}
	function D(e) {
		g(e);
		let t = "", n = "";
		for (; t = T(e, ve);) n += t;
		return n;
	}
	function ye(e) {
		let t = "", n = "";
		for (; t = ie(e);) n += t;
		return n;
	}
	function be(e) {
		return e !== "{" && e !== "@" && e !== "|" && e !== "(" && e !== ")" && e !== yl && e !== El && e !== xl;
	}
	function xe(e) {
		for (; e.currentChar() === El;) e.next();
		let t = "", n;
		for (; (n = e.currentChar()) && be(n);) t += n, e.next();
		return t;
	}
	function Se(e) {
		g(e);
		let t = m(e, "|");
		return g(e), t;
	}
	function Ce(e, t) {
		let n = null;
		switch (e.currentChar()) {
			case "{": return t.braceNest >= 1 && d(Q.NOT_ALLOW_NEST_PLACEHOLDER, a(), 0), e.next(), n = f(t, 2, "{"), g(e), t.braceNest++, n;
			case "}": return t.braceNest > 0 && t.currentType === 2 && d(Q.EMPTY_PLACEHOLDER, a(), 0), e.next(), n = f(t, 3, "}"), t.braceNest--, t.braceNest > 0 && g(e), t.inLinked && t.braceNest === 0 && (t.inLinked = !1), n;
			case "@": return t.braceNest > 0 && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n = we(e, t) || p(t), t.braceNest = 0, n;
			default: {
				let r = !0, i = !0, o = !0;
				if (w(e)) return t.braceNest > 0 && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n = f(t, 1, Se(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (t.braceNest > 0 && (t.currentType === 4 || t.currentType === 5 || t.currentType === 6)) return d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), t.braceNest = 0, Te(e, t);
				if (r = y(e, t)) return n = f(t, 4, fe(e)), g(e), n;
				if (i = b(e, t)) return n = f(t, 5, pe(e)), g(e), n;
				if (o = x(e, t)) return n = f(t, 6, he(e)), g(e), n;
				if (!r && !i && !o) return n = f(t, 12, D(e)), d(Q.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n.value), g(e), n;
				break;
			}
		}
		return n;
	}
	function we(e, t) {
		let { currentType: n } = t, r = null, i = e.currentChar();
		switch (n !== 7 && n !== 8 && n !== 11 && n !== 9 || i !== xl && i !== yl || d(Q.INVALID_LINKED_FORMAT, a(), 0), i) {
			case "@": return e.next(), r = f(t, 7, "@"), t.inLinked = !0, r;
			case ".": return g(e), e.next(), f(t, 8, ".");
			case ":": return g(e), e.next(), f(t, 9, ":");
			default: return w(e) ? (r = f(t, 1, Se(e)), t.braceNest = 0, t.inLinked = !1, r) : S(e, t) || ee(e, t) ? (g(e), we(e, t)) : C(e, t) ? (g(e), f(t, 11, ye(e))) : te(e, t) ? (g(e), i === "{" ? Ce(e, t) || r : f(t, 10, xe(e))) : (n === 7 && d(Q.INVALID_LINKED_FORMAT, a(), 0), t.braceNest = 0, t.inLinked = !1, Te(e, t));
		}
	}
	function Te(e, t) {
		let n = { type: 13 };
		if (t.braceNest > 0) return Ce(e, t) || p(t);
		if (t.inLinked) return we(e, t) || p(t);
		switch (e.currentChar()) {
			case "{": return Ce(e, t) || p(t);
			case "}": return d(Q.UNBALANCED_CLOSING_BRACE, a(), 0), e.next(), f(t, 3, "}");
			case "@": return we(e, t) || p(t);
			default:
				if (w(e)) return n = f(t, 1, Se(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (ne(e)) return f(t, 0, de(e));
		}
		return n;
	}
	function Ee() {
		let { currentType: e, offset: t, startLoc: n, endLoc: o } = c;
		return c.lastType = e, c.lastOffset = t, c.lastStartLoc = n, c.lastEndLoc = o, c.offset = i(), c.startLoc = a(), r.currentChar() === Tl ? f(c, 13) : Te(r, c);
	}
	return {
		nextToken: Ee,
		currentOffset: i,
		currentPosition: a,
		context: l
	};
}
var Al = "parser", jl = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, Ml = /\\([\\@{}|])/g;
function Nl(e, t) {
	return t;
}
function Pl(e, t, n) {
	switch (e) {
		case "\\\\": return "\\";
		case "\\'": return "'";
		default: {
			let e = parseInt(t || n, 16);
			return e <= 55295 || e >= 57344 ? String.fromCodePoint(e) : "�";
		}
	}
}
function Fl(e = {}) {
	let t = e.location !== !1, { onError: n } = e;
	function r(e, r, i, a, ...o) {
		let s = e.currentPosition();
		if (s.offset += a, s.column += a, n) {
			let e = _l(r, t ? gl(i, s) : null, {
				domain: Al,
				args: o
			});
			n(e);
		}
	}
	function i(e, n, r) {
		let i = { type: e };
		return t && (i.start = n, i.end = n, i.loc = {
			start: r,
			end: r
		}), i;
	}
	function a(e, n, r, i) {
		t && (e.end = n, e.loc && (e.loc.end = r));
	}
	function o(e, t) {
		let n = e.context(), r = i(3, n.offset, n.startLoc);
		return r.value = t.replace(Ml, Nl), a(r, e.currentOffset(), e.currentPosition()), r;
	}
	function s(e, t) {
		let { lastOffset: n, lastStartLoc: r } = e.context(), o = i(5, n, r);
		return o.index = parseInt(t, 10), e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function c(e, t) {
		let { lastOffset: n, lastStartLoc: r } = e.context(), o = i(4, n, r);
		return o.key = t, e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function l(e, t) {
		let { lastOffset: n, lastStartLoc: r } = e.context(), o = i(9, n, r);
		return o.value = t.replace(jl, Pl), e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function u(e) {
		let t = e.nextToken(), n = e.context(), { lastOffset: o, lastStartLoc: s } = n, c = i(8, o, s);
		return t.type === 11 ? (t.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, n.lastStartLoc, 0, Il(t)), c.value = t.value || "", a(c, e.currentOffset(), e.currentPosition()), { node: c }) : (r(e, Q.UNEXPECTED_EMPTY_LINKED_MODIFIER, n.lastStartLoc, 0), c.value = "", a(c, o, s), {
			nextConsumeToken: t,
			node: c
		});
	}
	function d(e, t) {
		let n = e.context(), r = i(7, n.offset, n.startLoc);
		return r.value = t, a(r, e.currentOffset(), e.currentPosition()), r;
	}
	function f(e) {
		let t = e.context(), n = i(6, t.offset, t.startLoc), o = e.nextToken();
		if (o.type === 8) {
			let t = u(e);
			n.modifier = t.node, o = t.nextConsumeToken || e.nextToken();
		}
		switch (o.type !== 9 && r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(o)), o = e.nextToken(), o.type === 2 && (o = e.nextToken()), o.type) {
			case 10:
				o.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(o)), n.key = d(e, o.value || "");
				break;
			case 4:
				o.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(o)), n.key = c(e, o.value || "");
				break;
			case 5:
				o.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(o)), n.key = s(e, o.value || "");
				break;
			case 6:
				o.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(o)), n.key = l(e, o.value || "");
				break;
			default: {
				r(e, Q.UNEXPECTED_EMPTY_LINKED_KEY, t.lastStartLoc, 0);
				let s = e.context(), c = i(7, s.offset, s.startLoc);
				return c.value = "", a(c, s.offset, s.startLoc), n.key = c, a(n, s.offset, s.startLoc), {
					nextConsumeToken: o,
					node: n
				};
			}
		}
		return a(n, e.currentOffset(), e.currentPosition()), { node: n };
	}
	function p(e) {
		let t = e.context(), n = i(2, t.currentType === 1 ? e.currentOffset() : t.offset, t.currentType === 1 ? t.endLoc : t.startLoc);
		n.items = [];
		let u = null;
		do {
			let i = u || e.nextToken();
			switch (u = null, i.type) {
				case 0:
					i.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(i)), n.items.push(o(e, i.value || ""));
					break;
				case 5:
					i.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(i)), n.items.push(s(e, i.value || ""));
					break;
				case 4:
					i.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(i)), n.items.push(c(e, i.value || ""));
					break;
				case 6:
					i.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, Il(i)), n.items.push(l(e, i.value || ""));
					break;
				case 7: {
					let t = f(e);
					n.items.push(t.node), u = t.nextConsumeToken || null;
					break;
				}
			}
		} while (t.currentType !== 13 && t.currentType !== 1);
		return a(n, t.currentType === 1 ? t.lastOffset : e.currentOffset(), t.currentType === 1 ? t.lastEndLoc : e.currentPosition()), n;
	}
	function m(e, t, n, o) {
		let s = e.context(), c = o.items.length === 0, l = i(1, t, n);
		l.cases = [], l.cases.push(o);
		do {
			let t = p(e);
			c ||= t.items.length === 0, l.cases.push(t);
		} while (s.currentType !== 13);
		return c && r(e, Q.MUST_HAVE_MESSAGES_IN_PLURAL, n, 0), a(l, e.currentOffset(), e.currentPosition()), l;
	}
	function h(e) {
		let t = e.context(), { offset: n, startLoc: r } = t, i = p(e);
		return t.currentType === 13 ? i : m(e, n, r, i);
	}
	function g(n) {
		let o = kl(n, W({}, e)), s = o.context(), c = i(0, s.offset, s.startLoc);
		return t && c.loc && (c.loc.source = n), c.body = h(o), e.onCacheKey && (c.cacheKey = e.onCacheKey(n)), s.currentType !== 13 && r(o, Q.UNEXPECTED_LEXICAL_ANALYSIS, s.lastStartLoc, 0, n[s.offset] || ""), a(c, o.currentOffset(), o.currentPosition()), c;
	}
	return { parse: g };
}
function Il(e) {
	if (e.type === 13) return "EOF";
	let t = (e.value || "").replace(/\r?\n/gu, "\\n");
	return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function Ll(e, t = {}) {
	let n = {
		ast: e,
		helpers: /* @__PURE__ */ new Set()
	};
	return {
		context: () => n,
		helper: (e) => (n.helpers.add(e), e)
	};
}
function Rl(e, t) {
	for (let n = 0; n < e.length; n++) zl(e[n], t);
}
function zl(e, t) {
	switch (e.type) {
		case 1:
			Rl(e.cases, t), t.helper("plural");
			break;
		case 2:
			Rl(e.items, t);
			break;
		case 6:
			zl(e.key, t), t.helper("linked"), t.helper("type");
			break;
		case 5:
			t.helper("interpolate"), t.helper("list");
			break;
		case 4: t.helper("interpolate"), t.helper("named");
	}
}
function Bl(e, t = {}) {
	let n = Ll(e);
	n.helper("normalize"), e.body && zl(e.body, n);
	let r = n.context();
	e.helpers = Array.from(r.helpers);
}
function Vl(e) {
	let t = e.body;
	return t.type === 2 ? Hl(t) : t.cases.forEach((e) => Hl(e)), e;
}
function Hl(e) {
	if (e.items.length === 1) {
		let t = e.items[0];
		(t.type === 3 || t.type === 9) && (e.static = t.value, delete t.value);
	} else {
		let t = [];
		for (let n = 0; n < e.items.length; n++) {
			let r = e.items[n];
			if (r.type !== 3 && r.type !== 9 || r.value == null) break;
			t.push(r.value);
		}
		if (t.length === e.items.length) {
			e.static = Cc(t);
			for (let t = 0; t < e.items.length; t++) {
				let n = e.items[t];
				(n.type === 3 || n.type === 9) && delete n.value;
			}
		}
	}
}
function Ul(e) {
	switch (e.t = e.type, e.type) {
		case 0: {
			let t = e;
			Ul(t.body), t.b = t.body, delete t.body;
			break;
		}
		case 1: {
			let t = e, n = t.cases;
			for (let e = 0; e < n.length; e++) Ul(n[e]);
			t.c = n, delete t.cases;
			break;
		}
		case 2: {
			let t = e, n = t.items;
			for (let e = 0; e < n.length; e++) Ul(n[e]);
			t.i = n, delete t.items, t.static && (t.s = t.static, delete t.static);
			break;
		}
		case 3:
		case 9:
		case 8:
		case 7: {
			let t = e;
			t.value && (t.v = t.value, delete t.value);
			break;
		}
		case 6: {
			let t = e;
			Ul(t.key), t.k = t.key, delete t.key, t.modifier && (Ul(t.modifier), t.m = t.modifier, delete t.modifier);
			break;
		}
		case 5: {
			let t = e;
			t.i = t.index, delete t.index;
			break;
		}
		case 4: {
			let t = e;
			t.k = t.key, delete t.key;
			break;
		}
	}
	delete e.type;
}
function Wl(e, t) {
	let { filename: n, breakLineCode: r, needIndent: i } = t, a = t.location !== !1, o = {
		filename: n,
		code: "",
		column: 1,
		line: 1,
		offset: 0,
		map: void 0,
		breakLineCode: r,
		needIndent: i,
		indentLevel: 0
	};
	a && e.loc && (o.source = e.loc.source);
	let s = () => o;
	function c(e, t) {
		o.code += e;
	}
	function l(e, t = !0) {
		let n = t ? r : "";
		c(i ? n + "  ".repeat(e) : n);
	}
	function u(e = !0) {
		let t = ++o.indentLevel;
		e && l(t);
	}
	function d(e = !0) {
		let t = --o.indentLevel;
		e && l(t);
	}
	function f() {
		l(o.indentLevel);
	}
	return {
		context: s,
		push: c,
		indent: u,
		deindent: d,
		newline: f,
		helper: (e) => `_${e}`,
		needIndent: () => o.needIndent
	};
}
function Gl(e, t) {
	let { helper: n } = e;
	e.push(`${n("linked")}(`), Yl(e, t.key), t.modifier ? (e.push(", "), Yl(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function Kl(e, t) {
	let { helper: n, needIndent: r } = e;
	e.push(`${n("normalize")}([`), e.indent(r());
	let i = t.items.length;
	for (let n = 0; n < i && (Yl(e, t.items[n]), n !== i - 1); n++) e.push(", ");
	e.deindent(r()), e.push("])");
}
function ql(e, t) {
	let { helper: n, needIndent: r } = e;
	if (t.cases.length > 1) {
		e.push(`${n("plural")}([`), e.indent(r());
		let i = t.cases.length;
		for (let n = 0; n < i && (Yl(e, t.cases[n]), n !== i - 1); n++) e.push(", ");
		e.deindent(r()), e.push("])");
	}
}
function Jl(e, t) {
	t.body ? Yl(e, t.body) : e.push("null");
}
function Yl(e, t) {
	let { helper: n } = e;
	switch (t.type) {
		case 0:
			Jl(e, t);
			break;
		case 1:
			ql(e, t);
			break;
		case 2:
			Kl(e, t);
			break;
		case 6:
			Gl(e, t);
			break;
		case 8:
		case 7:
			e.push(JSON.stringify(t.value), t);
			break;
		case 5:
			e.push(`${n("interpolate")}(${n("list")}(${t.index}))`, t);
			break;
		case 4:
			e.push(`${n("interpolate")}(${n("named")}(${JSON.stringify(t.key)}))`, t);
			break;
		case 9:
		case 3: e.push(JSON.stringify(t.value), t);
	}
}
var Xl = (e, t = {}) => {
	let n = J(t.mode) ? t.mode : "normal", r = J(t.filename) ? t.filename : "message.intl";
	t.sourceMap;
	let i = t.breakLineCode == null ? n === "arrow" ? ";" : "\n" : t.breakLineCode, a = t.needIndent ? t.needIndent : n !== "arrow", o = e.helpers || [], s = Wl(e, {
		filename: r,
		breakLineCode: i,
		needIndent: a
	});
	s.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), s.indent(a), o.length > 0 && (s.push(`const { ${Cc(o.map((e) => `${e}: _${e}`), ", ")} } = ctx`), s.newline()), s.push("return "), Yl(s, e), s.deindent(a), s.push("}"), delete e.helpers;
	let { code: c, map: l } = s.context();
	return {
		ast: e,
		code: c,
		map: l ? l.toJSON() : void 0
	};
};
function Zl(e, t = {}) {
	let n = W({}, t), r = !!n.jit, i = !!n.minify, a = n.optimize == null || n.optimize, o = Fl(n).parse(e);
	return r ? (a && Vl(o), i && Ul(o), {
		ast: o,
		code: ""
	}) : (Bl(o, n), Xl(o, n));
}
// node_modules/@intlify/core-base/dist/core-base.mjs
function Ql() {
	typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (mc().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (mc().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
}
function $l(e) {
	return X(e) && lu(e) === 0 && (gc(e, "b") || gc(e, "body"));
}
var eu = ["b", "body"];
function tu(e) {
	return gu(e, eu);
}
var nu = ["c", "cases"];
function ru(e) {
	return gu(e, nu, []);
}
var iu = ["s", "static"];
function au(e) {
	return gu(e, iu);
}
var ou = ["i", "items"];
function su(e) {
	return gu(e, ou, []);
}
var cu = ["t", "type"];
function lu(e) {
	return gu(e, cu);
}
var uu = ["v", "value"];
function du(e, t) {
	let n = gu(e, uu);
	if (n != null) return n;
	throw vu(t);
}
var fu = ["m", "modifier"];
function pu(e) {
	return gu(e, fu);
}
var mu = ["k", "key"];
function hu(e) {
	let t = gu(e, mu);
	if (t) return t;
	throw vu(6);
}
function gu(e, t, n) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (gc(e, r) && e[r] != null) return e[r];
	}
	return n;
}
var _u = [
	...eu,
	...nu,
	...iu,
	...ou,
	...mu,
	...fu,
	...uu,
	...cu
];
function vu(e) {
	return /* @__PURE__ */ Error(`unhandled node type: ${e}`);
}
function yu(e) {
	return (t) => bu(t, e);
}
function bu(e, t) {
	let n = tu(t);
	if (n == null) throw vu(0);
	if (lu(n) === 1) {
		let t = ru(n);
		return e.plural(t.reduce((t, n) => [...t, xu(e, n)], []));
	}
	return xu(e, n);
}
function xu(e, t) {
	let n = au(t);
	if (n != null) return e.type === "text" ? n : e.normalize([n]);
	{
		let n = su(t).reduce((t, n) => [...t, Su(e, n)], []);
		return e.normalize(n);
	}
}
function Su(e, t) {
	let n = lu(t);
	switch (n) {
		case 3:
		case 9: return du(t, n);
		case 4: {
			let r = t;
			if (gc(r, "k") && r.k) return e.interpolate(e.named(r.k));
			if (gc(r, "key") && r.key) return e.interpolate(e.named(r.key));
			throw vu(n);
		}
		case 5: {
			let r = t;
			if (gc(r, "i") && cc(r.i)) return e.interpolate(e.list(r.i));
			if (gc(r, "index") && cc(r.index)) return e.interpolate(e.list(r.index));
			throw vu(n);
		}
		case 6: {
			let n = t, r = pu(n), i = hu(n);
			return e.linked(Su(e, i), r ? Su(e, r) : void 0, e.type);
		}
		case 7:
		case 8: return du(t, n);
		default: throw Error(`unhandled node on format message part: ${n}`);
	}
}
var Cu = /* #__PURE__*/ Symbol("__staticMessage"), wu = G(), Tu = /* @__PURE__ */ new Map();
function Eu(e, t) {
	let n = tu(t);
	if (n != null && lu(n) !== 1) {
		let t = au(n);
		J(t) && (e[Cu] = t);
	}
	return e;
}
function Du(e, t = {}) {
	let n = !1, r = t.onError || vl;
	return t.onError = (e) => {
		n = !0, r(e);
	}, {
		...Zl(e, t),
		detectError: n
	};
}
/* #__NO_SIDE_EFFECTS__ */
function Ou(e, t) {
	if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && J(e)) {
		Y(t.warnHtmlMessage) && t.warnHtmlMessage;
		let n = Tu.get(e);
		if (n) return n;
		let { ast: r, detectError: i } = Du(e, {
			...t,
			location: !1,
			jit: !0
		}), a = yu(r);
		return i || Tu.set(e, Eu(a, r)), a;
	}
	{
		if (!$l(e)) return (() => e);
		let t = e.cacheKey;
		return t ? wu[t] || (wu[t] = Eu(yu(e), e)) : yu(e);
	}
}
var ku = null;
function Au(e) {
	ku = e;
}
function ju(e, t, n) {
	ku && ku.emit("i18n:init", {
		timestamp: Date.now(),
		i18n: e,
		version: t,
		meta: n
	});
}
var Mu = /* #__PURE__*/ Nu("function:translate");
function Nu(e) {
	return (t) => ku && ku.emit(e, t);
}
var Pu = {
	INVALID_ARGUMENT: 17,
	INVALID_DATE_ARGUMENT: 18,
	INVALID_ISO_DATE_ARGUMENT: 19,
	NOT_SUPPORT_NON_STRING_MESSAGE: 20,
	NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
	NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
	NOT_SUPPORT_LOCALE_TYPE: 23
};
function Fu(e) {
	return _l(e, null, void 0);
}
Pu.INVALID_ARGUMENT, Pu.INVALID_DATE_ARGUMENT, Pu.INVALID_ISO_DATE_ARGUMENT, Pu.NOT_SUPPORT_NON_STRING_MESSAGE, Pu.NOT_SUPPORT_LOCALE_PROMISE_VALUE, Pu.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION, Pu.NOT_SUPPORT_LOCALE_TYPE;
function Iu(e, t) {
	return t.locale == null ? Ru(e.locale) : Ru(t.locale);
}
var Lu;
function Ru(e) {
	if (J(e)) return e;
	if (q(e)) {
		if (e.resolvedOnce && Lu != null) return Lu;
		if (e.constructor.name === "Function") {
			let t = e();
			if (yc(t)) throw Fu(Pu.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
			return Lu = t;
		}
		throw Fu(Pu.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
	}
	throw Fu(Pu.NOT_SUPPORT_LOCALE_TYPE);
}
function zu(e, t, n) {
	return [.../* @__PURE__ */ new Set([n, ...K(t) ? t : X(t) ? Object.keys(t).filter((e) => e !== "default") : J(t) ? [t] : [n]])];
}
function Bu(e, t, n) {
	let r = J(n) ? n : nd, i = e, a;
	X(t) ? (i.__localeChainObjectCache ||= /* @__PURE__ */ new WeakMap(), a = i.__localeChainObjectCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainObjectCache.set(t, a))) : (i.__localeChainCache ||= /* @__PURE__ */ new Map(), a = i.__localeChainCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainCache.set(t, a)));
	let o = a.get(r);
	if (o) return o;
	let s = [], c = [n];
	for (; K(c);) c = Vu(s, c, t);
	let l = K(t) || !Z(t) ? t : t.default ? t.default : null;
	return c = J(l) ? [l] : l, K(c) && Vu(s, c, !1), a.set(r, s), s;
}
function Vu(e, t, n) {
	let r = !0;
	for (let i = 0; i < t.length && Y(r); i++) J(t[i]) && (r = Hu(e, t[i], n));
	return r;
}
function Hu(e, t, n) {
	let r, i = t.split("-");
	do
		r = Uu(e, i.join("-"), n), i.splice(-1, 1);
	while (i.length && r === !0);
	return r;
}
function Uu(e, t, n) {
	let r = !1;
	if (!e.includes(t) && (r = !0, t)) {
		r = t[t.length - 1] !== "!";
		let i = t.replace(/!/g, "");
		e.push(i), (K(n) || Z(n)) && n[i] && (r = n[i]);
	}
	return r;
}
var Wu = [];
Wu[0] = {
	w: [0],
	i: [3, 0],
	"[": [4],
	o: [7]
}, Wu[1] = {
	w: [1],
	".": [2],
	"[": [4],
	o: [7]
}, Wu[2] = {
	w: [2],
	i: [3, 0],
	0: [3, 0]
}, Wu[3] = {
	i: [3, 0],
	0: [3, 0],
	w: [1, 1],
	".": [2, 1],
	"[": [4, 1],
	o: [7, 1]
}, Wu[4] = {
	"'": [5, 0],
	"\"": [6, 0],
	"[": [4, 2],
	"]": [1, 3],
	o: 8,
	l: [4, 0]
}, Wu[5] = {
	"'": [4, 0],
	o: 8,
	l: [5, 0]
}, Wu[6] = {
	"\"": [4, 0],
	o: 8,
	l: [6, 0]
};
var Gu = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Ku(e) {
	return Gu.test(e);
}
function qu(e) {
	let t = e.charCodeAt(0);
	return t === e.charCodeAt(e.length - 1) && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Ju(e) {
	if (e == null) return "o";
	switch (e.charCodeAt(0)) {
		case 91:
		case 93:
		case 46:
		case 34:
		case 39: return e;
		case 95:
		case 36:
		case 45: return "i";
		case 9:
		case 10:
		case 13:
		case 160:
		case 65279:
		case 8232:
		case 8233: return "w";
	}
	return "i";
}
function Yu(e) {
	let t = e.trim();
	return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Ku(t) ? qu(t) : "*" + t;
}
function Xu(e) {
	let t = [], n = -1, r = 0, i = 0, a, o, s, c, l, u, d, f = [];
	f[0] = () => {
		o === void 0 ? o = s : o += s;
	}, f[1] = () => {
		o !== void 0 && (t.push(o), o = void 0);
	}, f[2] = () => {
		f[0](), i++;
	}, f[3] = () => {
		if (i > 0) i--, r = 4, f[0]();
		else {
			if (i = 0, o === void 0 || (o = Yu(o), o === !1)) return !1;
			f[1]();
		}
	};
	function p() {
		let t = e[n + 1];
		if (r === 5 && t === "'" || r === 6 && t === "\"") return n++, s = "\\" + t, f[0](), !0;
	}
	for (; r !== null;) if (n++, a = e[n], !(a === "\\" && p())) {
		if (c = Ju(a), d = Wu[r], l = d[c] || d.l || 8, l === 8 || (r = l[0], l[1] !== void 0 && (u = f[l[1]], u && (s = a, u() === !1)))) return;
		if (r === 7) return t;
	}
}
var Zu = /* @__PURE__ */ new Map();
function Qu(e, t) {
	return X(e) ? _c(e, t) : null;
}
function $u(e, t) {
	if (!X(e)) return null;
	let n = Zu.get(t);
	if (n || (n = Xu(t), n && Zu.set(t, n)), !n) return null;
	let r = n.length, i = e, a = 0;
	for (; a < r;) {
		let e = n[a];
		if (_u.includes(e) && $l(i) || !X(i)) return null;
		let t = _c(i, e);
		if (t === void 0 || q(i)) return null;
		i = t, a++;
	}
	return i;
}
var ed = {
	NOT_FOUND_KEY: 1,
	FALLBACK_TO_TRANSLATE: 2,
	CANNOT_FORMAT_NUMBER: 3,
	FALLBACK_TO_NUMBER_FORMAT: 4,
	CANNOT_FORMAT_DATE: 5,
	FALLBACK_TO_DATE_FORMAT: 6,
	EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER: 7,
	INVALID_NUMBER_ARGUMENT: 8,
	INVALID_DATE_ARGUMENT: 9
};
ed.NOT_FOUND_KEY, ed.FALLBACK_TO_TRANSLATE, ed.CANNOT_FORMAT_NUMBER, ed.FALLBACK_TO_NUMBER_FORMAT, ed.CANNOT_FORMAT_DATE, ed.FALLBACK_TO_DATE_FORMAT, ed.EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER, ed.INVALID_NUMBER_ARGUMENT, ed.INVALID_DATE_ARGUMENT;
var td = "11.4.25", nd = "en-US", rd = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function id() {
	return {
		upper: (e, t) => t === "text" && J(e) ? e.toUpperCase() : t === "vnode" && X(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
		lower: (e, t) => t === "text" && J(e) ? e.toLowerCase() : t === "vnode" && X(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
		capitalize: (e, t) => t === "text" && J(e) ? rd(e) : t === "vnode" && X(e) && "__v_isVNode" in e ? rd(e.children) : e
	};
}
var ad;
function od(e) {
	ad = e;
}
var sd;
function cd(e) {
	sd = e;
}
var ld;
function ud(e) {
	ld = e;
}
var dd = null, fd = /* @__NO_SIDE_EFFECTS__ */ () => dd, pd = null, md = (e) => {
	pd = e;
}, hd = () => pd, gd = 0;
function _d(e = {}) {
	let t = q(e.onWarn) ? e.onWarn : wc, n = J(e.version) ? e.version : td, r = J(e.locale) || q(e.locale) ? e.locale : nd, i = q(r) ? nd : r, a = K(e.fallbackLocale) || Z(e.fallbackLocale) || J(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i, o = Z(e.messages) ? e.messages : vd(i), s = Z(e.datetimeFormats) ? e.datetimeFormats : vd(i), c = Z(e.numberFormats) ? e.numberFormats : vd(i), l = W(G(), e.modifiers, id()), u = e.pluralRules || G(), d = q(e.missing) ? e.missing : null, f = Y(e.missingWarn) || uc(e.missingWarn) ? e.missingWarn : !0, p = Y(e.fallbackWarn) || uc(e.fallbackWarn) ? e.fallbackWarn : !0, m = !!e.fallbackFormat, h = !!e.unresolving, g = q(e.postTranslation) ? e.postTranslation : null, _ = Z(e.processor) ? e.processor : null, v = !Y(e.warnHtmlMessage) || e.warnHtmlMessage, y = !!e.escapeParameter, b = q(e.messageCompiler) ? e.messageCompiler : ad, x = q(e.messageResolver) ? e.messageResolver : sd || Qu, S = q(e.localeFallbacker) ? e.localeFallbacker : ld || zu, C = X(e.fallbackContext) ? e.fallbackContext : void 0, ee = e, te = X(ee.__datetimeFormatters) ? ee.__datetimeFormatters : /* @__PURE__ */ new Map(), w = X(ee.__numberFormatters) ? ee.__numberFormatters : /* @__PURE__ */ new Map(), ne = X(ee.__meta) ? ee.__meta : {};
	gd++;
	let T = {
		version: n,
		cid: gd,
		locale: r,
		fallbackLocale: a,
		messages: o,
		modifiers: l,
		pluralRules: u,
		missing: d,
		missingWarn: f,
		fallbackWarn: p,
		fallbackFormat: m,
		unresolving: h,
		postTranslation: g,
		processor: _,
		warnHtmlMessage: v,
		escapeParameter: y,
		messageCompiler: b,
		messageResolver: x,
		localeFallbacker: S,
		fallbackContext: C,
		onWarn: t,
		__meta: ne
	};
	return T.datetimeFormats = s, T.numberFormats = c, T.__datetimeFormatters = te, T.__numberFormatters = w, __INTLIFY_PROD_DEVTOOLS__ && ju(T, n, ne), T;
}
var vd = (e) => ({ [e]: G() });
function yd(e, t, n, r, i) {
	let { missing: a, onWarn: o } = e;
	if (a !== null) {
		let r = a(e, n, t, i);
		return J(r) ? r : t;
	}
	return t;
}
function bd(e, t) {
	let n = e;
	X(t) ? n.__localeChainObjectCache?.delete(t) : n.__localeChainCache?.delete(t);
}
function xd(e, t, n) {
	bd(e, n), e.fallbackContext && bd(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function Sd(e, t) {
	return e !== t && e.split("-")[0] === t.split("-")[0];
}
function Cd(e, t) {
	let n = t.indexOf(e);
	if (n === -1) return !1;
	for (let r = n + 1; r < t.length; r++) if (Sd(e, t[r])) return !0;
	return !1;
}
function wd(e, t, n, r, i, a, o) {
	let { fallbackLocale: s, localeFallbacker: c, onWarn: l } = e, u = c(e, s, n);
	for (let n = 0; n < u.length; n++) {
		let a = u[n];
		if (Z(_c(_c(r, a) || {}, t)) && J(a)) return a;
		yd(e, t, a, i, o);
	}
	return null;
}
function Td(e, t, n) {
	let r = `${e}__${t}`;
	return Z(n) && !dc(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Ed(e, t, n) {
	for (let r in n) {
		let n = `${t}__${r}`;
		for (let t of e.keys()) (t === n || t.startsWith(`${n}__`)) && e.delete(t);
	}
}
function Dd(e, t, n, r) {
	let [, i, a, o] = e, s = n;
	return J(i) ? t.key = i : Z(i) && Object.keys(i).forEach((e) => {
		r.includes(e) ? s[e] = i[e] : t[e] = i[e];
	}), J(a) ? t.locale = a : Z(a) && (s = a), Z(o) && (s = o), s;
}
var Od = typeof Intl < "u";
Od && Intl.DateTimeFormat, Od && Intl.NumberFormat;
function kd(e, ...t) {
	let { datetimeFormats: n, unresolving: r, onWarn: i } = e, { __datetimeFormatters: a } = e;
	if (!J(t[0]) && !lc(t[0]) && !cc(t[0])) return "";
	let [o, s, c, l] = jd(...t), u = Y(c.missingWarn) ? c.missingWarn : e.missingWarn, d = Y(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, f = !!c.part, p = Iu(e, c);
	if (!J(o) || o === "") {
		let e = new Intl.DateTimeFormat(p.replace(/!/g, ""), l);
		return f ? e.formatToParts(s) : e.format(s);
	}
	let m = wd(e, o, p, n, u, d, "datetime format");
	if (!J(m)) return r ? -1 : o;
	let h = n[m][o], g = Td(m, o, l), _ = a.get(g);
	return _ || (_ = new Intl.DateTimeFormat(m, W({}, h, l)), a.set(g, _)), f ? _.formatToParts(s) : _.format(s);
}
var Ad = [
	"localeMatcher",
	"weekday",
	"era",
	"year",
	"month",
	"day",
	"hour",
	"minute",
	"second",
	"timeZoneName",
	"formatMatcher",
	"hour12",
	"timeZone",
	"dateStyle",
	"timeStyle",
	"calendar",
	"dayPeriod",
	"numberingSystem",
	"hourCycle",
	"fractionalSecondDigits"
];
function jd(...e) {
	let [t] = e, n = G(), r = G(), i;
	if (J(t)) {
		let e = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
		if (!e) throw Fu(Pu.INVALID_ISO_DATE_ARGUMENT);
		let n = e[3] ? e[3].trim().startsWith("T") ? `${e[1].trim()}${e[3].trim()}` : `${e[1].trim()}T${e[3].trim()}` : e[1].trim();
		i = new Date(n);
		try {
			i.toISOString();
		} catch {
			throw Fu(Pu.INVALID_ISO_DATE_ARGUMENT);
		}
	} else if (lc(t)) {
		if (isNaN(t.getTime())) throw Fu(Pu.INVALID_DATE_ARGUMENT);
		i = t;
	} else if (cc(t)) i = t;
	else throw Fu(Pu.INVALID_ARGUMENT);
	let a = Dd(e, n, r, Ad);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function Md(e, t, n) {
	Ed(e.__datetimeFormatters, t, n);
}
function Nd(e, ...t) {
	let { numberFormats: n, unresolving: r, onWarn: i } = e, { __numberFormatters: a } = e;
	if (!cc(t[0])) return "";
	let [o, s, c, l] = Fd(...t), u = Y(c.missingWarn) ? c.missingWarn : e.missingWarn, d = Y(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, f = !!c.part, p = Iu(e, c);
	if (!J(o) || o === "") {
		let e = new Intl.NumberFormat(p.replace(/!/g, ""), l);
		return f ? e.formatToParts(s) : e.format(s);
	}
	let m = wd(e, o, p, n, u, d, "number format");
	if (!J(m)) return r ? -1 : o;
	let h = n[m][o], g = Td(m, o, l), _ = a.get(g);
	return _ || (_ = new Intl.NumberFormat(m, W({}, h, l)), a.set(g, _)), f ? _.formatToParts(s) : _.format(s);
}
var Pd = [
	"localeMatcher",
	"style",
	"currency",
	"currencyDisplay",
	"currencySign",
	"useGrouping",
	"minimumIntegerDigits",
	"minimumFractionDigits",
	"maximumFractionDigits",
	"minimumSignificantDigits",
	"maximumSignificantDigits",
	"compactDisplay",
	"notation",
	"signDisplay",
	"unit",
	"unitDisplay",
	"roundingMode",
	"roundingPriority",
	"roundingIncrement",
	"trailingZeroDisplay"
];
function Fd(...e) {
	let [t] = e, n = G(), r = G();
	if (!cc(t)) throw Fu(Pu.INVALID_ARGUMENT);
	let i = t, a = Dd(e, n, r, Pd);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function Id(e, t, n) {
	Ed(e.__numberFormatters, t, n);
}
var Ld = (e) => e, Rd = (e) => "", zd = "text", Bd = (e) => e.length === 0 ? "" : Cc(e), Vd = Sc;
function Hd(e, t) {
	return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Ud(e) {
	let t = cc(e.pluralIndex) ? e.pluralIndex : -1;
	return cc(e.named?.count) ? e.named.count : cc(e.named?.n) ? e.named.n : t;
}
function Wd(e = {}) {
	let t = e.locale, n = Ud(e), r = J(t) && e.pluralRules && q(_c(e.pluralRules, t)) ? e.pluralRules[t] : Hd, i = r === Hd ? void 0 : Hd, a = (e) => e[r(n, e.length, i)], o = e.list || [], s = (e) => o[e], c = e.named || G(), l = cc(e.pluralIndex), u = (t) => {
		let n = vc(t) ? _c(c, t) : c[t];
		return l && !n && (t === "count" || t === "n") ? e.pluralIndex : n;
	};
	function d(t, n) {
		return (q(e.messages) ? e.messages(t, !!n) : X(e.messages) ? e.messages[t] : !1) || (e.parent ? e.parent.message(t) : Rd);
	}
	let f = (t) => e.modifiers ? _c(e.modifiers, t) : Ld, p = q(e.processor?.normalize) ? e.processor.normalize : Bd, m = q(e.processor?.interpolate) ? e.processor.interpolate : Vd, h = {
		list: s,
		named: u,
		plural: a,
		linked: (e, ...t) => {
			let [n, r] = t, i = "text", a = "";
			t.length === 1 ? X(n) ? (a = n.modifier || a, i = n.type || i) : J(n) && (a = n || a) : t.length === 2 && (J(n) && (a = n || a), J(r) && (i = r || i));
			let o = d(e, !0)(h), s = o === "" || o === void 0 ? e : o, c = i === "vnode" && K(s) && a ? s[0] : s;
			if (!a) return c;
			let l = f(a);
			return q(l) ? l(c, i) : c;
		},
		message: d,
		type: J(e.processor?.type) ? e.processor.type : zd,
		interpolate: m,
		normalize: p,
		values: W(G(), o, c, l ? {
			count: u("count"),
			n: u("n")
		} : {})
	};
	return h;
}
var Gd = () => "", Kd = (e) => q(e), qd = (e) => J(e) || $l(e) || Kd(e);
function Jd(e, ...t) {
	let { fallbackFormat: n, postTranslation: r, unresolving: i, messageCompiler: a, fallbackLocale: o, messages: s } = e, [c, l] = tf(...t), u = Y(l.missingWarn) ? l.missingWarn : e.missingWarn, d = Y(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, f = Y(l.escapeParameter) ? l.escapeParameter : e.escapeParameter, p = !!l.resolvedMessage, m = J(l.default) || Y(l.default) ? Y(l.default) ? a ? c : () => c : l.default : n ? a ? c : () => c : null, h = n || m != null && (J(m) || q(m)), g = Iu(e, l);
	f && Yd(l);
	let [_, v, y] = p ? [
		c,
		g,
		_c(s, g) || G()
	] : Qd(e, c, g, o, d, u), b = _, x = c;
	if (!p && !qd(b) && h && (b = m, x = b), !p && (!qd(b) || !J(v))) return i ? -1 : c;
	let S = !1, C = Kd(b) ? b : $d(e, c, v, b, x, () => {
		S = !0;
	});
	if (S) return b;
	let ee = e.processor == null ? C[Cu] : void 0, te = ef(e, C, ee === void 0 ? Wd(rf(e, v, y, l, f)) : void 0, ee), w = r ? r(te, c) : te;
	if (f && J(w) && (w = fl(w)), __INTLIFY_PROD_DEVTOOLS__) {
		let t = {
			timestamp: Date.now(),
			key: J(c) ? c : Kd(b) ? b.key : "",
			locale: v || (Kd(b) ? b.locale : ""),
			format: J(b) ? b : Kd(b) ? b.source : "",
			message: w
		};
		t.meta = W({}, e.__meta, /* @__PURE__ */ fd() || {}), Mu(t);
	}
	return w;
}
function Yd(e) {
	if (K(e.list) && (e.list = e.list.map((e) => J(e) ? Tc(e) : e)), X(e.named)) {
		let t = e.named, n = G();
		for (let e of Object.keys(t)) {
			let r = t[e];
			n[e] = J(r) ? Tc(r) : r;
		}
		e.named = n;
	}
}
function Xd(e) {
	return J(e) ? e : Tc(Sc(e));
}
function Zd(e, t) {
	return !t || q(e?.interpolate) ? e : W({}, e, { interpolate: Xd });
}
function Qd(e, t, n, r, i, a) {
	let { messages: o, onWarn: s, messageResolver: c, localeFallbacker: l } = e, u = l(e, r, n), d = G(), f, p = null;
	for (let n = 0; n < u.length && (f = u[n], d = _c(o, f) || G(), (p = c(d, t)) === null && (p = _c(d, t)), !qd(p)); n++) if (!Cd(f, u)) {
		let n = yd(e, t, f, a, "translate");
		n !== t && (p = n);
	}
	return [
		p,
		f,
		d
	];
}
function $d(e, t, n, r, i, a) {
	let { messageCompiler: o, warnHtmlMessage: s } = e;
	if (Kd(r)) {
		let e = r;
		return e.locale = e.locale || n, e.key = e.key || t, e;
	}
	if (o == null) {
		let e = (() => r);
		return e.locale = n, e.key = t, e;
	}
	let c = o(r, nf(e, n, i, r, s, a));
	return c.locale = n, c.key = t, c.source = r, c;
}
function ef(e, t, n, r) {
	return n ? t(n) : r;
}
function tf(...e) {
	let [t, n, r] = e, i = G();
	if (!J(t) && !cc(t) && !Kd(t) && !$l(t)) throw Fu(Pu.INVALID_ARGUMENT);
	let a = cc(t) ? String(t) : (Kd(t), t);
	return cc(n) ? i.plural = n : J(n) ? i.default = n : Z(n) && !dc(n) ? i.named = n : K(n) && (i.list = n), cc(r) ? i.plural = r : J(r) ? i.default = r : Z(r) && W(i, r), [a, i];
}
function nf(e, t, n, r, i, a) {
	return {
		locale: t,
		key: n,
		warnHtmlMessage: i,
		onError: (e) => {
			throw a && a(e), e;
		},
		onCacheKey: (e) => oc(t, n, e)
	};
}
function rf(e, t, n, r, i) {
	let { modifiers: a, pluralRules: o, messageResolver: s, fallbackLocale: c, fallbackWarn: l, missingWarn: u, fallbackContext: d } = e, f = {
		locale: t,
		modifiers: a,
		pluralRules: o,
		messages: (r, i) => {
			let a = s(n, r);
			if (a == null && (d || i)) {
				let [n, , i] = Qd(d || e, r, t, c, l, u);
				a = n ?? s(i, r);
			}
			if (J(a) || $l(a)) {
				let n = !1, i = $d(e, r, t, a, r, () => {
					n = !0;
				});
				return n ? Gd : i;
			}
			return Kd(a) ? a : Gd;
		}
	}, p = Zd(e.processor, i);
	return p && (f.processor = p), r.list && (f.list = r.list), r.named && (f.named = r.named), cc(r.plural) && (f.pluralIndex = r.plural), f;
}
Ql();
// node_modules/vue-i18n/dist/vue-i18n.mjs
var af = "11.4.25";
function of() {
	typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (mc().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (mc().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (mc().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (mc().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
var $ = {
	UNEXPECTED_RETURN_TYPE: 24,
	INVALID_ARGUMENT: 25,
	MUST_BE_CALL_SETUP_TOP: 26,
	NOT_INSTALLED: 27,
	REQUIRED_VALUE: 28,
	INVALID_VALUE: 29,
	CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN: 30,
	NOT_INSTALLED_WITH_PROVIDE: 31,
	UNEXPECTED_ERROR: 32,
	NOT_COMPATIBLE_LEGACY_VUE_I18N: 33,
	NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
};
function sf(e, ...t) {
	return _l(e, null, void 0);
}
$.UNEXPECTED_RETURN_TYPE, $.INVALID_ARGUMENT, $.MUST_BE_CALL_SETUP_TOP, $.NOT_INSTALLED, $.UNEXPECTED_ERROR, $.REQUIRED_VALUE, $.INVALID_VALUE, $.CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN, $.NOT_INSTALLED_WITH_PROVIDE, $.NOT_COMPATIBLE_LEGACY_VUE_I18N, $.NOT_AVAILABLE_COMPOSITION_IN_LEGACY;
var cf = /* #__PURE__*/ ac("__translateVNode"), lf = /* #__PURE__*/ ac("__datetimeParts"), uf = /* #__PURE__*/ ac("__numberParts"), df = ac("__setPluralRules");
ac("__intlifyMeta");
var ff = /* #__PURE__*/ ac("__injectWithOption"), pf = /* #__PURE__*/ ac("__dispose"), mf = {
	FALLBACK_TO_ROOT: 10,
	NOT_FOUND_PARENT_SCOPE: 11,
	IGNORE_OBJ_FLATTEN: 12,
	DEPRECATE_LEGACY_MODE: 13,
	DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE: 14,
	DUPLICATE_USE_I18N_CALLING: 15,
	IGNORE_UNSAFE_LOCALE: 16
};
mf.FALLBACK_TO_ROOT, mf.NOT_FOUND_PARENT_SCOPE, mf.IGNORE_OBJ_FLATTEN, mf.DEPRECATE_LEGACY_MODE, mf.DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE, mf.DUPLICATE_USE_I18N_CALLING, mf.IGNORE_UNSAFE_LOCALE;
var hf = null;
{
	let e = mc().__VUE_INSTANCE_SETTERS__;
	K(e) && e.push((e) => {
		hf = e;
	});
}
function gf(e) {
	return !!vc(e);
}
function _f(e) {
	if (!X(e) || $l(e)) return e;
	for (let t in e) if (gc(e, t)) {
		if (!t.includes(".")) X(e[t]) && _f(e[t]);
		else {
			let n = t.split("."), r = n.length - 1, i = e, a = !1;
			for (let e = 0; e < r; e++) {
				if (n[e] === "__proto__") throw Error(`unsafe key: ${n[e]}`);
				if (n[e] in i || (i[n[e]] = G()), !X(i[n[e]]) || $l(i[n[e]]) && (_u.includes(n[e + 1]) || n[e + 1] === "cacheKey")) {
					a = !0;
					break;
				}
				i = i[n[e]];
			}
			a || (i[n[r]] = e[t], delete e[t]);
			let o = i[n[r]];
			X(o) && _f(o);
		}
	}
	return e;
}
function vf(e, t) {
	let { messages: n, __i18n: r, messageResolver: i, flatJson: a } = t, o = Z(n) ? n : K(r) ? G() : { [e]: G() };
	if (K(r) && r.forEach((e) => {
		if ("locale" in e && "resource" in e) {
			let { locale: t, resource: n } = e;
			if (t) {
				if (gf(t)) return;
				o[t] = _c(o, t) || G(), ml(n, o[t]);
			} else ml(n, o);
		} else J(e) && ml(JSON.parse(e), o);
	}), i == null && a) for (let e in o) gc(o, e) && _f(o[e]);
	return o;
}
function yf(e) {
	return e.type;
}
function bf(e, t, n) {
	let r = X(t.messages) ? t.messages : G();
	"__i18nGlobal" in n && (r = vf(e.locale.value, {
		messages: r,
		__i18n: n.__i18nGlobal
	}));
	let i = Object.keys(r);
	if (i.length && i.forEach((t) => {
		e.mergeLocaleMessage(t, r[t]);
	}), X(t.datetimeFormats)) {
		let n = Object.keys(t.datetimeFormats);
		n.length && n.forEach((n) => {
			e.mergeDateTimeFormat(n, t.datetimeFormats[n]);
		});
	}
	if (X(t.numberFormats)) {
		let n = Object.keys(t.numberFormats);
		n.length && n.forEach((n) => {
			e.mergeNumberFormat(n, t.numberFormats[n]);
		});
	}
}
function xf(e) {
	return ho(eo, null, e, 0);
}
function Sf() {
	return hf ?? jo();
}
function Cf(e) {
	return e.scope;
}
function wf(e, t) {
	let n = Cf(e);
	n.active ? n.run(() => Pt(t)) : t();
}
var Tf = () => [], Ef = () => !1, Df = 0;
function Of(e) {
	return ((t, n, r, i) => e(n, r, Sf() || void 0, i));
}
function kf(e = {}) {
	let { __root: t, __injectWithOption: n } = e, r = t === void 0, i = e.flatJson, a = ic ? rr : ir, o = !Y(e.inheritLocale) || e.inheritLocale, s = a(t && o ? t.locale.value : J(e.locale) ? e.locale : nd), c = a(t && o ? t.fallbackLocale.value : J(e.fallbackLocale) || K(e.fallbackLocale) || Z(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s.value), l = a(vf(s.value, e)), u = a(Z(e.datetimeFormats) ? e.datetimeFormats : { [s.value]: {} }), d = a(Z(e.numberFormats) ? e.numberFormats : { [s.value]: {} }), f = t ? t.missingWarn : Y(e.missingWarn) || uc(e.missingWarn) ? e.missingWarn : !0, p = t ? t.fallbackWarn : Y(e.fallbackWarn) || uc(e.fallbackWarn) ? e.fallbackWarn : !0, m = t ? t.fallbackRoot : !Y(e.fallbackRoot) || e.fallbackRoot, h = !!e.fallbackFormat, g = q(e.missing) ? e.missing : null, _ = q(e.missing) ? Of(e.missing) : null, v = q(e.postTranslation) ? e.postTranslation : null, y = t ? t.warnHtmlMessage : !Y(e.warnHtmlMessage) || e.warnHtmlMessage, b = !!e.escapeParameter, x = t ? t.modifiers : Z(e.modifiers) ? e.modifiers : {}, S = e.pluralRules || t && t.pluralRules, C;
	C = (() => {
		r && md(null);
		let t = {
			version: af,
			locale: s.value,
			fallbackLocale: c.value,
			messages: l.value,
			modifiers: x,
			pluralRules: S,
			missing: _ === null ? void 0 : _,
			missingWarn: f,
			fallbackWarn: p,
			fallbackFormat: h,
			unresolving: !0,
			postTranslation: v === null ? void 0 : v,
			warnHtmlMessage: y,
			escapeParameter: b,
			messageResolver: e.messageResolver,
			messageCompiler: e.messageCompiler,
			__meta: { framework: "vue" }
		};
		t.datetimeFormats = u.value, t.numberFormats = d.value;
		let n = _d(t);
		return r && md(n), n;
	})(), xd(C, s.value, c.value);
	function ee() {
		return [
			s.value,
			c.value,
			l.value,
			u.value,
			d.value
		];
	}
	let te = qo({
		get: () => s.value,
		set: (e) => {
			C.locale = e, s.value = e;
		}
	});
	function w(e) {
		r || (C.fallbackContext = hd());
		try {
			return e();
		} finally {
			r || (C.fallbackContext = void 0);
		}
	}
	function ne(e) {
		w(() => xd(C, s.value, e));
	}
	let T = qo({
		get: () => c.value,
		set: (e) => {
			c.value = e, C.fallbackLocale = c.value, ne(c.value);
		}
	}), re = qo(() => l.value), ie = /* #__PURE__*/ qo(() => u.value), E = /* #__PURE__*/ qo(() => d.value);
	function ae() {
		return q(v) ? v : null;
	}
	function oe(e) {
		v = e, C.postTranslation = e;
	}
	function se() {
		return g;
	}
	function ce(e) {
		e !== null && (_ = Of(e)), g = e, C.missing = _;
	}
	let le = (e, n, r, i, a, o) => {
		ee();
		let s;
		try {
			__INTLIFY_PROD_DEVTOOLS__, s = w(() => e(C));
		} finally {
			__INTLIFY_PROD_DEVTOOLS__;
		}
		if (r !== "translate exists" && cc(s) && s === -1 || r === "translate exists" && !s) {
			let [e, r] = n();
			return t && m ? i(t) : a(e);
		}
		if (o(s)) return s;
		/* istanbul ignore next */
		throw sf($.UNEXPECTED_RETURN_TYPE);
	};
	function ue(...e) {
		return le((t) => Reflect.apply(Jd, null, [t, ...e]), () => tf(...e), "translate", (t) => Reflect.apply(t.t, t, [...e]), (e) => e, (e) => J(e));
	}
	function de(e) {
		return e.map((e) => J(e) || cc(e) || Y(e) ? xf(String(e)) : e);
	}
	let fe = {
		normalize: de,
		interpolate: (e) => e,
		type: "vnode"
	};
	function pe(e) {
		S = e, C.pluralRules = S;
	}
	function me(e, t) {
		let n = ge(e), r = C.messageResolver(n, t);
		return r === null ? _c(n, t) : r;
	}
	function he(e) {
		let t = null, n = C.localeFallbacker(C, c.value, s.value);
		for (let r = 0; r < n.length; r++) {
			let i = me(n[r], e);
			if (i != null) {
				t = i;
				break;
			}
		}
		return t;
	}
	function ge(e) {
		return _c(l.value, e) || {};
	}
	function _e(e, t) {
		gf(e) || (i && _f(t), l.value[e] = t, C.messages = l.value);
	}
	function ve(e, t) {
		gf(e) || (l.value[e] = _c(l.value, e) || {}, i && _f(t), ml(t, l.value[e]), C.messages = l.value);
	}
	Df++, Qr(c, () => ne(c.value), {
		deep: !0,
		flush: "sync"
	}), t && ic && (Qr(t.locale, (e) => {
		o && (s.value = e, C.locale = e, xd(C, s.value, c.value));
	}), Qr(t.fallbackLocale, (e) => {
		o && (c.value = e, C.fallbackLocale = c.value, xd(C, s.value, c.value));
	}));
	let D = {
		id: Df,
		locale: te,
		fallbackLocale: T,
		get inheritLocale() {
			return o;
		},
		set inheritLocale(e) {
			o = e, e && t && (te.value = t.locale.value, T.value = t.fallbackLocale.value);
		},
		get availableLocales() {
			return Object.keys(l.value).sort();
		},
		messages: re,
		get modifiers() {
			return x;
		},
		get pluralRules() {
			return S || {};
		},
		get isGlobal() {
			return r;
		},
		get missingWarn() {
			return f;
		},
		set missingWarn(e) {
			f = e, C.missingWarn = f;
		},
		get fallbackWarn() {
			return p;
		},
		set fallbackWarn(e) {
			p = e, C.fallbackWarn = p;
		},
		get fallbackRoot() {
			return m;
		},
		set fallbackRoot(e) {
			m = e;
		},
		get fallbackFormat() {
			return h;
		},
		set fallbackFormat(e) {
			h = e, C.fallbackFormat = h;
		},
		get warnHtmlMessage() {
			return y;
		},
		set warnHtmlMessage(e) {
			y = e, C.warnHtmlMessage = e;
		},
		get escapeParameter() {
			return b;
		},
		set escapeParameter(e) {
			b = e, C.escapeParameter = e;
		},
		t: ue,
		getLocaleMessage: ge,
		setLocaleMessage: _e,
		mergeLocaleMessage: ve,
		getPostTranslationHandler: ae,
		setPostTranslationHandler: oe,
		getMissingHandler: se,
		setMissingHandler: ce,
		[df]: pe
	};
	return D.datetimeFormats = ie, D.numberFormats = E, D.rt = function(...e) {
		let [t, n, r] = e;
		if (r && !X(r)) throw sf($.INVALID_ARGUMENT);
		return ue(t, n, W({ resolvedMessage: !0 }, r || {}));
	}, D.te = function(e, t) {
		return le(() => {
			if (!e) return !1;
			let n = J(t) ? t : s.value, r = J(t) ? [n] : C.localeFallbacker(C, c.value, n);
			for (let t = 0; t < r.length; t++) if (qd(me(r[t], e))) return !0;
			return !1;
		}, () => [e], "translate exists", (n) => Reflect.apply(n.te, n, [e, t]), Ef, (e) => Y(e));
	}, D.tm = function(e) {
		return he(e) ?? (t && t.tm(e) || {});
	}, D.d = function(...e) {
		return le((t) => Reflect.apply(kd, null, [t, ...e]), () => jd(...e), "datetime format", (t) => Reflect.apply(t.d, t, [...e]), () => "", (e) => J(e) || K(e));
	}, D.n = function(...e) {
		return le((t) => Reflect.apply(Nd, null, [t, ...e]), () => Fd(...e), "number format", (t) => Reflect.apply(t.n, t, [...e]), () => "", (e) => J(e) || K(e));
	}, D.getDateTimeFormat = function(e) {
		return _c(u.value, e) || {};
	}, D.setDateTimeFormat = function(e, t) {
		gf(e) || (u.value[e] = t, C.datetimeFormats = u.value, Md(C, e, t));
	}, D.mergeDateTimeFormat = function(e, t) {
		gf(e) || (u.value[e] = W(_c(u.value, e) || {}, t), C.datetimeFormats = u.value, Md(C, e, t));
	}, D.getNumberFormat = function(e) {
		return _c(d.value, e) || {};
	}, D.setNumberFormat = function(e, t) {
		gf(e) || (d.value[e] = t, C.numberFormats = d.value, Id(C, e, t));
	}, D.mergeNumberFormat = function(e, t) {
		gf(e) || (d.value[e] = W(_c(d.value, e) || {}, t), C.numberFormats = d.value, Id(C, e, t));
	}, D[ff] = n, D[cf] = function(...e) {
		return le((t) => {
			let n, r = t;
			try {
				r.processor = fe, n = Reflect.apply(Jd, null, [r, ...e]);
			} finally {
				r.processor = null;
			}
			return n;
		}, () => tf(...e), "translate", (t) => t[cf](...e), (e) => [xf(e)], (e) => K(e));
	}, D[lf] = function(...e) {
		return le((t) => Reflect.apply(kd, null, [t, ...e]), () => jd(...e), "datetime format", (t) => t[lf](...e), Tf, (e) => J(e) || K(e));
	}, D[uf] = function(...e) {
		return le((t) => Reflect.apply(Nd, null, [t, ...e]), () => Fd(...e), "number format", (t) => t[uf](...e), Tf, (e) => J(e) || K(e));
	}, D;
}
var Af = /* @__PURE__ */ new WeakMap();
function jf(e) {
	if (!uc(e)) return !e;
	let t = Af.get(e);
	return t || (t = RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), Af.set(e, t), Af.set(t, e)), t;
}
function Mf(e) {
	let t = J(e.locale) ? e.locale : nd, n = J(e.fallbackLocale) || K(e.fallbackLocale) || Z(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, r = q(e.missing) ? e.missing : void 0, i = Y(e.silentTranslationWarn) || uc(e.silentTranslationWarn) ? jf(e.silentTranslationWarn) : !0, a = Y(e.silentFallbackWarn) || uc(e.silentFallbackWarn) ? jf(e.silentFallbackWarn) : !0, o = !Y(e.fallbackRoot) || e.fallbackRoot, s = !!e.formatFallbackMessages, c = Z(e.modifiers) ? e.modifiers : {}, l = e.pluralizationRules, u = q(e.postTranslation) ? e.postTranslation : void 0, d = !J(e.warnHtmlInMessage) || e.warnHtmlInMessage !== "off", f = !!e.escapeParameterHtml, p = !Y(e.sync) || e.sync, m = e.messages;
	if (Z(e.sharedMessages)) {
		let t = e.sharedMessages;
		m = Object.keys(t).reduce((e, n) => (gf(n) || W(_c(e, n) || (e[n] = {}), t[n]), e), m || {});
	}
	let { __i18n: h, __root: g, __injectWithOption: _ } = e, v = e.datetimeFormats, y = e.numberFormats, b = e.flatJson;
	return {
		locale: t,
		fallbackLocale: n,
		messages: m,
		flatJson: b,
		datetimeFormats: v,
		numberFormats: y,
		missing: r,
		missingWarn: i,
		fallbackWarn: a,
		fallbackRoot: o,
		fallbackFormat: s,
		modifiers: c,
		pluralRules: l,
		postTranslation: u,
		warnHtmlMessage: d,
		escapeParameter: f,
		messageResolver: e.messageResolver,
		inheritLocale: p,
		__i18n: h,
		__root: g,
		__injectWithOption: _
	};
}
function Nf(e = {}) {
	let t = kf(Mf(e)), { __extender: n } = e, r = {
		id: t.id,
		get locale() {
			return t.locale.value;
		},
		set locale(e) {
			t.locale.value = e;
		},
		get fallbackLocale() {
			return t.fallbackLocale.value;
		},
		set fallbackLocale(e) {
			t.fallbackLocale.value = e;
		},
		get messages() {
			return t.messages.value;
		},
		get datetimeFormats() {
			return t.datetimeFormats.value;
		},
		get numberFormats() {
			return t.numberFormats.value;
		},
		get availableLocales() {
			return t.availableLocales;
		},
		get missing() {
			return t.getMissingHandler();
		},
		set missing(e) {
			t.setMissingHandler(e);
		},
		get silentTranslationWarn() {
			return jf(t.missingWarn);
		},
		set silentTranslationWarn(e) {
			t.missingWarn = jf(e);
		},
		get silentFallbackWarn() {
			return jf(t.fallbackWarn);
		},
		set silentFallbackWarn(e) {
			t.fallbackWarn = jf(e);
		},
		get modifiers() {
			return t.modifiers;
		},
		get formatFallbackMessages() {
			return t.fallbackFormat;
		},
		set formatFallbackMessages(e) {
			t.fallbackFormat = e;
		},
		get postTranslation() {
			return t.getPostTranslationHandler();
		},
		set postTranslation(e) {
			t.setPostTranslationHandler(e);
		},
		get sync() {
			return t.inheritLocale;
		},
		set sync(e) {
			t.inheritLocale = e;
		},
		get warnHtmlInMessage() {
			return t.warnHtmlMessage ? "warn" : "off";
		},
		set warnHtmlInMessage(e) {
			t.warnHtmlMessage = e !== "off";
		},
		get escapeParameterHtml() {
			return t.escapeParameter;
		},
		set escapeParameterHtml(e) {
			t.escapeParameter = e;
		},
		get pluralizationRules() {
			return t.pluralRules || {};
		},
		__composer: t,
		t(...e) {
			return Reflect.apply(t.t, t, [...e]);
		},
		rt(...e) {
			return Reflect.apply(t.rt, t, [...e]);
		},
		te(e, n) {
			return t.te(e, n);
		},
		tm(e) {
			return t.tm(e);
		},
		getLocaleMessage(e) {
			return t.getLocaleMessage(e);
		},
		setLocaleMessage(e, n) {
			t.setLocaleMessage(e, n);
		},
		mergeLocaleMessage(e, n) {
			t.mergeLocaleMessage(e, n);
		},
		d(...e) {
			return Reflect.apply(t.d, t, [...e]);
		},
		getDateTimeFormat(e) {
			return t.getDateTimeFormat(e);
		},
		setDateTimeFormat(e, n) {
			t.setDateTimeFormat(e, n);
		},
		mergeDateTimeFormat(e, n) {
			t.mergeDateTimeFormat(e, n);
		},
		n(...e) {
			return Reflect.apply(t.n, t, [...e]);
		},
		getNumberFormat(e) {
			return t.getNumberFormat(e);
		},
		setNumberFormat(e, n) {
			t.setNumberFormat(e, n);
		},
		mergeNumberFormat(e, n) {
			t.mergeNumberFormat(e, n);
		}
	};
	return r.__extender = n, r;
}
function Pf(e, t, n) {
	return {
		beforeCreate() {
			let r = Sf();
			/* istanbul ignore if */
			if (!r) throw sf($.UNEXPECTED_ERROR);
			let i = this.$options;
			if (i.i18n) {
				let r = W({}, i.i18n);
				if (i.__i18n && (r.__i18n = i.__i18n), r.__root = t, this === this.$root) this.$i18n = Ff(e, r);
				else {
					r.__injectWithOption = !0, r.__extender = n.__vueI18nExtend, this.$i18n = Nf(r);
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else if (i.__i18n) {
				if (this === this.$root) this.$i18n = Ff(e, i);
				else {
					this.$i18n = Nf({
						__i18n: i.__i18n,
						__injectWithOption: !0,
						__extender: n.__vueI18nExtend,
						__root: t
					});
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else this.$i18n = e;
			i.__i18nGlobal && bf(t, i, i), this.$t = (...e) => this.$i18n.t(...e), this.$rt = (...e) => this.$i18n.rt(...e), this.$te = (e, t) => this.$i18n.te(e, t), this.$d = (...e) => this.$i18n.d(...e), this.$n = (...e) => this.$i18n.n(...e), this.$tm = (e) => this.$i18n.tm(e), n.__setInstance(r, this.$i18n);
			let a = this.$i18n;
			wf(r, () => {
				a.__disposer && (a.__disposer(), delete a.__disposer, delete a.__extender), n.__deleteInstance(r);
			});
		},
		mounted() {},
		unmounted() {
			let e = Sf();
			/* istanbul ignore if */
			if (!e) throw sf($.UNEXPECTED_ERROR);
			let t = this.$i18n;
			t && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, t?.__disposer && (t.__disposer(), delete t.__disposer, delete t.__extender), n.__deleteInstance(e), delete this.$i18n);
		}
	};
}
function Ff(e, t) {
	e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[df](t.pluralizationRules || e.pluralizationRules);
	let n = vf(e.locale, {
		messages: t.messages,
		__i18n: t.__i18n
	});
	return Object.keys(n).forEach((t) => e.mergeLocaleMessage(t, n[t])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((n) => e.mergeDateTimeFormat(n, t.datetimeFormats[n])), t.numberFormats && Object.keys(t.numberFormats).forEach((n) => e.mergeNumberFormat(n, t.numberFormats[n])), e;
}
var If = {
	tag: { type: [String, Object] },
	locale: { type: String },
	scope: {
		type: String,
		validator: (e) => e === "parent" || e === "global",
		default: "parent"
	},
	i18n: { type: Object }
};
function Lf({ slots: e }, t) {
	return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((e, t) => [...e, ...t.type === B ? t.children : [t]], []) : t.reduce((t, n) => {
		let r = e[n];
		return r && (t[n] = r()), t;
	}, G());
}
function Rf() {
	return B;
}
var zf = /* @__PURE__ */ li({
	name: "i18n-t",
	props: W({
		keypath: {
			type: String,
			required: !0
		},
		plural: {
			type: [Number, String],
			validator: (e) => cc(e) || !isNaN(e)
		}
	}, If),
	setup(e, t) {
		let { slots: n, attrs: r } = t, i = e.i18n || Xf({
			useScope: e.scope,
			__useComponent: !0
		});
		return () => {
			let a = () => {
				let r = Object.keys(n).filter((e) => e[0] !== "_"), a = G();
				e.locale && (a.locale = e.locale), e.plural !== void 0 && (a.plural = J(e.plural) ? +e.plural : e.plural);
				let o = Lf(t, r);
				return i[cf](e.keypath, o, a);
			}, o = W(G(), r), s = J(e.tag) || X(e.tag) ? e.tag : Rf();
			return X(s) ? Jo(s, o, { default: a }) : Jo(s, o, a());
		};
	}
});
function Bf(e) {
	return K(e) && !J(e[0]);
}
function Vf(e, t, n, r) {
	let { slots: i, attrs: a } = t;
	return () => {
		let t = () => {
			let t = { part: !0 }, a = G();
			e.locale && (t.locale = e.locale), J(e.format) ? t.key = e.format : X(e.format) && (J(e.format.key) && (t.key = e.format.key), a = Object.keys(e.format).reduce((t, r) => n.includes(r) ? W(G(), t, { [r]: e.format[r] }) : t, G()));
			let o = r(e.value, t, a), s = [t.key];
			return K(o) ? s = o.map((e, t) => {
				let n = i[e.type], r = n ? n({
					[e.type]: e.value,
					index: t,
					parts: o
				}) : [e.value];
				return Bf(r) && (r[0].key = `${e.type}-${t}`), r;
			}) : J(o) && (s = [o]), s;
		}, o = W(G(), a), s = J(e.tag) || X(e.tag) ? e.tag : Rf();
		return X(s) ? Jo(s, o, { default: t }) : Jo(s, o, t());
	};
}
var Hf = /* @__PURE__ */ li({
	name: "i18n-n",
	props: W({
		value: {
			type: Number,
			required: !0
		},
		format: { type: [String, Object] }
	}, If),
	setup(e, t) {
		let n = e.i18n || Xf({
			useScope: e.scope,
			__useComponent: !0
		});
		return Vf(e, t, Pd, (...e) => n[uf](...e));
	}
});
function Uf(e, t) {
	let n = e;
	if (e.mode === "composition") return n.__getInstance(t) || e.global;
	{
		let r = n.__getInstance(t);
		return r == null ? e.global.__composer : r.__composer;
	}
}
function Wf(e) {
	let t = (t) => {
		let { instance: n, value: r } = t;
		/* istanbul ignore if */
		if (!n || !n.$) throw sf($.UNEXPECTED_ERROR);
		let i = Uf(e, n.$), a = Gf(r);
		return [Reflect.apply(i.t, i, [...Kf(a)]), i];
	};
	return {
		created: (e, n) => {
			let [r, i] = t(n);
			if (ic) {
				let t = Cf(n.instance.$);
				t.active && (e.__i18nWatcher = t.run(() => Qr(i.locale, () => {
					n.instance && n.instance.$forceUpdate();
				})));
			}
			e.__composer = i, e.textContent = r;
		},
		unmounted: (e) => {
			ic && e.__i18nWatcher && (e.__i18nWatcher(), e.__i18nWatcher = void 0, delete e.__i18nWatcher), e.__composer && (e.__composer = void 0, delete e.__composer);
		},
		beforeUpdate: (e, { value: t }) => {
			if (e.__composer) {
				let n = e.__composer, r = Gf(t);
				e.textContent = Reflect.apply(n.t, n, [...Kf(r)]);
			}
		},
		getSSRProps: (e) => {
			let [n] = t(e);
			return { textContent: n };
		}
	};
}
function Gf(e) {
	if (J(e)) return { path: e };
	if (Z(e)) {
		if (!("path" in e)) throw sf($.REQUIRED_VALUE, "path");
		return e;
	}
	throw sf($.INVALID_VALUE);
}
function Kf(e) {
	let { path: t, locale: n, args: r, choice: i, plural: a } = e, o = {}, s = r || {};
	return J(n) && (o.locale = n), cc(i) && (o.plural = i), cc(a) && (o.plural = a), [
		t,
		s,
		o
	];
}
function qf(e, t, ...n) {
	let r = Z(n[0]) ? n[0] : {};
	(!Y(r.globalInstall) || r.globalInstall) && ([zf.name, "I18nT"].forEach((t) => e.component(t, zf)), [Hf.name, "I18nN"].forEach((t) => e.component(t, Hf)), [sp.name, "I18nD"].forEach((t) => e.component(t, sp))), e.directive("t", Wf(t));
}
var Jf = /* #__PURE__*/ ac("global-vue-i18n");
function Yf(e = {}) {
	let t = __VUE_I18N_LEGACY_API__ && Y(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = !Y(e.globalInjection) || e.globalInjection, r = /* @__PURE__ */ new Map(), [i, a] = Zf(e, t), o = /* #__PURE__*/ ac("");
	function s(e) {
		return r.get(e) || null;
	}
	function c(e, t) {
		r.set(e, t);
	}
	function l(e) {
		r.delete(e);
	}
	let u = {
		get mode() {
			return __VUE_I18N_LEGACY_API__ && t ? "legacy" : "composition";
		},
		install(e, ...r) {
			if (e.__VUE_I18N_SYMBOL__ = o, e.provide(e.__VUE_I18N_SYMBOL__, u), Z(r[0])) {
				let e = r[0];
				u.__composerExtend = e.__composerExtend, u.__vueI18nExtend = e.__vueI18nExtend;
			}
			let i = null;
			!t && n && (i = op(e, u.global)), __VUE_I18N_FULL_INSTALL__ && qf(e, u, ...r), __VUE_I18N_LEGACY_API__ && t && e.mixin(Pf(a, a.__composer, u));
			let s = e.unmount;
			e.unmount = () => {
				i && i(), u.dispose(), s();
			};
		},
		get global() {
			return a;
		},
		dispose() {
			i.stop();
		},
		__instances: r,
		__getInstance: s,
		__setInstance: c,
		__deleteInstance: l
	};
	return u;
}
function Xf(e = {}) {
	let t = Sf();
	if (t == null) throw sf($.MUST_BE_CALL_SETUP_TOP);
	if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__) throw sf($.NOT_INSTALLED);
	let n = Qf(t), r = ep(n), i = yf(t), a = $f(e, i);
	if (a === "global") return bf(r, e, i), r;
	if (a === "parent") {
		let i = tp(n, t, e.__useComponent);
		return i ??= r, i;
	}
	if (a === "isolated") {
		if (n.mode !== "composition") throw sf($.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
		let i = n, a = W({}, e);
		a.__root = tp(n, t) || r;
		let o = kf(a);
		return i.__composerExtend && (o[pf] = i.__composerExtend(o)), Nt() && Pt(() => {
			let e = o[pf];
			e && (e(), delete o[pf]);
		}), o;
	}
	let o = n, s = o.__getInstance(t);
	if (s == null) {
		let n = W({}, e);
		"__i18n" in i && (n.__i18n = i.__i18n), r && (n.__root = r), s = kf(n), o.__composerExtend && (s[pf] = o.__composerExtend(s)), o.__setInstance(t, s), rp(o, t, s);
	}
	return s;
}
function Zf(e, t) {
	let n = Mt(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => Nf(e)) : n.run(() => kf(e));
	if (r == null) throw sf($.UNEXPECTED_ERROR);
	return [n, r];
}
function Qf(e) {
	let t = Jr(e.isCE ? Jf : e.appContext.app.__VUE_I18N_SYMBOL__);
	/* istanbul ignore if */
	if (!t) throw sf(e.isCE ? $.NOT_INSTALLED_WITH_PROVIDE : $.UNEXPECTED_ERROR);
	return t;
}
function $f(e, t) {
	return dc(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function ep(e) {
	return e.mode === "composition" ? e.global : e.global.__composer;
}
function tp(e, t, n = !1) {
	let r = null, i = t.root, a = np(t, n);
	for (; a != null;) {
		let t = e;
		if (e.mode === "composition") r = t.__getInstance(a);
		else if (__VUE_I18N_LEGACY_API__) {
			let e = t.__getInstance(a);
			e != null && (r = e.__composer, n && r && !r[ff] && (r = null));
		}
		if (r != null || i === a) break;
		a = a.parent;
	}
	return r;
}
function np(e, t = !1) {
	return e == null ? null : t && e.vnode.ctx || e.parent;
}
function rp(e, t, n) {
	wi(() => {}, t), wf(t, () => {
		let r = n;
		e.__deleteInstance(t);
		let i = r[pf];
		i && (i(), delete r[pf]);
	});
}
var ip = [
	"locale",
	"fallbackLocale",
	"availableLocales"
], ap = [
	"t",
	"rt",
	"d",
	"n",
	"tm",
	"te"
];
function op(e, t) {
	let n = Object.create(null);
	return ip.forEach((e) => {
		let r = Object.getOwnPropertyDescriptor(t, e);
		if (!r) throw sf($.UNEXPECTED_ERROR);
		let i = /* @__PURE__ */ nr(r.value) ? {
			get() {
				return r.value.value;
			},
			set(e) {
				r.value.value = e;
			}
		} : { get() {
			return r.get && r.get();
		} };
		Object.defineProperty(n, e, i);
	}), e.config.globalProperties.$i18n = n, ap.forEach((n) => {
		let r = Object.getOwnPropertyDescriptor(t, n);
		if (!r || !r.value) throw sf($.UNEXPECTED_ERROR);
		Object.defineProperty(e.config.globalProperties, `$${n}`, r);
	}), () => {
		delete e.config.globalProperties.$i18n, ap.forEach((t) => {
			delete e.config.globalProperties[`$${t}`];
		});
	};
}
var sp = /* @__PURE__ */ li({
	name: "i18n-d",
	props: W({
		value: {
			type: [Number, Date],
			required: !0
		},
		format: { type: [String, Object] }
	}, If),
	setup(e, t) {
		let n = e.i18n || Xf({
			useScope: e.scope,
			__useComponent: !0
		});
		return Vf(e, t, Ad, (...e) => n[lf](...e));
	}
});
if (of(), od(Ou), cd($u), ud(Bu), __INTLIFY_PROD_DEVTOOLS__) {
	let e = mc();
	e.__INTLIFY__ = !0, Au(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
// frontend/ActivationPeriods.vue?vue&type=script&setup=true&lang.ts
var cp = ["aria-pressed", "disabled"], lp = { class: "muted" }, up = { class: "muted" }, dp = { class: "list" }, fp = ["onClick"], pp = ["onClick"], mp = {
	key: 0,
	class: "editor"
}, hp = { class: "muted" }, gp = { class: "row" }, _p = /* @__PURE__ */ li({
	__name: "ActivationPeriods",
	props: /*@__PURE__*/ Hi({
		enabled: { type: Boolean },
		scheduleEnabled: { type: Boolean },
		busy: { type: Boolean },
		windows: {},
		timezone: {}
	}, {
		draft: { required: !0 },
		draftModifiers: {}
	}),
	emits: /*@__PURE__*/ Hi([
		"add",
		"edit",
		"delete",
		"apply",
		"cancel",
		"toggleSchedule"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = ca(e, "draft"), r = t, { t: i } = Xf();
		return (t, a) => (V(), H("section", null, [
			U("h2", null, F(z(i)(e.enabled ? "control_on" : "control_off")), 1),
			U("button", {
				"aria-pressed": e.scheduleEnabled,
				disabled: e.busy,
				onClick: a[0] ||= (e) => r("toggleSchedule")
			}, F(z(i)(e.scheduleEnabled ? "schedule_disable" : "schedule_enable")), 9, cp),
			U("p", lp, F(z(i)(e.scheduleEnabled ? "schedule_on" : "schedule_off")), 1),
			U("p", up, F(z(i)("control_help")), 1),
			U("ul", dp, [(V(!0), H(B, null, Pi(e.windows, (e) => (V(), H("li", { key: e.id }, [
				U("span", null, F(e.start.replace("T", " ")) + " – " + F(e.end.replace("T", " ")) + " " + F(e.enabled ? "" : z(i)("inactive")), 1),
				U("button", { onClick: (t) => r("edit", e) }, F(z(i)("edit")), 9, fp),
				U("button", {
					class: "danger",
					onClick: (t) => r("delete", e.id)
				}, F(z(i)("delete")), 9, pp)
			]))), 128))]),
			U("button", { onClick: a[1] ||= (e) => r("add") }, F(z(i)("add_window")), 1),
			n.value ? (V(), H("div", mp, [
				U("h3", null, F(z(i)("edit_window")), 1),
				U("p", hp, F(z(i)("timezone", { zone: e.timezone })), 1),
				U("div", gp, [
					U("label", null, [yo(F(z(i)("start")) + " ", 1), Gr(U("input", {
						"onUpdate:modelValue": a[2] ||= (e) => n.value.start = e,
						type: "datetime-local"
					}, null, 512), [[Vs, n.value.start]])]),
					U("label", null, [yo(F(z(i)("end")) + " ", 1), Gr(U("input", {
						"onUpdate:modelValue": a[3] ||= (e) => n.value.end = e,
						type: "datetime-local"
					}, null, 512), [[Vs, n.value.end]])]),
					U("label", null, [U("span", null, F(z(i)("active")), 1), Gr(U("input", {
						"onUpdate:modelValue": a[4] ||= (e) => n.value.enabled = e,
						type: "checkbox"
					}, null, 512), [[Hs, n.value.enabled]])]),
					U("button", {
						class: "primary",
						onClick: a[5] ||= (e) => r("apply")
					}, F(z(i)("apply")), 1),
					U("button", { onClick: a[6] ||= (e) => r("cancel") }, F(z(i)("cancel")), 1)
				])
			])) : bo("", !0)
		]));
	}
}), vp = 524160;
function yp(e) {
	return Array.from({ length: Math.ceil(e / 7) }, (t, n) => Math.min(7, e - n * 7));
}
function bp(e, t = 371) {
	let n = Array.from({ length: t }, () => []);
	for (let t of e) {
		let e = t.duration, r = t.day, i = t.start;
		for (; e > 0 && r < n.length;) {
			let a = Math.min(1440 - i, e);
			n[r]?.push({
				entry: t,
				start: i,
				duration: a,
				first: r === t.day,
				last: a === e
			}), e -= a, r++, i = 0;
		}
	}
	return n;
}
function xp(e) {
	let t = /^(\d{2}):(\d{2})$/.exec(e);
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return n < 24 && r < 60 ? n * 60 + r : null;
}
function Sp(e) {
	let t = (e % 1440 + 1440) % 1440;
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function Cp(e, t, n) {
	return {
		...e,
		day: t,
		start: Math.max(0, Math.min(1439, Math.round(n / 5) * 5))
	};
}
function wp(e, t) {
	return {
		...e,
		duration: Math.max(1, Math.min(vp, Math.round((e.duration + t) / 5) * 5))
	};
}
// frontend/composables/useCalendarDrag.ts
var Tp = 1056;
function Ep(e, t, n, r) {
	let i = null, a, o = 0;
	function s() {
		let e = i?.target.closest(".event");
		e && (e.style.transform = ""), i = null, a !== void 0 && cancelAnimationFrame(a), a = void 0;
	}
	Oi(s);
	function c(e, t, n, r) {
		if (e.button !== 0) return;
		e.preventDefault(), e.stopPropagation();
		let a = e.currentTarget;
		a.setPointerCapture(e.pointerId), i = {
			entry: t,
			resize: n,
			x: e.clientX,
			y: e.clientY,
			target: a,
			pointerId: e.pointerId,
			column: r
		};
	}
	function l() {
		if (!i || !e.value) {
			a = void 0;
			return;
		}
		let t = e.value.getBoundingClientRect();
		o < t.left + 50 && (e.value.scrollLeft -= 15), o > t.right - 50 && (e.value.scrollLeft + e.value.clientWidth >= e.value.scrollWidth - 50 && r(), e.value.scrollLeft += 15), a = requestAnimationFrame(l);
	}
	function u(e) {
		if (!i || e.pointerId !== i.pointerId || (o = e.clientX, a === void 0 && (a = requestAnimationFrame(l)), i.resize)) return;
		let t = i.target.closest(".event");
		t && (t.style.transform = `translate(${e.clientX - i.x}px, ${e.clientY - i.y}px)`);
	}
	function d(r) {
		if (!i || r.pointerId !== i.pointerId) return;
		let a = i, o = (r.clientY - a.y) * 1440 / Tp, c = Array.from(e.value?.querySelectorAll(".day-column") ?? []).findIndex((e) => {
			let t = e.getBoundingClientRect();
			return r.clientX >= t.left && r.clientX < t.right;
		}), l = c < 0 ? 0 : c - a.column;
		if (l === 0 && Math.abs(o) < 3 && Math.abs(r.clientX - a.x) < 3) {
			a.resize || n(a.entry), s();
			return;
		}
		let u = a.resize ? wp(a.entry, o + l * 1440) : Cp(a.entry, ((a.entry.day + l) % 7 + 7) % 7, a.entry.start + o);
		s(), t(u);
	}
	return {
		pointerDown: c,
		pointerMove: u,
		pointerUp: d,
		pointerCancel: s
	};
}
// frontend/DeviceCalendar.vue?vue&type=script&setup=true&lang.ts
var Dp = { class: "row" }, Op = ["disabled"], kp = ["disabled"], Ap = { class: "time-heading" }, jp = { class: "hours" }, Mp = ["aria-label"], Np = [
	"aria-label",
	"onPointerdown",
	"onClick"
], Pp = [
	"aria-label",
	"onPointerdown",
	"onClick"
], Fp = /* @__PURE__ */ li({
	__name: "DeviceCalendar",
	props: {
		entries: {},
		days: {}
	},
	emits: ["update", "edit"],
	setup(e, { emit: t }) {
		let n = e, { t: r } = Xf(), i = t, a = /* @__PURE__ */ rr(null), o = /* @__PURE__ */ rr(14), s = qo(() => yp(o.value)), c = qo(() => bp(n.entries, o.value));
		function l(e) {
			o.value = Math.min(371, o.value + e);
		}
		let { pointerDown: u, pointerMove: d, pointerUp: f, pointerCancel: p } = Ep(a, (e) => i("update", e), (e) => i("edit", e), () => l(7));
		return (t, n) => (V(), H(B, null, [U("div", Dp, [U("button", {
			disabled: o.value === z(371),
			onClick: n[0] ||= (e) => l(1)
		}, F(z(r)("add_day")), 9, Op), U("button", {
			disabled: o.value === z(371),
			onClick: n[1] ||= (e) => l(7)
		}, F(z(r)("add_week")), 9, kp)]), U("div", {
			ref_key: "calendar",
			ref: a,
			class: "calendar-scroll"
		}, [U("div", {
			class: "calendar",
			style: pt({ gridTemplateColumns: `55px repeat(${o.value}, 110px)` })
		}, [
			U("div", Ap, F(z(r)("time")), 1),
			(V(!0), H(B, null, Pi(s.value, (e, t) => (V(), H("div", {
				key: t,
				class: "week-heading",
				style: pt({ gridColumn: `span ${e}` })
			}, F(z(r)("week_heading", { week: t + 1 })), 5))), 128)),
			(V(!0), H(B, null, Pi(o.value, (t) => (V(), H("div", {
				key: t,
				class: "day-heading"
			}, F(e.days[(t - 1) % 7]), 1))), 128)),
			U("div", jp, [(V(), H(B, null, Pi(24, (e) => U("span", {
				key: e,
				style: pt({ top: `${(e - 1) * 44}px` })
			}, F(String(e - 1).padStart(2, "0")) + ":00", 5)), 64))]),
			(V(!0), H(B, null, Pi(o.value, (t) => (V(), H("div", {
				key: t,
				class: "day-column",
				"aria-label": z(r)("week_label", {
					day: e.days[(t - 1) % 7],
					week: Math.ceil(t / 7)
				}),
				onPointermove: n[2] ||= (...e) => z(d) && z(d)(...e),
				onPointerup: n[3] ||= (...e) => z(f) && z(f)(...e),
				onPointercancel: n[4] ||= (...e) => z(p) && z(p)(...e)
			}, [(V(!0), H(B, null, Pi(c.value[t - 1], (n) => (V(), H("div", {
				key: n.entry.id,
				class: vt(["event", { disabled: !n.entry.enabled }]),
				style: pt({
					top: `${n.start / 1440 * 1056}px`,
					height: `${Math.max(22, n.duration / 1440 * 1056)}px`
				})
			}, [U("button", {
				class: "event-move",
				"aria-label": z(r)("event_label", {
					day: e.days[n.entry.day],
					time: z(Sp)(n.entry.start),
					duration: n.entry.duration
				}),
				onPointerdown: (e) => n.first && z(u)(e, n.entry, !1, t - 1),
				onClick: (e) => (!n.first || e.detail === 0) && i("edit", n.entry)
			}, F(n.first ? z(Sp)(n.entry.start) : "↳") + " " + F(n.last ? `–${z(Sp)(n.start + n.duration)}` : "…"), 41, Np), n.last ? (V(), H("button", {
				key: 0,
				class: "event-resize",
				"aria-label": z(r)("resize_label", {
					day: e.days[n.entry.day],
					time: z(Sp)(n.entry.start)
				}),
				onPointerdown: (e) => z(u)(e, n.entry, !0, t - 1),
				onClick: (e) => e.detail === 0 && i("edit", n.entry)
			}, " ⋮ ", 40, Pp)) : bo("", !0)], 6))), 128))], 40, Mp))), 128))
		], 4)], 512)], 64));
	}
}), Ip = 1e4, Lp = class extends Error {
	result;
	cause;
	constructor(e, t) {
		super(e.missing.length > 0 ? `Unable to load Home Assistant components: ${e.missing.join(", ")}` : "Unable to load Home Assistant components"), this.name = "HaComponentsLoadError", this.result = Up(e), this.cause = t;
	}
}, Rp = [
	"ha-form",
	"ha-icon",
	"ha-icon-button",
	"ha-selector",
	"ha-input",
	"ha-entity-picker",
	"ha-select",
	"ha-dialog",
	"ha-sortable",
	"ha-svg-icon",
	"ha-alert",
	"ha-button"
], zp = {
	"ha-target-picker": ["history"],
	"ha-date-range-picker": ["history"],
	"ha-time-input": ["history"],
	"ha-textarea": ["history"],
	"ha-country-picker": ["config-general"],
	"ha-currency-picker": ["config-general"],
	"ha-language-picker": ["config-general"],
	"ha-timezone-picker": ["config-general"],
	"ha-map": ["config-general"],
	"ha-entity-marker": ["config-general"],
	"ha-select-box": ["config-general"],
	"ha-label-picker": ["config-labels"],
	"ha-media-player-picker": ["media-browser"],
	"ha-tts-voice-picker": ["media-browser"],
	"ha-media-player-browse": ["media-browser"],
	"ha-media-browser-thumbnail": ["media-browser"],
	"ha-media-manage-button": ["media-browser"],
	"ha-browse-media-manual": ["media-browser"],
	"ha-browse-media-tts": ["media-browser"]
}, Bp = [
	"config-automation",
	"history",
	"config-general",
	"config-labels",
	"media-browser"
], Vp = /* @__PURE__ */ new Map(), Hp;
function Up(e) {
	return {
		requested: [...e.requested],
		alreadyDefined: [...e.alreadyDefined],
		loaded: [...e.loaded],
		missing: [...e.missing],
		attemptedStrategies: [...e.attemptedStrategies]
	};
}
function Wp(e) {
	let t = e ?? Rp, n = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = e.trim();
		t && n.add(t);
	}
	return [...n];
}
function Gp(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : Ip;
}
function Kp(e) {
	return e === "card" ? "card" : "targeted";
}
function qp(e, t) {
	let n = Error(e);
	return t !== void 0 && (n.cause = t), n;
}
function Jp(e, t, n) {
	let r, i = Promise.resolve(e).catch((e) => {
		throw qp(`Failed while ${n}`, e);
	}), a = new Promise((e, i) => {
		r = setTimeout(() => {
			i(qp(`Timed out while ${n}`));
		}, t);
	});
	return Promise.race([i, a]).finally(() => {
		r !== void 0 && clearTimeout(r);
	});
}
function Yp() {
	return typeof window < "u" && typeof document < "u" && Xp();
}
function Xp() {
	return typeof customElements < "u" && customElements !== null && typeof customElements.get == "function" && typeof customElements.whenDefined == "function";
}
function Zp(e) {
	return customElements.get(e) !== void 0;
}
function Qp(e) {
	return zp[e] ?? ["config-automation"];
}
function $p(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of Qp(n)) t.add(e);
	return [...t];
}
function em(e, t, n) {
	let r = e?.routes?.[t]?.load;
	if (typeof r != "function") throw qp(`No load() route for ${t} in ${n}`);
	return r;
}
async function tm(e, t, n) {
	if (!Yp()) throw qp("A DOM environment is required to load Home Assistant components");
	await Jp(customElements.whenDefined("partial-panel-resolver"), n, "waiting for partial-panel-resolver");
	let r = document.createElement("partial-panel-resolver");
	if (!r) throw qp("Failed to create partial-panel-resolver");
	let i = { [t]: {
		url_path: t,
		component_name: e
	} }, a;
	if (typeof r._getRoutes == "function") a = r._getRoutes(i);
	else if (typeof r._updateRoutes == "function") {
		r.hass = { panels: i };
		let e = r._updateRoutes();
		typeof e == "object" && e && "then" in e && typeof e.then == "function" && Promise.resolve(e).catch(() => void 0), a = r.routerOptions;
	} else throw qp("partial-panel-resolver exposes neither _getRoutes() nor _updateRoutes()");
	await Jp(em(a, t, "partial-panel-resolver").call(a?.routes?.[t]), n, `loading ${e} panel`);
}
function nm(e) {
	if (Hp) return Hp;
	let t;
	return t = (async () => {
		await tm("config", "tmp", e), await Jp(customElements.whenDefined("ha-panel-config"), e, "waiting for ha-panel-config");
		let t = document.createElement("ha-panel-config");
		if (!t) throw qp("Failed to create ha-panel-config");
		if (!t.routerOptions?.routes) throw qp("ha-panel-config exposes no routes");
		return t.routerOptions;
	})().catch((e) => {
		throw Hp === t && (Hp = void 0), e;
	}), Hp = t, t;
}
async function rm(e, t) {
	let n = await nm(t);
	await Jp(em(n, e, "ha-panel-config").call(n.routes?.[e]), t, `loading ${e} route`);
}
function im(e) {
	return tm("history", "history", e);
}
function am(e) {
	return tm("media-browser", "media-browser", e);
}
var om = {
	"config-automation": (e) => rm("automation", e),
	history: im,
	"config-general": (e) => rm("general", e),
	"config-labels": (e) => rm("labels", e),
	"media-browser": am
};
function sm(e, t) {
	let n = Vp.get(e);
	if (n) return n;
	let r;
	return r = om[e](t).catch((t) => {
		throw Vp.get(e) === r && Vp.delete(e), t;
	}), Vp.set(e, r), r;
}
function cm(e, t, n) {
	let r = e.filter((e) => !Zp(e)), i = new Set(t);
	return {
		requested: [...e],
		alreadyDefined: [...t],
		loaded: e.filter((e) => !i.has(e) && !r.includes(e)),
		missing: r,
		attemptedStrategies: [...n]
	};
}
function lm(e, t, n) {
	for (let [r, i] of t) (n === "card" || e.some((e) => Qp(e).includes(r))) && Vp.get(r) === i && Vp.delete(r);
}
async function um(e, t) {
	let n = Wp(e), r = [], i = Xp() ? n.filter(Zp) : [];
	if (i.length === n.length) return cm(n, i, r);
	if (!Yp()) {
		let e = new Set(i);
		throw new Lp({
			requested: [...n],
			alreadyDefined: [...i],
			loaded: [],
			missing: n.filter((t) => !e.has(t)),
			attemptedStrategies: r
		}, qp("A DOM environment is required to load Home Assistant components"));
	}
	let a = Gp(t?.timeoutMs), o = Kp(t?.discovery), s = /* @__PURE__ */ new Map(), c;
	try {
		for (let e of $p(n.filter((e) => !i.includes(e)))) {
			if (!n.filter((e) => !Zp(e)).some((t) => Qp(t).includes(e))) continue;
			r.push(e);
			let t = sm(e, a);
			s.set(e, t), await t;
		}
		if (o === "card") for (let e of Bp) {
			if (s.has(e)) continue;
			if (n.every(Zp)) break;
			r.push(e);
			let t = sm(e, a);
			s.set(e, t), await t;
		}
	} catch (e) {
		c = e;
	}
	let l = cm(n, i, r);
	if (c !== void 0 || l.missing.length > 0) throw lm(l.missing, s, o), new Lp(l, c);
	return l;
}
// frontend/ha.ts
function dm(e) {
	if (!("detail" in e) || typeof e.detail != "object" || e.detail === null || !("value" in e.detail)) throw TypeError("Entity selector event has no value");
	let t = e.detail.value;
	if (typeof t != "string" && t !== void 0) throw TypeError("Entity selector returned an invalid value");
	return t ?? "";
}
function fm() {
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0"));
	return `${t.slice(0, 4).join("")}-${t.slice(4, 6).join("")}-${t.slice(6, 8).join("")}-${t.slice(8, 10).join("")}-${t.slice(10).join("")}`;
}
// frontend/EntityPicker.vue?vue&type=script&setup=true&lang.ts
var pm = { class: "entity-picker" }, mm = [
	".hass",
	".selector",
	".value",
	".label",
	".disabled"
], hm = {
	class: "notice error",
	role: "alert"
}, gm = {
	key: 2,
	class: "muted"
}, _m = /* @__PURE__ */ li({
	__name: "EntityPicker",
	props: /*@__PURE__*/ Hi({
		hass: {},
		label: {},
		domains: {},
		exclude: {},
		disabled: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = ca(e, "modelValue"), { t: r } = Xf(), i = /* @__PURE__ */ rr(!1), a = /* @__PURE__ */ rr(""), o = qo(() => ({ entity: {
			filter: [{ domain: t.domains }],
			exclude_entities: t.exclude ?? []
		} }));
		async function s() {
			a.value = "";
			try {
				await um(["ha-selector"]), i.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant entity selector", e), a.value = r("entity_picker_error");
			}
		}
		function c(e) {
			try {
				n.value = dm(e), a.value = "";
			} catch (e) {
				console.error("CASPER received an invalid entity selection", e), a.value = r("entity_picker_error");
			}
		}
		return wi(s), (t, l) => (V(), H("div", pm, [
			i.value && e.hass ? (V(), H("ha-selector", {
				key: 0,
				".hass": e.hass,
				".selector": o.value,
				".value": n.value || void 0,
				".label": e.label,
				".required": !1,
				".disabled": e.disabled ?? !1,
				onValueChanged: c
			}, null, 40, mm)) : bo("", !0),
			a.value ? (V(), H(B, { key: 1 }, [U("p", hm, F(a.value), 1), U("button", { onClick: s }, F(z(r)("retry")), 1)], 64)) : bo("", !0),
			!i.value && !a.value ? (V(), H("p", gm, F(z(r)("entity_picker_loading")), 1)) : bo("", !0)
		]));
	}
}), vm = { class: "editor" }, ym = { id: "entry-dialog-title" }, bm = { class: "row" }, xm = ["value"], Sm = ["value"], Cm = ["max"], wm = ["aria-label"], Tm = ["aria-label"], Em = ["aria-label"], Dm = ["aria-label"], Om = ["aria-label", "onClick"], km = { class: "row" }, Am = { value: "power" }, jm = {
	key: 0,
	value: "media"
}, Mm = { value: "script" }, Nm = { value: "off" }, Pm = {
	key: 0,
	value: "stop"
}, Fm = { value: "none" }, Im = { class: "muted" }, Lm = /* @__PURE__ */ li({
	__name: "EntryEditor",
	props: /*@__PURE__*/ Hi({
		name: {},
		days: {},
		hass: {}
	}, {
		draft: { required: !0 },
		draftModifiers: {}
	}),
	emits: /*@__PURE__*/ Hi([
		"apply",
		"cancel",
		"delete"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = ca(e, "draft"), r = t, { t: i } = Xf();
		function a(e, t) {
			e.start = xp(t.target.value) ?? -1;
		}
		return (t, o) => (V(), H("div", vm, [
			U("h3", ym, F(z(i)("entry", { name: e.name })), 1),
			U("div", bm, [
				U("label", null, [yo(F(z(i)("weekday")) + " ", 1), Gr(U("select", { "onUpdate:modelValue": o[0] ||= (e) => n.value.day = e }, [(V(!0), H(B, null, Pi(e.days, (e, t) => (V(), H("option", {
					key: e,
					value: t
				}, F(e), 9, xm))), 128))], 512), [[
					Ws,
					n.value.day,
					void 0,
					{ number: !0 }
				]])]),
				U("label", null, [yo(F(z(i)("start")) + " ", 1), U("input", {
					type: "time",
					value: z(Sp)(n.value.start),
					onChange: o[1] ||= (e) => a(n.value, e)
				}, null, 40, Sm)]),
				U("label", null, [yo(F(z(i)("duration")) + " ", 1), Gr(U("input", {
					"onUpdate:modelValue": o[2] ||= (e) => n.value.duration = e,
					type: "number",
					min: "1",
					max: z(vp)
				}, null, 8, Cm), [[
					Vs,
					n.value.duration,
					void 0,
					{ number: !0 }
				]])]),
				U("button", {
					"aria-label": z(i)("earlier"),
					onClick: o[3] ||= (e) => n.value.start = Math.max(0, n.value.start - 5)
				}, F(z(i)("start_minus")), 9, wm),
				U("button", {
					"aria-label": z(i)("later"),
					onClick: o[4] ||= (e) => n.value.start = Math.min(1439, n.value.start + 5)
				}, F(z(i)("start_plus")), 9, Tm),
				U("button", {
					"aria-label": z(i)("shorter"),
					onClick: o[5] ||= (e) => n.value.duration = Math.max(1, n.value.duration - 5)
				}, F(z(i)("duration_minus")), 9, Em),
				U("button", {
					"aria-label": z(i)("longer"),
					onClick: o[6] ||= (e) => n.value.duration = Math.min(z(524160), n.value.duration + 5)
				}, F(z(i)("duration_plus")), 9, Dm),
				U("label", null, [yo(F(z(i)("jitter")) + " ", 1), Gr(U("input", {
					"onUpdate:modelValue": o[7] ||= (e) => n.value.jitter = e,
					type: "number",
					min: "0",
					max: "720"
				}, null, 512), [[
					Vs,
					n.value.jitter,
					void 0,
					{ number: !0 }
				]])]),
				(V(), H(B, null, Pi([
					0,
					1,
					3,
					60
				], (e) => U("button", {
					key: e,
					"aria-label": z(i)("jitter_label", { minutes: e }),
					onClick: (t) => n.value.jitter = e
				}, " ±" + F(e), 9, Om)), 64)),
				U("label", null, [yo(F(z(i)("probability")) + " ", 1), Gr(U("input", {
					"onUpdate:modelValue": o[8] ||= (e) => n.value.probability = e,
					type: "number",
					min: "0",
					max: "100"
				}, null, 512), [[
					Vs,
					n.value.probability,
					void 0,
					{ number: !0 }
				]])]),
				U("label", null, [U("span", null, F(z(i)("active")), 1), Gr(U("input", {
					"onUpdate:modelValue": o[9] ||= (e) => n.value.enabled = e,
					type: "checkbox"
				}, null, 512), [[Hs, n.value.enabled]])])
			]),
			U("h3", null, F(z(i)("actions")), 1),
			U("div", km, [
				U("label", null, [yo(F(z(i)("on_start")) + " ", 1), Gr(U("select", { "onUpdate:modelValue": o[10] ||= (e) => n.value.mode = e }, [
					U("option", Am, F(z(i)("power_on")), 1),
					n.value.entity_id.startsWith("media_player.") ? (V(), H("option", jm, F(z(i)("play_media")), 1)) : bo("", !0),
					U("option", Mm, F(z(i)("run_script")), 1)
				], 512), [[Ws, n.value.mode]])]),
				n.value.mode === "media" ? (V(), H(B, { key: 0 }, [U("label", null, [yo(F(z(i)("media_id")) + " ", 1), Gr(U("input", { "onUpdate:modelValue": o[11] ||= (e) => n.value.media_id = e }, null, 512), [[Vs, n.value.media_id]])]), U("label", null, [yo(F(z(i)("media_type")) + " ", 1), Gr(U("input", {
					"onUpdate:modelValue": o[12] ||= (e) => n.value.media_type = e,
					placeholder: "video"
				}, null, 512), [[Vs, n.value.media_type]])])], 64)) : bo("", !0),
				n.value.mode === "script" ? (V(), lo(_m, {
					key: 1,
					modelValue: n.value.script,
					"onUpdate:modelValue": o[13] ||= (e) => n.value.script = e,
					hass: e.hass,
					label: z(i)("script"),
					domains: ["script"]
				}, null, 8, [
					"modelValue",
					"hass",
					"label"
				])) : bo("", !0),
				U("label", null, [yo(F(z(i)("on_end")) + " ", 1), Gr(U("select", { "onUpdate:modelValue": o[14] ||= (e) => n.value.end_action = e }, [
					U("option", Nm, F(z(i)("power_off")), 1),
					n.value.entity_id.startsWith("media_player.") ? (V(), H("option", Pm, F(z(i)("stop_media")), 1)) : bo("", !0),
					U("option", Fm, F(z(i)("no_action")), 1)
				], 512), [[Ws, n.value.end_action]])]),
				U("button", {
					class: "primary",
					onClick: o[15] ||= (e) => r("apply")
				}, F(z(i)("apply")), 1),
				U("button", { onClick: o[16] ||= (e) => r("cancel") }, F(z(i)("cancel")), 1),
				U("button", {
					class: "danger",
					onClick: o[17] ||= (e) => r("delete")
				}, F(z(i)("delete")), 1)
			]),
			U("p", Im, F(z(i)("jitter_help")), 1)
		]));
	}
}), Rm = ["aria-labelledby"], zm = /* @__PURE__ */ li({
	__name: "ModalDialog",
	props: { labelledby: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, r = /* @__PURE__ */ rr(null);
		return wi(() => r.value?.showModal()), Di(() => {
			r.value?.open && r.value.close();
		}), (t, i) => (V(), H("dialog", {
			ref_key: "dialog",
			ref: r,
			"aria-labelledby": e.labelledby,
			onCancel: i[0] ||= Zs((e) => n("close"), ["prevent"])
		}, [Fi(t.$slots, "default")], 40, Rm));
	}
}), Bm = { key: 0 }, Vm = {
	class: "notice error",
	role: "alert"
}, Hm = { key: 1 }, Um = ["aria-label"], Wm = ["src"], Gm = ["disabled", "aria-pressed"], Km = {
	key: 0,
	class: "notice error",
	role: "alert"
}, qm = {
	key: 1,
	class: "notice error",
	role: "status"
}, Jm = {
	key: 2,
	class: "notice"
}, Ym = ["disabled"], Xm = ["disabled"], Zm = { class: "row" }, Qm = ["disabled"], $m = ["disabled"], eh = { class: "muted" }, th = {
	key: 0,
	class: "notice",
	role: "note"
}, nh = { key: 2 }, rh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, ih = { id: "history-dialog-title" }, ah = {
	key: 0,
	class: "muted"
}, oh = {
	key: 1,
	class: "notice error",
	role: "alert"
}, sh = { class: "muted" }, ch = {
	key: 2,
	class: "muted"
}, lh = { class: "muted" }, uh = { class: "list" }, dh = ["value"], fh = { key: 4 }, ph = { class: "muted" }, mh = ["aria-label", "value"], hh = {
	key: 1,
	role: "alert"
}, gh = {
	key: 0,
	class: "muted"
}, _h = { class: "list preview" }, vh = { key: 1 }, yh = /* @__PURE__ */ li({
	__name: "CasperApp",
	props: {
		state: {},
		iconUrl: {}
	},
	setup(e) {
		let t = e, { t: n } = Xf(), r = qo(() => [
			"monday",
			"tuesday",
			"wednesday",
			"thursday",
			"friday",
			"saturday",
			"sunday"
		].map((e) => n(`days.${e}`))), i = /* @__PURE__ */ new Set([
			"light",
			"switch",
			"cover",
			"media_player"
		]), a = [...i], o = /* @__PURE__ */ rr(null), s = /* @__PURE__ */ rr(""), c = /* @__PURE__ */ rr(null), l = /* @__PURE__ */ rr(null), u = /* @__PURE__ */ rr(7), d = /* @__PURE__ */ rr(null), f = /* @__PURE__ */ rr([]), p = /* @__PURE__ */ rr(!1), m = /* @__PURE__ */ rr(""), h = /* @__PURE__ */ rr(!1), g;
		function _(e) {
			return t.state.hass?.states[e]?.attributes.friendly_name || e;
		}
		let v = qo(() => Object.values(t.state.hass?.states ?? {}).filter((e) => i.has(e.entity_id.split(".")[0] ?? "") && !e.attributes.casper_control).sort((e, t) => _(e.entity_id).localeCompare(_(t.entity_id)))), y = qo(() => Object.values(t.state.hass?.states ?? {}).filter((e) => e.attributes.casper_control).map((e) => e.entity_id));
		async function b(e, r = {}) {
			if (!t.state.hass) throw Error(n("not_connected"));
			return t.state.hass.callWS({
				type: `casper_presence/${e}`,
				...r
			});
		}
		function x(e) {
			if (typeof e == "object" && e && "message" in e) {
				let t = String(e.message);
				if ("code" in e && typeof e.code == "string") {
					let r = {
						invalid_plan: "error_invalid_plan",
						not_ready: "error_not_ready",
						history_error: "error_history"
					}[e.code];
					if (r) return `${n(r)}: ${t}`;
				}
				return t;
			}
			return String(e);
		}
		async function S() {
			if (!p.value) {
				p.value = !0;
				try {
					let e = !o.value;
					o.value = await b("get"), m.value = "", e && !s.value && (s.value = v.value[0]?.entity_id ?? "");
				} catch (e) {
					m.value = x(e);
				} finally {
					p.value = !1;
				}
			}
		}
		Qr(() => t.state.hass, (e) => {
			e && !o.value && !p.value && !m.value && S();
		}, { immediate: !0 }), wi(() => {
			g = setInterval(() => {
				!t.state.hass || h.value || c.value || l.value || p.value || S();
			}, 6e4);
		}), Oi(() => clearInterval(g));
		async function C() {
			if (o.value) {
				p.value = !0;
				try {
					let e = !o.value.enabled;
					await b("set_enabled", { enabled: e }), o.value.enabled = e, m.value = "";
				} catch (e) {
					m.value = x(e);
				} finally {
					p.value = !1;
				}
			}
		}
		async function ee() {
			if (o.value && !p.value) {
				p.value = !0;
				try {
					let e = !o.value.schedule_enabled;
					await b("set_schedule_enabled", { enabled: e }), o.value.schedule_enabled = e, m.value = "";
				} catch (e) {
					m.value = x(e);
				} finally {
					p.value = !1;
				}
			}
		}
		async function te() {
			if (o.value) {
				p.value = !0;
				try {
					await b("save", {
						revision: o.value.revision,
						entries: o.value.entries,
						windows: o.value.windows
					}), h.value = !1, m.value = "", p.value = !1, await S();
				} catch (e) {
					m.value = x(e);
				} finally {
					p.value = !1;
				}
			}
		}
		function w() {
			h.value = !1, c.value = null, l.value = null, S();
		}
		function ne() {
			if (!s.value) return;
			let e;
			try {
				e = fm();
			} catch (e) {
				m.value = x(e);
				return;
			}
			c.value = {
				id: e,
				entity_id: s.value,
				day: 0,
				start: 420,
				duration: 60,
				jitter: 0,
				probability: 100,
				enabled: !0,
				mode: "power",
				end_action: "off",
				script: "",
				media_id: "",
				media_type: ""
			};
		}
		function T(e) {
			return Number.isInteger(e.start) && e.start >= 0 && e.start < 1440 && Number.isInteger(e.duration) && e.duration >= 1 && e.duration <= 524160;
		}
		function re() {
			let e = c.value;
			e && o.value && (!T(e) || !Number.isInteger(e.jitter) || e.jitter < 0 || e.jitter > 720 || !Number.isInteger(e.probability) || e.probability < 0 || e.probability > 100 ? m.value = n("invalid_entry") : e.mode === "media" && (!e.media_id || !e.media_type) ? m.value = n("invalid_media") : e.mode === "script" && !e.script ? m.value = n("invalid_script") : (o.value.entries = [...o.value.entries.filter((t) => t.id !== e.id), { ...e }], c.value = null, m.value = "", h.value = !0));
		}
		function ie(e) {
			o.value && (o.value.entries = o.value.entries.filter((t) => t.id !== e), c.value = null, h.value = !0);
		}
		function E() {
			let e;
			try {
				e = fm();
			} catch (e) {
				m.value = x(e);
				return;
			}
			l.value = {
				id: e,
				start: "",
				end: "",
				enabled: !0
			};
		}
		function ae() {
			let e = l.value;
			e && o.value && (!e.start || !e.end || e.end <= e.start ? m.value = n("invalid_window") : (o.value.windows = [...o.value.windows.filter((t) => t.id !== e.id), { ...e }], l.value = null, m.value = "", h.value = !0));
		}
		function oe(e) {
			o.value && (o.value.windows = o.value.windows.filter((t) => t.id !== e), h.value = !0);
		}
		async function se() {
			if (s.value) {
				p.value = !0;
				try {
					d.value = await b("learn", {
						entity_id: s.value,
						days: u.value
					}), f.value = d.value.proposals.map((e) => e.id), m.value = "";
				} catch (e) {
					m.value = x(e);
				} finally {
					p.value = !1;
				}
			}
		}
		function ce() {
			if (!d.value || !o.value) return;
			let e = d.value.proposals.filter((e) => f.value.includes(e.id)).map(({ observed_days: e, total_days: t, ...n }) => n);
			o.value.entries.push(...e), d.value = null, e.length && (h.value = !0);
		}
		function le(e) {
			e !== s.value && (s.value = e, d.value = null, c.value = null);
		}
		function ue(e) {
			o.value && (o.value.entries = o.value.entries.map((t) => t.id === e.id ? e : t), h.value = !0);
		}
		function de(e) {
			e.currentTarget.dispatchEvent(new Event("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, i) => o.value ? (V(), H(B, { key: 1 }, [U("header", null, [
			e.state.narrow ? (V(), H("button", {
				key: 0,
				"aria-label": z(n)("menu"),
				onClick: de
			}, " ☰ ", 8, Um)) : bo("", !0),
			U("img", {
				src: e.iconUrl,
				alt: ""
			}, null, 8, Wm),
			i[13] ||= U("h1", null, "C.A.S.P.E.R.", -1),
			U("button", {
				class: "primary",
				disabled: p.value,
				"aria-pressed": o.value.enabled,
				onClick: C
			}, F(z(n)(o.value.enabled ? "disable" : "enable")), 9, Gm)
		]), U("main", null, [
			m.value ? (V(), H("p", Km, F(m.value), 1)) : bo("", !0),
			o.value.last_error ? (V(), H("p", qm, F(z(n)("last_error", { error: o.value.last_error })), 1)) : bo("", !0),
			h.value ? (V(), H("div", Jm, [
				yo(F(z(n)("unsaved")) + " ", 1),
				U("button", {
					class: "primary",
					disabled: p.value,
					onClick: te
				}, F(z(n)("save")), 9, Ym),
				U("button", {
					disabled: p.value,
					onClick: w
				}, F(z(n)("discard")), 9, Xm)
			])) : bo("", !0),
			ho(_p, {
				draft: l.value,
				"onUpdate:draft": i[0] ||= (e) => l.value = e,
				enabled: o.value.enabled,
				"schedule-enabled": o.value.schedule_enabled,
				busy: p.value,
				windows: o.value.windows,
				timezone: e.state.hass?.config.time_zone ?? "",
				onAdd: E,
				onEdit: i[1] ||= (e) => l.value = { ...e },
				onDelete: oe,
				onApply: ae,
				onCancel: i[2] ||= (e) => l.value = null,
				onToggleSchedule: ee
			}, null, 8, [
				"draft",
				"enabled",
				"schedule-enabled",
				"busy",
				"windows",
				"timezone"
			]),
			U("section", null, [
				U("h2", null, F(z(n)("device_schedule")), 1),
				U("div", Zm, [
					ho(_m, {
						"model-value": s.value,
						hass: e.state.hass,
						label: z(n)("device"),
						domains: a,
						exclude: y.value,
						disabled: p.value,
						"onUpdate:modelValue": le
					}, null, 8, [
						"model-value",
						"hass",
						"label",
						"exclude",
						"disabled"
					]),
					U("button", {
						disabled: !s.value || p.value,
						onClick: ne
					}, F(z(n)("add_entry")), 9, Qm),
					U("label", null, [yo(F(z(n)("history_days")) + " ", 1), Gr(U("input", {
						"onUpdate:modelValue": i[3] ||= (e) => u.value = e,
						type: "number",
						min: "7",
						max: "90"
					}, null, 512), [[
						Vs,
						u.value,
						void 0,
						{ number: !0 }
					]])]),
					U("button", {
						disabled: !s.value || p.value || u.value < 7 || u.value > 90,
						onClick: se
					}, F(z(n)("learn")), 9, $m)
				]),
				U("p", eh, F(z(n)("calendar_help")), 1),
				s.value ? (V(), H("p", th, F(z(n)("automation_warning")), 1)) : bo("", !0),
				s.value ? (V(), lo(Fp, {
					key: 1,
					entries: o.value.entries.filter((e) => e.entity_id === s.value),
					days: r.value,
					onUpdate: ue,
					onEdit: i[4] ||= (e) => c.value = { ...e }
				}, null, 8, ["entries", "days"])) : (V(), H("p", nh, F(z(n)("choose_device")), 1)),
				c.value ? (V(), lo(zm, {
					key: 3,
					labelledby: "entry-dialog-title",
					onClose: i[8] ||= (e) => c.value = null
				}, {
					default: Wr(() => [m.value ? (V(), H("p", rh, F(m.value), 1)) : bo("", !0), ho(Lm, {
						draft: c.value,
						"onUpdate:draft": i[5] ||= (e) => c.value = e,
						name: _(c.value.entity_id),
						days: r.value,
						hass: e.state.hass,
						onApply: re,
						onCancel: i[6] ||= (e) => c.value = null,
						onDelete: i[7] ||= (e) => ie(c.value.id)
					}, null, 8, [
						"draft",
						"name",
						"days",
						"hass"
					])]),
					_: 1
				})) : bo("", !0),
				d.value ? (V(), lo(zm, {
					key: 4,
					labelledby: "history-dialog-title",
					onClose: i[11] ||= (e) => d.value = null
				}, {
					default: Wr(() => [
						U("h3", ih, F(z(n)("history_title", { days: d.value.usable_days })), 1),
						d.value.entity_id ? (V(), H("p", ah, F(z(n)("history_entity", { entity: d.value.entity_id })), 1)) : (V(), H("p", oh, F(z(n)("history_entity_missing")), 1)),
						U("p", sh, F(z(n)("history_coverage")), 1),
						d.value.partial_days ? (V(), H("p", ch, F(z(n)("history_partial", { days: d.value.partial_days })), 1)) : bo("", !0),
						U("p", lh, F(z(n)("history_help")), 1),
						U("ul", uh, [(V(!0), H(B, null, Pi(d.value.proposals, (e) => (V(), H("li", { key: e.id }, [U("label", null, [Gr(U("input", {
							"onUpdate:modelValue": i[9] ||= (e) => f.value = e,
							type: "checkbox",
							value: e.id
						}, null, 8, dh), [[Hs, f.value]]), yo(" " + F(r.value[e.day]) + " " + F(z(Sp)(e.start)) + "–" + F(z(Sp)(e.start + e.duration)) + " (" + F(z(n)("history_count", {
							probability: e.probability,
							observed: e.observed_days,
							total: e.total_days
						})) + ")", 1)])]))), 128))]),
						d.value.proposals.length ? (V(), H("button", {
							key: 3,
							onClick: ce
						}, F(z(n)("apply_selected")), 1)) : (V(), H("p", fh, F(z(n)("no_history")), 1)),
						U("details", null, [
							U("summary", null, F(z(n)("history_diagnostics")), 1),
							U("p", ph, F(z(n)("history_diagnostics_help")), 1),
							d.value.diagnostics ? (V(), H("textarea", {
								key: 0,
								class: "history-diagnostics",
								"aria-label": z(n)("history_diagnostics"),
								value: JSON.stringify(d.value.diagnostics, null, 2),
								rows: "8",
								readonly: ""
							}, null, 8, mh)) : (V(), H("p", hh, F(z(n)("history_diagnostics_missing")), 1))
						]),
						U("button", { onClick: i[10] ||= (e) => d.value = null }, F(z(n)("close")), 1)
					]),
					_: 1
				})) : bo("", !0)
			]),
			U("section", null, [
				U("h2", null, F(z(n)("preview")), 1),
				h.value ? (V(), H("p", gh, F(z(n)("saved_preview")), 1)) : bo("", !0),
				U("ul", _h, [(V(!0), H(B, null, Pi(o.value.preview, (t) => (V(), H("li", { key: `${t.entry_id}:${t.source_date}` }, [U("span", null, F(_(t.entity_id)) + " · " + F(new Date(t.start).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })) + " – " + F(new Date(t.end).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })), 1), U("span", null, F(z(n)(t.selected ? "selected" : "skipped")), 1)]))), 128))]),
				o.value.preview.length ? bo("", !0) : (V(), H("p", vh, F(z(n)("no_preview")), 1))
			])
		])], 64)) : (V(), H("main", Bm, [U("section", null, [i[12] ||= U("h2", null, "C.A.S.P.E.R.", -1), m.value ? (V(), H(B, { key: 0 }, [U("p", Vm, F(m.value), 1), U("button", { onClick: S }, F(z(n)("retry")), 1)], 64)) : (V(), H("p", Hm, F(z(n)("loading")), 1))])]));
	}
}), bh = {
	config_panel: {
		days: {
			monday: "Mo",
			tuesday: "Di",
			wednesday: "Mi",
			thursday: "Do",
			friday: "Fr",
			saturday: "Sa",
			sunday: "So"
		},
		retry: "Erneut versuchen",
		loading: "Lade C.A.S.P.E.R.…",
		menu: "Menü öffnen",
		enable: "Simulation einschalten",
		disable: "Simulation ausschalten",
		last_error: "Letzter Ausführungsfehler: {error}",
		unsaved: "Ungespeicherte Änderungen.",
		save: "Änderungen speichern",
		discard: "Verwerfen und neu laden",
		control_on: "Gesamtsteuerung: eingeschaltet",
		control_off: "Gesamtsteuerung: ausgeschaltet",
		schedule_on: "Zeitgesteuerte Aktivierung ist eingeschaltet.",
		schedule_off: "Zeitgesteuerte Aktivierung ist ausgeschaltet; der Hauptschalter bleibt manuell bedienbar.",
		schedule_enable: "Zeitplan einschalten",
		schedule_disable: "Zeitplan ausschalten",
		control_help: "Geräteaktionen laufen nur bei eingeschaltetem C.A.S.P.E.R. Beim Ausschalten werden Geräte nicht verändert. Aktivierungszeiträume schalten nur C.A.S.P.E.R. selbst. Während eines Stillstands verpasste Zeitgrenzen werden nicht nachgeholt.",
		inactive: "(inaktiv)",
		edit: "Bearbeiten",
		delete: "Löschen",
		add_window: "Aktivierungszeitraum hinzufügen",
		edit_window: "Aktivierungszeitraum bearbeiten",
		timezone: "Zeitzone von Home Assistant: {zone}",
		start: "Start",
		end: "Ende",
		active: "Aktiv",
		apply: "Übernehmen",
		cancel: "Abbrechen",
		device_schedule: "Geräte-Wochenplan",
		device: "Gerät",
		select_device: "Gerät auswählen",
		entity_picker_loading: "Lade Entity-Auswahl…",
		entity_picker_error: "Die Home-Assistant-Entity-Auswahl konnte nicht geladen werden.",
		add_entry: "Eintrag hinzufügen",
		history_days: "Historie (Tage)",
		learn: "Historie auswerten",
		calendar_help: "Einträge ziehen oder am unteren Rand verlängern. Per Tastatur: Eintrag öffnen und Zeiten oder Knöpfe verwenden. Dargestellt ist je ein exemplarischer Termin; er wiederholt sich wöchentlich.",
		automation_warning: "Andere Automatisierungen können diese Entity auch während C.A.S.P.E.R. verändern. Prüfe deren Zeitpläne auf Konflikte; C.A.S.P.E.R. deaktiviert sie nicht.",
		time: "Zeit",
		week_label: "{day}, Woche {week}",
		week_heading: "Woche {week}",
		add_day: "Tag hinzufügen",
		add_week: "Woche hinzufügen",
		event_label: "{day} {time}, {duration} Minuten; bearbeiten",
		resize_label: "Dauer von {day} {time} ändern; alternativ Eintrag bearbeiten",
		choose_device: "Wähle ein Gerät aus.",
		entry: "Eintrag: {name}",
		weekday: "Wochentag",
		duration: "Dauer (Minuten)",
		earlier: "Start fünf Minuten früher",
		later: "Start fünf Minuten später",
		shorter: "Dauer fünf Minuten kürzer",
		longer: "Dauer fünf Minuten länger",
		start_minus: "Start −5",
		start_plus: "Start +5",
		duration_minus: "Dauer −5",
		duration_plus: "Dauer +5",
		jitter: "Zufallsabweichung ± Minuten",
		jitter_label: "Zufallsabweichung {minutes} Minuten",
		probability: "Wahrscheinlichkeit %",
		actions: "Aktionen",
		on_start: "Beim Start",
		power_on: "Gerät einschalten / öffnen",
		play_media: "Medium abspielen",
		run_script: "Home-Assistant-Script ausführen",
		media_id: "Medien-ID",
		media_type: "Medientyp",
		script: "Script",
		select: "Bitte auswählen",
		on_end: "Am Ende",
		power_off: "Gerät ausschalten / schliessen",
		stop_media: "Wiedergabe stoppen",
		no_action: "Keine Aktion",
		jitter_help: "Die Zufallsabweichung verschiebt Start und Ende gemeinsam. Bei Script-Aktionen steuert das Script das Gerät selbst.",
		history_title: "Historienvorschläge (auswertbare Tage: {days})",
		history_entity: "Ausgewertete Entity: {entity}",
		history_entity_missing: "Die ausgewertete Entity kann nicht bestätigt werden. Starte Home Assistant nach dem C.A.S.P.E.R.-Update neu und lade diese Seite erneut.",
		history_coverage: "Vollständig vergangene Tage mit bekannten Zuständen werden für die Häufigkeit verwendet. Prüfe Recorder-Aufbewahrung und Ausschlüsse, falls weniger Tage als erwartet auswertbar sind.",
		history_partial: "Tage mit teilweiser Aufzeichnung und vollständigen Intervallen: {days}. Sie zählen nur für tatsächlich beobachtete Intervalle; die Wahrscheinlichkeiten können deshalb weniger aussagekräftig sein.",
		history_help: "Bitte prüfen: Die Wahrscheinlichkeit entspricht der beobachteten Häufigkeit. Aufgezeichnete Änderungen durch Automatisierungen und frühere Simulationen werden berücksichtigt; C.A.S.P.E.R. unterscheidet deren Ursachen nicht.",
		history_diagnostics: "Historien-Diagnose",
		history_diagnostics_help: "Zur Fehlersuche kannst du diese Zusammenfassung kopieren und teilen. Sie enthält Datumsangaben, die Zeitzone, tägliche Zustandsanzahlen und Ausgangszustände, aber keinen Entity-Namen und keine genauen Schaltzeiten. Prüfe sie vor dem Teilen; es wird nichts automatisch übertragen.",
		history_diagnostics_missing: "Die Diagnose ist nicht verfügbar. Starte Home Assistant nach dem C.A.S.P.E.R.-Update neu und lade diese Seite erneut.",
		history_count: "{probability} %, {observed}/{total} Tage",
		apply_selected: "Ausgewählte übernehmen",
		no_history: "Keine vollständigen passenden Intervalle gefunden.",
		close: "Schliessen",
		preview: "Vorschau der nächsten sieben Tage",
		saved_preview: "Die Vorschau zeigt den zuletzt gespeicherten Plan.",
		selected: "ausgewählt",
		skipped: "diesmal ausgelassen",
		no_preview: "Keine geplanten Einträge.",
		not_connected: "Home Assistant ist nicht verbunden",
		invalid_entry: "Bitte gültige Zeiten, Dauer und Zufallswerte eingeben.",
		invalid_media: "Bitte Medien-ID und Medientyp eingeben.",
		invalid_script: "Bitte ein Script auswählen.",
		invalid_window: "Bitte einen gültigen Start und ein späteres Ende eingeben.",
		error_invalid_plan: "Der Plan konnte nicht gespeichert werden",
		error_not_ready: "C.A.S.P.E.R. ist nicht bereit",
		error_history: "Die Historie konnte nicht ausgewertet werden"
	},
	entity: {
		switch: { schedule: { name: "Zeitplan" } },
		calendar: { activation_periods: { name: "Aktivierungszeiträume" } },
		sensor: {
			next_activation: { name: "Nächste Aktivierung" },
			next_deactivation: { name: "Nächste Deaktivierung" },
			next_device_action: { name: "Nächste geplante Geräteaktion" }
		}
	},
	config: {
		step: { user: {
			title: "CASPER",
			description: "CASPER einrichten. Die Simulation startet ausgeschaltet."
		} },
		abort: { already_configured: "CASPER ist bereits eingerichtet." }
	}
}, xh = {
	config_panel: {
		days: {
			monday: "Mon",
			tuesday: "Tue",
			wednesday: "Wed",
			thursday: "Thu",
			friday: "Fri",
			saturday: "Sat",
			sunday: "Sun"
		},
		retry: "Retry",
		loading: "Loading C.A.S.P.E.R.…",
		menu: "Open menu",
		enable: "Turn simulation on",
		disable: "Turn simulation off",
		last_error: "Last execution error: {error}",
		unsaved: "Unsaved changes.",
		save: "Save changes",
		discard: "Discard and reload",
		control_on: "Master control: on",
		control_off: "Master control: off",
		schedule_on: "Scheduled activation is on.",
		schedule_off: "Scheduled activation is off; the master switch can still be controlled manually.",
		schedule_enable: "Enable schedule",
		schedule_disable: "Disable schedule",
		control_help: "Devices are controlled only while C.A.S.P.E.R. is on. Turning C.A.S.P.E.R. off does not change devices. Activation periods only control C.A.S.P.E.R. itself. Boundaries missed while Home Assistant is stopped are not replayed.",
		inactive: "(inactive)",
		edit: "Edit",
		delete: "Delete",
		add_window: "Add activation period",
		edit_window: "Edit activation period",
		timezone: "Home Assistant time zone: {zone}",
		start: "Start",
		end: "End",
		active: "Active",
		apply: "Apply",
		cancel: "Cancel",
		device_schedule: "Device weekly schedule",
		device: "Device",
		select_device: "Select a device",
		entity_picker_loading: "Loading entity selector…",
		entity_picker_error: "Unable to load the Home Assistant entity selector.",
		add_entry: "Add entry",
		history_days: "History (days)",
		learn: "Analyse history",
		calendar_help: "Drag entries or resize their bottom edge. With a keyboard, open an entry and use the fields or buttons. Each displayed entry is an example of a weekly recurrence.",
		automation_warning: "Other automations can also change this entity while C.A.S.P.E.R. is running. Review their schedules to avoid conflicts; C.A.S.P.E.R. does not disable them.",
		time: "Time",
		week_label: "{day}, week {week}",
		week_heading: "Week {week}",
		add_day: "Add day",
		add_week: "Add week",
		event_label: "{day} {time}, {duration} minutes; edit",
		resize_label: "Change duration of {day} {time}; alternatively edit the entry",
		choose_device: "Choose a device.",
		entry: "Entry: {name}",
		weekday: "Day of week",
		duration: "Duration (minutes)",
		earlier: "Start five minutes earlier",
		later: "Start five minutes later",
		shorter: "Duration five minutes shorter",
		longer: "Duration five minutes longer",
		start_minus: "Start −5",
		start_plus: "Start +5",
		duration_minus: "Duration −5",
		duration_plus: "Duration +5",
		jitter: "Random variation ± minutes",
		jitter_label: "Random variation {minutes} minutes",
		probability: "Probability %",
		actions: "Actions",
		on_start: "At start",
		power_on: "Turn on / open device",
		play_media: "Play media",
		run_script: "Run Home Assistant script",
		media_id: "Media ID",
		media_type: "Media type",
		script: "Script",
		select: "Please select",
		on_end: "At end",
		power_off: "Turn off / close device",
		stop_media: "Stop playback",
		no_action: "No action",
		jitter_help: "Random variation shifts the start and end together. For script actions, the script controls the device.",
		history_title: "History suggestions (usable days: {days})",
		history_entity: "Analysed entity: {entity}",
		history_entity_missing: "The analysed entity cannot be confirmed. Restart Home Assistant after updating C.A.S.P.E.R. and reload this page.",
		history_coverage: "Complete past days with known states are used for frequency estimates. Check Recorder retention and exclusions if fewer days are usable than expected.",
		history_partial: "Partially recorded days with complete intervals: {days}. They count only for intervals actually observed, so probabilities can be less representative.",
		history_help: "Please review: probability reflects observed frequency. Recorded changes from automations and earlier simulations are included; C.A.S.P.E.R. does not distinguish their causes.",
		history_diagnostics: "History diagnostics",
		history_diagnostics_help: "For troubleshooting, you can copy and share this summary. It contains dates, the time zone, daily state counts and starting states, but no entity name or exact switching times. Review it before sharing; nothing is sent automatically.",
		history_diagnostics_missing: "Diagnostics are unavailable. Restart Home Assistant after updating C.A.S.P.E.R. and reload this page.",
		history_count: "{probability}%, {observed}/{total} days",
		apply_selected: "Apply selected",
		no_history: "No complete matching intervals found.",
		close: "Close",
		preview: "Next seven days",
		saved_preview: "The preview shows the last saved plan.",
		selected: "selected",
		skipped: "skipped this time",
		no_preview: "No scheduled entries.",
		not_connected: "Home Assistant is not connected",
		invalid_entry: "Enter valid times, duration and randomisation values.",
		invalid_media: "Enter a media ID and media type.",
		invalid_script: "Select a script.",
		invalid_window: "Enter a valid start and a later end.",
		error_invalid_plan: "Unable to save the plan",
		error_not_ready: "C.A.S.P.E.R. is not ready",
		error_history: "Unable to analyse history"
	},
	entity: {
		switch: { schedule: { name: "Schedule" } },
		calendar: { activation_periods: { name: "Activation periods" } },
		sensor: {
			next_activation: { name: "Next activation" },
			next_deactivation: { name: "Next deactivation" },
			next_device_action: { name: "Next planned device action" }
		}
	},
	config: {
		step: { user: {
			title: "CASPER",
			description: "Set up CASPER. The simulation starts disabled."
		} },
		abort: { already_configured: "CASPER is already configured." }
	}
};
// frontend/i18n.ts
function Sh() {
	return Yf({
		legacy: !1,
		locale: "en",
		fallbackLocale: "en",
		messages: {
			de: bh.config_panel,
			en: xh.config_panel
		}
	});
}
function Ch(e) {
	return e.toLowerCase().split(/[-_]/)[0] === "de" ? "de" : "en";
}
// frontend/style.css?inline
var wh = ":host{color:var(--primary-text-color);background:var(--primary-background-color);min-height:100vh;display:block}*{box-sizing:border-box}header{background:var(--app-header-background-color,var(--card-background-color));z-index:3;align-items:center;gap:12px;padding:14px 20px;display:flex;position:sticky;top:0}header h1{flex:1;margin:0;font-size:1.4rem}header img{border-radius:9px;width:42px;height:42px}main{max-width:1500px;margin:auto;padding:20px}section{background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 1px 5px #0002);border-radius:12px;margin-bottom:16px;padding:18px}h2{margin:0 0 12px;font-size:1.15rem}h3{margin:16px 0 10px;font-size:1rem}.row{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.entity-picker{flex:280px;min-width:0;max-width:100%}.entity-picker ha-selector{width:100%;display:block}label{gap:4px;font-size:.9rem;display:grid}input,select,button{font:inherit;border:1px solid var(--divider-color,#888);color:var(--primary-text-color);background:var(--card-background-color);border-radius:6px;padding:7px 9px}input[type=checkbox]{width:18px;height:18px}button{cursor:pointer;min-height:38px}button:disabled{cursor:not-allowed;opacity:.55}button.primary{color:var(--text-primary-color,white);background:var(--primary-color);border-color:var(--primary-color)}button.danger{color:var(--error-color,#b22)}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--primary-color);outline-offset:2px}.notice{border-left:4px solid var(--warning-color,#efb000);background:var(--secondary-background-color);margin-bottom:12px;padding:12px}.error{border-color:var(--error-color,#b22)}dialog{box-sizing:border-box;width:min(800px,100vw - 24px);max-height:calc(100dvh - 24px);color:var(--primary-text-color);background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 4px 20px #0005);border:0;border-radius:12px;padding:20px;overflow:auto}dialog::backdrop{background:#0008}dialog h3:first-child{margin-top:0}.muted{color:var(--secondary-text-color);font-size:.9rem}.history-diagnostics{box-sizing:border-box;width:100%;max-width:100%;color:var(--primary-text-color);background:var(--secondary-background-color)}.list{margin:0;padding:0;list-style:none}.list li{border-bottom:1px solid var(--divider-color);flex-wrap:wrap;align-items:center;gap:8px;padding:8px 0;display:flex}.list li span{flex:1}.calendar-scroll{border:1px solid var(--divider-color);border-radius:8px;max-height:72vh;overflow:auto}.calendar{--calendar-header-height:36px;grid-template-columns:55px repeat(7,minmax(110px,1fr));min-width:825px;display:grid}.time-heading,.week-heading,.day-heading{background:var(--card-background-color);text-align:center;border-bottom:1px solid var(--divider-color);padding:8px;position:sticky}.time-heading{z-index:4;grid-row:span 2;top:0}.week-heading{z-index:3;height:var(--calendar-header-height);border-left:1px solid var(--divider-color);font-weight:600;top:0}.day-heading{top:var(--calendar-header-height);z-index:2;height:var(--calendar-header-height)}.hours,.day-column{height:1056px;position:relative}.hours span{color:var(--secondary-text-color);font-size:.75rem;position:absolute;right:6px;transform:translateY(-50%)}.day-column{border-left:1px solid var(--divider-color);background:repeating-linear-gradient(to bottom, transparent 0, transparent 43px, var(--divider-color) 43px, var(--divider-color) 44px)}.event{background:var(--primary-color);color:var(--text-primary-color,white);z-index:1;border-radius:6px;flex-direction:column;min-height:22px;font-size:.78rem;display:flex;position:absolute;left:3px;right:3px;overflow:hidden;box-shadow:0 1px 4px #0004}.event.disabled{opacity:.5}.event-move{color:inherit;text-align:left;touch-action:none;cursor:grab;background:0 0;border:0;border-radius:0;flex:1;min-height:0;padding:3px 4px;overflow:hidden}.event-resize{color:inherit;cursor:ns-resize;touch-action:none;background:#0003;border:0;border-radius:0;height:10px;min-height:10px;padding:0;line-height:10px}.preview{max-height:300px;overflow:auto}@media (width<=600px){main{padding:10px}section{padding:12px}header{padding:10px}}@media (width<=420px){header{flex-wrap:wrap}header .primary{flex:100%}}", Th = new URL("icon.png", import.meta.url).href, Eh = class extends Pe {
	static properties = {
		hass: { attribute: !1 },
		narrow: { type: Boolean }
	};
	static styles = a(wh);
	state = /* @__PURE__ */ Kn({
		hass: null,
		narrow: !1
	});
	app = null;
	i18n = Sh();
	connectedCallback() {
		super.connectedCallback(), this.updateComplete.then(() => {
			if (this.isConnected && !this.app) {
				let e = this.renderRoot.querySelector("#app");
				if (!e) throw Error("CASPER panel container is missing");
				this.app = tc(yh, {
					state: this.state,
					iconUrl: Th
				}), this.app.use(this.i18n), this.app.mount(e);
			}
		});
	}
	disconnectedCallback() {
		this.app?.unmount(), this.app = null, super.disconnectedCallback();
	}
	willUpdate() {
		this.state.hass = this.hass ?? null, this.state.narrow = !!this.narrow, this.i18n.global.locale.value = Ch(this.hass?.language ?? "en");
	}
	render() {
		return _e`<div id="app"></div>`;
	}
};
customElements.define("casper-panel", Eh);
