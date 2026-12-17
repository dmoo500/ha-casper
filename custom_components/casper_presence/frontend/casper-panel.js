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
var C = globalThis, ee = (e) => e, te = C.trustedTypes, w = te ? te.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ne = "$lit$", T = `lit$${Math.random().toFixed(9).slice(2)}$`, re = "?" + T, E = `<${re}>`, D = document, ie = () => D.createComment(""), ae = (e) => e === null || typeof e != "object" && typeof e != "function", oe = Array.isArray, se = (e) => oe(e) || typeof e?.[Symbol.iterator] == "function", O = "[ 	\n\f\r]", ce = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, le = /-->/g, ue = />/g, de = RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), fe = /'/g, pe = /"/g, me = /^(?:script|style|textarea|title)$/i, he = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), ge = Symbol.for("lit-noChange"), k = Symbol.for("lit-nothing"), _e = /* @__PURE__ */ new WeakMap(), ve = D.createTreeWalker(D, 129);
function ye(e, t) {
	if (!oe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return w === void 0 ? t : w.createHTML(t);
}
var be = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ce;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === ce ? c[1] === "!--" ? o = le : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = de) : (me.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = de) : o = ue : o === de ? c[0] === ">" ? (o = i ?? ce, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? de : c[3] === "\"" ? pe : fe) : o === pe || o === fe ? o = de : o === le || o === ue ? o = ce : (o = de, i = void 0);
		let d = o === de && e[t + 1].startsWith("/>") ? " " : "";
		a += o === ce ? n + E : l >= 0 ? (r.push(s), n.slice(0, l) + ne + n.slice(l) + T + d) : n + T + (l === -2 ? t : d);
	}
	return [ye(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, xe = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = be(t, n);
		if (this.el = e.createElement(l, r), ve.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = ve.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ne)) {
					let t = u[o++], n = i.getAttribute(e).split(T), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Ee : r[1] === "?" ? De : r[1] === "@" ? Oe : Te
					}), i.removeAttribute(e);
				} else e.startsWith(T) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (me.test(i.tagName)) {
					let e = i.textContent.split(T), t = e.length - 1;
					if (t > 0) {
						i.textContent = te ? te.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], ie()), ve.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], ie());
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
		let n = D.createElement("template");
		return n.innerHTML = e, n;
	}
};
function Se(e, t, n = e, r) {
	if (t === ge) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ae(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = Se(e, i._$AS(e, t.values), i, r)), t;
}
var Ce = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? D).importNode(t, !0);
		ve.currentNode = r;
		let i = ve.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new we(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ke(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = ve.nextNode(), a++);
		}
		return ve.currentNode = D, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, we = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = k, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = Se(this, e, t), ae(e) ? e === k || e == null || e === "" ? (this._$AH !== k && this._$AR(), this._$AH = k) : e !== this._$AH && e !== ge && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? se(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== k && ae(this._$AH) ? this._$AA.nextSibling.data = e : this.T(D.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = xe.createElement(ye(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Ce(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = _e.get(e.strings);
		return t === void 0 && _e.set(e.strings, t = new xe(e)), t;
	}
	k(t) {
		oe(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(ie()), this.O(ie()), this, this.options)) : r = n[i], r._$AI(a), i++;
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
}, Te = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = k, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = k;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = Se(this, e, t, 0), a = !ae(e) || e !== this._$AH && e !== ge, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = Se(this, r[n + o], t, o), s === ge && (s = this._$AH[o]), a ||= !ae(s) || s !== this._$AH[o], s === k ? e = k : e !== k && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === k ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Ee = class extends Te {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === k ? void 0 : e;
	}
}, De = class extends Te {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== k);
	}
}, Oe = class extends Te {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = Se(this, e, t, 0) ?? k) === ge) return;
		let n = this._$AH, r = e === k && n !== k || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== k && (n === k || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ke = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		Se(this, e);
	}
};
(0, C.litHtmlPolyfillSupport)?.(xe, we), (C.litHtmlVersions ??= []).push("3.3.3");
var Ae = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new we(t.insertBefore(ie(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, je = globalThis, Me = class extends S {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ae(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return ge;
	}
};
Me._$litElement$ = !0, Me.finalized = !0, je.litElementHydrateSupport?.({ LitElement: Me }), (0, je.litElementPolyfillSupport)?.({ LitElement: Me }), (je.litElementVersions ??= []).push("4.2.2");
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Ne(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var A = {}, Pe = [], Fe = () => {}, Ie = () => !1, Le = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Re = (e) => e.startsWith("onUpdate:"), ze = Object.assign, Be = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, Ve = Object.prototype.hasOwnProperty, j = (e, t) => Ve.call(e, t), M = Array.isArray, He = (e) => Ye(e) === "[object Map]", Ue = (e) => Ye(e) === "[object Set]", We = (e) => Ye(e) === "[object Date]", N = (e) => typeof e == "function", Ge = (e) => typeof e == "string", Ke = (e) => typeof e == "symbol", P = (e) => typeof e == "object" && !!e, qe = (e) => (P(e) || N(e)) && N(e.then) && N(e.catch), Je = Object.prototype.toString, Ye = (e) => Je.call(e), Xe = (e) => Ye(e).slice(8, -1), Ze = (e) => Ye(e) === "[object Object]", Qe = (e) => Ge(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, $e = /* @__PURE__ */ Ne(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), et = 1e4, tt = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > et && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, nt = /-\w/g, rt = /* @__PURE__ */ tt((e) => e.replace(nt, (e) => e.slice(1).toUpperCase())), it = /\B([A-Z])/g, at = /* @__PURE__ */ tt((e) => e.replace(it, "-$1").toLowerCase()), ot = /* @__PURE__ */ tt((e) => e.charAt(0).toUpperCase() + e.slice(1)), st = /* @__PURE__ */ tt((e) => e ? `on${ot(e)}` : ""), ct = (e, t) => !Object.is(e, t), lt = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ut = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, dt = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ft, pt = () => ft ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function mt(e) {
	if (M(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = Ge(r) ? vt(r) : mt(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (Ge(e) || P(e)) return e;
}
var ht = /;(?![^(]*\))/g, gt = /:([^]+)/, _t = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function vt(e) {
	let t = {};
	return e.replace(_t, (e) => e.startsWith("/*") ? "" : e).split(ht).forEach((e) => {
		if (e) {
			let n = e.split(gt);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function yt(e) {
	let t = "";
	if (Ge(e)) t = e;
	else if (M(e)) for (let n = 0; n < e.length; n++) {
		let r = yt(e[n]);
		r && (t += r + " ");
	}
	else if (P(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var bt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", xt = /* @__PURE__ */ Ne(bt);
bt + "";
function St(e) {
	return !!e || e === "";
}
function Ct(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Dt(e[i], t[i], n);
	return r;
}
function wt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Dt(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Tt(e, t, n) {
	let r = He(e), i = He(t);
	if (r || i || (r = Ue(e), i = Ue(t), r || i)) return r && i ? wt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = j(e, r), a = j(t, r);
		if (i && !a || !i && a || !Dt(e[r], t[r], n)) return !1;
	}
	return Ot(e) === Ot(t);
}
function Et(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Dt(e, t, n) {
	if (e === t) return !0;
	let r = We(e), i = We(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Ke(e), i = Ke(t), r || i ? e === t : (r = M(e), i = M(t), r || i ? r && i ? Et(e, t, n, Ct) : !1 : (r = P(e), i = P(t), r || i ? !r || !i ? !1 : Et(e, t, n, Tt) : String(e) === String(t))));
}
function Ot(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Ye(e) : String(e);
}
var kt = (e) => !!(e && e.__v_isRef === !0), F = (e) => Ge(e) ? e : e == null ? "" : M(e) || P(e) && (e.toString === Je || !N(e.toString)) ? kt(e) ? F(e.value) : JSON.stringify(e, At, 2) : String(e), At = (e, t) => kt(t) ? At(e, t.value) : He(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[jt(t, r) + " =>"] = n, e), {}) } : Ue(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => jt(e)) } : Ke(t) ? jt(t) : P(t) && !M(t) && !Ze(t) ? String(t) : t, jt = (e, t = "") => Ke(e) ? `Symbol(${e.description ?? t})` : e, Mt, Nt = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && Mt && (Mt.active ? (this.parent = Mt, this.index = (Mt.scopes || (Mt.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = Mt;
			try {
				return Mt = this, e();
			} finally {
				Mt = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Mt, Mt = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (Mt === this) Mt = this.prevScope;
			else {
				let e = Mt;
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
function Pt(e) {
	return new Nt(e);
}
function Ft() {
	return Mt;
}
function It(e, t = !1) {
	Mt && (Mt.active ? Mt.cleanups.push(e) : e());
}
var Lt, Rt = /* @__PURE__ */ new WeakSet(), zt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Mt && (Mt.active ? Mt.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Rt.has(this) && (Rt.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ut(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, nn(this), Kt(this);
		let e = Lt, t = Qt;
		Lt = this, Qt = !0;
		try {
			return this.fn();
		} finally {
			qt(this), Lt = e, Qt = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Xt(e);
			this.deps = this.depsTail = void 0, nn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Rt.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Jt(this) && this.run();
	}
	get dirty() {
		return Jt(this);
	}
}, Bt = 0, Vt, Ht;
function Ut(e, t = !1) {
	e.flags |= 8, t ? (e.next = Ht, Ht = e) : (e.next = Vt, Vt = e);
}
function Wt() {
	Bt++;
}
function Gt() {
	if (--Bt > 0) return;
	if (Ht) {
		let e = Ht;
		for (Ht = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Vt;) {
		let t = Vt;
		for (Vt = void 0; t;) {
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
function Kt(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function qt(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Xt(r), Zt(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Jt(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Yt(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Yt(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === rn) || (e.globalVersion = rn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Jt(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Lt, r = Qt;
	Lt = e, Qt = !0;
	try {
		Kt(e);
		let n = e.fn(e._value);
		(t.version === 0 || ct(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Lt = n, Qt = r, qt(e), e.flags &= -3;
	}
}
function Xt(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Xt(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Zt(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Qt = !0, $t = [];
function en() {
	$t.push(Qt), Qt = !1;
}
function tn() {
	let e = $t.pop();
	Qt = e === void 0 || e;
}
function nn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Lt;
		Lt = void 0;
		try {
			t();
		} finally {
			Lt = e;
		}
	}
}
var rn = 0, an = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, on = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Lt || !Qt || Lt === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Lt) t = this.activeLink = new an(Lt, this), Lt.deps ? (t.prevDep = Lt.depsTail, Lt.depsTail.nextDep = t, Lt.depsTail = t) : Lt.deps = Lt.depsTail = t, sn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Lt.depsTail, t.nextDep = void 0, Lt.depsTail.nextDep = t, Lt.depsTail = t, Lt.deps === t && (Lt.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, rn++, this.notify(e);
	}
	notify(e) {
		Wt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Gt();
		}
	}
};
function sn(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) sn(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var cn = /* @__PURE__ */ new WeakMap(), ln = /* @__PURE__ */ Symbol(""), un = /* @__PURE__ */ Symbol(""), dn = /* @__PURE__ */ Symbol("");
function fn(e, t, n) {
	if (Qt && Lt) {
		let t = cn.get(e);
		t || cn.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new on()), r.map = t, r.key = n), r.track();
	}
}
function pn(e, t, n, r, i, a) {
	let o = cn.get(e);
	if (!o) {
		rn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Wt(), t === "clear") o.forEach(s);
	else {
		let i = M(e), a = i && Qe(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === dn || !Ke(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(dn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(ln)), He(e) && s(o.get(un)));
				break;
			case "delete":
				i || (s(o.get(ln)), He(e) && s(o.get(un)));
				break;
			case "set": He(e) && s(o.get(ln));
		}
	}
	Gt();
}
function mn(e) {
	let t = /* @__PURE__ */ I(e);
	return t === e || (fn(t, "iterate", dn), /* @__PURE__ */ tr(e)) ? t : /* @__PURE__ */ er(e) ? /* @__PURE__ */ $n(e) ? t.map((e) => ar(ir(e))) : t.map(ar) : t.map(ir);
}
function hn(e) {
	return fn(e = /* @__PURE__ */ I(e), "iterate", dn), e;
}
var gn = (e) => ar(ir(e));
function _n(e) {
	return /* @__PURE__ */ er(e) ? /* @__PURE__ */ $n(e) ? gn : ar : ir;
}
var vn = {
	__proto__: null,
	[Symbol.iterator]() {
		return yn(this, Symbol.iterator, _n(this));
	},
	concat(...e) {
		return mn(this).concat(...e.map((e) => M(e) ? mn(e) : e));
	},
	entries() {
		let e = _n(this);
		return yn(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return Sn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Sn(this, "filter", e, t, (e) => e.map(_n(this)), arguments);
	},
	find(e, t) {
		return Sn(this, "find", e, t, (e) => _n(this)(e), arguments);
	},
	findIndex(e, t) {
		return Sn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Sn(this, "findLast", e, t, (e) => _n(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return Sn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return Sn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return wn(this, "includes", e);
	},
	indexOf(...e) {
		return wn(this, "indexOf", e);
	},
	join(e) {
		return mn(this).join(e);
	},
	lastIndexOf(...e) {
		return wn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return Sn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Tn(this, "pop");
	},
	push(...e) {
		return Tn(this, "push", e);
	},
	reduce(e, ...t) {
		return Cn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Cn(this, "reduceRight", e, t);
	},
	shift() {
		return Tn(this, "shift");
	},
	some(e, t) {
		return Sn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Tn(this, "splice", e);
	},
	toReversed() {
		return mn(this).toReversed();
	},
	toSorted(e) {
		return mn(this).toSorted(e);
	},
	toSpliced(...e) {
		return mn(this).toSpliced(...e);
	},
	unshift(...e) {
		return Tn(this, "unshift", e);
	},
	values() {
		return yn(this, "values", _n(this));
	}
};
function yn(e, t, n) {
	let r = hn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ tr(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => bn(a.next(), n), i !== xn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => bn(a._next(), n);
	}
	return a;
}
function bn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var xn = Array.prototype;
function Sn(e, t, n, r, i, a) {
	let o = hn(e), s = o !== e && !/* @__PURE__ */ tr(e), c = o[t];
	if (c !== xn[t]) {
		let t = c.apply(e, a);
		return s ? ir(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = _n(e);
			l = function(r, i) {
				return n.call(this, t(r), i, e);
			};
		} else n.length > 2 && (l = function(t, r) {
			return n.call(this, t, r, e);
		});
	}
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Cn(e, t, n, r) {
	let i = hn(e), a = i !== e && !/* @__PURE__ */ tr(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = _n(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? _n(e)(c) : c;
}
function wn(e, t, n) {
	let r = /* @__PURE__ */ I(e);
	fn(r, "iterate", dn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ nr(n[0]) ? (n[0] = /* @__PURE__ */ I(n[0]), r[t](...n)) : i;
}
function Tn(e, t, n = []) {
	en(), Wt();
	let r = (/* @__PURE__ */ I(e))[t].apply(e, n);
	return Gt(), tn(), r;
}
var En = /* @__PURE__ */ Ne("__proto__,__v_isRef,__isVue"), Dn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ke));
function On(e) {
	Ke(e) || (e = String(e));
	let t = /* @__PURE__ */ I(this);
	return fn(t, "has", e), t.hasOwnProperty(e);
}
var kn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? qn : Kn : i ? Gn : Wn).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = M(e);
		if (!r) {
			let e;
			if (a && (e = vn[t])) return e;
			if (t === "hasOwnProperty") return On;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ or(e) ? e : n);
		if ((Ke(t) ? Dn.has(t) : En(t)) || (r || fn(e, "get", t), i)) return o;
		if (/* @__PURE__ */ or(o)) {
			let e = a && Qe(t) ? o : o.value;
			return r && P(e) ? /* @__PURE__ */ Zn(e) : e;
		}
		return P(o) ? r ? /* @__PURE__ */ Zn(o) : /* @__PURE__ */ Yn(o) : o;
	}
}, An = class extends kn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = M(e) && Qe(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ er(i);
			if (!/* @__PURE__ */ tr(n) && !/* @__PURE__ */ er(n) && (i = /* @__PURE__ */ I(i), n = /* @__PURE__ */ I(n)), !a && /* @__PURE__ */ or(i) && !/* @__PURE__ */ or(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : j(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ or(e) ? e : r);
		return e === /* @__PURE__ */ I(r) && s && (o ? ct(n, i) && pn(e, "set", t, n, i) : pn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = j(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && pn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Ke(t) && Dn.has(t) || fn(e, "has", t), n;
	}
	ownKeys(e) {
		return fn(e, "iterate", M(e) ? "length" : ln), Reflect.ownKeys(e);
	}
}, jn = class extends kn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Mn = /* @__PURE__ */ new An(), Nn = /* @__PURE__ */ new jn(), Pn = /* @__PURE__ */ new An(!0), Fn = (e) => e, In = (e) => Reflect.getPrototypeOf(e);
function Ln(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ I(i), o = He(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Fn : t ? ar : ir;
		return !t && fn(a, "iterate", c ? un : ln), ze(Object.create(l), { next() {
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
function Rn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function zn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ I(r), a = /* @__PURE__ */ I(n);
			e || (ct(n, a) && fn(i, "get", n), fn(i, "get", a));
			let { has: o } = In(i), s = t ? Fn : e ? ar : ir;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && fn(/* @__PURE__ */ I(t), "iterate", ln), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ I(n), i = /* @__PURE__ */ I(t);
			return e || (ct(t, i) && fn(r, "has", t), fn(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ I(a), s = t ? Fn : e ? ar : ir;
			return !e && fn(o, "iterate", ln), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return ze(n, e ? {
		add: Rn("add"),
		set: Rn("set"),
		delete: Rn("delete"),
		clear: Rn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ I(this), r = In(n), i = /* @__PURE__ */ I(e), a = !t && !/* @__PURE__ */ tr(e) && !/* @__PURE__ */ er(e) ? i : e;
			return r.has.call(n, a) || ct(e, a) && r.has.call(n, e) || ct(i, a) && r.has.call(n, i) || (n.add(a), pn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ tr(n) || /* @__PURE__ */ er(n) || (n = /* @__PURE__ */ I(n));
			let r = /* @__PURE__ */ I(this), { has: i, get: a } = In(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ I(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? ct(n, s) && pn(r, "set", e, n, s) : pn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ I(this), { has: n, get: r } = In(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ I(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && pn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ I(this), t = e.size !== 0, n = e.clear();
			return t && pn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Ln(r, e, t);
	}), n;
}
function Bn(e, t) {
	let n = zn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(j(n, i) && i in r ? n : r, i, a);
}
var Vn = { get: /* @__PURE__ */ Bn(!1, !1) }, Hn = { get: /* @__PURE__ */ Bn(!1, !0) }, Un = { get: /* @__PURE__ */ Bn(!0, !1) }, Wn = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap();
function Jn(e) {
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
function Yn(e) {
	return /* @__PURE__ */ er(e) ? e : Qn(e, !1, Mn, Vn, Wn);
}
// @__NO_SIDE_EFFECTS__
function Xn(e) {
	return Qn(e, !1, Pn, Hn, Gn);
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
	return Qn(e, !0, Nn, Un, Kn);
}
function Qn(e, t, n, r, i) {
	if (!P(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Jn(Xe(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function $n(e) {
	return /* @__PURE__ */ er(e) ? /* @__PURE__ */ $n(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function er(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function tr(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function nr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ I(t) : e;
}
function rr(e) {
	return !j(e, "__v_skip") && Object.isExtensible(e) && ut(e, "__v_skip", !0), e;
}
var ir = (e) => P(e) ? /* @__PURE__ */ Yn(e) : e, ar = (e) => P(e) ? /* @__PURE__ */ Zn(e) : e;
// @__NO_SIDE_EFFECTS__
function or(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	return cr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function sr(e) {
	return cr(e, !0);
}
function cr(e, t) {
	return /* @__PURE__ */ or(e) ? e : new lr(e, t);
}
var lr = class {
	constructor(e, t) {
		this.dep = new on(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ I(e), this._value = t ? e : ir(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ tr(e) || /* @__PURE__ */ er(e);
		e = n ? e : /* @__PURE__ */ I(e), ct(e, t) && (this._rawValue = e, this._value = n ? e : ir(e), this.dep.trigger());
	}
};
function R(e) {
	return /* @__PURE__ */ or(e) ? e.value : e;
}
var ur = {
	get: (e, t, n) => t === "__v_raw" ? e : R(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ or(i) && !/* @__PURE__ */ or(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function dr(e) {
	return /* @__PURE__ */ $n(e) ? e : new Proxy(e, ur);
}
var fr = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new on(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function pr(e) {
	return new fr(e);
}
var mr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new on(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Lt !== this) return Ut(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Yt(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function hr(e, t, n = !1) {
	let r, i;
	return N(e) ? r = e : (r = e.get, i = e.set), new mr(r, i, n);
}
var gr = {}, _r = /* @__PURE__ */ new WeakMap(), vr = void 0;
function yr(e, t = !1, n = vr) {
	if (n) {
		let t = _r.get(n);
		t || _r.set(n, t = []), t.push(e);
	}
}
function br(e, t, n = A) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c, onStop: l } = n, u = (e) => i ? e : /* @__PURE__ */ tr(e) || i === !1 || i === 0 ? xr(e, 1) : xr(e), d, f, p, m, h = !1, g = !1;
	if (/* @__PURE__ */ or(e) ? (f = () => e.value, h = /* @__PURE__ */ tr(e)) : /* @__PURE__ */ $n(e) ? (f = () => u(e), h = !0) : M(e) ? (g = !0, h = e.some((e) => /* @__PURE__ */ $n(e) || /* @__PURE__ */ tr(e)), f = () => e.map((e) => {
		if (/* @__PURE__ */ or(e)) return e.value;
		if (/* @__PURE__ */ $n(e)) return u(e);
		if (N(e)) return c ? c(e, 2) : e();
	})) : f = N(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (p) {
			en();
			try {
				p();
			} finally {
				tn();
			}
		}
		let t = vr;
		vr = d;
		try {
			return c ? c(e, 3, [m]) : e(m);
		} finally {
			vr = t;
		}
	} : Fe, t && i) {
		let e = f, t = i === !0 ? 1e400 : i;
		f = () => xr(e(), g ? t + 1 : t);
	}
	let _ = Ft(), v = () => {
		d.stop(), _ && _.active && Be(_.effects, d);
	}, y = !1;
	if (a && t) {
		let e = t;
		t = (...t) => {
			y = !0;
			try {
				return e(...t);
			} finally {
				v();
			}
		};
	}
	let b = g ? Array(e.length).fill(gr) : gr, x = (e) => {
		if (!y && d.flags & 1 && (d.dirty || e)) {
			if (t) {
				let n = d.run();
				if (e || i || h || (g ? n.some((e, t) => ct(e, b[t])) : ct(n, b))) {
					let e = vr;
					en();
					try {
						p && p(), vr = d;
						let e = [
							n,
							b === gr ? void 0 : g && b[0] === gr ? [] : b,
							m
						];
						b = n, c ? c(t, 3, e) : t(...e);
					} finally {
						vr = e, tn();
					}
				}
			} else d.run();
		}
	};
	return s && s(x), d = new zt(f), d.scheduler = o ? () => o(x, !1) : x, m = (e) => yr(e, !1, d), p = d.onStop = () => {
		let e = _r.get(d);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			_r.delete(d);
		}
	}, l && (d.onStop = () => {
		p(), l();
	}), t ? r ? x(!0) : b = d.run() : o ? o(x.bind(null, !0), !0) : d.run(), v.pause = d.pause.bind(d), v.resume = d.resume.bind(d), v.stop = v, v;
}
function xr(e, t = 1e400, n) {
	if (t <= 0 || !P(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ or(e)) xr(e.value, t, n);
	else if (M(e)) {
		if (/* @__PURE__ */ $n(e) && !/* @__PURE__ */ er(e) && !/* @__PURE__ */ tr(e)) {
			let r = /* @__PURE__ */ I(e);
			fn(r, "iterate", dn);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				xr(/* @__PURE__ */ or(i) ? i : ir(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) xr(e[r], t, n);
	} else if (Ue(e) || He(e)) e.forEach((e) => {
		xr(e, t, n);
	});
	else if (Ze(e)) {
		for (let r in e) xr(e[r], t, n);
		let r = /* @__PURE__ */ I(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && xr(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Sr(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		wr(e, t, n);
	}
}
function Cr(e, t, n, r) {
	if (N(e)) {
		let i = Sr(e, t, n, r);
		return i && qe(i) && i.catch((e) => {
			wr(e, t, n, void 0, !0);
		}), i;
	}
	if (M(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Cr(e[a], t, n, r));
		return i;
	}
}
function wr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || A;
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
			en(), Sr(o, null, 10, [
				e,
				a,
				s
			]), tn();
			return;
		}
	}
	Tr(e, n, a, r, s);
}
function Tr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Er = [], Dr = -1, Or = [], kr = null, Ar = 0, jr = /* @__PURE__ */ Promise.resolve(), Mr = null;
function Nr(e) {
	let t = Mr || jr;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Pr(e) {
	let t = Dr + 1, n = Er.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Er[r], a = Hr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Fr(e) {
	if (!(e.flags & 1)) {
		let t = Hr(e), n = Er[Er.length - 1];
		!n || !(e.flags & 2) && t >= Hr(n) ? Er.push(e) : Er.splice(Pr(t), 0, e), e.flags |= 1, Ir();
	}
}
function Ir() {
	Mr ||= jr.then(Ur);
}
function Lr(e) {
	if (!M(e)) kr && e.id === -1 ? kr.splice(Ar + 1, 0, e) : e.flags & 1 || (Or.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Or.push(e[t]);
	Ir();
}
function Rr(e, t, n, r = Dr + 1) {
	for (; r < Er.length; r++) {
		let n = Er[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			Er.splice(r, 1), r = e ? r - 1 : Dr, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function zr(e, t, n = 0) {
	if (Or.length) {
		let e = Or, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Or.length; i++) {
				let a = Or[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Or[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Hr(e) - Hr(t));
		if (Or.length = r, kr) {
			for (let e = 0; e < i.length; e++) kr.push(i[e]);
			return;
		}
		for (kr = i, Ar = 0; Ar < kr.length; Ar++) {
			let e = kr[Ar];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		kr = null, Ar = 0;
	}
}
var Br = !1;
function Vr(e, t) {
	if (Br) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Or);
	e(), Br = !0;
	try {
		Rr(void 0, t), zr(void 0, n, t);
	} finally {
		Br = !1;
	}
}
var Hr = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Ur(e) {
	try {
		for (Dr = 0; Dr < Er.length; Dr++) {
			let e = Er[Dr];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Sr(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Dr < Er.length; Dr++) {
			let e = Er[Dr];
			e && (e.flags &= -2);
		}
		Dr = -1, Er.length = 0, zr(e), Mr = null, (Er.length || Or.length) && Ur(e);
	}
}
var Wr = null, Gr = null;
function Kr(e) {
	let t = Wr;
	return Wr = e, Gr = e && e.type.__scopeId || null, t;
}
function z(e, t = Wr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && mo(-1);
		let i = Kr(t), a = lo.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = lo.length; e > a; e--) fo();
			Kr(i), r._d && mo(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function qr(e, t) {
	if (Wr === null) return e;
	let n = Jo(Wr), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = A] = t[e];
		i && (N(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && xr(a), r.push({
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
function Jr(e, t, n, r) {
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = ze({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (en(), Cr(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), tn());
	}
}
function Yr(e, t) {
	if (No) {
		let n = No.provides, r = No.parent && No.parent.provides;
		r === n && (n = No.provides = Object.create(r)), n[e] = t;
	}
}
function Xr(e, t, n = !1) {
	let r = Po();
	if (r || pa) {
		let i = pa ? pa._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && N(t) ? t.call(r && r.proxy) : t;
	}
}
var Zr = /* @__PURE__ */ Symbol.for("v-scx"), Qr = () => Xr(Zr);
function $r(e, t) {
	return ti(e, null, { flush: "sync" });
}
function ei(e, t, n) {
	return ti(e, t, n);
}
function ti(e, t, n = A) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = ze({}, n), c = t && r || !t && a !== "post", l;
	if (Bo) {
		if (a === "sync") {
			let e = Qr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = Fe, e.resume = Fe, e.pause = Fe, e;
		}
	}
	let u = No, d;
	if (u && Ft() !== u.scope) {
		if (u.scope.active) {
			let e = u.scope.run(() => new Nt());
			e.run(() => It(() => Promise.resolve().then(() => {
				u = null, d && (d.i = null);
			}))), s.onStop = () => e.stop();
		} else u = null;
	}
	s.call = (e, t, n) => Cr(e, u, t, n);
	let f = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, Ka(e, u && u.suspense);
	} : a !== "sync" && (f = !0, s.scheduler = (e, t) => {
		t ? e() : Fr(e);
	}), s.augmentJob = (e) => {
		d = e, t && (e.flags |= 4), f && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let p = br(e, t, s);
	return Bo && (l ? l.push(p) : c && p()), p;
}
function ni(e, t, n) {
	let r = this.proxy, i = Ge(e) ? e.includes(".") ? ri(r, e) : () => r[e] : e.bind(r, r), a;
	N(t) ? a = t : (a = t.handler, n = t);
	let o = Lo(this), s = ti(i, a.bind(r), n);
	return o(), s;
}
function ri(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var ii = /* @__PURE__ */ Symbol("_vte"), ai = (e) => e.__isTeleport, oi = /* @__PURE__ */ Symbol("_leaveCb");
function si(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== so) {
			t = n;
			break;
		}
	}
	return t;
}
function ci(e) {
	if (!vi(e)) return ai(e.type) && e.children ? si(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && N(n.default)) return n.default();
	}
}
function li(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		li(ai(n.type) && ci(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && li(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === B && M(e.children)) {
		let n = xa(e.children, !1);
		n && li(n, t);
	}
}
function ui(e) {
	if (e.component) return ui(e.component.subTree);
	if (e.type === B) {
		let t = M(e.children) && xa(e.children, !1);
		return t ? ui(t) : void 0;
	}
	if (e.type !== so) return e;
}
// @__NO_SIDE_EFFECTS__
function di(e, t) {
	return N(e) ? /* @__PURE__ */ ze({ name: e.name }, t, { setup: e }) : e;
}
function fi(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function pi(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var mi = /* @__PURE__ */ new WeakMap();
function hi(e, t, n, r, i = !1) {
	if (M(e)) {
		e.forEach((e, a) => hi(e, t && (M(t) ? t[a] : t), n, r, i));
		return;
	}
	if (_i(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && hi(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Jo(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === A ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ I(d), p = d === A ? Ie : (e) => !pi(u, e) && j(f, e), m = (e, t) => !(t && pi(u, t));
	if (l != null && l !== c) {
		if (gi(t), Ge(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ or(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (N(c)) Sr(c, s, 12, [o, u]);
	else {
		let t = Ge(c), r = /* @__PURE__ */ or(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) M(n) && Be(n, a);
					else if (M(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), mi.delete(e);
				};
				t.id = -1, mi.set(e, t), Ka(t, n);
			} else gi(e), s();
		}
	}
}
function gi(e) {
	let t = mi.get(e);
	t && (t.flags |= 8, mi.delete(e));
}
pt().requestIdleCallback, pt().cancelIdleCallback;
var _i = (e) => !!e.type.__asyncLoader, vi = (e) => e.type.__isKeepAlive;
function yi(e, t) {
	xi(e, "a", t);
}
function bi(e, t) {
	xi(e, "da", t);
}
function xi(e, t, n = No) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Ci(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) vi(e.parent.vnode) && Si(r, t, n, e), e = e.parent;
	}
}
function Si(e, t, n, r) {
	let i = Ci(t, e, r, !0), a = Ci("um", () => Be(r[t], i), n);
	a.flags = 16;
}
function Ci(e, t, n = No, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			en();
			let i = Lo(n), a = Cr(t, n, e, r);
			return i(), tn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var wi = (e) => (t, n = No) => {
	Bo && e !== "sp" || Ci(e, (...e) => t(...e), n);
}, Ti = wi("bm"), Ei = wi("m"), Di = wi("bu"), Oi = wi("u"), ki = wi("bum"), Ai = wi("um"), ji = wi("sp"), Mi = wi("rtg"), Ni = wi("rtc");
function Pi(e, t = No) {
	Ci("ec", e, t);
}
var Fi = "components";
function Ii(e, t) {
	return Ri(Fi, e, !0, t) || e;
}
var Li = /* @__PURE__ */ Symbol.for("v-ndc");
function Ri(e, t, n = !0, r = !1) {
	let i = Wr || No;
	if (i) {
		let n = i.type;
		if (e === Fi) {
			let e = Yo(n, !1);
			if (e && (e === t || e === rt(t) || e === ot(rt(t)))) return n;
		}
		let a = zi(i[e] || n[e], t) || zi(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function zi(e, t) {
	return e && (e[t] || e[rt(t)] || e[ot(rt(t))]);
}
function Bi(e, t, n, r) {
	let i, a = n && n[r], o = M(e);
	if (o || Ge(e)) {
		let n = o && /* @__PURE__ */ $n(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ tr(e), s = /* @__PURE__ */ er(e), e = hn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? ar(ir(e[n])) : ir(e[n]) : e[n], n, void 0, a && a[n]);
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
function Vi(e, t, n, r, i, a) {
	if (n ??= {}, Wr.ce || Wr.parent && _i(Wr.parent) && Wr.parent.ce) {
		let e = a != null && n.key == null ? ze({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), V(), go(B, null, [W("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let s = lo.length;
	V();
	let c;
	try {
		let i = o && Hi(o(n)), s = n.key || a || i && i.key;
		c = go(B, { key: (s && !Ke(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = lo.length; e > s; e--) fo();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
}
function Hi(e) {
	return e.some((e) => !_o(e) || !(e.type === so || e.type === B && !Hi(e.children))) ? e : null;
}
var Ui = (e) => e ? zo(e) ? Jo(e) : Ui(e.parent) : null, Wi = /* @__PURE__ */ ze(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Ui(e.parent),
	$root: (e) => Ui(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ea(e),
	$forceUpdate: (e) => e.f ||= () => {
		Fr(e.update);
	},
	$nextTick: (e) => e.n ||= Nr.bind(e.proxy),
	$watch: (e) => ni.bind(e)
}), Gi = (e, t) => e !== A && !e.__isScriptSetup && j(e, t), Ki = {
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
			else if (Gi(r, t)) return o[t] = 1, r[t];
			else if (i !== A && j(i, t)) return o[t] = 2, i[t];
			else if (j(a, t)) return o[t] = 3, a[t];
			else if (n !== A && j(n, t)) return o[t] = 4, n[t];
			else Yi && (o[t] = 0);
		}
		let l = Wi[t], u, d;
		if (l) return t === "$attrs" && fn(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== A && j(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, j(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Gi(i, t) ? (i[t] = n, !0) : r !== A && j(r, t) ? (r[t] = n, !0) : j(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== A && s[0] !== "$" && j(e, s) || Gi(t, s) || j(a, s) || j(r, s) || j(Wi, s) || j(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? j(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function qi(e) {
	return M(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Ji(e, t) {
	return !e || !t ? e || t : M(e) && M(t) ? e.concat(t) : ze({}, qi(e), qi(t));
}
var Yi = !0;
function Xi(e) {
	let t = ea(e), n = e.proxy, r = e.ctx;
	Yi = !1, t.beforeCreate && Qi(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: S, renderTriggered: C, errorCaptured: ee, serverPrefetch: te, expose: w, inheritAttrs: ne, components: T, directives: re, filters: E } = t;
	if (l && Zi(l, r, null), o) for (let e in o) {
		let t = o[e];
		N(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		P(t) && (e.data = /* @__PURE__ */ Yn(t));
	}
	if (Yi = !0, a) for (let e in a) {
		let t = a[e], i = q({
			get: N(t) ? t.bind(n, n) : N(t.get) ? t.get.bind(n, n) : Fe,
			set: !N(t) && N(t.set) ? t.set.bind(n) : Fe
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) $i(s[e], r, n, e);
	if (c) {
		let e = N(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Yr(t, e[t]);
		});
	}
	u && Qi(u, e, "c");
	function D(e, t) {
		M(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (D(Ti, d), D(Ei, f), D(Di, p), D(Oi, m), D(yi, h), D(bi, g), D(Pi, ee), D(Ni, S), D(Mi, C), D(ki, v), D(Ai, b), D(ji, te), M(w)) {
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
	x && e.render === Fe && (e.render = x), ne != null && (e.inheritAttrs = ne), T && (e.components = T), re && (e.directives = re), te && fi(e);
}
function Zi(e, t, n = Fe) {
	M(e) && (e = aa(e));
	for (let n in e) {
		let r = e[n], i;
		i = P(r) ? "default" in r ? Xr(r.from || n, r.default, !0) : Xr(r.from || n) : Xr(r), /* @__PURE__ */ or(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Qi(e, t, n) {
	Cr(M(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function $i(e, t, n, r) {
	let i = r.includes(".") ? ri(n, r) : () => n[r];
	if (Ge(e)) {
		let n = t[e];
		N(n) && ei(i, n);
	} else if (N(e)) ei(i, e.bind(n));
	else if (P(e)) {
		if (M(e)) e.forEach((e) => $i(e, t, n, r));
		else {
			let r = N(e.handler) ? e.handler.bind(n) : t[e.handler];
			N(r) && ei(i, r, e);
		}
	}
}
function ea(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ta(c, e, o, !0)), ta(c, t, o)), P(t) && a.set(t, c), c;
}
function ta(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ta(e, a, n, !0), i && i.forEach((t) => ta(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = na[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var na = {
	data: ra,
	props: ca,
	emits: ca,
	methods: sa,
	computed: sa,
	beforeCreate: oa,
	created: oa,
	beforeMount: oa,
	mounted: oa,
	beforeUpdate: oa,
	updated: oa,
	beforeDestroy: oa,
	beforeUnmount: oa,
	destroyed: oa,
	unmounted: oa,
	activated: oa,
	deactivated: oa,
	errorCaptured: oa,
	serverPrefetch: oa,
	components: sa,
	directives: sa,
	watch: la,
	provide: ra,
	inject: ia
};
function ra(e, t) {
	return t ? e ? function() {
		return ze(N(e) ? e.call(this, this) : e, N(t) ? t.call(this, this) : t);
	} : t : e;
}
function ia(e, t) {
	return sa(aa(e), aa(t));
}
function aa(e) {
	if (M(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function oa(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function sa(e, t) {
	return e ? ze(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ca(e, t) {
	return e ? M(e) && M(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ze(/* @__PURE__ */ Object.create(null), qi(e), qi(t ?? {})) : t;
}
function la(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = ze(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = oa(e[r], t[r]);
	return n;
}
function ua() {
	return {
		app: null,
		config: {
			isNativeTag: Ie,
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
var da = 0;
function fa(e, t) {
	return function(n, r = null) {
		N(n) || (n = ze({}, n)), r != null && !P(r) && (r = null);
		let i = ua(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: da++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Qo,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && N(e.install) ? (a.add(e), e.install(c, ...t)) : N(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || W(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Jo(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Cr(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = pa;
				pa = c;
				try {
					return e();
				} finally {
					pa = t;
				}
			}
		};
		return c;
	};
}
var pa = null;
function ma(e, t, n = A) {
	let r = Po(), i = rt(t), a = at(t), o = ha(e, i), s = pr((o, s) => {
		let c, l = A, u;
		return $r(() => {
			let t = e[i];
			ct(c, t) && (c = t, s());
		}), {
			get() {
				return o(), n.get ? n.get(c) : c;
			},
			set(e) {
				let o = n.set ? n.set(e) : e;
				if (!ct(o, c) && !(l !== A && ct(e, l))) return;
				let d = r.vnode.props, f = !!(d && (t in d || i in d || a in d) && (`onUpdate:${t}` in d || `onUpdate:${i}` in d || `onUpdate:${a}` in d));
				f || (c = e, s()), r.emit(`update:${t}`, o), ct(e, l) && (ct(e, o) && !ct(o, u) || f && l !== A && !ct(o, c)) && s(), l = e, u = o;
			}
		};
	});
	return s[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? o || A : s,
				done: !1
			} : { done: !0 };
		} };
	}, s;
}
var ha = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${rt(t)}Modifiers`] || e[`${at(t)}Modifiers`];
function ga(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || A, i = n, a = t.startsWith("update:"), o = a && ha(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => Ge(e) ? e.trim() : e)), o.number && (i = i.map(dt)));
	let s, c = r[s = st(t)] || r[s = st(rt(t))];
	!c && a && (c = r[s = st(at(t))]), c && Cr(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Cr(l, e, 6, i);
	}
}
var _a = /* @__PURE__ */ new WeakMap();
function va(e, t, n = !1) {
	let r = n ? _a : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!N(e)) {
		let r = (e) => {
			let n = va(e, t, !0);
			n && (s = !0, ze(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (P(e) && r.set(e, null), null) : (M(a) ? a.forEach((e) => o[e] = null) : ze(o, a), P(e) && r.set(e, o), o);
}
function ya(e, t) {
	return !e || !Le(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), j(e, t[0].toLowerCase() + t.slice(1)) || j(e, at(t)) || j(e, t));
}
function ba(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Kr(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = wo(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = wo(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Sa(s);
		}
	} catch (t) {
		lo.length = 0, wr(t, e, 1), _ = W(so);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(Re) && (v = Ca(v, a)), y = Co(y, v, !1, !0));
	}
	return n.dirs && (y = Co(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && li(ai(y.type) && ci(y) || y, n.transition), _ = y, Kr(g), _;
}
function xa(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (_o(r)) {
			if (r.type !== so || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Sa = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Le(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Ca = (e, t) => {
	let n = {};
	for (let r in e) Re(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function wa(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ta(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Ea(o, r, n) && !ya(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ta(r, o, l) : !!o;
	return !1;
}
function Ta(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!j(e, a) || Ea(t, e, a) && !ya(n, a)) return !0;
	}
	return !1;
}
function Ea(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && P(r) && P(i) ? !Dt(r, i) : r !== i;
}
function Da({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Oa = {}, ka = () => Object.create(Oa), Aa = (e) => Object.getPrototypeOf(e) === Oa;
function ja(e, t, n, r = !1) {
	let i = {}, a = ka();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Na(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Xn(i) : e.type.props ? i : a, e.attrs = a;
}
function Ma(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ I(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ya(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (j(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = rt(o);
						i[t] = Pa(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Na(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (j(t, a) || (r = at(a)) !== a && j(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Pa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && j(t, e) || (delete a[e], l = !0);
	}
	l && pn(e.attrs, "set", "");
}
function Na(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if ($e(c)) continue;
		let l = t[c], u;
		i && j(i, u = rt(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : ya(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ I(n), r = s || A;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Pa(i, t, s, r[s], e, !j(r, s));
		}
	}
	return o;
}
function Pa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = j(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && N(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Lo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === at(n)) && (r = !0));
	}
	return r;
}
var Fa = /* @__PURE__ */ new WeakMap();
function Ia(e, t, n = !1) {
	let r = n ? Fa : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!N(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Ia(e, t, !0);
			ze(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return P(e) && r.set(e, Pe), Pe;
	if (M(a)) for (let e = 0; e < a.length; e++) {
		let t = rt(a[e]);
		La(t) && (o[t] = A);
	}
	else if (a) for (let e in a) {
		let t = rt(e);
		if (La(t)) {
			let n = a[e], r = o[t] = M(n) || N(n) ? { type: n } : ze({}, n), i = r.type, c = !1, l = !0;
			if (M(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = N(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = N(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || j(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return P(e) && r.set(e, l), l;
}
function La(e) {
	return e[0] !== "$" && !$e(e);
}
var Ra = (e) => e === "_" || e === "_ctx" || e === "$stable", za = (e) => M(e) ? e.map(wo) : [wo(e)], Ba = (e, t, n) => {
	if (t._n) return t;
	let r = z((...e) => za(t(...e)), n);
	return r._c = !1, r;
}, Va = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ra(n)) continue;
		let i = e[n];
		if (N(i)) t[n] = Ba(n, i, r);
		else if (i != null) {
			let e = za(i);
			t[n] = () => e;
		}
	}
}, Ha = (e, t) => {
	let n = za(t);
	e.slots.default = () => n;
}, Ua = (e, t, n) => {
	for (let r in t) (n || !Ra(r)) && (e[r] = t[r]);
}, Wa = (e, t, n) => {
	let r = e.slots = ka();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ua(r, t, n), n && ut(r, "_", e, !0)) : Va(t, r);
	} else t && Ha(e, t);
}, Ga = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = A;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Ua(i, t, n) : (a = !t.$stable, Va(t, i)), o = t;
	} else t && (Ha(e, t), o = { default: 1 });
	if (a) for (let e in i) !Ra(e) && o[e] == null && delete i[e];
}, Ka = ao;
function qa(e) {
	return Ja(e);
}
function Ja(e, t) {
	let n = pt();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = Fe, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !vo(e, t) && (r = me(e), le(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Pe && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case oo:
				g(e, t, n, r);
				break;
			case so:
				_(e, t, n, r);
				break;
			case co:
				e ?? v(t, n, r, o);
				break;
			case B:
				T(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? re(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ge);
		}
		u != null && i ? hi(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && hi(e.ref, null, a, e, !0);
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
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ee(e.children, f, null, i, s, Ya(e, c), l, d), _ && Jr(e, null, i, "created"), C(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !$e(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Oo(p, i, e);
		}
		_ && Jr(e, null, i, "beforeMount");
		let v = Za(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[io] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && Ka(() => {
			try {
				p && Oo(p, i, e), v && g.enter(f), _ && Jr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, C = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ro(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				C(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ee = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? To(e[l]) : wo(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, te = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || A, m = t.props || A, h;
		if (n && Xa(n, !1), (h = m.onVnodeBeforeUpdate) && Oo(h, n, t, e), f && Jr(t, e, n, "beforeUpdate"), n && Xa(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? w(e.dynamicChildren, d, c, n, r, Ya(t, i), o) : s || oe(e, t, c, null, n, r, Ya(t, i), o, !1), l > 0) {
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
		((h = m.onVnodeUpdated) || f) && Ka(() => {
			h && Oo(h, n, t, e), f && Jr(t, e, n, "updated");
		}, r);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || no(c), f = u && (c.type === B || !vo(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, ne = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== A) for (let o in t) !$e(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if ($e(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, T = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ee(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Qa(e, t, !0)) : oe(e, t, n, f, a, o, c, l, u);
	}, re = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : E(t, n, r, i, a, o, c) : D(e, t, c);
	}, E = (e, t, n, r, i, a, o) => {
		let s = e.component = Mo(e, r, i);
		if (vi(e) && (s.ctx.renderer = ge), Vo(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ie, o, a), !e.el) {
				let r = s.subTree = W(so);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ie(s, e, t, n, i, a, o);
	}, D = (e, t, n) => {
		let r = t.component = e.component;
		if (wa(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ae(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ie = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = eo(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? Ka(t, i) : l());
							};
							t.flags = 48, Ka(t, i);
						});
						return;
					}
				}
				let u = t, f;
				Xa(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && lt(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Oo(f, s, t, c), Xa(e, !0);
				let p = ba(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || no(m)), me(m), e, i, a), t.el = p.el, u === null && Da(e, p.el), r && Ka(r, i), (f = t.props && t.props.onVnodeUpdated) && Ka(() => Oo(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = _i(t);
				if (Xa(e, !1), l && lt(l), !m && (o = c && c.onVnodeBeforeMount) && Oo(o, d, t), Xa(e, !0), s && _e) {
					let t = () => {
						e.subTree = ba(e), _e(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ba(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Ka(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Ka(() => Oo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && _i(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Ka(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new zt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Fr(u), Xa(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ma(e, t.props, r, n), Ga(e, t.children, n), en(), Rr(e), tn();
	}, oe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				O(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				se(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && pe(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? O(l, f, n, r, i, a, o, s, c) : pe(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ee(f, n, r, i, a, o, s, c));
	}, se = (e, t, n, r, i, a, o, s, c) => {
		e ||= Pe, t ||= Pe;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? To(t[f]) : wo(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? pe(e, i, a, !0, !1, d) : ee(t, n, r, i, a, o, s, c, d);
	}, O = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? To(t[l]) : wo(t[l]);
			if (vo(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? To(t[f]) : wo(t[f]);
			if (vo(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? To(t[l]) : wo(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) le(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? To(t[l]) : wo(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, S = Array(y);
			for (l = 0; l < y; l++) S[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					le(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && vo(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? le(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let C = b ? $a(S) : Pe;
			for (_ = C.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || no(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== C[_] ? ce(d, n, p, 2) : _--);
			}
		}
	}, ce = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ce(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, ge);
		else if (c === B) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ce(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === co) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[oi] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), Ka(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[oi];
					s._isLeaving && s[oi](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, le = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (en(), hi(s, null, n, e, !0), tn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !_i(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Oo(_, t, e), u & 6) fe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Jr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ge, r) : l && !l.hasOnce && (a !== B || d > 0 && d & 64) ? pe(l, t, n, !1, !0) : (a === B && d & 384 || !i && u & 16) && pe(c, t, n), r && ue(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Ka(() => {
			_ && Oo(_, t, e), h && Jr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ue = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === B;
		if (o && !a) {
			de(n, r);
			return;
		}
		if (t === co) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? ui(e) : e, c = () => {
			o ? d(n) && de(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, de = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, fe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		to(c), to(l), r && lt(r), i.stop(), a ? (a.flags |= 8, le(o, e, t, n)) : o && (o.transition = e.vnode.transition, le(o, e, t, n)), s && Ka(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, Ka(u, t);
	}, pe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) le(e[o], t, n, r, i);
	}, me = (e) => {
		if (e.shapeFlag & 6) return me(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[ii];
		return n ? f(n) : t;
	}, he = (e, t, n) => {
		Vr(() => {
			e == null ? t._vnode && le(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : jo());
	}, ge = {
		p: h,
		um: le,
		m: ce,
		r: ue,
		mt: E,
		mc: ee,
		pc: oe,
		pbc: w,
		n: me,
		o: e
	}, k, _e;
	return t && ([k, _e] = t(ge)), {
		render: he,
		hydrate: k,
		createApp: fa(he, k)
	};
}
function Ya({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Xa({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Za(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Qa(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (M(r) && M(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = To(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Qa(t, a)), a.type === oo && (a.patchFlag === -1 && (a = i[e] = To(a)), a.el = t.el), a.type === so && !a.el && (a.el = t.el);
	}
}
function $a(e) {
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
function eo(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : eo(t);
}
function to(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function no(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return no(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? no(n.activeBranch) : null;
}
var ro = (e) => e.__isSuspense, io = /* @__PURE__ */ Symbol("_deferredEnter");
function ao(e, t) {
	t && t.pendingBranch ? M(e) ? t.effects.push(...e) : t.effects.push(e) : Lr(e);
}
var B = /* @__PURE__ */ Symbol.for("v-fgt"), oo = /* @__PURE__ */ Symbol.for("v-txt"), so = /* @__PURE__ */ Symbol.for("v-cmt"), co = /* @__PURE__ */ Symbol.for("v-stc"), lo = [], uo = null;
function V(e = !1) {
	lo.push(uo = e ? null : []);
}
function fo() {
	lo.pop(), uo = lo[lo.length - 1] || null;
}
var po = 1;
function mo(e, t = !1) {
	po += e, e < 0 && uo && t && (uo.hasOnce = !0);
}
function ho(e) {
	return e.dynamicChildren = po > 0 ? uo || Pe : null, fo(), po > 0 && uo && uo.push(e), e;
}
function H(e, t, n, r, i, a) {
	return ho(U(e, t, n, r, i, a, !0));
}
function go(e, t, n, r, i) {
	return ho(W(e, t, n, r, i, !0));
}
function _o(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function vo(e, t) {
	return e.type === t.type && e.key === t.key;
}
var yo = ({ key: e }) => e ?? null, bo = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : Ge(e) || /* @__PURE__ */ or(e) || N(e) ? {
	i: Wr,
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
		key: t && yo(t),
		ref: t && bo(t),
		scopeId: Gr,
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
		ctx: Wr
	};
	return s ? (Eo(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= Ge(n) ? 8 : 16), po > 0 && !o && uo && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && uo.push(c), c;
}
var W = xo;
function xo(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Li || (e = so), _o(e)) {
		let r = Co(e, t, !0);
		return n && Eo(r, n), po > 0 && !a && uo && (r.shapeFlag & 6 ? uo[uo.indexOf(e)] = r : uo.push(r)), r.patchFlag = -2, r;
	}
	if (Xo(e) && (e = e.__vccOpts), t) {
		t = So(t);
		let { class: e, style: n } = t;
		e && !Ge(e) && (t.class = yt(e)), P(n) && (/* @__PURE__ */ nr(n) && !M(n) && (n = ze({}, n)), t.style = mt(n));
	}
	let o = Ge(e) ? 1 : ro(e) ? 128 : ai(e) ? 64 : P(e) ? 4 : N(e) ? 2 : 0;
	return U(e, t, n, r, i, o, a, !0);
}
function So(e) {
	return e ? /* @__PURE__ */ nr(e) ? ze({}, e) : Aa(e) ? ze({}, e[Go] || e) : e : null;
}
function Co(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Do(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && yo(l),
		ref: t && t.ref ? n && a ? M(a) ? a.concat(bo(t)) : [a, bo(t)] : bo(t) : a,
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
		ssContent: e.ssContent && Co(e.ssContent),
		ssFallback: e.ssFallback && Co(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && li(u, c.clone(u)), u;
}
function G(e = " ", t = 0) {
	return W(oo, null, e, t);
}
function K(e = "", t = !1) {
	return t ? (V(), go(so, null, e)) : W(so, null, e);
}
function wo(e) {
	return e == null || typeof e == "boolean" ? W(so) : M(e) ? W(B, null, e.slice()) : _o(e) ? To(e) : W(oo, null, String(e));
}
function To(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Co(e);
}
function Eo(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (M(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Eo(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Aa(t) ? t._ctx = Wr : r === 3 && Wr && (Wr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (N(t)) {
		if (r & 65) {
			Eo(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Wr
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [G(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Do(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = yt([t.class, r.class]));
		else if (e === "style") t.style = mt([t.style, r.style]);
		else if (Le(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(M(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !Re(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Oo(e, t, n, r = null) {
	Cr(e, t, 7, [n, r]);
}
var ko = /* @__PURE__ */ ua(), Ao = 0;
function jo() {
	return Ao;
}
function Mo(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || ko, a = {
		uid: Ao++,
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
		scope: new Nt(!0),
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
		propsOptions: Ia(r, i),
		emitsOptions: va(r, i),
		emit: null,
		emitted: null,
		propsDefaults: A,
		inheritAttrs: r.inheritAttrs,
		ctx: A,
		data: A,
		props: A,
		attrs: A,
		slots: A,
		refs: A,
		setupState: A,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = ga.bind(null, a), e.ce && e.ce(a), a;
}
var No = null, Po = () => No || Wr, Fo, Io;
{
	let e = pt(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Fo = t("__VUE_INSTANCE_SETTERS__", (e) => No = e), Io = t("__VUE_SSR_SETTERS__", (e) => Bo = e);
}
var Lo = (e) => {
	let t = No;
	return Fo(e), e.scope.on(), () => {
		e.scope.off(), Fo(t);
	};
}, Ro = () => {
	No && No.scope.off(), Fo(null);
};
function zo(e) {
	return e.vnode.shapeFlag & 4;
}
var Bo = !1;
function Vo(e, t = !1, n = !1) {
	t && Io(t);
	let { props: r, children: i } = e.vnode, a = zo(e);
	ja(e, r, a, t), Wa(e, i, n || t);
	let o = a ? Ho(e, t) : void 0;
	return t && Io(!1), o;
}
function Ho(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ki);
	let { setup: r } = n;
	if (r) {
		en();
		let n = e.setupContext = r.length > 1 ? qo(e) : null, i = Lo(e), a = Sr(r, e, 0, [e.props, n]), o = qe(a);
		if (tn(), i(), (o || e.sp) && !_i(e) && fi(e), o) {
			if (a.then(Ro, Ro), t) return a.then((n) => {
				Io(!0);
				try {
					Uo(e, n, t);
				} finally {
					Io(!1);
				}
			}).catch((t) => {
				wr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Uo(e, a, t);
	} else Wo(e, t);
}
function Uo(e, t, n) {
	N(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : P(t) && (e.setupState = dr(t)), Wo(e, n);
}
function Wo(e, t, n) {
	let r = e.type;
	e.render ||= r.render || Fe;
	{
		let t = Lo(e);
		en();
		try {
			Xi(e);
		} finally {
			tn(), t();
		}
	}
}
var Go = /* @__PURE__ */ Symbol(), Ko = { get(e, t) {
	return fn(e, "get", ""), t === Go ? e : e[t];
} };
function qo(e) {
	return {
		attrs: new Proxy(e.attrs, Ko),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Jo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(dr(rr(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Wi) return Wi[n](e);
		},
		has(e, t) {
			return t in e || t in Wi;
		}
	}) : e.proxy;
}
function Yo(e, t = !0) {
	return N(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Xo(e) {
	return N(e) && "__vccOpts" in e;
}
var q = (e, t) => /* @__PURE__ */ hr(e, t, Bo);
function Zo(e, t, n) {
	try {
		mo(-1);
		let r = arguments.length;
		return r === 2 ? P(t) && !M(t) ? _o(t) ? W(e, null, [t]) : W(e, t) : W(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && _o(n) && (n = [n]), W(e, t, n));
	} finally {
		mo(1);
	}
}
var Qo = "3.5.47", $o = void 0, es = typeof window < "u" && window.trustedTypes;
if (es) try {
	$o = /* @__PURE__ */ es.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ts = $o ? (e) => $o.createHTML(e) : (e) => e, ns = "http://www.w3.org/2000/svg", rs = "http://www.w3.org/1998/Math/MathML", is = typeof document < "u" ? document : null, as = is && /* @__PURE__ */ is.createElement("template"), os = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? is.createElementNS(ns, e) : t === "mathml" ? is.createElementNS(rs, e) : n ? is.createElement(e, { is: n }) : is.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => is.createTextNode(e),
	createComment: (e) => is.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => is.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			as.innerHTML = ts(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = as.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ss = /* @__PURE__ */ Symbol("_vtc");
function cs(e, t, n) {
	let r = e[ss];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var ls = /* @__PURE__ */ Symbol("_vod"), us = /* @__PURE__ */ Symbol("_vsh"), ds = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[ls] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : fs(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), fs(e, !0), r.enter(e)) : r.leave(e, () => {
			fs(e, !1);
		}) : fs(e, t));
	},
	beforeUnmount(e, { value: t }) {
		fs(e, t);
	}
};
function fs(e, t) {
	e.style.display = t ? e[ls] : "none", e[us] = !t;
}
var ps = /* @__PURE__ */ Symbol(""), ms = /(?:^|;)\s*display\s*:/;
function hs(e, t, n) {
	let r = e.style, i = Ge(n), a = !1;
	if (n && !i) {
		if (t) {
			if (Ge(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? _s(r, t, "");
			}
			else for (let e in t) n[e] ?? _s(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? _s(r, i, "") : xs(e, i, !Ge(t) && t ? t[i] : void 0, o) || _s(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ps];
			e && (n += ";" + e), r.cssText = n, a = ms.test(n);
		}
	} else t && e.removeAttribute("style");
	ls in e && (i && t === n || (e[ls] = a ? r.display : ""), e[us] && (r.display = "none"));
}
var gs = /\s*!important$/;
function _s(e, t, n) {
	if (M(n)) n.forEach((n) => _s(e, t, n));
	else if (n ??= "", t.startsWith("--")) gs.test(n) ? e.setProperty(t, n.replace(gs, ""), "important") : e.setProperty(t, n);
	else {
		let r = bs(e, t);
		gs.test(n) ? e.setProperty(at(r), n.replace(gs, ""), "important") : e[r] = n;
	}
}
var vs = [
	"Webkit",
	"Moz",
	"ms"
], ys = {};
function bs(e, t) {
	let n = ys[t];
	if (n) return n;
	let r = rt(t);
	if (r !== "filter" && r in e) return ys[t] = r;
	r = ot(r);
	for (let n = 0; n < vs.length; n++) {
		let i = vs[n] + r;
		if (i in e) return ys[t] = i;
	}
	return t;
}
function xs(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ge(r) && n === r;
}
var Ss = "http://www.w3.org/1999/xlink";
function Cs(e, t, n, r, i, a = xt(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ss, t.slice(6, t.length)) : e.setAttributeNS(Ss, t, n) : n == null || a && !St(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Ke(n) ? String(n) : n);
}
function ws(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ts(n) : n);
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
		r === "boolean" ? n = St(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Ts(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Es(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Ds = /* @__PURE__ */ Symbol("_vei");
function Os(e, t, n, r, i = null) {
	let a = e[Ds] || (e[Ds] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = js(t);
		r ? Ts(e, n, a[t] = Fs(r, i), s) : o && (Es(e, n, o, s), a[t] = void 0);
	}
}
var ks = /(Once|Passive|Capture)$/, As = /^on:?(?:Once|Passive|Capture)$/;
function js(e) {
	let t, n;
	for (; (n = e.match(ks)) && !As.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : at(e.slice(2)), t];
}
var Ms = 0, Ns = /* @__PURE__ */ Promise.resolve(), Ps = () => Ms ||= (Ns.then(() => Ms = 0), Date.now());
function Fs(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (M(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Cr(e, t, 5, a);
			}
		} else Cr(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Ps(), n;
}
var Is = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ls = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? cs(e, r, o) : t === "style" ? hs(e, n, r) : Le(t) ? Re(t) || Os(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Rs(e, t, r, o)) ? (ws(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Cs(e, t, r, o, a, t !== "value")) : e._isVueCE && (zs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ge(r))) ? ws(e, rt(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Cs(e, t, r, o));
};
function Rs(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Is(t) && N(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Is(t) && Ge(n) ? !1 : t in e;
}
function zs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = rt(t);
	return Array.isArray(n) ? n.some((e) => rt(e) === r) : Object.keys(n).some((e) => rt(e) === r);
}
var Bs = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Vs = {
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
	exact: (e, t) => Bs.some((n) => e[`${n}Key`] && !t.includes(n))
}, Hs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Vs[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Us = /* @__PURE__ */ ze({ patchProp: Ls }, os), Ws;
function Gs() {
	return Ws ||= qa(Us);
}
var Ks = ((...e) => {
	let t = Gs().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Js(e);
		if (!r) return;
		let i = t._component;
		N(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, qs(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function qs(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Js(e) {
	return Ge(e) ? document.querySelector(e) : e;
}
// node_modules/@kipk/load-ha-components/dist/load-ha-components.js
var Ys = 1e4, Xs = class extends Error {
	result;
	cause;
	constructor(e, t) {
		super(e.missing.length > 0 ? `Unable to load Home Assistant components: ${e.missing.join(", ")}` : "Unable to load Home Assistant components"), this.name = "HaComponentsLoadError", this.result = nc(e), this.cause = t;
	}
}, Zs = [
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
], Qs = {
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
}, $s = [
	"config-automation",
	"history",
	"config-general",
	"config-labels",
	"media-browser"
], ec = /* @__PURE__ */ new Map(), tc;
function nc(e) {
	return {
		requested: [...e.requested],
		alreadyDefined: [...e.alreadyDefined],
		loaded: [...e.loaded],
		missing: [...e.missing],
		attemptedStrategies: [...e.attemptedStrategies]
	};
}
function rc(e) {
	let t = e ?? Zs, n = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = e.trim();
		t && n.add(t);
	}
	return [...n];
}
function ic(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : Ys;
}
function ac(e) {
	return e === "card" ? "card" : "targeted";
}
function oc(e, t) {
	let n = Error(e);
	return t !== void 0 && (n.cause = t), n;
}
function sc(e, t, n) {
	let r, i = Promise.resolve(e).catch((e) => {
		throw oc(`Failed while ${n}`, e);
	}), a = new Promise((e, i) => {
		r = setTimeout(() => {
			i(oc(`Timed out while ${n}`));
		}, t);
	});
	return Promise.race([i, a]).finally(() => {
		r !== void 0 && clearTimeout(r);
	});
}
function cc() {
	return typeof window < "u" && typeof document < "u" && lc();
}
function lc() {
	return typeof customElements < "u" && customElements !== null && typeof customElements.get == "function" && typeof customElements.whenDefined == "function";
}
function uc(e) {
	return customElements.get(e) !== void 0;
}
function dc(e) {
	return Qs[e] ?? ["config-automation"];
}
function fc(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of dc(n)) t.add(e);
	return [...t];
}
function pc(e, t, n) {
	let r = e?.routes?.[t]?.load;
	if (typeof r != "function") throw oc(`No load() route for ${t} in ${n}`);
	return r;
}
async function mc(e, t, n) {
	if (!cc()) throw oc("A DOM environment is required to load Home Assistant components");
	await sc(customElements.whenDefined("partial-panel-resolver"), n, "waiting for partial-panel-resolver");
	let r = document.createElement("partial-panel-resolver");
	if (!r) throw oc("Failed to create partial-panel-resolver");
	let i = { [t]: {
		url_path: t,
		component_name: e
	} }, a;
	if (typeof r._getRoutes == "function") a = r._getRoutes(i);
	else if (typeof r._updateRoutes == "function") {
		r.hass = { panels: i };
		let e = r._updateRoutes();
		typeof e == "object" && e && "then" in e && typeof e.then == "function" && Promise.resolve(e).catch(() => void 0), a = r.routerOptions;
	} else throw oc("partial-panel-resolver exposes neither _getRoutes() nor _updateRoutes()");
	await sc(pc(a, t, "partial-panel-resolver").call(a?.routes?.[t]), n, `loading ${e} panel`);
}
function hc(e) {
	if (tc) return tc;
	let t;
	return t = (async () => {
		await mc("config", "tmp", e), await sc(customElements.whenDefined("ha-panel-config"), e, "waiting for ha-panel-config");
		let t = document.createElement("ha-panel-config");
		if (!t) throw oc("Failed to create ha-panel-config");
		if (!t.routerOptions?.routes) throw oc("ha-panel-config exposes no routes");
		return t.routerOptions;
	})().catch((e) => {
		throw tc === t && (tc = void 0), e;
	}), tc = t, t;
}
async function gc(e, t) {
	let n = await hc(t);
	await sc(pc(n, e, "ha-panel-config").call(n.routes?.[e]), t, `loading ${e} route`);
}
function _c(e) {
	return mc("history", "history", e);
}
function vc(e) {
	return mc("media-browser", "media-browser", e);
}
var yc = {
	"config-automation": (e) => gc("automation", e),
	history: _c,
	"config-general": (e) => gc("general", e),
	"config-labels": (e) => gc("labels", e),
	"media-browser": vc
};
function bc(e, t) {
	let n = ec.get(e);
	if (n) return n;
	let r;
	return r = yc[e](t).catch((t) => {
		throw ec.get(e) === r && ec.delete(e), t;
	}), ec.set(e, r), r;
}
function xc(e, t, n) {
	let r = e.filter((e) => !uc(e)), i = new Set(t);
	return {
		requested: [...e],
		alreadyDefined: [...t],
		loaded: e.filter((e) => !i.has(e) && !r.includes(e)),
		missing: r,
		attemptedStrategies: [...n]
	};
}
function Sc(e, t, n) {
	for (let [r, i] of t) (n === "card" || e.some((e) => dc(e).includes(r))) && ec.get(r) === i && ec.delete(r);
}
async function Cc(e, t) {
	let n = rc(e), r = [], i = lc() ? n.filter(uc) : [];
	if (i.length === n.length) return xc(n, i, r);
	if (!cc()) {
		let e = new Set(i);
		throw new Xs({
			requested: [...n],
			alreadyDefined: [...i],
			loaded: [],
			missing: n.filter((t) => !e.has(t)),
			attemptedStrategies: r
		}, oc("A DOM environment is required to load Home Assistant components"));
	}
	let a = ic(t?.timeoutMs), o = ac(t?.discovery), s = /* @__PURE__ */ new Map(), c;
	try {
		for (let e of fc(n.filter((e) => !i.includes(e)))) {
			if (!n.filter((e) => !uc(e)).some((t) => dc(t).includes(e))) continue;
			r.push(e);
			let t = bc(e, a);
			s.set(e, t), await t;
		}
		if (o === "card") for (let e of $s) {
			if (s.has(e)) continue;
			if (n.every(uc)) break;
			r.push(e);
			let t = bc(e, a);
			s.set(e, t), await t;
		}
	} catch (e) {
		c = e;
	}
	let l = xc(n, i, r);
	if (c !== void 0 || l.missing.length > 0) throw Sc(l.missing, s, o), new Xs(l, c);
	return l;
}
// node_modules/@intlify/shared/dist/shared.mjs
var wc = typeof window < "u", Tc = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), Ec = (e, t, n) => Dc({
	l: e,
	k: t,
	s: n
}), Dc = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), Oc = (e) => typeof e == "number" && isFinite(e), kc = (e) => Uc(e) === "[object Date]", Ac = (e) => Uc(e) === "[object RegExp]", jc = (e) => Wc(e) && Object.keys(e).length === 0, Mc = Object.assign, Nc = Object.create, J = (e = null) => Nc(e), Pc, Fc = () => Pc ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : J(), Ic = Object.prototype.hasOwnProperty;
function Lc(e, t) {
	return Ic.call(e, t);
}
function Rc(e, t) {
	let n = e[t];
	return Lc(e, t) ? n : void 0;
}
function zc(e) {
	return Lc(Object.prototype, e);
}
var Bc = Array.isArray, Y = (e) => typeof e == "function", X = (e) => typeof e == "string", Z = (e) => typeof e == "boolean", Q = (e) => typeof e == "object" && !!e, Vc = (e) => Q(e) && Y(e.then) && Y(e.catch), Hc = Object.prototype.toString, Uc = (e) => Hc.call(e), Wc = (e) => Uc(e) === "[object Object]", Gc = (e) => e == null ? "" : Bc(e) || Wc(e) && e.toString === Hc ? JSON.stringify(e, null, 2) : String(e);
function Kc(e, t = "") {
	return e.reduce((e, n, r) => r === 0 ? e + n : e + t + n, "");
}
function qc(e, t) {
	typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function Jc(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Yc(e) {
	return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var Xc = /^javascript:/i, Zc = /^data:/i, Qc = /^(?:href|xlink:href|src|data|action|formaction)$/i, $c = /^use$/i, el = /^(?:href|xlink:href)$/i, tl = /&#(?:x([0-9a-f]+)|(\d+));?/gi, nl = /&(?:Tab|NewLine);/g, rl = /&colon;?/gi, il = /[\u0000-\u0020\u007f-\u009f]/g, al = /^on\w/i, ol = /^srcdoc$/i, sl = /^(?:base|animate|set|script|plaintext)$/i, cl = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, ll = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, ul = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, dl = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function fl(e, t, n) {
	let r = t || n;
	if (!r) return e;
	let i = Number.parseInt(r, t ? 16 : 10);
	return i <= 127 ? String.fromCharCode(i) : e;
}
function pl(e) {
	return e.replace(tl, fl).replace(nl, "").replace(rl, ":").replace(il, "");
}
function ml(e) {
	return Xc.test(pl(e));
}
function hl(e) {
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
		n += e.slice(r, a), n += ml(d) ? "url(about:blank)" : e.slice(a, s + 1), r = s + 1;
	}
	return n + e.slice(r);
}
function gl(e, t, n = "") {
	if (Qc.test(e)) {
		let r = pl(t);
		if (Xc.test(r) || Zc.test(r) && el.test(e) && $c.test(n)) return "about:blank";
	}
	return Yc(e.toLowerCase() === "style" ? hl(t) : t);
}
function _l(e) {
	return e.replace(/</g, "&lt;");
}
function vl(e, t, n, r, i) {
	let a = t;
	if (al.test(t) ? (i.eventHandler = !0, a = `&#111;n${t.slice(2)}`) : ol.test(t) && (i.srcdoc = !0, a = `&#115;${t.slice(1)}`), n === void 0) return a;
	let o = r || "";
	return `${a}=${o}${gl(t, n, e)}${o}`;
}
var yl = 0, bl = 1, xl = 2, Sl = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Cl = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, wl = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Tl = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, El = /^(?:foreignobject|desc|title)$/, Dl = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Ol = /^(?:mi|mo|mn|ms|mtext)$/, kl = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Al(e) {
	return e.replace(/[A-Z]+/g, (e) => e.toLowerCase());
}
function jl(e, t) {
	return !!e && e.namespace !== yl && (!e.integration || Ol.test(e.name) && (t === "mglyph" || t === "malignmark")) && (e.name !== "annotation-xml" || t !== "svg");
}
function Ml(e, t) {
	return Cl.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function Nl(e, t, n) {
	let r = "";
	for (let i = e.length - 1; i >= t; i--) {
		let t = e[i];
		t.namespace === yl && t.name === "form" ? n[t.part] = _l(n[t.part]) : r += `</${t.name}>`;
	}
	return e.length = t, r;
}
function Pl(e, t) {
	let n = e.length;
	for (; n > 0 && e[n - 1].namespace !== yl && !e[n - 1].integration;) n--;
	return Nl(e, n, t);
}
function Fl(e, t, n, r, i, a) {
	let o = t.length + 1, s = "", c = e[e.length - 1];
	if (jl(c, n)) {
		if (!Ml(n, r)) {
			let t = c.namespace === xl && n === "annotation-xml" ? gl("encoding", r.get("encoding") || "").replace(tl, fl) : "";
			if (t.includes("&")) {
				a.encoding = !0;
				return;
			}
			return i || e.push({
				name: n,
				namespace: c.namespace,
				integration: c.namespace === bl ? El.test(n) : Ol.test(n) || kl.test(t),
				part: o
			}), s;
		}
		s = Pl(e, t);
	}
	if (wl.test(n)) for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		if (r.namespace === yl ? Tl.test(r.name) : r.integration) break;
		if (r.namespace === yl && r.name === "p") {
			s += Nl(e, n, t);
			break;
		}
	}
	if (!Dl.test(n)) return n === "svg" || n === "math" ? i || e.push({
		name: n,
		namespace: n === "svg" ? bl : xl,
		integration: !1,
		part: o
	}) : Sl.test(n) || e.push({
		name: n,
		namespace: yl,
		integration: !1,
		part: o
	}), s;
}
function Il(e, t, n) {
	let r = "";
	(n === "p" || n === "br") && (r = Pl(e, t));
	let i = e.length - 1;
	for (; i >= 0 && e[i].namespace !== yl && e[i].name !== n;) i--;
	if (!(i >= 0 && e[i].namespace !== yl)) for (; i >= 0 && (e[i].namespace !== yl || e[i].name !== n);) i--;
	return i < 0 ? n === "br" || n === "p" ? r : void 0 : (r += Nl(e, i + 1, t), e.length = i, r);
}
function Ll(e, t, n) {
	ll.lastIndex = t;
	let r = ll.exec(e);
	if (!r) return;
	let [, i, a] = r, o = r[0], s = /* @__PURE__ */ new Map(), c;
	for (ul.lastIndex = ll.lastIndex; c = ul.exec(e);) {
		let [r, l, u, d, f, p, m, h] = c;
		if (u) {
			let n = ul.lastIndex;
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
			let e = f ? p : h, t = Al(d);
			s.has(t) || s.set(t, e || ""), o += l + vl(a, d, e, f, n);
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
function Rl(e, t, n) {
	for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
		let t = Ll(e, r, {});
		if (t && t[1].toLowerCase() === n.toLowerCase()) return t[2] === -1 ? -1 : r;
	}
	return -1;
}
function zl(e) {
	let t = {}, n = [], r = [], i = 0, a;
	for (; (a = e.indexOf("<", i)) !== -1;) {
		n.push(e.slice(i, a)), i = a + 1;
		let o = Ll(e, a, t);
		if (o) {
			let [s, c, l, u, d] = o;
			if (l === -1) {
				t.unclosed = !0, n.push(_l(e.slice(a))), i = e.length;
				break;
			}
			if (i = l, s[1] === "/") {
				let e = Il(r, n, Al(c));
				e === void 0 ? t.closed = !0 : (e && (t.closed = !0), n.push(e + s));
			} else if (sl.test(c)) t.element = !0, n.push(_l(s));
			else {
				let a = "", o = s, f = u;
				if (cl.test(c)) {
					let r = Rl(e, l, c);
					if (r === -1) {
						t.unclosed = !0, n.push(_l(s));
						continue;
					}
					a = _l(e.slice(l, r)), i = r, u && (t.selfClosing = !0, o = s.replace(/\/+>$/, ">"), f = !1);
				}
				let p = Fl(r, n, Al(c), d, f, t);
				p === void 0 ? (t.closed = !0, n.push(_l(s) + a)) : n.push(p, o + a);
			}
		} else dl.lastIndex = a, dl.test(e) ? (n.push(e.slice(a, dl.lastIndex)), i = dl.lastIndex) : (e.startsWith("<!--", a) && (t.unclosed = !0), n.push("&lt;"));
	}
	n.push(e.slice(i));
	for (let e = r.length - 1; e >= 0; e--) {
		let i = r[e];
		t.closed = !0, i.namespace === yl && i.name === "form" ? n[i.part] = _l(n[i.part]) : n.push(`</${i.name}>`);
	}
	return n.join("");
}
var Bl = (e) => !Q(e) || Bc(e);
function Vl(e, t) {
	if (Bl(e) || Bl(t) || t === Object.prototype) throw Error("Invalid value");
	let n = [{
		src: e,
		des: t
	}];
	for (; n.length;) {
		let { src: e, des: t } = n.pop();
		Object.keys(e).forEach((r) => {
			if (r === "__proto__") return;
			let i = e[r];
			if (Bc(i)) {
				let e = [];
				e.length = i.length, t[r] = e, n.push({
					src: i,
					des: e
				});
			} else Q(i) ? ((!Q(t[r]) || Bc(t[r])) && (t[r] = J()), n.push({
				src: i,
				des: t[r]
			})) : t[r] = i;
		});
	}
}
// node_modules/@intlify/message-compiler/dist/message-compiler.mjs
function Hl(e, t, n) {
	return {
		line: e,
		column: t,
		offset: n
	};
}
function Ul(e, t, n) {
	let r = {
		start: e,
		end: t
	};
	return n != null && (r.source = n), r;
}
var $ = {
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
$.EXPECTED_TOKEN, $.INVALID_TOKEN_IN_PLACEHOLDER, $.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, $.UNKNOWN_ESCAPE_SEQUENCE, $.INVALID_UNICODE_ESCAPE_SEQUENCE, $.UNBALANCED_CLOSING_BRACE, $.UNTERMINATED_CLOSING_BRACE, $.EMPTY_PLACEHOLDER, $.NOT_ALLOW_NEST_PLACEHOLDER, $.INVALID_LINKED_FORMAT, $.MUST_HAVE_MESSAGES_IN_PLURAL, $.UNEXPECTED_EMPTY_LINKED_MODIFIER, $.UNEXPECTED_EMPTY_LINKED_KEY, $.UNEXPECTED_LEXICAL_ANALYSIS, $.UNHANDLED_CODEGEN_NODE_TYPE, $.UNHANDLED_MINIFIER_NODE_TYPE;
function Wl(e, t, n = {}) {
	let { domain: r, messages: i, args: a } = n, o = SyntaxError(String(e));
	return o.code = e, t && (o.location = t), o.domain = r, o;
}
function Gl(e) {
	throw e;
}
var Kl = " ", ql = "\r", Jl = "\n", Yl = "\u2028", Xl = "\u2029";
function Zl(e) {
	let t = e, n = 0, r = 1, i = 1, a = 0, o = (e) => t[e] === ql && t[e + 1] === Jl, s = (e) => t[e] === Jl, c = (e) => t[e] === Xl, l = (e) => t[e] === Yl, u = (e) => o(e) || s(e) || c(e) || l(e), d = () => n, f = () => r, p = () => i, m = () => a, h = (e) => o(e) || c(e) || l(e) ? Jl : t[e], g = () => h(n), _ = () => h(n + a);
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
var Ql = void 0, $l = "	", eu = "'", tu = "tokenizer";
function nu(e, t = {}) {
	let n = t.location !== !1, r = Zl(e), i = () => r.index(), a = () => Hl(r.line(), r.column(), r.index()), o = a(), s = i(), c = {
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
			let r = Wl(e, n ? Ul(a.startLoc, t) : null, {
				domain: tu,
				args: i
			});
			u(r);
		}
	}
	function f(e, t, r) {
		e.endLoc = a(), e.currentType = t;
		let i = { type: t };
		return n && (i.loc = Ul(e.startLoc, e.endLoc)), r != null && (i.value = r), i;
	}
	let p = (e) => f(e, 13);
	function m(e, t) {
		return e.currentChar() === t ? (e.next(), t) : (d($.EXPECTED_TOKEN, a(), 0, t), "");
	}
	function h(e) {
		let t = "";
		for (; e.currentPeek() === Kl || e.currentPeek() === Jl;) t += e.currentPeek(), e.peek();
		return t;
	}
	function g(e) {
		let t = h(e);
		return e.skipToPeek(), t;
	}
	function _(e) {
		if (e === Ql) return !1;
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t === 95;
	}
	function v(e) {
		if (e === Ql) return !1;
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
		let r = e.currentPeek() === eu;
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
		let r = (() => {
			for (; e.currentPeek() === Jl;) e.peek();
			let t = e.currentPeek();
			return t === "{" ? _(e.peek()) : t === "@" || t === "|" || t === ":" || t === "." || t === Kl || !t ? !1 : ne(e, !1);
		})();
		return e.resetPeek(), r;
	}
	function w(e) {
		h(e);
		let t = e.currentPeek() === "|";
		return e.resetPeek(), t;
	}
	function ne(e, t = !0) {
		let n = !1, r = e.currentPeek();
		for (; r === Kl || r === Jl;) n = !0, e.peek(), r = e.currentPeek();
		let i = !0;
		return r === "{" || r === "@" || !r ? i = n : r === "|" && (i = !n), t && e.resetPeek(), i;
	}
	function T(e, t) {
		let n = e.currentChar();
		if (n !== Ql) return t(n) ? (e.next(), n) : null;
	}
	function re(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36;
	}
	function E(e) {
		return T(e, re);
	}
	function D(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36 || t === 45;
	}
	function ie(e) {
		return T(e, D);
	}
	function ae(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57;
	}
	function oe(e) {
		return T(e, ae);
	}
	function se(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57 || t >= 65 && t <= 70 || t >= 97 && t <= 102;
	}
	function O(e) {
		return T(e, se);
	}
	function ce(e) {
		let t = "", n = "";
		for (; t = oe(e);) n += t;
		return n;
	}
	function le(e) {
		let t = "";
		for (;;) {
			let n = e.currentChar();
			if (n === "\\") {
				let r = e.peek();
				r === "{" || r === "}" || r === "@" || r === "|" || r === "\\" ? (t += n + r, e.next(), e.next()) : (e.resetPeek(), t += n, e.next());
			} else if (n === "{" || n === "}" || n === "@" || n === "|" || !n) break;
			else if (n === Kl || n === Jl) {
				if (ne(e)) {
					let r = n;
					do
						t += r, e.next(), r = e.currentChar();
					while (r === Kl || r === Jl);
				} else if (w(e)) break;
				else t += n, e.next();
			} else t += n, e.next();
		}
		return t;
	}
	function ue(e) {
		g(e);
		let t = "", n = "";
		for (; t = ie(e);) n += t;
		let r = e.currentChar();
		if (r && r !== "}" && r !== Ql && r !== Kl && r !== Jl && r !== "　") {
			let t = k(e);
			return d($.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n + t), n + t;
		}
		return e.currentChar() === Ql && d($.UNTERMINATED_CLOSING_BRACE, a(), 0), n;
	}
	function de(e) {
		g(e);
		let t = "";
		return e.currentChar() === "-" ? (e.next(), t += `-${ce(e)}`) : t += ce(e), e.currentChar() === Ql && d($.UNTERMINATED_CLOSING_BRACE, a(), 0), t;
	}
	function fe(e) {
		return e !== eu && e !== Jl;
	}
	function pe(e) {
		g(e), m(e, "'");
		let t = "", n = "";
		for (; t = T(e, fe);) n += t === "\\" ? me(e) : t;
		let r = e.currentChar();
		return r === Jl || r === Ql ? (d($.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, a(), 0), r === Jl && (e.next(), m(e, "'")), n) : (m(e, "'"), n);
	}
	function me(e) {
		let t = e.currentChar();
		switch (t) {
			case "\\":
			case "'": return e.next(), `\\${t}`;
			case "u": return he(e, t, 4);
			case "U": return he(e, t, 6);
			default: return d($.UNKNOWN_ESCAPE_SEQUENCE, a(), 0, t), "";
		}
	}
	function he(e, t, n) {
		m(e, t);
		let r = "";
		for (let i = 0; i < n; i++) {
			let n = O(e);
			if (!n) {
				d($.INVALID_UNICODE_ESCAPE_SEQUENCE, a(), 0, `\\${t}${r}${e.currentChar()}`);
				break;
			}
			r += n;
		}
		return `\\${t}${r}`;
	}
	function ge(e) {
		return e !== "{" && e !== "}" && e !== Kl && e !== Jl;
	}
	function k(e) {
		g(e);
		let t = "", n = "";
		for (; t = T(e, ge);) n += t;
		return n;
	}
	function _e(e) {
		let t = "", n = "";
		for (; t = E(e);) n += t;
		return n;
	}
	function ve(e) {
		return e !== "{" && e !== "@" && e !== "|" && e !== "(" && e !== ")" && e !== Kl && e !== $l && e !== Jl;
	}
	function ye(e) {
		for (; e.currentChar() === $l;) e.next();
		let t = "", n;
		for (; (n = e.currentChar()) && ve(n);) t += n, e.next();
		return t;
	}
	function be(e) {
		g(e);
		let t = m(e, "|");
		return g(e), t;
	}
	function xe(e, t) {
		let n = null;
		switch (e.currentChar()) {
			case "{": return t.braceNest >= 1 && d($.NOT_ALLOW_NEST_PLACEHOLDER, a(), 0), e.next(), n = f(t, 2, "{"), g(e), t.braceNest++, n;
			case "}": return t.braceNest > 0 && t.currentType === 2 && d($.EMPTY_PLACEHOLDER, a(), 0), e.next(), n = f(t, 3, "}"), t.braceNest--, t.braceNest > 0 && g(e), t.inLinked && t.braceNest === 0 && (t.inLinked = !1), n;
			case "@": return t.braceNest > 0 && d($.UNTERMINATED_CLOSING_BRACE, a(), 0), n = Se(e, t) || p(t), t.braceNest = 0, n;
			default: {
				let r = !0, i = !0, o = !0;
				if (w(e)) return t.braceNest > 0 && d($.UNTERMINATED_CLOSING_BRACE, a(), 0), n = f(t, 1, be(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (t.braceNest > 0 && (t.currentType === 4 || t.currentType === 5 || t.currentType === 6)) return d($.UNTERMINATED_CLOSING_BRACE, a(), 0), t.braceNest = 0, Ce(e, t);
				if (r = y(e, t)) return n = f(t, 4, ue(e)), g(e), n;
				if (i = b(e, t)) return n = f(t, 5, de(e)), g(e), n;
				if (o = x(e, t)) return n = f(t, 6, pe(e)), g(e), n;
				if (!r && !i && !o) return n = f(t, 12, k(e)), d($.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n.value), g(e), n;
				break;
			}
		}
		return n;
	}
	function Se(e, t) {
		let { currentType: n } = t, r = null, i = e.currentChar();
		switch (n !== 7 && n !== 8 && n !== 11 && n !== 9 || i !== Jl && i !== Kl || d($.INVALID_LINKED_FORMAT, a(), 0), i) {
			case "@": return e.next(), r = f(t, 7, "@"), t.inLinked = !0, r;
			case ".": return g(e), e.next(), f(t, 8, ".");
			case ":": return g(e), e.next(), f(t, 9, ":");
			default: return w(e) ? (r = f(t, 1, be(e)), t.braceNest = 0, t.inLinked = !1, r) : S(e, t) || ee(e, t) ? (g(e), Se(e, t)) : C(e, t) ? (g(e), f(t, 11, _e(e))) : te(e, t) ? (g(e), i === "{" ? xe(e, t) || r : f(t, 10, ye(e))) : (n === 7 && d($.INVALID_LINKED_FORMAT, a(), 0), t.braceNest = 0, t.inLinked = !1, Ce(e, t));
		}
	}
	function Ce(e, t) {
		let n = { type: 13 };
		if (t.braceNest > 0) return xe(e, t) || p(t);
		if (t.inLinked) return Se(e, t) || p(t);
		switch (e.currentChar()) {
			case "{": return xe(e, t) || p(t);
			case "}": return d($.UNBALANCED_CLOSING_BRACE, a(), 0), e.next(), f(t, 3, "}");
			case "@": return Se(e, t) || p(t);
			default:
				if (w(e)) return n = f(t, 1, be(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (ne(e)) return f(t, 0, le(e));
		}
		return n;
	}
	function we() {
		let { currentType: e, offset: t, startLoc: n, endLoc: o } = c;
		return c.lastType = e, c.lastOffset = t, c.lastStartLoc = n, c.lastEndLoc = o, c.offset = i(), c.startLoc = a(), r.currentChar() === Ql ? f(c, 13) : Ce(r, c);
	}
	return {
		nextToken: we,
		currentOffset: i,
		currentPosition: a,
		context: l
	};
}
var ru = "parser", iu = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, au = /\\([\\@{}|])/g;
function ou(e, t) {
	return t;
}
function su(e, t, n) {
	switch (e) {
		case "\\\\": return "\\";
		case "\\'": return "'";
		default: {
			let e = parseInt(t || n, 16);
			return e <= 55295 || e >= 57344 ? String.fromCodePoint(e) : "�";
		}
	}
}
function cu(e = {}) {
	let t = e.location !== !1, { onError: n } = e;
	function r(e, r, i, a, ...o) {
		let s = e.currentPosition();
		if (s.offset += a, s.column += a, n) {
			let e = Wl(r, t ? Ul(i, s) : null, {
				domain: ru,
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
		return r.value = t.replace(au, ou), a(r, e.currentOffset(), e.currentPosition()), r;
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
		return o.value = t.replace(iu, su), e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function u(e) {
		let t = e.nextToken(), n = e.context(), { lastOffset: o, lastStartLoc: s } = n, c = i(8, o, s);
		return t.type === 11 ? (t.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, n.lastStartLoc, 0, lu(t)), c.value = t.value || "", a(c, e.currentOffset(), e.currentPosition()), { node: c }) : (r(e, $.UNEXPECTED_EMPTY_LINKED_MODIFIER, n.lastStartLoc, 0), c.value = "", a(c, o, s), {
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
		switch (o.type !== 9 && r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(o)), o = e.nextToken(), o.type === 2 && (o = e.nextToken()), o.type) {
			case 10:
				o.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(o)), n.key = d(e, o.value || "");
				break;
			case 4:
				o.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(o)), n.key = c(e, o.value || "");
				break;
			case 5:
				o.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(o)), n.key = s(e, o.value || "");
				break;
			case 6:
				o.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(o)), n.key = l(e, o.value || "");
				break;
			default: {
				r(e, $.UNEXPECTED_EMPTY_LINKED_KEY, t.lastStartLoc, 0);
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
					i.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(i)), n.items.push(o(e, i.value || ""));
					break;
				case 5:
					i.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(i)), n.items.push(s(e, i.value || ""));
					break;
				case 4:
					i.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(i)), n.items.push(c(e, i.value || ""));
					break;
				case 6:
					i.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, lu(i)), n.items.push(l(e, i.value || ""));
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
		return c && r(e, $.MUST_HAVE_MESSAGES_IN_PLURAL, n, 0), a(l, e.currentOffset(), e.currentPosition()), l;
	}
	function h(e) {
		let t = e.context(), { offset: n, startLoc: r } = t, i = p(e);
		return t.currentType === 13 ? i : m(e, n, r, i);
	}
	function g(n) {
		let o = nu(n, Mc({}, e)), s = o.context(), c = i(0, s.offset, s.startLoc);
		return t && c.loc && (c.loc.source = n), c.body = h(o), e.onCacheKey && (c.cacheKey = e.onCacheKey(n)), s.currentType !== 13 && r(o, $.UNEXPECTED_LEXICAL_ANALYSIS, s.lastStartLoc, 0, n[s.offset] || ""), a(c, o.currentOffset(), o.currentPosition()), c;
	}
	return { parse: g };
}
function lu(e) {
	if (e.type === 13) return "EOF";
	let t = (e.value || "").replace(/\r?\n/gu, "\\n");
	return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function uu(e, t = {}) {
	let n = {
		ast: e,
		helpers: /* @__PURE__ */ new Set()
	};
	return {
		context: () => n,
		helper: (e) => (n.helpers.add(e), e)
	};
}
function du(e, t) {
	for (let n = 0; n < e.length; n++) fu(e[n], t);
}
function fu(e, t) {
	switch (e.type) {
		case 1:
			du(e.cases, t), t.helper("plural");
			break;
		case 2:
			du(e.items, t);
			break;
		case 6:
			fu(e.key, t), t.helper("linked"), t.helper("type");
			break;
		case 5:
			t.helper("interpolate"), t.helper("list");
			break;
		case 4: t.helper("interpolate"), t.helper("named");
	}
}
function pu(e, t = {}) {
	let n = uu(e);
	n.helper("normalize"), e.body && fu(e.body, n);
	let r = n.context();
	e.helpers = Array.from(r.helpers);
}
function mu(e) {
	let t = e.body;
	return t.type === 2 ? hu(t) : t.cases.forEach((e) => hu(e)), e;
}
function hu(e) {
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
			e.static = Kc(t);
			for (let t = 0; t < e.items.length; t++) {
				let n = e.items[t];
				(n.type === 3 || n.type === 9) && delete n.value;
			}
		}
	}
}
function gu(e) {
	switch (e.t = e.type, e.type) {
		case 0: {
			let t = e;
			gu(t.body), t.b = t.body, delete t.body;
			break;
		}
		case 1: {
			let t = e, n = t.cases;
			for (let e = 0; e < n.length; e++) gu(n[e]);
			t.c = n, delete t.cases;
			break;
		}
		case 2: {
			let t = e, n = t.items;
			for (let e = 0; e < n.length; e++) gu(n[e]);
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
			gu(t.key), t.k = t.key, delete t.key, t.modifier && (gu(t.modifier), t.m = t.modifier, delete t.modifier);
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
function _u(e, t) {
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
function vu(e, t) {
	let { helper: n } = e;
	e.push(`${n("linked")}(`), Su(e, t.key), t.modifier ? (e.push(", "), Su(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function yu(e, t) {
	let { helper: n, needIndent: r } = e;
	e.push(`${n("normalize")}([`), e.indent(r());
	let i = t.items.length;
	for (let n = 0; n < i && (Su(e, t.items[n]), n !== i - 1); n++) e.push(", ");
	e.deindent(r()), e.push("])");
}
function bu(e, t) {
	let { helper: n, needIndent: r } = e;
	if (t.cases.length > 1) {
		e.push(`${n("plural")}([`), e.indent(r());
		let i = t.cases.length;
		for (let n = 0; n < i && (Su(e, t.cases[n]), n !== i - 1); n++) e.push(", ");
		e.deindent(r()), e.push("])");
	}
}
function xu(e, t) {
	t.body ? Su(e, t.body) : e.push("null");
}
function Su(e, t) {
	let { helper: n } = e;
	switch (t.type) {
		case 0:
			xu(e, t);
			break;
		case 1:
			bu(e, t);
			break;
		case 2:
			yu(e, t);
			break;
		case 6:
			vu(e, t);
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
var Cu = (e, t = {}) => {
	let n = X(t.mode) ? t.mode : "normal", r = X(t.filename) ? t.filename : "message.intl";
	t.sourceMap;
	let i = t.breakLineCode == null ? n === "arrow" ? ";" : "\n" : t.breakLineCode, a = t.needIndent ? t.needIndent : n !== "arrow", o = e.helpers || [], s = _u(e, {
		filename: r,
		breakLineCode: i,
		needIndent: a
	});
	s.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), s.indent(a), o.length > 0 && (s.push(`const { ${Kc(o.map((e) => `${e}: _${e}`), ", ")} } = ctx`), s.newline()), s.push("return "), Su(s, e), s.deindent(a), s.push("}"), delete e.helpers;
	let { code: c, map: l } = s.context();
	return {
		ast: e,
		code: c,
		map: l ? l.toJSON() : void 0
	};
};
function wu(e, t = {}) {
	let n = Mc({}, t), r = !!n.jit, i = !!n.minify, a = n.optimize == null || n.optimize, o = cu(n).parse(e);
	return r ? (a && mu(o), i && gu(o), {
		ast: o,
		code: ""
	}) : (pu(o, n), Cu(o, n));
}
// node_modules/@intlify/core-base/dist/core-base.mjs
function Tu() {
	typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Fc().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Fc().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
}
function Eu(e) {
	return Q(e) && Iu(e) === 0 && (Lc(e, "b") || Lc(e, "body"));
}
var Du = ["b", "body"];
function Ou(e) {
	return Uu(e, Du);
}
var ku = ["c", "cases"];
function Au(e) {
	return Uu(e, ku, []);
}
var ju = ["s", "static"];
function Mu(e) {
	return Uu(e, ju);
}
var Nu = ["i", "items"];
function Pu(e) {
	return Uu(e, Nu, []);
}
var Fu = ["t", "type"];
function Iu(e) {
	return Uu(e, Fu);
}
var Lu = ["v", "value"];
function Ru(e, t) {
	let n = Uu(e, Lu);
	if (n != null) return n;
	throw Gu(t);
}
var zu = ["m", "modifier"];
function Bu(e) {
	return Uu(e, zu);
}
var Vu = ["k", "key"];
function Hu(e) {
	let t = Uu(e, Vu);
	if (t) return t;
	throw Gu(6);
}
function Uu(e, t, n) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (Lc(e, r) && e[r] != null) return e[r];
	}
	return n;
}
var Wu = [
	...Du,
	...ku,
	...ju,
	...Nu,
	...Vu,
	...zu,
	...Lu,
	...Fu,
	"start",
	"end",
	"loc",
	"cacheKey"
];
function Gu(e) {
	return /* @__PURE__ */ Error(`unhandled node type: ${e}`);
}
function Ku(e) {
	return (t) => qu(t, e);
}
function qu(e, t) {
	let n = Ou(t);
	if (n == null) throw Gu(0);
	if (Iu(n) === 1) {
		let t = Au(n);
		return e.plural(t.reduce((t, n) => [...t, Ju(e, n)], []));
	}
	return Ju(e, n);
}
function Ju(e, t) {
	let n = Mu(t);
	if (n != null) return e.type === "text" ? n : e.normalize([n]);
	{
		let n = Pu(t).reduce((t, n) => [...t, Yu(e, n)], []);
		return e.normalize(n);
	}
}
function Yu(e, t) {
	let n = Iu(t);
	switch (n) {
		case 3:
		case 9: return Ru(t, n);
		case 4: {
			let r = t;
			if (Lc(r, "k") && r.k) return e.interpolate(e.named(r.k));
			if (Lc(r, "key") && r.key) return e.interpolate(e.named(r.key));
			throw Gu(n);
		}
		case 5: {
			let r = t;
			if (Lc(r, "i") && Oc(r.i)) return e.interpolate(e.list(r.i));
			if (Lc(r, "index") && Oc(r.index)) return e.interpolate(e.list(r.index));
			throw Gu(n);
		}
		case 6: {
			let n = t, r = Bu(n), i = Hu(n);
			return e.linked(Yu(e, i), r ? Yu(e, r) : void 0, e.type);
		}
		case 7:
		case 8: return Ru(t, n);
		default: throw Error(`unhandled node on format message part: ${n}`);
	}
}
var Xu = /* #__PURE__*/ Symbol("__staticMessage"), Zu = J(), Qu = /* @__PURE__ */ new Map(), $u = /* @__PURE__ */ new Map(), ed = [], td = 0, nd = 1e4, rd = 256;
function id(e, t) {
	let n = Ou(t);
	if (n != null && Iu(n) !== 1) {
		let t = Mu(n);
		X(t) && (e[Xu] = t);
	}
	return e;
}
function ad(e, t = {}) {
	let n = !1, r = t.onError || Gl;
	return t.onError = (e) => {
		n = !0, r(e);
	}, {
		...wu(e, t),
		detectError: n
	};
}
/* #__NO_SIDE_EFFECTS__ */
function od(e, t) {
	if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && X(e)) {
		Z(t.warnHtmlMessage) && t.warnHtmlMessage;
		let n = t.key === e, r = (n ? $u : Qu).get(e);
		if (r) return r;
		let { ast: i, detectError: a } = ad(e, {
			...t,
			location: !1,
			jit: !0
		}), o = Ku(i);
		if (!a) {
			let t = id(o, i);
			if (!n) Qu.set(e, t);
			else if (e.length <= rd) {
				let n = ed[td];
				n !== void 0 && $u.delete(n), $u.set(e, t), ed[td] = e, td = (td + 1) % nd;
			}
		}
		return o;
	}
	{
		if (!Eu(e)) return (() => e);
		let t = e.cacheKey;
		return t ? Zu[t] || (Zu[t] = id(Ku(e), e)) : Ku(e);
	}
}
var sd = null;
function cd(e) {
	sd = e;
}
function ld(e, t, n) {
	sd && sd.emit("i18n:init", {
		timestamp: Date.now(),
		i18n: e,
		version: t,
		meta: n
	});
}
var ud = /* #__PURE__*/ dd("function:translate");
function dd(e) {
	return (t) => sd && sd.emit(e, t);
}
var fd = {
	INVALID_ARGUMENT: 17,
	INVALID_DATE_ARGUMENT: 18,
	INVALID_ISO_DATE_ARGUMENT: 19,
	NOT_SUPPORT_NON_STRING_MESSAGE: 20,
	NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
	NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
	NOT_SUPPORT_LOCALE_TYPE: 23
};
function pd(e) {
	return Wl(e, null, void 0);
}
fd.INVALID_ARGUMENT, fd.INVALID_DATE_ARGUMENT, fd.INVALID_ISO_DATE_ARGUMENT, fd.NOT_SUPPORT_NON_STRING_MESSAGE, fd.NOT_SUPPORT_LOCALE_PROMISE_VALUE, fd.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION, fd.NOT_SUPPORT_LOCALE_TYPE;
function md(e, t) {
	return t.locale == null ? gd(e.locale) : gd(t.locale);
}
var hd = /* @__PURE__ */ new WeakMap();
function gd(e) {
	if (X(e)) return e;
	if (Y(e)) {
		let t = e.resolvedOnce ? hd.get(e) : void 0;
		if (t != null) return t;
		if (e.constructor.name === "Function") {
			let t = e();
			if (Vc(t)) throw pd(fd.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
			return e.resolvedOnce && hd.set(e, t), t;
		}
		throw pd(fd.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
	}
	throw pd(fd.NOT_SUPPORT_LOCALE_TYPE);
}
function _d(e, t, n) {
	return [.../* @__PURE__ */ new Set([n, ...Bc(t) ? t : Q(t) ? Object.keys(t).filter((e) => e !== "default") : X(t) ? [t] : [n]])];
}
function vd(e, t, n) {
	let r = X(n) ? n : zd, i = e, a;
	Q(t) ? (i.__localeChainObjectCache ||= /* @__PURE__ */ new WeakMap(), a = i.__localeChainObjectCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainObjectCache.set(t, a))) : (i.__localeChainCache ||= /* @__PURE__ */ new Map(), a = i.__localeChainCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainCache.set(t, a)));
	let o = a.get(r);
	if (o) return o;
	let s = [], c = [n];
	for (; Bc(c);) c = yd(s, c, t);
	let l = Bc(t) || !Wc(t) ? t : t.default ? t.default : null;
	return c = X(l) ? [l] : l, Bc(c) && yd(s, c, !1), a.set(r, s), s;
}
function yd(e, t, n) {
	let r = !0;
	for (let i = 0; i < t.length && Z(r); i++) X(t[i]) && (r = bd(e, t[i], n));
	return r;
}
function bd(e, t, n) {
	let r, i = t.split("-");
	do
		r = xd(e, i.join("-"), n), i.splice(-1, 1);
	while (i.length && r === !0);
	return r;
}
function xd(e, t, n) {
	let r = !1;
	if (!e.includes(t) && (r = !0, t)) {
		r = t[t.length - 1] !== "!";
		let i = t.replace(/!/g, "");
		e.push(i), (Bc(n) || Wc(n)) && n[i] && (r = n[i]);
	}
	return r;
}
var Sd = /* @__PURE__ */ new Set(Wu), Cd = [];
Cd[0] = {
	w: [0],
	i: [3, 0],
	"[": [4],
	o: [7]
}, Cd[1] = {
	w: [1],
	".": [2],
	"[": [4],
	o: [7]
}, Cd[2] = {
	w: [2],
	i: [3, 0],
	0: [3, 0]
}, Cd[3] = {
	i: [3, 0],
	0: [3, 0],
	w: [1, 1],
	".": [2, 1],
	"[": [4, 1],
	o: [7, 1]
}, Cd[4] = {
	"'": [5, 0],
	"\"": [6, 0],
	"[": [4, 2],
	"]": [1, 3],
	o: 8,
	l: [4, 0]
}, Cd[5] = {
	"'": [4, 0],
	o: 8,
	l: [5, 0]
}, Cd[6] = {
	"\"": [4, 0],
	o: 8,
	l: [6, 0]
};
var wd = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Td(e) {
	return wd.test(e);
}
function Ed(e) {
	let t = e.charCodeAt(0);
	return t === e.charCodeAt(e.length - 1) && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Dd(e) {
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
function Od(e) {
	let t = e.trim();
	return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Td(t) ? Ed(t) : "*" + t;
}
function kd(e) {
	let t = [], n = -1, r = 0, i = 0, a, o, s, c, l, u, d, f = 0, p = [];
	p[0] = () => {
		o === void 0 ? o = s : o += s;
	}, p[1] = () => {
		o !== void 0 && (t.push(o), o = void 0);
	}, p[2] = () => {
		p[0](), i++;
	}, p[3] = () => {
		if (i > 0) i--, r = 4, p[0]();
		else {
			if (i = 0, o === void 0 || (o = Od(o), o === !1)) return !1;
			p[1]();
		}
	};
	function m() {
		let t = e[n + 1];
		if (r === 5 && t === "'" || r === 6 && t === "\"") return n++, s = "\\" + t, p[0](), !0;
	}
	for (; r !== null;) {
		if (n++, a = e[n], a === "\\" && m()) continue;
		if (c = Dd(a), d = Cd[r], l = d[c] || d.l || 8, l === 8) return;
		let i = r;
		if (r = l[0], r === 3 && i !== 3 && (f = n), l[1] !== void 0 && (u = p[l[1]], u)) {
			if (s = a, u() === !1) return;
			l[1] === 1 && i === 3 && (t[t.length - 1] = e.slice(f, n));
		}
		if (r === 7) return t;
	}
}
var Ad = /* @__PURE__ */ new Map(), jd = 1e4, Md = 1e3, Nd = [], Pd = 0;
function Fd(e, t) {
	return Q(e) ? Rc(e, t) : null;
}
function Id(e, t) {
	if (!Q(e)) return null;
	let n = Ad.get(t);
	if (!n) {
		let e = kd(t);
		if (e && (n = {
			keys: e,
			ast: e.some((e) => Sd.has(e))
		}, t.length <= Md)) {
			let e = Nd[Pd];
			e !== void 0 && Ad.delete(e), Ad.set(t, n), Nd[Pd] = t, Pd = (Pd + 1) % jd;
		}
	}
	if (!n) return null;
	let { keys: r, ast: i } = n, a = r.length, o = e, s = 0;
	for (; s < a;) {
		let e = r[s];
		if (i && Sd.has(e) && Eu(o) || !Q(o)) return null;
		let t = Rc(o, e);
		if (t === void 0 || Y(o)) return null;
		o = t, s++;
	}
	return o;
}
var Ld = {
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
Ld.NOT_FOUND_KEY, Ld.FALLBACK_TO_TRANSLATE, Ld.CANNOT_FORMAT_NUMBER, Ld.FALLBACK_TO_NUMBER_FORMAT, Ld.CANNOT_FORMAT_DATE, Ld.FALLBACK_TO_DATE_FORMAT, Ld.EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER, Ld.INVALID_NUMBER_ARGUMENT, Ld.INVALID_DATE_ARGUMENT;
var Rd = "11.4.27", zd = "en-US", Bd = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Vd() {
	return {
		upper: (e, t) => t === "text" && X(e) ? e.toUpperCase() : t === "vnode" && Q(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
		lower: (e, t) => t === "text" && X(e) ? e.toLowerCase() : t === "vnode" && Q(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
		capitalize: (e, t) => t === "text" && X(e) ? Bd(e) : t === "vnode" && Q(e) && "__v_isVNode" in e ? Bd(e.children) : e
	};
}
var Hd;
function Ud(e) {
	Hd = e;
}
var Wd;
function Gd(e) {
	Wd = e;
}
var Kd;
function qd(e) {
	Kd = e;
}
var Jd = null, Yd = /* @__NO_SIDE_EFFECTS__ */ () => Jd, Xd = null, Zd = (e) => {
	Xd = e;
}, Qd = () => Xd, $d = 0;
function ef(e = {}) {
	let t = Y(e.onWarn) ? e.onWarn : qc, n = X(e.version) ? e.version : Rd, r = X(e.locale) || Y(e.locale) ? e.locale : zd, i = Y(r) ? zd : r, a = Bc(e.fallbackLocale) || Wc(e.fallbackLocale) || X(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i, o = Wc(e.messages) ? e.messages : tf(i), s = Wc(e.datetimeFormats) ? e.datetimeFormats : tf(i), c = Wc(e.numberFormats) ? e.numberFormats : tf(i), l = Mc(J(), e.modifiers, Vd()), u = e.pluralRules || J(), d = Y(e.missing) ? e.missing : null, f = Z(e.missingWarn) || Ac(e.missingWarn) ? e.missingWarn : !0, p = Z(e.fallbackWarn) || Ac(e.fallbackWarn) ? e.fallbackWarn : !0, m = !!e.fallbackFormat, h = !!e.unresolving, g = Y(e.postTranslation) ? e.postTranslation : null, _ = Wc(e.processor) ? e.processor : null, v = !Z(e.warnHtmlMessage) || e.warnHtmlMessage, y = !!e.escapeParameter, b = Y(e.messageCompiler) ? e.messageCompiler : Hd, x = Y(e.messageResolver) ? e.messageResolver : Wd || Fd, S = Y(e.localeFallbacker) ? e.localeFallbacker : Kd || _d, C = Q(e.fallbackContext) ? e.fallbackContext : void 0, ee = e, te = Q(ee.__datetimeFormatters) ? ee.__datetimeFormatters : /* @__PURE__ */ new Map(), w = Q(ee.__numberFormatters) ? ee.__numberFormatters : /* @__PURE__ */ new Map(), ne = Q(ee.__meta) ? ee.__meta : {};
	$d++;
	let T = {
		version: n,
		cid: $d,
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
	return T.datetimeFormats = s, T.numberFormats = c, T.__datetimeFormatters = te, T.__numberFormatters = w, __INTLIFY_PROD_DEVTOOLS__ && ld(T, n, ne), T;
}
var tf = (e) => ({ [e]: J() });
function nf(e, t, n, r, i) {
	let { missing: a, onWarn: o } = e;
	if (a !== null) {
		let r = a(e, n, t, i);
		return X(r) ? r : t;
	}
	return t;
}
function rf(e, t) {
	let n = e;
	Q(t) ? n.__localeChainObjectCache?.delete(t) : n.__localeChainCache?.delete(t);
}
function af(e, t, n) {
	rf(e, n), e.fallbackContext && rf(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function of(e, t) {
	return e !== t && e.split("-")[0] === t.split("-")[0];
}
function sf(e, t) {
	let n = t.indexOf(e);
	if (n === -1) return !1;
	for (let r = n + 1; r < t.length; r++) if (of(e, t[r])) return !0;
	return !1;
}
function cf(e, t, n, r, i, a, o) {
	let { fallbackLocale: s, localeFallbacker: c, onWarn: l } = e, u = c(e, s, n);
	for (let n = 0; n < u.length; n++) {
		let a = u[n];
		if (Wc(Rc(Rc(r, a) || {}, t)) && X(a)) return a;
		nf(e, t, a, i, o);
	}
	return null;
}
function lf(e, t, n) {
	let r = `${e}__${t}`;
	return Wc(n) && !jc(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function uf(e, t, n) {
	for (let r in n) {
		let n = `${t}__${r}`;
		for (let t of e.keys()) (t === n || t.startsWith(`${n}__`)) && e.delete(t);
	}
}
function df(e, t, n, r) {
	let [, i, a, o] = e, s = n;
	return X(i) ? t.key = i : Wc(i) && Object.keys(i).forEach((e) => {
		r.includes(e) ? s[e] = i[e] : t[e] = i[e];
	}), X(a) ? t.locale = a : Wc(a) && (s = a), Wc(o) && (s = o), s;
}
var ff = typeof Intl < "u";
ff && Intl.DateTimeFormat, ff && Intl.NumberFormat;
function pf(e, ...t) {
	let { datetimeFormats: n, unresolving: r, onWarn: i } = e, { __datetimeFormatters: a } = e;
	if (!X(t[0]) && !kc(t[0]) && !Oc(t[0])) return "";
	let [o, s, c, l] = hf(...t), u = Z(c.missingWarn) ? c.missingWarn : e.missingWarn, d = Z(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, f = !!c.part, p = md(e, c);
	if (!X(o) || o === "") {
		let e = new Intl.DateTimeFormat(p.replace(/!/g, ""), l);
		return f ? e.formatToParts(s) : e.format(s);
	}
	let m = cf(e, o, p, n, u, d, "datetime format");
	if (!X(m)) return r ? -1 : o;
	let h = n[m][o], g = lf(m, o, l), _ = a.get(g);
	return _ || (_ = new Intl.DateTimeFormat(m, Mc({}, h, l)), a.set(g, _)), f ? _.formatToParts(s) : _.format(s);
}
var mf = [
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
function hf(...e) {
	let [t] = e, n = J(), r = J(), i;
	if (X(t)) {
		let e = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
		if (!e) throw pd(fd.INVALID_ISO_DATE_ARGUMENT);
		let n = e[3] ? e[3].trim().startsWith("T") ? `${e[1].trim()}${e[3].trim()}` : `${e[1].trim()}T${e[3].trim()}` : e[1].trim();
		i = new Date(n);
		try {
			i.toISOString();
		} catch {
			throw pd(fd.INVALID_ISO_DATE_ARGUMENT);
		}
	} else if (kc(t)) {
		if (isNaN(t.getTime())) throw pd(fd.INVALID_DATE_ARGUMENT);
		i = t;
	} else if (Oc(t)) i = t;
	else throw pd(fd.INVALID_ARGUMENT);
	let a = df(e, n, r, mf);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function gf(e, t, n) {
	uf(e.__datetimeFormatters, t, n);
}
function _f(e, ...t) {
	let { numberFormats: n, unresolving: r, onWarn: i } = e, { __numberFormatters: a } = e;
	if (!Oc(t[0])) return "";
	let [o, s, c, l] = yf(...t), u = Z(c.missingWarn) ? c.missingWarn : e.missingWarn, d = Z(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, f = !!c.part, p = md(e, c);
	if (!X(o) || o === "") {
		let e = new Intl.NumberFormat(p.replace(/!/g, ""), l);
		return f ? e.formatToParts(s) : e.format(s);
	}
	let m = cf(e, o, p, n, u, d, "number format");
	if (!X(m)) return r ? -1 : o;
	let h = n[m][o], g = lf(m, o, l), _ = a.get(g);
	return _ || (_ = new Intl.NumberFormat(m, Mc({}, h, l)), a.set(g, _)), f ? _.formatToParts(s) : _.format(s);
}
var vf = [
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
function yf(...e) {
	let [t] = e, n = J(), r = J();
	if (!Oc(t)) throw pd(fd.INVALID_ARGUMENT);
	let i = t, a = df(e, n, r, vf);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function bf(e, t, n) {
	uf(e.__numberFormatters, t, n);
}
var xf = (e) => e, Sf = (e) => "", Cf = "text", wf = (e) => e.length === 0 ? "" : Kc(e), Tf = Gc;
function Ef(e, t) {
	return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Df(e) {
	let t = Oc(e.pluralIndex) ? e.pluralIndex : -1;
	return Oc(e.named?.count) ? e.named.count : Oc(e.named?.n) ? e.named.n : t;
}
function Of(e) {
	let t = J();
	for (let n of Object.keys(e)) {
		let r = e[n];
		t[n] = X(r) ? Jc(r) : r;
	}
	return t;
}
function kf(e = {}) {
	let t = e.locale, n = Df(e), r = X(t) && e.pluralRules && Y(Rc(e.pluralRules, t)) ? e.pluralRules[t] : Ef, i = r === Ef ? void 0 : Ef, a = (e) => e[r(n, e.length, i)], o = e.list || [], s = (e) => o[e], c = e.named || J(), l = Oc(e.pluralIndex), u = e.escapeNamed ? Of(c) : null, d = (t) => {
		let n;
		return u && t in u ? n = u[t] : (n = zc(t) ? Rc(c, t) : c[t], u && X(n) && (n = Jc(n))), l && !n && (t === "count" || t === "n") ? e.pluralIndex : n;
	};
	function f(t, n) {
		return (Y(e.messages) ? e.messages(t, !!n) : Q(e.messages) ? e.messages[t] : !1) || (e.parent ? e.parent.message(t) : Sf);
	}
	let p = (t) => e.modifiers ? Rc(e.modifiers, t) : xf, m = Y(e.processor?.normalize) ? e.processor.normalize : wf, h = Y(e.processor?.interpolate) ? e.processor.interpolate : Tf, g = {
		list: s,
		named: d,
		plural: a,
		linked: (e, ...t) => {
			let [n, r] = t, i = "text", a = "";
			t.length === 1 ? Q(n) ? (a = n.modifier || a, i = n.type || i) : X(n) && (a = n || a) : t.length === 2 && (X(n) && (a = n || a), X(r) && (i = r || i));
			let o = f(e, !0)(g), s = o === "" || o === void 0 ? e : o, c = i === "vnode" && Bc(s) && a ? s[0] : s;
			if (!a) return c;
			let l = p(a);
			return Y(l) ? l(c, i) : c;
		},
		message: f,
		type: X(e.processor?.type) ? e.processor.type : Cf,
		interpolate: h,
		normalize: m,
		values: Mc(J(), o, u || c, l ? {
			count: d("count"),
			n: d("n")
		} : {})
	};
	return g;
}
var Af = () => "", jf = Object.freeze(J()), Mf = (e) => Y(e), Nf = (e) => X(e) || Eu(e) || Mf(e);
function Pf(e, ...t) {
	let { fallbackFormat: n, postTranslation: r, unresolving: i, messageCompiler: a, fallbackLocale: o, messages: s } = e, [c, l] = Hf(...t), u = Z(l.missingWarn) ? l.missingWarn : e.missingWarn, d = Z(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, f = Z(l.escapeParameter) ? l.escapeParameter : e.escapeParameter, p = !!l.resolvedMessage, m = X(l.default) ? l.default : (Z(l.default) ? l.default : n) ? a ? c : () => c : null, h = m != null && (X(m) || Y(m)), g = md(e, l);
	f && Ff(l);
	let [_, v, y] = p ? [
		c,
		g,
		Rc(s, g) || J()
	] : Rf(e, c, g, o, d, u), b = _, x = c;
	if (!p && !Nf(b) && h && (b = m, x = b), !p && (!Nf(b) || !X(v))) return i ? -1 : c;
	let S = !1, C = Mf(b) ? b : zf(e, c, v, b, x, () => {
		S = !0;
	});
	if (S) return b;
	let ee = e.processor == null ? C[Xu] : void 0, te = Bf(e, C, ee === void 0 ? kf(Gf(e, v, y, l, f)) : void 0, ee), w = r ? r(te, c) : te;
	if (f && X(w) && (w = zl(w)), __INTLIFY_PROD_DEVTOOLS__) {
		let t = {
			timestamp: Date.now(),
			key: X(c) ? c : Mf(b) ? b.key : "",
			locale: v || (Mf(b) ? b.locale : ""),
			format: X(b) ? b : Mf(b) ? b.source : "",
			message: w
		};
		t.meta = Mc({}, e.__meta, /* @__PURE__ */ Yd() || {}), ud(t);
	}
	return w;
}
function Ff(e) {
	Bc(e.list) && (e.list = e.list.map((e) => X(e) ? Jc(e) : e));
}
function If(e) {
	return X(e) ? e : Jc(Gc(e));
}
function Lf(e, t) {
	return !t || Y(e?.interpolate) ? e : Mc({}, e, { interpolate: If });
}
function Rf(e, t, n, r, i, a) {
	let { messages: o, onWarn: s, messageResolver: c, localeFallbacker: l } = e, u = l(e, r, n), d = J(), f, p = null;
	for (let n = 0; n < u.length && (f = u[n], d = Rc(o, f) || J(), (p = c(d, t)) === null && (p = Rc(d, t)), !Nf(p)); n++) if (!sf(f, u)) {
		let n = nf(e, t, f, a, "translate");
		n !== t && (p = n);
	}
	return [
		p,
		f,
		d
	];
}
function zf(e, t, n, r, i, a) {
	let { messageCompiler: o, warnHtmlMessage: s } = e;
	if (Mf(r)) {
		let e = r;
		return e.locale = e.locale || n, e.key = e.key || t, e;
	}
	if (o == null) {
		let e = (() => r);
		return e.locale = n, e.key = t, e;
	}
	let c = o(r, Uf(e, n, i, r, s, a));
	return c.locale = n, c.key = t, c.source = r, c;
}
function Bf(e, t, n, r) {
	return n ? t(n) : r;
}
function Vf(e) {
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function Hf(...e) {
	let [t, n, r] = e;
	if (!X(t) && !Oc(t) && !Mf(t) && !Eu(t)) throw pd(fd.INVALID_ARGUMENT);
	let i = Oc(t) ? String(t) : (Mf(t), t);
	if (n === void 0 && r === void 0) return [i, jf];
	let a = J();
	return Oc(n) ? a.plural = n : X(n) ? a.default = n : Wc(n) && !(jc(n) && Vf(n)) ? a.named = n : Bc(n) && (a.list = n), Oc(r) ? a.plural = r : X(r) ? a.default = r : Wc(r) && Mc(a, r), [i, a];
}
function Uf(e, t, n, r, i, a) {
	return {
		locale: t,
		key: n,
		warnHtmlMessage: i,
		onError: (e) => {
			throw a && a(e), e;
		},
		onCacheKey: (e) => Ec(t, n, e)
	};
}
function Wf(e, t, n, r, i) {
	let { messages: a, messageResolver: o, localeFallbacker: s } = e, c = s(e, r, n);
	for (let e = 0; e < c.length; e++) {
		let n = Rc(a, c[e]);
		if (n == null) continue;
		let r = n === i ? null : o(n, t);
		if (r === null && (r = Rc(n, t)), Nf(r)) return r;
	}
	return null;
}
function Gf(e, t, n, r, i) {
	let { modifiers: a, pluralRules: o, messageResolver: s, fallbackLocale: c, fallbackContext: l } = e, u = Z(r.fallbackWarn) ? r.fallbackWarn : e.fallbackWarn, d = Z(r.missingWarn) ? r.missingWarn : e.missingWarn, f = {
		locale: t,
		modifiers: a,
		pluralRules: o,
		messages: (r, i) => {
			let a = s(n, r);
			if (a == null && i && l && Wf(e, r, t, c, n) != null && (a = Rf(e, r, t, c, u, d)[0]), a == null && (l || i)) {
				let [n, , i] = Rf(l || e, r, t, c, u, d);
				a = n ?? s(i, r);
			}
			if (X(a) || Eu(a)) {
				let n = !1, i = zf(e, r, t, a, r, () => {
					n = !0;
				});
				return n ? Af : i;
			}
			return Mf(a) ? a : Af;
		}
	}, p = Lf(e.processor, i);
	return p && (f.processor = p), r.list && (f.list = r.list), r.named && (f.named = r.named, i && (f.escapeNamed = !0)), Oc(r.plural) && (f.pluralIndex = r.plural), f;
}
Tu();
// node_modules/vue-i18n/dist/vue-i18n.mjs
var Kf = "11.4.27";
function qf() {
	typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (Fc().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (Fc().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Fc().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Fc().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
var Jf = {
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
function Yf(e, ...t) {
	return Wl(e, null, void 0);
}
Jf.UNEXPECTED_RETURN_TYPE, Jf.INVALID_ARGUMENT, Jf.MUST_BE_CALL_SETUP_TOP, Jf.NOT_INSTALLED, Jf.UNEXPECTED_ERROR, Jf.REQUIRED_VALUE, Jf.INVALID_VALUE, Jf.CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN, Jf.NOT_INSTALLED_WITH_PROVIDE, Jf.NOT_COMPATIBLE_LEGACY_VUE_I18N, Jf.NOT_AVAILABLE_COMPOSITION_IN_LEGACY;
var Xf = /* #__PURE__*/ Tc("__translateVNode"), Zf = /* #__PURE__*/ Tc("__datetimeParts"), Qf = /* #__PURE__*/ Tc("__numberParts"), $f = Tc("__setPluralRules");
Tc("__intlifyMeta");
var ep = /* #__PURE__*/ Tc("__injectWithOption"), tp = /* #__PURE__*/ Tc("__dispose"), np = {
	FALLBACK_TO_ROOT: 10,
	NOT_FOUND_PARENT_SCOPE: 11,
	IGNORE_OBJ_FLATTEN: 12,
	DEPRECATE_LEGACY_MODE: 13,
	DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE: 14,
	DUPLICATE_USE_I18N_CALLING: 15,
	IGNORE_UNSAFE_LOCALE: 16
};
np.FALLBACK_TO_ROOT, np.NOT_FOUND_PARENT_SCOPE, np.IGNORE_OBJ_FLATTEN, np.DEPRECATE_LEGACY_MODE, np.DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE, np.DUPLICATE_USE_I18N_CALLING, np.IGNORE_UNSAFE_LOCALE;
var rp = null;
{
	let e = Fc().__VUE_INSTANCE_SETTERS__;
	Bc(e) && e.push((e) => {
		rp = e;
	});
}
function ip(e) {
	return !!zc(e);
}
function ap(e) {
	if (!Q(e) || Eu(e)) return e;
	for (let t in e) if (Lc(e, t)) {
		if (!t.includes(".")) Q(e[t]) && ap(e[t]);
		else {
			let n = t.split("."), r = n.length - 1, i = e, a = !1;
			for (let e = 0; e < r; e++) {
				if (n[e] === "__proto__") throw Error(`unsafe key: ${n[e]}`);
				if (n[e] in i || (i[n[e]] = J()), !Q(i[n[e]]) || Eu(i[n[e]]) && Wu.includes(n[e + 1])) {
					a = !0;
					break;
				}
				i = i[n[e]];
			}
			a || (i[n[r]] = e[t], delete e[t]);
			let o = i[n[r]];
			Q(o) && ap(o);
		}
	}
	return e;
}
function op(e, t) {
	let { messages: n, __i18n: r, messageResolver: i, flatJson: a } = t, o = Wc(n) ? n : Bc(r) ? J() : { [e]: J() };
	if (Bc(r) && r.forEach((e) => {
		if ("locale" in e && "resource" in e) {
			let { locale: t, resource: n } = e;
			if (t) {
				if (ip(t)) return;
				o[t] = Rc(o, t) || J(), Vl(n, o[t]);
			} else Vl(n, o);
		} else X(e) && Vl(JSON.parse(e), o);
	}), i == null && a) for (let e in o) Lc(o, e) && ap(o[e]);
	return o;
}
function sp(e) {
	return e.type;
}
function cp(e, t, n) {
	let r = Q(t.messages) ? t.messages : J();
	"__i18nGlobal" in n && (r = op(e.locale.value, {
		messages: r,
		__i18n: n.__i18nGlobal
	}));
	let i = Object.keys(r);
	if (i.length && i.forEach((t) => {
		e.mergeLocaleMessage(t, r[t]);
	}), Q(t.datetimeFormats)) {
		let n = Object.keys(t.datetimeFormats);
		n.length && n.forEach((n) => {
			e.mergeDateTimeFormat(n, t.datetimeFormats[n]);
		});
	}
	if (Q(t.numberFormats)) {
		let n = Object.keys(t.numberFormats);
		n.length && n.forEach((n) => {
			e.mergeNumberFormat(n, t.numberFormats[n]);
		});
	}
}
function lp(e) {
	return W(oo, null, e, 0);
}
function up() {
	return rp ?? Po();
}
function dp(e) {
	return e.scope;
}
function fp(e, t) {
	let n = dp(e);
	n.active ? n.run(() => It(t)) : t();
}
var pp = () => [], mp = () => !1, hp = 0;
function gp(e) {
	return ((t, n, r, i) => e(n, r, up() || void 0, i));
}
function _p(e = {}) {
	let { __root: t, __injectWithOption: n } = e, r = t === void 0, i = e.flatJson, a = wc ? L : sr, o = !Z(e.inheritLocale) || e.inheritLocale, s = a(t && o ? t.locale.value : X(e.locale) ? e.locale : zd), c = a(t && o ? t.fallbackLocale.value : X(e.fallbackLocale) || Bc(e.fallbackLocale) || Wc(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s.value), l = a(op(s.value, e)), u = a(Wc(e.datetimeFormats) ? e.datetimeFormats : { [s.value]: {} }), d = a(Wc(e.numberFormats) ? e.numberFormats : { [s.value]: {} }), f = t ? t.missingWarn : Z(e.missingWarn) || Ac(e.missingWarn) ? e.missingWarn : !0, p = t ? t.fallbackWarn : Z(e.fallbackWarn) || Ac(e.fallbackWarn) ? e.fallbackWarn : !0, m = t ? t.fallbackRoot : !Z(e.fallbackRoot) || e.fallbackRoot, h = !!e.fallbackFormat, g = Y(e.missing) ? e.missing : null, _ = Y(e.missing) ? gp(e.missing) : null, v = Y(e.postTranslation) ? e.postTranslation : null, y = t ? t.warnHtmlMessage : !Z(e.warnHtmlMessage) || e.warnHtmlMessage, b = !!e.escapeParameter, x = t ? t.modifiers : Wc(e.modifiers) ? e.modifiers : {}, S = e.pluralRules || t && t.pluralRules, C;
	C = (() => {
		r && Zd(null);
		let t = {
			version: Kf,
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
		let n = ef(t);
		return r && Zd(n), n;
	})(), af(C, s.value, c.value);
	function ee() {
		return [
			s.value,
			c.value,
			l.value,
			u.value,
			d.value
		];
	}
	let te = q({
		get: () => s.value,
		set: (e) => {
			C.locale = e, s.value = e;
		}
	});
	function w(e) {
		r || (C.fallbackContext = Qd());
		try {
			return e();
		} finally {
			r || (C.fallbackContext = void 0);
		}
	}
	function ne(e) {
		w(() => af(C, s.value, e));
	}
	let T = q({
		get: () => c.value,
		set: (e) => {
			c.value = e, C.fallbackLocale = c.value, ne(c.value);
		}
	}), re = q(() => l.value), E = /* #__PURE__*/ q(() => u.value), D = /* #__PURE__*/ q(() => d.value);
	function ie() {
		return Y(v) ? v : null;
	}
	function ae(e) {
		v = e, C.postTranslation = e;
	}
	function oe() {
		return g;
	}
	function se(e) {
		_ = Y(e) ? gp(e) : null, g = Y(e) ? e : null, C.missing = _;
	}
	let O = (e, n, r, i, a, o) => {
		ee();
		let s;
		try {
			__INTLIFY_PROD_DEVTOOLS__, s = w(() => e(C));
		} finally {
			__INTLIFY_PROD_DEVTOOLS__;
		}
		if (r !== "translate exists" && Oc(s) && s === -1 || r === "translate exists" && !s) {
			let [e, r, o] = n();
			return t && m ? i(t) : a(e);
		}
		if (o(s)) return s;
		/* istanbul ignore next */
		throw Yf(Jf.UNEXPECTED_RETURN_TYPE);
	};
	function ce(...e) {
		return O((t) => Reflect.apply(Pf, null, [t, ...e]), () => Hf(...e), "translate", (t) => Reflect.apply(t.t, t, [...e]), (e) => e, (e) => X(e));
	}
	function le(e) {
		return e.map((e) => X(e) || Oc(e) || Z(e) ? lp(String(e)) : e);
	}
	let ue = {
		normalize: le,
		interpolate: (e) => e,
		type: "vnode"
	};
	function de(e) {
		S = e, C.pluralRules = S;
	}
	function fe(e, t) {
		let n = me(e), r = C.messageResolver(n, t);
		return r === null ? Rc(n, t) : r;
	}
	function pe(e) {
		let t = null, n = C.localeFallbacker(C, c.value, s.value);
		for (let r = 0; r < n.length; r++) {
			let i = fe(n[r], e);
			if (i != null) {
				t = i;
				break;
			}
		}
		return t;
	}
	function me(e) {
		return Rc(l.value, e) || {};
	}
	function he(e, t) {
		ip(e) || (i && ap(t), l.value[e] = t, C.messages = l.value);
	}
	function ge(e, t) {
		ip(e) || (l.value[e] = Rc(l.value, e) || {}, i && ap(t), Vl(t, l.value[e]), C.messages = l.value);
	}
	hp++, ei(c, () => ne(c.value), {
		deep: !0,
		flush: "sync"
	}), t && wc && (ei(t.locale, (e) => {
		o && (s.value = e, C.locale = e, af(C, s.value, c.value));
	}), ei(t.fallbackLocale, (e) => {
		o && (c.value = e, C.fallbackLocale = c.value, af(C, s.value, c.value));
	}));
	let k = {
		id: hp,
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
		t: ce,
		getLocaleMessage: me,
		setLocaleMessage: he,
		mergeLocaleMessage: ge,
		getPostTranslationHandler: ie,
		setPostTranslationHandler: ae,
		getMissingHandler: oe,
		setMissingHandler: se,
		[$f]: de
	};
	return k.datetimeFormats = E, k.numberFormats = D, k.rt = function(...e) {
		let [t, n, r] = e;
		if (r && !Q(r)) throw Yf(Jf.INVALID_ARGUMENT);
		return ce(t, n, Mc({ resolvedMessage: !0 }, r || {}));
	}, k.te = function(e, t) {
		return O(() => {
			if (!e) return !1;
			let n = X(t) ? t : s.value, r = X(t) ? [n] : C.localeFallbacker(C, c.value, n);
			for (let t = 0; t < r.length; t++) if (Nf(fe(r[t], e))) return !0;
			return !1;
		}, () => [e], "translate exists", (n) => Reflect.apply(n.te, n, [e, t]), mp, (e) => Z(e));
	}, k.tm = function(e) {
		return pe(e) ?? (t && m && t.tm(e) || {});
	}, k.d = function(...e) {
		return O((t) => Reflect.apply(pf, null, [t, ...e]), () => hf(...e), "datetime format", (t) => Reflect.apply(t.d, t, [...e]), () => "", (e) => X(e) || Bc(e));
	}, k.n = function(...e) {
		return O((t) => Reflect.apply(_f, null, [t, ...e]), () => yf(...e), "number format", (t) => Reflect.apply(t.n, t, [...e]), () => "", (e) => X(e) || Bc(e));
	}, k.getDateTimeFormat = function(e) {
		return Rc(u.value, e) || {};
	}, k.setDateTimeFormat = function(e, t) {
		ip(e) || (u.value[e] = t, C.datetimeFormats = u.value, gf(C, e, t));
	}, k.mergeDateTimeFormat = function(e, t) {
		ip(e) || (u.value[e] = Mc(Rc(u.value, e) || {}, t), C.datetimeFormats = u.value, gf(C, e, t));
	}, k.getNumberFormat = function(e) {
		return Rc(d.value, e) || {};
	}, k.setNumberFormat = function(e, t) {
		ip(e) || (d.value[e] = t, C.numberFormats = d.value, bf(C, e, t));
	}, k.mergeNumberFormat = function(e, t) {
		ip(e) || (d.value[e] = Mc(Rc(d.value, e) || {}, t), C.numberFormats = d.value, bf(C, e, t));
	}, k[ep] = n, k[Xf] = function(...e) {
		return O((t) => {
			let n, r = t;
			try {
				r.processor = ue, n = Reflect.apply(Pf, null, [r, ...e]);
			} finally {
				r.processor = null;
			}
			return n;
		}, () => Hf(...e), "translate", (t) => t[Xf](...e), (e) => [lp(e)], (e) => Bc(e));
	}, k[Zf] = function(...e) {
		return O((t) => Reflect.apply(pf, null, [t, ...e]), () => hf(...e), "datetime format", (t) => t[Zf](...e), pp, (e) => X(e) || Bc(e));
	}, k[Qf] = function(...e) {
		return O((t) => Reflect.apply(_f, null, [t, ...e]), () => yf(...e), "number format", (t) => t[Qf](...e), pp, (e) => X(e) || Bc(e));
	}, k;
}
var vp = /* @__PURE__ */ new WeakMap();
function yp(e) {
	if (!Ac(e)) return !e;
	let t = vp.get(e);
	return t || (t = RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), vp.set(e, t), vp.set(t, e)), t;
}
function bp(e) {
	let t = X(e.locale) ? e.locale : zd, n = X(e.fallbackLocale) || Bc(e.fallbackLocale) || Wc(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, r = Y(e.missing) ? e.missing : void 0, i = Z(e.silentTranslationWarn) || Ac(e.silentTranslationWarn) ? yp(e.silentTranslationWarn) : !0, a = Z(e.silentFallbackWarn) || Ac(e.silentFallbackWarn) ? yp(e.silentFallbackWarn) : !0, o = !Z(e.fallbackRoot) || e.fallbackRoot, s = !!e.formatFallbackMessages, c = Wc(e.modifiers) ? e.modifiers : {}, l = e.pluralizationRules, u = Y(e.postTranslation) ? e.postTranslation : void 0, d = !X(e.warnHtmlInMessage) || e.warnHtmlInMessage !== "off", f = !!e.escapeParameterHtml, p = !Z(e.sync) || e.sync, m = e.messages;
	if (Wc(e.sharedMessages)) {
		let t = e.sharedMessages;
		m = Object.keys(t).reduce((e, n) => (ip(n) || Mc(Rc(e, n) || (e[n] = {}), t[n]), e), m || {});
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
function xp(e = {}) {
	let t = _p(bp(e)), { __extender: n } = e, r = {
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
			return yp(t.missingWarn);
		},
		set silentTranslationWarn(e) {
			t.missingWarn = yp(e);
		},
		get silentFallbackWarn() {
			return yp(t.fallbackWarn);
		},
		set silentFallbackWarn(e) {
			t.fallbackWarn = yp(e);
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
function Sp(e, t, n) {
	return {
		beforeCreate() {
			let r = up();
			/* istanbul ignore if */
			if (!r) throw Yf(Jf.UNEXPECTED_ERROR);
			let i = this.$options;
			if (i.i18n) {
				let r = Mc({}, i.i18n);
				if (i.__i18n && (r.__i18n = i.__i18n), r.__root = t, this === this.$root) this.$i18n = Cp(e, r);
				else {
					r.__injectWithOption = !0, r.__extender = n.__vueI18nExtend, this.$i18n = xp(r);
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else if (i.__i18n) {
				if (this === this.$root) this.$i18n = Cp(e, i);
				else {
					this.$i18n = xp({
						__i18n: i.__i18n,
						__injectWithOption: !0,
						__extender: n.__vueI18nExtend,
						__root: t
					});
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else this.$i18n = e;
			i.__i18nGlobal && cp(t, i, i), this.$t = (...e) => this.$i18n.t(...e), this.$rt = (...e) => this.$i18n.rt(...e), this.$te = (e, t) => this.$i18n.te(e, t), this.$d = (...e) => this.$i18n.d(...e), this.$n = (...e) => this.$i18n.n(...e), this.$tm = (e) => this.$i18n.tm(e), n.__setInstance(r, this.$i18n);
			let a = this.$i18n;
			fp(r, () => {
				a.__disposer && (a.__disposer(), delete a.__disposer, delete a.__extender), n.__deleteInstance(r);
			});
		},
		mounted() {},
		unmounted() {
			let e = up();
			/* istanbul ignore if */
			if (!e) throw Yf(Jf.UNEXPECTED_ERROR);
			let t = this.$i18n;
			t && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, t?.__disposer && (t.__disposer(), delete t.__disposer, delete t.__extender), n.__deleteInstance(e), delete this.$i18n);
		}
	};
}
function Cp(e, t) {
	e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[$f](t.pluralizationRules || e.pluralizationRules);
	let n = op(e.locale, {
		messages: t.messages,
		__i18n: t.__i18n
	});
	return Object.keys(n).forEach((t) => e.mergeLocaleMessage(t, n[t])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((n) => e.mergeDateTimeFormat(n, t.datetimeFormats[n])), t.numberFormats && Object.keys(t.numberFormats).forEach((n) => e.mergeNumberFormat(n, t.numberFormats[n])), e;
}
var wp = {
	tag: { type: [String, Object] },
	locale: { type: String },
	scope: {
		type: String,
		validator: (e) => e === "parent" || e === "global",
		default: "parent"
	},
	i18n: { type: Object }
};
function Tp({ slots: e }, t) {
	return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((e, t) => [...e, ...t.type === B ? t.children : [t]], []) : t.reduce((t, n) => {
		let r = e[n];
		return r && (t[n] = r()), t;
	}, J());
}
function Ep() {
	return B;
}
var Dp = /* @__PURE__ */ di({
	name: "i18n-t",
	props: Mc({
		keypath: {
			type: String,
			required: !0
		},
		plural: {
			type: [Number, String],
			validator: (e) => Oc(e) || !isNaN(e)
		}
	}, wp),
	setup(e, t) {
		let { slots: n, attrs: r } = t, i = e.i18n || Rp({
			useScope: e.scope,
			__useComponent: !0
		});
		return () => {
			let a = () => {
				let r = Object.keys(n).filter((e) => e[0] !== "_"), a = J();
				e.locale && (a.locale = e.locale), e.plural !== void 0 && (a.plural = X(e.plural) ? +e.plural : e.plural);
				let o = Tp(t, r);
				return i[Xf](e.keypath, o, a);
			}, o = Mc(J(), r), s = X(e.tag) || Q(e.tag) ? e.tag : Ep();
			return Q(s) ? Zo(s, o, { default: a }) : Zo(s, o, a());
		};
	}
});
function Op(e) {
	return Bc(e) && !X(e[0]);
}
function kp(e, t, n, r) {
	let { slots: i, attrs: a } = t;
	return () => {
		let t = () => {
			let t = { part: !0 }, a = J();
			e.locale && (t.locale = e.locale), X(e.format) ? t.key = e.format : Q(e.format) && (X(e.format.key) && (t.key = e.format.key), a = Object.keys(e.format).reduce((t, r) => n.includes(r) ? Mc(J(), t, { [r]: e.format[r] }) : t, J()));
			let o = r(e.value, t, a), s = [t.key];
			return Bc(o) ? s = o.map((e, t) => {
				let n = i[e.type], r = n ? n({
					[e.type]: e.value,
					index: t,
					parts: o
				}) : [e.value];
				return Op(r) && (r[0].key = `${e.type}-${t}`), r;
			}) : X(o) && (s = [o]), s;
		}, o = Mc(J(), a), s = X(e.tag) || Q(e.tag) ? e.tag : Ep();
		return Q(s) ? Zo(s, o, { default: t }) : Zo(s, o, t());
	};
}
var Ap = /* @__PURE__ */ di({
	name: "i18n-n",
	props: Mc({
		value: {
			type: Number,
			required: !0
		},
		format: { type: [String, Object] }
	}, wp),
	setup(e, t) {
		let n = e.i18n || Rp({
			useScope: e.scope,
			__useComponent: !0
		});
		return kp(e, t, vf, (...e) => n[Qf](...e));
	}
});
function jp(e, t) {
	let n = e;
	if (e.mode === "composition") return n.__getInstance(t) || e.global;
	{
		let r = n.__getInstance(t);
		return r == null ? e.global.__composer : r.__composer;
	}
}
function Mp(e) {
	let t = (t) => {
		let { instance: n, value: r } = t;
		/* istanbul ignore if */
		if (!n || !n.$) throw Yf(Jf.UNEXPECTED_ERROR);
		let i = jp(e, n.$), a = Np(r);
		return [Reflect.apply(i.t, i, [...Pp(a)]), i];
	};
	return {
		created: (e, n) => {
			let [r, i] = t(n);
			if (wc) {
				let t = dp(n.instance.$);
				t.active && (e.__i18nWatcher = t.run(() => ei(i.locale, () => {
					n.instance && n.instance.$forceUpdate();
				})));
			}
			e.__composer = i, e.textContent = r;
		},
		unmounted: (e) => {
			wc && e.__i18nWatcher && (e.__i18nWatcher(), e.__i18nWatcher = void 0, delete e.__i18nWatcher), e.__composer && (e.__composer = void 0, delete e.__composer);
		},
		beforeUpdate: (e, { value: t }) => {
			if (e.__composer) {
				let n = e.__composer, r = Np(t);
				e.textContent = Reflect.apply(n.t, n, [...Pp(r)]);
			}
		},
		getSSRProps: (e) => {
			let [n] = t(e);
			return { textContent: n };
		}
	};
}
function Np(e) {
	if (X(e)) return { path: e };
	if (Wc(e)) {
		if (!("path" in e)) throw Yf(Jf.REQUIRED_VALUE, "path");
		return e;
	}
	throw Yf(Jf.INVALID_VALUE);
}
function Pp(e) {
	let { path: t, locale: n, args: r, choice: i, plural: a } = e, o = {}, s = r || {};
	return X(n) && (o.locale = n), Oc(i) && (o.plural = i), Oc(a) && (o.plural = a), [
		t,
		s,
		o
	];
}
function Fp(e, t, ...n) {
	let r = Wc(n[0]) ? n[0] : {};
	(!Z(r.globalInstall) || r.globalInstall) && ([Dp.name, "I18nT"].forEach((t) => e.component(t, Dp)), [Ap.name, "I18nN"].forEach((t) => e.component(t, Ap)), [Yp.name, "I18nD"].forEach((t) => e.component(t, Yp))), e.directive("t", Mp(t));
}
var Ip = /* #__PURE__*/ Tc("global-vue-i18n");
function Lp(e = {}) {
	let t = __VUE_I18N_LEGACY_API__ && Z(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = !Z(e.globalInjection) || e.globalInjection, r = /* @__PURE__ */ new Map(), [i, a] = zp(e, t), o = /* #__PURE__*/ Tc("");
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
			if (e.__VUE_I18N_SYMBOL__ = o, e.provide(e.__VUE_I18N_SYMBOL__, u), Wc(r[0])) {
				let e = r[0];
				u.__composerExtend = e.__composerExtend, u.__vueI18nExtend = e.__vueI18nExtend;
			}
			let i = null;
			!t && n && (i = Jp(e, u.global)), __VUE_I18N_FULL_INSTALL__ && Fp(e, u, ...r), __VUE_I18N_LEGACY_API__ && t && e.mixin(Sp(a, a.__composer, u));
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
function Rp(e = {}) {
	let t = up();
	if (t == null) throw Yf(Jf.MUST_BE_CALL_SETUP_TOP);
	if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__) throw Yf(Jf.NOT_INSTALLED);
	let n = Bp(t), r = Hp(n), i = sp(t), a = Vp(e, i);
	if (a === "global") return cp(r, e, i), r;
	if (a === "parent") {
		let i = Up(n, t, e.__useComponent);
		return i ??= r, i;
	}
	if (a === "isolated") {
		if (n.mode !== "composition") throw Yf(Jf.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
		let i = n, a = Mc({}, e);
		a.__root = Up(n, t) || r;
		let o = _p(a);
		return i.__composerExtend && (o[tp] = i.__composerExtend(o)), Ft() && It(() => {
			let e = o[tp];
			e && (e(), delete o[tp]);
		}), o;
	}
	let o = n, s = o.__getInstance(t);
	if (s == null) {
		let n = Mc({}, e);
		"__i18n" in i && (n.__i18n = i.__i18n), r && (n.__root = r), s = _p(n), o.__composerExtend && (s[tp] = o.__composerExtend(s)), o.__setInstance(t, s), Gp(o, t, s);
	}
	return s;
}
function zp(e, t) {
	let n = Pt(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => xp(e)) : n.run(() => _p(e));
	if (r == null) throw Yf(Jf.UNEXPECTED_ERROR);
	return [n, r];
}
function Bp(e) {
	let t = Xr(e.isCE ? Ip : e.appContext.app.__VUE_I18N_SYMBOL__);
	/* istanbul ignore if */
	if (!t) throw Yf(e.isCE ? Jf.NOT_INSTALLED_WITH_PROVIDE : Jf.UNEXPECTED_ERROR);
	return t;
}
function Vp(e, t) {
	return jc(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function Hp(e) {
	return e.mode === "composition" ? e.global : e.global.__composer;
}
function Up(e, t, n = !1) {
	let r = null, i = t.root, a = Wp(t, n);
	for (; a != null;) {
		let t = e;
		if (e.mode === "composition") r = t.__getInstance(a);
		else if (__VUE_I18N_LEGACY_API__) {
			let e = t.__getInstance(a);
			e != null && (r = e.__composer, n && r && !r[ep] && (r = null));
		}
		if (r != null || i === a) break;
		a = a.parent;
	}
	return r;
}
function Wp(e, t = !1) {
	return e == null ? null : t && e.vnode.ctx || e.parent;
}
function Gp(e, t, n) {
	Ei(() => {}, t), fp(t, () => {
		let r = n;
		e.__deleteInstance(t);
		let i = r[tp];
		i && (i(), delete r[tp]);
	});
}
var Kp = [
	"locale",
	"fallbackLocale",
	"availableLocales"
], qp = [
	"t",
	"rt",
	"d",
	"n",
	"tm",
	"te"
];
function Jp(e, t) {
	let n = Object.create(null);
	return Kp.forEach((e) => {
		let r = Object.getOwnPropertyDescriptor(t, e);
		if (!r) throw Yf(Jf.UNEXPECTED_ERROR);
		let i = /* @__PURE__ */ or(r.value) ? {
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
	}), e.config.globalProperties.$i18n = n, qp.forEach((n) => {
		let r = Object.getOwnPropertyDescriptor(t, n);
		if (!r || !r.value) throw Yf(Jf.UNEXPECTED_ERROR);
		Object.defineProperty(e.config.globalProperties, `$${n}`, r);
	}), () => {
		delete e.config.globalProperties.$i18n, qp.forEach((t) => {
			delete e.config.globalProperties[`$${t}`];
		});
	};
}
var Yp = /* @__PURE__ */ di({
	name: "i18n-d",
	props: Mc({
		value: {
			type: [Number, Date],
			required: !0
		},
		format: { type: [String, Object] }
	}, wp),
	setup(e, t) {
		let n = e.i18n || Rp({
			useScope: e.scope,
			__useComponent: !0
		});
		return kp(e, t, mf, (...e) => n[Zf](...e));
	}
});
if (qf(), Ud(od), Gd(Id), qd(vd), __INTLIFY_PROD_DEVTOOLS__) {
	let e = Fc();
	e.__INTLIFY__ = !0, cd(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
// frontend/components/ModalDialog.vue?vue&type=script&setup=true&lang.ts
var Xp = ["aria-labelledby"], Zp = /* @__PURE__ */ di({
	__name: "ModalDialog",
	props: { labelledby: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, r = /* @__PURE__ */ L(null);
		return Ei(() => r.value?.showModal()), ki(() => {
			r.value?.open && r.value.close();
		}), (t, i) => (V(), H("dialog", {
			ref_key: "dialog",
			ref: r,
			"aria-labelledby": e.labelledby,
			onCancel: i[0] ||= Hs((e) => n("close"), ["prevent"])
		}, [Vi(t.$slots, "default")], 40, Xp));
	}
});
// frontend/helpers/ha.ts
function Qp(e) {
	if (!("detail" in e) || typeof e.detail != "object" || e.detail === null || !("value" in e.detail)) throw TypeError("Home Assistant event has no value");
	return e.detail.value;
}
function $p(e) {
	let t = Qp(e);
	if (typeof t != "string" && t !== void 0) throw TypeError("Entity selector returned an invalid value");
	return t ?? "";
}
function em(e) {
	let t = e.currentTarget;
	if (!t || !("checked" in t) || typeof t.checked != "boolean") throw TypeError("Home Assistant checkbox event has no checked state");
	return t.checked;
}
function tm(e) {
	let t = e.currentTarget;
	if (!t || !("value" in t)) throw TypeError("Home Assistant input event has no value");
	if (t.value === void 0 || t.value === null) return "";
	if (typeof t.value != "string") throw TypeError("Home Assistant input returned an invalid value");
	return t.value;
}
function nm(e, t) {
	if (!e.currentTarget) throw Error("Entity info button is missing");
	e.currentTarget.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
function rm() {
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0"));
	return `${t.slice(0, 4).join("")}-${t.slice(4, 6).join("")}-${t.slice(6, 8).join("")}-${t.slice(8, 10).join("")}-${t.slice(10).join("")}`;
}
// frontend/components/HaSelect.vue?vue&type=script&setup=true&lang.ts
var im = { class: "ha-field" }, am = [
	".hass",
	".selector",
	".value",
	".label",
	".disabled"
], om = {
	key: 1,
	class: "notice error",
	role: "alert"
}, sm = /* @__PURE__ */ di({
	__name: "HaSelect",
	props: /*@__PURE__*/ Ji({
		hass: {},
		label: {},
		options: {},
		disabled: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = ma(e, "modelValue"), { t: r } = Rp(), i = /* @__PURE__ */ L(!1), a = q(() => ({ select: {
			mode: "dropdown",
			options: t.options
		} }));
		function o(e) {
			let r = Qp(e);
			typeof r != "string" || !t.options.some((e) => e.value === r) ? (console.error("CASPER received an invalid Home Assistant selection", r), i.value = !0) : (n.value = r, i.value = !1);
		}
		return (t, s) => (V(), H("div", im, [e.hass ? (V(), H("ha-selector", {
			key: 0,
			".hass": e.hass,
			".selector": a.value,
			".value": n.value,
			".label": e.label,
			".disabled": e.disabled,
			".required": !0,
			onValueChanged: o
		}, null, 40, am)) : K("", !0), i.value ? (V(), H("p", om, F(R(r)("selection_error")), 1)) : K("", !0)]));
	}
}), cm = "00000000-0000-4000-8000-000000000001", lm = { class: "muted" }, um = { class: "muted" }, dm = { class: "list" }, fm = { id: "window-dialog-title" }, pm = {
	key: 0,
	class: "notice error",
	role: "alert"
}, mm = { class: "muted" }, hm = { class: "row" }, gm = /* @__PURE__ */ di({
	__name: "ActivationPeriods",
	props: /*@__PURE__*/ Ji({
		scheduleEnabled: { type: Boolean },
		busy: { type: Boolean },
		windows: {},
		timezone: {},
		error: {},
		profiles: {},
		hass: {}
	}, {
		draft: { required: !0 },
		draftModifiers: {}
	}),
	emits: /*@__PURE__*/ Ji([
		"add",
		"edit",
		"delete",
		"apply",
		"cancel",
		"toggleSchedule"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = e, r = ma(e, "draft"), i = t, { t: a } = Rp();
		function o(e) {
			return n.profiles.find((t) => t.id === (e.profile_id ?? "00000000-0000-4000-8000-000000000001"))?.name ?? "";
		}
		return (t, n) => {
			let s = Ii("ha-button"), c = Ii("ha-input"), l = Ii("ha-checkbox");
			return V(), H("section", null, [
				U("h2", null, F(R(a)("activation_periods")), 1),
				W(s, {
					"aria-pressed": e.scheduleEnabled,
					disabled: e.busy,
					onClick: n[0] ||= (e) => i("toggleSchedule")
				}, {
					default: z(() => [G(F(R(a)(e.scheduleEnabled ? "schedule_disable" : "schedule_enable")), 1)]),
					_: 1
				}, 8, ["aria-pressed", "disabled"]),
				U("p", lm, F(R(a)(e.scheduleEnabled ? "schedule_on" : "schedule_off")), 1),
				U("p", um, F(R(a)("control_help")), 1),
				U("ul", dm, [(V(!0), H(B, null, Bi(e.windows, (e) => (V(), H("li", { key: e.id }, [
					U("span", null, F(e.start.replace("T", " ")) + " – " + F(e.end.replace("T", " ")) + " · " + F(o(e)) + " " + F(e.enabled ? "" : R(a)("inactive")), 1),
					W(s, {
						appearance: "plain",
						onClick: (t) => i("edit", e)
					}, {
						default: z(() => [G(F(R(a)("edit")), 1)]),
						_: 1
					}, 8, ["onClick"]),
					W(s, {
						appearance: "plain",
						variant: "danger",
						onClick: (t) => i("delete", e.id)
					}, {
						default: z(() => [G(F(R(a)("delete")), 1)]),
						_: 1
					}, 8, ["onClick"])
				]))), 128))]),
				W(s, { onClick: n[1] ||= (e) => i("add") }, {
					default: z(() => [G(F(R(a)("add_window")), 1)]),
					_: 1
				}),
				r.value ? (V(), go(Zp, {
					key: 0,
					labelledby: "window-dialog-title",
					onClose: n[8] ||= (e) => i("cancel")
				}, {
					default: z(() => [
						U("h3", fm, F(R(a)("edit_window")), 1),
						e.error ? (V(), H("p", pm, F(e.error), 1)) : K("", !0),
						U("p", mm, F(R(a)("timezone", { zone: e.timezone })), 1),
						r.value.profile_id ? (V(), go(sm, {
							key: 1,
							modelValue: r.value.profile_id,
							"onUpdate:modelValue": n[2] ||= (e) => r.value.profile_id = e,
							hass: e.hass,
							label: R(a)("profile"),
							options: e.profiles.map((e) => ({
								value: e.id,
								label: e.name
							}))
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"options"
						])) : K("", !0),
						U("div", hm, [
							W(c, {
								type: "datetime-local",
								".label": R(a)("start"),
								".value": r.value.start,
								onInput: n[3] ||= (e) => r.value.start = R(tm)(e)
							}, null, 40, [".label", ".value"]),
							W(c, {
								type: "datetime-local",
								".label": R(a)("end"),
								".value": r.value.end,
								onInput: n[4] ||= (e) => r.value.end = R(tm)(e)
							}, null, 40, [".label", ".value"]),
							W(l, {
								".checked": r.value.enabled,
								onChange: n[5] ||= (e) => r.value.enabled = R(em)(e)
							}, {
								default: z(() => [G(F(R(a)("active")), 1)]),
								_: 1
							}, 40, [".checked"]),
							W(s, {
								appearance: "accent",
								onClick: n[6] ||= (e) => i("apply")
							}, {
								default: z(() => [G(F(R(a)("apply")), 1)]),
								_: 1
							}),
							W(s, {
								appearance: "plain",
								onClick: n[7] ||= (e) => i("cancel")
							}, {
								default: z(() => [G(F(R(a)("cancel")), 1)]),
								_: 1
							})
						])
					]),
					_: 1
				})) : K("", !0)
			]);
		};
	}
}), _m = {
	class: "dashboard",
	"aria-labelledby": "dashboard-title"
}, vm = { class: "dashboard-hero" }, ym = { id: "dashboard-title" }, bm = {
	class: "dashboard-hero-status",
	role: "status"
}, xm = { class: "dashboard-cards" }, Sm = { class: "dashboard-card dashboard-simulation" }, Cm = { class: "dashboard-card dashboard-schedule" }, wm = { class: "dashboard-card dashboard-preview" }, Tm = { key: 1 }, Em = {
	key: 2,
	class: "dashboard-note"
}, Dm = { class: "dashboard-note" }, Om = /* @__PURE__ */ di({
	__name: "DashboardSummary",
	props: {
		plan: {},
		dirty: { type: Boolean }
	},
	emits: ["openPreview"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Rp(), a = q(() => n.plan.preview.filter((e) => e.selected).length);
		return (t, n) => (V(), H("section", _m, [U("div", vm, [U("div", null, [
			n[1] ||= U("p", { class: "dashboard-eyebrow" }, "C.A.S.P.E.R.", -1),
			U("h2", ym, F(R(i)("dashboard_title")), 1),
			U("p", null, F(R(i)("dashboard_intro")), 1)
		]), U("div", bm, [U("span", { class: yt(["dashboard-status-dot", { active: e.plan.enabled }]) }, null, 2), G(" " + F(R(i)(e.plan.enabled ? "control_on" : "control_off")), 1)])]), U("div", xm, [
			U("div", Sm, [
				U("h3", null, F(R(i)("dashboard_simulation")), 1),
				U("strong", null, F(R(i)(e.plan.enabled ? "dashboard_active" : "dashboard_inactive")), 1),
				U("p", null, F(R(i)(e.plan.enabled ? "dashboard_in_period" : "dashboard_outside_period")), 1)
			]),
			U("div", Cm, [
				U("h3", null, F(R(i)("dashboard_schedule")), 1),
				U("strong", null, F(R(i)(e.plan.schedule_enabled ? "dashboard_enabled" : "dashboard_paused")), 1),
				U("p", null, F(R(i)(e.plan.schedule_enabled ? "schedule_on" : "schedule_off")), 1)
			]),
			U("div", wm, [
				U("h3", null, F(R(i)("preview")), 1),
				e.plan.preview.length ? (V(), H(B, { key: 0 }, [U("strong", null, [G(F(a.value) + " ", 1), U("span", null, F(R(i)("selected")), 1)]), U("p", null, F(R(i)("dashboard_skipped", { count: e.plan.preview.length - a.value })), 1)], 64)) : (V(), H("p", Tm, F(R(i)("no_preview")), 1)),
				e.dirty ? (V(), H("p", Em, F(R(i)("saved_preview")), 1)) : K("", !0),
				U("p", Dm, F(R(i)("dashboard_preview_note")), 1),
				U("button", {
					class: "dashboard-link",
					type: "button",
					onClick: n[0] ||= (e) => r("openPreview")
				}, F(R(i)("open_preview")), 1)
			])
		])]));
	}
}), km = { class: "entity-picker" }, Am = [
	".hass",
	".selector",
	".value",
	".label",
	".disabled"
], jm = {
	class: "notice error",
	role: "alert"
}, Mm = {
	key: 2,
	class: "muted"
}, Nm = /* @__PURE__ */ di({
	__name: "EntityPicker",
	props: /*@__PURE__*/ Ji({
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
		let t = e, n = ma(e, "modelValue"), { t: r } = Rp(), i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(""), o = q(() => ({ entity: {
			filter: [{ domain: t.domains }],
			exclude_entities: t.exclude ?? []
		} }));
		async function s() {
			a.value = "";
			try {
				await Cc(["ha-selector"]), i.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant entity selector", e), a.value = r("entity_picker_error");
			}
		}
		function c(e) {
			try {
				n.value = $p(e), a.value = "";
			} catch (e) {
				console.error("CASPER received an invalid entity selection", e), a.value = r("entity_picker_error");
			}
		}
		return Ei(s), (t, l) => {
			let u = Ii("ha-button");
			return V(), H("div", km, [
				i.value && e.hass ? (V(), H("ha-selector", {
					key: 0,
					".hass": e.hass,
					".selector": o.value,
					".value": n.value || void 0,
					".label": e.label,
					".required": !1,
					".disabled": e.disabled ?? !1,
					onValueChanged: c
				}, null, 40, Am)) : K("", !0),
				a.value ? (V(), H(B, { key: 1 }, [U("p", jm, F(a.value), 1), W(u, { onClick: s }, {
					default: z(() => [G(F(R(r)("retry")), 1)]),
					_: 1
				})], 64)) : K("", !0),
				!i.value && !a.value ? (V(), H("p", Mm, F(R(r)("entity_picker_loading")), 1)) : K("", !0)
			]);
		};
	}
}), Pm = 524160;
function Fm(e) {
	return {
		days: Math.floor(e / 1440),
		hours: Math.floor(e % 1440 / 60),
		minutes: e % 60
	};
}
function Im(e) {
	if (typeof e != "object" || !e) return null;
	let t = e, n = [
		"days",
		"hours",
		"minutes"
	].map((e) => t[e] === void 0 ? 0 : t[e]);
	if (!n.every((e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 0) || t.seconds !== void 0 && t.seconds !== 0 || t.milliseconds !== void 0 && t.milliseconds !== 0) return null;
	let [r = 0, i = 0, a = 0] = n, o = r * 1440 + i * 60 + a;
	return o >= 1 && o <= 524160 ? o : null;
}
function Lm(e, t) {
	let n = new Intl.DateTimeFormat("en-US", {
		timeZone: t,
		weekday: "short",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).formatToParts(e), r = (e) => n.find((t) => t.type === e)?.value, i = [
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat",
		"Sun"
	].indexOf(r("weekday") ?? ""), a = Number(r("hour")), o = Number(r("minute"));
	if (i < 0 || !Number.isInteger(a) || !Number.isInteger(o)) throw Error("Unable to determine current calendar time");
	return {
		day: i,
		minute: a * 60 + o
	};
}
function Rm(e, t = 30) {
	let n = [...e].sort((e, t) => e.start - t.start || e.entry.id.localeCompare(t.entry.id)), r = [], i = [], a = [], o = -1, s = () => {
		for (let e of i) e.lanes = a.length;
		r.push(...i), i = [], a = [];
	};
	for (let e of n) {
		e.start >= o && i.length && s();
		let n = e.start + Math.max(e.duration, t), r = a.findIndex((t) => t <= e.start);
		r === -1 && (r = a.length), a[r] = n, i.push({
			...e,
			lane: r,
			lanes: 1
		}), o = Math.max(i.length === 1 ? -1 : o, n);
	}
	return s(), r;
}
function zm(e) {
	return Array.from({ length: Math.ceil(e / 7) }, (t, n) => Math.min(7, e - n * 7));
}
function Bm(e, t = 371) {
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
function Vm(e) {
	let t = /^(\d{2}):(\d{2})(?::00)?$/.exec(e);
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return n < 24 && r < 60 ? n * 60 + r : null;
}
function Hm(e) {
	let t = (e % 1440 + 1440) % 1440;
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function Um(e, t, n) {
	return {
		...e,
		day: t,
		start: Math.max(0, Math.min(1439, Math.round(n / 5) * 5))
	};
}
function Wm(e, t) {
	return {
		...e,
		duration: Math.max(1, Math.min(Pm, Math.round((e.duration + t) / 5) * 5))
	};
}
function Gm(e, t) {
	let n = Math.max(e.duration - Pm, Math.min(e.duration - 1, Math.round(t / 5) * 5)), r = e.day * 1440 + e.start + n, i = 10080, a = (r % i + i) % i;
	return {
		...e,
		day: Math.floor(a / 1440),
		start: a % 1440,
		duration: e.duration - n
	};
}
// frontend/components/EntryEditor.vue?vue&type=script&setup=true&lang.ts
var Km = { class: "editor" }, qm = { id: "entry-dialog-title" }, Jm = { class: "row" }, Ym = [
	".hass",
	".value",
	".label"
], Xm = [
	".hass",
	".value",
	".label"
], Zm = {
	key: 2,
	class: "notice error",
	role: "alert"
}, Qm = [
	".hass",
	".selector",
	".value",
	".label"
], $m = {
	key: 4,
	class: "notice error",
	role: "alert"
}, eh = { class: "row" }, th = [
	".hass",
	".selector",
	".value",
	".label"
], nh = [
	".hass",
	".selector",
	".value",
	".label"
], rh = [
	".hass",
	".selector",
	".value",
	".label"
], ih = {
	key: 5,
	class: "notice error",
	role: "alert"
}, ah = { class: "muted" }, oh = /* @__PURE__ */ di({
	__name: "EntryEditor",
	props: /*@__PURE__*/ Ji({
		name: {},
		days: {},
		hass: {}
	}, {
		draft: { required: !0 },
		draftModifiers: {}
	}),
	emits: /*@__PURE__*/ Ji([
		"apply",
		"cancel",
		"delete"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = ma(e, "draft"), r = t, { t: i } = Rp(), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ Yn({
			mode: !1,
			cover_start: !1,
			end_action: !1
		}), c = q(() => s.mode || s.end_action || n.value.mode === "power" && s.cover_start), l = { time: { no_second: !0 } }, u = { duration: {
			enable_day: !0,
			enable_second: !1
		} }, d = /* @__PURE__ */ L(Fm(n.value.duration)), f = q({
			get: () => String(n.value.day),
			set: (e) => {
				n.value.day = Number(e);
			}
		}), p = q(() => n.value.cover_start ?? "open"), m = q({
			get: () => n.value.jitter > 0,
			set: (e) => {
				n.value.jitter = e ? 5 : 0;
			}
		}), h = q(() => ({ select: {
			mode: "dropdown",
			options: [
				{
					value: "power",
					label: i(n.value.entity_id.startsWith("cover.") ? "cover_action" : "power_on")
				},
				...n.value.entity_id.startsWith("media_player.") ? [{
					value: "media",
					label: i("play_media")
				}] : [],
				{
					value: "script",
					label: i("run_script")
				}
			]
		} })), g = q(() => ({ select: { options: [{
			value: "open",
			label: i("cover_open")
		}, {
			value: "close",
			label: i("cover_close")
		}] } })), _ = q(() => ({ select: { options: [
			{
				value: "off",
				label: i(n.value.entity_id.startsWith("cover.") ? n.value.mode === "power" && p.value === "close" ? "cover_open" : "cover_close" : "power_off")
			},
			...n.value.entity_id.startsWith("media_player.") ? [{
				value: "stop",
				label: i("stop_media")
			}] : [],
			{
				value: "none",
				label: i("no_action")
			}
		] } })), v = q(() => ({ select: {
			mode: "dropdown",
			options: [
				{
					value: "100",
					label: i("probability_always")
				},
				{
					value: "90",
					label: i("probability_very_often")
				},
				{
					value: "75",
					label: i("probability_often")
				},
				{
					value: "50",
					label: i("probability_half")
				}
			]
		} }));
		function y(e) {
			let t = Qp(e);
			n.value.start = typeof t == "string" ? Vm(t) ?? -1 : -1;
		}
		function b(e) {
			let t = Im(Qp(e));
			o.value = t === null, t !== null && (n.value.duration = t, d.value = Fm(t));
		}
		function x(e, t) {
			let r = Qp(e);
			if (t === "mode" && (r === "power" || r === "script" || r === "media" && n.value.entity_id.startsWith("media_player."))) n.value.mode = r;
			else if (t === "cover_start" && (r === "open" || r === "close")) n.value.cover_start = r;
			else if (t === "end_action" && (r === "off" || r === "none" || r === "stop" && n.value.entity_id.startsWith("media_player."))) n.value.end_action = r;
			else {
				console.error("CASPER received an invalid action selection", r), s[t] = !0;
				return;
			}
			s[t] = !1;
		}
		function S(e) {
			let t = Qp(e);
			t === "100" || t === "90" || t === "75" || t === "50" ? (n.value.probability = Number(t), a.value = !1) : (console.error("CASPER received an invalid probability selection", t), a.value = !0);
		}
		return (t, s) => {
			let C = Ii("ha-checkbox"), ee = Ii("ha-input"), te = Ii("ha-button");
			return V(), H("div", Km, [
				U("h3", qm, F(R(i)("entry", { name: e.name })), 1),
				U("div", Jm, [
					W(sm, {
						modelValue: f.value,
						"onUpdate:modelValue": s[0] ||= (e) => f.value = e,
						hass: e.hass,
						label: R(i)("weekday"),
						options: e.days.map((e, t) => ({
							value: String(t),
							label: e
						}))
					}, null, 8, [
						"modelValue",
						"hass",
						"label",
						"options"
					]),
					e.hass ? (V(), H("ha-selector", {
						key: 0,
						".hass": e.hass,
						".selector": l,
						".value": n.value.start >= 0 ? R(Hm)(n.value.start) : void 0,
						".label": R(i)("start"),
						".required": !0,
						onValueChanged: y
					}, null, 40, Ym)) : K("", !0),
					e.hass ? (V(), H("ha-selector", {
						key: 1,
						".hass": e.hass,
						".selector": u,
						".value": d.value,
						".label": R(i)("duration"),
						".required": !0,
						onValueChanged: b
					}, null, 40, Xm)) : K("", !0),
					o.value ? (V(), H("p", Zm, F(R(i)("duration_error")), 1)) : K("", !0),
					W(C, {
						".checked": m.value,
						onChange: s[1] ||= (e) => m.value = R(em)(e)
					}, {
						default: z(() => [G(F(R(i)("random_timing")), 1)]),
						_: 1
					}, 40, [".checked"]),
					e.hass ? (V(), H("ha-selector", {
						key: 3,
						".hass": e.hass,
						".selector": v.value,
						".value": String(n.value.probability),
						".label": R(i)("probability"),
						".required": !0,
						onValueChanged: S
					}, null, 40, Qm)) : K("", !0),
					a.value ? (V(), H("p", $m, F(R(i)("probability_error")), 1)) : K("", !0),
					W(C, {
						".checked": n.value.enabled,
						onChange: s[2] ||= (e) => n.value.enabled = R(em)(e)
					}, {
						default: z(() => [G(F(R(i)("active")), 1)]),
						_: 1
					}, 40, [".checked"])
				]),
				U("h3", null, F(R(i)("actions")), 1),
				U("div", eh, [
					e.hass ? (V(), H("ha-selector", {
						key: 0,
						".hass": e.hass,
						".selector": h.value,
						".value": n.value.mode,
						".label": R(i)("on_start"),
						".required": !0,
						onValueChanged: s[3] ||= (e) => x(e, "mode")
					}, null, 40, th)) : K("", !0),
					e.hass && n.value.entity_id.startsWith("cover.") && n.value.mode === "power" ? (V(), H("ha-selector", {
						key: 1,
						".hass": e.hass,
						".selector": g.value,
						".value": p.value,
						".label": R(i)("cover_start"),
						".required": !0,
						onValueChanged: s[4] ||= (e) => x(e, "cover_start")
					}, null, 40, nh)) : K("", !0),
					n.value.mode === "media" ? (V(), H(B, { key: 2 }, [W(ee, {
						".label": R(i)("media_id"),
						".value": n.value.media_id,
						onInput: s[5] ||= (e) => n.value.media_id = R(tm)(e)
					}, null, 40, [".label", ".value"]), W(ee, {
						".label": R(i)("media_type"),
						".value": n.value.media_type,
						placeholder: "video",
						onInput: s[6] ||= (e) => n.value.media_type = R(tm)(e)
					}, null, 40, [".label", ".value"])], 64)) : K("", !0),
					n.value.mode === "script" ? (V(), go(Nm, {
						key: 3,
						modelValue: n.value.script,
						"onUpdate:modelValue": s[7] ||= (e) => n.value.script = e,
						hass: e.hass,
						label: R(i)("script"),
						domains: ["script"]
					}, null, 8, [
						"modelValue",
						"hass",
						"label"
					])) : K("", !0),
					e.hass ? (V(), H("ha-selector", {
						key: 4,
						".hass": e.hass,
						".selector": _.value,
						".value": n.value.end_action,
						".label": R(i)("on_end"),
						".required": !0,
						onValueChanged: s[8] ||= (e) => x(e, "end_action")
					}, null, 40, rh)) : K("", !0),
					c.value ? (V(), H("p", ih, F(R(i)("action_picker_error")), 1)) : K("", !0),
					W(te, {
						appearance: "accent",
						disabled: !e.hass || c.value || a.value || o.value,
						onClick: s[9] ||= (e) => r("apply")
					}, {
						default: z(() => [G(F(R(i)("apply")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					W(te, {
						appearance: "plain",
						onClick: s[10] ||= (e) => r("cancel")
					}, {
						default: z(() => [G(F(R(i)("cancel")), 1)]),
						_: 1
					}),
					W(te, {
						appearance: "plain",
						variant: "danger",
						onClick: s[11] ||= (e) => r("delete")
					}, {
						default: z(() => [G(F(R(i)("delete")), 1)]),
						_: 1
					})
				]),
				U("p", ah, F(R(i)("jitter_help")), 1)
			]);
		};
	}
});
// frontend/helpers/groups.ts
function sh(e, t) {
	return t.map((t, n) => ({
		day: n,
		label: t,
		items: e.filter((e) => e.day === n).sort((e, t) => e.start - t.start)
	})).filter((e) => e.items.length);
}
// frontend/components/HistoryDialog.vue?vue&type=script&setup=true&lang.ts
var ch = { id: "history-dialog-title" }, lh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, uh = ["title"], dh = {
	key: 2,
	class: "notice error",
	role: "alert"
}, fh = { class: "history-coverage" }, ph = { class: "muted" }, mh = {
	key: 3,
	class: "muted"
}, hh = { class: "muted" }, gh = {
	key: 4,
	class: "proposal-groups"
}, _h = { class: "proposal-content" }, vh = {
	key: 0,
	class: "muted"
}, yh = { class: "muted" }, bh = { key: 5 }, xh = { class: "muted" }, Sh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Ch = ["aria-label", "value"], wh = {
	key: 2,
	role: "alert"
}, Th = { class: "row history-actions" }, Eh = /* @__PURE__ */ di({
	__name: "HistoryDialog",
	props: {
		proposals: {},
		entityName: {},
		days: {},
		error: {}
	},
	emits: ["apply", "close"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Rp(), a = /* @__PURE__ */ L([]), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(!1);
		async function c() {
			s.value = !1;
			try {
				await Cc(["ha-textarea"]), o.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant text area", e), s.value = !0;
			}
		}
		Ei(() => {
			n.proposals.diagnostics && c();
		}), ei(() => n.proposals, (e) => {
			a.value = e.proposals.map((e) => e.id);
		}, { immediate: !0 });
		let l = q(() => sh(n.proposals.proposals, n.days));
		function u() {
			r("apply", n.proposals.proposals.filter((e) => a.value.includes(e.id)).map(({ observed_days: e, total_days: t, ...n }) => n));
		}
		function d(e, t) {
			a.value = t ? [.../* @__PURE__ */ new Set([...a.value, e])] : a.value.filter((t) => t !== e);
		}
		return (t, n) => {
			let f = Ii("ha-checkbox"), p = Ii("ha-textarea"), m = Ii("ha-button");
			return V(), go(Zp, {
				labelledby: "history-dialog-title",
				onClose: n[1] ||= (e) => r("close")
			}, {
				default: z(() => [
					U("h3", ch, F(R(i)("history_title")), 1),
					e.error ? (V(), H("p", lh, F(e.error), 1)) : K("", !0),
					e.proposals.entity_id ? (V(), H("p", {
						key: 1,
						class: "muted",
						title: e.proposals.entity_id
					}, F(R(i)("history_entity", { entity: e.entityName })), 9, uh)) : (V(), H("p", dh, F(R(i)("history_entity_missing")), 1)),
					U("p", fh, F(R(i)("history_usable_days", { days: e.proposals.usable_days })), 1),
					U("p", ph, F(R(i)("history_coverage")), 1),
					e.proposals.partial_days ? (V(), H("p", mh, F(R(i)("history_partial", { days: e.proposals.partial_days })), 1)) : K("", !0),
					U("p", hh, F(R(i)("history_help")), 1),
					l.value.length ? (V(), H("div", gh, [(V(!0), H(B, null, Bi(l.value, (e) => (V(), H("fieldset", {
						key: e.day,
						class: "proposal-group"
					}, [U("legend", null, F(e.label), 1), (V(!0), H(B, null, Bi(e.items, (e) => (V(), go(f, {
						key: e.id,
						class: "proposal",
						".checked": a.value.includes(e.id),
						onChange: (t) => d(e.id, R(em)(t))
					}, {
						default: z(() => [U("span", _h, [U("strong", null, [G(F(R(Hm)(e.start)) + "–" + F(R(Hm)(e.start + e.duration)) + " ", 1), e.start + e.duration >= 1440 ? (V(), H("span", vh, F(R(i)("next_day")), 1)) : K("", !0)]), U("span", yh, [e.entity_id.startsWith("cover.") ? (V(), H(B, { key: 0 }, [G(F(R(i)(e.cover_start === "close" ? "cover_close" : "cover_open")) + " → " + F(R(i)(e.cover_start === "close" ? "cover_open" : "cover_close")) + " · ", 1)], 64)) : K("", !0), G(" " + F(R(i)("history_probability", { probability: e.probability })) + " · " + F(R(i)("history_observed", {
							observed: e.observed_days,
							total: e.total_days
						})), 1)])])]),
						_: 2
					}, 1064, [".checked", "onChange"]))), 128))]))), 128))])) : K("", !0),
					e.proposals.proposals.length ? K("", !0) : (V(), H("p", bh, F(R(i)("no_history")), 1)),
					U("details", null, [
						U("summary", null, F(R(i)("history_diagnostics")), 1),
						U("p", xh, F(R(i)("history_diagnostics_help")), 1),
						e.proposals.diagnostics && o.value ? (V(), go(p, {
							key: 0,
							class: "history-diagnostics",
							".label": R(i)("history_diagnostics"),
							".value": JSON.stringify(e.proposals.diagnostics, null, 2),
							rows: "8",
							readonly: ""
						}, null, 40, [".label", ".value"])) : e.proposals.diagnostics ? (V(), H(B, { key: 1 }, [s.value ? (V(), H("p", Sh, [G(F(R(i)("diagnostics_control_error")) + " ", 1), W(m, { onClick: c }, {
							default: z(() => [G(F(R(i)("retry")), 1)]),
							_: 1
						})])) : K("", !0), U("textarea", {
							class: "history-diagnostics",
							"aria-label": R(i)("history_diagnostics"),
							value: JSON.stringify(e.proposals.diagnostics, null, 2),
							rows: "8",
							readonly: ""
						}, null, 8, Ch)], 64)) : (V(), H("p", wh, F(R(i)("history_diagnostics_missing")), 1))
					]),
					U("div", Th, [e.proposals.proposals.length ? (V(), go(m, {
						key: 0,
						appearance: "accent",
						onClick: u
					}, {
						default: z(() => [G(F(R(i)("apply_selected")), 1)]),
						_: 1
					})) : K("", !0), W(m, {
						appearance: "plain",
						onClick: n[0] ||= (e) => r("close")
					}, {
						default: z(() => [G(F(R(i)("close")), 1)]),
						_: 1
					})])
				]),
				_: 1
			});
		};
	}
}), Dh = { class: "log-history" }, Oh = { class: "log-help" }, kh = { class: "muted" }, Ah = { class: "row period-controls" }, jh = {
	key: 0,
	role: "status"
}, Mh = {
	key: 1,
	class: "notice error",
	role: "alert"
}, Nh = {
	key: 0,
	class: "muted"
}, Ph = {
	key: 1,
	class: "list"
}, Fh = { class: "log-entry" }, Ih = ["aria-label", "title"], Lh = {
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, Rh = {
	key: 0,
	d: "m8 12 3 3 5-6"
}, zh = {
	key: 1,
	d: "m9 9 6 6m0-6-6 6"
}, Bh = ["datetime"], Vh = { key: 2 }, Hh = /* @__PURE__ */ di({
	__name: "LogHistory",
	props: {
		hass: {},
		active: { type: Boolean },
		entityName: { type: Function },
		actionName: { type: Function },
		formatError: { type: Function }
	},
	setup(e) {
		let t = e, { t: n } = Rp(), r = /* @__PURE__ */ L("7"), i = /* @__PURE__ */ L([]), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(""), s = /* @__PURE__ */ L(!1), c = 0;
		async function l() {
			let e = ++c;
			a.value = !0, o.value = "";
			try {
				if (!t.hass) throw Error(n("not_connected"));
				let a = await t.hass.callWS({
					type: "logbook/get_events",
					start_time: (/* @__PURE__ */ new Date(Date.now() - Number(r.value) * 864e5)).toISOString()
				});
				if (!Array.isArray(a)) throw TypeError("Invalid logbook response");
				let o = [];
				for (let e of a) if (typeof e == "object" && e && e.name === "C.A.S.P.E.R.") {
					if (typeof e.when != "number" || !Number.isFinite(e.when) || Number.isNaN((/* @__PURE__ */ new Date(e.when * 1e3)).getTime()) || typeof e.entity_id != "string" || typeof e.message != "string") throw TypeError("Invalid CASPER logbook entry");
					o.push({
						when: e.when,
						entity_id: e.entity_id,
						message: e.message
					});
				}
				if (o.sort((e, t) => t.when - e.when), e !== c) return;
				s.value = o.length > 200, i.value = o.slice(0, 200);
			} catch (r) {
				if (e !== c) return;
				console.error("CASPER could not load the Home Assistant logbook", r), o.value = t.formatError(r) || n("log_unknown_error");
			} finally {
				e === c && (a.value = !1);
			}
		}
		function u(e) {
			let r = /^(ran|could not run) the scheduled (start|end) action(?: \(([^)]+)\))?$/.exec(e);
			return r ? {
				text: [n(r[2] === "start" ? "action_start" : "action_end"), r[3] ? t.actionName(r[3]) || r[3] : n("log_action_unknown")].join(" · "),
				success: r[1] === "ran"
			} : {
				text: e,
				success: null
			};
		}
		let d = q(() => i.value.map((e) => ({
			...e,
			details: u(e.message)
		})));
		return ei(() => t.active, (e) => {
			e && l();
		}), ei(r, () => {
			t.active && l();
		}), (t, c) => {
			let u = Ii("ha-button");
			return V(), H("section", Dh, [
				U("h2", null, F(R(n)("tab_history")), 1),
				U("details", Oh, [U("summary", null, F(R(n)("log_about")), 1), U("p", kh, F(R(n)("log_help")), 1)]),
				U("div", Ah, [W(sm, {
					modelValue: r.value,
					"onUpdate:modelValue": c[0] ||= (e) => r.value = e,
					hass: e.hass,
					label: R(n)("log_period"),
					options: [{
						value: "7",
						label: R(n)("log_seven_days")
					}, {
						value: "30",
						label: R(n)("log_thirty_days")
					}]
				}, null, 8, [
					"modelValue",
					"hass",
					"label",
					"options"
				]), W(u, {
					disabled: a.value,
					onClick: l
				}, {
					default: z(() => [G(F(R(n)("log_refresh")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				a.value ? (V(), H("p", jh, F(R(n)("log_loading")), 1)) : o.value ? (V(), H("p", Mh, [G(F(R(n)("log_error", { error: o.value })) + " ", 1), W(u, { onClick: l }, {
					default: z(() => [G(F(R(n)("retry")), 1)]),
					_: 1
				})])) : (V(), H(B, { key: 2 }, [s.value ? (V(), H("p", Nh, F(R(n)("log_limit")), 1)) : K("", !0), i.value.length ? (V(), H("ul", Ph, [(V(!0), H(B, null, Bi(d.value, (t, r) => (V(), H("li", { key: `${t.when}:${t.entity_id}:${r}` }, [U("span", Fh, [t.details.success === null ? K("", !0) : (V(), H("span", {
					key: 0,
					class: yt(["log-result", { failed: !t.details.success }]),
					role: "img",
					"aria-label": R(n)(t.details.success ? "action_success" : "action_failed"),
					title: R(n)(t.details.success ? "action_success" : "action_failed")
				}, [(V(), H("svg", Lh, [c[1] ||= U("circle", {
					cx: "12",
					cy: "12",
					r: "9"
				}, null, -1), t.details.success ? (V(), H("path", Rh)) : (V(), H("path", zh))]))], 10, Ih)), U("span", null, [U("strong", null, F(e.entityName(t.entity_id)), 1), G(" · " + F(t.details.text), 1)])]), U("time", { datetime: (/* @__PURE__ */ new Date(t.when * 1e3)).toISOString() }, F((/* @__PURE__ */ new Date(t.when * 1e3)).toLocaleString(e.hass?.language.replaceAll("_", "-"), { timeZone: e.hass?.config.time_zone })), 9, Bh)]))), 128))])) : (V(), H("p", Vh, F(R(n)("log_empty")), 1))], 64))
			]);
		};
	}
}), Uh = [
	"#1565c0",
	"#7b1fa2",
	"#00695c",
	"#ad1457",
	"#4527a0",
	"#c62828",
	"#2e7d32",
	"#6d4c41",
	"#00838f",
	"#ef6c00",
	"#5d4037",
	"#3949ab"
], Wh = {
	light: "mdi:lightbulb",
	switch: "mdi:toggle-switch",
	cover: "mdi:window-shutter",
	media_player: "mdi:speaker"
};
function Gh(e) {
	let t = 0;
	for (let n of e) t = Math.imul(t, 31) + n.charCodeAt(0) >>> 0;
	return Uh[t % Uh.length];
}
function Kh(e, t) {
	let n = e?.states[t], r = t.split(".")[0] ?? "", i = n?.attributes.rgb_color, a = r === "light" && Array.isArray(i) && i.length === 3 && i.every((e) => Number.isInteger(e) && e >= 0 && e <= 255) ? `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}` : Gh(t), o = [
		1,
		3,
		5
	].map((e) => {
		let t = parseInt(a.slice(e, e + 2), 16) / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}), s = .2126 * o[0] + .7152 * o[1] + .0722 * o[2], c = n?.attributes.icon;
	return {
		name: n && e?.formatEntityName?.(n) || n?.attributes.friendly_name || (n ? t.split(".").slice(1).join(".").replaceAll("_", " ") : t),
		icon: e?.entities?.[t]?.icon || typeof c == "string" && c || e?.entities?.[t]?.original_icon || Wh[r] || "mdi:help-circle-outline",
		background: a,
		foreground: s > .179 ? "#000000" : "#ffffff"
	};
}
function qh(e, t) {
	let n = new Map([...new Set(t)].map((t) => [t, Kh(e, t).name])), r = /* @__PURE__ */ new Map();
	for (let e of n.values()) r.set(e, (r.get(e) ?? 0) + 1);
	return new Map([...n].map(([t, n]) => {
		if ((r.get(n) ?? 0) < 2) return [t, n];
		let i = e?.entities?.[t], a = i?.device_id ? e?.devices?.[i.device_id] : void 0, o = a?.name_by_user || a?.name, s = i?.area_id ?? a?.area_id, c = [o, s ? e?.areas?.[s]?.name : void 0].filter((e) => !!e && e !== n);
		return [t, c.length ? `${n} (${[...new Set(c)].join(" · ")})` : n];
	}));
}
// frontend/composables/useCalendarDrag.ts
var Jh = 1056;
function Yh(e, t, n, r, i) {
	let a = null, o, s = 0, c = !1;
	function l() {
		let e = a?.target.closest(".event");
		e && (e.style.transform = ""), a = null, o !== void 0 && cancelAnimationFrame(o), o = void 0;
	}
	Ai(l);
	function u(e, t, n, r, o = !0) {
		if (c = e.pointerType === "touch" && !i.value, c || !o || e.button !== 0) return;
		e.preventDefault(), e.stopPropagation();
		let s = e.currentTarget;
		s.setPointerCapture(e.pointerId), a = {
			entry: t,
			mode: n,
			x: e.clientX,
			y: e.clientY,
			target: s,
			pointerId: e.pointerId,
			column: r
		};
	}
	function d() {
		if (!a || !e.value) {
			o = void 0;
			return;
		}
		let t = e.value.getBoundingClientRect();
		s < t.left + 50 && (e.value.scrollLeft -= 15), s > t.right - 50 && (e.value.scrollLeft + e.value.clientWidth >= e.value.scrollWidth - 50 && r(), e.value.scrollLeft += 15), o = requestAnimationFrame(d);
	}
	function f(e) {
		if (!a || e.pointerId !== a.pointerId || (s = e.clientX, o === void 0 && (o = requestAnimationFrame(d)), a.mode !== "move")) return;
		let t = a.target.closest(".event");
		t && (t.style.transform = `translate(${e.clientX - a.x}px, ${e.clientY - a.y}px)`);
	}
	function p(r) {
		if (!a || r.pointerId !== a.pointerId) return;
		let i = a, o = (r.clientY - i.y) * 1440 / Jh, s = Array.from(e.value?.querySelectorAll(".day-column") ?? []).findIndex((e) => {
			let t = e.getBoundingClientRect();
			return r.clientX >= t.left && r.clientX < t.right;
		}), c = s < 0 ? 0 : s - i.column;
		if (c === 0 && Math.abs(o) < 3 && Math.abs(r.clientX - i.x) < 3) {
			i.mode === "move" && n(i.entry), l();
			return;
		}
		let u = i.mode === "start" ? Gm(i.entry, o + c * 1440) : i.mode === "end" ? Wm(i.entry, o + c * 1440) : Um(i.entry, ((i.entry.day + c) % 7 + 7) % 7, i.entry.start + o);
		l(), t(u);
	}
	function m(e, t, r = !1) {
		(e.detail === 0 || r || c) && n(t);
	}
	return {
		pointerDown: u,
		pointerMove: f,
		pointerUp: p,
		pointerCancel: l,
		clickEntry: m
	};
}
// frontend/components/DeviceCalendar.vue?vue&type=script&setup=true&lang.ts
var Xh = {
	key: 0,
	class: "calendar-legend"
}, Zh = ["title"], Qh = [".hass", ".stateObj"], $h = [".icon"], eg = {
	key: 1,
	class: "muted",
	role: "status"
}, tg = {
	key: 2,
	class: "notice error",
	role: "alert"
}, ng = {
	key: 3,
	class: "notice error",
	role: "alert"
}, rg = { class: "row" }, ig = ["aria-label", "aria-pressed"], ag = { class: "time-heading" }, og = { class: "hours" }, sg = ["aria-label"], cg = ["title"], lg = [
	"aria-label",
	"onPointerdown",
	"onClick"
], ug = [
	"aria-label",
	"title",
	"onPointerdown",
	"onClick"
], dg = {
	class: "event-probability",
	"aria-hidden": "true"
}, fg = [".hass", ".stateObj"], pg = [".icon"], mg = {
	key: 2,
	class: "event-name"
}, hg = [
	"aria-label",
	"onPointerdown",
	"onClick"
], gg = /* @__PURE__ */ di({
	__name: "DeviceCalendar",
	props: {
		entries: {},
		days: {},
		showEntities: { type: Boolean },
		hass: {},
		hiddenEntities: {},
		entityNames: {},
		active: { type: Boolean },
		now: {}
	},
	emits: [
		"update",
		"edit",
		"add",
		"schedule",
		"visibility"
	],
	setup(e, { emit: t }) {
		let n = e, { t: r } = Rp(), i = t, a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(n.showEntities ? 7 : 14), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(!1), d = q(() => {
			if (!n.showEntities || !n.active || !n.hass || !n.now) return null;
			try {
				return Lm(n.now, n.hass.config.time_zone);
			} catch (e) {
				return console.error("CASPER could not determine the current calendar time", e), null;
			}
		}), f = q(() => zm(s.value)), p = q(() => n.entries.filter((e) => !n.hiddenEntities?.includes(e.entity_id))), m = q(() => Bm(p.value, s.value).map((e) => Rm(e, 60))), h = q(() => m.value.map((e) => n.showEntities ? Math.max(180, ...e.map((e) => e.lanes * 88)) : 110)), g = q(() => new Map([...new Set(n.entries.map((e) => e.entity_id))].map((e) => [e, Kh(n.hass ?? null, e)]))), _ = q(() => n.entityNames ?? qh(n.hass ?? null, n.entries.map((e) => e.entity_id))), v = q(() => [...g.value].map(([e, t]) => ({
			id: e,
			...t,
			name: _.value.get(e) ?? t.name
		})).sort((e, t) => e.name.localeCompare(t.name) || e.id.localeCompare(t.id)));
		function y(e) {
			let t = g.value.get(e) ?? Kh(n.hass ?? null, e);
			return {
				...t,
				name: _.value.get(e) ?? t.name
			};
		}
		async function b() {
			u.value = !1;
			try {
				await Cc(["ha-icon"]), c.value = !0, await Cc(["ha-state-icon"]), l.value = !0;
			} catch (e) {
				console.error("CASPER could not load Home Assistant icons", e), u.value = !0;
			}
		}
		Ei(() => {
			n.showEntities && b();
		});
		function x(e) {
			s.value = Math.min(371, s.value + e);
		}
		let { pointerDown: S, pointerMove: C, pointerUp: ee, pointerCancel: te, clickEntry: w } = Yh(a, (e) => i("update", e), (e) => i("edit", e), () => x(7), o);
		return (t, n) => {
			let g = Ii("ha-checkbox"), _ = Ii("ha-icon-button"), ne = Ii("ha-button");
			return V(), H(B, null, [
				e.showEntities ? (V(), H("div", Xh, [(V(!0), H(B, null, Bi(v.value, (t) => (V(), H("div", {
					key: t.id,
					class: "legend-item",
					title: t.id
				}, [
					W(g, {
						class: "legend-label",
						".checked": !e.hiddenEntities?.includes(t.id),
						onChange: (e) => i("visibility", t.id, R(em)(e))
					}, {
						default: z(() => [U("span", {
							class: "legend-icon",
							style: mt({
								background: t.background,
								color: t.foreground
							})
						}, [l.value && e.hass?.states[t.id] ? (V(), H("ha-state-icon", {
							key: 0,
							".hass": e.hass,
							".stateObj": e.hass.states[t.id]
						}, null, 40, Qh)) : c.value ? (V(), H("ha-icon", {
							key: 1,
							".icon": t.icon
						}, null, 40, $h)) : K("", !0)], 4), G(" " + F(t.name), 1)]),
						_: 2
					}, 1064, [".checked", "onChange"]),
					W(_, {
						class: "icon-button",
						".label": R(r)("entity_info_for", { name: t.name }),
						onClick: (e) => R(nm)(e, t.id)
					}, {
						default: z(() => [...n[6] ||= [U("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [U("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}), U("path", { d: "M12 11v5M12 8h.01" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"]),
					W(_, {
						class: "icon-button",
						".label": R(r)("add_entry_for", { name: t.name }),
						onClick: (e) => i("add", t.id)
					}, {
						default: z(() => [...n[7] ||= [U("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [U("path", { d: "M12 5v14M5 12h14" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"]),
					W(_, {
						class: "icon-button",
						".label": R(r)("schedule_for", { name: t.name }),
						onClick: (e) => i("schedule", t.id)
					}, {
						default: z(() => [...n[8] ||= [U("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [U("rect", {
							x: "4",
							y: "5",
							width: "16",
							height: "15",
							rx: "2"
						}), U("path", { d: "M8 3v4M16 3v4M4 10h16M8 14h2M14 14h2" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"])
				], 8, Zh))), 128))])) : K("", !0),
				e.showEntities && !p.value.length ? (V(), H("p", eg, F(R(r)("overview_hidden")), 1)) : K("", !0),
				u.value ? (V(), H("p", tg, [G(F(R(r)("calendar_icon_error")) + " ", 1), W(ne, { onClick: b }, {
					default: z(() => [G(F(R(r)("retry")), 1)]),
					_: 1
				})])) : K("", !0),
				e.showEntities && e.active && e.hass && e.now && !d.value ? (V(), H("p", ng, F(R(r)("calendar_clock_error")), 1)) : K("", !0),
				U("div", rg, [
					W(ne, {
						disabled: s.value === R(371),
						onClick: n[0] ||= (e) => x(1)
					}, {
						default: z(() => [G(F(R(r)("add_day")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					W(ne, {
						disabled: s.value === R(371),
						onClick: n[1] ||= (e) => x(7)
					}, {
						default: z(() => [G(F(R(r)("add_week")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					U("button", {
						type: "button",
						class: yt(["calendar-touch-toggle", { active: o.value }]),
						"aria-label": R(r)("calendar_touch_edit"),
						"aria-pressed": o.value,
						onClick: n[2] ||= (e) => o.value = !o.value
					}, F(R(r)("calendar_touch_edit")) + ": " + F(o.value ? R(r)("calendar_touch_on") : R(r)("calendar_touch_off")), 11, ig)
				]),
				U("div", {
					ref_key: "calendar",
					ref: a,
					class: yt(["calendar-scroll", { "touch-editing": o.value }])
				}, [U("div", {
					class: "calendar",
					style: mt({ gridTemplateColumns: `55px ${h.value.map((e) => `${e}px`).join(" ")}` })
				}, [
					U("div", ag, F(R(r)("time")), 1),
					(V(!0), H(B, null, Bi(f.value, (e, t) => (V(), H("div", {
						key: t,
						class: "week-heading",
						style: mt({ gridColumn: `span ${e}` })
					}, F(R(r)("week_heading", { week: t + 1 })), 5))), 128)),
					(V(!0), H(B, null, Bi(s.value, (t) => (V(), H("div", {
						key: t,
						class: "day-heading"
					}, F(e.days[(t - 1) % 7]), 1))), 128)),
					U("div", og, [(V(), H(B, null, Bi(24, (e) => U("span", {
						key: e,
						style: mt({ top: `${(e - 1) * 44}px` })
					}, F(String(e - 1).padStart(2, "0")) + ":00", 5)), 64))]),
					(V(!0), H(B, null, Bi(s.value, (t) => (V(), H("div", {
						key: t,
						class: "day-column",
						"aria-label": R(r)("week_label", {
							day: e.days[(t - 1) % 7],
							week: Math.ceil(t / 7)
						}),
						onPointermove: n[3] ||= (...e) => R(C) && R(C)(...e),
						onPointerup: n[4] ||= (...e) => R(ee) && R(ee)(...e),
						onPointercancel: n[5] ||= (...e) => R(te) && R(te)(...e)
					}, [d.value && t === d.value.day + 1 ? (V(), H("div", {
						key: 0,
						class: "current-time",
						style: mt({ top: `${d.value.minute / 1440 * 1056}px` }),
						title: R(r)("current_time", { time: R(Hm)(d.value.minute) }),
						"aria-hidden": "true"
					}, null, 12, cg)) : K("", !0), (V(!0), H(B, null, Bi(m.value[t - 1], (n) => (V(), H("div", {
						key: n.entry.id,
						class: yt(["event", { disabled: !n.entry.enabled }]),
						style: mt({
							top: `${n.start / 1440 * 1056}px`,
							height: `${Math.max(44, n.duration / 1440 * 1056)}px`,
							left: `calc(${n.lane / n.lanes * 100}% + 3px)`,
							width: `calc(${100 / n.lanes}% - 6px)`,
							...e.showEntities ? {
								background: y(n.entry.entity_id).background,
								color: y(n.entry.entity_id).foreground
							} : {}
						})
					}, [
						n.first ? (V(), H("button", {
							key: 0,
							class: "event-resize",
							"aria-label": R(r)(e.showEntities ? "entity_start_resize_label" : "start_resize_label", {
								name: y(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: R(Hm)(n.entry.start)
							}),
							onPointerdown: (e) => R(S)(e, n.entry, "start", t - 1),
							onClick: (e) => R(w)(e, n.entry)
						}, " ⋮ ", 40, lg)) : K("", !0),
						U("button", {
							class: "event-move",
							"aria-label": R(r)(e.showEntities ? "entity_event_label" : "event_label", {
								name: y(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: R(Hm)(n.entry.start),
								duration: n.entry.duration
							}) + `; ${R(r)("history_probability", { probability: n.entry.probability })}`,
							title: e.showEntities ? R(r)("entity_event_label", {
								name: y(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: R(Hm)(n.entry.start),
								duration: n.entry.duration
							}) : void 0,
							onPointerdown: (e) => R(S)(e, n.entry, "move", t - 1, n.first),
							onClick: (e) => R(w)(e, n.entry, !n.first)
						}, [
							U("span", dg, F(n.entry.probability) + "% ", 1),
							e.showEntities && l.value && e.hass?.states[n.entry.entity_id] ? (V(), H("ha-state-icon", {
								key: 0,
								".hass": e.hass,
								".stateObj": e.hass.states[n.entry.entity_id]
							}, null, 40, fg)) : e.showEntities && c.value ? (V(), H("ha-icon", {
								key: 1,
								".icon": y(n.entry.entity_id).icon
							}, null, 40, pg)) : K("", !0),
							e.showEntities ? (V(), H("span", mg, F(y(n.entry.entity_id).name), 1)) : K("", !0),
							G(" " + F(n.first ? R(Hm)(n.entry.start) : "↳") + " " + F(n.last ? `–${R(Hm)(n.start + n.duration)}` : "…"), 1)
						], 40, ug),
						n.last ? (V(), H("button", {
							key: 1,
							class: "event-resize",
							"aria-label": R(r)(e.showEntities ? "entity_resize_label" : "resize_label", {
								name: y(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: R(Hm)(n.entry.start)
							}),
							onPointerdown: (e) => R(S)(e, n.entry, "end", t - 1),
							onClick: (e) => R(w)(e, n.entry)
						}, " ⋮ ", 40, hg)) : K("", !0)
					], 6))), 128))], 40, sg))), 128))
				], 4)], 2)
			], 64);
		};
	}
});
// frontend/helpers/calendar-groups.ts
function _g(e, t, n, r, i) {
	if (n === "all") return [{
		id: "all",
		name: "",
		entries: e
	}];
	let a = /* @__PURE__ */ new Map(), o = new Map(r.map((e) => [e.label_id, e.name]));
	for (let r of e) {
		let e = t.entities?.[r.entity_id], s = [], c = /* @__PURE__ */ new Set(), l = e?.device_id;
		for (; l && !c.has(l);) {
			c.add(l);
			let e = t.devices?.[l];
			if (!e) break;
			s.push(e), l = e.parent_device_id;
		}
		let u = e?.area_id ?? s.find((e) => e.area_id)?.area_id, d = u ? t.areas?.[u] : void 0, f = n === "area" ? u ? [u] : [] : [.../* @__PURE__ */ new Set([
			...e?.labels ?? [],
			...s.flatMap((e) => e.labels ?? []),
			...d?.labels ?? []
		])];
		for (let e of f.length ? f : [null]) {
			let s = e === null ? "unassigned" : `id:${e}`, c = e === null ? i : n === "area" ? t.areas?.[e]?.name ?? e : o.get(e) ?? e, l = a.get(s);
			l || (l = {
				id: s,
				name: c,
				entries: []
			}, a.set(s, l)), l.entries.push(r);
		}
	}
	return [...a.values()].sort((e, t) => Number(e.id === "unassigned") - Number(t.id === "unassigned") || e.name.localeCompare(t.name) || e.id.localeCompare(t.id));
}
// frontend/components/OverviewSection.vue?vue&type=script&setup=true&lang.ts
var vg = { class: "muted" }, yg = {
	key: 2,
	class: "notice",
	role: "status"
}, bg = {
	key: 3,
	class: "muted",
	role: "status"
}, xg = {
	key: 4,
	class: "notice error",
	role: "alert"
}, Sg = { key: 0 }, Cg = {
	key: 6,
	class: "muted"
}, wg = /* @__PURE__ */ di({
	__name: "OverviewSection",
	props: {
		hass: {},
		entries: {},
		days: {},
		entityNames: {},
		busy: { type: Boolean },
		active: { type: Boolean }
	},
	emits: [
		"add-entity",
		"update",
		"edit",
		"add",
		"schedule"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Rp(), a = /* @__PURE__ */ L("all"), o = q({
			get: () => a.value,
			set: (e) => {
				(e === "all" || e === "area" || e === "label") && (a.value = e);
			}
		}), s = /* @__PURE__ */ L([]), c = /* @__PURE__ */ L(null), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(/* @__PURE__ */ new Date()), f;
		Ei(() => {
			f = setInterval(() => {
				d.value = /* @__PURE__ */ new Date();
			}, 1e4);
		}), Ai(() => {
			f && clearInterval(f);
		});
		let p = q(() => !!n.hass?.entities && !!n.hass?.devices && !!n.hass?.areas), m = q(() => n.hass ? _g(n.entries, n.hass, a.value, c.value ?? [], i("group_unassigned")) : []);
		async function h() {
			if (n.hass && !l.value) {
				l.value = !0, u.value = "";
				try {
					c.value = await n.hass.callWS({ type: "config/label_registry/list" });
				} catch (e) {
					console.error("CASPER could not load Home Assistant labels", e), u.value = i("labels_error");
				} finally {
					l.value = !1;
				}
			}
		}
		ei(a, (e) => {
			e === "label" && c.value === null && h();
		}), ei(() => n.hass, (e) => {
			e && a.value === "label" && c.value === null && !u.value && h();
		}), ei(() => n.entries.map((e) => e.entity_id), (e) => {
			let t = new Set(e);
			s.value = s.value.filter((e) => t.has(e));
		});
		function g(e, t) {
			s.value = t ? s.value.filter((t) => t !== e) : [.../* @__PURE__ */ new Set([...s.value, e])];
		}
		return (t, n) => {
			let f = Ii("ha-button");
			return V(), H("section", null, [
				U("h2", null, F(R(i)("overview_title")), 1),
				U("p", vg, F(R(i)("overview_help")), 1),
				W(f, {
					disabled: e.busy,
					onClick: n[0] ||= (e) => r("add-entity")
				}, {
					default: z(() => [G(F(R(i)("add_entity")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				e.entries.length ? (V(), go(sm, {
					key: 0,
					modelValue: o.value,
					"onUpdate:modelValue": n[1] ||= (e) => o.value = e,
					class: "grouping-control",
					hass: e.hass,
					label: R(i)("group_by"),
					options: [
						{
							value: "all",
							label: R(i)("group_all")
						},
						{
							value: "area",
							label: R(i)("group_area")
						},
						{
							value: "label",
							label: R(i)("group_label")
						}
					]
				}, null, 8, [
					"modelValue",
					"hass",
					"label",
					"options"
				])) : K("", !0),
				a.value === "label" && c.value && !u.value ? (V(), go(f, {
					key: 1,
					disabled: l.value,
					onClick: h
				}, {
					default: z(() => [G(F(R(i)("labels_refresh")), 1)]),
					_: 1
				}, 8, ["disabled"])) : K("", !0),
				a.value !== "all" && !p.value ? (V(), H("p", yg, F(R(i)("group_registry_unavailable")), 1)) : a.value === "label" && l.value ? (V(), H("p", bg, F(R(i)("labels_loading")), 1)) : a.value === "label" && u.value ? (V(), H("div", xg, [G(F(u.value) + " ", 1), W(f, { onClick: h }, {
					default: z(() => [G(F(R(i)("retry")), 1)]),
					_: 1
				})])) : e.entries.length ? (V(!0), H(B, { key: 5 }, Bi(m.value, (t) => (V(), H("div", {
					key: t.id,
					class: "calendar-group"
				}, [a.value === "all" ? K("", !0) : (V(), H("h3", Sg, F(t.name), 1)), W(gg, {
					entries: t.entries,
					days: e.days,
					hass: e.hass,
					"hidden-entities": s.value,
					"entity-names": e.entityNames,
					active: e.active,
					now: d.value,
					"show-entities": "",
					onUpdate: n[2] ||= (e) => r("update", e),
					onEdit: n[3] ||= (e) => r("edit", e),
					onAdd: n[4] ||= (e) => r("add", e),
					onSchedule: n[5] ||= (e) => r("schedule", e),
					onVisibility: g
				}, null, 8, [
					"entries",
					"days",
					"hass",
					"hidden-entities",
					"entity-names",
					"active",
					"now"
				])]))), 128)) : (V(), H("p", Cg, F(R(i)("overview_empty")), 1))
			]);
		};
	}
}), Tg = { class: "muted" }, Eg = {
	key: 0,
	class: "muted"
}, Dg = {
	key: 1,
	role: "status"
}, Og = {
	key: 2,
	class: "notice error",
	role: "alert"
}, kg = {
	key: 0,
	class: "preview"
}, Ag = ["aria-label"], jg = { role: "rowgroup" }, Mg = { role: "row" }, Ng = {
	role: "columnheader",
	scope: "col"
}, Pg = {
	role: "columnheader",
	scope: "col"
}, Fg = {
	role: "columnheader",
	scope: "col"
}, Ig = {
	role: "columnheader",
	scope: "col"
}, Lg = { role: "rowgroup" }, Rg = {
	class: "preview-device",
	role: "cell"
}, zg = { class: "preview-profile" }, Bg = {
	class: "preview-time",
	role: "cell"
}, Vg = {
	class: "preview-mobile-label",
	"aria-hidden": "true"
}, Hg = { class: "preview-time-value" }, Ug = ["datetime"], Wg = {
	class: "preview-time",
	role: "cell"
}, Gg = {
	class: "preview-mobile-label",
	"aria-hidden": "true"
}, Kg = { class: "preview-time-value" }, qg = ["datetime"], Jg = {
	class: "preview-status",
	role: "cell"
}, Yg = { class: "preview-status-content" }, Xg = ["aria-label"], Zg = {
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, Qg = {
	key: 0,
	d: "m8 12 3 3 5-6"
}, $g = {
	key: 1,
	d: "M8 12h8"
}, e_ = ["aria-label"], t_ = {
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, n_ = ["aria-label", "onClick"], r_ = { key: 1 }, i_ = { id: "preview-details-title" }, a_ = { class: "preview-details-reasons" }, o_ = /* @__PURE__ */ di({
	__name: "PreviewList",
	props: {
		plan: {},
		dirty: { type: Boolean },
		active: { type: Boolean },
		hass: {},
		entityName: { type: Function },
		formatError: { type: Function }
	},
	setup(e) {
		let t = e, { t: n } = Rp(), r = /* @__PURE__ */ L("7"), i = /* @__PURE__ */ L([]), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(""), s = /* @__PURE__ */ L(0), c = /* @__PURE__ */ L(null);
		return ei(() => t.active, (e) => {
			e || (c.value = null);
		}), ei([
			() => t.active,
			r,
			() => t.plan.preview,
			s
		], async ([e, r], s, c) => {
			let l = !1;
			if (c(() => {
				l = !0;
			}), a.value = !1, o.value = "", e) {
				if (r === "7") i.value = t.plan.preview;
				else {
					a.value = !0;
					try {
						if (!t.hass) throw Error(n("not_connected"));
						let e = await t.hass.callWS({
							type: "casper_presence/get",
							preview_days: Number(r)
						});
						if (!Array.isArray(e.preview)) throw TypeError("Invalid preview response");
						l || (i.value = e.preview);
					} catch (e) {
						l || (console.error("CASPER could not load the preview", e), o.value = t.formatError(e) || n("log_unknown_error"));
					} finally {
						l || (a.value = !1);
					}
				}
			}
		}, { immediate: !0 }), (t, l) => {
			let u = Ii("ha-button");
			return V(), H("section", null, [
				U("h2", null, F(R(n)("tab_preview")), 1),
				U("p", Tg, F(R(n)("dashboard_preview_note")), 1),
				e.dirty ? (V(), H("p", Eg, F(R(n)("saved_preview")), 1)) : K("", !0),
				W(sm, {
					modelValue: r.value,
					"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
					class: "period-controls",
					hass: e.hass,
					label: R(n)("log_period"),
					options: [{
						value: "7",
						label: R(n)("preview_seven_days")
					}, {
						value: "30",
						label: R(n)("preview_thirty_days")
					}]
				}, null, 8, [
					"modelValue",
					"hass",
					"label",
					"options"
				]),
				a.value ? (V(), H("p", Dg, F(R(n)("preview_loading")), 1)) : o.value ? (V(), H("p", Og, [G(F(R(n)("preview_error", { error: o.value })) + " ", 1), W(u, { onClick: l[1] ||= (e) => s.value++ }, {
					default: z(() => [G(F(R(n)("retry")), 1)]),
					_: 1
				})])) : (V(), H(B, { key: 3 }, [i.value.length ? (V(), H("div", kg, [U("table", {
					class: "preview-table",
					role: "table",
					"aria-label": R(n)("tab_preview")
				}, [U("thead", jg, [U("tr", Mg, [
					U("th", Ng, F(R(n)("device")), 1),
					U("th", Pg, F(R(n)("preview_start")), 1),
					U("th", Fg, F(R(n)("preview_end")), 1),
					U("th", Ig, F(R(n)("preview_status")), 1)
				])]), U("tbody", Lg, [(V(!0), H(B, null, Bi(i.value, (t) => (V(), H("tr", {
					key: `${t.entry_id}:${t.source_date}`,
					role: "row"
				}, [
					U("td", Rg, [U("strong", null, F(e.entityName(t.entity_id)), 1), U("span", zg, F(R(n)("profile")) + ": " + F(e.plan.profiles.find((e) => e.id === t.profile_id)?.name ?? t.profile_id), 1)]),
					U("td", Bg, [U("span", Vg, F(R(n)("preview_start")), 1), U("span", Hg, [l[4] ||= U("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true"
					}, [U("circle", {
						cx: "12",
						cy: "12",
						r: "9"
					}), U("path", { d: "M8 12h8m-3-3 3 3-3 3" })], -1), U("time", { datetime: t.start }, F(new Date(t.start).toLocaleString(e.hass?.language.replaceAll("_", "-"), {
						timeZone: e.hass?.config.time_zone,
						dateStyle: "medium",
						timeStyle: "short"
					})), 9, Ug)])]),
					U("td", Wg, [U("span", Gg, F(R(n)("preview_end")), 1), U("span", Kg, [l[5] ||= U("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true"
					}, [U("circle", {
						cx: "12",
						cy: "12",
						r: "9"
					}), U("rect", {
						x: "9",
						y: "9",
						width: "6",
						height: "6",
						rx: "1"
					})], -1), U("time", { datetime: t.end }, F(new Date(t.end).toLocaleString(e.hass?.language.replaceAll("_", "-"), {
						timeZone: e.hass?.config.time_zone,
						dateStyle: "medium",
						timeStyle: "short"
					})), 9, qg)])]),
					U("td", Jg, [U("div", Yg, [
						U("span", {
							class: yt(["preview-status-heading", { "is-selected": t.selected }]),
							role: "img",
							"aria-label": R(n)(t.selected ? "selected" : "skipped")
						}, [(V(), H("svg", Zg, [l[6] ||= U("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}, null, -1), t.selected ? (V(), H("path", Qg)) : (V(), H("path", $g))]))], 10, Xg),
						(V(!0), H(B, null, Bi(t.selected ? [] : t.skip_reasons, (e) => (V(), H("span", {
							key: e,
							class: "preview-reason",
							role: "img",
							"aria-label": R(n)(`skip_reason_${e}`)
						}, [(V(), H("svg", t_, [e === "schedule_paused" ? (V(), H(B, { key: 0 }, [l[7] ||= U("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}, null, -1), l[8] ||= U("path", { d: "M10 9v6m4-6v6" }, null, -1)], 64)) : e === "no_activation_period" ? (V(), H(B, { key: 1 }, [l[9] ||= U("rect", {
							x: "4",
							y: "5",
							width: "16",
							height: "15",
							rx: "2"
						}, null, -1), l[10] ||= U("path", { d: "M8 3v4m8-4v4M4 10h16M8 14l8 3" }, null, -1)], 64)) : (V(), H(B, { key: 2 }, [l[11] ||= U("rect", {
							x: "4",
							y: "4",
							width: "16",
							height: "16",
							rx: "3"
						}, null, -1), l[12] ||= U("path", { d: "M8 8h.01M12 12h.01M16 16h.01" }, null, -1)], 64))]))], 8, e_))), 128)),
						t.selected ? K("", !0) : (V(), H("button", {
							key: 0,
							type: "button",
							class: "preview-info",
							"aria-label": R(n)("preview_info_for", { name: e.entityName(t.entity_id) }),
							onClick: (e) => c.value = t
						}, [...l[13] ||= [U("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [U("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}), U("path", { d: "M12 11v5M12 8h.01" })], -1)]], 8, n_))
					])])
				]))), 128))])], 8, Ag)])) : (V(), H("p", r_, F(R(n)("no_preview")), 1))], 64)),
				c.value ? (V(), go(Zp, {
					key: 4,
					class: "preview-details",
					labelledby: "preview-details-title",
					onClose: l[3] ||= (e) => c.value = null
				}, {
					default: z(() => [
						U("h3", i_, F(R(n)("preview_details")), 1),
						U("p", null, F(e.entityName(c.value.entity_id)) + ": " + F(R(n)("skipped")), 1),
						U("ul", a_, [(V(!0), H(B, null, Bi(c.value.skip_reasons, (e) => (V(), H("li", { key: e }, F(R(n)(`skip_reason_${e}`)), 1))), 128))]),
						W(u, { onClick: l[2] ||= (e) => c.value = null }, {
							default: z(() => [G(F(R(n)("close")), 1)]),
							_: 1
						})
					]),
					_: 1
				})) : K("", !0)
			]);
		};
	}
}), s_ = {
	days: 731,
	weeks: 104,
	months: 24
};
function c_(e, t = /* @__PURE__ */ new Date()) {
	let n;
	try {
		n = new Intl.DateTimeFormat("en-US", {
			timeZone: e,
			year: "numeric",
			month: "numeric",
			day: "numeric"
		}).formatToParts(t);
	} catch {
		return 730;
	}
	let r = (e) => Number(n.find((t) => t.type === e)?.value), i = r("year"), a = r("month") - 1, o = r("day"), s = i - 2, c = new Date(Date.UTC(s, a + 1, 0)).getUTCDate();
	return (Date.UTC(i, a, o) - Date.UTC(s, a, Math.min(o, c))) / 864e5;
}
var l_ = {
	week: {
		amount: 1,
		unit: "weeks"
	},
	two_weeks: {
		amount: 2,
		unit: "weeks"
	},
	month: {
		amount: 1,
		unit: "months"
	},
	three_months: {
		amount: 3,
		unit: "months"
	},
	six_months: {
		amount: 6,
		unit: "months"
	},
	year: {
		amount: 12,
		unit: "months"
	}
};
function u_(e, t, n, r) {
	return e === "custom" ? typeof t == "number" && Number.isInteger(t) && t >= 1 && t <= (n === "days" ? r : s_[n]) ? {
		amount: t,
		unit: n
	} : null : l_[e] ?? null;
}
// frontend/components/ScheduleDialog.vue?vue&type=script&setup=true&lang.ts
var d_ = { id: "schedule-dialog-title" }, f_ = {
	key: 0,
	class: "notice error",
	role: "alert"
}, p_ = { class: "row" }, m_ = { key: 1 }, h_ = { class: "muted" }, g_ = { class: "muted" }, __ = {
	key: 1,
	class: "notice",
	role: "note"
}, v_ = { key: 3 }, y_ = { id: "clear-entries-title" }, b_ = { class: "row" }, x_ = /* @__PURE__ */ di({
	__name: "ScheduleDialog",
	props: {
		hass: {},
		entity: {},
		entityName: {},
		newEntity: { type: Boolean },
		busy: { type: Boolean },
		entries: {},
		days: {},
		domains: {},
		exclude: {},
		error: {}
	},
	emits: [
		"select",
		"add-entry",
		"clear-entries",
		"learn",
		"update",
		"edit",
		"close"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Rp(), a = /* @__PURE__ */ L("week"), o = /* @__PURE__ */ L(1), s = /* @__PURE__ */ L("weeks"), c = /* @__PURE__ */ L("open"), l = /* @__PURE__ */ L(!1), u = q({
			get: () => c.value,
			set: (e) => {
				(e === "open" || e === "close") && (c.value = e);
			}
		}), d = q({
			get: () => s.value,
			set: (e) => {
				(e === "days" || e === "weeks" || e === "months") && (s.value = e);
			}
		}), f = q(() => n.hass ? c_(n.hass.config.time_zone) : 0), p = q(() => u_(a.value, o.value, s.value, f.value)), m = q(() => n.entries.filter((e) => e.entity_id === n.entity));
		function h() {
			p.value && r("learn", p.value, n.entity.startsWith("cover.") ? c.value : void 0);
		}
		function g(e) {
			let t = tm(e);
			o.value = t === "" ? "" : Number(t);
		}
		return (t, n) => {
			let c = Ii("ha-icon-button"), _ = Ii("ha-input"), v = Ii("ha-button");
			return V(), go(Zp, {
				labelledby: "schedule-dialog-title",
				onClose: n[12] ||= (e) => r("close")
			}, {
				default: z(() => [
					U("h2", d_, F(R(i)("device_schedule")), 1),
					e.error ? (V(), H("p", f_, F(e.error), 1)) : K("", !0),
					U("div", p_, [
						e.newEntity ? (V(), go(Nm, {
							key: 0,
							"model-value": e.entity,
							hass: e.hass,
							label: R(i)("device"),
							domains: e.domains,
							exclude: e.exclude,
							disabled: e.busy,
							"onUpdate:modelValue": n[0] ||= (e) => r("select", e)
						}, null, 8, [
							"model-value",
							"hass",
							"label",
							"domains",
							"exclude",
							"disabled"
						])) : (V(), H("strong", m_, F(e.entityName), 1)),
						W(c, {
							class: "icon-button",
							".label": R(i)("add_entry"),
							".disabled": !e.entity || e.busy,
							onClick: n[1] ||= (e) => r("add-entry")
						}, {
							default: z(() => [...n[13] ||= [U("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [U("path", { d: "M12 5v14M5 12h14" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"]),
						W(c, {
							class: "icon-button",
							".label": R(i)("clear_entity_entries"),
							".disabled": !e.entity || e.busy || !m.value.length,
							onClick: n[2] ||= (e) => l.value = !0
						}, {
							default: z(() => [...n[14] ||= [U("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [U("path", { d: "M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 10v7M14 10v7" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"]),
						W(sm, {
							modelValue: a.value,
							"onUpdate:modelValue": n[3] ||= (e) => a.value = e,
							hass: e.hass,
							label: R(i)("history_period"),
							disabled: e.busy,
							options: [
								{
									value: "week",
									label: R(i)("history_week")
								},
								{
									value: "two_weeks",
									label: R(i)("history_two_weeks")
								},
								{
									value: "month",
									label: R(i)("history_month")
								},
								{
									value: "three_months",
									label: R(i)("history_three_months")
								},
								{
									value: "six_months",
									label: R(i)("history_six_months")
								},
								{
									value: "year",
									label: R(i)("history_year")
								},
								{
									value: "custom",
									label: R(i)("history_custom")
								}
							]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						]),
						e.entity.startsWith("cover.") ? (V(), go(sm, {
							key: 2,
							modelValue: u.value,
							"onUpdate:modelValue": n[4] ||= (e) => u.value = e,
							hass: e.hass,
							label: R(i)("history_cover_start"),
							disabled: e.busy,
							options: [{
								value: "open",
								label: R(i)("cover_open")
							}, {
								value: "close",
								label: R(i)("cover_close")
							}]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						])) : K("", !0),
						a.value === "custom" ? (V(), H(B, { key: 3 }, [W(_, {
							type: "number",
							min: "1",
							".label": R(i)("history_amount"),
							".value": String(o.value),
							".max": s.value === "days" ? f.value : R(s_)[s.value],
							".disabled": e.busy,
							onInput: g
						}, null, 40, [
							".label",
							".value",
							".max",
							".disabled"
						]), W(sm, {
							modelValue: d.value,
							"onUpdate:modelValue": n[5] ||= (e) => d.value = e,
							hass: e.hass,
							label: R(i)("history_unit"),
							disabled: e.busy,
							options: [
								{
									value: "days",
									label: R(i)("history_unit_days")
								},
								{
									value: "weeks",
									label: R(i)("history_unit_weeks")
								},
								{
									value: "months",
									label: R(i)("history_unit_months")
								}
							]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						])], 64)) : K("", !0),
						W(c, {
							class: "icon-button",
							".label": R(i)("learn"),
							".disabled": !e.entity || e.busy || !p.value,
							onClick: h
						}, {
							default: z(() => [...n[15] ||= [U("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [U("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8M3 4v4h4M12 7v5l3 2" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"])
					]),
					U("p", h_, F(R(i)("history_period_help")), 1),
					U("p", g_, F(R(i)("calendar_help")), 1),
					e.entity ? (V(), H("p", __, F(R(i)("automation_warning")), 1)) : K("", !0),
					e.entity ? (V(), go(gg, {
						key: 2,
						entries: m.value,
						days: e.days,
						onUpdate: n[6] ||= (e) => r("update", e),
						onEdit: n[7] ||= (e) => r("edit", e)
					}, null, 8, ["entries", "days"])) : (V(), H("p", v_, F(R(i)("choose_device")), 1)),
					W(v, {
						appearance: "plain",
						onClick: n[8] ||= (e) => r("close")
					}, {
						default: z(() => [G(F(R(i)("close")), 1)]),
						_: 1
					}),
					l.value ? (V(), go(Zp, {
						key: 4,
						labelledby: "clear-entries-title",
						onClose: n[11] ||= (e) => l.value = !1
					}, {
						default: z(() => [
							U("h3", y_, F(R(i)("clear_entity_entries")), 1),
							U("p", null, F(R(i)("clear_entity_entries_confirm", { name: e.entityName })), 1),
							U("div", b_, [W(v, {
								variant: "danger",
								appearance: "accent",
								onClick: n[9] ||= (e) => {
									r("clear-entries"), l.value = !1;
								}
							}, {
								default: z(() => [G(F(R(i)("delete")), 1)]),
								_: 1
							}), W(v, {
								appearance: "plain",
								onClick: n[10] ||= (e) => l.value = !1
							}, {
								default: z(() => [G(F(R(i)("cancel")), 1)]),
								_: 1
							})])
						]),
						_: 1
					})) : K("", !0)
				]),
				_: 1
			});
		};
	}
});
// frontend/composables/usePlan.ts
function S_(e, t, n) {
	let r = /* @__PURE__ */ L(null), i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(""), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L([]), c;
	async function l(n, r = {}) {
		if (!e.hass) throw Error(t("not_connected"));
		return e.hass.callWS({
			type: `casper_presence/${n}`,
			...r
		});
	}
	function u(e) {
		if (typeof e == "object" && e && "message" in e) {
			let n = String(e.message);
			if ("code" in e && typeof e.code == "string") {
				let r = {
					invalid_plan: "error_invalid_plan",
					not_ready: "error_not_ready",
					history_error: "error_history"
				}[e.code];
				if (r) return `${t(r)}: ${n}`;
			}
			return n;
		}
		return String(e);
	}
	async function d() {
		if (i.value) return !1;
		i.value = !0;
		try {
			return r.value = await l("get"), a.value = "", !0;
		} catch (e) {
			return a.value = u(e), !1;
		} finally {
			i.value = !1;
		}
	}
	async function f() {
		if (r.value && !i.value) {
			i.value = !0;
			try {
				let e = !r.value.schedule_enabled, t = await l("set_schedule_enabled", { enabled: e });
				r.value.schedule_enabled = e, r.value.enabled = t.enabled;
				let n = await l("get");
				r.value.preview = n.preview, a.value = "";
			} catch (e) {
				a.value = u(e);
			} finally {
				i.value = !1;
			}
		}
	}
	async function p() {
		if (r.value) {
			i.value = !0;
			try {
				await l("save", {
					revision: r.value.revision,
					entries: r.value.entries,
					windows: r.value.windows,
					profiles: r.value.profiles,
					cancel_active_profile_entities: s.value
				}), o.value = !1, s.value = [], a.value = "", i.value = !1, await d();
			} catch (e) {
				a.value = u(e);
			} finally {
				i.value = !1;
			}
		}
	}
	return ei(() => e.hass, (e) => {
		e && !r.value && !i.value && !a.value && d();
	}, { immediate: !0 }), Ei(() => {
		c = setInterval(() => {
			e.hass && !i.value && (!o.value && !n() ? d() : l("get").then((e) => {
				r.value && (r.value.enabled = e.enabled, r.value.schedule_enabled = e.schedule_enabled, r.value.last_action = e.last_action, r.value.last_error = e.last_error, r.value.preview = e.preview);
			}).catch((e) => {
				a.value = u(e);
			}));
		}, 6e4);
	}), Ai(() => clearInterval(c)), {
		plan: r,
		busy: i,
		error: a,
		dirty: o,
		cancelActiveProfileEntities: s,
		request: l,
		message: u,
		load: d,
		save: p,
		toggleSchedule: f
	};
}
// frontend/helpers/history-merge.ts
var C_ = 1440, w_ = 7 * C_;
function T_(e, t, n) {
	let r = n.day * C_ + n.start, i = Math.floor((e - r - n.duration) / w_) + 1, a = Math.ceil((t - r) / w_) - 1;
	if (i > a) return null;
	let o = (e) => Math.max(i, Math.min(a, e));
	return [
		i,
		a,
		o(Math.floor((e - r) / w_)),
		o(Math.ceil((e - r) / w_)),
		o(Math.ceil((t - r - n.duration) / w_))
	].map((i) => {
		let a = r + i * w_;
		return {
			bounds: [Math.min(e, a), Math.max(t, a + n.duration)],
			distance: Math.abs(a - e)
		};
	}).sort((e, t) => e.bounds[1] - e.bounds[0] - (t.bounds[1] - t.bounds[0]) || e.distance - t.distance || e.bounds[0] - t.bounds[0])[0]?.bounds ?? null;
}
function E_(e, t) {
	let n = new Map(e.map((e, t) => [e.id, t])), r = [...e];
	for (let e of t) {
		let t = e.day * C_ + e.start, i = t + e.duration, a = e, o = 1e400, s = r.length, c = !0;
		for (; c;) {
			c = !1;
			for (let l = 0; l < r.length; l++) {
				let u = r[l];
				if (u.entity_id !== e.entity_id) continue;
				let d = T_(t, i, u);
				if (!d) continue;
				if ([t, i] = d, i - t > 524160) throw RangeError("Merged duration exceeds 52 weeks");
				let f = n.get(u.id) ?? 1e400;
				(a === e || f < o) && (a = u, o = f), s = Math.min(s, l), r.splice(l, 1), c = !0;
				break;
			}
		}
		let l = (t % w_ + w_) % w_;
		r.splice(s, 0, {
			...a,
			day: Math.floor(l / C_),
			start: l % C_,
			duration: i - t
		});
	}
	return r;
}
// frontend/components/CasperApp.vue?vue&type=script&setup=true&lang.ts
var D_ = { key: 0 }, O_ = {
	key: 0,
	class: "notice error",
	role: "alert"
}, k_ = {
	key: 1,
	class: "muted",
	role: "status"
}, A_ = { key: 1 }, j_ = {
	class: "notice error",
	role: "alert"
}, M_ = { key: 1 }, N_ = ["src"], P_ = {
	key: 0,
	class: "notice error",
	role: "alert"
}, F_ = {
	key: 1,
	class: "notice error",
	role: "status"
}, I_ = {
	key: 2,
	class: "notice",
	role: "status"
}, L_ = {
	key: 3,
	class: "notice"
}, R_ = ["aria-label"], z_ = [
	"id",
	"aria-controls",
	"aria-selected",
	"tabindex",
	"onClick"
], B_ = {
	id: "casper-preview",
	role: "tabpanel",
	"aria-labelledby": "casper-preview-tab",
	tabindex: "0"
}, V_ = {
	id: "casper-planning",
	role: "tabpanel",
	"aria-labelledby": "casper-planning-tab",
	tabindex: "0"
}, H_ = { class: "muted" }, U_ = { class: "row profile-actions" }, W_ = {
	key: 0,
	class: "muted"
}, G_ = { id: "profile-dialog-title" }, K_ = {
	key: 0,
	class: "notice error",
	role: "alert"
}, q_ = { key: 2 }, J_ = { class: "row" }, Y_ = {
	key: 0,
	class: "notice error",
	role: "alert"
}, X_ = {
	id: "casper-history",
	role: "tabpanel",
	"aria-labelledby": "casper-history-tab",
	tabindex: "0"
}, Z_ = /* @__PURE__ */ di({
	__name: "CasperApp",
	props: {
		state: {},
		iconUrl: {}
	},
	setup(e) {
		let t = e, { t: n } = Rp(), r = [
			"planning",
			"preview",
			"history"
		], i = /* @__PURE__ */ L("planning"), a = /* @__PURE__ */ L(null);
		function o() {
			i.value = "preview", Nr(() => a.value?.querySelector("#casper-preview-tab")?.focus());
		}
		function s(e) {
			let t = e.currentTarget;
			if (e.key === "Home") i.value = "planning";
			else if (e.key === "End") i.value = "history";
			else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
				let t = e.key === "ArrowRight" ? 1 : -1;
				i.value = r[(r.indexOf(i.value) + t + r.length) % r.length];
			} else return;
			e.preventDefault(), Nr(() => t.querySelector("[role=\"tab\"][aria-selected=\"true\"]")?.focus());
		}
		let c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(!1);
		async function u() {
			l.value = !1;
			try {
				await Cc([
					"ha-selector",
					"ha-checkbox",
					"ha-button",
					"ha-icon-button",
					"ha-input"
				], { discovery: "card" }), c.value = !0;
			} catch (e) {
				console.error("CASPER could not load Home Assistant controls", e), l.value = !0;
			}
		}
		Ei(u);
		let d = q(() => [
			"monday",
			"tuesday",
			"wednesday",
			"thursday",
			"friday",
			"saturday",
			"sunday"
		].map((e) => n(`days.${e}`))), f = [.../* @__PURE__ */ new Set([
			"light",
			"switch",
			"cover",
			"media_player"
		])], p = /* @__PURE__ */ L(""), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(null), _ = /* @__PURE__ */ L(null), v = /* @__PURE__ */ L(""), y = /* @__PURE__ */ L(null), b = /* @__PURE__ */ L(""), x = /* @__PURE__ */ L(cm), S = /* @__PURE__ */ L(null), C = /* @__PURE__ */ L(""), ee = /* @__PURE__ */ L(!1), te = /* @__PURE__ */ L(""), { plan: w, busy: ne, error: T, dirty: re, cancelActiveProfileEntities: E, request: D, message: ie, load: ae, save: oe, toggleSchedule: se } = S_(t.state, (e) => n(e), () => !!g.value || !!_.value || m.value || !!S.value);
		ei(() => w.value?.profiles, (e) => {
			e?.length && !e.some((e) => e.id === x.value) && (x.value = e[0].id);
		}, { immediate: !0 });
		let O = q({
			get: () => (w.value?.entries ?? []).filter((e) => (e.profile_id ?? "00000000-0000-4000-8000-000000000001") === x.value),
			set: (e) => {
				w.value && (w.value.entries = [...w.value.entries.filter((e) => (e.profile_id ?? "00000000-0000-4000-8000-000000000001") !== x.value), ...e.map((e) => ({
					...e,
					profile_id: x.value
				}))]);
			}
		}), ce = q(() => (w.value?.profiles ?? []).map((e) => ({
			value: e.id,
			label: e.name
		}))), le = q(() => w.value?.windows.some((e) => (e.profile_id ?? "00000000-0000-4000-8000-000000000001") === x.value) ?? !1);
		function ue(e) {
			C.value = e === "rename" ? w.value?.profiles.find((e) => e.id === x.value)?.name ?? "" : "", ee.value = !1, te.value = "", S.value = e;
		}
		function de() {
			if (!w.value || !S.value) return;
			let e = S.value;
			if (e === "delete") {
				if (le.value || w.value.profiles.length <= 1) {
					te.value = n("profile_delete_blocked");
					return;
				}
				let e = x.value;
				w.value.entries = w.value.entries.filter((t) => (t.profile_id ?? "00000000-0000-4000-8000-000000000001") !== e), w.value.profiles = w.value.profiles.filter((t) => t.id !== e), x.value = w.value.profiles[0].id;
			} else {
				let t = C.value.trim();
				if (!t || t.length > 100 || w.value.profiles.some((n) => n.id !== (e === "rename" ? x.value : "") && n.name.toLocaleLowerCase() === t.toLocaleLowerCase())) {
					te.value = n("profile_name_error");
					return;
				}
				if (e === "new") {
					if (w.value.profiles.length >= 100) {
						te.value = n("profile_limit");
						return;
					}
					try {
						let e = rm();
						if (ee.value && w.value.entries.length + O.value.length > 2e3) {
							te.value = n("profile_entries_limit");
							return;
						}
						let r = ee.value ? O.value.map((t) => ({
							...t,
							id: rm(),
							profile_id: e
						})) : [];
						w.value.entries.push(...r), w.value.profiles.push({
							id: e,
							name: t
						}), x.value = e;
					} catch (e) {
						te.value = ie(e);
						return;
					}
				} else {
					let e = w.value.profiles.find((e) => e.id === x.value);
					if (!e) return;
					e.name = t;
				}
			}
			re.value = !0, S.value = null;
		}
		let fe = q(() => qh(t.state.hass, [...w.value?.entries.map((e) => e.entity_id) ?? [], ...p.value ? [p.value] : []]));
		function pe(e) {
			return fe.value.get(e) ?? t.state.hass?.states[e]?.attributes.friendly_name ?? e;
		}
		function me(e) {
			let t = {
				"cover.open_cover": "action_open",
				"cover.close_cover": "action_close",
				"script.turn_on": "action_script",
				"media_player.play_media": "action_play",
				"media_player.media_stop": "action_stop"
			}[e ?? ""];
			return t ? n(t) : e?.endsWith(".turn_on") ? n("action_on") : e?.endsWith(".turn_off") ? n("action_off") : "";
		}
		let he = q(() => [.../* @__PURE__ */ new Set([...Object.values(t.state.hass?.states ?? {}).filter((e) => e.attributes.casper_control).map((e) => e.entity_id), ...h.value ? O.value.map((e) => e.entity_id).filter((e) => e !== p.value) : []])]);
		async function ge() {
			g.value = null, _.value = null, await ae() && (re.value = !1, E.value = []);
		}
		function k() {
			if (!p.value) return;
			let e;
			try {
				e = rm();
			} catch (e) {
				T.value = ie(e);
				return;
			}
			g.value = {
				id: e,
				entity_id: p.value,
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
		function _e(e) {
			return Number.isInteger(e.start) && e.start >= 0 && e.start < 1440 && Number.isInteger(e.duration) && e.duration >= 1 && e.duration <= 524160;
		}
		function ve() {
			let e = g.value;
			e && w.value && (!_e(e) || !Number.isInteger(e.jitter) || e.jitter < 0 || e.jitter > 720 || !Number.isInteger(e.probability) || e.probability < 0 || e.probability > 100 ? T.value = n("invalid_entry") : e.mode === "media" && (!e.media_id || !e.media_type) ? T.value = n("invalid_media") : e.mode === "script" && !e.script ? T.value = n("invalid_script") : (O.value = [...O.value.filter((t) => t.id !== e.id), { ...e }], g.value = null, T.value = "", re.value = !0));
		}
		function ye(e) {
			w.value && (O.value = O.value.filter((t) => t.id !== e), g.value = null, re.value = !0);
		}
		function be() {
			if (!w.value || !p.value) return;
			let e = O.value.filter((e) => e.entity_id === p.value), t = O.value.filter((e) => e.entity_id !== p.value);
			e.length && (O.value = t, E.value.some((e) => e.profile_id === x.value && e.entity_id === p.value) || E.value.push({
				profile_id: x.value,
				entity_id: p.value
			}), re.value = !0);
		}
		function xe() {
			let e;
			try {
				e = rm();
			} catch (e) {
				T.value = ie(e);
				return;
			}
			v.value = "", _.value = {
				id: e,
				start: "",
				end: "",
				enabled: !0,
				profile_id: x.value
			};
		}
		function Se(e) {
			v.value = "", _.value = {
				...e,
				profile_id: e.profile_id ?? "00000000-0000-4000-8000-000000000001"
			};
		}
		function Ce() {
			_.value = null, v.value = "";
		}
		function we() {
			let e = _.value;
			e && w.value && (!e.start || !e.end || e.end <= e.start ? v.value = n("invalid_window") : (w.value.windows = [...w.value.windows.filter((t) => t.id !== e.id), { ...e }], Ce(), T.value = "", re.value = !0));
		}
		function Te(e) {
			w.value && (w.value.windows = w.value.windows.filter((t) => t.id !== e), re.value = !0);
		}
		async function Ee(e, t) {
			if (p.value) {
				ne.value = !0;
				try {
					b.value = "", y.value = await D("learn", {
						entity_id: p.value,
						period: e,
						...t ? { cover_start: t } : {}
					}), T.value = "";
				} catch (e) {
					T.value = ie(e);
				} finally {
					ne.value = !1;
				}
			}
		}
		function De(e) {
			if (w.value) {
				try {
					O.value = E_(O.value, e);
				} catch (e) {
					if (!(e instanceof RangeError)) throw e;
					b.value = n("history_merge_error");
					return;
				}
				b.value = "", y.value = null, e.length && (re.value = !0);
			}
		}
		function Oe(e) {
			e !== p.value && (p.value = e, y.value = null, g.value = null);
		}
		function ke(e = "") {
			h.value = !e, Oe(e), m.value = !0;
		}
		function Ae(e) {
			Oe(e), k();
		}
		function je(e) {
			w.value && (O.value = O.value.map((t) => t.id === e.id ? e : t), re.value = !0);
		}
		function Me(e) {
			e.currentTarget.dispatchEvent(new Event("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, E) => {
			let D = Ii("ha-button"), _e = Ii("ha-icon-button"), Ne = Ii("ha-input"), A = Ii("ha-checkbox");
			return c.value ? R(w) ? (V(), H(B, { key: 2 }, [U("header", null, [
				e.state.narrow ? (V(), go(_e, {
					key: 0,
					class: "icon-button",
					".label": R(n)("menu"),
					onClick: Me
				}, {
					default: z(() => [...E[19] ||= [U("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true"
					}, [U("path", { d: "M3 6h18M3 12h18M3 18h18" })], -1)]]),
					_: 1
				}, 40, [".label"])) : K("", !0),
				U("img", {
					src: e.iconUrl,
					alt: ""
				}, null, 8, N_),
				E[20] ||= U("h1", null, "C.A.S.P.E.R.", -1)
			]), U("main", null, [
				R(T) ? (V(), H("p", P_, F(R(T)), 1)) : K("", !0),
				R(w).last_error ? (V(), H("p", F_, F(R(n)("last_error", { error: R(w).last_error })), 1)) : K("", !0),
				R(w).last_action ? (V(), H("p", I_, F(R(n)("last_action", {
					entity: pe(R(w).last_action.entity_id),
					phase: [R(n)(R(w).last_action.phase === "start" ? "action_start" : "action_end"), me(R(w).last_action.action)].filter(Boolean).join(" – "),
					result: R(n)(R(w).last_action.result === "success" ? "action_success" : "action_failed"),
					time: new Date(R(w).last_action.time).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })
				})), 1)) : K("", !0),
				R(re) ? (V(), H("div", L_, [
					G(F(R(n)("unsaved")) + " ", 1),
					W(D, {
						appearance: "accent",
						disabled: R(ne),
						onClick: R(oe)
					}, {
						default: z(() => [G(F(R(n)("save")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]),
					W(D, {
						appearance: "plain",
						disabled: R(ne),
						onClick: ge
					}, {
						default: z(() => [G(F(R(n)("discard")), 1)]),
						_: 1
					}, 8, ["disabled"])
				])) : K("", !0),
				W(Om, {
					plan: R(w),
					dirty: R(re),
					onOpenPreview: o
				}, null, 8, ["plan", "dirty"]),
				U("nav", {
					ref_key: "tablist",
					ref: a,
					class: "panel-tabs",
					role: "tablist",
					"aria-label": R(n)("tabs_label"),
					onKeydown: s
				}, [(V(), H(B, null, Bi(r, (e) => U("button", {
					id: `casper-${e}-tab`,
					key: e,
					type: "button",
					role: "tab",
					"aria-controls": `casper-${e}`,
					"aria-selected": i.value === e,
					tabindex: i.value === e ? 0 : -1,
					onClick: (t) => i.value = e
				}, F(R(n)(`tab_${e}`)), 9, z_)), 64))], 40, R_),
				qr(U("div", B_, [W(o_, {
					plan: R(w),
					dirty: R(re),
					active: i.value === "preview",
					hass: e.state.hass,
					"entity-name": pe,
					"format-error": R(ie)
				}, null, 8, [
					"plan",
					"dirty",
					"active",
					"hass",
					"format-error"
				])], 512), [[ds, i.value === "preview"]]),
				qr(U("div", V_, [
					W(gm, {
						draft: _.value,
						"onUpdate:draft": E[0] ||= (e) => _.value = e,
						"schedule-enabled": R(w).schedule_enabled,
						busy: R(ne),
						windows: R(w).windows,
						profiles: R(w).profiles,
						hass: e.state.hass,
						timezone: e.state.hass?.config.time_zone ?? "",
						error: v.value,
						onAdd: xe,
						onEdit: Se,
						onDelete: Te,
						onApply: we,
						onCancel: Ce,
						onToggleSchedule: R(se)
					}, null, 8, [
						"draft",
						"schedule-enabled",
						"busy",
						"windows",
						"profiles",
						"hass",
						"timezone",
						"error",
						"onToggleSchedule"
					]),
					U("section", null, [
						U("h2", null, F(R(n)("profiles")), 1),
						U("p", H_, F(R(n)("profiles_help")), 1),
						W(sm, {
							modelValue: x.value,
							"onUpdate:modelValue": E[1] ||= (e) => x.value = e,
							hass: e.state.hass,
							label: R(n)("edit_profile"),
							options: ce.value
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"options"
						]),
						U("div", U_, [
							W(D, { onClick: E[2] ||= (e) => ue("new") }, {
								default: z(() => [G(F(R(n)("profile_new")), 1)]),
								_: 1
							}),
							W(D, { onClick: E[3] ||= (e) => ue("rename") }, {
								default: z(() => [G(F(R(n)("profile_rename")), 1)]),
								_: 1
							}),
							W(D, {
								variant: "danger",
								disabled: le.value || R(w).profiles.length <= 1,
								onClick: E[4] ||= (e) => ue("delete")
							}, {
								default: z(() => [G(F(R(n)("profile_delete")), 1)]),
								_: 1
							}, 8, ["disabled"])
						]),
						le.value || R(w).profiles.length <= 1 ? (V(), H("p", W_, F(R(n)("profile_delete_blocked")), 1)) : K("", !0)
					]),
					S.value ? (V(), go(Zp, {
						key: 0,
						labelledby: "profile-dialog-title",
						onClose: E[8] ||= (e) => S.value = null
					}, {
						default: z(() => [
							U("h3", G_, F(R(n)(S.value === "new" ? "profile_new" : S.value === "rename" ? "profile_rename" : "profile_delete")), 1),
							te.value ? (V(), H("p", K_, F(te.value), 1)) : K("", !0),
							S.value === "delete" ? (V(), H("p", q_, F(R(n)("profile_delete_confirm", { name: R(w).profiles.find((e) => e.id === x.value)?.name })), 1)) : (V(), H(B, { key: 1 }, [W(Ne, {
								".label": R(n)("profile_name"),
								".value": C.value,
								onInput: E[5] ||= (e) => C.value = R(tm)(e)
							}, null, 40, [".label", ".value"]), S.value === "new" ? (V(), go(A, {
								key: 0,
								".checked": ee.value,
								onChange: E[6] ||= (e) => ee.value = R(em)(e)
							}, {
								default: z(() => [G(F(R(n)("profile_copy")), 1)]),
								_: 1
							}, 40, [".checked"])) : K("", !0)], 64)),
							U("div", J_, [W(D, {
								appearance: "accent",
								onClick: de
							}, {
								default: z(() => [G(F(R(n)(S.value === "delete" ? "delete" : "apply")), 1)]),
								_: 1
							}), W(D, {
								appearance: "plain",
								onClick: E[7] ||= (e) => S.value = null
							}, {
								default: z(() => [G(F(R(n)("cancel")), 1)]),
								_: 1
							})])
						]),
						_: 1
					})) : K("", !0),
					m.value ? (V(), go(x_, {
						key: 1,
						hass: e.state.hass,
						entity: p.value,
						"entity-name": pe(p.value),
						"new-entity": h.value,
						busy: R(ne),
						entries: O.value,
						days: d.value,
						domains: f,
						exclude: he.value,
						error: R(T),
						onSelect: Oe,
						onAddEntry: k,
						onClearEntries: be,
						onLearn: Ee,
						onUpdate: je,
						onEdit: E[9] ||= (e) => g.value = { ...e },
						onClose: E[10] ||= (e) => m.value = !1
					}, null, 8, [
						"hass",
						"entity",
						"entity-name",
						"new-entity",
						"busy",
						"entries",
						"days",
						"exclude",
						"error"
					])) : K("", !0),
					g.value ? (V(), go(Zp, {
						key: 2,
						labelledby: "entry-dialog-title",
						onClose: E[14] ||= (e) => g.value = null
					}, {
						default: z(() => [R(T) ? (V(), H("p", Y_, F(R(T)), 1)) : K("", !0), W(oh, {
							draft: g.value,
							"onUpdate:draft": E[11] ||= (e) => g.value = e,
							name: pe(g.value.entity_id),
							days: d.value,
							hass: e.state.hass,
							onApply: ve,
							onCancel: E[12] ||= (e) => g.value = null,
							onDelete: E[13] ||= (e) => ye(g.value.id)
						}, null, 8, [
							"draft",
							"name",
							"days",
							"hass"
						])]),
						_: 1
					})) : K("", !0),
					y.value ? (V(), go(Eh, {
						key: 3,
						proposals: y.value,
						"entity-name": y.value.entity_id ? pe(y.value.entity_id) : "",
						days: d.value,
						error: b.value,
						onApply: De,
						onClose: E[15] ||= (e) => y.value = null
					}, null, 8, [
						"proposals",
						"entity-name",
						"days",
						"error"
					])) : K("", !0),
					W(wg, {
						hass: e.state.hass,
						entries: O.value,
						days: d.value,
						"entity-names": fe.value,
						busy: R(ne),
						active: R(w).enabled,
						onAddEntity: E[16] ||= (e) => ke(),
						onUpdate: je,
						onEdit: E[17] ||= (e) => g.value = { ...e },
						onAdd: Ae,
						onSchedule: ke
					}, null, 8, [
						"hass",
						"entries",
						"days",
						"entity-names",
						"busy",
						"active"
					])
				], 512), [[ds, i.value === "planning"]]),
				qr(U("div", X_, [W(Hh, {
					hass: e.state.hass,
					active: i.value === "history",
					"entity-name": pe,
					"action-name": me,
					"format-error": R(ie)
				}, null, 8, [
					"hass",
					"active",
					"format-error"
				])], 512), [[ds, i.value === "history"]])
			])], 64)) : (V(), H("main", A_, [U("section", null, [E[18] ||= U("h2", null, "C.A.S.P.E.R.", -1), R(T) ? (V(), H(B, { key: 0 }, [U("p", j_, F(R(T)), 1), W(D, { onClick: R(ae) }, {
				default: z(() => [G(F(R(n)("retry")), 1)]),
				_: 1
			}, 8, ["onClick"])], 64)) : (V(), H("p", M_, F(R(n)("loading")), 1))])])) : (V(), H("main", D_, [U("section", null, [l.value ? (V(), H("p", O_, [G(F(R(n)("controls_error")) + " ", 1), U("button", { onClick: u }, F(R(n)("retry")), 1)])) : (V(), H("p", k_, F(R(n)("controls_loading")), 1))])]));
		};
	}
}), Q_ = {
	config_panel: /* @__PURE__ */ JSON.parse("{\"days\":{\"monday\":\"Mo\",\"tuesday\":\"Di\",\"wednesday\":\"Mi\",\"thursday\":\"Do\",\"friday\":\"Fr\",\"saturday\":\"Sa\",\"sunday\":\"So\"},\"retry\":\"Erneut versuchen\",\"loading\":\"Lade C.A.S.P.E.R.…\",\"menu\":\"Menü öffnen\",\"tabs_label\":\"CASPER-Bereiche\",\"tab_overview\":\"Übersicht\",\"tab_planning\":\"Planung\",\"tab_preview\":\"Vorschau\",\"tab_history\":\"Verlauf\",\"log_about\":\"Über diesen Verlauf\",\"log_help\":\"CASPER-Aktionen aus dem Home-Assistant-Protokoll. Die Verfügbarkeit hängt von den Recorder- und Protokoll-Einstellungen ab; ein erfolgreicher Aufruf garantiert keine Geräteänderung.\",\"log_period\":\"Zeitraum\",\"log_seven_days\":\"Letzte 7 Tage\",\"log_thirty_days\":\"Letzte 30 Tage\",\"log_refresh\":\"Aktualisieren\",\"log_loading\":\"Verlauf wird geladen…\",\"log_error\":\"Das Home-Assistant-Protokoll konnte nicht geladen werden: {error}\",\"log_unknown_error\":\"Unbekannter Fehler\",\"log_empty\":\"Keine CASPER-Protokolleinträge gefunden.\",\"log_limit\":\"Die 200 neuesten Einträge werden angezeigt.\",\"log_action_unknown\":\"Aktion nicht aufgezeichnet\",\"enable\":\"Steuerung fortsetzen\",\"disable\":\"Steuerung pausieren\",\"last_error\":\"Letzter Ausführungsfehler: {error}\",\"last_action\":\"Letzte Aktion: {entity} · {phase} · {result} · {time}\",\"action_start\":\"Start\",\"action_end\":\"Ende\",\"action_success\":\"ausgeführt\",\"action_failed\":\"fehlgeschlagen\",\"action_on\":\"Einschalten\",\"action_off\":\"Ausschalten\",\"action_open\":\"Öffnen\",\"action_close\":\"Schliessen\",\"action_script\":\"Script starten\",\"action_play\":\"Medium abspielen\",\"action_stop\":\"Wiedergabe stoppen\",\"unsaved\":\"Ungespeicherte Änderungen.\",\"save\":\"Änderungen speichern\",\"discard\":\"Verwerfen und neu laden\",\"control_on\":\"Steuerung: aktiv\",\"control_off\":\"Steuerung: inaktiv\",\"dashboard_title\":\"Deine Anwesenheitsübersicht\",\"dashboard_intro\":\"Deine Zeitpläne und die Anwesenheitssteuerung auf einen Blick.\",\"dashboard_simulation\":\"Anwesenheitssteuerung\",\"dashboard_active\":\"Aktiv\",\"dashboard_inactive\":\"Inaktiv\",\"dashboard_in_period\":\"Ein Aktivierungszeitraum läuft.\",\"dashboard_outside_period\":\"Die Steuerung ist zurzeit nicht aktiv.\",\"dashboard_schedule\":\"Freigabe\",\"dashboard_enabled\":\"Freigegeben\",\"dashboard_paused\":\"Pausiert\",\"dashboard_skipped\":\"Ausgelassen: {count}\",\"dashboard_preview_note\":\"Nur eine Vorschau; die Ausführung ist nicht garantiert.\",\"schedule_on\":\"Die Steuerung ist freigegeben und läuft während aktivierter Zeiträume.\",\"schedule_off\":\"Die Steuerung ist pausiert; es werden keine Geräte geschaltet.\",\"schedule_enable\":\"Steuerung fortsetzen\",\"schedule_disable\":\"Steuerung pausieren\",\"activation_periods\":\"Aktivierungszeiträume\",\"control_help\":\"Geräteaktionen laufen nur zu ihren geplanten Zeiten innerhalb eines aktiven Aktivierungszeitraums. Verpasste Aktionen werden nicht nachgeholt. Beim Pausieren oder am Ende eines Aktivierungszeitraums werden Geräte nicht verändert.\",\"inactive\":\"(inaktiv)\",\"edit\":\"Bearbeiten\",\"delete\":\"Löschen\",\"profiles\":\"Profile\",\"profile\":\"Profil\",\"edit_profile\":\"Zu bearbeitendes Profil\",\"profiles_help\":\"Jedes Profil hat einen eigenen Wochenplan. Wähle für jeden Aktivierungszeitraum ein Profil. Die Auswahl hier ändert nur die Bearbeitungsansicht.\",\"profile_new\":\"Neues Profil\",\"profile_rename\":\"Profil umbenennen\",\"profile_delete\":\"Profil löschen\",\"profile_name\":\"Profilname\",\"profile_copy\":\"Einträge aus dem ausgewählten Profil kopieren\",\"profile_name_error\":\"Gib einen eindeutigen Namen mit höchstens 100 Zeichen ein.\",\"profile_limit\":\"Es sind höchstens 100 Profile möglich.\",\"profile_entries_limit\":\"Durch das Kopieren würde die Grenze von 2.000 Einträgen über alle Profile hinweg überschritten.\",\"profile_delete_blocked\":\"Mindestens ein Profil muss erhalten bleiben. Ein Profil mit zugeordnetem Aktivierungszeitraum kann nicht gelöscht werden.\",\"profile_delete_confirm\":\"{name} und alle zugehörigen Wocheneinträge löschen? Die Änderung wird beim Speichern wirksam.\",\"add_window\":\"Aktivierungszeitraum hinzufügen\",\"edit_window\":\"Aktivierungszeitraum bearbeiten\",\"timezone\":\"Zeitzone von Home Assistant: {zone}\",\"start\":\"Start\",\"end\":\"Ende\",\"active\":\"Aktiv\",\"apply\":\"Übernehmen\",\"cancel\":\"Abbrechen\",\"device_schedule\":\"Geräte-Wochenplan\",\"device\":\"Gerät\",\"select_device\":\"Gerät auswählen\",\"entity_picker_loading\":\"Lade Entity-Auswahl…\",\"entity_picker_error\":\"Die Home-Assistant-Entity-Auswahl konnte nicht geladen werden.\",\"controls_loading\":\"Lade Home-Assistant-Bedienelemente…\",\"controls_error\":\"Die Home-Assistant-Bedienelemente konnten nicht geladen werden.\",\"diagnostics_control_error\":\"Das Home-Assistant-Diagnosefeld konnte nicht geladen werden.\",\"selection_error\":\"Bitte wähle eine gültige Option aus.\",\"action_picker_error\":\"Bitte wähle eine gültige Aktion aus.\",\"add_entity\":\"Neue Entity hinzufügen\",\"add_entry\":\"Eintrag hinzufügen\",\"clear_entity_entries\":\"Alle Einträge dieser Entity entfernen\",\"clear_entity_entries_confirm\":\"Alle Einträge für {name} entfernen? Beim Speichern werden auch vorgemerkte Endaktionen gelöscht, ohne das Gerät zu schalten. Andere Entities und Aktivierungszeiträume bleiben unverändert.\",\"add_entry_for\":\"Eintrag für {name} hinzufügen\",\"schedule_for\":\"Wochenplan für {name} öffnen\",\"history_period\":\"Historienzeitraum\",\"learn\":\"Historie auswerten\",\"history_week\":\"Letzte Woche\",\"history_two_weeks\":\"Letzte 2 Wochen\",\"history_month\":\"Letzter Monat\",\"history_three_months\":\"Letzte 3 Monate\",\"history_six_months\":\"Letztes halbes Jahr\",\"history_year\":\"Letztes Jahr\",\"history_custom\":\"Benutzerdefiniert\",\"history_amount\":\"Anzahl\",\"history_unit\":\"Einheit\",\"history_unit_days\":\"Tage\",\"history_unit_weeks\":\"Wochen\",\"history_unit_months\":\"Monate\",\"history_period_help\":\"Rückblickend ab heute; ausgewertet werden vollständig vergangene Tage. Maximal zwei Jahre. Die Recorder-Aufbewahrung kann den Zeitraum einschränken.\",\"calendar_help\":\"Einträge verschieben oder am oberen und unteren Rand deren Start und Ende ändern. Per Tastatur: Eintrag öffnen und Zeiten oder Knöpfe verwenden. Dargestellt ist je ein exemplarischer Termin; er wiederholt sich wöchentlich.\",\"automation_warning\":\"Andere Automatisierungen können diese Entity auch während C.A.S.P.E.R. verändern. Prüfe deren Zeitpläne auf Konflikte; C.A.S.P.E.R. deaktiviert sie nicht.\",\"time\":\"Zeit\",\"week_label\":\"{day}, Woche {week}\",\"week_heading\":\"Woche {week}\",\"add_day\":\"Tag hinzufügen\",\"add_week\":\"Woche hinzufügen\",\"calendar_touch_edit\":\"Ziehen und Anpassen\",\"calendar_touch_on\":\"an\",\"calendar_touch_off\":\"aus\",\"event_label\":\"{day} {time}, {duration} Minuten; bearbeiten\",\"resize_label\":\"Dauer von {day} {time} ändern; alternativ Eintrag bearbeiten\",\"start_resize_label\":\"Start von {day} {time} ändern; alternativ Eintrag bearbeiten\",\"entity_event_label\":\"{name}, {day} {time}, {duration} Minuten; bearbeiten\",\"entity_resize_label\":\"Dauer von {name}, {day} {time} ändern; alternativ Eintrag bearbeiten\",\"entity_start_resize_label\":\"Start von {name}, {day} {time} ändern; alternativ Eintrag bearbeiten\",\"calendar_icon_error\":\"Die Home-Assistant-Icons konnten nicht vollständig geladen werden.\",\"calendar_clock_error\":\"Die aktuelle Zeit in der Home-Assistant-Zeitzone kann nicht angezeigt werden.\",\"current_time\":\"Aktuelle Zeit: {time}\",\"choose_device\":\"Wähle ein Gerät aus.\",\"entry\":\"Eintrag: {name}\",\"weekday\":\"Wochentag\",\"duration\":\"Dauer\",\"duration_error\":\"Bitte eine Dauer zwischen einer Minute und 52 Wochen eingeben.\",\"earlier\":\"Start fünf Minuten früher\",\"later\":\"Start fünf Minuten später\",\"shorter\":\"Dauer fünf Minuten kürzer\",\"longer\":\"Dauer fünf Minuten länger\",\"start_minus\":\"Start −5\",\"start_plus\":\"Start +5\",\"duration_minus\":\"Dauer −5\",\"duration_plus\":\"Dauer +5\",\"jitter\":\"Zufallsabweichung ± Minuten\",\"jitter_label\":\"Zufallsabweichung {minutes} Minuten\",\"random_timing\":\"Zufallsabweichung ±5 Minuten\",\"probability\":\"Häufigkeit\",\"probability_always\":\"Immer (100 %)\",\"probability_very_often\":\"Sehr oft (90 %)\",\"probability_often\":\"Oft (75 %)\",\"probability_half\":\"50–50 (50 %)\",\"probability_error\":\"Bitte wähle eine gültige Häufigkeit aus.\",\"actions\":\"Aktionen\",\"on_start\":\"Beim Start\",\"power_on\":\"Gerät einschalten / öffnen\",\"play_media\":\"Medium abspielen\",\"run_script\":\"Home-Assistant-Script ausführen\",\"cover_action\":\"Cover steuern\",\"cover_start\":\"Cover beim Start\",\"cover_open\":\"Öffnen\",\"cover_close\":\"Schliessen\",\"history_cover_start\":\"Intervalle auswerten, die beginnen mit\",\"media_id\":\"Medien-ID\",\"media_type\":\"Medientyp\",\"script\":\"Script\",\"select\":\"Bitte auswählen\",\"on_end\":\"Am Ende\",\"power_off\":\"Gerät ausschalten / schliessen\",\"stop_media\":\"Wiedergabe stoppen\",\"no_action\":\"Keine Aktion\",\"jitter_help\":\"Die Zufallsabweichung verschiebt Start und Ende gemeinsam. Bei Script-Aktionen steuert das Script das Gerät selbst.\",\"history_title\":\"Historienvorschläge\",\"history_usable_days\":\"Auswertbare Tage: {days}\",\"history_merge_error\":\"Überlappende Einträge können nicht zusammengeführt werden, weil die gemeinsame Dauer 52 Wochen überschreitet.\",\"history_entity\":\"Ausgewertete Entity: {entity}\",\"history_entity_missing\":\"Die ausgewertete Entity kann nicht bestätigt werden. Starte Home Assistant nach dem C.A.S.P.E.R.-Update neu und lade diese Seite erneut.\",\"history_coverage\":\"Vollständig vergangene Tage mit bekannten Zuständen werden für die Häufigkeit verwendet. Prüfe Recorder-Aufbewahrung und Ausschlüsse, falls weniger Tage als erwartet auswertbar sind.\",\"history_partial\":\"Tage mit teilweiser Aufzeichnung und vollständigen Intervallen: {days}. Sie zählen nur für tatsächlich beobachtete Intervalle; die Wahrscheinlichkeiten können deshalb weniger aussagekräftig sein.\",\"history_help\":\"Bitte prüfen: Die Wahrscheinlichkeit entspricht der beobachteten Häufigkeit. Aufgezeichnete Änderungen durch Automatisierungen und frühere CASPER-Aktionen werden berücksichtigt; C.A.S.P.E.R. unterscheidet deren Ursachen nicht.\",\"history_diagnostics\":\"Historien-Diagnose\",\"history_diagnostics_help\":\"Zur Fehlersuche kannst du diese Zusammenfassung kopieren und teilen. Sie enthält Datumsangaben, die Zeitzone, tägliche Zustandsanzahlen und Ausgangszustände, aber keinen Entity-Namen und keine genauen Schaltzeiten. Prüfe sie vor dem Teilen; es wird nichts automatisch übertragen.\",\"history_diagnostics_missing\":\"Die Diagnose ist nicht verfügbar. Starte Home Assistant nach dem C.A.S.P.E.R.-Update neu und lade diese Seite erneut.\",\"history_probability\":\"Wahrscheinlichkeit: {probability} %\",\"history_observed\":\"{observed} von {total} Tagen\",\"next_day\":\"(nächster Tag)\",\"apply_selected\":\"Ausgewählte übernehmen\",\"no_history\":\"Keine vollständigen passenden Intervalle gefunden.\",\"close\":\"Schliessen\",\"overview_title\":\"Alle Einträge\",\"overview_help\":\"Wochenplan aller Entities, einschliesslich ungespeicherter Änderungen. Die Auswahl blendet Entities nur in dieser Ansicht ein oder aus. Farbige Lampen zeigen ihre aktuelle Lichtfarbe, falls verfügbar; andere Farben werden automatisch zugewiesen.\",\"overview_empty\":\"Noch keine Einträge vorhanden.\",\"overview_hidden\":\"Alle Entities sind in dieser Ansicht ausgeblendet.\",\"entity_info_for\":\"Informationen zu {name} anzeigen\",\"group_by\":\"Kalender gruppieren nach\",\"group_all\":\"Keine Gruppierung\",\"group_area\":\"Bereich\",\"group_label\":\"Label\",\"group_unassigned\":\"Ohne Zuordnung\",\"group_registry_unavailable\":\"Bereiche und Labels sind noch nicht verfügbar. Bitte warte auf Home Assistant oder wähle keine Gruppierung.\",\"labels_loading\":\"Lade Labels…\",\"labels_error\":\"Die Home-Assistant-Labels konnten nicht geladen werden.\",\"labels_refresh\":\"Labels aktualisieren\",\"preview\":\"Vorschau der nächsten sieben Tage\",\"open_preview\":\"Vorschau öffnen\",\"saved_preview\":\"Die Vorschau zeigt den zuletzt gespeicherten Plan.\",\"preview_seven_days\":\"Nächste 7 Tage\",\"preview_thirty_days\":\"Nächste 30 Tage\",\"preview_loading\":\"Vorschau wird geladen…\",\"preview_error\":\"Die Vorschau konnte nicht geladen werden: {error}\",\"selected\":\"ausgewählt\",\"skipped\":\"diesmal ausgelassen\",\"no_preview\":\"Keine geplanten Einträge.\",\"preview_start\":\"Beginn\",\"preview_end\":\"Ende\",\"preview_status\":\"Status\",\"preview_details\":\"Vorschau-Details\",\"preview_info_for\":\"Vorschau-Details für {name}\",\"skip_reason_schedule_paused\":\"Steuerung pausiert\",\"skip_reason_no_activation_period\":\"kein passender Aktivierungszeitraum\",\"skip_reason_random\":\"zufällig nicht ausgewählt\",\"not_connected\":\"Home Assistant ist nicht verbunden\",\"invalid_entry\":\"Bitte gültige Zeiten, Dauer und Zufallswerte eingeben.\",\"invalid_media\":\"Bitte Medien-ID und Medientyp eingeben.\",\"invalid_script\":\"Bitte ein Script auswählen.\",\"invalid_window\":\"Bitte einen gültigen Start und ein späteres Ende eingeben.\",\"error_invalid_plan\":\"Der Plan konnte nicht gespeichert werden\",\"error_not_ready\":\"C.A.S.P.E.R. ist nicht bereit\",\"error_history\":\"Die Historie konnte nicht ausgewertet werden\"}"),
	entity: {
		switch: { schedule: { name: "Anwesenheitssteuerung" } },
		calendar: { activation_periods: { name: "Aktivierungszeiträume" } },
		sensor: {
			next_activation: { name: "Nächste Aktivierung" },
			next_deactivation: { name: "Nächste Deaktivierung" },
			next_device_action: { name: "Nächste geplante Geräteaktion" },
			last_action: { name: "Letzte Geräteaktion" },
			last_error: {
				name: "Zuletzt aufgezeichneter Fehler",
				state: {
					none: "Kein Fehler aufgezeichnet",
					recorded: "Fehler aufgezeichnet"
				}
			}
		}
	},
	config: {
		step: { user: {
			title: "CASPER",
			description: "CASPER einrichten. Die Anwesenheitssteuerung ist zunächst inaktiv."
		} },
		abort: { already_configured: "CASPER ist bereits eingerichtet." }
	}
}, $_ = {
	config_panel: /* @__PURE__ */ JSON.parse("{\"days\":{\"monday\":\"Mon\",\"tuesday\":\"Tue\",\"wednesday\":\"Wed\",\"thursday\":\"Thu\",\"friday\":\"Fri\",\"saturday\":\"Sat\",\"sunday\":\"Sun\"},\"retry\":\"Retry\",\"loading\":\"Loading C.A.S.P.E.R.…\",\"menu\":\"Open menu\",\"tabs_label\":\"CASPER sections\",\"tab_overview\":\"Overview\",\"tab_planning\":\"Planning\",\"tab_preview\":\"Preview\",\"tab_history\":\"History\",\"log_about\":\"About this history\",\"log_help\":\"CASPER actions from the Home Assistant logbook. Availability depends on Recorder and Logbook settings; a successful call does not guarantee a device changed.\",\"log_period\":\"Period\",\"log_seven_days\":\"Last 7 days\",\"log_thirty_days\":\"Last 30 days\",\"log_refresh\":\"Refresh\",\"log_loading\":\"Loading history…\",\"log_error\":\"Unable to load the Home Assistant logbook: {error}\",\"log_unknown_error\":\"Unknown error\",\"log_empty\":\"No CASPER logbook entries found.\",\"log_limit\":\"Showing the 200 most recent entries.\",\"log_action_unknown\":\"Action details unavailable\",\"enable\":\"Resume control\",\"disable\":\"Pause control\",\"last_error\":\"Last execution error: {error}\",\"last_action\":\"Last action: {entity} · {phase} · {result} · {time}\",\"action_start\":\"Start\",\"action_end\":\"End\",\"action_success\":\"completed\",\"action_failed\":\"failed\",\"action_on\":\"turn on\",\"action_off\":\"turn off\",\"action_open\":\"open\",\"action_close\":\"close\",\"action_script\":\"run script\",\"action_play\":\"play media\",\"action_stop\":\"stop playback\",\"unsaved\":\"Unsaved changes.\",\"save\":\"Save changes\",\"discard\":\"Discard and reload\",\"control_on\":\"Control: active\",\"control_off\":\"Control: inactive\",\"dashboard_title\":\"Your presence overview\",\"dashboard_intro\":\"Your schedules and presence control at a glance.\",\"dashboard_simulation\":\"Presence control\",\"dashboard_active\":\"Active\",\"dashboard_inactive\":\"Inactive\",\"dashboard_in_period\":\"An activation period is in progress.\",\"dashboard_outside_period\":\"Control is not active right now.\",\"dashboard_schedule\":\"Control availability\",\"dashboard_enabled\":\"Enabled\",\"dashboard_paused\":\"Paused\",\"dashboard_skipped\":\"Skipped: {count}\",\"dashboard_preview_note\":\"Preview only; execution is not guaranteed.\",\"schedule_on\":\"Control is enabled and runs during enabled activation periods.\",\"schedule_off\":\"Control is paused; no device actions will run.\",\"schedule_enable\":\"Resume control\",\"schedule_disable\":\"Pause control\",\"activation_periods\":\"Activation periods\",\"control_help\":\"Devices are controlled only at scheduled times inside an enabled activation period. Missed actions are not replayed. Pausing the schedule or ending an activation period does not change devices.\",\"inactive\":\"(inactive)\",\"edit\":\"Edit\",\"delete\":\"Delete\",\"profiles\":\"Profiles\",\"profile\":\"Profile\",\"edit_profile\":\"Profile to edit\",\"profiles_help\":\"Each profile has its own weekly schedule. Choose a profile for each activation period. Selecting a profile here only changes what you edit.\",\"profile_new\":\"New profile\",\"profile_rename\":\"Rename profile\",\"profile_delete\":\"Delete profile\",\"profile_name\":\"Profile name\",\"profile_copy\":\"Copy entries from the selected profile\",\"profile_name_error\":\"Enter a unique name of up to 100 characters.\",\"profile_limit\":\"At most 100 profiles are allowed.\",\"profile_entries_limit\":\"Copying these entries would exceed the limit of 2,000 entries across all profiles.\",\"profile_delete_blocked\":\"Keep at least one profile. A profile assigned to an activation period cannot be deleted.\",\"profile_delete_confirm\":\"Delete {name} and all its weekly entries? This change takes effect when you save.\",\"add_window\":\"Add activation period\",\"edit_window\":\"Edit activation period\",\"timezone\":\"Home Assistant time zone: {zone}\",\"start\":\"Start\",\"end\":\"End\",\"active\":\"Active\",\"apply\":\"Apply\",\"cancel\":\"Cancel\",\"device_schedule\":\"Device weekly schedule\",\"device\":\"Device\",\"select_device\":\"Select a device\",\"entity_picker_loading\":\"Loading entity selector…\",\"entity_picker_error\":\"Unable to load the Home Assistant entity selector.\",\"controls_loading\":\"Loading Home Assistant controls…\",\"controls_error\":\"Unable to load Home Assistant controls.\",\"diagnostics_control_error\":\"Unable to load the Home Assistant diagnostics field.\",\"selection_error\":\"Please choose a valid option.\",\"action_picker_error\":\"Please select a valid action.\",\"add_entity\":\"Add new entity\",\"add_entry\":\"Add entry\",\"clear_entity_entries\":\"Remove all entries for this entity\",\"clear_entity_entries_confirm\":\"Remove all entries for {name}? Saving also cancels its pending end actions without changing the device. Other entities and activation periods are not affected.\",\"add_entry_for\":\"Add entry for {name}\",\"schedule_for\":\"Open weekly schedule for {name}\",\"history_period\":\"History period\",\"learn\":\"Analyse history\",\"history_week\":\"Last week\",\"history_two_weeks\":\"Last 2 weeks\",\"history_month\":\"Last month\",\"history_three_months\":\"Last 3 months\",\"history_six_months\":\"Last 6 months\",\"history_year\":\"Last year\",\"history_custom\":\"Custom\",\"history_amount\":\"Amount\",\"history_unit\":\"Unit\",\"history_unit_days\":\"Days\",\"history_unit_weeks\":\"Weeks\",\"history_unit_months\":\"Months\",\"history_period_help\":\"Looking back from today; only fully elapsed days are analysed. Maximum two years. Recorder retention may limit the available history.\",\"calendar_help\":\"Drag entries to move them, or drag their top and bottom edges to change the start and end. With a keyboard, open an entry and use the fields or buttons. Each displayed entry is an example of a weekly recurrence.\",\"automation_warning\":\"Other automations can also change this entity while C.A.S.P.E.R. is running. Review their schedules to avoid conflicts; C.A.S.P.E.R. does not disable them.\",\"time\":\"Time\",\"week_label\":\"{day}, week {week}\",\"week_heading\":\"Week {week}\",\"add_day\":\"Add day\",\"add_week\":\"Add week\",\"calendar_touch_edit\":\"Drag and resize\",\"calendar_touch_on\":\"on\",\"calendar_touch_off\":\"off\",\"event_label\":\"{day} {time}, {duration} minutes; edit\",\"resize_label\":\"Change duration of {day} {time}; alternatively edit the entry\",\"start_resize_label\":\"Change start of {day} {time}; alternatively edit the entry\",\"entity_event_label\":\"{name}, {day} {time}, {duration} minutes; edit\",\"entity_resize_label\":\"Change duration of {name}, {day} {time}; alternatively edit the entry\",\"entity_start_resize_label\":\"Change start of {name}, {day} {time}; alternatively edit the entry\",\"calendar_icon_error\":\"Unable to load all Home Assistant icons.\",\"calendar_clock_error\":\"Unable to display the current time in the Home Assistant time zone.\",\"current_time\":\"Current time: {time}\",\"choose_device\":\"Choose a device.\",\"entry\":\"Entry: {name}\",\"weekday\":\"Day of week\",\"duration\":\"Duration\",\"duration_error\":\"Enter a duration between one minute and 52 weeks.\",\"earlier\":\"Start five minutes earlier\",\"later\":\"Start five minutes later\",\"shorter\":\"Duration five minutes shorter\",\"longer\":\"Duration five minutes longer\",\"start_minus\":\"Start −5\",\"start_plus\":\"Start +5\",\"duration_minus\":\"Duration −5\",\"duration_plus\":\"Duration +5\",\"jitter\":\"Random variation ± minutes\",\"jitter_label\":\"Random variation {minutes} minutes\",\"random_timing\":\"Random time variation ±5 minutes\",\"probability\":\"Frequency\",\"probability_always\":\"Always (100%)\",\"probability_very_often\":\"Very often (90%)\",\"probability_often\":\"Often (75%)\",\"probability_half\":\"50–50 (50%)\",\"probability_error\":\"Select a valid frequency.\",\"actions\":\"Actions\",\"on_start\":\"At start\",\"power_on\":\"Turn on / open device\",\"play_media\":\"Play media\",\"run_script\":\"Run Home Assistant script\",\"cover_action\":\"Control cover\",\"cover_start\":\"Cover at start\",\"cover_open\":\"Open\",\"cover_close\":\"Close\",\"history_cover_start\":\"Analyse intervals starting with\",\"media_id\":\"Media ID\",\"media_type\":\"Media type\",\"script\":\"Script\",\"select\":\"Please select\",\"on_end\":\"At end\",\"power_off\":\"Turn off / close device\",\"stop_media\":\"Stop playback\",\"no_action\":\"No action\",\"jitter_help\":\"Random variation shifts the start and end together. For script actions, the script controls the device.\",\"history_title\":\"History suggestions\",\"history_usable_days\":\"Usable days: {days}\",\"history_merge_error\":\"Overlapping entries cannot be merged because the combined duration exceeds 52 weeks.\",\"history_entity\":\"Analysed entity: {entity}\",\"history_entity_missing\":\"The analysed entity cannot be confirmed. Restart Home Assistant after updating C.A.S.P.E.R. and reload this page.\",\"history_coverage\":\"Complete past days with known states are used for frequency estimates. Check Recorder retention and exclusions if fewer days are usable than expected.\",\"history_partial\":\"Partially recorded days with complete intervals: {days}. They count only for intervals actually observed, so probabilities can be less representative.\",\"history_help\":\"Please review: probability reflects observed frequency. Recorded changes from automations and earlier CASPER actions are included; C.A.S.P.E.R. does not distinguish their causes.\",\"history_diagnostics\":\"History diagnostics\",\"history_diagnostics_help\":\"For troubleshooting, you can copy and share this summary. It contains dates, the time zone, daily state counts and starting states, but no entity name or exact switching times. Review it before sharing; nothing is sent automatically.\",\"history_diagnostics_missing\":\"Diagnostics are unavailable. Restart Home Assistant after updating C.A.S.P.E.R. and reload this page.\",\"history_probability\":\"Probability: {probability}%\",\"history_observed\":\"{observed} of {total} days\",\"next_day\":\"(next day)\",\"apply_selected\":\"Apply selected\",\"no_history\":\"No complete matching intervals found.\",\"close\":\"Close\",\"overview_title\":\"All entries\",\"overview_help\":\"Weekly schedule for all entities, including unsaved changes. Selecting entities only changes this view. Colour-capable lights use their current light colour when available; other colours are assigned automatically.\",\"overview_empty\":\"No entries yet.\",\"overview_hidden\":\"All entities are hidden in this view.\",\"entity_info_for\":\"Show information for {name}\",\"group_by\":\"Group calendars by\",\"group_all\":\"No grouping\",\"group_area\":\"Area\",\"group_label\":\"Label\",\"group_unassigned\":\"Unassigned\",\"group_registry_unavailable\":\"Areas and labels are not available yet. Wait for Home Assistant or choose no grouping.\",\"labels_loading\":\"Loading labels…\",\"labels_error\":\"Unable to load Home Assistant labels.\",\"labels_refresh\":\"Refresh labels\",\"preview\":\"Next seven days\",\"open_preview\":\"Open preview\",\"saved_preview\":\"The preview shows the last saved plan.\",\"preview_seven_days\":\"Next 7 days\",\"preview_thirty_days\":\"Next 30 days\",\"preview_loading\":\"Loading preview…\",\"preview_error\":\"Unable to load the preview: {error}\",\"selected\":\"selected\",\"skipped\":\"skipped this time\",\"no_preview\":\"No scheduled entries.\",\"preview_start\":\"Start\",\"preview_end\":\"End\",\"preview_status\":\"Status\",\"preview_details\":\"Preview details\",\"preview_info_for\":\"Preview details for {name}\",\"skip_reason_schedule_paused\":\"control paused\",\"skip_reason_no_activation_period\":\"no matching activation period\",\"skip_reason_random\":\"not selected randomly\",\"not_connected\":\"Home Assistant is not connected\",\"invalid_entry\":\"Enter valid times, duration and randomisation values.\",\"invalid_media\":\"Enter a media ID and media type.\",\"invalid_script\":\"Select a script.\",\"invalid_window\":\"Enter a valid start and a later end.\",\"error_invalid_plan\":\"Unable to save the plan\",\"error_not_ready\":\"C.A.S.P.E.R. is not ready\",\"error_history\":\"Unable to analyse history\"}"),
	entity: {
		switch: { schedule: { name: "Presence control" } },
		calendar: { activation_periods: { name: "Activation periods" } },
		sensor: {
			next_activation: { name: "Next activation" },
			next_deactivation: { name: "Next deactivation" },
			next_device_action: { name: "Next planned device action" },
			last_action: { name: "Last device action" },
			last_error: {
				name: "Last recorded error",
				state: {
					none: "No error recorded",
					recorded: "Error recorded"
				}
			}
		}
	},
	config: {
		step: { user: {
			title: "CASPER",
			description: "Set up CASPER. Presence control is initially inactive."
		} },
		abort: { already_configured: "CASPER is already configured." }
	}
};
// frontend/i18n.ts
function e1() {
	return Lp({
		legacy: !1,
		locale: "en",
		fallbackLocale: "en",
		messages: {
			de: Q_.config_panel,
			en: $_.config_panel
		}
	});
}
function t1(e) {
	return e.toLowerCase().split(/[-_]/)[0] === "de" ? "de" : "en";
}
// frontend/style.css?inline
var n1 = ":host{--primary-color:#18787b;--text-primary-color:#fff;color:var(--primary-text-color);background:var(--primary-background-color);min-height:100vh;display:block}*{box-sizing:border-box}ha-button{--wa-color-brand-fill-loud:var(--primary-color);--ha-color-fill-primary-loud-hover:#115c5f;--ha-color-fill-primary-loud-active:#0e4e50;--ha-button-height:38px;--ha-button-border-radius:8px}header{background:var(--app-header-background-color,var(--card-background-color));z-index:3;align-items:center;gap:12px;padding:14px 20px;display:flex;position:sticky;top:0}header h1{flex:1;margin:0;font-size:1.4rem}header img{border-radius:9px;width:42px;height:42px}main{max-width:1500px;margin:auto;padding:20px}section{background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 1px 5px #0002);border-radius:12px;margin-bottom:16px;padding:18px}.panel-tabs{border:1px solid var(--divider-color,#888);background:var(--card-background-color);border-radius:12px;gap:6px;width:fit-content;max-width:100%;margin:0 auto 18px;padding:5px;display:flex;overflow-x:auto}.panel-tabs button{border:0;border-radius:8px;padding:10px 18px;font-weight:600}.panel-tabs button[aria-selected=true]{color:#fff;background:var(--primary-color)}.panel-tabs button:focus-visible{outline-color:#e7a12d}[role=tabpanel]:focus-visible{outline-offset:3px;outline:2px solid #18787b}h2{margin:0 0 12px;font-size:1.15rem}h3{margin:16px 0 10px;font-size:1rem}.dashboard{padding:0;overflow:hidden}.dashboard-hero{color:#fff;background:radial-gradient(circle at 90% 10%,#1b7b83 0,#0000 38%),linear-gradient(120deg,#102e57,#174a70);flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px;padding:28px;display:flex;position:relative}.dashboard-hero h2{margin:0 0 6px;font-size:1.65rem}.dashboard-hero p{color:#e4f2f5;margin:0}.dashboard-hero .dashboard-eyebrow{color:#ffcf69;letter-spacing:.14em;margin-bottom:8px;font-size:.75rem;font-weight:700}.dashboard-hero-status{background:#102e57a6;border:1px solid #ffffff70;border-radius:999px;align-items:center;gap:8px;padding:8px 12px;font-size:.9rem;font-weight:600;display:flex}.dashboard-status-dot{background:#ffc15a;border-radius:50%;flex:0 0 10px;width:10px;height:10px}.dashboard-status-dot.active{background:#70e4d6}.dashboard-cards{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:16px;display:grid}.dashboard-card{border:1px solid var(--divider-color,#888);background:var(--card-background-color);overflow-wrap:anywhere;border-top:4px solid #238e91;border-radius:10px;min-width:0;padding:16px}.dashboard-card h3{color:var(--secondary-text-color);margin:0 0 10px;font-size:.85rem}.dashboard-card strong{font-size:1.25rem;display:block}.dashboard-card strong span{font-size:.9rem}.dashboard-card p{color:var(--secondary-text-color);margin:8px 0 0;font-size:.9rem;line-height:1.4}.dashboard-schedule{border-top-color:#e7a12d}.dashboard-preview{border-top-color:#4a80b8}.dashboard-card .dashboard-note{font-size:.8rem}.dashboard-link{margin-top:12px;font-size:.9rem;font-weight:600}.period-controls{width:fit-content;max-width:100%;margin:14px 0}.log-help summary{color:var(--secondary-text-color);cursor:pointer;font-size:.9rem}.log-entry{align-items:center;gap:8px;min-width:0;display:flex}.list .log-result{color:var(--success-color,#2e7d32);flex:0 0 22px;display:inline-flex}.log-result.failed{color:var(--error-color,#b22)}.log-result svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;width:22px;height:22px}.log-history time{color:var(--secondary-text-color);font-size:.9rem}.row{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.profile-actions{margin-top:12px}.entity-picker{flex:280px;min-width:0;max-width:100%}.entity-picker ha-selector{width:100%;display:block}.ha-field{min-width:180px;max-width:100%}label{gap:4px;font-size:.9rem;display:grid}input,select,button{font:inherit;border:1px solid var(--divider-color,#888);color:var(--primary-text-color);background:var(--card-background-color);border-radius:6px;padding:7px 9px}input[type=checkbox]{width:18px;height:18px}button{cursor:pointer;min-height:38px}button:disabled{cursor:not-allowed;opacity:.55}button.primary{color:var(--text-primary-color,white);background:var(--primary-color);border-color:var(--primary-color)}button.danger{color:var(--error-color,#b22)}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--primary-color);outline-offset:2px}.notice{border-left:4px solid var(--warning-color,#efb000);background:var(--secondary-background-color);margin-bottom:12px;padding:12px}.error{border-color:var(--error-color,#b22)}dialog{box-sizing:border-box;width:min(800px,100vw - 24px);max-height:calc(100dvh - 24px);color:var(--primary-text-color);background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 4px 20px #0005);border:0;border-radius:12px;padding:20px;overflow:auto}dialog::backdrop{background:#0008}dialog h3:first-child{margin-top:0}.muted{color:var(--secondary-text-color);font-size:.9rem}.history-diagnostics{box-sizing:border-box;width:100%;max-width:100%;color:var(--primary-text-color);background:var(--secondary-background-color)}.history-coverage{background:var(--secondary-background-color);border-radius:6px;padding:5px 9px;font-weight:600;display:inline-block}.history-actions{margin-top:16px}.proposal-groups{gap:12px;margin:16px 0;display:grid}.proposal-group{border:1px solid var(--divider-color);border-radius:8px;min-width:0;padding:8px}.proposal-group legend{padding:0 6px;font-weight:600}.proposal{cursor:pointer;border-radius:6px;align-items:flex-start;gap:10px;padding:9px;display:flex}.proposal+.proposal{border-top:1px solid var(--divider-color)}.proposal::part(base){align-items:flex-start}.proposal-content{gap:3px;min-width:0;display:grid}.calendar-legend{flex-wrap:wrap;gap:8px 14px;margin:12px 0;display:flex}.grouping-control{width:fit-content;margin:12px 0}.calendar-group+.calendar-group{margin-top:20px}.legend-item{overflow-wrap:anywhere;border:1px solid var(--divider-color,#888);border-radius:8px;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;padding:6px;display:flex}.legend-label{align-items:center;gap:6px;display:inline-flex}.legend-icon{border-radius:6px;flex:0 0 28px;justify-content:center;align-items:center;height:28px;display:inline-flex}.legend-icon ha-icon,.legend-icon ha-state-icon,.event-move ha-icon,.event-move ha-state-icon{--mdc-icon-size:18px;width:18px;height:18px}.icon-button{--ha-icon-button-size:40px}.icon-button svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;width:20px;height:20px}.list{margin:0;padding:0;list-style:none}.list li{border-bottom:1px solid var(--divider-color);flex-wrap:wrap;align-items:center;gap:8px;padding:8px 0;display:flex}.list li span{flex:1}.calendar-scroll{border:1px solid var(--divider-color);border-radius:8px;max-height:72vh;overflow:auto}.calendar-scroll.touch-editing{outline:3px solid var(--primary-color,#03a9f4);outline-offset:-3px}.calendar-touch-toggle{display:none}.calendar-touch-toggle.active{border-color:var(--primary-color);box-shadow:inset 0 0 0 1px var(--primary-color)}.calendar{--calendar-header-height:36px;grid-template-columns:55px repeat(7,minmax(110px,1fr));min-width:825px;display:grid}.time-heading,.week-heading,.day-heading{background:var(--card-background-color);text-align:center;border-bottom:1px solid var(--divider-color);padding:8px;position:sticky}.time-heading{z-index:4;grid-row:span 2;top:0}.week-heading{z-index:3;height:var(--calendar-header-height);border-left:1px solid var(--divider-color);font-weight:600;top:0}.day-heading{top:var(--calendar-header-height);z-index:2;height:var(--calendar-header-height)}.hours,.day-column{height:1056px;position:relative}.hours span{color:var(--secondary-text-color);font-size:.75rem;position:absolute;right:6px;transform:translateY(-50%)}.day-column{border-left:1px solid var(--divider-color);background:repeating-linear-gradient(to bottom, transparent 0, transparent 43px, var(--divider-color) 43px, var(--divider-color) 44px)}.current-time{background:var(--error-color,#db4437);z-index:2;pointer-events:none;height:2px;position:absolute;left:0;right:0}.event{background:var(--primary-color);color:var(--text-primary-color,white);z-index:1;border-radius:6px;flex-direction:column;min-height:22px;font-size:.78rem;display:flex;position:absolute;left:3px;right:3px;overflow:hidden;box-shadow:0 1px 4px #0004}.event.disabled{opacity:.5}.event-move{color:inherit;text-align:left;touch-action:none;cursor:grab;background:0 0;border:0;border-radius:0;flex:1;min-height:0;padding:3px 4px;overflow:hidden}.event-probability{float:right;background:#0002;border-radius:4px;margin-left:3px;padding:1px 3px;font-size:.7rem;font-weight:700}.event-move ha-icon,.event-move ha-state-icon{vertical-align:middle}.event-name{text-overflow:ellipsis;white-space:nowrap;vertical-align:middle;max-width:calc(100% - 20px);font-weight:600;display:inline-block;overflow:hidden}.event-resize{color:inherit;cursor:ns-resize;touch-action:none;background:#0003;border:0;border-radius:0;height:10px;min-height:10px;padding:0;line-height:10px}@media (any-pointer:coarse){.calendar-touch-toggle{display:inline-block}.calendar-scroll:not(.touch-editing) .event-move,.calendar-scroll:not(.touch-editing) .event-resize{touch-action:auto}}.preview{border:1px solid var(--divider-color,#888);border-radius:8px;max-height:min(60vh,560px);overflow:auto}.preview-table{border-collapse:collapse;table-layout:fixed;text-align:left;width:100%}.preview-table th{z-index:1;background:var(--secondary-background-color);color:var(--secondary-text-color);font-size:.85rem;position:sticky;top:0}.preview-table th,.preview-table td{vertical-align:top;border-bottom:1px solid var(--divider-color,#888);overflow-wrap:anywhere;padding:12px}.preview-table tr:last-child td{border-bottom:0}.preview-table th:first-child{width:29%}.preview-table th:nth-child(2),.preview-table th:nth-child(3){width:19%}.preview-profile{color:var(--secondary-text-color);margin-top:4px;font-size:.85rem;display:block}.preview-time-value{align-items:flex-start;gap:7px;display:flex}.preview-status-content{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.preview-time-value svg,.preview-status svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;flex:0 0 18px;width:18px;height:18px}.preview-time-value svg{color:var(--secondary-text-color)}.preview-status-heading,.preview-reason{display:inline-flex}.preview-status-heading svg,.preview-reason svg{color:color-mix(in srgb, var(--warning-color,#a15c00) 55%, var(--primary-text-color) 45%)}.preview-status-heading.is-selected svg{color:color-mix(in srgb, var(--success-color,#2e7d32) 55%, var(--primary-text-color) 45%)}.preview-info{width:44px;height:44px;color:color-mix(in srgb, var(--primary-color) 55%, var(--primary-text-color) 45%);background:0 0;border:0;border-radius:50%;justify-content:center;align-items:center;padding:0;display:inline-flex}.preview-info:hover{background:var(--secondary-background-color)}.preview-details{width:min(440px,100vw - 24px)}.preview-details-reasons{line-height:1.6}.preview-mobile-label{display:none}@media (width<=700px){.preview{border:0;max-height:65vh}.preview-table,.preview-table tbody,.preview-table tr,.preview-table td{display:block}.preview-table thead{clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.preview-table tr{border:1px solid var(--divider-color,#888);border-radius:8px;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:10px;padding:14px;display:grid}.preview-table td{border:0;min-width:0;padding:0}.preview-device,.preview-status{grid-column:1/-1}.preview-mobile-label{color:var(--secondary-text-color);margin-bottom:4px;font-size:.8rem;display:block}}@media (width<=600px){main{padding:10px}section{padding:12px}header{padding:10px}.panel-tabs{width:100%}.panel-tabs button{flex:1;padding:10px 6px;font-size:.85rem}.dashboard{padding:0}.dashboard-hero{padding:20px}.dashboard-cards{grid-template-columns:1fr;padding:12px}}@media (width<=420px){header{flex-wrap:wrap}header .primary{flex:100%}}", r1 = new URL("icon.png", import.meta.url).href, i1 = class extends Me {
	static properties = {
		hass: { attribute: !1 },
		narrow: { type: Boolean }
	};
	static styles = a(n1);
	state = /* @__PURE__ */ Xn({
		hass: null,
		narrow: !1
	});
	app = null;
	i18n = e1();
	connectedCallback() {
		super.connectedCallback(), this.updateComplete.then(() => {
			if (this.isConnected && !this.app) {
				let e = this.renderRoot.querySelector("#app");
				if (!e) throw Error("CASPER panel container is missing");
				this.app = Ks(Z_, {
					state: this.state,
					iconUrl: r1
				}), this.app.use(this.i18n), this.app.mount(e);
			}
		});
	}
	disconnectedCallback() {
		this.app?.unmount(), this.app = null, super.disconnectedCallback();
	}
	willUpdate() {
		this.state.hass = this.hass ?? null, this.state.narrow = !!this.narrow, this.i18n.global.locale.value = t1(this.hass?.language ?? "en");
	}
	render() {
		return he`<div id="app"></div>`;
	}
};
customElements.define("casper-panel", i1);
