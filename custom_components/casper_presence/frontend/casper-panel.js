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
var C = globalThis, ee = (e) => e, te = C.trustedTypes, w = te ? te.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ne = "$lit$", T = `lit$${Math.random().toFixed(9).slice(2)}$`, re = "?" + T, E = `<${re}>`, D = document, ie = () => D.createComment(""), ae = (e) => e === null || typeof e != "object" && typeof e != "function", oe = Array.isArray, se = (e) => oe(e) || typeof e?.[Symbol.iterator] == "function", O = "[ 	\n\f\r]", ce = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, le = /-->/g, ue = />/g, de = RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), fe = /'/g, pe = /"/g, me = /^(?:script|style|textarea|title)$/i, he = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), ge = Symbol.for("lit-noChange"), _e = Symbol.for("lit-nothing"), ve = /* @__PURE__ */ new WeakMap(), ye = D.createTreeWalker(D, 129);
function be(e, t) {
	if (!oe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return w === void 0 ? t : w.createHTML(t);
}
var xe = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ce;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === ce ? c[1] === "!--" ? o = le : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = de) : (me.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = de) : o = ue : o === de ? c[0] === ">" ? (o = i ?? ce, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? de : c[3] === "\"" ? pe : fe) : o === pe || o === fe ? o = de : o === le || o === ue ? o = ce : (o = de, i = void 0);
		let d = o === de && e[t + 1].startsWith("/>") ? " " : "";
		a += o === ce ? n + E : l >= 0 ? (r.push(s), n.slice(0, l) + ne + n.slice(l) + T + d) : n + T + (l === -2 ? t : d);
	}
	return [be(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Se = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = xe(t, n);
		if (this.el = e.createElement(l, r), ye.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = ye.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ne)) {
					let t = u[o++], n = i.getAttribute(e).split(T), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? De : r[1] === "?" ? Oe : r[1] === "@" ? ke : Ee
					}), i.removeAttribute(e);
				} else e.startsWith(T) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (me.test(i.tagName)) {
					let e = i.textContent.split(T), t = e.length - 1;
					if (t > 0) {
						i.textContent = te ? te.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], ie()), ye.nextNode(), c.push({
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
function Ce(e, t, n = e, r) {
	if (t === ge) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ae(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = Ce(e, i._$AS(e, t.values), i, r)), t;
}
var we = class {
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
		ye.currentNode = r;
		let i = ye.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new Te(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ae(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = ye.nextNode(), a++);
		}
		return ye.currentNode = D, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, Te = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = _e, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = Ce(this, e, t), ae(e) ? e === _e || e == null || e === "" ? (this._$AH !== _e && this._$AR(), this._$AH = _e) : e !== this._$AH && e !== ge && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? se(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== _e && ae(this._$AH) ? this._$AA.nextSibling.data = e : this.T(D.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Se.createElement(be(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new we(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ve.get(e.strings);
		return t === void 0 && ve.set(e.strings, t = new Se(e)), t;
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
}, Ee = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = _e, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = _e;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = Ce(this, e, t, 0), a = !ae(e) || e !== this._$AH && e !== ge, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = Ce(this, r[n + o], t, o), s === ge && (s = this._$AH[o]), a ||= !ae(s) || s !== this._$AH[o], s === _e ? e = _e : e !== _e && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === _e ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, De = class extends Ee {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === _e ? void 0 : e;
	}
}, Oe = class extends Ee {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== _e);
	}
}, ke = class extends Ee {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = Ce(this, e, t, 0) ?? _e) === ge) return;
		let n = this._$AH, r = e === _e && n !== _e || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== _e && (n === _e || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Ae = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		Ce(this, e);
	}
};
(0, C.litHtmlPolyfillSupport)?.(Se, Te), (C.litHtmlVersions ??= []).push("3.3.3");
var je = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new Te(t.insertBefore(ie(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Me = globalThis, Ne = class extends S {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = je(t, this.renderRoot, this.renderOptions);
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
Ne._$litElement$ = !0, Ne.finalized = !0, Me.litElementHydrateSupport?.({ LitElement: Ne }), (0, Me.litElementPolyfillSupport)?.({ LitElement: Ne }), (Me.litElementVersions ??= []).push("4.2.2");
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Pe(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var k = {}, Fe = [], Ie = () => {}, Le = () => !1, Re = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ze = (e) => e.startsWith("onUpdate:"), Be = Object.assign, Ve = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, He = Object.prototype.hasOwnProperty, A = (e, t) => He.call(e, t), j = Array.isArray, Ue = (e) => Xe(e) === "[object Map]", We = (e) => Xe(e) === "[object Set]", Ge = (e) => Xe(e) === "[object Date]", M = (e) => typeof e == "function", Ke = (e) => typeof e == "string", qe = (e) => typeof e == "symbol", N = (e) => typeof e == "object" && !!e, Je = (e) => (N(e) || M(e)) && M(e.then) && M(e.catch), Ye = Object.prototype.toString, Xe = (e) => Ye.call(e), Ze = (e) => Xe(e).slice(8, -1), Qe = (e) => Xe(e) === "[object Object]", $e = (e) => Ke(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, et = /* @__PURE__ */ Pe(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), tt = 1e4, nt = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > tt && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, rt = /-\w/g, it = /* @__PURE__ */ nt((e) => e.replace(rt, (e) => e.slice(1).toUpperCase())), at = /\B([A-Z])/g, ot = /* @__PURE__ */ nt((e) => e.replace(at, "-$1").toLowerCase()), st = /* @__PURE__ */ nt((e) => e.charAt(0).toUpperCase() + e.slice(1)), ct = /* @__PURE__ */ nt((e) => e ? `on${st(e)}` : ""), lt = (e, t) => !Object.is(e, t), ut = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, dt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ft = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, pt, mt = () => pt ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ht(e) {
	if (j(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = Ke(r) ? yt(r) : ht(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (Ke(e) || N(e)) return e;
}
var gt = /;(?![^(]*\))/g, _t = /:([^]+)/, vt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function yt(e) {
	let t = {};
	return e.replace(vt, (e) => e.startsWith("/*") ? "" : e).split(gt).forEach((e) => {
		if (e) {
			let n = e.split(_t);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function bt(e) {
	let t = "";
	if (Ke(e)) t = e;
	else if (j(e)) for (let n = 0; n < e.length; n++) {
		let r = bt(e[n]);
		r && (t += r + " ");
	}
	else if (N(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var xt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", St = /* @__PURE__ */ Pe(xt);
xt + "";
function Ct(e) {
	return !!e || e === "";
}
function wt(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ot(e[i], t[i], n);
	return r;
}
function Tt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ot(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Et(e, t, n) {
	let r = Ue(e), i = Ue(t);
	if (r || i || (r = We(e), i = We(t), r || i)) return r && i ? Tt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = A(e, r), a = A(t, r);
		if (i && !a || !i && a || !Ot(e[r], t[r], n)) return !1;
	}
	return kt(e) === kt(t);
}
function Dt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ot(e, t, n) {
	if (e === t) return !0;
	let r = Ge(e), i = Ge(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = qe(e), i = qe(t), r || i ? e === t : (r = j(e), i = j(t), r || i ? r && i ? Dt(e, t, n, wt) : !1 : (r = N(e), i = N(t), r || i ? !r || !i ? !1 : Dt(e, t, n, Et) : String(e) === String(t))));
}
function kt(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Xe(e) : String(e);
}
var At = (e) => !!(e && e.__v_isRef === !0), P = (e) => Ke(e) ? e : e == null ? "" : j(e) || N(e) && (e.toString === Ye || !M(e.toString)) ? At(e) ? P(e.value) : JSON.stringify(e, jt, 2) : String(e), jt = (e, t) => At(t) ? jt(e, t.value) : Ue(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Mt(t, r) + " =>"] = n, e), {}) } : We(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Mt(e)) } : qe(t) ? Mt(t) : N(t) && !j(t) && !Qe(t) ? String(t) : t, Mt = (e, t = "") => qe(e) ? `Symbol(${e.description ?? t})` : e, Nt, Pt = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && Nt && (Nt.active ? (this.parent = Nt, this.index = (Nt.scopes || (Nt.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = Nt;
			try {
				return Nt = this, e();
			} finally {
				Nt = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Nt, Nt = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (Nt === this) Nt = this.prevScope;
			else {
				let e = Nt;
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
function Ft(e) {
	return new Pt(e);
}
function It() {
	return Nt;
}
function Lt(e, t = !1) {
	Nt && (Nt.active ? Nt.cleanups.push(e) : e());
}
var Rt, zt = /* @__PURE__ */ new WeakSet(), Bt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Nt && (Nt.active ? Nt.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, zt.has(this) && (zt.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Wt(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, rn(this), qt(this);
		let e = Rt, t = $t;
		Rt = this, $t = !0;
		try {
			return this.fn();
		} finally {
			Jt(this), Rt = e, $t = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Zt(e);
			this.deps = this.depsTail = void 0, rn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? zt.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Yt(this) && this.run();
	}
	get dirty() {
		return Yt(this);
	}
}, Vt = 0, Ht, Ut;
function Wt(e, t = !1) {
	e.flags |= 8, t ? (e.next = Ut, Ut = e) : (e.next = Ht, Ht = e);
}
function Gt() {
	Vt++;
}
function Kt() {
	if (--Vt > 0) return;
	if (Ut) {
		let e = Ut;
		for (Ut = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ht;) {
		let t = Ht;
		for (Ht = void 0; t;) {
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
function qt(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Jt(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Zt(r), Qt(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Yt(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Xt(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Xt(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === an) || (e.globalVersion = an, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Yt(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Rt, r = $t;
	Rt = e, $t = !0;
	try {
		qt(e);
		let n = e.fn(e._value);
		(t.version === 0 || lt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Rt = n, $t = r, Jt(e), e.flags &= -3;
	}
}
function Zt(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Zt(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Qt(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var $t = !0, en = [];
function tn() {
	en.push($t), $t = !1;
}
function nn() {
	let e = en.pop();
	$t = e === void 0 || e;
}
function rn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Rt;
		Rt = void 0;
		try {
			t();
		} finally {
			Rt = e;
		}
	}
}
var an = 0, on = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, sn = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Rt || !$t || Rt === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Rt) t = this.activeLink = new on(Rt, this), Rt.deps ? (t.prevDep = Rt.depsTail, Rt.depsTail.nextDep = t, Rt.depsTail = t) : Rt.deps = Rt.depsTail = t, cn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Rt.depsTail, t.nextDep = void 0, Rt.depsTail.nextDep = t, Rt.depsTail = t, Rt.deps === t && (Rt.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, an++, this.notify(e);
	}
	notify(e) {
		Gt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Kt();
		}
	}
};
function cn(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) cn(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var ln = /* @__PURE__ */ new WeakMap(), un = /* @__PURE__ */ Symbol(""), dn = /* @__PURE__ */ Symbol(""), fn = /* @__PURE__ */ Symbol("");
function pn(e, t, n) {
	if ($t && Rt) {
		let t = ln.get(e);
		t || ln.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new sn()), r.map = t, r.key = n), r.track();
	}
}
function mn(e, t, n, r, i, a) {
	let o = ln.get(e);
	if (!o) {
		an++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Gt(), t === "clear") o.forEach(s);
	else {
		let i = j(e), a = i && $e(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === fn || !qe(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(fn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(un)), Ue(e) && s(o.get(dn)));
				break;
			case "delete":
				i || (s(o.get(un)), Ue(e) && s(o.get(dn)));
				break;
			case "set": Ue(e) && s(o.get(un));
		}
	}
	Kt();
}
function hn(e) {
	let t = /* @__PURE__ */ F(e);
	return t === e || (pn(t, "iterate", fn), /* @__PURE__ */ nr(e)) ? t : /* @__PURE__ */ tr(e) ? /* @__PURE__ */ er(e) ? t.map((e) => or(ar(e))) : t.map(or) : t.map(ar);
}
function gn(e) {
	return pn(e = /* @__PURE__ */ F(e), "iterate", fn), e;
}
var _n = (e) => or(ar(e));
function vn(e) {
	return /* @__PURE__ */ tr(e) ? /* @__PURE__ */ er(e) ? _n : or : ar;
}
var yn = {
	__proto__: null,
	[Symbol.iterator]() {
		return bn(this, Symbol.iterator, vn(this));
	},
	concat(...e) {
		return hn(this).concat(...e.map((e) => j(e) ? hn(e) : e));
	},
	entries() {
		let e = vn(this);
		return bn(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return Cn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Cn(this, "filter", e, t, (e) => e.map(vn(this)), arguments);
	},
	find(e, t) {
		return Cn(this, "find", e, t, (e) => vn(this)(e), arguments);
	},
	findIndex(e, t) {
		return Cn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Cn(this, "findLast", e, t, (e) => vn(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return Cn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return Cn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Tn(this, "includes", e);
	},
	indexOf(...e) {
		return Tn(this, "indexOf", e);
	},
	join(e) {
		return hn(this).join(e);
	},
	lastIndexOf(...e) {
		return Tn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return Cn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return En(this, "pop");
	},
	push(...e) {
		return En(this, "push", e);
	},
	reduce(e, ...t) {
		return wn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return wn(this, "reduceRight", e, t);
	},
	shift() {
		return En(this, "shift");
	},
	some(e, t) {
		return Cn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return En(this, "splice", e);
	},
	toReversed() {
		return hn(this).toReversed();
	},
	toSorted(e) {
		return hn(this).toSorted(e);
	},
	toSpliced(...e) {
		return hn(this).toSpliced(...e);
	},
	unshift(...e) {
		return En(this, "unshift", e);
	},
	values() {
		return bn(this, "values", vn(this));
	}
};
function bn(e, t, n) {
	let r = gn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ nr(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => xn(a.next(), n), i !== Sn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => xn(a._next(), n);
	}
	return a;
}
function xn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Sn = Array.prototype;
function Cn(e, t, n, r, i, a) {
	let o = gn(e), s = o !== e && !/* @__PURE__ */ nr(e), c = o[t];
	if (c !== Sn[t]) {
		let t = c.apply(e, a);
		return s ? ar(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = vn(e);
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
function wn(e, t, n, r) {
	let i = gn(e), a = i !== e && !/* @__PURE__ */ nr(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = vn(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? vn(e)(c) : c;
}
function Tn(e, t, n) {
	let r = /* @__PURE__ */ F(e);
	pn(r, "iterate", fn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ rr(n[0]) ? (n[0] = /* @__PURE__ */ F(n[0]), r[t](...n)) : i;
}
function En(e, t, n = []) {
	tn(), Gt();
	let r = (/* @__PURE__ */ F(e))[t].apply(e, n);
	return Kt(), nn(), r;
}
var Dn = /* @__PURE__ */ Pe("__proto__,__v_isRef,__isVue"), On = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(qe));
function kn(e) {
	qe(e) || (e = String(e));
	let t = /* @__PURE__ */ F(this);
	return pn(t, "has", e), t.hasOwnProperty(e);
}
var An = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Jn : qn : i ? Kn : Gn).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = j(e);
		if (!r) {
			let e;
			if (a && (e = yn[t])) return e;
			if (t === "hasOwnProperty") return kn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ sr(e) ? e : n);
		if ((qe(t) ? On.has(t) : Dn(t)) || (r || pn(e, "get", t), i)) return o;
		if (/* @__PURE__ */ sr(o)) {
			let e = a && $e(t) ? o : o.value;
			return r && N(e) ? /* @__PURE__ */ Qn(e) : e;
		}
		return N(o) ? r ? /* @__PURE__ */ Qn(o) : /* @__PURE__ */ Xn(o) : o;
	}
}, jn = class extends An {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = j(e) && $e(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ tr(i);
			if (!/* @__PURE__ */ nr(n) && !/* @__PURE__ */ tr(n) && (i = /* @__PURE__ */ F(i), n = /* @__PURE__ */ F(n)), !a && /* @__PURE__ */ sr(i) && !/* @__PURE__ */ sr(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : A(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ sr(e) ? e : r);
		return e === /* @__PURE__ */ F(r) && s && (o ? lt(n, i) && mn(e, "set", t, n, i) : mn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = A(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && mn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return qe(t) && On.has(t) || pn(e, "has", t), n;
	}
	ownKeys(e) {
		return pn(e, "iterate", j(e) ? "length" : un), Reflect.ownKeys(e);
	}
}, Mn = class extends An {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Nn = /* @__PURE__ */ new jn(), Pn = /* @__PURE__ */ new Mn(), Fn = /* @__PURE__ */ new jn(!0), In = (e) => e, Ln = (e) => Reflect.getPrototypeOf(e);
function Rn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ F(i), o = Ue(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? In : t ? or : ar;
		return !t && pn(a, "iterate", c ? dn : un), Be(Object.create(l), { next() {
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
function zn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Bn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ F(r), a = /* @__PURE__ */ F(n);
			e || (lt(n, a) && pn(i, "get", n), pn(i, "get", a));
			let { has: o } = Ln(i), s = t ? In : e ? or : ar;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && pn(/* @__PURE__ */ F(t), "iterate", un), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ F(n), i = /* @__PURE__ */ F(t);
			return e || (lt(t, i) && pn(r, "has", t), pn(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ F(a), s = t ? In : e ? or : ar;
			return !e && pn(o, "iterate", un), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return Be(n, e ? {
		add: zn("add"),
		set: zn("set"),
		delete: zn("delete"),
		clear: zn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ F(this), r = Ln(n), i = /* @__PURE__ */ F(e), a = !t && !/* @__PURE__ */ nr(e) && !/* @__PURE__ */ tr(e) ? i : e;
			return r.has.call(n, a) || lt(e, a) && r.has.call(n, e) || lt(i, a) && r.has.call(n, i) || (n.add(a), mn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ nr(n) || /* @__PURE__ */ tr(n) || (n = /* @__PURE__ */ F(n));
			let r = /* @__PURE__ */ F(this), { has: i, get: a } = Ln(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ F(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? lt(n, s) && mn(r, "set", e, n, s) : mn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ F(this), { has: n, get: r } = Ln(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ F(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && mn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ F(this), t = e.size !== 0, n = e.clear();
			return t && mn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Rn(r, e, t);
	}), n;
}
function Vn(e, t) {
	let n = Bn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(A(n, i) && i in r ? n : r, i, a);
}
var Hn = { get: /* @__PURE__ */ Vn(!1, !1) }, Un = { get: /* @__PURE__ */ Vn(!1, !0) }, Wn = { get: /* @__PURE__ */ Vn(!0, !1) }, Gn = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), Jn = /* @__PURE__ */ new WeakMap();
function Yn(e) {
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
function Xn(e) {
	return /* @__PURE__ */ tr(e) ? e : $n(e, !1, Nn, Hn, Gn);
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
	return $n(e, !1, Fn, Un, Kn);
}
// @__NO_SIDE_EFFECTS__
function Qn(e) {
	return $n(e, !0, Pn, Wn, qn);
}
function $n(e, t, n, r, i) {
	if (!N(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Yn(Ze(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function er(e) {
	return /* @__PURE__ */ tr(e) ? /* @__PURE__ */ er(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function tr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function nr(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function rr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ F(t) : e;
}
function ir(e) {
	return !A(e, "__v_skip") && Object.isExtensible(e) && dt(e, "__v_skip", !0), e;
}
var ar = (e) => N(e) ? /* @__PURE__ */ Xn(e) : e, or = (e) => N(e) ? /* @__PURE__ */ Qn(e) : e;
// @__NO_SIDE_EFFECTS__
function sr(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return lr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function cr(e) {
	return lr(e, !0);
}
function lr(e, t) {
	return /* @__PURE__ */ sr(e) ? e : new ur(e, t);
}
var ur = class {
	constructor(e, t) {
		this.dep = new sn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ F(e), this._value = t ? e : ar(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ nr(e) || /* @__PURE__ */ tr(e);
		e = n ? e : /* @__PURE__ */ F(e), lt(e, t) && (this._rawValue = e, this._value = n ? e : ar(e), this.dep.trigger());
	}
};
function L(e) {
	return /* @__PURE__ */ sr(e) ? e.value : e;
}
var dr = {
	get: (e, t, n) => t === "__v_raw" ? e : L(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ sr(i) && !/* @__PURE__ */ sr(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function fr(e) {
	return /* @__PURE__ */ er(e) ? e : new Proxy(e, dr);
}
var pr = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new sn(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function mr(e) {
	return new pr(e);
}
var hr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new sn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = an - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Rt !== this) return Wt(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Xt(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function gr(e, t, n = !1) {
	let r, i;
	return M(e) ? r = e : (r = e.get, i = e.set), new hr(r, i, n);
}
var _r = {}, vr = /* @__PURE__ */ new WeakMap(), yr = void 0;
function br(e, t = !1, n = yr) {
	if (n) {
		let t = vr.get(n);
		t || vr.set(n, t = []), t.push(e);
	}
}
function xr(e, t, n = k) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c, onStop: l } = n, u = (e) => i ? e : /* @__PURE__ */ nr(e) || i === !1 || i === 0 ? Sr(e, 1) : Sr(e), d, f, p, m, h = !1, g = !1;
	if (/* @__PURE__ */ sr(e) ? (f = () => e.value, h = /* @__PURE__ */ nr(e)) : /* @__PURE__ */ er(e) ? (f = () => u(e), h = !0) : j(e) ? (g = !0, h = e.some((e) => /* @__PURE__ */ er(e) || /* @__PURE__ */ nr(e)), f = () => e.map((e) => {
		if (/* @__PURE__ */ sr(e)) return e.value;
		if (/* @__PURE__ */ er(e)) return u(e);
		if (M(e)) return c ? c(e, 2) : e();
	})) : f = M(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (p) {
			tn();
			try {
				p();
			} finally {
				nn();
			}
		}
		let t = yr;
		yr = d;
		try {
			return c ? c(e, 3, [m]) : e(m);
		} finally {
			yr = t;
		}
	} : Ie, t && i) {
		let e = f, t = i === !0 ? 1e400 : i;
		f = () => Sr(e(), g ? t + 1 : t);
	}
	let _ = It(), v = () => {
		d.stop(), _ && _.active && Ve(_.effects, d);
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
	let b = g ? Array(e.length).fill(_r) : _r, x = (e) => {
		if (!y && d.flags & 1 && (d.dirty || e)) {
			if (t) {
				let n = d.run();
				if (e || i || h || (g ? n.some((e, t) => lt(e, b[t])) : lt(n, b))) {
					let e = yr;
					tn();
					try {
						p && p(), yr = d;
						let e = [
							n,
							b === _r ? void 0 : g && b[0] === _r ? [] : b,
							m
						];
						b = n, c ? c(t, 3, e) : t(...e);
					} finally {
						yr = e, nn();
					}
				}
			} else d.run();
		}
	};
	return s && s(x), d = new Bt(f), d.scheduler = o ? () => o(x, !1) : x, m = (e) => br(e, !1, d), p = d.onStop = () => {
		let e = vr.get(d);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			vr.delete(d);
		}
	}, l && (d.onStop = () => {
		p(), l();
	}), t ? r ? x(!0) : b = d.run() : o ? o(x.bind(null, !0), !0) : d.run(), v.pause = d.pause.bind(d), v.resume = d.resume.bind(d), v.stop = v, v;
}
function Sr(e, t = 1e400, n) {
	if (t <= 0 || !N(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ sr(e)) Sr(e.value, t, n);
	else if (j(e)) {
		if (/* @__PURE__ */ er(e) && !/* @__PURE__ */ tr(e) && !/* @__PURE__ */ nr(e)) {
			let r = /* @__PURE__ */ F(e);
			pn(r, "iterate", fn);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				Sr(/* @__PURE__ */ sr(i) ? i : ar(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) Sr(e[r], t, n);
	} else if (We(e) || Ue(e)) e.forEach((e) => {
		Sr(e, t, n);
	});
	else if (Qe(e)) {
		for (let r in e) Sr(e[r], t, n);
		let r = /* @__PURE__ */ F(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && Sr(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Cr(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Tr(e, t, n);
	}
}
function wr(e, t, n, r) {
	if (M(e)) {
		let i = Cr(e, t, n, r);
		return i && Je(i) && i.catch((e) => {
			Tr(e, t, n, void 0, !0);
		}), i;
	}
	if (j(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(wr(e[a], t, n, r));
		return i;
	}
}
function Tr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || k;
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
			tn(), Cr(o, null, 10, [
				e,
				a,
				s
			]), nn();
			return;
		}
	}
	Er(e, n, a, r, s);
}
function Er(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Dr = [], Or = -1, kr = [], Ar = null, jr = 0, Mr = /* @__PURE__ */ Promise.resolve(), Nr = null;
function Pr(e) {
	let t = Nr || Mr;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Fr(e) {
	let t = Or + 1, n = Dr.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Dr[r], a = Ur(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Ir(e) {
	if (!(e.flags & 1)) {
		let t = Ur(e), n = Dr[Dr.length - 1];
		!n || !(e.flags & 2) && t >= Ur(n) ? Dr.push(e) : Dr.splice(Fr(t), 0, e), e.flags |= 1, Lr();
	}
}
function Lr() {
	Nr ||= Mr.then(Wr);
}
function Rr(e) {
	if (!j(e)) Ar && e.id === -1 ? Ar.splice(jr + 1, 0, e) : e.flags & 1 || (kr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) kr.push(e[t]);
	Lr();
}
function zr(e, t, n, r = Or + 1) {
	for (; r < Dr.length; r++) {
		let n = Dr[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			Dr.splice(r, 1), r = e ? r - 1 : Or, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Br(e, t, n = 0) {
	if (kr.length) {
		let e = kr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < kr.length; i++) {
				let a = kr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? kr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Ur(e) - Ur(t));
		if (kr.length = r, Ar) {
			for (let e = 0; e < i.length; e++) Ar.push(i[e]);
			return;
		}
		for (Ar = i, jr = 0; jr < Ar.length; jr++) {
			let e = Ar[jr];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Ar = null, jr = 0;
	}
}
var Vr = !1;
function Hr(e, t) {
	if (Vr) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(kr);
	e(), Vr = !0;
	try {
		zr(void 0, t), Br(void 0, n, t);
	} finally {
		Vr = !1;
	}
}
var Ur = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Wr(e) {
	try {
		for (Or = 0; Or < Dr.length; Or++) {
			let e = Dr[Or];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Cr(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Or < Dr.length; Or++) {
			let e = Dr[Or];
			e && (e.flags &= -2);
		}
		Or = -1, Dr.length = 0, Br(e), Nr = null, (Dr.length || kr.length) && Wr(e);
	}
}
var Gr = null, Kr = null;
function qr(e) {
	let t = Gr;
	return Gr = e, Kr = e && e.type.__scopeId || null, t;
}
function R(e, t = Gr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ho(-1);
		let i = qr(t), a = uo.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = uo.length; e > a; e--) po();
			qr(i), r._d && ho(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Jr(e, t) {
	if (Gr === null) return e;
	let n = Yo(Gr), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let i = t[e], a = i[0], o = i[1], s = i[2], c = i[3] === void 0 ? k : i[3];
		a && (M(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && Sr(o), r.push({
			dir: a,
			instance: n,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Yr(e, t, n, r) {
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = Be({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (tn(), wr(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), nn());
	}
}
function Xr(e, t) {
	if (Po) {
		let n = Po.provides, r = Po.parent && Po.parent.provides;
		r === n && (n = Po.provides = Object.create(r)), n[e] = t;
	}
}
function Zr(e, t, n = !1) {
	let r = Fo();
	if (r || ma) {
		let i = ma ? ma._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && M(t) ? t.call(r && r.proxy) : t;
	}
}
var Qr = /* @__PURE__ */ Symbol.for("v-scx"), $r = () => Zr(Qr);
function ei(e, t) {
	return ni(e, null, { flush: "sync" });
}
function ti(e, t, n) {
	return ni(e, t, n);
}
function ni(e, t, n = k) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = Be({}, n), c = t && r || !t && a !== "post", l;
	if (Vo) {
		if (a === "sync") {
			let e = $r();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = Ie, e.resume = Ie, e.pause = Ie, e;
		}
	}
	let u = Po, d;
	if (u && It() !== u.scope) {
		if (u.scope.active) {
			let e = u.scope.run(() => new Pt());
			e.run(() => Lt(() => Promise.resolve().then(() => {
				u = null, d && (d.i = null);
			}))), s.onStop = () => e.stop();
		} else u = null;
	}
	s.call = (e, t, n) => wr(e, u, t, n);
	let f = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, qa(e, u && u.suspense);
	} : a !== "sync" && (f = !0, s.scheduler = (e, t) => {
		t ? e() : Ir(e);
	}), s.augmentJob = (e) => {
		d = e, t && (e.flags |= 4), f && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let p = xr(e, t, s);
	return Vo && (l ? l.push(p) : c && p()), p;
}
function ri(e, t, n) {
	let r = this.proxy, i = Ke(e) ? e.includes(".") ? ii(r, e) : () => r[e] : e.bind(r, r), a;
	M(t) ? a = t : (a = t.handler, n = t);
	let o = Ro(this), s = ni(i, a.bind(r), n);
	return o(), s;
}
function ii(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var ai = /* @__PURE__ */ Symbol("_vte"), oi = (e) => e.__isTeleport, si = /* @__PURE__ */ Symbol("_leaveCb");
function ci(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== co) {
			t = n;
			break;
		}
	}
	return t;
}
function li(e) {
	if (!yi(e)) return oi(e.type) && e.children ? ci(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && M(n.default)) return n.default();
	}
}
function ui(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		ui(oi(n.type) && li(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && ui(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === z && j(e.children)) {
		let n = Sa(e.children, !1);
		n && ui(n, t);
	}
}
function di(e) {
	if (e.component) return di(e.component.subTree);
	if (e.type === z) {
		let t = j(e.children) && Sa(e.children, !1);
		return t ? di(t) : void 0;
	}
	if (e.type !== co) return e;
}
// @__NO_SIDE_EFFECTS__
function fi(e, t) {
	return M(e) ? /* @__PURE__ */ Be({ name: e.name }, t, { setup: e }) : e;
}
function pi(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function mi(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var hi = /* @__PURE__ */ new WeakMap();
function gi(e, t, n, r, i = !1) {
	if (j(e)) {
		e.forEach((e, a) => gi(e, t && (j(t) ? t[a] : t), n, r, i));
		return;
	}
	if (vi(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && gi(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Yo(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === k ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ F(d), p = d === k ? Le : (e) => !mi(u, e) && A(f, e), m = (e, t) => !(t && mi(u, t));
	if (l != null && l !== c) {
		if (_i(t), Ke(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ sr(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (M(c)) Cr(c, s, 12, [o, u]);
	else {
		let t = Ke(c), r = /* @__PURE__ */ sr(c);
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
					s(), hi.delete(e);
				};
				t.id = -1, hi.set(e, t), qa(t, n);
			} else _i(e), s();
		}
	}
}
function _i(e) {
	let t = hi.get(e);
	t && (t.flags |= 8, hi.delete(e));
}
mt().requestIdleCallback, mt().cancelIdleCallback;
var vi = (e) => !!e.type.__asyncLoader, yi = (e) => e.type.__isKeepAlive;
function bi(e, t) {
	Si(e, "a", t);
}
function xi(e, t) {
	Si(e, "da", t);
}
function Si(e, t, n = Po) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (wi(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) yi(e.parent.vnode) && Ci(r, t, n, e), e = e.parent;
	}
}
function Ci(e, t, n, r) {
	let i = wi(t, e, r, !0), a = wi("um", () => Ve(r[t], i), n);
	a.flags = 16;
}
function wi(e, t, n = Po, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			tn();
			let i = Ro(n), a = wr(t, n, e, r);
			return i(), nn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Ti = (e) => (t, n = Po) => {
	Vo && e !== "sp" || wi(e, (...e) => t(...e), n);
}, Ei = Ti("bm"), Di = Ti("m"), Oi = Ti("bu"), ki = Ti("u"), Ai = Ti("bum"), ji = Ti("um"), Mi = Ti("sp"), Ni = Ti("rtg"), Pi = Ti("rtc");
function Fi(e, t = Po) {
	wi("ec", e, t);
}
var Ii = "components";
function Li(e, t) {
	return zi(Ii, e, !0, t) || e;
}
var Ri = /* @__PURE__ */ Symbol.for("v-ndc");
function zi(e, t, n = !0, r = !1) {
	let i = Gr || Po;
	if (i) {
		let n = i.type;
		if (e === Ii) {
			let e = Xo(n, !1);
			if (e && (e === t || e === it(t) || e === st(it(t)))) return n;
		}
		let a = Bi(i[e] || n[e], t) || Bi(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Bi(e, t) {
	return e && (e[t] || e[it(t)] || e[st(it(t))]);
}
function Vi(e, t, n, r) {
	let i, a = n && n[r], o = j(e);
	if (o || Ke(e)) {
		let n = o && /* @__PURE__ */ er(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ nr(e), s = /* @__PURE__ */ tr(e), e = gn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? or(ar(e[n])) : ar(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (N(e)) {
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
function Hi(e, t, n, r, i, a) {
	if (n ??= {}, Gr.ce || Gr.parent && vi(Gr.parent) && Gr.parent.ce) {
		let e = a != null && n.key == null ? Be({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), B(), _o(z, null, [U("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let s = uo.length;
	B();
	let c;
	try {
		let i = o && Ui(o(n)), s = n.key || a || i && i.key;
		c = _o(z, { key: (s && !qe(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = uo.length; e > s; e--) po();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
}
function Ui(e) {
	return e.some((e) => !vo(e) || !(e.type === co || e.type === z && !Ui(e.children))) ? e : null;
}
var Wi = (e) => e ? Bo(e) ? Yo(e) : Wi(e.parent) : null, Gi = /* @__PURE__ */ Be(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Wi(e.parent),
	$root: (e) => Wi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ta(e),
	$forceUpdate: (e) => e.f ||= () => {
		Ir(e.update);
	},
	$nextTick: (e) => e.n ||= Pr.bind(e.proxy),
	$watch: (e) => ri.bind(e)
}), Ki = (e, t) => e !== k && !e.__isScriptSetup && A(e, t), qi = {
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
			else if (Ki(r, t)) return o[t] = 1, r[t];
			else if (i !== k && A(i, t)) return o[t] = 2, i[t];
			else if (A(a, t)) return o[t] = 3, a[t];
			else if (n !== k && A(n, t)) return o[t] = 4, n[t];
			else Xi && (o[t] = 0);
		}
		let l = Gi[t], u, d;
		if (l) return t === "$attrs" && pn(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== k && A(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, A(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Ki(i, t) ? (i[t] = n, !0) : r !== k && A(r, t) ? (r[t] = n, !0) : A(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== k && s[0] !== "$" && A(e, s) || Ki(t, s) || A(a, s) || A(r, s) || A(Gi, s) || A(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? A(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Ji(e) {
	return j(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Yi(e, t) {
	return !e || !t ? e || t : j(e) && j(t) ? e.concat(t) : Be({}, Ji(e), Ji(t));
}
var Xi = !0;
function Zi(e) {
	let t = ta(e), n = e.proxy, r = e.ctx;
	Xi = !1, t.beforeCreate && $i(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: S, renderTriggered: C, errorCaptured: ee, serverPrefetch: te, expose: w, inheritAttrs: ne, components: T, directives: re, filters: E } = t;
	if (l && Qi(l, r, null), o) for (let e in o) {
		let t = o[e];
		M(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		N(t) && (e.data = /* @__PURE__ */ Xn(t));
	}
	if (Xi = !0, a) for (let e in a) {
		let t = a[e], i = K({
			get: M(t) ? t.bind(n, n) : M(t.get) ? t.get.bind(n, n) : Ie,
			set: !M(t) && M(t.set) ? t.set.bind(n) : Ie
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) ea(s[e], r, n, e);
	if (c) {
		let e = M(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Xr(t, e[t]);
		});
	}
	u && $i(u, e, "c");
	function D(e, t) {
		j(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (D(Ei, d), D(Di, f), D(Oi, p), D(ki, m), D(bi, h), D(xi, g), D(Fi, ee), D(Pi, S), D(Ni, C), D(Ai, v), D(ji, b), D(Mi, te), j(w)) {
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
	x && e.render === Ie && (e.render = x), ne != null && (e.inheritAttrs = ne), T && (e.components = T), re && (e.directives = re), te && pi(e);
}
function Qi(e, t, n = Ie) {
	j(e) && (e = oa(e));
	for (let n in e) {
		let r = e[n], i;
		i = N(r) ? "default" in r ? Zr(r.from || n, r.default, !0) : Zr(r.from || n) : Zr(r), /* @__PURE__ */ sr(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function $i(e, t, n) {
	wr(j(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ea(e, t, n, r) {
	let i = r.includes(".") ? ii(n, r) : () => n[r];
	if (Ke(e)) {
		let n = t[e];
		M(n) && ti(i, n);
	} else if (M(e)) ti(i, e.bind(n));
	else if (N(e)) {
		if (j(e)) e.forEach((e) => ea(e, t, n, r));
		else {
			let r = M(e.handler) ? e.handler.bind(n) : t[e.handler];
			M(r) && ti(i, r, e);
		}
	}
}
function ta(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => na(c, e, o, !0)), na(c, t, o)), N(t) && a.set(t, c), c;
}
function na(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && na(e, a, n, !0), i && i.forEach((t) => na(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ra[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ra = {
	data: ia,
	props: la,
	emits: la,
	methods: ca,
	computed: ca,
	beforeCreate: sa,
	created: sa,
	beforeMount: sa,
	mounted: sa,
	beforeUpdate: sa,
	updated: sa,
	beforeDestroy: sa,
	beforeUnmount: sa,
	destroyed: sa,
	unmounted: sa,
	activated: sa,
	deactivated: sa,
	errorCaptured: sa,
	serverPrefetch: sa,
	components: ca,
	directives: ca,
	watch: ua,
	provide: ia,
	inject: aa
};
function ia(e, t) {
	return t ? e ? function() {
		return Be(M(e) ? e.call(this, this) : e, M(t) ? t.call(this, this) : t);
	} : t : e;
}
function aa(e, t) {
	return ca(oa(e), oa(t));
}
function oa(e) {
	if (j(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function sa(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ca(e, t) {
	return e ? Be(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function la(e, t) {
	return e ? j(e) && j(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Be(/* @__PURE__ */ Object.create(null), Ji(e), Ji(t ?? {})) : t;
}
function ua(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = Be(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = sa(e[r], t[r]);
	return n;
}
function da() {
	return {
		app: null,
		config: {
			isNativeTag: Le,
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
var fa = 0;
function pa(e, t) {
	return function(n, r = null) {
		M(n) || (n = Be({}, n)), r != null && !N(r) && (r = null);
		let i = da(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: fa++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: $o,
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
					let u = c._ceVNode || U(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Yo(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (wr(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = ma;
				ma = c;
				try {
					return e();
				} finally {
					ma = t;
				}
			}
		};
		return c;
	};
}
var ma = null;
function ha(e, t, n = k) {
	let r = Fo(), i = it(t), a = ot(t), o = ga(e, i), s = mr((o, s) => {
		let c, l = k, u;
		return ei(() => {
			let t = e[i];
			lt(c, t) && (c = t, s());
		}), {
			get() {
				return o(), n.get ? n.get(c) : c;
			},
			set(e) {
				let o = n.set ? n.set(e) : e;
				if (!lt(o, c) && !(l !== k && lt(e, l))) return;
				let d = r.vnode.props, f = !!(d && (t in d || i in d || a in d) && (`onUpdate:${t}` in d || `onUpdate:${i}` in d || `onUpdate:${a}` in d));
				f || (c = e, s()), r.emit(`update:${t}`, o), lt(e, l) && (lt(e, o) && !lt(o, u) || f && l !== k && !lt(o, c)) && s(), l = e, u = o;
			}
		};
	});
	return s[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? o || k : s,
				done: !1
			} : { done: !0 };
		} };
	}, s;
}
var ga = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${it(t)}Modifiers`] || e[`${ot(t)}Modifiers`];
function _a(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || k, i = n, a = t.startsWith("update:"), o = a && ga(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => Ke(e) ? e.trim() : e)), o.number && (i = i.map(ft)));
	let s, c = r[s = ct(t)] || r[s = ct(it(t))];
	!c && a && (c = r[s = ct(ot(t))]), c && wr(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, wr(l, e, 6, i);
	}
}
var va = /* @__PURE__ */ new WeakMap();
function ya(e, t, n = !1) {
	let r = n ? va : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!M(e)) {
		let r = (e) => {
			let n = ya(e, t, !0);
			n && (s = !0, Be(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (N(e) && r.set(e, null), null) : (j(a) ? a.forEach((e) => o[e] = null) : Be(o, a), N(e) && r.set(e, o), o);
}
function ba(e, t) {
	return !e || !Re(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), A(e, t[0].toLowerCase() + t.slice(1)) || A(e, ot(t)) || A(e, t));
}
function xa(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = qr(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = To(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = To(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Ca(s);
		}
	} catch (t) {
		uo.length = 0, Tr(t, e, 1), _ = U(co);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(ze) && (v = wa(v, a)), y = wo(y, v, !1, !0));
	}
	return n.dirs && (y = wo(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && ui(oi(y.type) && li(y) || y, n.transition), _ = y, qr(g), _;
}
function Sa(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (vo(r)) {
			if (r.type !== co || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Ca = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Re(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, wa = (e, t) => {
	let n = {};
	for (let r in e) ze(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Ta(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ea(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Da(o, r, n) && !ba(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ea(r, o, l) : !!o;
	return !1;
}
function Ea(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!A(e, a) || Da(t, e, a) && !ba(n, a)) return !0;
	}
	return !1;
}
function Da(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && N(r) && N(i) ? !Ot(r, i) : r !== i;
}
function Oa({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ka = {}, Aa = () => Object.create(ka), ja = (e) => Object.getPrototypeOf(e) === ka;
function Ma(e, t, n, r = !1) {
	let i = {}, a = Aa();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Pa(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Zn(i) : e.type.props ? i : a, e.attrs = a;
}
function Na(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ F(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ba(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (A(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = it(o);
						i[t] = Fa(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Pa(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (A(t, a) || (r = ot(a)) !== a && A(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Fa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && A(t, e) || (delete a[e], l = !0);
	}
	l && mn(e.attrs, "set", "");
}
function Pa(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (et(c)) continue;
		let l = t[c], u;
		i && A(i, u = it(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : ba(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ F(n), r = s || k;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Fa(i, t, s, r[s], e, !A(r, s));
		}
	}
	return o;
}
function Fa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = A(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && M(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ro(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ot(n)) && (r = !0));
	}
	return r;
}
var Ia = /* @__PURE__ */ new WeakMap();
function La(e, t, n = !1) {
	let r = n ? Ia : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!M(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = La(e, t, !0);
			Be(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return N(e) && r.set(e, Fe), Fe;
	if (j(a)) for (let e = 0; e < a.length; e++) {
		let t = it(a[e]);
		Ra(t) && (o[t] = k);
	}
	else if (a) for (let e in a) {
		let t = it(e);
		if (Ra(t)) {
			let n = a[e], r = o[t] = j(n) || M(n) ? { type: n } : Be({}, n), i = r.type, c = !1, l = !0;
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
	return N(e) && r.set(e, l), l;
}
function Ra(e) {
	return e[0] !== "$" && !et(e);
}
var za = (e) => e === "_" || e === "_ctx" || e === "$stable", Ba = (e) => j(e) ? e.map(To) : [To(e)], Va = (e, t, n) => {
	if (t._n) return t;
	let r = R((...e) => Ba(t(...e)), n);
	return r._c = !1, r;
}, Ha = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (za(n)) continue;
		let i = e[n];
		if (M(i)) t[n] = Va(n, i, r);
		else if (i != null) {
			let e = Ba(i);
			t[n] = () => e;
		}
	}
}, Ua = (e, t) => {
	let n = Ba(t);
	e.slots.default = () => n;
}, Wa = (e, t, n) => {
	for (let r in t) (n || !za(r)) && (e[r] = t[r]);
}, Ga = (e, t, n) => {
	let r = e.slots = Aa();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Wa(r, t, n), n && dt(r, "_", e, !0)) : Ha(t, r);
	} else t && Ua(e, t);
}, Ka = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = k;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Wa(i, t, n) : (a = !t.$stable, Ha(t, i)), o = t;
	} else t && (Ua(e, t), o = { default: 1 });
	if (a) for (let e in i) !za(e) && o[e] == null && delete i[e];
}, qa = oo;
function Ja(e) {
	return Ya(e);
}
function Ya(e, t) {
	let n = mt();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = Ie, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !yo(e, t) && (r = me(e), le(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Fe && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case so:
				g(e, t, n, r);
				break;
			case co:
				_(e, t, n, r);
				break;
			case lo:
				e ?? v(t, n, r, o);
				break;
			case z:
				T(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? re(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ge);
		}
		u != null && i ? gi(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && gi(e.ref, null, a, e, !0);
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
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ee(e.children, f, null, i, s, Xa(e, c), l, d), _ && Yr(e, null, i, "created"), C(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !et(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && ko(p, i, e);
		}
		_ && Yr(e, null, i, "beforeMount");
		let v = Qa(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[ao] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && qa(() => {
			try {
				p && ko(p, i, e), v && g.enter(f), _ && Yr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, C = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || io(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				C(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ee = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Eo(e[l]) : To(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, te = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || k, m = t.props || k, h;
		if (n && Za(n, !1), (h = m.onVnodeBeforeUpdate) && ko(h, n, t, e), f && Yr(t, e, n, "beforeUpdate"), n && Za(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? w(e.dynamicChildren, d, c, n, r, Xa(t, i), o) : s || oe(e, t, c, null, n, r, Xa(t, i), o, !1), l > 0) {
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
		((h = m.onVnodeUpdated) || f) && qa(() => {
			h && ko(h, n, t, e), f && Yr(t, e, n, "updated");
		}, r);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || ro(c), f = u && (c.type === z || !yo(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, ne = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== k) for (let o in t) !et(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (et(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, T = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ee(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && $a(e, t, !0)) : oe(e, t, n, f, a, o, c, l, u);
	}, re = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : E(t, n, r, i, a, o, c) : D(e, t, c);
	}, E = (e, t, n, r, i, a, o) => {
		let s = e.component = No(e, r, i);
		if (yi(e) && (s.ctx.renderer = ge), Ho(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ie, o, a), !e.el) {
				let r = s.subTree = U(co);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ie(s, e, t, n, i, a, o);
	}, D = (e, t, n) => {
		let r = t.component = e.component;
		if (Ta(e, t, n)) {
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
					let n = to(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? qa(t, i) : l());
							};
							t.flags = 48, qa(t, i);
						});
						return;
					}
				}
				let u = t, f;
				Za(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && ut(n), (f = t.props && t.props.onVnodeBeforeUpdate) && ko(f, s, t, c), Za(e, !0);
				let p = xa(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || ro(m)), me(m), e, i, a), t.el = p.el, u === null && Oa(e, p.el), r && qa(r, i), (f = t.props && t.props.onVnodeUpdated) && qa(() => ko(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = vi(t);
				if (Za(e, !1), l && ut(l), !m && (o = c && c.onVnodeBeforeMount) && ko(o, d, t), Za(e, !0), s && ve) {
					let t = () => {
						e.subTree = xa(e), ve(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = xa(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && qa(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					qa(() => ko(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && vi(d.vnode) && d.vnode.shapeFlag & 256) && e.a && qa(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Bt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Ir(u), Za(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Na(e, t.props, r, n), Ka(e, t.children, n), tn(), zr(e), nn();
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
		e ||= Fe, t ||= Fe;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Eo(t[f]) : To(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? pe(e, i, a, !0, !1, d) : ee(t, n, r, i, a, o, s, c, d);
	}, O = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Eo(t[l]) : To(t[l]);
			if (yo(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Eo(t[f]) : To(t[f]);
			if (yo(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Eo(t[l]) : To(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) le(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Eo(t[l]) : To(t[l]);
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
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && yo(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? le(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let C = b ? eo(S) : Fe;
			for (_ = C.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || ro(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== C[_] ? ce(d, n, p, 2) : _--);
			}
		}
	}, ce = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ce(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, ge);
		else if (c === z) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ce(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === lo) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[si] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), qa(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[si];
					s._isLeaving && s[si](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, le = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (tn(), gi(s, null, n, e, !0), nn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !vi(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ko(_, t, e), u & 6) fe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Yr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ge, r) : l && !l.hasOnce && (a !== z || d > 0 && d & 64) ? pe(l, t, n, !1, !0) : (a === z && d & 384 || !i && u & 16) && pe(c, t, n), r && ue(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && qa(() => {
			_ && ko(_, t, e), h && Yr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ue = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === z;
		if (o && !a) {
			de(n, r);
			return;
		}
		if (t === lo) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? di(e) : e, c = () => {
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
		no(c), no(l), r && ut(r), i.stop(), a ? (a.flags |= 8, le(o, e, t, n)) : o && (o.transition = e.vnode.transition, le(o, e, t, n)), s && qa(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, qa(u, t);
	}, pe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) le(e[o], t, n, r, i);
	}, me = (e) => {
		if (e.shapeFlag & 6) return me(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[ai];
		return n ? f(n) : t;
	}, he = (e, t, n) => {
		Hr(() => {
			e == null ? t._vnode && le(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Mo());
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
	}, _e, ve;
	return t && ([_e, ve] = t(ge)), {
		render: he,
		hydrate: _e,
		createApp: pa(he, _e)
	};
}
function Xa({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Za({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Qa(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function $a(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (j(r) && j(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Eo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && $a(t, a)), a.type === so && (a.patchFlag === -1 && (a = i[e] = Eo(a)), a.el = t.el), a.type === lo && (a = i[e] = Eo(a), a.el = t.el, a.anchor = t.anchor), a.type === co && !a.el && (a.el = t.el);
	}
}
function eo(e) {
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
function to(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : to(t);
}
function no(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ro(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return ro(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? ro(n.activeBranch) : null;
}
var io = (e) => e.__isSuspense, ao = /* @__PURE__ */ Symbol("_deferredEnter");
function oo(e, t) {
	t && t.pendingBranch ? j(e) ? t.effects.push(...e) : t.effects.push(e) : Rr(e);
}
var z = /* @__PURE__ */ Symbol.for("v-fgt"), so = /* @__PURE__ */ Symbol.for("v-txt"), co = /* @__PURE__ */ Symbol.for("v-cmt"), lo = /* @__PURE__ */ Symbol.for("v-stc"), uo = [], fo = null;
function B(e = !1) {
	uo.push(fo = e ? null : []);
}
function po() {
	uo.pop(), fo = uo[uo.length - 1] || null;
}
var mo = 1;
function ho(e, t = !1) {
	mo += e, e < 0 && fo && t && (fo.hasOnce = !0);
}
function go(e) {
	return e.dynamicChildren = mo > 0 ? fo || Fe : null, po(), mo > 0 && fo && fo.push(e), e;
}
function V(e, t, n, r, i, a) {
	return go(H(e, t, n, r, i, a, !0));
}
function _o(e, t, n, r, i) {
	return go(U(e, t, n, r, i, !0));
}
function vo(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function yo(e, t) {
	return e.type === t.type && e.key === t.key;
}
var bo = ({ key: e }) => e ?? null, xo = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : Ke(e) || /* @__PURE__ */ sr(e) || M(e) ? {
	i: Gr,
	r: e,
	k: t,
	f: !!n
} : e);
function H(e, t = null, n = null, r = 0, i = null, a = e === z ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && bo(t),
		ref: t && xo(t),
		scopeId: Kr,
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
		ctx: Gr
	};
	return s ? (Do(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= Ke(n) ? 8 : 16), mo > 0 && !o && fo && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && fo.push(c), c;
}
var U = So;
function So(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Ri || (e = co), vo(e)) {
		let r = wo(e, t, !0);
		if (n && Do(r, n), mo > 0 && !a && fo) {
			let t = r.shapeFlag & 6 ? fo.indexOf(e) : -1;
			t > -1 ? fo[t] = r : fo.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (Zo(e) && (e = e.__vccOpts), t) {
		t = Co(t);
		let { class: e, style: n } = t;
		e && !Ke(e) && (t.class = bt(e)), N(n) && (/* @__PURE__ */ rr(n) && !j(n) && (n = Be({}, n)), t.style = ht(n));
	}
	let o = Ke(e) ? 1 : io(e) ? 128 : oi(e) ? 64 : N(e) ? 4 : M(e) ? 2 : 0;
	return H(e, t, n, r, i, o, a, !0);
}
function Co(e) {
	return e ? /* @__PURE__ */ rr(e) ? Be({}, e) : ja(e) ? Be({}, e[Ko] || e) : e : null;
}
function wo(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Oo(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && bo(l),
		ref: t && t.ref ? n && a ? j(a) ? a.concat(xo(t)) : [a, xo(t)] : xo(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== z ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && wo(e.ssContent),
		ssFallback: e.ssFallback && wo(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && ui(u, c.clone(u)), u;
}
function W(e = " ", t = 0) {
	return U(so, null, e, t);
}
function G(e = "", t = !1) {
	return t ? (B(), _o(co, null, e)) : U(co, null, e);
}
function To(e) {
	return e == null || typeof e == "boolean" ? U(co) : j(e) ? U(z, null, e.slice()) : vo(e) ? Eo(e) : U(so, null, String(e));
}
function Eo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : wo(e);
}
function Do(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (j(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Do(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ja(t) ? t._ctx = Gr : r === 3 && Gr && (Gr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (M(t)) {
		if (r & 65) {
			Do(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Gr
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [W(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Oo(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = bt([t.class, r.class]));
		else if (e === "style") t.style = ht([t.style, r.style]);
		else if (Re(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(j(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !ze(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ko(e, t, n, r = null) {
	wr(e, t, 7, [n, r]);
}
var Ao = /* @__PURE__ */ da(), jo = 0;
function Mo() {
	return jo;
}
function No(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Ao, a = {
		uid: jo++,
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
		scope: new Pt(!0),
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
		propsOptions: La(r, i),
		emitsOptions: ya(r, i),
		emit: null,
		emitted: null,
		propsDefaults: k,
		inheritAttrs: r.inheritAttrs,
		ctx: k,
		data: k,
		props: k,
		attrs: k,
		slots: k,
		refs: k,
		setupState: k,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = _a.bind(null, a), e.ce && e.ce(a), a;
}
var Po = null, Fo = () => Po || Gr, Io, Lo;
{
	let e = mt(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Io = t("__VUE_INSTANCE_SETTERS__", (e) => Po = e), Lo = t("__VUE_SSR_SETTERS__", (e) => Vo = e);
}
var Ro = (e) => {
	let t = Po;
	return Io(e), e.scope.on(), () => {
		e.scope.off(), Io(t);
	};
}, zo = () => {
	Po && Po.scope.off(), Io(null);
};
function Bo(e) {
	return e.vnode.shapeFlag & 4;
}
var Vo = !1;
function Ho(e, t = !1, n = !1) {
	t && Lo(t);
	let { props: r, children: i } = e.vnode, a = Bo(e);
	Ma(e, r, a, t), Ga(e, i, n || t);
	let o = a ? Uo(e, t) : void 0;
	return t && Lo(!1), o;
}
function Uo(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, qi);
	let { setup: r } = n;
	if (r) {
		tn();
		let n = e.setupContext = r.length > 1 ? Jo(e) : null, i = Ro(e), a = Cr(r, e, 0, [e.props, n]), o = Je(a);
		if (nn(), i(), (o || e.sp) && !vi(e) && pi(e), o) {
			if (a.then(zo, zo), t) return a.then((n) => {
				Lo(!0);
				try {
					Wo(e, n, t);
				} finally {
					Lo(!1);
				}
			}).catch((t) => {
				Tr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Wo(e, a, t);
	} else Go(e, t);
}
function Wo(e, t, n) {
	M(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : N(t) && (e.setupState = fr(t)), Go(e, n);
}
function Go(e, t, n) {
	let r = e.type;
	e.render ||= r.render || Ie;
	{
		let t = Ro(e);
		tn();
		try {
			Zi(e);
		} finally {
			nn(), t();
		}
	}
}
var Ko = /* @__PURE__ */ Symbol(), qo = { get(e, t) {
	return pn(e, "get", ""), t === Ko ? e : e[t];
} };
function Jo(e) {
	return {
		attrs: new Proxy(e.attrs, qo),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Yo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(fr(ir(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Gi) return Gi[n](e);
		},
		has(e, t) {
			return t in e || t in Gi;
		}
	}) : e.proxy;
}
function Xo(e, t = !0) {
	return M(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Zo(e) {
	return M(e) && "__vccOpts" in e;
}
var K = (e, t) => /* @__PURE__ */ gr(e, t, Vo);
function Qo(e, t, n) {
	try {
		ho(-1);
		let r = arguments.length;
		return r === 2 ? N(t) && !j(t) ? vo(t) ? U(e, null, [t]) : U(e, t) : U(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && vo(n) && (n = [n]), U(e, t, n));
	} finally {
		ho(1);
	}
}
var $o = "3.5.48", es = void 0, ts = typeof window < "u" && window.trustedTypes;
if (ts) try {
	es = /* @__PURE__ */ ts.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ns = es ? (e) => es.createHTML(e) : (e) => e, rs = "http://www.w3.org/2000/svg", is = "http://www.w3.org/1998/Math/MathML", as = typeof document < "u" ? document : null, os = as && /* @__PURE__ */ as.createElement("template"), ss = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? as.createElementNS(rs, e) : t === "mathml" ? as.createElementNS(is, e) : n ? as.createElement(e, { is: n }) : as.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => as.createTextNode(e),
	createComment: (e) => as.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => as.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			os.innerHTML = ns(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = os.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, cs = /* @__PURE__ */ Symbol("_vtc");
function ls(e, t, n) {
	let r = e[cs];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var us = /* @__PURE__ */ Symbol("_vod"), ds = /* @__PURE__ */ Symbol("_vsh"), fs = {
	name: "show",
	beforeMount(e, { value: t }, n) {
		e[us] = hs(e, n);
		let { transition: r } = n;
		r && t ? r.beforeEnter(e) : ps(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), ps(e, !0), r.enter(e)) : r.leave(e, () => {
			ps(e, !1);
		}) : ps(e, t));
	},
	beforeUnmount(e, { value: t }) {
		ps(e, t);
	}
};
function ps(e, t) {
	e.style.display = t ? e[us] : "none", e[ds] = !t;
}
var ms;
function hs(e, { props: t }) {
	let n = e.style.display, r = t && t.style;
	return n === "none" && r && (vs(ms ||= document.createElement("div"), null, r), n = ms.style.display, ms.style.cssText = ""), n === "none" ? "" : n;
}
var gs = /* @__PURE__ */ Symbol(""), _s = /(?:^|;)\s*display\s*:/;
function vs(e, t, n) {
	let r = e.style, i = Ke(n), a = !1;
	if (n && !i) {
		if (t) {
			if (Ke(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? bs(r, t, "");
			}
			else for (let e in t) n[e] ?? bs(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? bs(r, i, "") : ws(e, i, !Ke(t) && t ? t[i] : void 0, o) || bs(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[gs];
			e && (n += ";" + e), r.cssText = n, a = _s.test(n);
		}
	} else t && e.removeAttribute("style");
	us in e && (i && t === n || (e[us] = a ? r.display : ""), e[ds] && (r.display = "none"));
}
var ys = /\s*!important$/;
function bs(e, t, n) {
	if (j(n)) n.forEach((n) => bs(e, t, n));
	else if (n ??= "", t.startsWith("--")) ys.test(n) ? e.setProperty(t, n.replace(ys, ""), "important") : e.setProperty(t, n);
	else {
		let r = Cs(e, t);
		ys.test(n) ? e.setProperty(ot(r), n.replace(ys, ""), "important") : e[r] = n;
	}
}
var xs = [
	"Webkit",
	"Moz",
	"ms"
], Ss = {};
function Cs(e, t) {
	let n = Ss[t];
	if (n) return n;
	let r = it(t);
	if (r !== "filter" && r in e) return Ss[t] = r;
	r = st(r);
	for (let n = 0; n < xs.length; n++) {
		let i = xs[n] + r;
		if (i in e) return Ss[t] = i;
	}
	return t;
}
function ws(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ke(r) && n === r;
}
var Ts = "http://www.w3.org/1999/xlink";
function Es(e, t, n, r, i, a = St(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ts, t.slice(6, t.length)) : e.setAttributeNS(Ts, t, n) : n == null || a && !Ct(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : qe(n) ? String(n) : n);
}
function Ds(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ns(n) : n);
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
		r === "boolean" ? n = Ct(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Os(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ks(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var As = /* @__PURE__ */ Symbol("_vei");
function js(e, t, n, r, i = null) {
	let a = e[As] || (e[As] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Ps(t);
		r ? Os(e, n, a[t] = Rs(r, i), s) : o && (ks(e, n, o, s), a[t] = void 0);
	}
}
var Ms = /(Once|Passive|Capture)$/, Ns = /^on:?(?:Once|Passive|Capture)$/;
function Ps(e) {
	let t, n;
	for (; (n = e.match(Ms)) && !Ns.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : ot(e.slice(2)), t];
}
var Fs = 0, Is = /* @__PURE__ */ Promise.resolve(), Ls = () => Fs ||= (Is.then(() => Fs = 0), Date.now());
function Rs(e, t) {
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
				e && wr(e, t, 5, a);
			}
		} else wr(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Ls(), n;
}
var zs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Bs = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? ls(e, r, o) : t === "style" ? vs(e, n, r) : Re(t) ? ze(t) || js(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Vs(e, t, r, o)) ? (Ds(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Es(e, t, r, o, a, t !== "value")) : e._isVueCE && (Hs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ke(r))) ? Ds(e, it(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Es(e, t, r, o));
};
function Vs(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && zs(t) && M(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return zs(t) && Ke(n) ? !1 : t in e;
}
function Hs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = it(t);
	return Array.isArray(n) ? n.some((e) => it(e) === r) : Object.keys(n).some((e) => it(e) === r);
}
var Us = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Ws = {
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
	exact: (e, t) => Us.some((n) => e[`${n}Key`] && !t.includes(n))
}, Gs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Ws[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Ks = /* @__PURE__ */ Be({ patchProp: Bs }, ss), qs;
function Js() {
	return qs ||= Ja(Ks);
}
var Ys = ((...e) => {
	let t = Js().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Zs(e);
		if (!r) return;
		let i = t._component;
		M(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Xs(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Xs(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Zs(e) {
	return Ke(e) ? document.querySelector(e) : e;
}
// node_modules/@kipk/load-ha-components/dist/load-ha-components.js
var Qs = 1e4, $s = class extends Error {
	result;
	cause;
	constructor(e, t) {
		super(e.missing.length > 0 ? `Unable to load Home Assistant components: ${e.missing.join(", ")}` : "Unable to load Home Assistant components"), this.name = "HaComponentsLoadError", this.result = ac(e), this.cause = t;
	}
}, ec = [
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
], tc = {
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
}, nc = [
	"config-automation",
	"history",
	"config-general",
	"config-labels",
	"media-browser"
], rc = /* @__PURE__ */ new Map(), ic;
function ac(e) {
	return {
		requested: [...e.requested],
		alreadyDefined: [...e.alreadyDefined],
		loaded: [...e.loaded],
		missing: [...e.missing],
		attemptedStrategies: [...e.attemptedStrategies]
	};
}
function oc(e) {
	let t = e ?? ec, n = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = e.trim();
		t && n.add(t);
	}
	return [...n];
}
function sc(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : Qs;
}
function cc(e) {
	return e === "card" ? "card" : "targeted";
}
function lc(e, t) {
	let n = Error(e);
	return t !== void 0 && (n.cause = t), n;
}
function uc(e, t, n) {
	let r, i = Promise.resolve(e).catch((e) => {
		throw lc(`Failed while ${n}`, e);
	}), a = new Promise((e, i) => {
		r = setTimeout(() => {
			i(lc(`Timed out while ${n}`));
		}, t);
	});
	return Promise.race([i, a]).finally(() => {
		r !== void 0 && clearTimeout(r);
	});
}
function dc() {
	return typeof window < "u" && typeof document < "u" && fc();
}
function fc() {
	return typeof customElements < "u" && customElements !== null && typeof customElements.get == "function" && typeof customElements.whenDefined == "function";
}
function pc(e) {
	return customElements.get(e) !== void 0;
}
function mc(e) {
	return tc[e] ?? ["config-automation"];
}
function hc(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of mc(n)) t.add(e);
	return [...t];
}
function gc(e, t, n) {
	let r = e?.routes?.[t]?.load;
	if (typeof r != "function") throw lc(`No load() route for ${t} in ${n}`);
	return r;
}
async function _c(e, t, n) {
	if (!dc()) throw lc("A DOM environment is required to load Home Assistant components");
	await uc(customElements.whenDefined("partial-panel-resolver"), n, "waiting for partial-panel-resolver");
	let r = document.createElement("partial-panel-resolver");
	if (!r) throw lc("Failed to create partial-panel-resolver");
	let i = { [t]: {
		url_path: t,
		component_name: e
	} }, a;
	if (typeof r._getRoutes == "function") a = r._getRoutes(i);
	else if (typeof r._updateRoutes == "function") {
		r.hass = { panels: i };
		let e = r._updateRoutes();
		typeof e == "object" && e && "then" in e && typeof e.then == "function" && Promise.resolve(e).catch(() => void 0), a = r.routerOptions;
	} else throw lc("partial-panel-resolver exposes neither _getRoutes() nor _updateRoutes()");
	await uc(gc(a, t, "partial-panel-resolver").call(a?.routes?.[t]), n, `loading ${e} panel`);
}
function vc(e) {
	if (ic) return ic;
	let t;
	return t = (async () => {
		await _c("config", "tmp", e), await uc(customElements.whenDefined("ha-panel-config"), e, "waiting for ha-panel-config");
		let t = document.createElement("ha-panel-config");
		if (!t) throw lc("Failed to create ha-panel-config");
		if (!t.routerOptions?.routes) throw lc("ha-panel-config exposes no routes");
		return t.routerOptions;
	})().catch((e) => {
		throw ic === t && (ic = void 0), e;
	}), ic = t, t;
}
async function yc(e, t) {
	let n = await vc(t);
	await uc(gc(n, e, "ha-panel-config").call(n.routes?.[e]), t, `loading ${e} route`);
}
function bc(e) {
	return _c("history", "history", e);
}
function xc(e) {
	return _c("media-browser", "media-browser", e);
}
var Sc = {
	"config-automation": (e) => yc("automation", e),
	history: bc,
	"config-general": (e) => yc("general", e),
	"config-labels": (e) => yc("labels", e),
	"media-browser": xc
};
function Cc(e, t) {
	let n = rc.get(e);
	if (n) return n;
	let r;
	return r = Sc[e](t).catch((t) => {
		throw rc.get(e) === r && rc.delete(e), t;
	}), rc.set(e, r), r;
}
function wc(e, t, n) {
	let r = e.filter((e) => !pc(e)), i = new Set(t);
	return {
		requested: [...e],
		alreadyDefined: [...t],
		loaded: e.filter((e) => !i.has(e) && !r.includes(e)),
		missing: r,
		attemptedStrategies: [...n]
	};
}
function Tc(e, t, n) {
	for (let [r, i] of t) (n === "card" || e.some((e) => mc(e).includes(r))) && rc.get(r) === i && rc.delete(r);
}
async function Ec(e, t) {
	let n = oc(e), r = [], i = fc() ? n.filter(pc) : [];
	if (i.length === n.length) return wc(n, i, r);
	if (!dc()) {
		let e = new Set(i);
		throw new $s({
			requested: [...n],
			alreadyDefined: [...i],
			loaded: [],
			missing: n.filter((t) => !e.has(t)),
			attemptedStrategies: r
		}, lc("A DOM environment is required to load Home Assistant components"));
	}
	let a = sc(t?.timeoutMs), o = cc(t?.discovery), s = /* @__PURE__ */ new Map(), c;
	try {
		for (let e of hc(n.filter((e) => !i.includes(e)))) {
			if (!n.filter((e) => !pc(e)).some((t) => mc(t).includes(e))) continue;
			r.push(e);
			let t = Cc(e, a);
			s.set(e, t), await t;
		}
		if (o === "card") for (let e of nc) {
			if (s.has(e)) continue;
			if (n.every(pc)) break;
			r.push(e);
			let t = Cc(e, a);
			s.set(e, t), await t;
		}
	} catch (e) {
		c = e;
	}
	let l = wc(n, i, r);
	if (c !== void 0 || l.missing.length > 0) throw Tc(l.missing, s, o), new $s(l, c);
	return l;
}
// node_modules/@intlify/shared/dist/shared.mjs
var Dc = typeof window < "u", Oc = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), kc = (e, t, n) => Ac({
	l: e,
	k: t,
	s: n
}), Ac = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), jc = (e) => typeof e == "number" && isFinite(e), Mc = (e) => Kc(e) === "[object Date]", Nc = (e) => Kc(e) === "[object RegExp]", Pc = (e) => Q(e) && Object.keys(e).length === 0, Fc = Object.assign, Ic = Object.create, q = (e = null) => Ic(e), Lc, Rc = () => Lc ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : q(), zc = Object.prototype.hasOwnProperty;
function Bc(e, t) {
	return zc.call(e, t);
}
function Vc(e, t) {
	let n = e[t];
	return Bc(e, t) ? n : void 0;
}
function Hc(e) {
	return Bc(Object.prototype, e);
}
var Uc = Array.isArray, J = (e) => typeof e == "function", Y = (e) => typeof e == "string", X = (e) => typeof e == "boolean", Z = (e) => typeof e == "object" && !!e, Wc = (e) => Z(e) && J(e.then) && J(e.catch), Gc = Object.prototype.toString, Kc = (e) => Gc.call(e), Q = (e) => Kc(e) === "[object Object]", qc = (e) => e == null ? "" : Uc(e) || Q(e) && e.toString === Gc ? JSON.stringify(e, null, 2) : String(e);
function Jc(e, t = "") {
	return e.reduce((e, n, r) => r === 0 ? e + n : e + t + n, "");
}
function Yc(e, t) {
	typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function Xc(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Zc(e) {
	return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var Qc = /^javascript:/i, $c = /^data:/i, el = /^(?:href|xlink:href|src|data|action|formaction)$/i, tl = /^use$/i, nl = /^(?:href|xlink:href)$/i, rl = /&#(?:x([0-9a-f]+)|(\d+));?/gi, il = /&(?:Tab|NewLine);/g, al = /&colon;?/gi, ol = /[\u0000-\u0020\u007f-\u009f]/g, sl = /^on\w/i, cl = /^srcdoc$/i, ll = /^(?:base|animate|set|script|plaintext)$/i, ul = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, dl = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, fl = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, pl = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function ml(e, t, n) {
	let r = t || n;
	if (!r) return e;
	let i = Number.parseInt(r, t ? 16 : 10);
	return i <= 127 ? String.fromCharCode(i) : e;
}
function hl(e) {
	return e.replace(rl, ml).replace(il, "").replace(al, ":").replace(ol, "");
}
function gl(e) {
	return Qc.test(hl(e));
}
function _l(e) {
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
		n += e.slice(r, a), n += gl(d) ? "url(about:blank)" : e.slice(a, s + 1), r = s + 1;
	}
	return n + e.slice(r);
}
function vl(e, t, n = "") {
	if (el.test(e)) {
		let r = hl(t);
		if (Qc.test(r) || $c.test(r) && nl.test(e) && tl.test(n)) return "about:blank";
	}
	return Zc(e.toLowerCase() === "style" ? _l(t) : t);
}
function yl(e) {
	return e.replace(/</g, "&lt;");
}
function bl(e) {
	let t = e.length - 1;
	for (; e[t - 1] === "/";) t--;
	return `${e.slice(0, t)}>`;
}
function xl(e, t, n, r, i) {
	let a = t;
	if (sl.test(t) ? (i.eventHandler = !0, a = `&#111;n${t.slice(2)}`) : cl.test(t) && (i.srcdoc = !0, a = `&#115;${t.slice(1)}`), n === void 0) return a;
	let o = r || "";
	return `${a}=${o}${vl(t, n, e)}${o}`;
}
var Sl = 0, Cl = 1, wl = 2, Tl = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, El = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, Dl = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, Ol = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, kl = /^(?:foreignobject|desc|title)$/, Al = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, jl = /^(?:mi|mo|mn|ms|mtext)$/, Ml = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Nl(e) {
	return e.replace(/[A-Z]+/g, (e) => e.toLowerCase());
}
function Pl(e, t) {
	return !!e && e.namespace !== Sl && (!e.integration || jl.test(e.name) && (t === "mglyph" || t === "malignmark")) && (e.name !== "annotation-xml" || t !== "svg");
}
function Fl(e, t) {
	return El.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function Il(e, t, n) {
	let r = "";
	for (let i = e.length - 1; i >= t; i--) {
		let t = e[i];
		t.namespace === Sl && t.name === "form" ? n[t.part] = yl(n[t.part]) : r += `</${t.name}>`;
	}
	return e.length = t, r;
}
function Ll(e, t) {
	let n = e.length;
	for (; n > 0 && e[n - 1].namespace !== Sl && !e[n - 1].integration;) n--;
	return Il(e, n, t);
}
function Rl(e, t, n, r, i, a) {
	let o = t.length + 1, s = "", c = e[e.length - 1];
	if (Pl(c, n)) {
		if (!Fl(n, r)) {
			let t = c.namespace === wl && n === "annotation-xml" ? vl("encoding", r.get("encoding") || "").replace(rl, ml) : "";
			if (t.includes("&")) {
				a.encoding = !0;
				return;
			}
			return i || e.push({
				name: n,
				namespace: c.namespace,
				integration: c.namespace === Cl ? kl.test(n) : jl.test(n) || Ml.test(t),
				part: o
			}), s;
		}
		s = Ll(e, t);
	}
	if (Dl.test(n)) for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		if (r.namespace === Sl ? Ol.test(r.name) : r.integration) break;
		if (r.namespace === Sl && r.name === "p") {
			s += Il(e, n, t);
			break;
		}
	}
	if (!Al.test(n)) return n === "svg" || n === "math" ? i || e.push({
		name: n,
		namespace: n === "svg" ? Cl : wl,
		integration: !1,
		part: o
	}) : Tl.test(n) || e.push({
		name: n,
		namespace: Sl,
		integration: !1,
		part: o
	}), s;
}
function zl(e, t, n) {
	let r = "";
	(n === "p" || n === "br") && (r = Ll(e, t));
	let i = e.length - 1;
	for (; i >= 0 && e[i].namespace !== Sl && e[i].name !== n;) i--;
	if (!(i >= 0 && e[i].namespace !== Sl)) for (; i >= 0 && (e[i].namespace !== Sl || e[i].name !== n);) i--;
	return i < 0 ? n === "br" || n === "p" ? r : void 0 : (r += Il(e, i + 1, t), e.length = i, r);
}
function Bl(e, t, n) {
	dl.lastIndex = t;
	let r = dl.exec(e);
	if (!r) return;
	let [, i, a] = r, o = r[0], s = /* @__PURE__ */ new Map(), c;
	for (fl.lastIndex = dl.lastIndex; c = fl.exec(e);) {
		let [r, l, u, d, f, p, m, h] = c;
		if (u) {
			let n = fl.lastIndex;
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
			let e = f ? p : h, t = Nl(d);
			s.has(t) || s.set(t, e || ""), o += l + xl(a, d, e, f, n);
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
function Vl(e, t, n) {
	for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
		let t = Bl(e, r, {});
		if (t && t[1].toLowerCase() === n.toLowerCase()) return t[2] === -1 ? -1 : r;
	}
	return -1;
}
function Hl(e) {
	let t = {}, n = [], r = [], i = 0, a;
	for (; (a = e.indexOf("<", i)) !== -1;) {
		n.push(e.slice(i, a)), i = a + 1;
		let o = Bl(e, a, t);
		if (o) {
			let [s, c, l, u, d] = o;
			if (l === -1) {
				t.unclosed = !0, n.push(yl(e.slice(a))), i = e.length;
				break;
			}
			if (i = l, s[1] === "/") {
				let e = zl(r, n, Nl(c));
				e === void 0 ? t.closed = !0 : (e && (t.closed = !0), n.push(e + s));
			} else if (ll.test(c)) t.element = !0, n.push(yl(s));
			else {
				let a = "", o = s, f = u;
				if (ul.test(c)) {
					let r = Vl(e, l, c);
					if (r === -1) {
						t.unclosed = !0, n.push(yl(s));
						continue;
					}
					a = yl(e.slice(l, r)), i = r, u && (t.selfClosing = !0, o = bl(s), f = !1);
				}
				let p = Nl(c);
				if (f && Pl(r[r.length - 1], p) && !Fl(p, d)) {
					if (p === "form") {
						t.closed = !0, n.push(yl(s));
						continue;
					}
					o = `${bl(s)}</${c}>`;
				}
				let m = Rl(r, n, p, d, f, t);
				m === void 0 ? (t.closed = !0, n.push(yl(s) + a)) : n.push(m, o + a);
			}
		} else pl.lastIndex = a, pl.test(e) ? (n.push(e.slice(a, pl.lastIndex)), i = pl.lastIndex) : (e.startsWith("<!--", a) && (t.unclosed = !0), n.push("&lt;"));
	}
	n.push(e.slice(i));
	for (let e = r.length - 1; e >= 0; e--) {
		let i = r[e];
		t.closed = !0, i.namespace === Sl && i.name === "form" ? n[i.part] = yl(n[i.part]) : n.push(`</${i.name}>`);
	}
	return n.join("");
}
var Ul = (e) => !Z(e) || Uc(e);
function Wl(e, t) {
	if (Ul(e) || Ul(t) || t === Object.prototype) throw Error("Invalid value");
	let n = [{
		src: e,
		des: t
	}];
	for (; n.length;) {
		let { src: e, des: t } = n.pop();
		Object.keys(e).forEach((r) => {
			if (r === "__proto__") return;
			let i = e[r];
			if (Uc(i)) {
				let e = [];
				e.length = i.length, t[r] = e, n.push({
					src: i,
					des: e
				});
			} else Z(i) ? ((!Z(t[r]) || Uc(t[r])) && (t[r] = q()), n.push({
				src: i,
				des: t[r]
			})) : t[r] = i;
		});
	}
}
// node_modules/@intlify/message-compiler/dist/message-compiler.mjs
function Gl(e, t, n) {
	return {
		line: e,
		column: t,
		offset: n
	};
}
function Kl(e, t, n) {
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
function ql(e, t, n = {}) {
	let { domain: r, messages: i, args: a } = n, o = SyntaxError(String(e));
	return o.code = e, t && (o.location = t), o.domain = r, o;
}
function Jl(e) {
	throw e;
}
var Yl = " ", Xl = "\r", Zl = "\n", Ql = "\u2028", $l = "\u2029";
function eu(e) {
	let t = e, n = 0, r = 1, i = 1, a = 0, o = (e) => t[e] === Xl && t[e + 1] === Zl, s = (e) => t[e] === Zl, c = (e) => t[e] === $l, l = (e) => t[e] === Ql, u = (e) => o(e) || s(e) || c(e) || l(e), d = () => n, f = () => r, p = () => i, m = () => a, h = (e) => o(e) || c(e) || l(e) ? Zl : t[e];
	function g() {
		return a = 0, u(n) && (r++, i = 0), o(n) && n++, n++, i++, t[n];
	}
	function _() {
		return o(n + a) && a++, a++, t[n + a];
	}
	function v() {
		n = 0, r = 1, i = 1, a = 0;
	}
	function y(e = 0) {
		a = e;
	}
	function b() {
		let e = n + a;
		for (; e !== n;) g();
		a = 0;
	}
	return {
		index: d,
		line: f,
		column: p,
		peekOffset: m,
		charAt: h,
		currentChar: () => h(n),
		currentPeek: () => h(n + a),
		next: g,
		peek: _,
		reset: v,
		resetPeek: y,
		skipToPeek: b
	};
}
var tu = void 0, nu = "	", ru = "'", iu = "tokenizer";
function au(e, t = {}) {
	let n = t.location !== !1, r = eu(e), i = () => r.index(), a = () => Gl(r.line(), r.column(), r.index()), o = a(), s = i(), c = {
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
			let r = ql(e, n ? Kl(a.startLoc, t) : null, {
				domain: iu,
				args: i
			});
			u(r);
		}
	}
	function f(e, t, r) {
		e.endLoc = a(), e.currentType = t;
		let i = { type: t };
		return n && (i.loc = Kl(e.startLoc, e.endLoc)), r != null && (i.value = r), i;
	}
	let p = (e) => f(e, 13);
	function m(e, t) {
		return e.currentChar() === t ? (e.next(), t) : (d($.EXPECTED_TOKEN, a(), 0, t), "");
	}
	function h(e, t = !1) {
		let n = "";
		for (; e.currentPeek() === Yl || t && e.currentPeek() === nu || e.currentPeek() === Zl;) n += e.currentPeek(), e.peek();
		return n;
	}
	function g(e, t = !1) {
		let n = h(e, t);
		return e.skipToPeek(), n;
	}
	function _(e) {
		if (e === tu) return !1;
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t === 95;
	}
	function v(e) {
		if (e === tu) return !1;
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57;
	}
	function y(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e, !0);
		let r = _(e.currentPeek());
		return e.resetPeek(), r;
	}
	function b(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e, !0);
		let r = v(e.currentPeek() === "-" ? e.peek() : e.currentPeek());
		return e.resetPeek(), r;
	}
	function x(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e, !0);
		let r = e.currentPeek() === ru;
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
			for (; e.currentPeek() === Zl;) e.peek();
			let t = e.currentPeek();
			return t === "{" ? _(e.peek()) : t === "@" || t === "|" || t === ":" || t === "." || t === Yl || !t ? !1 : ne(e, !1);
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
		for (; r === Yl || r === Zl;) n = !0, e.peek(), r = e.currentPeek();
		let i = !0;
		return r === "{" || r === "@" || !r ? i = n : r === "|" && (i = !n), t && e.resetPeek(), i;
	}
	function T(e, t) {
		let n = e.currentChar();
		if (n !== tu) return t(n) ? (e.next(), n) : null;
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
			else if (n === Yl || n === Zl) {
				if (ne(e)) {
					let r = n;
					do
						t += r, e.next(), r = e.currentChar();
					while (r === Yl || r === Zl);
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
		if (r && r !== "}" && r !== tu && r !== Yl && r !== nu && r !== Zl && r !== "　") {
			let t = _e(e);
			return d($.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n + t), n + t;
		}
		return e.currentChar() === tu && d($.UNTERMINATED_CLOSING_BRACE, a(), 0), n;
	}
	function de(e) {
		g(e);
		let t = "";
		return e.currentChar() === "-" ? (e.next(), t += `-${ce(e)}`) : t += ce(e), e.currentChar() === tu && d($.UNTERMINATED_CLOSING_BRACE, a(), 0), t;
	}
	function fe(e) {
		return e !== ru && e !== Zl;
	}
	function pe(e) {
		g(e), m(e, "'");
		let t = "", n = "";
		for (; t = T(e, fe);) n += t === "\\" ? me(e) : t;
		let r = e.currentChar();
		return r === Zl || r === tu ? (d($.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, a(), 0), r === Zl && (e.next(), m(e, "'")), n) : (m(e, "'"), n);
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
		return e !== "{" && e !== "}" && e !== Yl && e !== Zl;
	}
	function _e(e) {
		g(e);
		let t = "", n = "";
		for (; t = T(e, ge);) n += t;
		return n;
	}
	function ve(e) {
		let t = "", n = "";
		for (; t = E(e);) n += t;
		return n;
	}
	function ye(e) {
		return e !== "{" && e !== "@" && e !== "|" && e !== "(" && e !== ")" && e !== Yl && e !== nu && e !== Zl;
	}
	function be(e) {
		for (; e.currentChar() === nu;) e.next();
		let t = "", n;
		for (; (n = e.currentChar()) && ye(n);) t += n, e.next();
		return t;
	}
	function xe(e) {
		g(e);
		let t = m(e, "|");
		return g(e), t;
	}
	function Se(e, t) {
		let n = null;
		switch (e.currentChar()) {
			case "{": return t.braceNest >= 1 && d($.NOT_ALLOW_NEST_PLACEHOLDER, a(), 0), e.next(), n = f(t, 2, "{"), g(e, !0), t.braceNest++, n;
			case "}": return t.braceNest > 0 && t.currentType === 2 && d($.EMPTY_PLACEHOLDER, a(), 0), e.next(), n = f(t, 3, "}"), t.braceNest--, t.braceNest > 0 && g(e), t.inLinked && t.braceNest === 0 && (t.inLinked = !1), n;
			case "@": return t.braceNest > 0 && d($.UNTERMINATED_CLOSING_BRACE, a(), 0), n = Ce(e, t) || p(t), t.braceNest = 0, n;
			default: {
				let r = !0, i = !0, o = !0;
				if (w(e)) return t.braceNest > 0 && d($.UNTERMINATED_CLOSING_BRACE, a(), 0), n = f(t, 1, xe(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (t.braceNest > 0 && (t.currentType === 4 || t.currentType === 5 || t.currentType === 6)) return d($.UNTERMINATED_CLOSING_BRACE, a(), 0), t.braceNest = 0, we(e, t);
				if (r = y(e, t)) return n = f(t, 4, ue(e)), g(e, !0), n;
				if (i = b(e, t)) return n = f(t, 5, de(e)), g(e, !0), n;
				if (o = x(e, t)) return n = f(t, 6, pe(e)), g(e, !0), n;
				if (!r && !i && !o) return n = f(t, 12, _e(e)), d($.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n.value), g(e), n;
				break;
			}
		}
		return n;
	}
	function Ce(e, t) {
		let { currentType: n } = t, r = null, i = e.currentChar();
		switch (n !== 7 && n !== 8 && n !== 11 && n !== 9 || i !== Zl && i !== Yl || d($.INVALID_LINKED_FORMAT, a(), 0), i) {
			case "@": return e.next(), r = f(t, 7, "@"), t.inLinked = !0, r;
			case ".": return g(e), e.next(), f(t, 8, ".");
			case ":": return g(e), e.next(), f(t, 9, ":");
			default: return w(e) ? (r = f(t, 1, xe(e)), t.braceNest = 0, t.inLinked = !1, r) : S(e, t) || ee(e, t) ? (g(e), Ce(e, t)) : C(e, t) ? (g(e), f(t, 11, ve(e))) : te(e, t) ? (g(e), i === "{" ? Se(e, t) || r : f(t, 10, be(e))) : (n === 7 && d($.INVALID_LINKED_FORMAT, a(), 0), t.braceNest = 0, t.inLinked = !1, we(e, t));
		}
	}
	function we(e, t) {
		let n = { type: 13 };
		if (t.braceNest > 0) return Se(e, t) || p(t);
		if (t.inLinked) return Ce(e, t) || p(t);
		switch (e.currentChar()) {
			case "{": return Se(e, t) || p(t);
			case "}": return d($.UNBALANCED_CLOSING_BRACE, a(), 0), e.next(), f(t, 3, "}");
			case "@": return Ce(e, t) || p(t);
			default:
				if (w(e)) return n = f(t, 1, xe(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (ne(e)) return f(t, 0, le(e));
		}
		return n;
	}
	function Te() {
		let { currentType: e, offset: t, startLoc: n, endLoc: o } = c;
		return c.lastType = e, c.lastOffset = t, c.lastStartLoc = n, c.lastEndLoc = o, c.offset = i(), c.startLoc = a(), r.currentChar() === tu ? f(c, 13) : we(r, c);
	}
	return {
		nextToken: Te,
		currentOffset: i,
		currentPosition: a,
		context: l
	};
}
var ou = "parser", su = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, cu = /\\([\\@{}|])/g;
function lu(e, t) {
	return t;
}
function uu(e, t, n) {
	switch (e) {
		case "\\\\": return "\\";
		case "\\'": return "'";
		default: {
			let e = parseInt(t || n, 16);
			return e <= 55295 || e >= 57344 ? String.fromCodePoint(e) : "�";
		}
	}
}
function du(e = {}) {
	let t = e.location !== !1, { onError: n } = e;
	function r(e, r, i, a, ...o) {
		let s = e.currentPosition();
		if (s.offset += a, s.column += a, n) {
			let e = ql(r, t ? Kl(i, s) : null, {
				domain: ou,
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
		i && (e.type = i), t && (e.end = n, e.loc && (e.loc.end = r));
	}
	function o(e, t) {
		let n = e.context(), r = i(3, n.offset, n.startLoc);
		return r.value = t.replace(cu, lu), a(r, e.currentOffset(), e.currentPosition()), r;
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
		return o.value = t.replace(su, uu), e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function u(e) {
		let t = e.nextToken(), n = e.context(), { lastOffset: o, lastStartLoc: s } = n, c = i(8, o, s);
		return t.type === 11 ? (t.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, n.lastStartLoc, 0, fu(t)), c.value = t.value || "", a(c, e.currentOffset(), e.currentPosition()), { node: c }) : (r(e, $.UNEXPECTED_EMPTY_LINKED_MODIFIER, n.lastStartLoc, 0), c.value = "", a(c, o, s), {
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
		switch (o.type !== 9 && r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(o)), o = e.nextToken(), o.type === 2 && (o = e.nextToken()), o.type) {
			case 10:
				o.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(o)), n.key = d(e, o.value || "");
				break;
			case 4:
				o.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(o)), n.key = c(e, o.value || "");
				break;
			case 5:
				o.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(o)), n.key = s(e, o.value || "");
				break;
			case 6:
				o.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(o)), n.key = l(e, o.value || "");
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
					i.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(i)), n.items.push(o(e, i.value || ""));
					break;
				case 5:
					i.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(i)), n.items.push(s(e, i.value || ""));
					break;
				case 4:
					i.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(i)), n.items.push(c(e, i.value || ""));
					break;
				case 6:
					i.value ?? r(e, $.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, fu(i)), n.items.push(l(e, i.value || ""));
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
		let o = au(n, Fc({}, e)), s = o.context(), c = i(0, s.offset, s.startLoc);
		return t && c.loc && (c.loc.source = n), c.body = h(o), e.onCacheKey && (c.cacheKey = e.onCacheKey(n)), s.currentType !== 13 && r(o, $.UNEXPECTED_LEXICAL_ANALYSIS, s.lastStartLoc, 0, n[s.offset] || ""), a(c, o.currentOffset(), o.currentPosition()), c;
	}
	return { parse: g };
}
function fu(e) {
	if (e.type === 13) return "EOF";
	let t = (e.value || "").replace(/\r?\n/gu, "\\n");
	return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function pu(e, t = {}) {
	let n = {
		ast: e,
		helpers: /* @__PURE__ */ new Set()
	};
	return {
		context: () => n,
		helper: (e) => (n.helpers.add(e), e)
	};
}
function mu(e, t) {
	for (let n = 0; n < e.length; n++) hu(e[n], t);
}
function hu(e, t) {
	switch (e.type) {
		case 1:
			mu(e.cases, t), t.helper("plural");
			break;
		case 2:
			mu(e.items, t);
			break;
		case 6:
			hu(e.key, t), t.helper("linked"), t.helper("type");
			break;
		case 5:
			t.helper("interpolate"), t.helper("list");
			break;
		case 4: t.helper("interpolate"), t.helper("named");
	}
}
function gu(e, t = {}) {
	let n = pu(e);
	n.helper("normalize"), e.body && hu(e.body, n);
	let r = n.context();
	e.helpers = Array.from(r.helpers);
}
function _u(e) {
	let t = e.body;
	return t.type === 2 ? vu(t) : t.cases.forEach((e) => vu(e)), e;
}
function vu(e) {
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
			e.static = Jc(t);
			for (let t = 0; t < e.items.length; t++) {
				let n = e.items[t];
				(n.type === 3 || n.type === 9) && delete n.value;
			}
		}
	}
}
function yu(e) {
	switch (e.t = e.type, e.type) {
		case 0: {
			let t = e;
			yu(t.body), t.b = t.body, delete t.body;
			break;
		}
		case 1: {
			let t = e, n = t.cases;
			for (let e = 0; e < n.length; e++) yu(n[e]);
			t.c = n, delete t.cases;
			break;
		}
		case 2: {
			let t = e, n = t.items;
			for (let e = 0; e < n.length; e++) yu(n[e]);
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
			yu(t.key), t.k = t.key, delete t.key, t.modifier && (yu(t.modifier), t.m = t.modifier, delete t.modifier);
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
function bu(e, t) {
	let { sourceMap: n, filename: r, breakLineCode: i, needIndent: a } = t, o = t.location !== !1, s = {
		filename: r,
		code: "",
		column: 1,
		line: 1,
		offset: 0,
		map: void 0,
		breakLineCode: i,
		needIndent: a,
		indentLevel: 0
	};
	o && e.loc && (s.source = e.loc.source);
	function c(e, t) {
		s.code += e;
	}
	function l(e, t = !0) {
		let n = t ? i : "";
		c(a ? n + "  ".repeat(e) : n);
	}
	function u(e = !0) {
		let t = ++s.indentLevel;
		e && l(t);
	}
	function d(e = !0) {
		let t = --s.indentLevel;
		e && l(t);
	}
	function f() {
		l(s.indentLevel);
	}
	return {
		context: () => s,
		push: c,
		indent: u,
		deindent: d,
		newline: f,
		helper: (e) => `_${e}`,
		needIndent: () => s.needIndent
	};
}
function xu(e, t) {
	let { helper: n } = e;
	e.push(`${n("linked")}(`), Tu(e, t.key), t.modifier ? (e.push(", "), Tu(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function Su(e, t) {
	let { helper: n, needIndent: r } = e;
	e.push(`${n("normalize")}([`), e.indent(r());
	let i = t.items.length;
	for (let n = 0; n < i && (Tu(e, t.items[n]), n !== i - 1); n++) e.push(", ");
	e.deindent(r()), e.push("])");
}
function Cu(e, t) {
	let { helper: n, needIndent: r } = e;
	if (t.cases.length > 1) {
		e.push(`${n("plural")}([`), e.indent(r());
		let i = t.cases.length;
		for (let n = 0; n < i && (Tu(e, t.cases[n]), n !== i - 1); n++) e.push(", ");
		e.deindent(r()), e.push("])");
	}
}
function wu(e, t) {
	t.body ? Tu(e, t.body) : e.push("null");
}
function Tu(e, t) {
	let { helper: n } = e;
	switch (t.type) {
		case 0:
			wu(e, t);
			break;
		case 1:
			Cu(e, t);
			break;
		case 2:
			Su(e, t);
			break;
		case 6:
			xu(e, t);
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
var Eu = (e, t = {}) => {
	let n = Y(t.mode) ? t.mode : "normal", r = Y(t.filename) ? t.filename : "message.intl", i = !!t.sourceMap, a = t.breakLineCode == null ? n === "arrow" ? ";" : "\n" : t.breakLineCode, o = t.needIndent ? t.needIndent : n !== "arrow", s = e.helpers || [], c = bu(e, {
		mode: n,
		filename: r,
		sourceMap: i,
		breakLineCode: a,
		needIndent: o
	});
	c.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), c.indent(o), s.length > 0 && (c.push(`const { ${Jc(s.map((e) => `${e}: _${e}`), ", ")} } = ctx`), c.newline()), c.push("return "), Tu(c, e), c.deindent(o), c.push("}"), delete e.helpers;
	let { code: l, map: u } = c.context();
	return {
		ast: e,
		code: l,
		map: u ? u.toJSON() : void 0
	};
};
function Du(e, t = {}) {
	let n = Fc({}, t), r = !!n.jit, i = !!n.minify, a = n.optimize == null || n.optimize, o = du(n).parse(e);
	return r ? (a && _u(o), i && yu(o), {
		ast: o,
		code: ""
	}) : (gu(o, n), Eu(o, n));
}
// node_modules/@intlify/core-base/dist/core-base.mjs
function Ou() {
	typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Rc().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Rc().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
}
function ku(e) {
	return Z(e) && zu(e) === 0 && (Bc(e, "b") || Bc(e, "body"));
}
var Au = ["b", "body"];
function ju(e) {
	return Ku(e, Au);
}
var Mu = ["c", "cases"];
function Nu(e) {
	return Ku(e, Mu, []);
}
var Pu = ["s", "static"];
function Fu(e) {
	return Ku(e, Pu);
}
var Iu = ["i", "items"];
function Lu(e) {
	return Ku(e, Iu, []);
}
var Ru = ["t", "type"];
function zu(e) {
	return Ku(e, Ru);
}
var Bu = ["v", "value"];
function Vu(e, t) {
	let n = Ku(e, Bu);
	if (n != null) return n;
	throw Yu(t);
}
var Hu = ["m", "modifier"];
function Uu(e) {
	return Ku(e, Hu);
}
var Wu = ["k", "key"];
function Gu(e) {
	let t = Ku(e, Wu);
	if (t) return t;
	throw Yu(6);
}
function Ku(e, t, n) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (Bc(e, r) && e[r] != null) return e[r];
	}
	return n;
}
var qu = [
	...Au,
	...Mu,
	...Pu,
	...Iu,
	...Wu,
	...Hu,
	...Bu,
	...Ru,
	"start",
	"end",
	"loc",
	"cacheKey"
];
function Ju(e) {
	switch (e.type) {
		case 0: {
			let t = e;
			return {
				t: t.type,
				b: Ju(t.body)
			};
		}
		case 1: {
			let t = e;
			return {
				t: t.type,
				c: t.cases.map(Ju)
			};
		}
		case 2: {
			let t = e, n = t.items.map(Ju);
			return t.static ? {
				t: t.type,
				i: n,
				s: t.static
			} : t.static === void 0 ? {
				t: t.type,
				i: n
			} : {
				static: t.static,
				t: t.type,
				i: n
			};
		}
		case 3:
		case 9:
		case 8:
		case 7: {
			let t = e.value;
			return t ? {
				t: e.type,
				v: t
			} : t === void 0 ? { t: e.type } : {
				value: t,
				t: e.type
			};
		}
		case 6: {
			let t = e, n = Ju(t.key);
			return t.modifier ? {
				t: t.type,
				k: n,
				m: Ju(t.modifier)
			} : {
				t: t.type,
				k: n
			};
		}
		case 5: {
			let t = e;
			return {
				t: t.type,
				i: t.index
			};
		}
		case 4: {
			let t = e;
			return {
				t: t.type,
				k: t.key
			};
		}
		default: return e;
	}
}
function Yu(e) {
	return /* @__PURE__ */ Error(`unhandled node type: ${e}`);
}
function Xu(e) {
	return (t) => Zu(t, e);
}
function Zu(e, t) {
	let n = ju(t);
	if (n == null) throw Yu(0);
	if (zu(n) === 1) {
		let t = Nu(n);
		return e.plural(t.reduce((t, n) => [...t, Qu(e, n)], []));
	}
	return Qu(e, n);
}
function Qu(e, t) {
	let n = Fu(t);
	if (n != null) return e.type === "text" ? n : e.normalize([n]);
	{
		let n = Lu(t).reduce((t, n) => [...t, $u(e, n)], []);
		return e.normalize(n);
	}
}
function $u(e, t) {
	let n = zu(t);
	switch (n) {
		case 3:
		case 9: return Vu(t, n);
		case 4: {
			let r = t;
			if (Bc(r, "k") && r.k) return e.interpolate(e.named(r.k));
			if (Bc(r, "key") && r.key) return e.interpolate(e.named(r.key));
			throw Yu(n);
		}
		case 5: {
			let r = t;
			if (Bc(r, "i") && jc(r.i)) return e.interpolate(e.list(r.i));
			if (Bc(r, "index") && jc(r.index)) return e.interpolate(e.list(r.index));
			throw Yu(n);
		}
		case 6: {
			let n = t, r = Uu(n), i = Gu(n);
			return e.linked($u(e, i), r ? $u(e, r) : void 0, e.type);
		}
		case 7:
		case 8: return Vu(t, n);
		default: throw Error(`unhandled node on format message part: ${n}`);
	}
}
var ed = /* #__PURE__*/ Symbol("__staticMessage"), td = q(), nd = /* @__PURE__ */ new Map(), rd = /* @__PURE__ */ new Map(), id = [], ad = 0, od = 1e4, sd = 256;
function cd(e, t) {
	let n = ju(t);
	if (n != null && zu(n) !== 1) {
		let t = Fu(n);
		Y(t) && (e[ed] = t);
	}
	return e;
}
function ld(e, t = {}) {
	let n = !1, r = t.onError || Jl;
	t.onError = (e) => {
		n = !0, r(e);
	};
	let i = Du(e, t);
	return {
		...i,
		ast: Ju(i.ast),
		detectError: n
	};
}
/* #__NO_SIDE_EFFECTS__ */
function ud(e, t) {
	if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && Y(e)) {
		X(t.warnHtmlMessage) && t.warnHtmlMessage;
		let n = t.key === e, r = (n ? rd : nd).get(e);
		if (r) return r;
		let { ast: i, detectError: a } = ld(e, {
			...t,
			onCacheKey: void 0,
			location: !1,
			jit: !0
		}), o = Xu(i);
		if (!a) {
			let t = cd(o, i);
			if (!n) nd.set(e, t);
			else if (e.length <= sd) {
				let n = id[ad];
				n !== void 0 && rd.delete(n), rd.set(e, t), id[ad] = e, ad = (ad + 1) % od;
			}
		}
		return o;
	}
	{
		if (!ku(e)) return (() => e);
		let t = e.cacheKey;
		return t ? td[t] || (td[t] = cd(Xu(e), e)) : Xu(e);
	}
}
var dd = null;
function fd(e) {
	dd = e;
}
function pd(e, t, n) {
	dd && dd.emit("i18n:init", {
		timestamp: Date.now(),
		i18n: e,
		version: t,
		meta: n
	});
}
var md = /* #__PURE__*/ hd("function:translate");
function hd(e) {
	return (t) => dd && dd.emit(e, t);
}
var gd = {
	INVALID_ARGUMENT: 17,
	INVALID_DATE_ARGUMENT: 18,
	INVALID_ISO_DATE_ARGUMENT: 19,
	NOT_SUPPORT_NON_STRING_MESSAGE: 20,
	NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
	NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
	NOT_SUPPORT_LOCALE_TYPE: 23
};
function _d(e) {
	return ql(e, null, void 0);
}
gd.INVALID_ARGUMENT, gd.INVALID_DATE_ARGUMENT, gd.INVALID_ISO_DATE_ARGUMENT, gd.NOT_SUPPORT_NON_STRING_MESSAGE, gd.NOT_SUPPORT_LOCALE_PROMISE_VALUE, gd.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION, gd.NOT_SUPPORT_LOCALE_TYPE;
function vd(e, t) {
	return t.locale == null ? bd(e.locale) : bd(t.locale);
}
var yd = /* @__PURE__ */ new WeakMap();
function bd(e) {
	if (Y(e)) return e;
	if (J(e)) {
		let t = e.resolvedOnce ? yd.get(e) : void 0;
		if (t != null) return t;
		if (e.constructor.name === "Function") {
			let t = e();
			if (Wc(t)) throw _d(gd.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
			return e.resolvedOnce && yd.set(e, t), t;
		}
		throw _d(gd.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
	}
	throw _d(gd.NOT_SUPPORT_LOCALE_TYPE);
}
function xd(e, t, n) {
	return [.../* @__PURE__ */ new Set([n, ...Uc(t) ? t : Z(t) ? Object.keys(t).filter((e) => e !== "default") : Y(t) ? [t] : [n]])];
}
function Sd(e, t, n) {
	let r = Y(n) ? n : qd, i = e, a;
	Z(t) ? (i.__localeChainObjectCache ||= /* @__PURE__ */ new WeakMap(), a = i.__localeChainObjectCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainObjectCache.set(t, a))) : (i.__localeChainCache ||= /* @__PURE__ */ new Map(), a = i.__localeChainCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainCache.set(t, a)));
	let o = a.get(r);
	if (o) return o;
	let s = [], c = [n];
	for (; Uc(c);) c = Dd(s, c, t);
	let l = Uc(t) || !Q(t) ? t : t.default ? t.default : null;
	return c = Y(l) ? [l] : l, Uc(c) && Dd(s, c, !1), Ed(r) && (a.size >= Td && a.delete(a.keys().next().value), a.set(r, s)), s;
}
var Cd = 32, wd = 256, Td = 1e3;
function Ed(e) {
	if (e.length > wd) return !1;
	let t = 1;
	for (let n = e.indexOf("-"); n !== -1; n = e.indexOf("-", n + 1)) t++;
	return t <= Cd;
}
function Dd(e, t, n) {
	let r = !0;
	for (let i = 0; i < t.length && X(r); i++) Y(t[i]) && (r = Od(e, t[i], n));
	return r;
}
function Od(e, t, n) {
	let r = kd(e, t, n);
	if (r !== !0) return r;
	let i = [];
	for (let e = t.indexOf("-"); e !== -1 && e <= wd && i.length < Cd; e = t.indexOf("-", e + 1)) i.push(e);
	for (let a = i.length - 1; a >= 0 && r === !0; a--) r = kd(e, t.slice(0, i[a]), n);
	return r;
}
function kd(e, t, n) {
	let r = !1;
	if (!e.includes(t) && (r = !0, t)) {
		r = t[t.length - 1] !== "!";
		let i = t.replace(/!/g, "");
		e.push(i), (Uc(n) || Q(n)) && n[i] && (r = n[i]);
	}
	return r;
}
var Ad = /* @__PURE__ */ new Set(qu), jd = [];
jd[0] = {
	w: [0],
	i: [3, 0],
	"[": [4],
	o: [7]
}, jd[1] = {
	w: [1],
	".": [2],
	"[": [4],
	o: [7]
}, jd[2] = {
	w: [2],
	i: [3, 0],
	0: [3, 0]
}, jd[3] = {
	i: [3, 0],
	0: [3, 0],
	w: [1, 1],
	".": [2, 1],
	"[": [4, 1],
	o: [7, 1]
}, jd[4] = {
	"'": [5, 0],
	"\"": [6, 0],
	"[": [4, 2],
	"]": [1, 3],
	o: 8,
	l: [4, 0]
}, jd[5] = {
	"'": [4, 0],
	o: 8,
	l: [5, 0]
}, jd[6] = {
	"\"": [4, 0],
	o: 8,
	l: [6, 0]
};
var Md = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Nd(e) {
	return Md.test(e);
}
function Pd(e) {
	let t = e.charCodeAt(0);
	return t === e.charCodeAt(e.length - 1) && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Fd(e) {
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
function Id(e) {
	let t = e.trim();
	return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Nd(t) ? Pd(t) : "*" + t;
}
function Ld(e) {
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
			if (i = 0, o === void 0 || (o = Id(o), o === !1)) return !1;
			p[1]();
		}
	};
	function m() {
		let t = e[n + 1];
		if (r === 5 && t === "'" || r === 6 && t === "\"") return n++, s = "\\" + t, p[0](), !0;
	}
	for (; r !== null;) {
		if (n++, a = e[n], a === "\\" && m()) continue;
		if (c = Fd(a), d = jd[r], l = d[c] || d.l || 8, l === 8) return;
		let i = r;
		if (r = l[0], r === 3 && i !== 3 && (f = n), l[1] !== void 0 && (u = p[l[1]])) {
			if (s = a, u() === !1) return;
			l[1] === 1 && i === 3 && (t[t.length - 1] = e.slice(f, n));
		}
		if (r === 7) return t;
	}
}
var Rd = /* @__PURE__ */ new Map(), zd = 1e4, Bd = 1e3, Vd = [], Hd = 0;
function Ud(e, t) {
	return Z(e) ? Vc(e, t) : null;
}
function Wd(e, t) {
	if (!Z(e)) return null;
	let n = Rd.get(t);
	if (!n) {
		let e = Ld(t);
		if (e && (n = {
			keys: e,
			ast: e.some((e) => Ad.has(e))
		}, t.length <= Bd)) {
			let e = Vd[Hd];
			e !== void 0 && Rd.delete(e), Rd.set(t, n), Vd[Hd] = t, Hd = (Hd + 1) % zd;
		}
	}
	if (!n) return null;
	let { keys: r, ast: i } = n, a = r.length, o = e, s = 0;
	for (; s < a;) {
		let e = r[s];
		if (i && Ad.has(e) && ku(o) || !Z(o)) return null;
		let t = Vc(o, e);
		if (t === void 0 || J(o)) return null;
		o = t, s++;
	}
	return o;
}
var Gd = {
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
Gd.NOT_FOUND_KEY, Gd.FALLBACK_TO_TRANSLATE, Gd.CANNOT_FORMAT_NUMBER, Gd.FALLBACK_TO_NUMBER_FORMAT, Gd.CANNOT_FORMAT_DATE, Gd.FALLBACK_TO_DATE_FORMAT, Gd.EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER, Gd.INVALID_NUMBER_ARGUMENT, Gd.INVALID_DATE_ARGUMENT;
var Kd = "11.5.3", qd = "en-US", Jd = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Yd() {
	return {
		upper: (e, t) => t === "text" && Y(e) ? e.toUpperCase() : t === "vnode" && Z(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
		lower: (e, t) => t === "text" && Y(e) ? e.toLowerCase() : t === "vnode" && Z(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
		capitalize: (e, t) => t === "text" && Y(e) ? Jd(e) : t === "vnode" && Z(e) && "__v_isVNode" in e ? Jd(e.children) : e
	};
}
var Xd;
function Zd(e) {
	Xd = e;
}
var Qd;
function $d(e) {
	Qd = e;
}
var ef;
function tf(e) {
	ef = e;
}
var nf = null, rf = /* @__NO_SIDE_EFFECTS__ */ () => nf, af = null, of = (e) => {
	af = e;
}, sf = () => af, cf = 0;
function lf(e = {}) {
	let t = J(e.onWarn) ? e.onWarn : Yc, n = Y(e.version) ? e.version : Kd, r = Y(e.locale) || J(e.locale) ? e.locale : qd, i = J(r) ? qd : r, a = Uc(e.fallbackLocale) || Q(e.fallbackLocale) || Y(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i, o = Q(e.messages) ? e.messages : uf(i), s = Q(e.datetimeFormats) ? e.datetimeFormats : uf(i), c = Q(e.numberFormats) ? e.numberFormats : uf(i), l = Fc(q(), e.modifiers, Yd()), u = e.pluralRules || q(), d = J(e.missing) ? e.missing : null, f = X(e.missingWarn) || Nc(e.missingWarn) ? e.missingWarn : !0, p = X(e.fallbackWarn) || Nc(e.fallbackWarn) ? e.fallbackWarn : !0, m = !!e.fallbackFormat, h = !!e.unresolving, g = J(e.postTranslation) ? e.postTranslation : null, _ = Q(e.processor) ? e.processor : null, v = !X(e.warnHtmlMessage) || e.warnHtmlMessage, y = !!e.escapeParameter, b = J(e.messageCompiler) ? e.messageCompiler : Xd, x = J(e.messageResolver) ? e.messageResolver : Qd || Ud, S = J(e.localeFallbacker) ? e.localeFallbacker : ef || xd, C = Z(e.fallbackContext) ? e.fallbackContext : void 0, ee = e, te = Z(ee.__datetimeFormatters) ? ee.__datetimeFormatters : /* @__PURE__ */ new Map(), w = Z(ee.__numberFormatters) ? ee.__numberFormatters : /* @__PURE__ */ new Map(), ne = Z(ee.__meta) ? ee.__meta : {};
	cf++;
	let T = {
		version: n,
		cid: cf,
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
	return T.datetimeFormats = s, T.numberFormats = c, T.__datetimeFormatters = te, T.__numberFormatters = w, __INTLIFY_PROD_DEVTOOLS__ && pd(T, n, ne), T;
}
var uf = (e) => ({ [e]: q() });
function df(e, t, n, r, i) {
	let { missing: a, onWarn: o } = e;
	if (a !== null) {
		let r = a(e, n, t, i);
		return Y(r) ? r : t;
	}
	return t;
}
function ff(e, t) {
	let n = e;
	Z(t) ? n.__localeChainObjectCache?.delete(t) : n.__localeChainCache?.delete(t);
}
function pf(e, t, n) {
	ff(e, n), e.fallbackContext && ff(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function mf(e) {
	let t = e.indexOf("-");
	return t === -1 ? e : e.slice(0, t);
}
function hf(e, t) {
	return e !== t && mf(e) === mf(t);
}
function gf(e, t) {
	let n = t.indexOf(e);
	if (n === -1) return !1;
	for (let r = n + 1; r < t.length; r++) if (hf(e, t[r])) return !0;
	return !1;
}
function _f(e, t, n, r, i, a, o) {
	let { fallbackLocale: s, localeFallbacker: c, onWarn: l } = e, u = c(e, s, n);
	for (let n = 0; n < u.length; n++) {
		let a = u[n];
		if (Q(Vc(Vc(r, a) || {}, t)) && Y(a)) return a;
		df(e, t, a, i, o);
	}
	return null;
}
function vf(e, t, n) {
	let r = `${e}__${t}`;
	return Q(n) && !Pc(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function yf(e, t, n) {
	for (let r in n) {
		let n = `${t}__${r}`;
		for (let t of e.keys()) (t === n || t.startsWith(`${n}__`)) && e.delete(t);
	}
}
function bf(e, t, n, r) {
	let [, i, a, o] = e, s = n;
	return Y(i) ? t.key = i : Q(i) && Object.keys(i).forEach((e) => {
		r.includes(e) ? s[e] = i[e] : t[e] = i[e];
	}), Y(a) ? t.locale = a : Q(a) && (s = a), Q(o) && (s = o), s;
}
var xf = typeof Intl < "u";
xf && Intl.DateTimeFormat, xf && Intl.NumberFormat;
function Sf(e, ...t) {
	let { datetimeFormats: n, unresolving: r, onWarn: i } = e, { __datetimeFormatters: a } = e;
	if (!Y(t[0]) && !Mc(t[0]) && !jc(t[0])) return "";
	let [o, s, c, l] = wf(...t), u = X(c.missingWarn) ? c.missingWarn : e.missingWarn, d = X(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, f = !!c.part, p = vd(e, c);
	if (!Y(o) || o === "") {
		let e = new Intl.DateTimeFormat(p.replace(/!/g, ""), l);
		return f ? e.formatToParts(s) : e.format(s);
	}
	let m = _f(e, o, p, n, u, d, "datetime format");
	if (!Y(m)) return r ? -1 : o;
	let h = n[m][o], g = vf(m, o, l), _ = a.get(g);
	return _ || (_ = new Intl.DateTimeFormat(m, Fc({}, h, l)), a.set(g, _)), f ? _.formatToParts(s) : _.format(s);
}
var Cf = [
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
function wf(...e) {
	let [t] = e, n = q(), r = q(), i;
	if (Y(t)) {
		let e = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
		if (!e) throw _d(gd.INVALID_ISO_DATE_ARGUMENT);
		let n = e[3] ? e[3].trim().startsWith("T") ? `${e[1].trim()}${e[3].trim()}` : `${e[1].trim()}T${e[3].trim()}` : e[1].trim();
		i = new Date(n);
		try {
			i.toISOString();
		} catch {
			throw _d(gd.INVALID_ISO_DATE_ARGUMENT);
		}
	} else if (Mc(t)) {
		if (isNaN(t.getTime())) throw _d(gd.INVALID_DATE_ARGUMENT);
		i = t;
	} else if (jc(t)) i = t;
	else throw _d(gd.INVALID_ARGUMENT);
	let a = bf(e, n, r, Cf);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function Tf(e, t, n) {
	yf(e.__datetimeFormatters, t, n);
}
function Ef(e, ...t) {
	let { numberFormats: n, unresolving: r, onWarn: i } = e, { __numberFormatters: a } = e;
	if (!jc(t[0])) return "";
	let [o, s, c, l] = Of(...t), u = X(c.missingWarn) ? c.missingWarn : e.missingWarn, d = X(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, f = !!c.part, p = vd(e, c);
	if (!Y(o) || o === "") {
		let e = new Intl.NumberFormat(p.replace(/!/g, ""), l);
		return f ? e.formatToParts(s) : e.format(s);
	}
	let m = _f(e, o, p, n, u, d, "number format");
	if (!Y(m)) return r ? -1 : o;
	let h = n[m][o], g = vf(m, o, l), _ = a.get(g);
	return _ || (_ = new Intl.NumberFormat(m, Fc({}, h, l)), a.set(g, _)), f ? _.formatToParts(s) : _.format(s);
}
var Df = [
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
function Of(...e) {
	let [t] = e, n = q(), r = q();
	if (!jc(t)) throw _d(gd.INVALID_ARGUMENT);
	let i = t, a = bf(e, n, r, Df);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function kf(e, t, n) {
	yf(e.__numberFormatters, t, n);
}
var Af = (e) => e, jf = (e) => "", Mf = "text", Nf = (e) => e.length === 0 ? "" : Jc(e), Pf = qc, Ff = 32;
function If(e, t) {
	return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Lf(e) {
	let t = jc(e.pluralIndex) ? e.pluralIndex : -1;
	return jc(e.named?.count) ? e.named.count : jc(e.named?.n) ? e.named.n : t;
}
function Rf(e) {
	let t = q();
	for (let n of Object.keys(e)) {
		let r = e[n];
		t[n] = Y(r) ? Xc(r) : r;
	}
	return t;
}
function zf(e = {}) {
	let t = e.locale, n = Lf(e), r = Y(t) && e.pluralRules && J(Vc(e.pluralRules, t)) ? e.pluralRules[t] : If, i = r === If ? void 0 : If, a = (e) => e[r(n, e.length, i)], o = e.list || [], s = (e) => o[e], c = e.named || q(), l = jc(e.pluralIndex), u = e.escapeNamed ? Rf(c) : null, d = (t) => {
		let n;
		return u && t in u ? n = u[t] : (n = Hc(t) ? Vc(c, t) : c[t], u && Y(n) && (n = Xc(n))), l && !n && (t === "count" || t === "n") ? e.pluralIndex : n;
	};
	function f(t, n) {
		return (J(e.messages) ? e.messages(t, !!n) : Z(e.messages) ? e.messages[t] : !1) || (e.parent ? e.parent.message(t) : jf);
	}
	let p = (t) => e.modifiers ? Vc(e.modifiers, t) : Af, m = J(e.processor?.normalize) ? e.processor.normalize : Nf, h = J(e.processor?.interpolate) ? e.processor.interpolate : Pf, g = Y(e.processor?.type) ? e.processor.type : Mf, _ = [], v = {
		list: s,
		named: d,
		plural: a,
		linked: (e, ...t) => {
			let [n, r] = t, i = "text", a = "";
			t.length === 1 ? Z(n) ? (a = n.modifier || a, i = n.type || i) : Y(n) && (a = n || a) : t.length === 2 && (Y(n) && (a = n || a), Y(r) && (i = r || i));
			let o;
			if (!(_.indexOf(e) !== -1 || _.length >= Ff)) {
				_.push(e);
				try {
					o = f(e, !0)(v);
				} finally {
					_.pop();
				}
			}
			let s = o === "" || o === void 0 ? e : o, c = i === "vnode" && Uc(s) && a ? s[0] : s;
			if (!a) return c;
			let l = p(a);
			return J(l) ? l(c, i) : c;
		},
		message: f,
		type: g,
		interpolate: h,
		normalize: m,
		values: Fc(q(), o, u || c, l ? {
			count: d("count"),
			n: d("n")
		} : {})
	};
	return v;
}
var Bf = () => "", Vf = Object.freeze(q()), Hf = (e) => J(e), Uf = (e) => Y(e) || ku(e) || Hf(e);
function Wf(e, ...t) {
	let { fallbackFormat: n, postTranslation: r, unresolving: i, messageCompiler: a, fallbackLocale: o, messages: s } = e, [c, l] = Qf(...t), u = X(l.missingWarn) ? l.missingWarn : e.missingWarn, d = X(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, f = X(l.escapeParameter) ? l.escapeParameter : e.escapeParameter, p = !!l.resolvedMessage, m = Y(l.default) ? l.default : (X(l.default) ? l.default : n) ? a ? c : () => c : null, h = m != null && (Y(m) || J(m)), g = vd(e, l);
	f && Gf(l);
	let [_, v, y] = p ? [
		c,
		g,
		Vc(s, g) || q()
	] : Jf(e, c, g, o, d, u), b = _, x = c;
	if (!p && !Uf(b) && h && (b = m, x = b), !p && (!Uf(b) || !Y(v))) return i ? -1 : c;
	let S = !1, C = Hf(b) ? b : Yf(e, c, v, b, x, () => {
		S = !0;
	});
	if (S) return b;
	let ee = e.processor == null ? C[ed] : void 0, te = Xf(e, C, ee === void 0 ? zf(tp(e, v, y, l, f)) : void 0, ee), w = r ? r(te, c) : te;
	if (f && Y(w) && (w = Hl(w)), __INTLIFY_PROD_DEVTOOLS__) {
		let t = {
			timestamp: Date.now(),
			key: Y(c) ? c : Hf(b) ? b.key : "",
			locale: v || (Hf(b) ? b.locale : ""),
			format: Y(b) ? b : Hf(b) ? b.source : "",
			message: w
		};
		t.meta = Fc({}, e.__meta, /* @__PURE__ */ rf() || {}), md(t);
	}
	return w;
}
function Gf(e) {
	Uc(e.list) && (e.list = e.list.map((e) => Y(e) ? Xc(e) : e));
}
function Kf(e) {
	return Y(e) ? e : Xc(qc(e));
}
function qf(e, t) {
	return !t || J(e?.interpolate) ? e : Fc({}, e, { interpolate: Kf });
}
function Jf(e, t, n, r, i, a) {
	let { messages: o, onWarn: s, messageResolver: c, localeFallbacker: l } = e, u = l(e, r, n), d = q(), f, p = null;
	for (let n = 0; n < u.length && (f = u[n], d = Vc(o, f) || q(), (p = c(d, t)) === null && (p = Vc(d, t)), !Uf(p)); n++) if (!gf(f, u)) {
		let n = df(e, t, f, a, "translate");
		n !== t && (p = n);
	}
	return [
		p,
		f,
		d
	];
}
function Yf(e, t, n, r, i, a) {
	let { messageCompiler: o, warnHtmlMessage: s } = e;
	if (Hf(r)) {
		let e = r;
		return e.locale = e.locale || n, e.key = e.key || t, e;
	}
	if (o == null) {
		let e = (() => r);
		return e.locale = n, e.key = t, e;
	}
	let c = o(r, $f(e, n, i, r, s, a));
	return c.locale = n, c.key = t, c.source = r, c;
}
function Xf(e, t, n, r) {
	return n ? t(n) : r;
}
function Zf(e) {
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function Qf(...e) {
	let [t, n, r] = e;
	if (!Y(t) && !jc(t) && !Hf(t) && !ku(t)) throw _d(gd.INVALID_ARGUMENT);
	let i = jc(t) ? String(t) : (Hf(t), t);
	if (n === void 0 && r === void 0) return [i, Vf];
	let a = q();
	return jc(n) ? a.plural = n : Y(n) ? a.default = n : Q(n) && !(Pc(n) && Zf(n)) ? a.named = n : Uc(n) && (a.list = n), jc(r) ? a.plural = r : Y(r) ? a.default = r : Q(r) && Fc(a, r), [i, a];
}
function $f(e, t, n, r, i, a) {
	return {
		locale: t,
		key: n,
		warnHtmlMessage: i,
		onError: (e) => {
			throw a && a(e), e;
		},
		onCacheKey: (e) => kc(t, n, e)
	};
}
function ep(e, t, n, r, i) {
	let { messages: a, messageResolver: o, localeFallbacker: s } = e, c = s(e, r, n);
	for (let e = 0; e < c.length; e++) {
		let n = Vc(a, c[e]);
		if (n == null) continue;
		let r = n === i ? null : o(n, t);
		if (r === null && (r = Vc(n, t)), Uf(r)) return r;
	}
	return null;
}
function tp(e, t, n, r, i) {
	let { modifiers: a, pluralRules: o, messageResolver: s, fallbackLocale: c, fallbackContext: l } = e, u = X(r.fallbackWarn) ? r.fallbackWarn : e.fallbackWarn, d = X(r.missingWarn) ? r.missingWarn : e.missingWarn, f = {
		locale: t,
		modifiers: a,
		pluralRules: o,
		messages: (r, i) => {
			let a = s(n, r);
			if (a == null && i && l && ep(e, r, t, c, n) != null && (a = Jf(e, r, t, c, u, d)[0]), a == null && (l || i)) {
				let [n, , i] = Jf(l || e, r, t, c, u, d);
				a = n ?? s(i, r);
			}
			if (Y(a) || ku(a)) {
				let n = !1, i = Yf(e, r, t, a, r, () => {
					n = !0;
				});
				return n ? Bf : i;
			}
			return Hf(a) ? a : Bf;
		}
	}, p = qf(e.processor, i);
	return p && (f.processor = p), r.list && (f.list = r.list), r.named && (f.named = r.named, i && (f.escapeNamed = !0)), jc(r.plural) && (f.pluralIndex = r.plural), f;
}
Ou();
// node_modules/vue-i18n/dist/vue-i18n.mjs
var np = "11.5.3";
function rp() {
	typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (Rc().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (Rc().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Rc().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Rc().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
var ip = {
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
function ap(e, ...t) {
	return ql(e, null, void 0);
}
ip.UNEXPECTED_RETURN_TYPE, ip.INVALID_ARGUMENT, ip.MUST_BE_CALL_SETUP_TOP, ip.NOT_INSTALLED, ip.UNEXPECTED_ERROR, ip.REQUIRED_VALUE, ip.INVALID_VALUE, ip.CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN, ip.NOT_INSTALLED_WITH_PROVIDE, ip.NOT_COMPATIBLE_LEGACY_VUE_I18N, ip.NOT_AVAILABLE_COMPOSITION_IN_LEGACY;
var op = /* #__PURE__*/ Oc("__translateVNode"), sp = /* #__PURE__*/ Oc("__resolveTranslate"), cp = /* #__PURE__*/ Oc("__datetimeParts"), lp = /* #__PURE__*/ Oc("__numberParts"), up = Oc("__setPluralRules");
Oc("__intlifyMeta");
var dp = /* #__PURE__*/ Oc("__injectWithOption"), fp = /* #__PURE__*/ Oc("__dispose"), pp = {
	FALLBACK_TO_ROOT: 10,
	NOT_FOUND_PARENT_SCOPE: 11,
	IGNORE_OBJ_FLATTEN: 12,
	DEPRECATE_LEGACY_MODE: 13,
	DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE: 14,
	DUPLICATE_USE_I18N_CALLING: 15,
	IGNORE_UNSAFE_LOCALE: 16
};
pp.FALLBACK_TO_ROOT, pp.NOT_FOUND_PARENT_SCOPE, pp.IGNORE_OBJ_FLATTEN, pp.DEPRECATE_LEGACY_MODE, pp.DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE, pp.DUPLICATE_USE_I18N_CALLING, pp.IGNORE_UNSAFE_LOCALE;
var mp = null;
{
	let e = Rc().__VUE_INSTANCE_SETTERS__;
	Uc(e) && e.push((e) => {
		mp = e;
	});
}
function hp(e) {
	return !!Hc(e);
}
function gp(e) {
	if (!Z(e) || ku(e)) return e;
	for (let t in e) if (Bc(e, t)) {
		if (!t.includes(".")) Z(e[t]) && gp(e[t]);
		else {
			let n = t.split("."), r = n.length - 1, i = e, a = !1;
			for (let e = 0; e < r; e++) {
				if (n[e] === "__proto__") throw Error(`unsafe key: ${n[e]}`);
				if (n[e] in i || (i[n[e]] = q()), !Z(i[n[e]]) || ku(i[n[e]]) && qu.includes(n[e + 1])) {
					a = !0;
					break;
				}
				i = i[n[e]];
			}
			a || (i[n[r]] = e[t], delete e[t]);
			let o = i[n[r]];
			Z(o) && gp(o);
		}
	}
	return e;
}
function _p(e, t) {
	let { messages: n, __i18n: r, messageResolver: i, flatJson: a } = t, o = Q(n) ? n : Uc(r) ? q() : { [e]: q() };
	if (Uc(r) && r.forEach((e) => {
		if ("locale" in e && "resource" in e) {
			let { locale: t, resource: n } = e;
			if (t) {
				if (hp(t)) return;
				o[t] = Vc(o, t) || q(), Wl(n, o[t]);
			} else Wl(n, o);
		} else Y(e) && Wl(JSON.parse(e), o);
	}), i == null && a) for (let e in o) Bc(o, e) && gp(o[e]);
	return o;
}
function vp(e) {
	return e.type;
}
function yp(e, t, n) {
	let r = Z(t.messages) ? t.messages : q();
	"__i18nGlobal" in n && (r = _p(e.locale.value, {
		messages: r,
		__i18n: n.__i18nGlobal
	}));
	let i = Object.keys(r);
	if (i.length && i.forEach((t) => {
		e.mergeLocaleMessage(t, r[t]);
	}), Z(t.datetimeFormats)) {
		let n = Object.keys(t.datetimeFormats);
		n.length && n.forEach((n) => {
			e.mergeDateTimeFormat(n, t.datetimeFormats[n]);
		});
	}
	if (Z(t.numberFormats)) {
		let n = Object.keys(t.numberFormats);
		n.length && n.forEach((n) => {
			e.mergeNumberFormat(n, t.numberFormats[n]);
		});
	}
}
function bp(e) {
	return U(so, null, e, 0);
}
function xp() {
	return mp ?? Fo();
}
function Sp(e) {
	return e.scope;
}
function Cp(e, t) {
	let n = Sp(e);
	n.active ? n.run(() => Lt(t)) : t();
}
var wp = () => [], Tp = () => !1, Ep = 0;
function Dp(e) {
	return ((t, n, r, i) => e(n, r, xp() || void 0, i));
}
function Op(e = {}) {
	let { __root: t, __injectWithOption: n } = e, r = t === void 0, i = e.messageResolver == null && e.flatJson, a = Dc ? I : cr, o = !X(e.inheritLocale) || e.inheritLocale, s = a(t && o ? t.locale.value : Y(e.locale) ? e.locale : qd), c = a(t && o ? t.fallbackLocale.value : Y(e.fallbackLocale) || Uc(e.fallbackLocale) || Q(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s.value), l = a(_p(s.value, e)), u = a(Q(e.datetimeFormats) ? e.datetimeFormats : { [s.value]: {} }), d = a(Q(e.numberFormats) ? e.numberFormats : { [s.value]: {} }), f = t ? t.missingWarn : X(e.missingWarn) || Nc(e.missingWarn) ? e.missingWarn : !0, p = t ? t.fallbackWarn : X(e.fallbackWarn) || Nc(e.fallbackWarn) ? e.fallbackWarn : !0, m = t ? t.fallbackRoot : !X(e.fallbackRoot) || e.fallbackRoot, h = !!e.fallbackFormat, g = J(e.missing) ? e.missing : null, _ = J(e.missing) ? Dp(e.missing) : null, v = J(e.postTranslation) ? e.postTranslation : null, y = t ? t.warnHtmlMessage : !X(e.warnHtmlMessage) || e.warnHtmlMessage, b = e.escapeParameter == null ? !!t && t.escapeParameter : !!e.escapeParameter, x = t ? t.modifiers : Q(e.modifiers) ? e.modifiers : {}, S = e.pluralRules || t && t.pluralRules, C;
	C = (() => {
		r && of(null);
		let t = {
			version: np,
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
		let n = lf(t);
		return r && of(n), n;
	})(), pf(C, s.value, c.value);
	function ee() {
		return [
			s.value,
			c.value,
			l.value,
			u.value,
			d.value
		];
	}
	let te = K({
		get: () => s.value,
		set: (e) => {
			C.locale = e, s.value = e;
		}
	});
	function w(e) {
		r || (C.fallbackContext = sf());
		try {
			return e();
		} finally {
			r || (C.fallbackContext = void 0);
		}
	}
	function ne(e) {
		w(() => pf(C, s.value, e));
	}
	let T = K({
		get: () => c.value,
		set: (e) => {
			c.value = e, C.fallbackLocale = c.value, ne(c.value);
		}
	}), re = K(() => l.value), E = /* #__PURE__*/ K(() => u.value), D = /* #__PURE__*/ K(() => d.value);
	function ie() {
		return J(v) ? v : null;
	}
	function ae(e) {
		v = e, C.postTranslation = e;
	}
	function oe() {
		return g;
	}
	function se(e) {
		_ = J(e) ? Dp(e) : null, g = J(e) ? e : null, C.missing = _;
	}
	let O = (e, n, r, i, a, o) => {
		ee();
		let s;
		try {
			__INTLIFY_PROD_DEVTOOLS__, s = w(() => e(C));
		} finally {
			__INTLIFY_PROD_DEVTOOLS__;
		}
		if (r !== "translate exists" && jc(s) && s === -1 || r === "translate exists" && !s) {
			let [e, r, o] = n();
			return t && m ? i(t) : a(e);
		}
		if (o(s)) return s;
		/* istanbul ignore next */
		throw ap(ip.UNEXPECTED_RETURN_TYPE);
	};
	function ce(e, t, n) {
		if (!t) return Reflect.apply(Wf, null, [e, ...n]);
		let r = e;
		try {
			return r.processor = me, Reflect.apply(Wf, null, [r, ...n]);
		} finally {
			r.processor = null;
		}
	}
	function le(e, t, n = !1) {
		return O((r) => ce(r, n, [
			e,
			{},
			Fc({}, t, { default: !1 })
		]), () => [e, t], "translate", (r) => r[sp](e, t, n), () => -1, (e) => n ? Uc(e) : Y(e));
	}
	function ue(e) {
		return b && !X(e.escapeParameter) ? Fc({}, e, { escapeParameter: !0 }) : e;
	}
	function de(e, n) {
		if (!t || !m) return -1;
		let [, r, i] = e;
		if (!h && !Y(r) && !Y(i) && !(Q(i) && i.default != null)) return -1;
		let [a, o] = Qf(...e);
		if (!(Y(o.default) || o.default === !0 || o.default !== !1 && h) || o.resolvedMessage) return -1;
		let s = le(a, ue(o), n);
		if (s !== -1) return s;
		let c = C.missing, l = c ? (e, t, n, ...r) => n === a ? void 0 : c(e, t, n, ...r) : null;
		C.missing = l;
		try {
			return w(() => ce(C, n, [
				a,
				{},
				Fc({}, o, {
					missingWarn: !1,
					fallbackWarn: !1
				})
			]));
		} finally {
			C.missing === l && (C.missing = c);
		}
	}
	function fe(...e) {
		let t = de(e, !1);
		return t === -1 ? O((t) => Reflect.apply(Wf, null, [t, ...e]), () => Qf(...e), "translate", (t) => {
			if (!b) return Reflect.apply(t.t, t, [...e]);
			let [n, r] = Qf(...e);
			return Reflect.apply(t.t, t, [
				n,
				{},
				ue(r)
			]);
		}, (e) => e, (e) => Y(e)) : t;
	}
	function pe(e) {
		return e.map((e) => Y(e) || jc(e) || X(e) ? bp(String(e)) : e);
	}
	let me = {
		normalize: pe,
		interpolate: (e) => e,
		type: "vnode"
	};
	function he(e) {
		S = e, C.pluralRules = S;
	}
	function ge(e, t) {
		let n = ve(e), r = C.messageResolver(n, t);
		return r === null ? Vc(n, t) : r;
	}
	function _e(e) {
		let t = null, n = C.localeFallbacker(C, c.value, s.value);
		for (let r = 0; r < n.length; r++) {
			let i = ge(n[r], e);
			if (i != null) {
				t = i;
				break;
			}
		}
		return t;
	}
	function ve(e) {
		return Vc(l.value, e) || {};
	}
	function ye(e, t) {
		hp(e) || (i && gp(t), l.value[e] = t, C.messages = l.value);
	}
	function be(e, t) {
		hp(e) || (l.value[e] = Vc(l.value, e) || {}, i && gp(t), Wl(t, l.value[e]), C.messages = l.value);
	}
	Ep++, ti(c, () => ne(c.value), {
		deep: !0,
		flush: "sync"
	}), t && Dc && (ti(t.locale, (e) => {
		o && (s.value = e, C.locale = e, pf(C, s.value, c.value));
	}), ti(t.fallbackLocale, (e) => {
		o && (c.value = e, C.fallbackLocale = c.value, pf(C, s.value, c.value));
	}));
	let xe = {
		id: Ep,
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
		t: fe,
		getLocaleMessage: ve,
		setLocaleMessage: ye,
		mergeLocaleMessage: be,
		getPostTranslationHandler: ie,
		setPostTranslationHandler: ae,
		getMissingHandler: oe,
		setMissingHandler: se,
		[up]: he
	};
	return xe.datetimeFormats = E, xe.numberFormats = D, xe.rt = function(...e) {
		let [t, n, r] = e;
		if (r && !Z(r)) throw ap(ip.INVALID_ARGUMENT);
		return fe(t, n, Fc({ resolvedMessage: !0 }, r || {}));
	}, xe.te = function(e, t) {
		return O(() => {
			if (!e) return !1;
			let n = Y(t) ? t : s.value, r = Y(t) ? [n] : C.localeFallbacker(C, c.value, n);
			for (let t = 0; t < r.length; t++) if (Uf(ge(r[t], e))) return !0;
			return !1;
		}, () => [e], "translate exists", (n) => Reflect.apply(n.te, n, [e, t]), Tp, (e) => X(e));
	}, xe.tm = function(e) {
		return _e(e) ?? (t && m && t.tm(e) || {});
	}, xe.d = function(...e) {
		return O((t) => Reflect.apply(Sf, null, [t, ...e]), () => wf(...e), "datetime format", (t) => Reflect.apply(t.d, t, [...e]), () => "", (e) => Y(e) || Uc(e));
	}, xe.n = function(...e) {
		return O((t) => Reflect.apply(Ef, null, [t, ...e]), () => Of(...e), "number format", (t) => Reflect.apply(t.n, t, [...e]), () => "", (e) => Y(e) || Uc(e));
	}, xe.getDateTimeFormat = function(e) {
		return Vc(u.value, e) || {};
	}, xe.setDateTimeFormat = function(e, t) {
		hp(e) || (u.value[e] = t, C.datetimeFormats = u.value, Tf(C, e, t));
	}, xe.mergeDateTimeFormat = function(e, t) {
		hp(e) || (u.value[e] = Fc(Vc(u.value, e) || {}, t), C.datetimeFormats = u.value, Tf(C, e, t));
	}, xe.getNumberFormat = function(e) {
		return Vc(d.value, e) || {};
	}, xe.setNumberFormat = function(e, t) {
		hp(e) || (d.value[e] = t, C.numberFormats = d.value, kf(C, e, t));
	}, xe.mergeNumberFormat = function(e, t) {
		hp(e) || (d.value[e] = Fc(Vc(d.value, e) || {}, t), C.numberFormats = d.value, kf(C, e, t));
	}, xe[dp] = n, xe[op] = function(...e) {
		let t = de(e, !0);
		return t === -1 ? O((t) => {
			let n, r = t;
			try {
				r.processor = me, n = Reflect.apply(Wf, null, [r, ...e]);
			} finally {
				r.processor = null;
			}
			return n;
		}, () => Qf(...e), "translate", (t) => t[op](...e), (e) => [bp(e)], (e) => Uc(e)) : t;
	}, xe[cp] = function(...e) {
		return O((t) => Reflect.apply(Sf, null, [t, ...e]), () => wf(...e), "datetime format", (t) => t[cp](...e), wp, (e) => Y(e) || Uc(e));
	}, xe[lp] = function(...e) {
		return O((t) => Reflect.apply(Ef, null, [t, ...e]), () => Of(...e), "number format", (t) => t[lp](...e), wp, (e) => Y(e) || Uc(e));
	}, xe[sp] = le, xe;
}
var kp = /* @__PURE__ */ new WeakMap();
function Ap(e) {
	if (!Nc(e)) return !e;
	let t = kp.get(e);
	return t || (t = RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), kp.set(e, t), kp.set(t, e)), t;
}
function jp(e) {
	let t = Y(e.locale) ? e.locale : qd, n = Y(e.fallbackLocale) || Uc(e.fallbackLocale) || Q(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, r = J(e.missing) ? e.missing : void 0, i = X(e.silentTranslationWarn) || Nc(e.silentTranslationWarn) ? Ap(e.silentTranslationWarn) : !0, a = X(e.silentFallbackWarn) || Nc(e.silentFallbackWarn) ? Ap(e.silentFallbackWarn) : !0, o = !X(e.fallbackRoot) || e.fallbackRoot, s = !!e.formatFallbackMessages, c = Q(e.modifiers) ? e.modifiers : {}, l = e.pluralizationRules, u = J(e.postTranslation) ? e.postTranslation : void 0, d = !Y(e.warnHtmlInMessage) || e.warnHtmlInMessage !== "off", f = e.escapeParameterHtml == null ? void 0 : !!e.escapeParameterHtml, p = !X(e.sync) || e.sync, m = e.messages;
	if (Q(e.sharedMessages)) {
		let t = e.sharedMessages;
		m = Object.keys(t).reduce((e, n) => (hp(n) || Fc(Vc(e, n) || (e[n] = {}), t[n]), e), m || {});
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
function Mp(e = {}) {
	let t = Op(jp(e)), { __extender: n } = e, r = {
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
			return Ap(t.missingWarn);
		},
		set silentTranslationWarn(e) {
			t.missingWarn = Ap(e);
		},
		get silentFallbackWarn() {
			return Ap(t.fallbackWarn);
		},
		set silentFallbackWarn(e) {
			t.fallbackWarn = Ap(e);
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
function Np(e, t, n) {
	return {
		beforeCreate() {
			let r = xp();
			/* istanbul ignore if */
			if (!r) throw ap(ip.UNEXPECTED_ERROR);
			let i = this.$options;
			if (i.i18n) {
				let r = Fc({}, i.i18n);
				if (i.__i18n && (r.__i18n = i.__i18n), r.__root = t, this === this.$root) this.$i18n = Pp(e, r);
				else {
					r.__injectWithOption = !0, r.__extender = n.__vueI18nExtend, this.$i18n = Mp(r);
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else if (i.__i18n) {
				if (this === this.$root) this.$i18n = Pp(e, i);
				else {
					this.$i18n = Mp({
						__i18n: i.__i18n,
						__injectWithOption: !0,
						__extender: n.__vueI18nExtend,
						__root: t
					});
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else this.$i18n = e;
			i.__i18nGlobal && yp(t, i, i), this.$t = (...e) => this.$i18n.t(...e), this.$rt = (...e) => this.$i18n.rt(...e), this.$te = (e, t) => this.$i18n.te(e, t), this.$d = (...e) => this.$i18n.d(...e), this.$n = (...e) => this.$i18n.n(...e), this.$tm = (e) => this.$i18n.tm(e), (i.i18n || i.__i18n || n.__getInstance(r) == null) && n.__setInstance(r, this.$i18n);
			let a = this.$i18n;
			Cp(r, () => {
				a.__disposer && (a.__disposer(), delete a.__disposer, delete a.__extender), n.__deleteInstance(r);
			});
		},
		mounted() {},
		unmounted() {
			let e = xp();
			/* istanbul ignore if */
			if (!e) throw ap(ip.UNEXPECTED_ERROR);
			let t = this.$i18n;
			t && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, t?.__disposer && (t.__disposer(), delete t.__disposer, delete t.__extender), n.__deleteInstance(e), delete this.$i18n);
		}
	};
}
function Pp(e, t) {
	e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[up](t.pluralizationRules || e.pluralizationRules);
	let n = _p(e.locale, {
		messages: t.messages,
		__i18n: t.__i18n
	});
	return Object.keys(n).forEach((t) => e.mergeLocaleMessage(t, n[t])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((n) => e.mergeDateTimeFormat(n, t.datetimeFormats[n])), t.numberFormats && Object.keys(t.numberFormats).forEach((n) => e.mergeNumberFormat(n, t.numberFormats[n])), e;
}
var Fp = {
	tag: { type: [String, Object] },
	locale: { type: String },
	scope: {
		type: String,
		validator: (e) => e === "parent" || e === "global",
		default: "parent"
	},
	i18n: { type: Object }
};
function Ip({ slots: e }, t) {
	return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((e, t) => [...e, ...t.type === z ? t.children : [t]], []) : t.reduce((t, n) => {
		let r = e[n];
		return r && (t[n] = r()), t;
	}, q());
}
function Lp() {
	return z;
}
var Rp = /* @__PURE__ */ fi({
	name: "i18n-t",
	props: Fc({
		keypath: {
			type: String,
			required: !0
		},
		plural: {
			type: [Number, String],
			validator: (e) => jc(e) || !isNaN(e)
		}
	}, Fp),
	setup(e, t) {
		let { slots: n, attrs: r } = t, i = e.i18n || Yp({
			useScope: e.scope,
			__useComponent: !0
		});
		return () => {
			let a = () => {
				let r = Object.keys(n).filter((e) => e[0] !== "_"), a = q();
				e.locale && (a.locale = e.locale), e.plural !== void 0 && (a.plural = Y(e.plural) ? +e.plural : e.plural);
				let o = Ip(t, r);
				return i[op](e.keypath, o, a);
			}, o = Fc(q(), r), s = Y(e.tag) || Z(e.tag) ? e.tag : Lp();
			return Z(s) ? Qo(s, o, { default: a }) : Qo(s, o, a());
		};
	}
});
function zp(e) {
	return Uc(e) && !Y(e[0]);
}
function Bp(e, t, n, r) {
	let { slots: i, attrs: a } = t;
	return () => {
		let t = () => {
			let t = { part: !0 }, a = q();
			e.locale && (t.locale = e.locale), Y(e.format) ? t.key = e.format : Z(e.format) && (Y(e.format.key) && (t.key = e.format.key), a = Object.keys(e.format).reduce((t, r) => n.includes(r) ? Fc(q(), t, { [r]: e.format[r] }) : t, q()));
			let o = r(e.value, t, a), s = [t.key];
			return Uc(o) ? s = o.map((e, t) => {
				let n = i[e.type], r = n ? n({
					[e.type]: e.value,
					index: t,
					parts: o
				}) : [e.value];
				return zp(r) && (r[0].key = `${e.type}-${t}`), r;
			}) : Y(o) && (s = [o]), s;
		}, o = Fc(q(), a), s = Y(e.tag) || Z(e.tag) ? e.tag : Lp();
		return Z(s) ? Qo(s, o, { default: t }) : Qo(s, o, t());
	};
}
var Vp = /* @__PURE__ */ fi({
	name: "i18n-n",
	props: Fc({
		value: {
			type: Number,
			required: !0
		},
		format: { type: [String, Object] }
	}, Fp),
	setup(e, t) {
		let n = e.i18n || Yp({
			useScope: e.scope,
			__useComponent: !0
		});
		return Bp(e, t, Df, (...e) => n[lp](...e));
	}
});
function Hp(e, t) {
	let n = e;
	if (e.mode === "composition") return n.__getInstance(t) || e.global;
	{
		let r = n.__getInstance(t);
		return r == null ? e.global.__composer : r.__composer || r;
	}
}
function Up(e) {
	let t = (t) => {
		let { instance: n, value: r } = t;
		/* istanbul ignore if */
		if (!n || !n.$) throw ap(ip.UNEXPECTED_ERROR);
		let i = Hp(e, n.$), a = Wp(r);
		return [Reflect.apply(i.t, i, [...Gp(a)]), i];
	};
	return {
		created: (e, n) => {
			let [r, i] = t(n);
			if (Dc) {
				let t = Sp(n.instance.$);
				t.active && (e.__i18nWatcher = t.run(() => ti(i.locale, () => {
					n.instance && n.instance.$forceUpdate();
				})));
			}
			e.__composer = i, e.textContent = r;
		},
		unmounted: (e) => {
			Dc && e.__i18nWatcher && (e.__i18nWatcher(), e.__i18nWatcher = void 0, delete e.__i18nWatcher), e.__composer && (e.__composer = void 0, delete e.__composer);
		},
		beforeUpdate: (e, { value: t }) => {
			if (e.__composer) {
				let n = e.__composer, r = Wp(t);
				e.textContent = Reflect.apply(n.t, n, [...Gp(r)]);
			}
		},
		getSSRProps: (e) => {
			let [n] = t(e);
			return { textContent: n };
		}
	};
}
function Wp(e) {
	if (Y(e)) return { path: e };
	if (Q(e)) {
		if (!("path" in e)) throw ap(ip.REQUIRED_VALUE, "path");
		return e;
	}
	throw ap(ip.INVALID_VALUE);
}
function Gp(e) {
	let { path: t, locale: n, args: r, choice: i, plural: a } = e, o = {}, s = r || {};
	return Y(n) && (o.locale = n), jc(i) && (o.plural = i), jc(a) && (o.plural = a), [
		t,
		s,
		o
	];
}
function Kp(e, t, ...n) {
	let r = Q(n[0]) ? n[0] : {};
	(!X(r.globalInstall) || r.globalInstall) && ([Rp.name, "I18nT"].forEach((t) => e.component(t, Rp)), [Vp.name, "I18nN"].forEach((t) => e.component(t, Vp)), [om.name, "I18nD"].forEach((t) => e.component(t, om))), e.directive("t", Up(t));
}
var qp = /* #__PURE__*/ Oc("global-vue-i18n");
function Jp(e = {}) {
	let t = __VUE_I18N_LEGACY_API__ && X(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = !X(e.globalInjection) || e.globalInjection, r = /* @__PURE__ */ new Map(), [i, a] = Xp(e, t), o = /* #__PURE__*/ Oc("");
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
			if (e.__VUE_I18N_SYMBOL__ = o, e.provide(e.__VUE_I18N_SYMBOL__, u), Q(r[0])) {
				let e = r[0];
				u.__composerExtend = e.__composerExtend, u.__vueI18nExtend = e.__vueI18nExtend;
			}
			let i = null;
			!t && n && (i = am(e, u.global)), __VUE_I18N_FULL_INSTALL__ && Kp(e, u, ...r), __VUE_I18N_LEGACY_API__ && t && e.mixin(Np(a, a.__composer, u));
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
function Yp(e = {}) {
	let t = xp();
	if (t == null) throw ap(ip.MUST_BE_CALL_SETUP_TOP);
	if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__) throw ap(ip.NOT_INSTALLED);
	let n = Zp(t), r = $p(n), i = vp(t), a = Qp(e, i);
	if (a === "global") return yp(r, e, i), r;
	if (a === "parent") {
		let i = em(n, t, e.__useComponent);
		return i ??= r;
	}
	if (a === "isolated") {
		if (n.mode !== "composition") throw ap(ip.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
		let i = n, a = Fc({}, e);
		a.__root = em(n, t) || r;
		let o = Op(a);
		return i.__composerExtend && (o[fp] = i.__composerExtend(o)), It() && Lt(() => {
			let e = o[fp];
			e && (e(), delete o[fp]);
		}), o;
	}
	let o = n, s = o.__getInstance(t);
	if (s == null) {
		let n = Fc({}, e);
		"__i18n" in i && (n.__i18n = i.__i18n), r && (n.__root = r), s = Op(n), o.__composerExtend && (s[fp] = o.__composerExtend(s)), o.__setInstance(t, s), nm(o, t, s);
	}
	return s;
}
function Xp(e, t) {
	let n = Ft(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => Mp(e)) : n.run(() => Op(e));
	if (r == null) throw ap(ip.UNEXPECTED_ERROR);
	return [n, r];
}
function Zp(e) {
	let t = Zr(e.isCE ? qp : e.appContext.app.__VUE_I18N_SYMBOL__);
	/* istanbul ignore if */
	if (!t) throw ap(e.isCE ? ip.NOT_INSTALLED_WITH_PROVIDE : ip.UNEXPECTED_ERROR);
	return t;
}
function Qp(e, t) {
	return Pc(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function $p(e) {
	return e.mode === "composition" ? e.global : e.global.__composer;
}
function em(e, t, n = !1) {
	let r = null, i = t.root, a = tm(t, n);
	for (; a != null;) {
		let t = e;
		if (e.mode === "composition") r = t.__getInstance(a);
		else if (__VUE_I18N_LEGACY_API__) {
			let e = t.__getInstance(a);
			if (e != null) {
				let t = e.__composer;
				t ? (r = t, n && !r[dp] && (r = null)) : r = e;
			}
		}
		if (r != null || i === a) break;
		a = a.parent;
	}
	return r;
}
function tm(e, t = !1) {
	return e == null ? null : t && e.vnode.ctx || e.parent;
}
function nm(e, t, n) {
	Di(() => {}, t), Cp(t, () => {
		let r = n;
		e.__deleteInstance(t);
		let i = r[fp];
		i && (i(), delete r[fp]);
	});
}
var rm = [
	"locale",
	"fallbackLocale",
	"availableLocales"
], im = [
	"t",
	"rt",
	"d",
	"n",
	"tm",
	"te"
];
function am(e, t) {
	let n = Object.create(null);
	return rm.forEach((e) => {
		let r = Object.getOwnPropertyDescriptor(t, e);
		if (!r) throw ap(ip.UNEXPECTED_ERROR);
		let i = /* @__PURE__ */ sr(r.value) ? {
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
	}), e.config.globalProperties.$i18n = n, im.forEach((n) => {
		let r = Object.getOwnPropertyDescriptor(t, n);
		if (!r || !r.value) throw ap(ip.UNEXPECTED_ERROR);
		Object.defineProperty(e.config.globalProperties, `$${n}`, r);
	}), () => {
		delete e.config.globalProperties.$i18n, im.forEach((t) => {
			delete e.config.globalProperties[`$${t}`];
		});
	};
}
var om = /* @__PURE__ */ fi({
	name: "i18n-d",
	props: Fc({
		value: {
			type: [Number, Date],
			required: !0
		},
		format: { type: [String, Object] }
	}, Fp),
	setup(e, t) {
		let n = e.i18n || Yp({
			useScope: e.scope,
			__useComponent: !0
		});
		return Bp(e, t, Cf, (...e) => n[cp](...e));
	}
});
if (rp(), Zd(ud), $d(Wd), tf(Sd), __INTLIFY_PROD_DEVTOOLS__) {
	let e = Rc();
	e.__INTLIFY__ = !0, fd(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
// frontend/components/ModalDialog.vue?vue&type=script&setup=true&lang.ts
var sm = ["aria-labelledby"], cm = /* @__PURE__ */ fi({
	__name: "ModalDialog",
	props: { labelledby: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, r = /* @__PURE__ */ I(null);
		return Di(() => r.value?.showModal()), Ai(() => {
			r.value?.open && r.value.close();
		}), (t, i) => (B(), V("dialog", {
			ref_key: "dialog",
			ref: r,
			"aria-labelledby": e.labelledby,
			onCancel: i[0] ||= Gs((e) => n("close"), ["prevent"])
		}, [Hi(t.$slots, "default")], 40, sm));
	}
});
// frontend/helpers/ha.ts
function lm(e) {
	if (!("detail" in e) || typeof e.detail != "object" || e.detail === null || !("value" in e.detail)) throw TypeError("Home Assistant event has no value");
	return e.detail.value;
}
function um(e) {
	let t = lm(e);
	if (typeof t != "string" && t !== void 0) throw TypeError("Entity selector returned an invalid value");
	return t ?? "";
}
function dm(e) {
	let t = e.currentTarget;
	if (!t || !("checked" in t) || typeof t.checked != "boolean") throw TypeError("Home Assistant checkbox event has no checked state");
	return t.checked;
}
function fm(e) {
	let t = e.currentTarget;
	if (!t || !("value" in t)) throw TypeError("Home Assistant input event has no value");
	if (t.value === void 0 || t.value === null) return "";
	if (typeof t.value != "string") throw TypeError("Home Assistant input returned an invalid value");
	return t.value;
}
function pm(e, t) {
	if (!e.currentTarget) throw Error("Entity info button is missing");
	e.currentTarget.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
function mm() {
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0"));
	return `${t.slice(0, 4).join("")}-${t.slice(4, 6).join("")}-${t.slice(6, 8).join("")}-${t.slice(8, 10).join("")}-${t.slice(10).join("")}`;
}
// frontend/components/HaSelect.vue?vue&type=script&setup=true&lang.ts
var hm = { class: "ha-field" }, gm = [
	".hass",
	".selector",
	".value",
	".label",
	".disabled"
], _m = {
	key: 1,
	class: "notice error",
	role: "alert"
}, vm = /* @__PURE__ */ fi({
	__name: "HaSelect",
	props: /*@__PURE__*/ Yi({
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
		let t = e, n = ha(e, "modelValue"), { t: r } = Yp(), i = /* @__PURE__ */ I(!1), a = K(() => ({ select: {
			mode: "dropdown",
			options: t.options
		} }));
		function o(e) {
			let r = lm(e);
			typeof r != "string" || !t.options.some((e) => e.value === r) ? (console.error("CASPER received an invalid Home Assistant selection", r), i.value = !0) : (n.value = r, i.value = !1);
		}
		return (t, s) => (B(), V("div", hm, [e.hass ? (B(), V("ha-selector", {
			key: 0,
			".hass": e.hass,
			".selector": a.value,
			".value": n.value,
			".label": e.label,
			".disabled": e.disabled,
			".required": !0,
			onValueChanged: o
		}, null, 40, gm)) : G("", !0), i.value ? (B(), V("p", _m, P(L(r)("selection_error")), 1)) : G("", !0)]));
	}
}), ym = "00000000-0000-4000-8000-000000000001", bm = { class: "muted" }, xm = { class: "muted" }, Sm = { class: "list" }, Cm = { id: "window-dialog-title" }, wm = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Tm = { class: "muted" }, Em = { class: "row" }, Dm = /* @__PURE__ */ fi({
	__name: "ActivationPeriods",
	props: /*@__PURE__*/ Yi({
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
	emits: /*@__PURE__*/ Yi([
		"add",
		"edit",
		"delete",
		"apply",
		"cancel",
		"toggleSchedule"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = e, r = ha(e, "draft"), i = t, { t: a } = Yp();
		function o(e) {
			return n.profiles.find((t) => t.id === (e.profile_id ?? "00000000-0000-4000-8000-000000000001"))?.name ?? "";
		}
		return (t, n) => {
			let s = Li("ha-button"), c = Li("ha-input"), l = Li("ha-checkbox");
			return B(), V("section", null, [
				H("h2", null, P(L(a)("activation_periods")), 1),
				U(s, {
					"aria-pressed": e.scheduleEnabled,
					disabled: e.busy,
					onClick: n[0] ||= (e) => i("toggleSchedule")
				}, {
					default: R(() => [W(P(L(a)(e.scheduleEnabled ? "schedule_disable" : "schedule_enable")), 1)]),
					_: 1
				}, 8, ["aria-pressed", "disabled"]),
				H("p", bm, P(L(a)(e.scheduleEnabled ? "schedule_on" : "schedule_off")), 1),
				H("p", xm, P(L(a)("control_help")), 1),
				H("ul", Sm, [(B(!0), V(z, null, Vi(e.windows, (e) => (B(), V("li", { key: e.id }, [
					H("span", null, P(e.start.replace("T", " ")) + " – " + P(e.end.replace("T", " ")) + " · " + P(o(e)) + " " + P(e.enabled ? "" : L(a)("inactive")), 1),
					U(s, {
						appearance: "plain",
						onClick: (t) => i("edit", e)
					}, {
						default: R(() => [W(P(L(a)("edit")), 1)]),
						_: 1
					}, 8, ["onClick"]),
					U(s, {
						appearance: "plain",
						variant: "danger",
						onClick: (t) => i("delete", e.id)
					}, {
						default: R(() => [W(P(L(a)("delete")), 1)]),
						_: 1
					}, 8, ["onClick"])
				]))), 128))]),
				U(s, { onClick: n[1] ||= (e) => i("add") }, {
					default: R(() => [W(P(L(a)("add_window")), 1)]),
					_: 1
				}),
				r.value ? (B(), _o(cm, {
					key: 0,
					labelledby: "window-dialog-title",
					onClose: n[8] ||= (e) => i("cancel")
				}, {
					default: R(() => [
						H("h3", Cm, P(L(a)("edit_window")), 1),
						e.error ? (B(), V("p", wm, P(e.error), 1)) : G("", !0),
						H("p", Tm, P(L(a)("timezone", { zone: e.timezone })), 1),
						r.value.profile_id ? (B(), _o(vm, {
							key: 1,
							modelValue: r.value.profile_id,
							"onUpdate:modelValue": n[2] ||= (e) => r.value.profile_id = e,
							hass: e.hass,
							label: L(a)("profile"),
							options: e.profiles.map((e) => ({
								value: e.id,
								label: e.name
							}))
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"options"
						])) : G("", !0),
						H("div", Em, [
							U(c, {
								type: "datetime-local",
								".label": L(a)("start"),
								".value": r.value.start,
								onInput: n[3] ||= (e) => r.value.start = L(fm)(e)
							}, null, 40, [".label", ".value"]),
							U(c, {
								type: "datetime-local",
								".label": L(a)("end"),
								".value": r.value.end,
								onInput: n[4] ||= (e) => r.value.end = L(fm)(e)
							}, null, 40, [".label", ".value"]),
							U(l, {
								".checked": r.value.enabled,
								onChange: n[5] ||= (e) => r.value.enabled = L(dm)(e)
							}, {
								default: R(() => [W(P(L(a)("active")), 1)]),
								_: 1
							}, 40, [".checked"]),
							U(s, {
								appearance: "accent",
								onClick: n[6] ||= (e) => i("apply")
							}, {
								default: R(() => [W(P(L(a)("apply")), 1)]),
								_: 1
							}),
							U(s, {
								appearance: "plain",
								onClick: n[7] ||= (e) => i("cancel")
							}, {
								default: R(() => [W(P(L(a)("cancel")), 1)]),
								_: 1
							})
						])
					]),
					_: 1
				})) : G("", !0)
			]);
		};
	}
}), Om = {
	class: "dashboard",
	"aria-labelledby": "dashboard-title"
}, km = { class: "dashboard-hero" }, Am = { id: "dashboard-title" }, jm = {
	class: "dashboard-hero-status",
	role: "status"
}, Mm = { class: "dashboard-cards" }, Nm = { class: "dashboard-card dashboard-simulation" }, Pm = { class: "dashboard-card dashboard-schedule" }, Fm = { class: "dashboard-card dashboard-preview" }, Im = { key: 1 }, Lm = {
	key: 2,
	class: "dashboard-note"
}, Rm = { class: "dashboard-note" }, zm = /* @__PURE__ */ fi({
	__name: "DashboardSummary",
	props: {
		plan: {},
		dirty: { type: Boolean }
	},
	emits: ["openPreview"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Yp(), a = K(() => n.plan.preview.filter((e) => e.selected).length);
		return (t, n) => (B(), V("section", Om, [H("div", km, [H("div", null, [
			n[1] ||= H("p", { class: "dashboard-eyebrow" }, "C.A.S.P.E.R.", -1),
			H("h2", Am, P(L(i)("dashboard_title")), 1),
			H("p", null, P(L(i)("dashboard_intro")), 1)
		]), H("div", jm, [H("span", { class: bt(["dashboard-status-dot", { active: e.plan.enabled }]) }, null, 2), W(" " + P(L(i)(e.plan.enabled ? "control_on" : "control_off")), 1)])]), H("div", Mm, [
			H("div", Nm, [
				H("h3", null, P(L(i)("dashboard_simulation")), 1),
				H("strong", null, P(L(i)(e.plan.enabled ? "dashboard_active" : "dashboard_inactive")), 1),
				H("p", null, P(L(i)(e.plan.enabled ? "dashboard_in_period" : "dashboard_outside_period")), 1)
			]),
			H("div", Pm, [
				H("h3", null, P(L(i)("dashboard_schedule")), 1),
				H("strong", null, P(L(i)(e.plan.schedule_enabled ? "dashboard_enabled" : "dashboard_paused")), 1),
				H("p", null, P(L(i)(e.plan.schedule_enabled ? "schedule_on" : "schedule_off")), 1)
			]),
			H("div", Fm, [
				H("h3", null, P(L(i)("preview")), 1),
				e.plan.preview.length ? (B(), V(z, { key: 0 }, [H("strong", null, [W(P(a.value) + " ", 1), H("span", null, P(L(i)("selected")), 1)]), H("p", null, P(L(i)("dashboard_skipped", { count: e.plan.preview.length - a.value })), 1)], 64)) : (B(), V("p", Im, P(L(i)("no_preview")), 1)),
				e.dirty ? (B(), V("p", Lm, P(L(i)("saved_preview")), 1)) : G("", !0),
				H("p", Rm, P(L(i)("dashboard_preview_note")), 1),
				H("button", {
					class: "dashboard-link",
					type: "button",
					onClick: n[0] ||= (e) => r("openPreview")
				}, P(L(i)("open_preview")), 1)
			])
		])]));
	}
}), Bm = { class: "entity-picker" }, Vm = [
	".hass",
	".selector",
	".value",
	".label",
	".disabled"
], Hm = {
	class: "notice error",
	role: "alert"
}, Um = {
	key: 2,
	class: "muted"
}, Wm = /* @__PURE__ */ fi({
	__name: "EntityPicker",
	props: /*@__PURE__*/ Yi({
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
		let t = e, n = ha(e, "modelValue"), { t: r } = Yp(), i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(""), o = K(() => ({ entity: {
			filter: [{ domain: t.domains }],
			exclude_entities: t.exclude ?? []
		} }));
		async function s() {
			a.value = "";
			try {
				await Ec(["ha-selector"]), i.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant entity selector", e), a.value = r("entity_picker_error");
			}
		}
		function c(e) {
			try {
				n.value = um(e), a.value = "";
			} catch (e) {
				console.error("CASPER received an invalid entity selection", e), a.value = r("entity_picker_error");
			}
		}
		return Di(s), (t, l) => {
			let u = Li("ha-button");
			return B(), V("div", Bm, [
				i.value && e.hass ? (B(), V("ha-selector", {
					key: 0,
					".hass": e.hass,
					".selector": o.value,
					".value": n.value || void 0,
					".label": e.label,
					".required": !1,
					".disabled": e.disabled ?? !1,
					onValueChanged: c
				}, null, 40, Vm)) : G("", !0),
				a.value ? (B(), V(z, { key: 1 }, [H("p", Hm, P(a.value), 1), U(u, { onClick: s }, {
					default: R(() => [W(P(L(r)("retry")), 1)]),
					_: 1
				})], 64)) : G("", !0),
				!i.value && !a.value ? (B(), V("p", Um, P(L(r)("entity_picker_loading")), 1)) : G("", !0)
			]);
		};
	}
}), Gm = 524160;
function Km(e) {
	return {
		days: Math.floor(e / 1440),
		hours: Math.floor(e % 1440 / 60),
		minutes: e % 60
	};
}
function qm(e) {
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
function Jm(e, t) {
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
function Ym(e, t = 30) {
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
function Xm(e) {
	return Array.from({ length: Math.ceil(e / 7) }, (t, n) => Math.min(7, e - n * 7));
}
function Zm(e, t = 371) {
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
function Qm(e) {
	let t = /^(\d{2}):(\d{2})(?::00)?$/.exec(e);
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return n < 24 && r < 60 ? n * 60 + r : null;
}
function $m(e) {
	let t = (e % 1440 + 1440) % 1440;
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function eh(e, t, n) {
	return {
		...e,
		day: t,
		start: Math.max(0, Math.min(1439, Math.round(n / 5) * 5))
	};
}
function th(e, t) {
	return {
		...e,
		duration: Math.max(1, Math.min(Gm, Math.round((e.duration + t) / 5) * 5))
	};
}
function nh(e, t) {
	let n = Math.max(e.duration - Gm, Math.min(e.duration - 1, Math.round(t / 5) * 5)), r = e.day * 1440 + e.start + n, i = 10080, a = (r % i + i) % i;
	return {
		...e,
		day: Math.floor(a / 1440),
		start: a % 1440,
		duration: e.duration - n
	};
}
// frontend/components/EntryEditor.vue?vue&type=script&setup=true&lang.ts
var rh = { class: "editor" }, ih = { id: "entry-dialog-title" }, ah = { class: "row" }, oh = [
	".hass",
	".value",
	".label"
], sh = [
	".hass",
	".value",
	".label"
], ch = {
	key: 2,
	class: "notice error",
	role: "alert"
}, lh = [
	".hass",
	".selector",
	".value",
	".label"
], uh = {
	key: 4,
	class: "notice error",
	role: "alert"
}, dh = { class: "row" }, fh = [
	".hass",
	".selector",
	".value",
	".label"
], ph = [
	".hass",
	".selector",
	".value",
	".label"
], mh = [
	".hass",
	".selector",
	".value",
	".label"
], hh = {
	key: 5,
	class: "notice error",
	role: "alert"
}, gh = { class: "muted" }, _h = /* @__PURE__ */ fi({
	__name: "EntryEditor",
	props: /*@__PURE__*/ Yi({
		name: {},
		days: {},
		hass: {}
	}, {
		draft: { required: !0 },
		draftModifiers: {}
	}),
	emits: /*@__PURE__*/ Yi([
		"apply",
		"cancel",
		"delete"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = ha(e, "draft"), r = t, { t: i } = Yp(), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ Xn({
			mode: !1,
			cover_start: !1,
			end_action: !1
		}), c = K(() => s.mode || s.end_action || n.value.mode === "power" && s.cover_start), l = { time: { no_second: !0 } }, u = { duration: {
			enable_day: !0,
			enable_second: !1
		} }, d = /* @__PURE__ */ I(Km(n.value.duration)), f = K({
			get: () => String(n.value.day),
			set: (e) => {
				n.value.day = Number(e);
			}
		}), p = K(() => n.value.cover_start ?? "open"), m = K({
			get: () => n.value.jitter > 0,
			set: (e) => {
				n.value.jitter = e ? 5 : 0;
			}
		}), h = K(() => ({ select: {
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
		} })), g = K(() => ({ select: { options: [{
			value: "open",
			label: i("cover_open")
		}, {
			value: "close",
			label: i("cover_close")
		}] } })), _ = K(() => ({ select: { options: [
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
		] } })), v = K(() => ({ select: {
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
			let t = lm(e);
			n.value.start = typeof t == "string" ? Qm(t) ?? -1 : -1;
		}
		function b(e) {
			let t = qm(lm(e));
			o.value = t === null, t !== null && (n.value.duration = t, d.value = Km(t));
		}
		function x(e, t) {
			let r = lm(e);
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
			let t = lm(e);
			t === "100" || t === "90" || t === "75" || t === "50" ? (n.value.probability = Number(t), a.value = !1) : (console.error("CASPER received an invalid probability selection", t), a.value = !0);
		}
		return (t, s) => {
			let C = Li("ha-checkbox"), ee = Li("ha-input"), te = Li("ha-button");
			return B(), V("div", rh, [
				H("h3", ih, P(L(i)("entry", { name: e.name })), 1),
				H("div", ah, [
					U(vm, {
						modelValue: f.value,
						"onUpdate:modelValue": s[0] ||= (e) => f.value = e,
						hass: e.hass,
						label: L(i)("weekday"),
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
					e.hass ? (B(), V("ha-selector", {
						key: 0,
						".hass": e.hass,
						".selector": l,
						".value": n.value.start >= 0 ? L($m)(n.value.start) : void 0,
						".label": L(i)("start"),
						".required": !0,
						onValueChanged: y
					}, null, 40, oh)) : G("", !0),
					e.hass ? (B(), V("ha-selector", {
						key: 1,
						".hass": e.hass,
						".selector": u,
						".value": d.value,
						".label": L(i)("duration"),
						".required": !0,
						onValueChanged: b
					}, null, 40, sh)) : G("", !0),
					o.value ? (B(), V("p", ch, P(L(i)("duration_error")), 1)) : G("", !0),
					U(C, {
						".checked": m.value,
						onChange: s[1] ||= (e) => m.value = L(dm)(e)
					}, {
						default: R(() => [W(P(L(i)("random_timing")), 1)]),
						_: 1
					}, 40, [".checked"]),
					e.hass ? (B(), V("ha-selector", {
						key: 3,
						".hass": e.hass,
						".selector": v.value,
						".value": String(n.value.probability),
						".label": L(i)("probability"),
						".required": !0,
						onValueChanged: S
					}, null, 40, lh)) : G("", !0),
					a.value ? (B(), V("p", uh, P(L(i)("probability_error")), 1)) : G("", !0),
					U(C, {
						".checked": n.value.enabled,
						onChange: s[2] ||= (e) => n.value.enabled = L(dm)(e)
					}, {
						default: R(() => [W(P(L(i)("active")), 1)]),
						_: 1
					}, 40, [".checked"])
				]),
				H("h3", null, P(L(i)("actions")), 1),
				H("div", dh, [
					e.hass ? (B(), V("ha-selector", {
						key: 0,
						".hass": e.hass,
						".selector": h.value,
						".value": n.value.mode,
						".label": L(i)("on_start"),
						".required": !0,
						onValueChanged: s[3] ||= (e) => x(e, "mode")
					}, null, 40, fh)) : G("", !0),
					e.hass && n.value.entity_id.startsWith("cover.") && n.value.mode === "power" ? (B(), V("ha-selector", {
						key: 1,
						".hass": e.hass,
						".selector": g.value,
						".value": p.value,
						".label": L(i)("cover_start"),
						".required": !0,
						onValueChanged: s[4] ||= (e) => x(e, "cover_start")
					}, null, 40, ph)) : G("", !0),
					n.value.mode === "media" ? (B(), V(z, { key: 2 }, [U(ee, {
						".label": L(i)("media_id"),
						".value": n.value.media_id,
						onInput: s[5] ||= (e) => n.value.media_id = L(fm)(e)
					}, null, 40, [".label", ".value"]), U(ee, {
						".label": L(i)("media_type"),
						".value": n.value.media_type,
						placeholder: "video",
						onInput: s[6] ||= (e) => n.value.media_type = L(fm)(e)
					}, null, 40, [".label", ".value"])], 64)) : G("", !0),
					n.value.mode === "script" ? (B(), _o(Wm, {
						key: 3,
						modelValue: n.value.script,
						"onUpdate:modelValue": s[7] ||= (e) => n.value.script = e,
						hass: e.hass,
						label: L(i)("script"),
						domains: ["script"]
					}, null, 8, [
						"modelValue",
						"hass",
						"label"
					])) : G("", !0),
					e.hass ? (B(), V("ha-selector", {
						key: 4,
						".hass": e.hass,
						".selector": _.value,
						".value": n.value.end_action,
						".label": L(i)("on_end"),
						".required": !0,
						onValueChanged: s[8] ||= (e) => x(e, "end_action")
					}, null, 40, mh)) : G("", !0),
					c.value ? (B(), V("p", hh, P(L(i)("action_picker_error")), 1)) : G("", !0),
					U(te, {
						appearance: "accent",
						disabled: !e.hass || c.value || a.value || o.value,
						onClick: s[9] ||= (e) => r("apply")
					}, {
						default: R(() => [W(P(L(i)("apply")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					U(te, {
						appearance: "plain",
						onClick: s[10] ||= (e) => r("cancel")
					}, {
						default: R(() => [W(P(L(i)("cancel")), 1)]),
						_: 1
					}),
					U(te, {
						appearance: "plain",
						variant: "danger",
						onClick: s[11] ||= (e) => r("delete")
					}, {
						default: R(() => [W(P(L(i)("delete")), 1)]),
						_: 1
					})
				]),
				H("p", gh, P(L(i)("jitter_help")), 1)
			]);
		};
	}
});
// frontend/helpers/groups.ts
function vh(e, t) {
	return t.map((t, n) => ({
		day: n,
		label: t,
		items: e.filter((e) => e.day === n).sort((e, t) => e.start - t.start)
	})).filter((e) => e.items.length);
}
// frontend/components/HistoryDialog.vue?vue&type=script&setup=true&lang.ts
var yh = { id: "history-dialog-title" }, bh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, xh = ["title"], Sh = {
	key: 2,
	class: "notice error",
	role: "alert"
}, Ch = { class: "history-coverage" }, wh = { class: "muted" }, Th = {
	key: 3,
	class: "muted"
}, Eh = { class: "muted" }, Dh = {
	key: 4,
	class: "proposal-groups"
}, Oh = { class: "proposal-content" }, kh = {
	key: 0,
	class: "muted"
}, Ah = { class: "muted" }, jh = { key: 5 }, Mh = { class: "muted" }, Nh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Ph = ["aria-label", "value"], Fh = {
	key: 2,
	role: "alert"
}, Ih = { class: "row history-actions" }, Lh = /* @__PURE__ */ fi({
	__name: "HistoryDialog",
	props: {
		proposals: {},
		entityName: {},
		days: {},
		error: {}
	},
	emits: ["apply", "close"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Yp(), a = /* @__PURE__ */ I([]), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(!1);
		async function c() {
			s.value = !1;
			try {
				await Ec(["ha-textarea"]), o.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant text area", e), s.value = !0;
			}
		}
		Di(() => {
			n.proposals.diagnostics && c();
		}), ti(() => n.proposals, (e) => {
			a.value = e.proposals.map((e) => e.id);
		}, { immediate: !0 });
		let l = K(() => vh(n.proposals.proposals, n.days));
		function u() {
			r("apply", n.proposals.proposals.filter((e) => a.value.includes(e.id)).map(({ observed_days: e, total_days: t, ...n }) => n));
		}
		function d(e, t) {
			a.value = t ? [.../* @__PURE__ */ new Set([...a.value, e])] : a.value.filter((t) => t !== e);
		}
		return (t, n) => {
			let f = Li("ha-checkbox"), p = Li("ha-textarea"), m = Li("ha-button");
			return B(), _o(cm, {
				labelledby: "history-dialog-title",
				onClose: n[1] ||= (e) => r("close")
			}, {
				default: R(() => [
					H("h3", yh, P(L(i)("history_title")), 1),
					e.error ? (B(), V("p", bh, P(e.error), 1)) : G("", !0),
					e.proposals.entity_id ? (B(), V("p", {
						key: 1,
						class: "muted",
						title: e.proposals.entity_id
					}, P(L(i)("history_entity", { entity: e.entityName })), 9, xh)) : (B(), V("p", Sh, P(L(i)("history_entity_missing")), 1)),
					H("p", Ch, P(L(i)("history_usable_days", { days: e.proposals.usable_days })), 1),
					H("p", wh, P(L(i)("history_coverage")), 1),
					e.proposals.partial_days ? (B(), V("p", Th, P(L(i)("history_partial", { days: e.proposals.partial_days })), 1)) : G("", !0),
					H("p", Eh, P(L(i)("history_help")), 1),
					l.value.length ? (B(), V("div", Dh, [(B(!0), V(z, null, Vi(l.value, (e) => (B(), V("fieldset", {
						key: e.day,
						class: "proposal-group"
					}, [H("legend", null, P(e.label), 1), (B(!0), V(z, null, Vi(e.items, (e) => (B(), _o(f, {
						key: e.id,
						class: "proposal",
						".checked": a.value.includes(e.id),
						onChange: (t) => d(e.id, L(dm)(t))
					}, {
						default: R(() => [H("span", Oh, [H("strong", null, [W(P(L($m)(e.start)) + "–" + P(L($m)(e.start + e.duration)) + " ", 1), e.start + e.duration >= 1440 ? (B(), V("span", kh, P(L(i)("next_day")), 1)) : G("", !0)]), H("span", Ah, [e.entity_id.startsWith("cover.") ? (B(), V(z, { key: 0 }, [W(P(L(i)(e.cover_start === "close" ? "cover_close" : "cover_open")) + " → " + P(L(i)(e.cover_start === "close" ? "cover_open" : "cover_close")) + " · ", 1)], 64)) : G("", !0), W(" " + P(L(i)("history_probability", { probability: e.probability })) + " · " + P(L(i)("history_observed", {
							observed: e.observed_days,
							total: e.total_days
						})), 1)])])]),
						_: 2
					}, 1064, [".checked", "onChange"]))), 128))]))), 128))])) : G("", !0),
					e.proposals.proposals.length ? G("", !0) : (B(), V("p", jh, P(L(i)("no_history")), 1)),
					H("details", null, [
						H("summary", null, P(L(i)("history_diagnostics")), 1),
						H("p", Mh, P(L(i)("history_diagnostics_help")), 1),
						e.proposals.diagnostics && o.value ? (B(), _o(p, {
							key: 0,
							class: "history-diagnostics",
							".label": L(i)("history_diagnostics"),
							".value": JSON.stringify(e.proposals.diagnostics, null, 2),
							rows: "8",
							readonly: ""
						}, null, 40, [".label", ".value"])) : e.proposals.diagnostics ? (B(), V(z, { key: 1 }, [s.value ? (B(), V("p", Nh, [W(P(L(i)("diagnostics_control_error")) + " ", 1), U(m, { onClick: c }, {
							default: R(() => [W(P(L(i)("retry")), 1)]),
							_: 1
						})])) : G("", !0), H("textarea", {
							class: "history-diagnostics",
							"aria-label": L(i)("history_diagnostics"),
							value: JSON.stringify(e.proposals.diagnostics, null, 2),
							rows: "8",
							readonly: ""
						}, null, 8, Ph)], 64)) : (B(), V("p", Fh, P(L(i)("history_diagnostics_missing")), 1))
					]),
					H("div", Ih, [e.proposals.proposals.length ? (B(), _o(m, {
						key: 0,
						appearance: "accent",
						onClick: u
					}, {
						default: R(() => [W(P(L(i)("apply_selected")), 1)]),
						_: 1
					})) : G("", !0), U(m, {
						appearance: "plain",
						onClick: n[0] ||= (e) => r("close")
					}, {
						default: R(() => [W(P(L(i)("close")), 1)]),
						_: 1
					})])
				]),
				_: 1
			});
		};
	}
}), Rh = { class: "log-history" }, zh = { class: "log-help" }, Bh = { class: "muted" }, Vh = { class: "row period-controls" }, Hh = {
	key: 0,
	role: "status"
}, Uh = {
	key: 1,
	class: "notice error",
	role: "alert"
}, Wh = {
	key: 0,
	class: "muted"
}, Gh = {
	key: 1,
	class: "list"
}, Kh = { class: "log-entry" }, qh = ["aria-label", "title"], Jh = {
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, Yh = {
	key: 0,
	d: "m8 12 3 3 5-6"
}, Xh = {
	key: 1,
	d: "m9 9 6 6m0-6-6 6"
}, Zh = ["datetime"], Qh = { key: 2 }, $h = /* @__PURE__ */ fi({
	__name: "LogHistory",
	props: {
		hass: {},
		active: { type: Boolean },
		entityName: { type: Function },
		actionName: { type: Function },
		formatError: { type: Function }
	},
	setup(e) {
		let t = e, { t: n } = Yp(), r = /* @__PURE__ */ I("7"), i = /* @__PURE__ */ I([]), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I(!1), c = 0;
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
		let d = K(() => i.value.map((e) => ({
			...e,
			details: u(e.message)
		})));
		return ti(() => t.active, (e) => {
			e && l();
		}), ti(r, () => {
			t.active && l();
		}), (t, c) => {
			let u = Li("ha-button");
			return B(), V("section", Rh, [
				H("h2", null, P(L(n)("tab_history")), 1),
				H("details", zh, [H("summary", null, P(L(n)("log_about")), 1), H("p", Bh, P(L(n)("log_help")), 1)]),
				H("div", Vh, [U(vm, {
					modelValue: r.value,
					"onUpdate:modelValue": c[0] ||= (e) => r.value = e,
					hass: e.hass,
					label: L(n)("log_period"),
					options: [{
						value: "7",
						label: L(n)("log_seven_days")
					}, {
						value: "30",
						label: L(n)("log_thirty_days")
					}]
				}, null, 8, [
					"modelValue",
					"hass",
					"label",
					"options"
				]), U(u, {
					disabled: a.value,
					onClick: l
				}, {
					default: R(() => [W(P(L(n)("log_refresh")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				a.value ? (B(), V("p", Hh, P(L(n)("log_loading")), 1)) : o.value ? (B(), V("p", Uh, [W(P(L(n)("log_error", { error: o.value })) + " ", 1), U(u, { onClick: l }, {
					default: R(() => [W(P(L(n)("retry")), 1)]),
					_: 1
				})])) : (B(), V(z, { key: 2 }, [s.value ? (B(), V("p", Wh, P(L(n)("log_limit")), 1)) : G("", !0), i.value.length ? (B(), V("ul", Gh, [(B(!0), V(z, null, Vi(d.value, (t, r) => (B(), V("li", { key: `${t.when}:${t.entity_id}:${r}` }, [H("span", Kh, [t.details.success === null ? G("", !0) : (B(), V("span", {
					key: 0,
					class: bt(["log-result", { failed: !t.details.success }]),
					role: "img",
					"aria-label": L(n)(t.details.success ? "action_success" : "action_failed"),
					title: L(n)(t.details.success ? "action_success" : "action_failed")
				}, [(B(), V("svg", Jh, [c[1] ||= H("circle", {
					cx: "12",
					cy: "12",
					r: "9"
				}, null, -1), t.details.success ? (B(), V("path", Yh)) : (B(), V("path", Xh))]))], 10, qh)), H("span", null, [H("strong", null, P(e.entityName(t.entity_id)), 1), W(" · " + P(t.details.text), 1)])]), H("time", { datetime: (/* @__PURE__ */ new Date(t.when * 1e3)).toISOString() }, P((/* @__PURE__ */ new Date(t.when * 1e3)).toLocaleString(e.hass?.language.replaceAll("_", "-"), { timeZone: e.hass?.config.time_zone })), 9, Zh)]))), 128))])) : (B(), V("p", Qh, P(L(n)("log_empty")), 1))], 64))
			]);
		};
	}
}), eg = [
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
], tg = {
	light: "mdi:lightbulb",
	switch: "mdi:toggle-switch",
	cover: "mdi:window-shutter",
	media_player: "mdi:speaker"
};
function ng(e) {
	let t = 0;
	for (let n of e) t = Math.imul(t, 31) + n.charCodeAt(0) >>> 0;
	return eg[t % eg.length];
}
function rg(e, t) {
	let n = e?.states[t], r = t.split(".")[0] ?? "", i = n?.attributes.rgb_color, a = r === "light" && Array.isArray(i) && i.length === 3 && i.every((e) => Number.isInteger(e) && e >= 0 && e <= 255) ? `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}` : ng(t), o = [
		1,
		3,
		5
	].map((e) => {
		let t = parseInt(a.slice(e, e + 2), 16) / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}), s = .2126 * o[0] + .7152 * o[1] + .0722 * o[2], c = n?.attributes.icon;
	return {
		name: n && e?.formatEntityName?.(n) || n?.attributes.friendly_name || (n ? t.split(".").slice(1).join(".").replaceAll("_", " ") : t),
		icon: e?.entities?.[t]?.icon || typeof c == "string" && c || e?.entities?.[t]?.original_icon || tg[r] || "mdi:help-circle-outline",
		background: a,
		foreground: s > .179 ? "#000000" : "#ffffff"
	};
}
function ig(e, t) {
	let n = new Map([...new Set(t)].map((t) => [t, rg(e, t).name])), r = /* @__PURE__ */ new Map();
	for (let e of n.values()) r.set(e, (r.get(e) ?? 0) + 1);
	return new Map([...n].map(([t, n]) => {
		if ((r.get(n) ?? 0) < 2) return [t, n];
		let i = e?.entities?.[t], a = i?.device_id ? e?.devices?.[i.device_id] : void 0, o = a?.name_by_user || a?.name, s = i?.area_id ?? a?.area_id, c = [o, s ? e?.areas?.[s]?.name : void 0].filter((e) => !!e && e !== n);
		return [t, c.length ? `${n} (${[...new Set(c)].join(" · ")})` : n];
	}));
}
// frontend/composables/useCalendarDrag.ts
var ag = 1056;
function og(e, t, n, r, i) {
	let a = null, o, s = 0, c = !1;
	function l() {
		let e = a?.target.closest(".event");
		e && (e.style.transform = ""), a = null, o !== void 0 && cancelAnimationFrame(o), o = void 0;
	}
	ji(l);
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
		let i = a, o = (r.clientY - i.y) * 1440 / ag, s = Array.from(e.value?.querySelectorAll(".day-column") ?? []).findIndex((e) => {
			let t = e.getBoundingClientRect();
			return r.clientX >= t.left && r.clientX < t.right;
		}), c = s < 0 ? 0 : s - i.column;
		if (c === 0 && Math.abs(o) < 3 && Math.abs(r.clientX - i.x) < 3) {
			i.mode === "move" && n(i.entry), l();
			return;
		}
		let u = i.mode === "start" ? nh(i.entry, o + c * 1440) : i.mode === "end" ? th(i.entry, o + c * 1440) : eh(i.entry, ((i.entry.day + c) % 7 + 7) % 7, i.entry.start + o);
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
var sg = {
	key: 0,
	class: "calendar-legend"
}, cg = ["title"], lg = [".hass", ".stateObj"], ug = [".icon"], dg = {
	key: 1,
	class: "muted",
	role: "status"
}, fg = {
	key: 2,
	class: "notice error",
	role: "alert"
}, pg = {
	key: 3,
	class: "notice error",
	role: "alert"
}, mg = { class: "row" }, hg = ["aria-label", "aria-pressed"], gg = { class: "time-heading" }, _g = { class: "hours" }, vg = ["aria-label"], yg = ["title"], bg = [
	"aria-label",
	"onPointerdown",
	"onClick"
], xg = [
	"aria-label",
	"title",
	"onPointerdown",
	"onClick"
], Sg = {
	class: "event-probability",
	"aria-hidden": "true"
}, Cg = [".hass", ".stateObj"], wg = [".icon"], Tg = {
	key: 2,
	class: "event-name"
}, Eg = [
	"aria-label",
	"onPointerdown",
	"onClick"
], Dg = /* @__PURE__ */ fi({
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
		let n = e, { t: r } = Yp(), i = t, a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(n.showEntities ? 7 : 14), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(!1), u = /* @__PURE__ */ I(!1), d = K(() => {
			if (!n.showEntities || !n.active || !n.hass || !n.now) return null;
			try {
				return Jm(n.now, n.hass.config.time_zone);
			} catch (e) {
				return console.error("CASPER could not determine the current calendar time", e), null;
			}
		}), f = K(() => Xm(s.value)), p = K(() => n.entries.filter((e) => !n.hiddenEntities?.includes(e.entity_id))), m = K(() => Zm(p.value, s.value).map((e) => Ym(e, 60))), h = K(() => m.value.map((e) => n.showEntities ? Math.max(180, ...e.map((e) => e.lanes * 88)) : 110)), g = K(() => new Map([...new Set(n.entries.map((e) => e.entity_id))].map((e) => [e, rg(n.hass ?? null, e)]))), _ = K(() => n.entityNames ?? ig(n.hass ?? null, n.entries.map((e) => e.entity_id))), v = K(() => [...g.value].map(([e, t]) => ({
			id: e,
			...t,
			name: _.value.get(e) ?? t.name
		})).sort((e, t) => e.name.localeCompare(t.name) || e.id.localeCompare(t.id)));
		function y(e) {
			let t = g.value.get(e) ?? rg(n.hass ?? null, e);
			return {
				...t,
				name: _.value.get(e) ?? t.name
			};
		}
		async function b() {
			u.value = !1;
			try {
				await Ec(["ha-icon"]), c.value = !0, await Ec(["ha-state-icon"]), l.value = !0;
			} catch (e) {
				console.error("CASPER could not load Home Assistant icons", e), u.value = !0;
			}
		}
		Di(() => {
			n.showEntities && b();
		});
		function x(e) {
			s.value = Math.min(371, s.value + e);
		}
		let { pointerDown: S, pointerMove: C, pointerUp: ee, pointerCancel: te, clickEntry: w } = og(a, (e) => i("update", e), (e) => i("edit", e), () => x(7), o);
		return (t, n) => {
			let g = Li("ha-checkbox"), _ = Li("ha-icon-button"), ne = Li("ha-button");
			return B(), V(z, null, [
				e.showEntities ? (B(), V("div", sg, [(B(!0), V(z, null, Vi(v.value, (t) => (B(), V("div", {
					key: t.id,
					class: "legend-item",
					title: t.id
				}, [
					U(g, {
						class: "legend-label",
						".checked": !e.hiddenEntities?.includes(t.id),
						onChange: (e) => i("visibility", t.id, L(dm)(e))
					}, {
						default: R(() => [H("span", {
							class: "legend-icon",
							style: ht({
								background: t.background,
								color: t.foreground
							})
						}, [l.value && e.hass?.states[t.id] ? (B(), V("ha-state-icon", {
							key: 0,
							".hass": e.hass,
							".stateObj": e.hass.states[t.id]
						}, null, 40, lg)) : c.value ? (B(), V("ha-icon", {
							key: 1,
							".icon": t.icon
						}, null, 40, ug)) : G("", !0)], 4), W(" " + P(t.name), 1)]),
						_: 2
					}, 1064, [".checked", "onChange"]),
					U(_, {
						class: "icon-button",
						".label": L(r)("entity_info_for", { name: t.name }),
						onClick: (e) => L(pm)(e, t.id)
					}, {
						default: R(() => [...n[6] ||= [H("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [H("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}), H("path", { d: "M12 11v5M12 8h.01" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"]),
					U(_, {
						class: "icon-button",
						".label": L(r)("add_entry_for", { name: t.name }),
						onClick: (e) => i("add", t.id)
					}, {
						default: R(() => [...n[7] ||= [H("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [H("path", { d: "M12 5v14M5 12h14" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"]),
					U(_, {
						class: "icon-button",
						".label": L(r)("schedule_for", { name: t.name }),
						onClick: (e) => i("schedule", t.id)
					}, {
						default: R(() => [...n[8] ||= [H("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [H("rect", {
							x: "4",
							y: "5",
							width: "16",
							height: "15",
							rx: "2"
						}), H("path", { d: "M8 3v4M16 3v4M4 10h16M8 14h2M14 14h2" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"])
				], 8, cg))), 128))])) : G("", !0),
				e.showEntities && !p.value.length ? (B(), V("p", dg, P(L(r)("overview_hidden")), 1)) : G("", !0),
				u.value ? (B(), V("p", fg, [W(P(L(r)("calendar_icon_error")) + " ", 1), U(ne, { onClick: b }, {
					default: R(() => [W(P(L(r)("retry")), 1)]),
					_: 1
				})])) : G("", !0),
				e.showEntities && e.active && e.hass && e.now && !d.value ? (B(), V("p", pg, P(L(r)("calendar_clock_error")), 1)) : G("", !0),
				H("div", mg, [
					U(ne, {
						disabled: s.value === L(371),
						onClick: n[0] ||= (e) => x(1)
					}, {
						default: R(() => [W(P(L(r)("add_day")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					U(ne, {
						disabled: s.value === L(371),
						onClick: n[1] ||= (e) => x(7)
					}, {
						default: R(() => [W(P(L(r)("add_week")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					H("button", {
						type: "button",
						class: bt(["calendar-touch-toggle", { active: o.value }]),
						"aria-label": L(r)("calendar_touch_edit"),
						"aria-pressed": o.value,
						onClick: n[2] ||= (e) => o.value = !o.value
					}, P(L(r)("calendar_touch_edit")) + ": " + P(o.value ? L(r)("calendar_touch_on") : L(r)("calendar_touch_off")), 11, hg)
				]),
				H("div", {
					ref_key: "calendar",
					ref: a,
					class: bt(["calendar-scroll", { "touch-editing": o.value }])
				}, [H("div", {
					class: "calendar",
					style: ht({ gridTemplateColumns: `55px ${h.value.map((e) => `${e}px`).join(" ")}` })
				}, [
					H("div", gg, P(L(r)("time")), 1),
					(B(!0), V(z, null, Vi(f.value, (e, t) => (B(), V("div", {
						key: t,
						class: "week-heading",
						style: ht({ gridColumn: `span ${e}` })
					}, P(L(r)("week_heading", { week: t + 1 })), 5))), 128)),
					(B(!0), V(z, null, Vi(s.value, (t) => (B(), V("div", {
						key: t,
						class: "day-heading"
					}, P(e.days[(t - 1) % 7]), 1))), 128)),
					H("div", _g, [(B(), V(z, null, Vi(24, (e) => H("span", {
						key: e,
						style: ht({ top: `${(e - 1) * 44}px` })
					}, P(String(e - 1).padStart(2, "0")) + ":00", 5)), 64))]),
					(B(!0), V(z, null, Vi(s.value, (t) => (B(), V("div", {
						key: t,
						class: "day-column",
						"aria-label": L(r)("week_label", {
							day: e.days[(t - 1) % 7],
							week: Math.ceil(t / 7)
						}),
						onPointermove: n[3] ||= (...e) => L(C) && L(C)(...e),
						onPointerup: n[4] ||= (...e) => L(ee) && L(ee)(...e),
						onPointercancel: n[5] ||= (...e) => L(te) && L(te)(...e)
					}, [d.value && t === d.value.day + 1 ? (B(), V("div", {
						key: 0,
						class: "current-time",
						style: ht({ top: `${d.value.minute / 1440 * 1056}px` }),
						title: L(r)("current_time", { time: L($m)(d.value.minute) }),
						"aria-hidden": "true"
					}, null, 12, yg)) : G("", !0), (B(!0), V(z, null, Vi(m.value[t - 1], (n) => (B(), V("div", {
						key: n.entry.id,
						class: bt(["event", { disabled: !n.entry.enabled }]),
						style: ht({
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
						n.first ? (B(), V("button", {
							key: 0,
							class: "event-resize",
							"aria-label": L(r)(e.showEntities ? "entity_start_resize_label" : "start_resize_label", {
								name: y(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: L($m)(n.entry.start)
							}),
							onPointerdown: (e) => L(S)(e, n.entry, "start", t - 1),
							onClick: (e) => L(w)(e, n.entry)
						}, " ⋮ ", 40, bg)) : G("", !0),
						H("button", {
							class: "event-move",
							"aria-label": L(r)(e.showEntities ? "entity_event_label" : "event_label", {
								name: y(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: L($m)(n.entry.start),
								duration: n.entry.duration
							}) + `; ${L(r)("history_probability", { probability: n.entry.probability })}`,
							title: e.showEntities ? L(r)("entity_event_label", {
								name: y(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: L($m)(n.entry.start),
								duration: n.entry.duration
							}) : void 0,
							onPointerdown: (e) => L(S)(e, n.entry, "move", t - 1, n.first),
							onClick: (e) => L(w)(e, n.entry, !n.first)
						}, [
							H("span", Sg, P(n.entry.probability) + "% ", 1),
							e.showEntities && l.value && e.hass?.states[n.entry.entity_id] ? (B(), V("ha-state-icon", {
								key: 0,
								".hass": e.hass,
								".stateObj": e.hass.states[n.entry.entity_id]
							}, null, 40, Cg)) : e.showEntities && c.value ? (B(), V("ha-icon", {
								key: 1,
								".icon": y(n.entry.entity_id).icon
							}, null, 40, wg)) : G("", !0),
							e.showEntities ? (B(), V("span", Tg, P(y(n.entry.entity_id).name), 1)) : G("", !0),
							W(" " + P(n.first ? L($m)(n.entry.start) : "↳") + " " + P(n.last ? `–${L($m)(n.start + n.duration)}` : "…"), 1)
						], 40, xg),
						n.last ? (B(), V("button", {
							key: 1,
							class: "event-resize",
							"aria-label": L(r)(e.showEntities ? "entity_resize_label" : "resize_label", {
								name: y(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: L($m)(n.entry.start)
							}),
							onPointerdown: (e) => L(S)(e, n.entry, "end", t - 1),
							onClick: (e) => L(w)(e, n.entry)
						}, " ⋮ ", 40, Eg)) : G("", !0)
					], 6))), 128))], 40, vg))), 128))
				], 4)], 2)
			], 64);
		};
	}
});
// frontend/helpers/calendar-groups.ts
function Og(e, t, n, r, i) {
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
var kg = { class: "muted" }, Ag = {
	key: 2,
	class: "notice",
	role: "status"
}, jg = {
	key: 3,
	class: "muted",
	role: "status"
}, Mg = {
	key: 4,
	class: "notice error",
	role: "alert"
}, Ng = { key: 0 }, Pg = {
	key: 6,
	class: "muted"
}, Fg = /* @__PURE__ */ fi({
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
		let n = e, r = t, { t: i } = Yp(), a = /* @__PURE__ */ I("all"), o = K({
			get: () => a.value,
			set: (e) => {
				(e === "all" || e === "area" || e === "label") && (a.value = e);
			}
		}), s = /* @__PURE__ */ I([]), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(!1), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(/* @__PURE__ */ new Date()), f;
		Di(() => {
			f = setInterval(() => {
				d.value = /* @__PURE__ */ new Date();
			}, 1e4);
		}), ji(() => {
			f && clearInterval(f);
		});
		let p = K(() => !!n.hass?.entities && !!n.hass?.devices && !!n.hass?.areas), m = K(() => n.hass ? Og(n.entries, n.hass, a.value, c.value ?? [], i("group_unassigned")) : []);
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
		ti(a, (e) => {
			e === "label" && c.value === null && h();
		}), ti(() => n.hass, (e) => {
			e && a.value === "label" && c.value === null && !u.value && h();
		}), ti(() => n.entries.map((e) => e.entity_id), (e) => {
			let t = new Set(e);
			s.value = s.value.filter((e) => t.has(e));
		});
		function g(e, t) {
			s.value = t ? s.value.filter((t) => t !== e) : [.../* @__PURE__ */ new Set([...s.value, e])];
		}
		return (t, n) => {
			let f = Li("ha-button");
			return B(), V("section", null, [
				H("h2", null, P(L(i)("overview_title")), 1),
				H("p", kg, P(L(i)("overview_help")), 1),
				U(f, {
					disabled: e.busy,
					onClick: n[0] ||= (e) => r("add-entity")
				}, {
					default: R(() => [W(P(L(i)("add_entity")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				e.entries.length ? (B(), _o(vm, {
					key: 0,
					modelValue: o.value,
					"onUpdate:modelValue": n[1] ||= (e) => o.value = e,
					class: "grouping-control",
					hass: e.hass,
					label: L(i)("group_by"),
					options: [
						{
							value: "all",
							label: L(i)("group_all")
						},
						{
							value: "area",
							label: L(i)("group_area")
						},
						{
							value: "label",
							label: L(i)("group_label")
						}
					]
				}, null, 8, [
					"modelValue",
					"hass",
					"label",
					"options"
				])) : G("", !0),
				a.value === "label" && c.value && !u.value ? (B(), _o(f, {
					key: 1,
					disabled: l.value,
					onClick: h
				}, {
					default: R(() => [W(P(L(i)("labels_refresh")), 1)]),
					_: 1
				}, 8, ["disabled"])) : G("", !0),
				a.value !== "all" && !p.value ? (B(), V("p", Ag, P(L(i)("group_registry_unavailable")), 1)) : a.value === "label" && l.value ? (B(), V("p", jg, P(L(i)("labels_loading")), 1)) : a.value === "label" && u.value ? (B(), V("div", Mg, [W(P(u.value) + " ", 1), U(f, { onClick: h }, {
					default: R(() => [W(P(L(i)("retry")), 1)]),
					_: 1
				})])) : e.entries.length ? (B(!0), V(z, { key: 5 }, Vi(m.value, (t) => (B(), V("div", {
					key: t.id,
					class: "calendar-group"
				}, [a.value === "all" ? G("", !0) : (B(), V("h3", Ng, P(t.name), 1)), U(Dg, {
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
				])]))), 128)) : (B(), V("p", Pg, P(L(i)("overview_empty")), 1))
			]);
		};
	}
}), Ig = { class: "muted" }, Lg = {
	key: 0,
	class: "muted"
}, Rg = {
	key: 1,
	role: "status"
}, zg = {
	key: 2,
	class: "notice error",
	role: "alert"
}, Bg = {
	key: 0,
	class: "preview"
}, Vg = ["aria-label"], Hg = { role: "rowgroup" }, Ug = { role: "row" }, Wg = {
	role: "columnheader",
	scope: "col"
}, Gg = {
	role: "columnheader",
	scope: "col"
}, Kg = {
	role: "columnheader",
	scope: "col"
}, qg = {
	role: "columnheader",
	scope: "col"
}, Jg = { role: "rowgroup" }, Yg = {
	class: "preview-device",
	role: "cell"
}, Xg = { class: "preview-profile" }, Zg = {
	class: "preview-time",
	role: "cell"
}, Qg = {
	class: "preview-mobile-label",
	"aria-hidden": "true"
}, $g = { class: "preview-time-value" }, e_ = ["datetime"], t_ = {
	class: "preview-time",
	role: "cell"
}, n_ = {
	class: "preview-mobile-label",
	"aria-hidden": "true"
}, r_ = { class: "preview-time-value" }, i_ = ["datetime"], a_ = {
	class: "preview-status",
	role: "cell"
}, o_ = { class: "preview-status-content" }, s_ = ["aria-label"], c_ = {
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, l_ = {
	key: 0,
	d: "m8 12 3 3 5-6"
}, u_ = {
	key: 1,
	d: "M8 12h8"
}, d_ = ["aria-label"], f_ = {
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, p_ = ["aria-label", "onClick"], m_ = { key: 1 }, h_ = { id: "preview-details-title" }, g_ = { class: "preview-details-reasons" }, __ = /* @__PURE__ */ fi({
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
		let t = e, { t: n } = Yp(), r = /* @__PURE__ */ I("7"), i = /* @__PURE__ */ I([]), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I(0), c = /* @__PURE__ */ I(null);
		return ti(() => t.active, (e) => {
			e || (c.value = null);
		}), ti([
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
			let u = Li("ha-button");
			return B(), V("section", null, [
				H("h2", null, P(L(n)("tab_preview")), 1),
				H("p", Ig, P(L(n)("dashboard_preview_note")), 1),
				e.dirty ? (B(), V("p", Lg, P(L(n)("saved_preview")), 1)) : G("", !0),
				U(vm, {
					modelValue: r.value,
					"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
					class: "period-controls",
					hass: e.hass,
					label: L(n)("log_period"),
					options: [{
						value: "7",
						label: L(n)("preview_seven_days")
					}, {
						value: "30",
						label: L(n)("preview_thirty_days")
					}]
				}, null, 8, [
					"modelValue",
					"hass",
					"label",
					"options"
				]),
				a.value ? (B(), V("p", Rg, P(L(n)("preview_loading")), 1)) : o.value ? (B(), V("p", zg, [W(P(L(n)("preview_error", { error: o.value })) + " ", 1), U(u, { onClick: l[1] ||= (e) => s.value++ }, {
					default: R(() => [W(P(L(n)("retry")), 1)]),
					_: 1
				})])) : (B(), V(z, { key: 3 }, [i.value.length ? (B(), V("div", Bg, [H("table", {
					class: "preview-table",
					role: "table",
					"aria-label": L(n)("tab_preview")
				}, [H("thead", Hg, [H("tr", Ug, [
					H("th", Wg, P(L(n)("device")), 1),
					H("th", Gg, P(L(n)("preview_start")), 1),
					H("th", Kg, P(L(n)("preview_end")), 1),
					H("th", qg, P(L(n)("preview_status")), 1)
				])]), H("tbody", Jg, [(B(!0), V(z, null, Vi(i.value, (t) => (B(), V("tr", {
					key: `${t.entry_id}:${t.source_date}`,
					role: "row"
				}, [
					H("td", Yg, [H("strong", null, P(e.entityName(t.entity_id)), 1), H("span", Xg, P(L(n)("profile")) + ": " + P(e.plan.profiles.find((e) => e.id === t.profile_id)?.name ?? t.profile_id), 1)]),
					H("td", Zg, [H("span", Qg, P(L(n)("preview_start")), 1), H("span", $g, [l[4] ||= H("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true"
					}, [H("circle", {
						cx: "12",
						cy: "12",
						r: "9"
					}), H("path", { d: "M8 12h8m-3-3 3 3-3 3" })], -1), H("time", { datetime: t.start }, P(new Date(t.start).toLocaleString(e.hass?.language.replaceAll("_", "-"), {
						timeZone: e.hass?.config.time_zone,
						dateStyle: "medium",
						timeStyle: "short"
					})), 9, e_)])]),
					H("td", t_, [H("span", n_, P(L(n)("preview_end")), 1), H("span", r_, [l[5] ||= H("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true"
					}, [H("circle", {
						cx: "12",
						cy: "12",
						r: "9"
					}), H("rect", {
						x: "9",
						y: "9",
						width: "6",
						height: "6",
						rx: "1"
					})], -1), H("time", { datetime: t.end }, P(new Date(t.end).toLocaleString(e.hass?.language.replaceAll("_", "-"), {
						timeZone: e.hass?.config.time_zone,
						dateStyle: "medium",
						timeStyle: "short"
					})), 9, i_)])]),
					H("td", a_, [H("div", o_, [
						H("span", {
							class: bt(["preview-status-heading", { "is-selected": t.selected }]),
							role: "img",
							"aria-label": L(n)(t.selected ? "selected" : "skipped")
						}, [(B(), V("svg", c_, [l[6] ||= H("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}, null, -1), t.selected ? (B(), V("path", l_)) : (B(), V("path", u_))]))], 10, s_),
						(B(!0), V(z, null, Vi(t.selected ? [] : t.skip_reasons, (e) => (B(), V("span", {
							key: e,
							class: "preview-reason",
							role: "img",
							"aria-label": L(n)(`skip_reason_${e}`)
						}, [(B(), V("svg", f_, [e === "schedule_paused" ? (B(), V(z, { key: 0 }, [l[7] ||= H("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}, null, -1), l[8] ||= H("path", { d: "M10 9v6m4-6v6" }, null, -1)], 64)) : e === "no_activation_period" ? (B(), V(z, { key: 1 }, [l[9] ||= H("rect", {
							x: "4",
							y: "5",
							width: "16",
							height: "15",
							rx: "2"
						}, null, -1), l[10] ||= H("path", { d: "M8 3v4m8-4v4M4 10h16M8 14l8 3" }, null, -1)], 64)) : (B(), V(z, { key: 2 }, [l[11] ||= H("rect", {
							x: "4",
							y: "4",
							width: "16",
							height: "16",
							rx: "3"
						}, null, -1), l[12] ||= H("path", { d: "M8 8h.01M12 12h.01M16 16h.01" }, null, -1)], 64))]))], 8, d_))), 128)),
						t.selected ? G("", !0) : (B(), V("button", {
							key: 0,
							type: "button",
							class: "preview-info",
							"aria-label": L(n)("preview_info_for", { name: e.entityName(t.entity_id) }),
							onClick: (e) => c.value = t
						}, [...l[13] ||= [H("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [H("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}), H("path", { d: "M12 11v5M12 8h.01" })], -1)]], 8, p_))
					])])
				]))), 128))])], 8, Vg)])) : (B(), V("p", m_, P(L(n)("no_preview")), 1))], 64)),
				c.value ? (B(), _o(cm, {
					key: 4,
					class: "preview-details",
					labelledby: "preview-details-title",
					onClose: l[3] ||= (e) => c.value = null
				}, {
					default: R(() => [
						H("h3", h_, P(L(n)("preview_details")), 1),
						H("p", null, P(e.entityName(c.value.entity_id)) + ": " + P(L(n)("skipped")), 1),
						H("ul", g_, [(B(!0), V(z, null, Vi(c.value.skip_reasons, (e) => (B(), V("li", { key: e }, P(L(n)(`skip_reason_${e}`)), 1))), 128))]),
						U(u, { onClick: l[2] ||= (e) => c.value = null }, {
							default: R(() => [W(P(L(n)("close")), 1)]),
							_: 1
						})
					]),
					_: 1
				})) : G("", !0)
			]);
		};
	}
}), v_ = {
	days: 731,
	weeks: 104,
	months: 24
};
function y_(e, t = /* @__PURE__ */ new Date()) {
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
var b_ = {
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
function x_(e, t, n, r) {
	return e === "custom" ? typeof t == "number" && Number.isInteger(t) && t >= 1 && t <= (n === "days" ? r : v_[n]) ? {
		amount: t,
		unit: n
	} : null : b_[e] ?? null;
}
// frontend/components/ScheduleDialog.vue?vue&type=script&setup=true&lang.ts
var S_ = { id: "schedule-dialog-title" }, C_ = {
	key: 0,
	class: "notice error",
	role: "alert"
}, w_ = { class: "row" }, T_ = { key: 1 }, E_ = { class: "muted" }, D_ = { class: "muted" }, O_ = {
	key: 1,
	class: "notice",
	role: "note"
}, k_ = { key: 3 }, A_ = { id: "clear-entries-title" }, j_ = { class: "row" }, M_ = /* @__PURE__ */ fi({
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
		let n = e, r = t, { t: i } = Yp(), a = /* @__PURE__ */ I("week"), o = /* @__PURE__ */ I(1), s = /* @__PURE__ */ I("weeks"), c = /* @__PURE__ */ I("open"), l = /* @__PURE__ */ I(!1), u = K({
			get: () => c.value,
			set: (e) => {
				(e === "open" || e === "close") && (c.value = e);
			}
		}), d = K({
			get: () => s.value,
			set: (e) => {
				(e === "days" || e === "weeks" || e === "months") && (s.value = e);
			}
		}), f = K(() => n.hass ? y_(n.hass.config.time_zone) : 0), p = K(() => x_(a.value, o.value, s.value, f.value)), m = K(() => n.entries.filter((e) => e.entity_id === n.entity));
		function h() {
			p.value && r("learn", p.value, n.entity.startsWith("cover.") ? c.value : void 0);
		}
		function g(e) {
			let t = fm(e);
			o.value = t === "" ? "" : Number(t);
		}
		return (t, n) => {
			let c = Li("ha-icon-button"), _ = Li("ha-input"), v = Li("ha-button");
			return B(), _o(cm, {
				labelledby: "schedule-dialog-title",
				onClose: n[12] ||= (e) => r("close")
			}, {
				default: R(() => [
					H("h2", S_, P(L(i)("device_schedule")), 1),
					e.error ? (B(), V("p", C_, P(e.error), 1)) : G("", !0),
					H("div", w_, [
						e.newEntity ? (B(), _o(Wm, {
							key: 0,
							"model-value": e.entity,
							hass: e.hass,
							label: L(i)("device"),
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
						])) : (B(), V("strong", T_, P(e.entityName), 1)),
						U(c, {
							class: "icon-button",
							".label": L(i)("add_entry"),
							".disabled": !e.entity || e.busy,
							onClick: n[1] ||= (e) => r("add-entry")
						}, {
							default: R(() => [...n[13] ||= [H("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [H("path", { d: "M12 5v14M5 12h14" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"]),
						U(c, {
							class: "icon-button",
							".label": L(i)("clear_entity_entries"),
							".disabled": !e.entity || e.busy || !m.value.length,
							onClick: n[2] ||= (e) => l.value = !0
						}, {
							default: R(() => [...n[14] ||= [H("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [H("path", { d: "M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 10v7M14 10v7" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"]),
						U(vm, {
							modelValue: a.value,
							"onUpdate:modelValue": n[3] ||= (e) => a.value = e,
							hass: e.hass,
							label: L(i)("history_period"),
							disabled: e.busy,
							options: [
								{
									value: "week",
									label: L(i)("history_week")
								},
								{
									value: "two_weeks",
									label: L(i)("history_two_weeks")
								},
								{
									value: "month",
									label: L(i)("history_month")
								},
								{
									value: "three_months",
									label: L(i)("history_three_months")
								},
								{
									value: "six_months",
									label: L(i)("history_six_months")
								},
								{
									value: "year",
									label: L(i)("history_year")
								},
								{
									value: "custom",
									label: L(i)("history_custom")
								}
							]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						]),
						e.entity.startsWith("cover.") ? (B(), _o(vm, {
							key: 2,
							modelValue: u.value,
							"onUpdate:modelValue": n[4] ||= (e) => u.value = e,
							hass: e.hass,
							label: L(i)("history_cover_start"),
							disabled: e.busy,
							options: [{
								value: "open",
								label: L(i)("cover_open")
							}, {
								value: "close",
								label: L(i)("cover_close")
							}]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						])) : G("", !0),
						a.value === "custom" ? (B(), V(z, { key: 3 }, [U(_, {
							type: "number",
							min: "1",
							".label": L(i)("history_amount"),
							".value": String(o.value),
							".max": s.value === "days" ? f.value : L(v_)[s.value],
							".disabled": e.busy,
							onInput: g
						}, null, 40, [
							".label",
							".value",
							".max",
							".disabled"
						]), U(vm, {
							modelValue: d.value,
							"onUpdate:modelValue": n[5] ||= (e) => d.value = e,
							hass: e.hass,
							label: L(i)("history_unit"),
							disabled: e.busy,
							options: [
								{
									value: "days",
									label: L(i)("history_unit_days")
								},
								{
									value: "weeks",
									label: L(i)("history_unit_weeks")
								},
								{
									value: "months",
									label: L(i)("history_unit_months")
								}
							]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						])], 64)) : G("", !0),
						U(c, {
							class: "icon-button",
							".label": L(i)("learn"),
							".disabled": !e.entity || e.busy || !p.value,
							onClick: h
						}, {
							default: R(() => [...n[15] ||= [H("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [H("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8M3 4v4h4M12 7v5l3 2" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"])
					]),
					H("p", E_, P(L(i)("history_period_help")), 1),
					H("p", D_, P(L(i)("calendar_help")), 1),
					e.entity ? (B(), V("p", O_, P(L(i)("automation_warning")), 1)) : G("", !0),
					e.entity ? (B(), _o(Dg, {
						key: 2,
						entries: m.value,
						days: e.days,
						onUpdate: n[6] ||= (e) => r("update", e),
						onEdit: n[7] ||= (e) => r("edit", e)
					}, null, 8, ["entries", "days"])) : (B(), V("p", k_, P(L(i)("choose_device")), 1)),
					U(v, {
						appearance: "plain",
						onClick: n[8] ||= (e) => r("close")
					}, {
						default: R(() => [W(P(L(i)("close")), 1)]),
						_: 1
					}),
					l.value ? (B(), _o(cm, {
						key: 4,
						labelledby: "clear-entries-title",
						onClose: n[11] ||= (e) => l.value = !1
					}, {
						default: R(() => [
							H("h3", A_, P(L(i)("clear_entity_entries")), 1),
							H("p", null, P(L(i)("clear_entity_entries_confirm", { name: e.entityName })), 1),
							H("div", j_, [U(v, {
								variant: "danger",
								appearance: "accent",
								onClick: n[9] ||= (e) => {
									r("clear-entries"), l.value = !1;
								}
							}, {
								default: R(() => [W(P(L(i)("delete")), 1)]),
								_: 1
							}), U(v, {
								appearance: "plain",
								onClick: n[10] ||= (e) => l.value = !1
							}, {
								default: R(() => [W(P(L(i)("cancel")), 1)]),
								_: 1
							})])
						]),
						_: 1
					})) : G("", !0)
				]),
				_: 1
			});
		};
	}
});
// frontend/composables/usePlan.ts
function N_(e, t, n) {
	let r = /* @__PURE__ */ I(null), i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I([]), c;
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
	return ti(() => e.hass, (e) => {
		e && !r.value && !i.value && !a.value && d();
	}, { immediate: !0 }), Di(() => {
		c = setInterval(() => {
			e.hass && !i.value && (!o.value && !n() ? d() : l("get").then((e) => {
				r.value && (r.value.enabled = e.enabled, r.value.schedule_enabled = e.schedule_enabled, r.value.last_action = e.last_action, r.value.last_error = e.last_error, r.value.preview = e.preview);
			}).catch((e) => {
				a.value = u(e);
			}));
		}, 6e4);
	}), ji(() => clearInterval(c)), {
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
var P_ = 1440, F_ = 7 * P_;
function I_(e, t, n) {
	let r = n.day * P_ + n.start, i = Math.floor((e - r - n.duration) / F_) + 1, a = Math.ceil((t - r) / F_) - 1;
	if (i > a) return null;
	let o = (e) => Math.max(i, Math.min(a, e));
	return [
		i,
		a,
		o(Math.floor((e - r) / F_)),
		o(Math.ceil((e - r) / F_)),
		o(Math.ceil((t - r - n.duration) / F_))
	].map((i) => {
		let a = r + i * F_;
		return {
			bounds: [Math.min(e, a), Math.max(t, a + n.duration)],
			distance: Math.abs(a - e)
		};
	}).sort((e, t) => e.bounds[1] - e.bounds[0] - (t.bounds[1] - t.bounds[0]) || e.distance - t.distance || e.bounds[0] - t.bounds[0])[0]?.bounds ?? null;
}
function L_(e, t) {
	let n = new Map(e.map((e, t) => [e.id, t])), r = [...e];
	for (let e of t) {
		let t = e.day * P_ + e.start, i = t + e.duration, a = e, o = 1e400, s = r.length, c = !0;
		for (; c;) {
			c = !1;
			for (let l = 0; l < r.length; l++) {
				let u = r[l];
				if (u.entity_id !== e.entity_id) continue;
				let d = I_(t, i, u);
				if (!d) continue;
				if ([t, i] = d, i - t > 524160) throw RangeError("Merged duration exceeds 52 weeks");
				let f = n.get(u.id) ?? 1e400;
				(a === e || f < o) && (a = u, o = f), s = Math.min(s, l), r.splice(l, 1), c = !0;
				break;
			}
		}
		let l = (t % F_ + F_) % F_;
		r.splice(s, 0, {
			...a,
			day: Math.floor(l / P_),
			start: l % P_,
			duration: i - t
		});
	}
	return r;
}
// frontend/components/CasperApp.vue?vue&type=script&setup=true&lang.ts
var R_ = { key: 0 }, z_ = {
	key: 0,
	class: "notice error",
	role: "alert"
}, B_ = {
	key: 1,
	class: "muted",
	role: "status"
}, V_ = { key: 1 }, H_ = {
	class: "notice error",
	role: "alert"
}, U_ = { key: 1 }, W_ = ["src"], G_ = {
	key: 0,
	class: "notice error",
	role: "alert"
}, K_ = {
	key: 1,
	class: "notice error",
	role: "status"
}, q_ = {
	key: 2,
	class: "notice",
	role: "status"
}, J_ = {
	key: 3,
	class: "notice"
}, Y_ = ["aria-label"], X_ = [
	"id",
	"aria-controls",
	"aria-selected",
	"tabindex",
	"onClick"
], Z_ = {
	id: "casper-preview",
	role: "tabpanel",
	"aria-labelledby": "casper-preview-tab",
	tabindex: "0"
}, Q_ = {
	id: "casper-planning",
	role: "tabpanel",
	"aria-labelledby": "casper-planning-tab",
	tabindex: "0"
}, $_ = { class: "muted" }, e1 = { class: "row profile-actions" }, t1 = {
	key: 0,
	class: "muted"
}, n1 = { id: "profile-dialog-title" }, r1 = {
	key: 0,
	class: "notice error",
	role: "alert"
}, i1 = { key: 2 }, a1 = { class: "row" }, o1 = {
	key: 0,
	class: "notice error",
	role: "alert"
}, s1 = {
	id: "casper-history",
	role: "tabpanel",
	"aria-labelledby": "casper-history-tab",
	tabindex: "0"
}, c1 = /* @__PURE__ */ fi({
	__name: "CasperApp",
	props: {
		state: {},
		iconUrl: {}
	},
	setup(e) {
		let t = e, { t: n } = Yp(), r = [
			"planning",
			"preview",
			"history"
		], i = /* @__PURE__ */ I("planning"), a = /* @__PURE__ */ I(null);
		function o() {
			i.value = "preview", Pr(() => a.value?.querySelector("#casper-preview-tab")?.focus());
		}
		function s(e) {
			let t = e.currentTarget;
			if (e.key === "Home") i.value = "planning";
			else if (e.key === "End") i.value = "history";
			else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
				let t = e.key === "ArrowRight" ? 1 : -1;
				i.value = r[(r.indexOf(i.value) + t + r.length) % r.length];
			} else return;
			e.preventDefault(), Pr(() => t.querySelector("[role=\"tab\"][aria-selected=\"true\"]")?.focus());
		}
		let c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(!1);
		async function u() {
			l.value = !1;
			try {
				await Ec([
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
		Di(u);
		let d = K(() => [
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
		])], p = /* @__PURE__ */ I(""), m = /* @__PURE__ */ I(!1), h = /* @__PURE__ */ I(!1), g = /* @__PURE__ */ I(null), _ = /* @__PURE__ */ I(null), v = /* @__PURE__ */ I(""), y = /* @__PURE__ */ I(null), b = /* @__PURE__ */ I(""), x = /* @__PURE__ */ I(ym), S = /* @__PURE__ */ I(null), C = /* @__PURE__ */ I(""), ee = /* @__PURE__ */ I(!1), te = /* @__PURE__ */ I(""), { plan: w, busy: ne, error: T, dirty: re, cancelActiveProfileEntities: E, request: D, message: ie, load: ae, save: oe, toggleSchedule: se } = N_(t.state, (e) => n(e), () => !!g.value || !!_.value || m.value || !!S.value);
		ti(() => w.value?.profiles, (e) => {
			e?.length && !e.some((e) => e.id === x.value) && (x.value = e[0].id);
		}, { immediate: !0 });
		let O = K({
			get: () => (w.value?.entries ?? []).filter((e) => (e.profile_id ?? "00000000-0000-4000-8000-000000000001") === x.value),
			set: (e) => {
				w.value && (w.value.entries = [...w.value.entries.filter((e) => (e.profile_id ?? "00000000-0000-4000-8000-000000000001") !== x.value), ...e.map((e) => ({
					...e,
					profile_id: x.value
				}))]);
			}
		}), ce = K(() => (w.value?.profiles ?? []).map((e) => ({
			value: e.id,
			label: e.name
		}))), le = K(() => w.value?.windows.some((e) => (e.profile_id ?? "00000000-0000-4000-8000-000000000001") === x.value) ?? !1);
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
						let e = mm();
						if (ee.value && w.value.entries.length + O.value.length > 2e3) {
							te.value = n("profile_entries_limit");
							return;
						}
						let r = ee.value ? O.value.map((t) => ({
							...t,
							id: mm(),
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
		let fe = K(() => ig(t.state.hass, [...w.value?.entries.map((e) => e.entity_id) ?? [], ...p.value ? [p.value] : []]));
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
		let he = K(() => [.../* @__PURE__ */ new Set([...Object.values(t.state.hass?.states ?? {}).filter((e) => e.attributes.casper_control).map((e) => e.entity_id), ...h.value ? O.value.map((e) => e.entity_id).filter((e) => e !== p.value) : []])]);
		async function ge() {
			g.value = null, _.value = null, await ae() && (re.value = !1, E.value = []);
		}
		function _e() {
			if (!p.value) return;
			let e;
			try {
				e = mm();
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
		function ve(e) {
			return Number.isInteger(e.start) && e.start >= 0 && e.start < 1440 && Number.isInteger(e.duration) && e.duration >= 1 && e.duration <= 524160;
		}
		function ye() {
			let e = g.value;
			e && w.value && (!ve(e) || !Number.isInteger(e.jitter) || e.jitter < 0 || e.jitter > 720 || !Number.isInteger(e.probability) || e.probability < 0 || e.probability > 100 ? T.value = n("invalid_entry") : e.mode === "media" && (!e.media_id || !e.media_type) ? T.value = n("invalid_media") : e.mode === "script" && !e.script ? T.value = n("invalid_script") : (O.value = [...O.value.filter((t) => t.id !== e.id), { ...e }], g.value = null, T.value = "", re.value = !0));
		}
		function be(e) {
			w.value && (O.value = O.value.filter((t) => t.id !== e), g.value = null, re.value = !0);
		}
		function xe() {
			if (!w.value || !p.value) return;
			let e = O.value.filter((e) => e.entity_id === p.value), t = O.value.filter((e) => e.entity_id !== p.value);
			e.length && (O.value = t, E.value.some((e) => e.profile_id === x.value && e.entity_id === p.value) || E.value.push({
				profile_id: x.value,
				entity_id: p.value
			}), re.value = !0);
		}
		function Se() {
			let e;
			try {
				e = mm();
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
		function Ce(e) {
			v.value = "", _.value = {
				...e,
				profile_id: e.profile_id ?? "00000000-0000-4000-8000-000000000001"
			};
		}
		function we() {
			_.value = null, v.value = "";
		}
		function Te() {
			let e = _.value;
			e && w.value && (!e.start || !e.end || e.end <= e.start ? v.value = n("invalid_window") : (w.value.windows = [...w.value.windows.filter((t) => t.id !== e.id), { ...e }], we(), T.value = "", re.value = !0));
		}
		function Ee(e) {
			w.value && (w.value.windows = w.value.windows.filter((t) => t.id !== e), re.value = !0);
		}
		async function De(e, t) {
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
		function Oe(e) {
			if (w.value) {
				try {
					O.value = L_(O.value, e);
				} catch (e) {
					if (!(e instanceof RangeError)) throw e;
					b.value = n("history_merge_error");
					return;
				}
				b.value = "", y.value = null, e.length && (re.value = !0);
			}
		}
		function ke(e) {
			e !== p.value && (p.value = e, y.value = null, g.value = null);
		}
		function Ae(e = "") {
			h.value = !e, ke(e), m.value = !0;
		}
		function je(e) {
			ke(e), _e();
		}
		function Me(e) {
			w.value && (O.value = O.value.map((t) => t.id === e.id ? e : t), re.value = !0);
		}
		function Ne(e) {
			e.currentTarget.dispatchEvent(new Event("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, E) => {
			let D = Li("ha-button"), ve = Li("ha-icon-button"), Pe = Li("ha-input"), k = Li("ha-checkbox");
			return c.value ? L(w) ? (B(), V(z, { key: 2 }, [H("header", null, [
				e.state.narrow ? (B(), _o(ve, {
					key: 0,
					class: "icon-button",
					".label": L(n)("menu"),
					onClick: Ne
				}, {
					default: R(() => [...E[19] ||= [H("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true"
					}, [H("path", { d: "M3 6h18M3 12h18M3 18h18" })], -1)]]),
					_: 1
				}, 40, [".label"])) : G("", !0),
				H("img", {
					src: e.iconUrl,
					alt: ""
				}, null, 8, W_),
				E[20] ||= H("h1", null, "C.A.S.P.E.R.", -1)
			]), H("main", null, [
				L(T) ? (B(), V("p", G_, P(L(T)), 1)) : G("", !0),
				L(w).last_error ? (B(), V("p", K_, P(L(n)("last_error", { error: L(w).last_error })), 1)) : G("", !0),
				L(w).last_action ? (B(), V("p", q_, P(L(n)("last_action", {
					entity: pe(L(w).last_action.entity_id),
					phase: [L(n)(L(w).last_action.phase === "start" ? "action_start" : "action_end"), me(L(w).last_action.action)].filter(Boolean).join(" – "),
					result: L(n)(L(w).last_action.result === "success" ? "action_success" : "action_failed"),
					time: new Date(L(w).last_action.time).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })
				})), 1)) : G("", !0),
				L(re) ? (B(), V("div", J_, [
					W(P(L(n)("unsaved")) + " ", 1),
					U(D, {
						appearance: "accent",
						disabled: L(ne),
						onClick: L(oe)
					}, {
						default: R(() => [W(P(L(n)("save")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]),
					U(D, {
						appearance: "plain",
						disabled: L(ne),
						onClick: ge
					}, {
						default: R(() => [W(P(L(n)("discard")), 1)]),
						_: 1
					}, 8, ["disabled"])
				])) : G("", !0),
				U(zm, {
					plan: L(w),
					dirty: L(re),
					onOpenPreview: o
				}, null, 8, ["plan", "dirty"]),
				H("nav", {
					ref_key: "tablist",
					ref: a,
					class: "panel-tabs",
					role: "tablist",
					"aria-label": L(n)("tabs_label"),
					onKeydown: s
				}, [(B(), V(z, null, Vi(r, (e) => H("button", {
					id: `casper-${e}-tab`,
					key: e,
					type: "button",
					role: "tab",
					"aria-controls": `casper-${e}`,
					"aria-selected": i.value === e,
					tabindex: i.value === e ? 0 : -1,
					onClick: (t) => i.value = e
				}, P(L(n)(`tab_${e}`)), 9, X_)), 64))], 40, Y_),
				Jr(H("div", Z_, [U(__, {
					plan: L(w),
					dirty: L(re),
					active: i.value === "preview",
					hass: e.state.hass,
					"entity-name": pe,
					"format-error": L(ie)
				}, null, 8, [
					"plan",
					"dirty",
					"active",
					"hass",
					"format-error"
				])], 512), [[fs, i.value === "preview"]]),
				Jr(H("div", Q_, [
					U(Dm, {
						draft: _.value,
						"onUpdate:draft": E[0] ||= (e) => _.value = e,
						"schedule-enabled": L(w).schedule_enabled,
						busy: L(ne),
						windows: L(w).windows,
						profiles: L(w).profiles,
						hass: e.state.hass,
						timezone: e.state.hass?.config.time_zone ?? "",
						error: v.value,
						onAdd: Se,
						onEdit: Ce,
						onDelete: Ee,
						onApply: Te,
						onCancel: we,
						onToggleSchedule: L(se)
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
					H("section", null, [
						H("h2", null, P(L(n)("profiles")), 1),
						H("p", $_, P(L(n)("profiles_help")), 1),
						U(vm, {
							modelValue: x.value,
							"onUpdate:modelValue": E[1] ||= (e) => x.value = e,
							hass: e.state.hass,
							label: L(n)("edit_profile"),
							options: ce.value
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"options"
						]),
						H("div", e1, [
							U(D, { onClick: E[2] ||= (e) => ue("new") }, {
								default: R(() => [W(P(L(n)("profile_new")), 1)]),
								_: 1
							}),
							U(D, { onClick: E[3] ||= (e) => ue("rename") }, {
								default: R(() => [W(P(L(n)("profile_rename")), 1)]),
								_: 1
							}),
							U(D, {
								variant: "danger",
								disabled: le.value || L(w).profiles.length <= 1,
								onClick: E[4] ||= (e) => ue("delete")
							}, {
								default: R(() => [W(P(L(n)("profile_delete")), 1)]),
								_: 1
							}, 8, ["disabled"])
						]),
						le.value || L(w).profiles.length <= 1 ? (B(), V("p", t1, P(L(n)("profile_delete_blocked")), 1)) : G("", !0)
					]),
					S.value ? (B(), _o(cm, {
						key: 0,
						labelledby: "profile-dialog-title",
						onClose: E[8] ||= (e) => S.value = null
					}, {
						default: R(() => [
							H("h3", n1, P(L(n)(S.value === "new" ? "profile_new" : S.value === "rename" ? "profile_rename" : "profile_delete")), 1),
							te.value ? (B(), V("p", r1, P(te.value), 1)) : G("", !0),
							S.value === "delete" ? (B(), V("p", i1, P(L(n)("profile_delete_confirm", { name: L(w).profiles.find((e) => e.id === x.value)?.name })), 1)) : (B(), V(z, { key: 1 }, [U(Pe, {
								".label": L(n)("profile_name"),
								".value": C.value,
								onInput: E[5] ||= (e) => C.value = L(fm)(e)
							}, null, 40, [".label", ".value"]), S.value === "new" ? (B(), _o(k, {
								key: 0,
								".checked": ee.value,
								onChange: E[6] ||= (e) => ee.value = L(dm)(e)
							}, {
								default: R(() => [W(P(L(n)("profile_copy")), 1)]),
								_: 1
							}, 40, [".checked"])) : G("", !0)], 64)),
							H("div", a1, [U(D, {
								appearance: "accent",
								onClick: de
							}, {
								default: R(() => [W(P(L(n)(S.value === "delete" ? "delete" : "apply")), 1)]),
								_: 1
							}), U(D, {
								appearance: "plain",
								onClick: E[7] ||= (e) => S.value = null
							}, {
								default: R(() => [W(P(L(n)("cancel")), 1)]),
								_: 1
							})])
						]),
						_: 1
					})) : G("", !0),
					m.value ? (B(), _o(M_, {
						key: 1,
						hass: e.state.hass,
						entity: p.value,
						"entity-name": pe(p.value),
						"new-entity": h.value,
						busy: L(ne),
						entries: O.value,
						days: d.value,
						domains: f,
						exclude: he.value,
						error: L(T),
						onSelect: ke,
						onAddEntry: _e,
						onClearEntries: xe,
						onLearn: De,
						onUpdate: Me,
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
					])) : G("", !0),
					g.value ? (B(), _o(cm, {
						key: 2,
						labelledby: "entry-dialog-title",
						onClose: E[14] ||= (e) => g.value = null
					}, {
						default: R(() => [L(T) ? (B(), V("p", o1, P(L(T)), 1)) : G("", !0), U(_h, {
							draft: g.value,
							"onUpdate:draft": E[11] ||= (e) => g.value = e,
							name: pe(g.value.entity_id),
							days: d.value,
							hass: e.state.hass,
							onApply: ye,
							onCancel: E[12] ||= (e) => g.value = null,
							onDelete: E[13] ||= (e) => be(g.value.id)
						}, null, 8, [
							"draft",
							"name",
							"days",
							"hass"
						])]),
						_: 1
					})) : G("", !0),
					y.value ? (B(), _o(Lh, {
						key: 3,
						proposals: y.value,
						"entity-name": y.value.entity_id ? pe(y.value.entity_id) : "",
						days: d.value,
						error: b.value,
						onApply: Oe,
						onClose: E[15] ||= (e) => y.value = null
					}, null, 8, [
						"proposals",
						"entity-name",
						"days",
						"error"
					])) : G("", !0),
					U(Fg, {
						hass: e.state.hass,
						entries: O.value,
						days: d.value,
						"entity-names": fe.value,
						busy: L(ne),
						active: L(w).enabled,
						onAddEntity: E[16] ||= (e) => Ae(),
						onUpdate: Me,
						onEdit: E[17] ||= (e) => g.value = { ...e },
						onAdd: je,
						onSchedule: Ae
					}, null, 8, [
						"hass",
						"entries",
						"days",
						"entity-names",
						"busy",
						"active"
					])
				], 512), [[fs, i.value === "planning"]]),
				Jr(H("div", s1, [U($h, {
					hass: e.state.hass,
					active: i.value === "history",
					"entity-name": pe,
					"action-name": me,
					"format-error": L(ie)
				}, null, 8, [
					"hass",
					"active",
					"format-error"
				])], 512), [[fs, i.value === "history"]])
			])], 64)) : (B(), V("main", V_, [H("section", null, [E[18] ||= H("h2", null, "C.A.S.P.E.R.", -1), L(T) ? (B(), V(z, { key: 0 }, [H("p", H_, P(L(T)), 1), U(D, { onClick: L(ae) }, {
				default: R(() => [W(P(L(n)("retry")), 1)]),
				_: 1
			}, 8, ["onClick"])], 64)) : (B(), V("p", U_, P(L(n)("loading")), 1))])])) : (B(), V("main", R_, [H("section", null, [l.value ? (B(), V("p", z_, [W(P(L(n)("controls_error")) + " ", 1), H("button", { onClick: u }, P(L(n)("retry")), 1)])) : (B(), V("p", B_, P(L(n)("controls_loading")), 1))])]));
		};
	}
}), l1 = {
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
}, u1 = {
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
function d1() {
	return Jp({
		legacy: !1,
		locale: "en",
		fallbackLocale: "en",
		messages: {
			de: l1.config_panel,
			en: u1.config_panel
		}
	});
}
function f1(e) {
	return e.toLowerCase().split(/[-_]/)[0] === "de" ? "de" : "en";
}
// frontend/style.css?inline
var p1 = ":host{--primary-color:#18787b;--text-primary-color:#fff;color:var(--primary-text-color);background:var(--primary-background-color);min-height:100vh;display:block}*{box-sizing:border-box}ha-button{--wa-color-brand-fill-loud:var(--primary-color);--ha-color-fill-primary-loud-hover:#115c5f;--ha-color-fill-primary-loud-active:#0e4e50;--ha-button-height:38px;--ha-button-border-radius:8px}header{background:var(--app-header-background-color,var(--card-background-color));z-index:3;align-items:center;gap:12px;padding:14px 20px;display:flex;position:sticky;top:0}header h1{flex:1;margin:0;font-size:1.4rem}header img{border-radius:9px;width:42px;height:42px}main{max-width:1500px;margin:auto;padding:20px}section{background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 1px 5px #0002);border-radius:12px;margin-bottom:16px;padding:18px}.panel-tabs{border:1px solid var(--divider-color,#888);background:var(--card-background-color);border-radius:12px;gap:6px;width:fit-content;max-width:100%;margin:0 auto 18px;padding:5px;display:flex;overflow-x:auto}.panel-tabs button{border:0;border-radius:8px;padding:10px 18px;font-weight:600}.panel-tabs button[aria-selected=true]{color:#fff;background:var(--primary-color)}.panel-tabs button:focus-visible{outline-color:#e7a12d}[role=tabpanel]:focus-visible{outline-offset:3px;outline:2px solid #18787b}h2{margin:0 0 12px;font-size:1.15rem}h3{margin:16px 0 10px;font-size:1rem}.dashboard{padding:0;overflow:hidden}.dashboard-hero{color:#fff;background:radial-gradient(circle at 90% 10%,#1b7b83 0,#0000 38%),linear-gradient(120deg,#102e57,#174a70);flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px;padding:28px;display:flex;position:relative}.dashboard-hero h2{margin:0 0 6px;font-size:1.65rem}.dashboard-hero p{color:#e4f2f5;margin:0}.dashboard-hero .dashboard-eyebrow{color:#ffcf69;letter-spacing:.14em;margin-bottom:8px;font-size:.75rem;font-weight:700}.dashboard-hero-status{background:#102e57a6;border:1px solid #ffffff70;border-radius:999px;align-items:center;gap:8px;padding:8px 12px;font-size:.9rem;font-weight:600;display:flex}.dashboard-status-dot{background:#ffc15a;border-radius:50%;flex:0 0 10px;width:10px;height:10px}.dashboard-status-dot.active{background:#70e4d6}.dashboard-cards{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:16px;display:grid}.dashboard-card{border:1px solid var(--divider-color,#888);background:var(--card-background-color);overflow-wrap:anywhere;border-top:4px solid #238e91;border-radius:10px;min-width:0;padding:16px}.dashboard-card h3{color:var(--secondary-text-color);margin:0 0 10px;font-size:.85rem}.dashboard-card strong{font-size:1.25rem;display:block}.dashboard-card strong span{font-size:.9rem}.dashboard-card p{color:var(--secondary-text-color);margin:8px 0 0;font-size:.9rem;line-height:1.4}.dashboard-schedule{border-top-color:#e7a12d}.dashboard-preview{border-top-color:#4a80b8}.dashboard-card .dashboard-note{font-size:.8rem}.dashboard-link{margin-top:12px;font-size:.9rem;font-weight:600}.period-controls{width:fit-content;max-width:100%;margin:14px 0}.log-help summary{color:var(--secondary-text-color);cursor:pointer;font-size:.9rem}.log-entry{align-items:center;gap:8px;min-width:0;display:flex}.list .log-result{color:var(--success-color,#2e7d32);flex:0 0 22px;display:inline-flex}.log-result.failed{color:var(--error-color,#b22)}.log-result svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;width:22px;height:22px}.log-history time{color:var(--secondary-text-color);font-size:.9rem}.row{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.profile-actions{margin-top:12px}.entity-picker{flex:280px;min-width:0;max-width:100%}.entity-picker ha-selector{width:100%;display:block}.ha-field{min-width:180px;max-width:100%}label{gap:4px;font-size:.9rem;display:grid}input,select,button{font:inherit;border:1px solid var(--divider-color,#888);color:var(--primary-text-color);background:var(--card-background-color);border-radius:6px;padding:7px 9px}input[type=checkbox]{width:18px;height:18px}button{cursor:pointer;min-height:38px}button:disabled{cursor:not-allowed;opacity:.55}button.primary{color:var(--text-primary-color,white);background:var(--primary-color);border-color:var(--primary-color)}button.danger{color:var(--error-color,#b22)}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--primary-color);outline-offset:2px}.notice{border-left:4px solid var(--warning-color,#efb000);background:var(--secondary-background-color);margin-bottom:12px;padding:12px}.error{border-color:var(--error-color,#b22)}dialog{box-sizing:border-box;width:min(800px,100vw - 24px);max-height:calc(100dvh - 24px);color:var(--primary-text-color);background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 4px 20px #0005);border:0;border-radius:12px;padding:20px;overflow:auto}dialog::backdrop{background:#0008}dialog h3:first-child{margin-top:0}.muted{color:var(--secondary-text-color);font-size:.9rem}.history-diagnostics{box-sizing:border-box;width:100%;max-width:100%;color:var(--primary-text-color);background:var(--secondary-background-color)}.history-coverage{background:var(--secondary-background-color);border-radius:6px;padding:5px 9px;font-weight:600;display:inline-block}.history-actions{margin-top:16px}.proposal-groups{gap:12px;margin:16px 0;display:grid}.proposal-group{border:1px solid var(--divider-color);border-radius:8px;min-width:0;padding:8px}.proposal-group legend{padding:0 6px;font-weight:600}.proposal{cursor:pointer;border-radius:6px;align-items:flex-start;gap:10px;padding:9px;display:flex}.proposal+.proposal{border-top:1px solid var(--divider-color)}.proposal::part(base){align-items:flex-start}.proposal-content{gap:3px;min-width:0;display:grid}.calendar-legend{flex-wrap:wrap;gap:8px 14px;margin:12px 0;display:flex}.grouping-control{width:fit-content;margin:12px 0}.calendar-group+.calendar-group{margin-top:20px}.legend-item{overflow-wrap:anywhere;border:1px solid var(--divider-color,#888);border-radius:8px;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;padding:6px;display:flex}.legend-label{align-items:center;gap:6px;display:inline-flex}.legend-icon{border-radius:6px;flex:0 0 28px;justify-content:center;align-items:center;height:28px;display:inline-flex}.legend-icon ha-icon,.legend-icon ha-state-icon,.event-move ha-icon,.event-move ha-state-icon{--mdc-icon-size:18px;width:18px;height:18px}.icon-button{--ha-icon-button-size:40px}.icon-button svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;width:20px;height:20px}.list{margin:0;padding:0;list-style:none}.list li{border-bottom:1px solid var(--divider-color);flex-wrap:wrap;align-items:center;gap:8px;padding:8px 0;display:flex}.list li span{flex:1}.calendar-scroll{border:1px solid var(--divider-color);border-radius:8px;max-height:72vh;overflow:auto}.calendar-scroll.touch-editing{outline:3px solid var(--primary-color,#03a9f4);outline-offset:-3px}.calendar-touch-toggle{display:none}.calendar-touch-toggle.active{border-color:var(--primary-color);box-shadow:inset 0 0 0 1px var(--primary-color)}.calendar{--calendar-header-height:36px;grid-template-columns:55px repeat(7,minmax(110px,1fr));min-width:825px;display:grid}.time-heading,.week-heading,.day-heading{background:var(--card-background-color);text-align:center;border-bottom:1px solid var(--divider-color);padding:8px;position:sticky}.time-heading{z-index:4;grid-row:span 2;top:0}.week-heading{z-index:3;height:var(--calendar-header-height);border-left:1px solid var(--divider-color);font-weight:600;top:0}.day-heading{top:var(--calendar-header-height);z-index:2;height:var(--calendar-header-height)}.hours,.day-column{height:1056px;position:relative}.hours span{color:var(--secondary-text-color);font-size:.75rem;position:absolute;right:6px;transform:translateY(-50%)}.day-column{border-left:1px solid var(--divider-color);background:repeating-linear-gradient(to bottom, transparent 0, transparent 43px, var(--divider-color) 43px, var(--divider-color) 44px)}.current-time{background:var(--error-color,#db4437);z-index:2;pointer-events:none;height:2px;position:absolute;left:0;right:0}.event{background:var(--primary-color);color:var(--text-primary-color,white);z-index:1;border-radius:6px;flex-direction:column;min-height:22px;font-size:.78rem;display:flex;position:absolute;left:3px;right:3px;overflow:hidden;box-shadow:0 1px 4px #0004}.event.disabled{opacity:.5}.event-move{color:inherit;text-align:left;touch-action:none;cursor:grab;background:0 0;border:0;border-radius:0;flex:1;min-height:0;padding:3px 4px;overflow:hidden}.event-probability{float:right;background:#0002;border-radius:4px;margin-left:3px;padding:1px 3px;font-size:.7rem;font-weight:700}.event-move ha-icon,.event-move ha-state-icon{vertical-align:middle}.event-name{text-overflow:ellipsis;white-space:nowrap;vertical-align:middle;max-width:calc(100% - 20px);font-weight:600;display:inline-block;overflow:hidden}.event-resize{color:inherit;cursor:ns-resize;touch-action:none;background:#0003;border:0;border-radius:0;height:10px;min-height:10px;padding:0;line-height:10px}@media (any-pointer:coarse){.calendar-touch-toggle{display:inline-block}.calendar-scroll:not(.touch-editing) .event-move,.calendar-scroll:not(.touch-editing) .event-resize{touch-action:auto}}.preview{border:1px solid var(--divider-color,#888);border-radius:8px;max-height:min(60vh,560px);overflow:auto}.preview-table{border-collapse:collapse;table-layout:fixed;text-align:left;width:100%}.preview-table th{z-index:1;background:var(--secondary-background-color);color:var(--secondary-text-color);font-size:.85rem;position:sticky;top:0}.preview-table th,.preview-table td{vertical-align:top;border-bottom:1px solid var(--divider-color,#888);overflow-wrap:anywhere;padding:12px}.preview-table tr:last-child td{border-bottom:0}.preview-table th:first-child{width:29%}.preview-table th:nth-child(2),.preview-table th:nth-child(3){width:19%}.preview-profile{color:var(--secondary-text-color);margin-top:4px;font-size:.85rem;display:block}.preview-time-value{align-items:flex-start;gap:7px;display:flex}.preview-status-content{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.preview-time-value svg,.preview-status svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;flex:0 0 18px;width:18px;height:18px}.preview-time-value svg{color:var(--secondary-text-color)}.preview-status-heading,.preview-reason{display:inline-flex}.preview-status-heading svg,.preview-reason svg{color:color-mix(in srgb, var(--warning-color,#a15c00) 55%, var(--primary-text-color) 45%)}.preview-status-heading.is-selected svg{color:color-mix(in srgb, var(--success-color,#2e7d32) 55%, var(--primary-text-color) 45%)}.preview-info{width:44px;height:44px;color:color-mix(in srgb, var(--primary-color) 55%, var(--primary-text-color) 45%);background:0 0;border:0;border-radius:50%;justify-content:center;align-items:center;padding:0;display:inline-flex}.preview-info:hover{background:var(--secondary-background-color)}.preview-details{width:min(440px,100vw - 24px)}.preview-details-reasons{line-height:1.6}.preview-mobile-label{display:none}@media (width<=700px){.preview{border:0;max-height:65vh}.preview-table,.preview-table tbody,.preview-table tr,.preview-table td{display:block}.preview-table thead{clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.preview-table tr{border:1px solid var(--divider-color,#888);border-radius:8px;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:10px;padding:14px;display:grid}.preview-table td{border:0;min-width:0;padding:0}.preview-device,.preview-status{grid-column:1/-1}.preview-mobile-label{color:var(--secondary-text-color);margin-bottom:4px;font-size:.8rem;display:block}}@media (width<=600px){main{padding:10px}section{padding:12px}header{padding:10px}.panel-tabs{width:100%}.panel-tabs button{flex:1;padding:10px 6px;font-size:.85rem}.dashboard{padding:0}.dashboard-hero{padding:20px}.dashboard-cards{grid-template-columns:1fr;padding:12px}}@media (width<=420px){header{flex-wrap:wrap}header .primary{flex:100%}}", m1 = new URL("icon.png", import.meta.url).href, h1 = class extends Ne {
	static properties = {
		hass: { attribute: !1 },
		narrow: { type: Boolean }
	};
	static styles = a(p1);
	state = /* @__PURE__ */ Zn({
		hass: null,
		narrow: !1
	});
	app = null;
	i18n = d1();
	connectedCallback() {
		super.connectedCallback(), this.updateComplete.then(() => {
			if (this.isConnected && !this.app) {
				let e = this.renderRoot.querySelector("#app");
				if (!e) throw Error("CASPER panel container is missing");
				this.app = Ys(c1, {
					state: this.state,
					iconUrl: m1
				}), this.app.use(this.i18n), this.app.mount(e);
			}
		});
	}
	disconnectedCallback() {
		this.app?.unmount(), this.app = null, super.disconnectedCallback();
	}
	willUpdate() {
		this.state.hass = this.hass ?? null, this.state.narrow = !!this.narrow, this.i18n.global.locale.value = f1(this.hass?.language ?? "en");
	}
	render() {
		return he`<div id="app"></div>`;
	}
};
customElements.define("casper-panel", h1);
