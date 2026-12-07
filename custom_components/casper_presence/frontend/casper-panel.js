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
}, b = (e, t) => !c(e, t), ee = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	useDefault: !1,
	hasChanged: b
};
Symbol.metadata ??= Symbol("metadata"), m.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var x = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ee) {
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
		return this.elementProperties.get(e) ?? ee;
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
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[v("elementProperties")] = /* @__PURE__ */ new Map(), x[v("finalized")] = /* @__PURE__ */ new Map(), _?.({ ReactiveElement: x }), (m.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var S = globalThis, te = (e) => e, ne = S.trustedTypes, re = ne ? ne.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ie = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, ae = "?" + C, oe = `<${ae}>`, w = document, se = () => w.createComment(""), ce = (e) => e === null || typeof e != "object" && typeof e != "function", le = Array.isArray, ue = (e) => le(e) || typeof e?.[Symbol.iterator] == "function", de = "[ 	\n\f\r]", fe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, pe = /-->/g, me = />/g, he = RegExp(`>|${de}(?:([^\\s"'>=/]+)(${de}*=${de}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ge = /'/g, _e = /"/g, ve = /^(?:script|style|textarea|title)$/i, ye = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), be = Symbol.for("lit-noChange"), T = Symbol.for("lit-nothing"), xe = /* @__PURE__ */ new WeakMap(), Se = w.createTreeWalker(w, 129);
function Ce(e, t) {
	if (!le(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return re === void 0 ? t : re.createHTML(t);
}
var we = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = fe;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === fe ? c[1] === "!--" ? o = pe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = he) : (ve.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = he) : o = me : o === he ? c[0] === ">" ? (o = i ?? fe, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? he : c[3] === "\"" ? _e : ge) : o === _e || o === ge ? o = he : o === pe || o === me ? o = fe : (o = he, i = void 0);
		let d = o === he && e[t + 1].startsWith("/>") ? " " : "";
		a += o === fe ? n + oe : l >= 0 ? (r.push(s), n.slice(0, l) + ie + n.slice(l) + C + d) : n + C + (l === -2 ? t : d);
	}
	return [Ce(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Te = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = we(t, n);
		if (this.el = e.createElement(l, r), Se.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = Se.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ie)) {
					let t = u[o++], n = i.getAttribute(e).split(C), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Ae : r[1] === "?" ? je : r[1] === "@" ? Me : ke
					}), i.removeAttribute(e);
				} else e.startsWith(C) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ve.test(i.tagName)) {
					let e = i.textContent.split(C), t = e.length - 1;
					if (t > 0) {
						i.textContent = ne ? ne.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], se()), Se.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], se());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ae) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(C, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += C.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = w.createElement("template");
		return n.innerHTML = e, n;
	}
};
function Ee(e, t, n = e, r) {
	if (t === be) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ce(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = Ee(e, i._$AS(e, t.values), i, r)), t;
}
var De = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? w).importNode(t, !0);
		Se.currentNode = r;
		let i = Se.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new Oe(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ne(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = Se.nextNode(), a++);
		}
		return Se.currentNode = w, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, Oe = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = T, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = Ee(this, e, t), ce(e) ? e === T || e == null || e === "" ? (this._$AH !== T && this._$AR(), this._$AH = T) : e !== this._$AH && e !== be && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ue(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== T && ce(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Te.createElement(Ce(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new De(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = xe.get(e.strings);
		return t === void 0 && xe.set(e.strings, t = new Te(e)), t;
	}
	k(t) {
		le(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(se()), this.O(se()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = te(e).nextSibling;
			te(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, ke = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = T, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = T;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = Ee(this, e, t, 0), a = !ce(e) || e !== this._$AH && e !== be, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = Ee(this, r[n + o], t, o), s === be && (s = this._$AH[o]), a ||= !ce(s) || s !== this._$AH[o], s === T ? e = T : e !== T && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === T ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Ae = class extends ke {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === T ? void 0 : e;
	}
}, je = class extends ke {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== T);
	}
}, Me = class extends ke {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = Ee(this, e, t, 0) ?? T) === be) return;
		let n = this._$AH, r = e === T && n !== T || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== T && (n === T || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Ne = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		Ee(this, e);
	}
};
(0, S.litHtmlPolyfillSupport)?.(Te, Oe), (S.litHtmlVersions ??= []).push("3.3.3");
var Pe = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new Oe(t.insertBefore(se(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Fe = globalThis, Ie = class extends x {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Pe(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return be;
	}
};
Ie._$litElement$ = !0, Ie.finalized = !0, Fe.litElementHydrateSupport?.({ LitElement: Ie }), (0, Fe.litElementPolyfillSupport)?.({ LitElement: Ie }), (Fe.litElementVersions ??= []).push("4.2.2");
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Le(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var E = {}, Re = [], ze = () => {}, Be = () => !1, Ve = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), He = (e) => e.startsWith("onUpdate:"), Ue = Object.assign, We = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, Ge = Object.prototype.hasOwnProperty, D = (e, t) => Ge.call(e, t), O = Array.isArray, Ke = (e) => $e(e) === "[object Map]", qe = (e) => $e(e) === "[object Set]", Je = (e) => $e(e) === "[object Date]", k = (e) => typeof e == "function", Ye = (e) => typeof e == "string", Xe = (e) => typeof e == "symbol", A = (e) => typeof e == "object" && !!e, Ze = (e) => (A(e) || k(e)) && k(e.then) && k(e.catch), Qe = Object.prototype.toString, $e = (e) => Qe.call(e), et = (e) => $e(e).slice(8, -1), tt = (e) => $e(e) === "[object Object]", nt = (e) => Ye(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, rt = /* @__PURE__ */ Le(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), it = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, at = /-\w/g, ot = /* @__PURE__ */ it((e) => e.replace(at, (e) => e.slice(1).toUpperCase())), st = /\B([A-Z])/g, ct = /* @__PURE__ */ it((e) => e.replace(st, "-$1").toLowerCase()), lt = /* @__PURE__ */ it((e) => e.charAt(0).toUpperCase() + e.slice(1)), ut = /* @__PURE__ */ it((e) => e ? `on${lt(e)}` : ""), dt = (e, t) => !Object.is(e, t), ft = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, pt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, mt = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ht, gt = () => ht ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function _t(e) {
	if (O(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = Ye(r) ? xt(r) : _t(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (Ye(e) || A(e)) return e;
}
var vt = /;(?![^(]*\))/g, yt = /:([^]+)/, bt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function xt(e) {
	let t = {};
	return e.replace(bt, (e) => e.startsWith("/*") ? "" : e).split(vt).forEach((e) => {
		if (e) {
			let n = e.split(yt);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function St(e) {
	let t = "";
	if (Ye(e)) t = e;
	else if (O(e)) for (let n = 0; n < e.length; n++) {
		let r = St(e[n]);
		r && (t += r + " ");
	}
	else if (A(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Ct = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", wt = /* @__PURE__ */ Le(Ct);
Ct + "";
function Tt(e) {
	return !!e || e === "";
}
function Et(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = At(e[i], t[i], n);
	return r;
}
function Dt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && At(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Ot(e, t, n) {
	let r = Ke(e), i = Ke(t);
	if (r || i || (r = qe(e), i = qe(t), r || i)) return r && i ? Dt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !At(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function kt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function At(e, t, n) {
	if (e === t) return !0;
	let r = Je(e), i = Je(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Xe(e), i = Xe(t), r || i ? e === t : (r = O(e), i = O(t), r || i ? r && i ? kt(e, t, n, Et) : !1 : (r = A(e), i = A(t), r || i ? !r || !i ? !1 : kt(e, t, n, Ot) : String(e) === String(t))));
}
var jt = (e) => !!(e && e.__v_isRef === !0), j = (e) => Ye(e) ? e : e == null ? "" : O(e) || A(e) && (e.toString === Qe || !k(e.toString)) ? jt(e) ? j(e.value) : JSON.stringify(e, Mt, 2) : String(e), Mt = (e, t) => jt(t) ? Mt(e, t.value) : Ke(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Nt(t, r) + " =>"] = n, e), {}) } : qe(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Nt(e)) } : Xe(t) ? Nt(t) : A(t) && !O(t) && !tt(t) ? String(t) : t, Nt = (e, t = "") => Xe(e) ? `Symbol(${e.description ?? t})` : e, Pt, Ft = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && Pt && (Pt.active ? (this.parent = Pt, this.index = (Pt.scopes || (Pt.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = Pt;
			try {
				return Pt = this, e();
			} finally {
				Pt = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Pt, Pt = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (Pt === this) Pt = this.prevScope;
			else {
				let e = Pt;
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
function It(e) {
	return new Ft(e);
}
function Lt() {
	return Pt;
}
function Rt(e, t = !1) {
	Pt && (Pt.active ? Pt.cleanups.push(e) : e());
}
var M, zt = /* @__PURE__ */ new WeakSet(), Bt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Pt && (Pt.active ? Pt.effects.push(this) : this.flags &= -2);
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
		let e = M, t = $t;
		M = this, $t = !0;
		try {
			return this.fn();
		} finally {
			Jt(this), M = e, $t = t, this.flags &= -3;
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
	let t = e.dep, n = M, r = $t;
	M = e, $t = !0;
	try {
		qt(e);
		let n = e.fn(e._value);
		(t.version === 0 || dt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		M = n, $t = r, Jt(e), e.flags &= -3;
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
		let e = M;
		M = void 0;
		try {
			t();
		} finally {
			M = e;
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
		if (!M || !$t || M === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== M) t = this.activeLink = new on(M, this), M.deps ? (t.prevDep = M.depsTail, M.depsTail.nextDep = t, M.depsTail = t) : M.deps = M.depsTail = t, cn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = M.depsTail, t.nextDep = void 0, M.depsTail.nextDep = t, M.depsTail = t, M.deps === t && (M.deps = e);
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
	if ($t && M) {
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
		let i = O(e), a = i && nt(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === fn || !Xe(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(fn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(un)), Ke(e) && s(o.get(dn)));
				break;
			case "delete":
				i || (s(o.get(un)), Ke(e) && s(o.get(dn)));
				break;
			case "set": Ke(e) && s(o.get(un));
		}
	}
	Kt();
}
function hn(e) {
	let t = /* @__PURE__ */ N(e);
	return t === e || (pn(t, "iterate", fn), /* @__PURE__ */ tr(e)) ? t : /* @__PURE__ */ er(e) ? /* @__PURE__ */ $n(e) ? t.map((e) => ar(ir(e))) : t.map(ar) : t.map(ir);
}
function gn(e) {
	return pn(e = /* @__PURE__ */ N(e), "iterate", fn), e;
}
function _n(e, t) {
	return /* @__PURE__ */ er(e) ? ar(/* @__PURE__ */ $n(e) ? ir(t) : t) : ir(t);
}
var vn = {
	__proto__: null,
	[Symbol.iterator]() {
		return yn(this, Symbol.iterator, (e) => _n(this, e));
	},
	concat(...e) {
		return hn(this).concat(...e.map((e) => O(e) ? hn(e) : e));
	},
	entries() {
		return yn(this, "entries", (e) => (e[1] = _n(this, e[1]), e));
	},
	every(e, t) {
		return Sn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Sn(this, "filter", e, t, (e) => e.map((e) => _n(this, e)), arguments);
	},
	find(e, t) {
		return Sn(this, "find", e, t, (e) => _n(this, e), arguments);
	},
	findIndex(e, t) {
		return Sn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Sn(this, "findLast", e, t, (e) => _n(this, e), arguments);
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
		return hn(this).join(e);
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
		return hn(this).toReversed();
	},
	toSorted(e) {
		return hn(this).toSorted(e);
	},
	toSpliced(...e) {
		return hn(this).toSpliced(...e);
	},
	unshift(...e) {
		return Tn(this, "unshift", e);
	},
	values() {
		return yn(this, "values", (e) => _n(this, e));
	}
};
function yn(e, t, n) {
	let r = gn(e), i = r[t], a = i.call(r);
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
	let o = gn(e), s = o !== e && !/* @__PURE__ */ tr(e), c = o[t];
	if (c !== xn[t]) {
		let t = c.apply(e, a);
		return s ? ir(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, _n(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Cn(e, t, n, r) {
	let i = gn(e), a = i !== e && !/* @__PURE__ */ tr(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = _n(e, t)), n.call(this, t, _n(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? _n(e, c) : c;
}
function wn(e, t, n) {
	let r = /* @__PURE__ */ N(e);
	pn(r, "iterate", fn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ nr(n[0]) ? (n[0] = /* @__PURE__ */ N(n[0]), r[t](...n)) : i;
}
function Tn(e, t, n = []) {
	tn(), Gt();
	let r = (/* @__PURE__ */ N(e))[t].apply(e, n);
	return Kt(), nn(), r;
}
var En = /* @__PURE__ */ Le("__proto__,__v_isRef,__isVue"), Dn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Xe));
function On(e) {
	Xe(e) || (e = String(e));
	let t = /* @__PURE__ */ N(this);
	return pn(t, "has", e), t.hasOwnProperty(e);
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
		let a = O(e);
		if (!r) {
			let e;
			if (a && (e = vn[t])) return e;
			if (t === "hasOwnProperty") return On;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ or(e) ? e : n);
		if ((Xe(t) ? Dn.has(t) : En(t)) || (r || pn(e, "get", t), i)) return o;
		if (/* @__PURE__ */ or(o)) {
			let e = a && nt(t) ? o : o.value;
			return r && A(e) ? /* @__PURE__ */ Zn(e) : e;
		}
		return A(o) ? r ? /* @__PURE__ */ Zn(o) : /* @__PURE__ */ Yn(o) : o;
	}
}, An = class extends kn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = O(e) && nt(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ er(i);
			if (!/* @__PURE__ */ tr(n) && !/* @__PURE__ */ er(n) && (i = /* @__PURE__ */ N(i), n = /* @__PURE__ */ N(n)), !a && /* @__PURE__ */ or(i) && !/* @__PURE__ */ or(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : D(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ or(e) ? e : r);
		return e === /* @__PURE__ */ N(r) && s && (o ? dt(n, i) && mn(e, "set", t, n, i) : mn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = D(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && mn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Xe(t) && Dn.has(t) || pn(e, "has", t), n;
	}
	ownKeys(e) {
		return pn(e, "iterate", O(e) ? "length" : un), Reflect.ownKeys(e);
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
		let i = this.__v_raw, a = /* @__PURE__ */ N(i), o = Ke(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Fn : t ? ar : ir;
		return !t && pn(a, "iterate", c ? dn : un), Ue(Object.create(l), { next() {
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
			let r = this.__v_raw, i = /* @__PURE__ */ N(r), a = /* @__PURE__ */ N(n);
			e || (dt(n, a) && pn(i, "get", n), pn(i, "get", a));
			let { has: o } = In(i), s = t ? Fn : e ? ar : ir;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && pn(/* @__PURE__ */ N(t), "iterate", un), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ N(n), i = /* @__PURE__ */ N(t);
			return e || (dt(t, i) && pn(r, "has", t), pn(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ N(a), s = t ? Fn : e ? ar : ir;
			return !e && pn(o, "iterate", un), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return Ue(n, e ? {
		add: Rn("add"),
		set: Rn("set"),
		delete: Rn("delete"),
		clear: Rn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ N(this), r = In(n), i = /* @__PURE__ */ N(e), a = !t && !/* @__PURE__ */ tr(e) && !/* @__PURE__ */ er(e) ? i : e;
			return r.has.call(n, a) || dt(e, a) && r.has.call(n, e) || dt(i, a) && r.has.call(n, i) || (n.add(a), mn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ tr(n) || /* @__PURE__ */ er(n) || (n = /* @__PURE__ */ N(n));
			let r = /* @__PURE__ */ N(this), { has: i, get: a } = In(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ N(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? dt(n, s) && mn(r, "set", e, n, s) : mn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ N(this), { has: n, get: r } = In(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ N(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && mn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ N(this), t = e.size !== 0, n = e.clear();
			return t && mn(e, "clear", void 0, void 0, void 0), n;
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
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(D(n, i) && i in r ? n : r, i, a);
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
	if (!A(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Jn(et(e));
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
function N(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ N(t) : e;
}
function rr(e) {
	return !D(e, "__v_skip") && Object.isExtensible(e) && pt(e, "__v_skip", !0), e;
}
var ir = (e) => A(e) ? /* @__PURE__ */ Yn(e) : e, ar = (e) => A(e) ? /* @__PURE__ */ Zn(e) : e;
// @__NO_SIDE_EFFECTS__
function or(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function P(e) {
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
		this.dep = new sn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ N(e), this._value = t ? e : ir(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ tr(e) || /* @__PURE__ */ er(e);
		e = n ? e : /* @__PURE__ */ N(e), dt(e, t) && (this._rawValue = e, this._value = n ? e : ir(e), this.dep.trigger());
	}
};
function F(e) {
	return /* @__PURE__ */ or(e) ? e.value : e;
}
var ur = {
	get: (e, t, n) => t === "__v_raw" ? e : F(Reflect.get(e, t, n)),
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
function pr(e) {
	return new fr(e);
}
var mr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new sn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = an - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && M !== this) return Wt(this, !0), !0;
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
function hr(e, t, n = !1) {
	let r, i;
	return k(e) ? r = e : (r = e.get, i = e.set), new mr(r, i, n);
}
var gr = {}, _r = /* @__PURE__ */ new WeakMap(), vr = void 0;
function yr(e, t = !1, n = vr) {
	if (n) {
		let t = _r.get(n);
		t || _r.set(n, t = []), t.push(e);
	}
}
function br(e, t, n = E) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ tr(e) || i === !1 || i === 0 ? xr(e, 1) : xr(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ or(e) ? (d = () => e.value, m = /* @__PURE__ */ tr(e)) : /* @__PURE__ */ $n(e) ? (d = () => l(e), m = !0) : O(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ $n(e) || /* @__PURE__ */ tr(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ or(e)) return e.value;
		if (/* @__PURE__ */ $n(e)) return l(e);
		if (k(e)) return c ? c(e, 2) : e();
	})) : d = k(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			tn();
			try {
				f();
			} finally {
				nn();
			}
		}
		let t = vr;
		vr = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			vr = t;
		}
	} : ze, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => xr(e(), t);
	}
	let g = Lt(), _ = () => {
		u.stop(), g && g.active && We(g.effects, u);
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
	let v = h ? Array(e.length).fill(gr) : gr, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => dt(e, v[t])) : dt(n, v))) {
					let e = vr;
					tn();
					try {
						f && f(), vr = u;
						let e = [
							n,
							v === gr ? void 0 : h && v[0] === gr ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						vr = e, nn();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new Bt(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => yr(e, !1, u), f = u.onStop = () => {
		let e = _r.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			_r.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function xr(e, t = 1e400, n) {
	if (t <= 0 || !A(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ or(e)) xr(e.value, t, n);
	else if (O(e)) for (let r = 0; r < e.length; r++) xr(e[r], t, n);
	else if (qe(e) || Ke(e)) e.forEach((e) => {
		xr(e, t, n);
	});
	else if (tt(e)) {
		for (let r in e) xr(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && xr(e[r], t, n);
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
	if (k(e)) {
		let i = Sr(e, t, n, r);
		return i && Ze(i) && i.catch((e) => {
			wr(e, t, n, void 0, !0);
		}), i;
	}
	if (O(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Cr(e[a], t, n, r));
		return i;
	}
}
function wr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || E;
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
			tn(), Sr(o, null, 10, [
				e,
				a,
				s
			]), nn();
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
	if (!O(e)) kr && e.id === -1 ? kr.splice(Ar + 1, 0, e) : e.flags & 1 || (Or.push(e), e.flags |= 1);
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
function I(e, t = Wr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && po(-1);
		let i = Kr(t), a = co.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = co.length; e > a; e--) uo();
			Kr(i), r._d && po(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function qr(e, t, n, r) {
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = Ue({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (tn(), Cr(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), nn());
	}
}
function Jr(e, t) {
	if (Mo) {
		let n = Mo.provides, r = Mo.parent && Mo.parent.provides;
		r === n && (n = Mo.provides = Object.create(r)), n[e] = t;
	}
}
function Yr(e, t, n = !1) {
	let r = No();
	if (r || fa) {
		let i = fa ? fa._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && k(t) ? t.call(r && r.proxy) : t;
	}
}
var Xr = /* @__PURE__ */ Symbol.for("v-scx"), Zr = () => Yr(Xr);
function Qr(e, t) {
	return ei(e, null, { flush: "sync" });
}
function $r(e, t, n) {
	return ei(e, t, n);
}
function ei(e, t, n = E) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = Ue({}, n), c = t && r || !t && a !== "post", l;
	if (zo) {
		if (a === "sync") {
			let e = Zr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = ze, e.resume = ze, e.pause = ze, e;
		}
	}
	let u = Mo;
	s.call = (e, t, n) => Cr(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, Ga(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Fr(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = br(e, t, s);
	return zo && (l ? l.push(f) : c && f()), f;
}
function ti(e, t, n) {
	let r = this.proxy, i = Ye(e) ? e.includes(".") ? ni(r, e) : () => r[e] : e.bind(r, r), a;
	k(t) ? a = t : (a = t.handler, n = t);
	let o = Io(this), s = ei(i, a.bind(r), n);
	return o(), s;
}
function ni(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var ri = /* @__PURE__ */ Symbol("_vte"), ii = (e) => e.__isTeleport, ai = /* @__PURE__ */ Symbol("_leaveCb");
function oi(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== oo) {
			t = n;
			break;
		}
	}
	return t;
}
function si(e) {
	if (!_i(e)) return ii(e.type) && e.children ? oi(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && k(n.default)) return n.default();
	}
}
function ci(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		ci(ii(n.type) && si(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && ci(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === L && O(e.children)) {
		let n = ba(e.children, !1);
		n && ci(n, t);
	}
}
function li(e) {
	if (e.component) return li(e.component.subTree);
	if (e.type === L) {
		let t = O(e.children) && ba(e.children, !1);
		return t ? li(t) : void 0;
	}
	if (e.type !== oo) return e;
}
// @__NO_SIDE_EFFECTS__
function ui(e, t) {
	return k(e) ? /* @__PURE__ */ Ue({ name: e.name }, t, { setup: e }) : e;
}
function di(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function fi(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var pi = /* @__PURE__ */ new WeakMap();
function mi(e, t, n, r, i = !1) {
	if (O(e)) {
		e.forEach((e, a) => mi(e, t && (O(t) ? t[a] : t), n, r, i));
		return;
	}
	if (gi(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && mi(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? qo(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === E ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ N(d), p = d === E ? Be : (e) => !fi(u, e) && D(f, e), m = (e, t) => !(t && fi(u, t));
	if (l != null && l !== c) {
		if (hi(t), Ye(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ or(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (k(c)) Sr(c, s, 12, [o, u]);
	else {
		let t = Ye(c), r = /* @__PURE__ */ or(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) O(n) && We(n, a);
					else if (O(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), pi.delete(e);
				};
				t.id = -1, pi.set(e, t), Ga(t, n);
			} else hi(e), s();
		}
	}
}
function hi(e) {
	let t = pi.get(e);
	t && (t.flags |= 8, pi.delete(e));
}
gt().requestIdleCallback, gt().cancelIdleCallback;
var gi = (e) => !!e.type.__asyncLoader, _i = (e) => e.type.__isKeepAlive;
function vi(e, t) {
	bi(e, "a", t);
}
function yi(e, t) {
	bi(e, "da", t);
}
function bi(e, t, n = Mo) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Si(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) _i(e.parent.vnode) && xi(r, t, n, e), e = e.parent;
	}
}
function xi(e, t, n, r) {
	let i = Si(t, e, r, !0), a = Si("um", () => We(r[t], i), n);
	a.flags = 16;
}
function Si(e, t, n = Mo, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			tn();
			let i = Io(n), a = Cr(t, n, e, r);
			return i(), nn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Ci = (e) => (t, n = Mo) => {
	zo && e !== "sp" || Si(e, (...e) => t(...e), n);
}, wi = Ci("bm"), Ti = Ci("m"), Ei = Ci("bu"), Di = Ci("u"), Oi = Ci("bum"), ki = Ci("um"), Ai = Ci("sp"), ji = Ci("rtg"), Mi = Ci("rtc");
function Ni(e, t = Mo) {
	Si("ec", e, t);
}
var Pi = "components";
function Fi(e, t) {
	return Li(Pi, e, !0, t) || e;
}
var Ii = /* @__PURE__ */ Symbol.for("v-ndc");
function Li(e, t, n = !0, r = !1) {
	let i = Wr || Mo;
	if (i) {
		let n = i.type;
		if (e === Pi) {
			let e = Jo(n, !1);
			if (e && (e === t || e === ot(t) || e === lt(ot(t)))) return n;
		}
		let a = Ri(i[e] || n[e], t) || Ri(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Ri(e, t) {
	return e && (e[t] || e[ot(t)] || e[lt(ot(t))]);
}
function zi(e, t, n, r) {
	let i, a = n && n[r], o = O(e);
	if (o || Ye(e)) {
		let n = o && /* @__PURE__ */ $n(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ tr(e), s = /* @__PURE__ */ er(e), e = gn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? ar(ir(e[n])) : ir(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (A(e)) {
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
function Bi(e, t, n, r, i, a) {
	if (n ??= {}, Wr.ce || Wr.parent && gi(Wr.parent) && Wr.parent.ce) {
		let e = a != null && n.key == null ? Ue({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), R(), ho(L, null, [V("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let s = co.length;
	R();
	let c;
	try {
		let i = o && Vi(o(n)), s = n.key || a || i && i.key;
		c = ho(L, { key: (s && !Xe(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = co.length; e > s; e--) uo();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
}
function Vi(e) {
	return e.some((e) => !go(e) || !(e.type === oo || e.type === L && !Vi(e.children))) ? e : null;
}
var Hi = (e) => e ? Ro(e) ? qo(e) : Hi(e.parent) : null, Ui = /* @__PURE__ */ Ue(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Hi(e.parent),
	$root: (e) => Hi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => $i(e),
	$forceUpdate: (e) => e.f ||= () => {
		Fr(e.update);
	},
	$nextTick: (e) => e.n ||= Nr.bind(e.proxy),
	$watch: (e) => ti.bind(e)
}), Wi = (e, t) => e !== E && !e.__isScriptSetup && D(e, t), Gi = {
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
			else if (Wi(r, t)) return o[t] = 1, r[t];
			else if (i !== E && D(i, t)) return o[t] = 2, i[t];
			else if (D(a, t)) return o[t] = 3, a[t];
			else if (n !== E && D(n, t)) return o[t] = 4, n[t];
			else Ji && (o[t] = 0);
		}
		let l = Ui[t], u, d;
		if (l) return t === "$attrs" && pn(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== E && D(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, D(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Wi(i, t) ? (i[t] = n, !0) : r !== E && D(r, t) ? (r[t] = n, !0) : D(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== E && s[0] !== "$" && D(e, s) || Wi(t, s) || D(a, s) || D(r, s) || D(Ui, s) || D(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? D(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Ki(e) {
	return O(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function qi(e, t) {
	return !e || !t ? e || t : O(e) && O(t) ? e.concat(t) : Ue({}, Ki(e), Ki(t));
}
var Ji = !0;
function Yi(e) {
	let t = $i(e), n = e.proxy, r = e.ctx;
	Ji = !1, t.beforeCreate && Zi(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: ee, renderTracked: x, renderTriggered: S, errorCaptured: te, serverPrefetch: ne, expose: re, inheritAttrs: ie, components: C, directives: ae, filters: oe } = t;
	if (l && Xi(l, r, null), o) for (let e in o) {
		let t = o[e];
		k(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		A(t) && (e.data = /* @__PURE__ */ Yn(t));
	}
	if (Ji = !0, a) for (let e in a) {
		let t = a[e], i = W({
			get: k(t) ? t.bind(n, n) : k(t.get) ? t.get.bind(n, n) : ze,
			set: !k(t) && k(t.set) ? t.set.bind(n) : ze
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) Qi(s[e], r, n, e);
	if (c) {
		let e = k(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Jr(t, e[t]);
		});
	}
	u && Zi(u, e, "c");
	function w(e, t) {
		O(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (w(wi, d), w(Ti, f), w(Ei, p), w(Di, m), w(vi, h), w(yi, g), w(Ni, te), w(Mi, x), w(ji, S), w(Oi, v), w(ki, b), w(Ai, ne), O(re)) {
		if (re.length) {
			let t = e.exposed ||= {};
			re.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	ee && e.render === ze && (e.render = ee), ie != null && (e.inheritAttrs = ie), C && (e.components = C), ae && (e.directives = ae), ne && di(e);
}
function Xi(e, t, n = ze) {
	O(e) && (e = ia(e));
	for (let n in e) {
		let r = e[n], i;
		i = A(r) ? "default" in r ? Yr(r.from || n, r.default, !0) : Yr(r.from || n) : Yr(r), /* @__PURE__ */ or(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Zi(e, t, n) {
	Cr(O(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Qi(e, t, n, r) {
	let i = r.includes(".") ? ni(n, r) : () => n[r];
	if (Ye(e)) {
		let n = t[e];
		k(n) && $r(i, n);
	} else if (k(e)) $r(i, e.bind(n));
	else if (A(e)) {
		if (O(e)) e.forEach((e) => Qi(e, t, n, r));
		else {
			let r = k(e.handler) ? e.handler.bind(n) : t[e.handler];
			k(r) && $r(i, r, e);
		}
	}
}
function $i(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ea(c, e, o, !0)), ea(c, t, o)), A(t) && a.set(t, c), c;
}
function ea(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ea(e, a, n, !0), i && i.forEach((t) => ea(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ta[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ta = {
	data: na,
	props: sa,
	emits: sa,
	methods: oa,
	computed: oa,
	beforeCreate: aa,
	created: aa,
	beforeMount: aa,
	mounted: aa,
	beforeUpdate: aa,
	updated: aa,
	beforeDestroy: aa,
	beforeUnmount: aa,
	destroyed: aa,
	unmounted: aa,
	activated: aa,
	deactivated: aa,
	errorCaptured: aa,
	serverPrefetch: aa,
	components: oa,
	directives: oa,
	watch: ca,
	provide: na,
	inject: ra
};
function na(e, t) {
	return t ? e ? function() {
		return Ue(k(e) ? e.call(this, this) : e, k(t) ? t.call(this, this) : t);
	} : t : e;
}
function ra(e, t) {
	return oa(ia(e), ia(t));
}
function ia(e) {
	if (O(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function aa(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function oa(e, t) {
	return e ? Ue(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function sa(e, t) {
	return e ? O(e) && O(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ue(/* @__PURE__ */ Object.create(null), Ki(e), Ki(t ?? {})) : t;
}
function ca(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = Ue(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = aa(e[r], t[r]);
	return n;
}
function la() {
	return {
		app: null,
		config: {
			isNativeTag: Be,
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
var ua = 0;
function da(e, t) {
	return function(n, r = null) {
		k(n) || (n = Ue({}, n)), r != null && !A(r) && (r = null);
		let i = la(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: ua++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Zo,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && k(e.install) ? (a.add(e), e.install(c, ...t)) : k(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || V(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, qo(u.component);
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
				let t = fa;
				fa = c;
				try {
					return e();
				} finally {
					fa = t;
				}
			}
		};
		return c;
	};
}
var fa = null;
function pa(e, t, n = E) {
	let r = No(), i = ot(t), a = ct(t), o = ma(e, i), s = pr((o, s) => {
		let c, l = E, u;
		return Qr(() => {
			let t = e[i];
			dt(c, t) && (c = t, s());
		}), {
			get() {
				return o(), n.get ? n.get(c) : c;
			},
			set(e) {
				let o = n.set ? n.set(e) : e;
				if (!dt(o, c) && !(l !== E && dt(e, l))) return;
				let d = r.vnode.props, f = !!(d && (t in d || i in d || a in d) && (`onUpdate:${t}` in d || `onUpdate:${i}` in d || `onUpdate:${a}` in d));
				f || (c = e, s()), r.emit(`update:${t}`, o), dt(e, l) && (dt(e, o) && !dt(o, u) || f && l !== E && !dt(o, c)) && s(), l = e, u = o;
			}
		};
	});
	return s[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? o || E : s,
				done: !1
			} : { done: !0 };
		} };
	}, s;
}
var ma = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ot(t)}Modifiers`] || e[`${ct(t)}Modifiers`];
function ha(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || E, i = n, a = t.startsWith("update:"), o = a && ma(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => Ye(e) ? e.trim() : e)), o.number && (i = i.map(mt)));
	let s, c = r[s = ut(t)] || r[s = ut(ot(t))];
	!c && a && (c = r[s = ut(ct(t))]), c && Cr(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Cr(l, e, 6, i);
	}
}
var ga = /* @__PURE__ */ new WeakMap();
function _a(e, t, n = !1) {
	let r = n ? ga : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!k(e)) {
		let r = (e) => {
			let n = _a(e, t, !0);
			n && (s = !0, Ue(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (A(e) && r.set(e, null), null) : (O(a) ? a.forEach((e) => o[e] = null) : Ue(o, a), A(e) && r.set(e, o), o);
}
function va(e, t) {
	return !e || !Ve(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), D(e, t[0].toLowerCase() + t.slice(1)) || D(e, ct(t)) || D(e, t));
}
function ya(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Kr(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = Co(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = Co(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : xa(s);
		}
	} catch (t) {
		co.length = 0, wr(t, e, 1), _ = V(oo);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(He) && (v = Sa(v, a)), y = So(y, v, !1, !0));
	}
	return n.dirs && (y = So(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && ci(ii(y.type) && si(y) || y, n.transition), _ = y, Kr(g), _;
}
function ba(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (go(r)) {
			if (r.type !== oo || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var xa = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Ve(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Sa = (e, t) => {
	let n = {};
	for (let r in e) He(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Ca(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? wa(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Ta(o, r, n) && !va(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || wa(r, o, l) : !!o;
	return !1;
}
function wa(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!D(e, a) || Ta(t, e, a) && !va(n, a)) return !0;
	}
	return !1;
}
function Ta(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && A(r) && A(i) ? !At(r, i) : r !== i;
}
function Ea({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Da = {}, Oa = () => Object.create(Da), ka = (e) => Object.getPrototypeOf(e) === Da;
function Aa(e, t, n, r = !1) {
	let i = {}, a = Oa();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Ma(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Xn(i) : e.type.props ? i : a, e.attrs = a;
}
function ja(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ N(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (va(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (D(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = ot(o);
						i[t] = Na(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Ma(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (D(t, a) || (r = ct(a)) !== a && D(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Na(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && D(t, e) || (delete a[e], l = !0);
	}
	l && mn(e.attrs, "set", "");
}
function Ma(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (rt(c)) continue;
		let l = t[c], u;
		i && D(i, u = ot(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : va(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ N(n), r = s || E;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Na(i, t, s, r[s], e, !D(r, s));
		}
	}
	return o;
}
function Na(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = D(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && k(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Io(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ct(n)) && (r = !0));
	}
	return r;
}
var Pa = /* @__PURE__ */ new WeakMap();
function Fa(e, t, n = !1) {
	let r = n ? Pa : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!k(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Fa(e, t, !0);
			Ue(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return A(e) && r.set(e, Re), Re;
	if (O(a)) for (let e = 0; e < a.length; e++) {
		let t = ot(a[e]);
		Ia(t) && (o[t] = E);
	}
	else if (a) for (let e in a) {
		let t = ot(e);
		if (Ia(t)) {
			let n = a[e], r = o[t] = O(n) || k(n) ? { type: n } : Ue({}, n), i = r.type, c = !1, l = !0;
			if (O(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = k(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = k(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || D(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return A(e) && r.set(e, l), l;
}
function Ia(e) {
	return e[0] !== "$" && !rt(e);
}
var La = (e) => e === "_" || e === "_ctx" || e === "$stable", Ra = (e) => O(e) ? e.map(Co) : [Co(e)], za = (e, t, n) => {
	if (t._n) return t;
	let r = I((...e) => Ra(t(...e)), n);
	return r._c = !1, r;
}, Ba = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (La(n)) continue;
		let i = e[n];
		if (k(i)) t[n] = za(n, i, r);
		else if (i != null) {
			let e = Ra(i);
			t[n] = () => e;
		}
	}
}, Va = (e, t) => {
	let n = Ra(t);
	e.slots.default = () => n;
}, Ha = (e, t, n) => {
	for (let r in t) (n || !La(r)) && (e[r] = t[r]);
}, Ua = (e, t, n) => {
	let r = e.slots = Oa();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ha(r, t, n), n && pt(r, "_", e, !0)) : Ba(t, r);
	} else t && Va(e, t);
}, Wa = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = E;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Ha(i, t, n) : (a = !t.$stable, Ba(t, i)), o = t;
	} else t && (Va(e, t), o = { default: 1 });
	if (a) for (let e in i) !La(e) && o[e] == null && delete i[e];
}, Ga = io;
function Ka(e) {
	return qa(e);
}
function qa(e, t) {
	let n = gt();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = ze, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !_o(e, t) && (r = ve(e), pe(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Re && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case ao:
				g(e, t, n, r);
				break;
			case oo:
				_(e, t, n, r);
				break;
			case so:
				e ?? v(t, n, r, o);
				break;
			case L:
				C(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? ee(e, t, n, r, i, a, o, s, c) : d & 6 ? ae(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, be);
		}
		u != null && i ? mi(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && mi(e.ref, null, a, e, !0);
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
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) x(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ne(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, x = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && te(e.children, f, null, i, s, Ja(e, c), l, d), _ && qr(e, null, i, "created"), S(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !rt(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Do(p, i, e);
		}
		_ && qr(e, null, i, "beforeMount");
		let v = Xa(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[ro] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && Ga(() => {
			try {
				p && Do(p, i, e), v && g.enter(f), _ && qr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, S = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || no(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				S(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, te = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? wo(e[l]) : Co(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ne = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || E, m = t.props || E, h;
		if (n && Ya(n, !1), (h = m.onVnodeBeforeUpdate) && Do(h, n, t, e), f && qr(t, e, n, "beforeUpdate"), n && Ya(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? re(e.dynamicChildren, d, c, n, r, Ja(t, i), o) : s || le(e, t, c, null, n, r, Ja(t, i), o, !1), l > 0) {
			if (l & 16) ie(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && ie(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && Ga(() => {
			h && Do(h, n, t, e), f && qr(t, e, n, "updated");
		}, r);
	}, re = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || to(c), f = u && (c.type === L || !_o(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, ie = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== E) for (let o in t) !rt(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (rt(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, C = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), te(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (re(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Za(e, t, !0)) : le(e, t, n, f, a, o, c, l, u);
	}, ae = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : oe(t, n, r, i, a, o, c) : w(e, t, c);
	}, oe = (e, t, n, r, i, a, o) => {
		let s = e.component = jo(e, r, i);
		if (_i(e) && (s.ctx.renderer = be), Bo(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, se, o, a), !e.el) {
				let r = s.subTree = V(oo);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else se(s, e, t, n, i, a, o);
	}, w = (e, t, n) => {
		let r = t.component = e.component;
		if (Ca(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ce(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, se = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = $a(e);
					if (n) {
						t && (t.el = c.el, ce(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? Ga(t, i) : l());
							};
							t.flags = 48, Ga(t, i);
						});
						return;
					}
				}
				let u = t, f;
				Ya(e, !1), t ? (t.el = c.el, ce(e, t, o)) : t = c, n && ft(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Do(f, s, t, c), Ya(e, !0);
				let p = ya(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || to(m)), ve(m), e, i, a), t.el = p.el, u === null && Ea(e, p.el), r && Ga(r, i), (f = t.props && t.props.onVnodeUpdated) && Ga(() => Do(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = gi(t);
				if (Ya(e, !1), l && ft(l), !m && (o = c && c.onVnodeBeforeMount) && Do(o, d, t), Ya(e, !0), s && xe) {
					let t = () => {
						e.subTree = ya(e), xe(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ya(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Ga(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Ga(() => Do(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && gi(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Ga(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Bt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Fr(u), Ya(e, !0), l();
	}, ce = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ja(e, t.props, r, n), Wa(e, t.children, n), tn(), Rr(e), nn();
	}, le = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				de(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				ue(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && _e(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? de(l, f, n, r, i, a, o, s, c) : _e(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && te(f, n, r, i, a, o, s, c));
	}, ue = (e, t, n, r, i, a, o, s, c) => {
		e ||= Re, t ||= Re;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? wo(t[f]) : Co(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? _e(e, i, a, !0, !1, d) : te(t, n, r, i, a, o, s, c, d);
	}, de = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? wo(t[l]) : Co(t[l]);
			if (_o(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? wo(t[f]) : Co(t[f]);
			if (_o(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? wo(t[l]) : Co(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) pe(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? wo(t[l]) : Co(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, ee = 0, x = Array(y);
			for (l = 0; l < y; l++) x[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					pe(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (x[_ - m] === 0 && _o(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? pe(r, i, a, !0) : (x[u - m] = l + 1, u >= ee ? ee = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let S = b ? Qa(x) : Re;
			for (_ = S.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || to(f) : r;
				x[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== S[_] ? fe(d, n, p, 2) : _--);
			}
		}
	}, fe = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) fe(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, be);
		else if (c === L) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) fe(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === so) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[ai] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), Ga(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[ai];
					s._isLeaving && s[ai](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, pe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (tn(), mi(s, null, n, e, !0), nn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !gi(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Do(_, t, e), u & 6) ge(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && qr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, be, r) : l && !l.hasOnce && (a !== L || d > 0 && d & 64) ? _e(l, t, n, !1, !0) : (a === L && d & 384 || !i && u & 16) && _e(c, t, n), r && me(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Ga(() => {
			_ && Do(_, t, e), h && qr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, me = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === L;
		if (o && !a) {
			he(n, r);
			return;
		}
		if (t === so) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? li(e) : e, c = () => {
			o ? d(n) && he(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, he = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, ge = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		eo(c), eo(l), r && ft(r), i.stop(), a ? (a.flags |= 8, pe(o, e, t, n)) : o && (o.transition = e.vnode.transition, pe(o, e, t, n)), s && Ga(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, Ga(u, t);
	}, _e = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) pe(e[o], t, n, r, i);
	}, ve = (e) => {
		if (e.shapeFlag & 6) return ve(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[ri];
		return n ? f(n) : t;
	}, ye = (e, t, n) => {
		Vr(() => {
			e == null ? t._vnode && pe(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Ao());
	}, be = {
		p: h,
		um: pe,
		m: fe,
		r: me,
		mt: oe,
		mc: te,
		pc: le,
		pbc: re,
		n: ve,
		o: e
	}, T, xe;
	return t && ([T, xe] = t(be)), {
		render: ye,
		hydrate: T,
		createApp: da(ye, T)
	};
}
function Ja({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ya({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Xa(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Za(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (O(r) && O(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = wo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Za(t, a)), a.type === ao && (a.patchFlag === -1 && (a = i[e] = wo(a)), a.el = t.el), a.type === oo && !a.el && (a.el = t.el);
	}
}
function Qa(e) {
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
function $a(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : $a(t);
}
function eo(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function to(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return to(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? to(n.activeBranch) : null;
}
var no = (e) => e.__isSuspense, ro = /* @__PURE__ */ Symbol("_deferredEnter");
function io(e, t) {
	t && t.pendingBranch ? O(e) ? t.effects.push(...e) : t.effects.push(e) : Lr(e);
}
var L = /* @__PURE__ */ Symbol.for("v-fgt"), ao = /* @__PURE__ */ Symbol.for("v-txt"), oo = /* @__PURE__ */ Symbol.for("v-cmt"), so = /* @__PURE__ */ Symbol.for("v-stc"), co = [], lo = null;
function R(e = !1) {
	co.push(lo = e ? null : []);
}
function uo() {
	co.pop(), lo = co[co.length - 1] || null;
}
var fo = 1;
function po(e, t = !1) {
	fo += e, e < 0 && lo && t && (lo.hasOnce = !0);
}
function mo(e) {
	return e.dynamicChildren = fo > 0 ? lo || Re : null, uo(), fo > 0 && lo && lo.push(e), e;
}
function z(e, t, n, r, i, a) {
	return mo(B(e, t, n, r, i, a, !0));
}
function ho(e, t, n, r, i) {
	return mo(V(e, t, n, r, i, !0));
}
function go(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function _o(e, t) {
	return e.type === t.type && e.key === t.key;
}
var vo = ({ key: e }) => e ?? null, yo = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : Ye(e) || /* @__PURE__ */ or(e) || k(e) ? {
	i: Wr,
	r: e,
	k: t,
	f: !!n
} : e);
function B(e, t = null, n = null, r = 0, i = null, a = e === L ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && vo(t),
		ref: t && yo(t),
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
	return s ? (To(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= Ye(n) ? 8 : 16), fo > 0 && !o && lo && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && lo.push(c), c;
}
var V = bo;
function bo(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Ii || (e = oo), go(e)) {
		let r = So(e, t, !0);
		return n && To(r, n), fo > 0 && !a && lo && (r.shapeFlag & 6 ? lo[lo.indexOf(e)] = r : lo.push(r)), r.patchFlag = -2, r;
	}
	if (Yo(e) && (e = e.__vccOpts), t) {
		t = xo(t);
		let { class: e, style: n } = t;
		e && !Ye(e) && (t.class = St(e)), A(n) && (/* @__PURE__ */ nr(n) && !O(n) && (n = Ue({}, n)), t.style = _t(n));
	}
	let o = Ye(e) ? 1 : no(e) ? 128 : ii(e) ? 64 : A(e) ? 4 : k(e) ? 2 : 0;
	return B(e, t, n, r, i, o, a, !0);
}
function xo(e) {
	return e ? /* @__PURE__ */ nr(e) ? Ue({}, e) : ka(e) ? Ue({}, e[Wo] || e) : e : null;
}
function So(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Eo(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && vo(l),
		ref: t && t.ref ? n && a ? O(a) ? a.concat(yo(t)) : [a, yo(t)] : yo(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== L ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && So(e.ssContent),
		ssFallback: e.ssFallback && So(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && ci(u, c.clone(u)), u;
}
function H(e = " ", t = 0) {
	return V(ao, null, e, t);
}
function U(e = "", t = !1) {
	return t ? (R(), ho(oo, null, e)) : V(oo, null, e);
}
function Co(e) {
	return e == null || typeof e == "boolean" ? V(oo) : O(e) ? V(L, null, e.slice()) : go(e) ? wo(e) : V(ao, null, String(e));
}
function wo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : So(e);
}
function To(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (O(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), To(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ka(t) ? t._ctx = Wr : r === 3 && Wr && (Wr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (k(t)) {
		if (r & 65) {
			To(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Wr
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [H(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Eo(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = St([t.class, r.class]));
		else if (e === "style") t.style = _t([t.style, r.style]);
		else if (Ve(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(O(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !He(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Do(e, t, n, r = null) {
	Cr(e, t, 7, [n, r]);
}
var Oo = /* @__PURE__ */ la(), ko = 0;
function Ao() {
	return ko;
}
function jo(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Oo, a = {
		uid: ko++,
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
		scope: new Ft(!0),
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
		propsOptions: Fa(r, i),
		emitsOptions: _a(r, i),
		emit: null,
		emitted: null,
		propsDefaults: E,
		inheritAttrs: r.inheritAttrs,
		ctx: E,
		data: E,
		props: E,
		attrs: E,
		slots: E,
		refs: E,
		setupState: E,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = ha.bind(null, a), e.ce && e.ce(a), a;
}
var Mo = null, No = () => Mo || Wr, Po, Fo;
{
	let e = gt(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Po = t("__VUE_INSTANCE_SETTERS__", (e) => Mo = e), Fo = t("__VUE_SSR_SETTERS__", (e) => zo = e);
}
var Io = (e) => {
	let t = Mo;
	return Po(e), e.scope.on(), () => {
		e.scope.off(), Po(t);
	};
}, Lo = () => {
	Mo && Mo.scope.off(), Po(null);
};
function Ro(e) {
	return e.vnode.shapeFlag & 4;
}
var zo = !1;
function Bo(e, t = !1, n = !1) {
	t && Fo(t);
	let { props: r, children: i } = e.vnode, a = Ro(e);
	Aa(e, r, a, t), Ua(e, i, n || t);
	let o = a ? Vo(e, t) : void 0;
	return t && Fo(!1), o;
}
function Vo(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Gi);
	let { setup: r } = n;
	if (r) {
		tn();
		let n = e.setupContext = r.length > 1 ? Ko(e) : null, i = Io(e), a = Sr(r, e, 0, [e.props, n]), o = Ze(a);
		if (nn(), i(), (o || e.sp) && !gi(e) && di(e), o) {
			if (a.then(Lo, Lo), t) return a.then((n) => {
				Fo(!0);
				try {
					Ho(e, n, t);
				} finally {
					Fo(!1);
				}
			}).catch((t) => {
				wr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Ho(e, a, t);
	} else Uo(e, t);
}
function Ho(e, t, n) {
	k(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : A(t) && (e.setupState = dr(t)), Uo(e, n);
}
function Uo(e, t, n) {
	let r = e.type;
	e.render ||= r.render || ze;
	{
		let t = Io(e);
		tn();
		try {
			Yi(e);
		} finally {
			nn(), t();
		}
	}
}
var Wo = /* @__PURE__ */ Symbol(), Go = { get(e, t) {
	return pn(e, "get", ""), t === Wo ? e : e[t];
} };
function Ko(e) {
	return {
		attrs: new Proxy(e.attrs, Go),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function qo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(dr(rr(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ui) return Ui[n](e);
		},
		has(e, t) {
			return t in e || t in Ui;
		}
	}) : e.proxy;
}
function Jo(e, t = !0) {
	return k(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Yo(e) {
	return k(e) && "__vccOpts" in e;
}
var W = (e, t) => /* @__PURE__ */ hr(e, t, zo);
function Xo(e, t, n) {
	try {
		po(-1);
		let r = arguments.length;
		return r === 2 ? A(t) && !O(t) ? go(t) ? V(e, null, [t]) : V(e, t) : V(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && go(n) && (n = [n]), V(e, t, n));
	} finally {
		po(1);
	}
}
var Zo = "3.5.45", Qo = void 0, $o = typeof window < "u" && window.trustedTypes;
if ($o) try {
	Qo = /* @__PURE__ */ $o.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var es = Qo ? (e) => Qo.createHTML(e) : (e) => e, ts = "http://www.w3.org/2000/svg", ns = "http://www.w3.org/1998/Math/MathML", rs = typeof document < "u" ? document : null, is = rs && /* @__PURE__ */ rs.createElement("template"), as = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? rs.createElementNS(ts, e) : t === "mathml" ? rs.createElementNS(ns, e) : n ? rs.createElement(e, { is: n }) : rs.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => rs.createTextNode(e),
	createComment: (e) => rs.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => rs.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			is.innerHTML = es(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = is.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, os = /* @__PURE__ */ Symbol("_vtc");
function ss(e, t, n) {
	let r = e[os];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var cs = /* @__PURE__ */ Symbol("_vod"), ls = /* @__PURE__ */ Symbol("_vsh"), us = /* @__PURE__ */ Symbol(""), ds = /(?:^|;)\s*display\s*:/;
function fs(e, t, n) {
	let r = e.style, i = Ye(n), a = !1;
	if (n && !i) {
		if (t) {
			if (Ye(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? ms(r, t, "");
			}
			else for (let e in t) n[e] ?? ms(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? ms(r, i, "") : vs(e, i, !Ye(t) && t ? t[i] : void 0, o) || ms(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[us];
			e && (n += ";" + e), r.cssText = n, a = ds.test(n);
		}
	} else t && e.removeAttribute("style");
	cs in e && (i && t === n || (e[cs] = a ? r.display : ""), e[ls] && (r.display = "none"));
}
var ps = /\s*!important$/;
function ms(e, t, n) {
	if (O(n)) n.forEach((n) => ms(e, t, n));
	else if (n ??= "", t.startsWith("--")) ps.test(n) ? e.setProperty(t, n.replace(ps, ""), "important") : e.setProperty(t, n);
	else {
		let r = _s(e, t);
		ps.test(n) ? e.setProperty(ct(r), n.replace(ps, ""), "important") : e[r] = n;
	}
}
var hs = [
	"Webkit",
	"Moz",
	"ms"
], gs = {};
function _s(e, t) {
	let n = gs[t];
	if (n) return n;
	let r = ot(t);
	if (r !== "filter" && r in e) return gs[t] = r;
	r = lt(r);
	for (let n = 0; n < hs.length; n++) {
		let i = hs[n] + r;
		if (i in e) return gs[t] = i;
	}
	return t;
}
function vs(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ye(r) && n === r;
}
var ys = "http://www.w3.org/1999/xlink";
function bs(e, t, n, r, i, a = wt(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ys, t.slice(6, t.length)) : e.setAttributeNS(ys, t, n) : n == null || a && !Tt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Xe(n) ? String(n) : n);
}
function xs(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? es(n) : n);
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
		r === "boolean" ? n = Tt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Ss(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Cs(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var ws = /* @__PURE__ */ Symbol("_vei");
function Ts(e, t, n, r, i = null) {
	let a = e[ws] || (e[ws] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Os(t);
		r ? Ss(e, n, a[t] = Ms(r, i), s) : o && (Cs(e, n, o, s), a[t] = void 0);
	}
}
var Es = /(Once|Passive|Capture)$/, Ds = /^on:?(?:Once|Passive|Capture)$/;
function Os(e) {
	let t, n;
	for (; (n = e.match(Es)) && !Ds.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : ct(e.slice(2)), t];
}
var ks = 0, As = /* @__PURE__ */ Promise.resolve(), js = () => ks ||= (As.then(() => ks = 0), Date.now());
function Ms(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (O(r)) {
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
	return n.value = e, n.attached = js(), n;
}
var Ns = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ps = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? ss(e, r, o) : t === "style" ? fs(e, n, r) : Ve(t) ? He(t) || Ts(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Fs(e, t, r, o)) ? (xs(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || bs(e, t, r, o, a, t !== "value")) : e._isVueCE && (Is(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ye(r))) ? xs(e, ot(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), bs(e, t, r, o));
};
function Fs(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ns(t) && k(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ns(t) && Ye(n) ? !1 : t in e;
}
function Is(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = ot(t);
	return Array.isArray(n) ? n.some((e) => ot(e) === r) : Object.keys(n).some((e) => ot(e) === r);
}
var Ls = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Rs = {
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
	exact: (e, t) => Ls.some((n) => e[`${n}Key`] && !t.includes(n))
}, zs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Rs[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Bs = /* @__PURE__ */ Ue({ patchProp: Ps }, as), Vs;
function Hs() {
	return Vs ||= Ka(Bs);
}
var Us = ((...e) => {
	let t = Hs().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Gs(e);
		if (!r) return;
		let i = t._component;
		k(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ws(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ws(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Gs(e) {
	return Ye(e) ? document.querySelector(e) : e;
}
// node_modules/@kipk/load-ha-components/dist/load-ha-components.js
var Ks = 1e4, qs = class extends Error {
	result;
	cause;
	constructor(e, t) {
		super(e.missing.length > 0 ? `Unable to load Home Assistant components: ${e.missing.join(", ")}` : "Unable to load Home Assistant components"), this.name = "HaComponentsLoadError", this.result = $s(e), this.cause = t;
	}
}, Js = [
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
], Ys = {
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
}, Xs = [
	"config-automation",
	"history",
	"config-general",
	"config-labels",
	"media-browser"
], Zs = /* @__PURE__ */ new Map(), Qs;
function $s(e) {
	return {
		requested: [...e.requested],
		alreadyDefined: [...e.alreadyDefined],
		loaded: [...e.loaded],
		missing: [...e.missing],
		attemptedStrategies: [...e.attemptedStrategies]
	};
}
function ec(e) {
	let t = e ?? Js, n = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = e.trim();
		t && n.add(t);
	}
	return [...n];
}
function tc(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : Ks;
}
function nc(e) {
	return e === "card" ? "card" : "targeted";
}
function rc(e, t) {
	let n = Error(e);
	return t !== void 0 && (n.cause = t), n;
}
function ic(e, t, n) {
	let r, i = Promise.resolve(e).catch((e) => {
		throw rc(`Failed while ${n}`, e);
	}), a = new Promise((e, i) => {
		r = setTimeout(() => {
			i(rc(`Timed out while ${n}`));
		}, t);
	});
	return Promise.race([i, a]).finally(() => {
		r !== void 0 && clearTimeout(r);
	});
}
function ac() {
	return typeof window < "u" && typeof document < "u" && oc();
}
function oc() {
	return typeof customElements < "u" && customElements !== null && typeof customElements.get == "function" && typeof customElements.whenDefined == "function";
}
function sc(e) {
	return customElements.get(e) !== void 0;
}
function cc(e) {
	return Ys[e] ?? ["config-automation"];
}
function lc(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of cc(n)) t.add(e);
	return [...t];
}
function uc(e, t, n) {
	let r = e?.routes?.[t]?.load;
	if (typeof r != "function") throw rc(`No load() route for ${t} in ${n}`);
	return r;
}
async function dc(e, t, n) {
	if (!ac()) throw rc("A DOM environment is required to load Home Assistant components");
	await ic(customElements.whenDefined("partial-panel-resolver"), n, "waiting for partial-panel-resolver");
	let r = document.createElement("partial-panel-resolver");
	if (!r) throw rc("Failed to create partial-panel-resolver");
	let i = { [t]: {
		url_path: t,
		component_name: e
	} }, a;
	if (typeof r._getRoutes == "function") a = r._getRoutes(i);
	else if (typeof r._updateRoutes == "function") {
		r.hass = { panels: i };
		let e = r._updateRoutes();
		typeof e == "object" && e && "then" in e && typeof e.then == "function" && Promise.resolve(e).catch(() => void 0), a = r.routerOptions;
	} else throw rc("partial-panel-resolver exposes neither _getRoutes() nor _updateRoutes()");
	await ic(uc(a, t, "partial-panel-resolver").call(a?.routes?.[t]), n, `loading ${e} panel`);
}
function fc(e) {
	if (Qs) return Qs;
	let t;
	return t = (async () => {
		await dc("config", "tmp", e), await ic(customElements.whenDefined("ha-panel-config"), e, "waiting for ha-panel-config");
		let t = document.createElement("ha-panel-config");
		if (!t) throw rc("Failed to create ha-panel-config");
		if (!t.routerOptions?.routes) throw rc("ha-panel-config exposes no routes");
		return t.routerOptions;
	})().catch((e) => {
		throw Qs === t && (Qs = void 0), e;
	}), Qs = t, t;
}
async function pc(e, t) {
	let n = await fc(t);
	await ic(uc(n, e, "ha-panel-config").call(n.routes?.[e]), t, `loading ${e} route`);
}
function mc(e) {
	return dc("history", "history", e);
}
function hc(e) {
	return dc("media-browser", "media-browser", e);
}
var gc = {
	"config-automation": (e) => pc("automation", e),
	history: mc,
	"config-general": (e) => pc("general", e),
	"config-labels": (e) => pc("labels", e),
	"media-browser": hc
};
function _c(e, t) {
	let n = Zs.get(e);
	if (n) return n;
	let r;
	return r = gc[e](t).catch((t) => {
		throw Zs.get(e) === r && Zs.delete(e), t;
	}), Zs.set(e, r), r;
}
function vc(e, t, n) {
	let r = e.filter((e) => !sc(e)), i = new Set(t);
	return {
		requested: [...e],
		alreadyDefined: [...t],
		loaded: e.filter((e) => !i.has(e) && !r.includes(e)),
		missing: r,
		attemptedStrategies: [...n]
	};
}
function yc(e, t, n) {
	for (let [r, i] of t) (n === "card" || e.some((e) => cc(e).includes(r))) && Zs.get(r) === i && Zs.delete(r);
}
async function bc(e, t) {
	let n = ec(e), r = [], i = oc() ? n.filter(sc) : [];
	if (i.length === n.length) return vc(n, i, r);
	if (!ac()) {
		let e = new Set(i);
		throw new qs({
			requested: [...n],
			alreadyDefined: [...i],
			loaded: [],
			missing: n.filter((t) => !e.has(t)),
			attemptedStrategies: r
		}, rc("A DOM environment is required to load Home Assistant components"));
	}
	let a = tc(t?.timeoutMs), o = nc(t?.discovery), s = /* @__PURE__ */ new Map(), c;
	try {
		for (let e of lc(n.filter((e) => !i.includes(e)))) {
			if (!n.filter((e) => !sc(e)).some((t) => cc(t).includes(e))) continue;
			r.push(e);
			let t = _c(e, a);
			s.set(e, t), await t;
		}
		if (o === "card") for (let e of Xs) {
			if (s.has(e)) continue;
			if (n.every(sc)) break;
			r.push(e);
			let t = _c(e, a);
			s.set(e, t), await t;
		}
	} catch (e) {
		c = e;
	}
	let l = vc(n, i, r);
	if (c !== void 0 || l.missing.length > 0) throw yc(l.missing, s, o), new qs(l, c);
	return l;
}
// node_modules/@intlify/shared/dist/shared.mjs
var xc = typeof window < "u", Sc = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), Cc = (e, t, n) => wc({
	l: e,
	k: t,
	s: n
}), wc = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), Tc = (e) => typeof e == "number" && isFinite(e), Ec = (e) => zc(e) === "[object Date]", Dc = (e) => zc(e) === "[object RegExp]", Oc = (e) => Z(e) && Object.keys(e).length === 0, kc = Object.assign, Ac = Object.create, G = (e = null) => Ac(e), jc, Mc = () => jc ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : G(), Nc = Object.prototype.hasOwnProperty;
function Pc(e, t) {
	return Nc.call(e, t);
}
function Fc(e, t) {
	let n = e[t];
	return Pc(e, t) ? n : void 0;
}
function Ic(e) {
	return Pc(Object.prototype, e);
}
var K = Array.isArray, q = (e) => typeof e == "function", J = (e) => typeof e == "string", Y = (e) => typeof e == "boolean", X = (e) => typeof e == "object" && !!e, Lc = (e) => X(e) && q(e.then) && q(e.catch), Rc = Object.prototype.toString, zc = (e) => Rc.call(e), Z = (e) => zc(e) === "[object Object]", Bc = (e) => e == null ? "" : K(e) || Z(e) && e.toString === Rc ? JSON.stringify(e, null, 2) : String(e);
function Vc(e, t = "") {
	return e.reduce((e, n, r) => r === 0 ? e + n : e + t + n, "");
}
function Hc(e, t) {
	typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function Uc(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function Wc(e) {
	return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var Gc = /^javascript:/i, Kc = /^(?:href|xlink:href|src|action|formaction)$/i, qc = /&#(?:x([0-9a-f]+)|(\d+));?/gi, Jc = /&(?:Tab|NewLine);/g, Yc = /&colon;?/gi, Xc = /[\u0000-\u0020\u007f-\u009f]/g, Zc = /^on\w/i, Qc = /^srcdoc$/i, $c = /^(?:base|animate|set|script|plaintext)$/i, el = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, tl = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, nl = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, rl = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function il(e, t, n) {
	let r = t || n;
	if (!r) return e;
	let i = Number.parseInt(r, t ? 16 : 10);
	return i <= 127 ? String.fromCharCode(i) : e;
}
function al(e) {
	let t = e.replace(qc, il).replace(Jc, "").replace(Yc, ":").replace(Xc, "");
	return Gc.test(t);
}
function ol(e) {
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
		n += e.slice(r, a), n += al(d) ? "url(about:blank)" : e.slice(a, s + 1), r = s + 1;
	}
	return n + e.slice(r);
}
function sl(e, t) {
	return Kc.test(e) && al(t) ? "about:blank" : Wc(e.toLowerCase() === "style" ? ol(t) : t);
}
function cl(e) {
	return e.replace(/</g, "&lt;");
}
function ll(e, t, n, r) {
	let i = e;
	if (Zc.test(e) ? (r.eventHandler = !0, i = `&#111;n${e.slice(2)}`) : Qc.test(e) && (r.srcdoc = !0, i = `&#115;${e.slice(1)}`), t === void 0) return i;
	let a = n || "";
	return `${i}=${a}${sl(e, t)}${a}`;
}
var ul = 0, dl = 1, fl = 2, pl = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, ml = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, hl = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, gl = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, _l = /^(?:foreignobject|desc|title)$/, vl = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, yl = /^(?:mi|mo|mn|ms|mtext)$/, bl = /^(?:text\/html|application\/xhtml\+xml)$/i;
function xl(e) {
	return e.replace(/[A-Z]+/g, (e) => e.toLowerCase());
}
function Sl(e, t) {
	return !!e && e.namespace !== ul && (!e.integration || yl.test(e.name) && (t === "mglyph" || t === "malignmark")) && (e.name !== "annotation-xml" || t !== "svg");
}
function Cl(e, t) {
	return ml.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function wl(e, t, n) {
	let r = "";
	for (let i = e.length - 1; i >= t; i--) {
		let t = e[i];
		t.namespace === ul && t.name === "form" ? n[t.part] = cl(n[t.part]) : r += `</${t.name}>`;
	}
	return e.length = t, r;
}
function Tl(e, t) {
	let n = e.length;
	for (; n > 0 && e[n - 1].namespace !== ul && !e[n - 1].integration;) n--;
	return wl(e, n, t);
}
function El(e, t, n, r, i) {
	let a = t.length + 1, o = "", s = e[e.length - 1];
	if (Sl(s, n)) {
		if (!Cl(n, r)) return i || e.push({
			name: n,
			namespace: s.namespace,
			integration: s.namespace === dl ? _l.test(n) : yl.test(n) || n === "annotation-xml" && bl.test((r.get("encoding") || "").replace(qc, il)),
			part: a
		}), o;
		o = Tl(e, t);
	}
	if (hl.test(n)) for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		if (r.namespace === ul ? gl.test(r.name) : r.integration) break;
		if (r.namespace === ul && r.name === "p") {
			o += wl(e, n, t);
			break;
		}
	}
	if (!vl.test(n)) return n === "svg" || n === "math" ? i || e.push({
		name: n,
		namespace: n === "svg" ? dl : fl,
		integration: !1,
		part: a
	}) : pl.test(n) || e.push({
		name: n,
		namespace: ul,
		integration: !1,
		part: a
	}), o;
}
function Dl(e, t, n) {
	let r = "";
	(n === "p" || n === "br") && (r = Tl(e, t));
	let i = e.length - 1;
	for (; i >= 0 && e[i].namespace !== ul && e[i].name !== n;) i--;
	if (!(i >= 0 && e[i].namespace !== ul)) for (; i >= 0 && (e[i].namespace !== ul || e[i].name !== n);) i--;
	return i < 0 ? n === "br" || n === "p" ? r : void 0 : (r += wl(e, i + 1, t), e.length = i, r);
}
function Ol(e, t, n) {
	tl.lastIndex = t;
	let r = tl.exec(e);
	if (!r) return;
	let [, i, a] = r, o = r[0], s = /* @__PURE__ */ new Map(), c;
	for (nl.lastIndex = tl.lastIndex; c = nl.exec(e);) {
		let [r, l, u, d, f, p, m, h] = c;
		if (u) {
			let n = nl.lastIndex;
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
			let e = f ? p : h, t = xl(d);
			s.has(t) || s.set(t, e || ""), o += l + ll(d, e, f, n);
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
function kl(e, t, n) {
	for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
		let t = Ol(e, r, {});
		if (t && t[1].toLowerCase() === n.toLowerCase()) return t[2] === -1 ? -1 : r;
	}
	return -1;
}
function Al(e) {
	let t = {}, n = [], r = [], i = 0, a;
	for (; (a = e.indexOf("<", i)) !== -1;) {
		n.push(e.slice(i, a)), i = a + 1;
		let o = Ol(e, a, t);
		if (o) {
			let [s, c, l, u, d] = o;
			if (l === -1) {
				t.unclosed = !0, n.push(cl(e.slice(a))), i = e.length;
				break;
			}
			if (i = l, s[1] === "/") {
				let e = Dl(r, n, xl(c));
				e === void 0 ? t.closed = !0 : (e && (t.closed = !0), n.push(e + s));
			} else if ($c.test(c)) t.element = !0, n.push(cl(s));
			else {
				let a = "";
				if (el.test(c)) {
					let r = kl(e, l, c);
					if (r === -1) {
						t.unclosed = !0, n.push(cl(s));
						continue;
					}
					a = cl(e.slice(l, r)), i = r;
				}
				let o = El(r, n, xl(c), d, u);
				o === void 0 ? (t.closed = !0, n.push(cl(s) + a)) : n.push(o, s + a);
			}
		} else rl.lastIndex = a, rl.test(e) ? (n.push(e.slice(a, rl.lastIndex)), i = rl.lastIndex) : (e.startsWith("<!--", a) && (t.unclosed = !0), n.push("&lt;"));
	}
	n.push(e.slice(i));
	for (let e = r.length - 1; e >= 0; e--) {
		let i = r[e];
		t.closed = !0, i.namespace === ul && i.name === "form" ? n[i.part] = cl(n[i.part]) : n.push(`</${i.name}>`);
	}
	return n.join("");
}
var jl = (e) => !X(e) || K(e);
function Ml(e, t) {
	if (jl(e) || jl(t) || t === Object.prototype) throw Error("Invalid value");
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
function Nl(e, t, n) {
	return {
		line: e,
		column: t,
		offset: n
	};
}
function Pl(e, t, n) {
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
function Fl(e, t, n = {}) {
	let { domain: r, messages: i, args: a } = n, o = SyntaxError(String(e));
	return o.code = e, t && (o.location = t), o.domain = r, o;
}
function Il(e) {
	throw e;
}
var Ll = " ", Rl = "\r", zl = "\n", Bl = "\u2028", Vl = "\u2029";
function Hl(e) {
	let t = e, n = 0, r = 1, i = 1, a = 0, o = (e) => t[e] === Rl && t[e + 1] === zl, s = (e) => t[e] === zl, c = (e) => t[e] === Vl, l = (e) => t[e] === Bl, u = (e) => o(e) || s(e) || c(e) || l(e), d = () => n, f = () => r, p = () => i, m = () => a, h = (e) => o(e) || c(e) || l(e) ? zl : t[e], g = () => h(n), _ = () => h(n + a);
	function v() {
		return a = 0, u(n) && (r++, i = 0), o(n) && n++, n++, i++, t[n];
	}
	function y() {
		return o(n + a) && a++, a++, t[n + a];
	}
	function b() {
		n = 0, r = 1, i = 1, a = 0;
	}
	function ee(e = 0) {
		a = e;
	}
	function x() {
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
		resetPeek: ee,
		skipToPeek: x
	};
}
var Ul = void 0, Wl = "	", Gl = "'", Kl = "tokenizer";
function ql(e, t = {}) {
	let n = t.location !== !1, r = Hl(e), i = () => r.index(), a = () => Nl(r.line(), r.column(), r.index()), o = a(), s = i(), c = {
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
			let r = Fl(e, n ? Pl(a.startLoc, t) : null, {
				domain: Kl,
				args: i
			});
			u(r);
		}
	}
	function f(e, t, r) {
		e.endLoc = a(), e.currentType = t;
		let i = { type: t };
		return n && (i.loc = Pl(e.startLoc, e.endLoc)), r != null && (i.value = r), i;
	}
	let p = (e) => f(e, 13);
	function m(e, t) {
		return e.currentChar() === t ? (e.next(), t) : (d(Q.EXPECTED_TOKEN, a(), 0, t), "");
	}
	function h(e) {
		let t = "";
		for (; e.currentPeek() === Ll || e.currentPeek() === zl;) t += e.currentPeek(), e.peek();
		return t;
	}
	function g(e) {
		let t = h(e);
		return e.skipToPeek(), t;
	}
	function _(e) {
		if (e === Ul) return !1;
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t === 95;
	}
	function v(e) {
		if (e === Ul) return !1;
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
	function ee(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e);
		let r = e.currentPeek() === Gl;
		return e.resetPeek(), r;
	}
	function x(e, t) {
		let { currentType: n } = t;
		if (n !== 7) return !1;
		h(e);
		let r = e.currentPeek() === ".";
		return e.resetPeek(), r;
	}
	function S(e, t) {
		let { currentType: n } = t;
		if (n !== 8) return !1;
		h(e);
		let r = _(e.currentPeek());
		return e.resetPeek(), r;
	}
	function te(e, t) {
		let { currentType: n } = t;
		if (n !== 7 && n !== 11) return !1;
		h(e);
		let r = e.currentPeek() === ":";
		return e.resetPeek(), r;
	}
	function ne(e, t) {
		let { currentType: n } = t;
		if (n !== 9) return !1;
		let r = () => {
			let t = e.currentPeek();
			return t === "{" ? _(e.peek()) : t === "@" || t === "|" || t === ":" || t === "." || t === Ll || !t ? !1 : t === zl ? (e.peek(), r()) : ie(e, !1);
		}, i = r();
		return e.resetPeek(), i;
	}
	function re(e) {
		h(e);
		let t = e.currentPeek() === "|";
		return e.resetPeek(), t;
	}
	function ie(e, t = !0) {
		let n = (t = !1, r = "") => {
			let i = e.currentPeek();
			return i === "{" || i === "@" || !i ? t : i === "|" ? r !== Ll && r !== zl : i === Ll ? (e.peek(), n(!0, Ll)) : i !== zl || (e.peek(), n(!0, zl));
		}, r = n();
		return t && e.resetPeek(), r;
	}
	function C(e, t) {
		let n = e.currentChar();
		if (n !== Ul) return t(n) ? (e.next(), n) : null;
	}
	function ae(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36;
	}
	function oe(e) {
		return C(e, ae);
	}
	function w(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36 || t === 45;
	}
	function se(e) {
		return C(e, w);
	}
	function ce(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57;
	}
	function le(e) {
		return C(e, ce);
	}
	function ue(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57 || t >= 65 && t <= 70 || t >= 97 && t <= 102;
	}
	function de(e) {
		return C(e, ue);
	}
	function fe(e) {
		let t = "", n = "";
		for (; t = le(e);) n += t;
		return n;
	}
	function pe(e) {
		let t = "";
		for (;;) {
			let n = e.currentChar();
			if (n === "\\") {
				let r = e.peek();
				r === "{" || r === "}" || r === "@" || r === "|" || r === "\\" ? (t += n + r, e.next(), e.next()) : (e.resetPeek(), t += n, e.next());
			} else if (n === "{" || n === "}" || n === "@" || n === "|" || !n) break;
			else if (n === Ll || n === zl) {
				if (ie(e)) t += n, e.next();
				else if (re(e)) break;
				else t += n, e.next();
			} else t += n, e.next();
		}
		return t;
	}
	function me(e) {
		g(e);
		let t = "", n = "";
		for (; t = se(e);) n += t;
		let r = e.currentChar();
		if (r && r !== "}" && r !== Ul && r !== Ll && r !== zl && r !== "　") {
			let t = T(e);
			return d(Q.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n + t), n + t;
		}
		return e.currentChar() === Ul && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n;
	}
	function he(e) {
		g(e);
		let t = "";
		return e.currentChar() === "-" ? (e.next(), t += `-${fe(e)}`) : t += fe(e), e.currentChar() === Ul && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), t;
	}
	function ge(e) {
		return e !== Gl && e !== zl;
	}
	function _e(e) {
		g(e), m(e, "'");
		let t = "", n = "";
		for (; t = C(e, ge);) n += t === "\\" ? ve(e) : t;
		let r = e.currentChar();
		return r === zl || r === Ul ? (d(Q.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, a(), 0), r === zl && (e.next(), m(e, "'")), n) : (m(e, "'"), n);
	}
	function ve(e) {
		let t = e.currentChar();
		switch (t) {
			case "\\":
			case "'": return e.next(), `\\${t}`;
			case "u": return ye(e, t, 4);
			case "U": return ye(e, t, 6);
			default: return d(Q.UNKNOWN_ESCAPE_SEQUENCE, a(), 0, t), "";
		}
	}
	function ye(e, t, n) {
		m(e, t);
		let r = "";
		for (let i = 0; i < n; i++) {
			let n = de(e);
			if (!n) {
				d(Q.INVALID_UNICODE_ESCAPE_SEQUENCE, a(), 0, `\\${t}${r}${e.currentChar()}`);
				break;
			}
			r += n;
		}
		return `\\${t}${r}`;
	}
	function be(e) {
		return e !== "{" && e !== "}" && e !== Ll && e !== zl;
	}
	function T(e) {
		g(e);
		let t = "", n = "";
		for (; t = C(e, be);) n += t;
		return n;
	}
	function xe(e) {
		let t = "", n = "";
		for (; t = oe(e);) n += t;
		return n;
	}
	function Se(e) {
		return e !== "{" && e !== "@" && e !== "|" && e !== "(" && e !== ")" && e !== Ll && e !== Wl && e !== zl;
	}
	function Ce(e) {
		for (; e.currentChar() === Wl;) e.next();
		let t = "", n;
		for (; (n = e.currentChar()) && Se(n);) t += n, e.next();
		return t;
	}
	function we(e) {
		g(e);
		let t = m(e, "|");
		return g(e), t;
	}
	function Te(e, t) {
		let n = null;
		switch (e.currentChar()) {
			case "{": return t.braceNest >= 1 && d(Q.NOT_ALLOW_NEST_PLACEHOLDER, a(), 0), e.next(), n = f(t, 2, "{"), g(e), t.braceNest++, n;
			case "}": return t.braceNest > 0 && t.currentType === 2 && d(Q.EMPTY_PLACEHOLDER, a(), 0), e.next(), n = f(t, 3, "}"), t.braceNest--, t.braceNest > 0 && g(e), t.inLinked && t.braceNest === 0 && (t.inLinked = !1), n;
			case "@": return t.braceNest > 0 && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n = Ee(e, t) || p(t), t.braceNest = 0, n;
			default: {
				let r = !0, i = !0, o = !0;
				if (re(e)) return t.braceNest > 0 && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n = f(t, 1, we(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (t.braceNest > 0 && (t.currentType === 4 || t.currentType === 5 || t.currentType === 6)) return d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), t.braceNest = 0, De(e, t);
				if (r = y(e, t)) return n = f(t, 4, me(e)), g(e), n;
				if (i = b(e, t)) return n = f(t, 5, he(e)), g(e), n;
				if (o = ee(e, t)) return n = f(t, 6, _e(e)), g(e), n;
				if (!r && !i && !o) return n = f(t, 12, T(e)), d(Q.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n.value), g(e), n;
				break;
			}
		}
		return n;
	}
	function Ee(e, t) {
		let { currentType: n } = t, r = null, i = e.currentChar();
		switch (n !== 7 && n !== 8 && n !== 11 && n !== 9 || i !== zl && i !== Ll || d(Q.INVALID_LINKED_FORMAT, a(), 0), i) {
			case "@": return e.next(), r = f(t, 7, "@"), t.inLinked = !0, r;
			case ".": return g(e), e.next(), f(t, 8, ".");
			case ":": return g(e), e.next(), f(t, 9, ":");
			default: return re(e) ? (r = f(t, 1, we(e)), t.braceNest = 0, t.inLinked = !1, r) : x(e, t) || te(e, t) ? (g(e), Ee(e, t)) : S(e, t) ? (g(e), f(t, 11, xe(e))) : ne(e, t) ? (g(e), i === "{" ? Te(e, t) || r : f(t, 10, Ce(e))) : (n === 7 && d(Q.INVALID_LINKED_FORMAT, a(), 0), t.braceNest = 0, t.inLinked = !1, De(e, t));
		}
	}
	function De(e, t) {
		let n = { type: 13 };
		if (t.braceNest > 0) return Te(e, t) || p(t);
		if (t.inLinked) return Ee(e, t) || p(t);
		switch (e.currentChar()) {
			case "{": return Te(e, t) || p(t);
			case "}": return d(Q.UNBALANCED_CLOSING_BRACE, a(), 0), e.next(), f(t, 3, "}");
			case "@": return Ee(e, t) || p(t);
			default:
				if (re(e)) return n = f(t, 1, we(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (ie(e)) return f(t, 0, pe(e));
		}
		return n;
	}
	function Oe() {
		let { currentType: e, offset: t, startLoc: n, endLoc: o } = c;
		return c.lastType = e, c.lastOffset = t, c.lastStartLoc = n, c.lastEndLoc = o, c.offset = i(), c.startLoc = a(), r.currentChar() === Ul ? f(c, 13) : De(r, c);
	}
	return {
		nextToken: Oe,
		currentOffset: i,
		currentPosition: a,
		context: l
	};
}
var Jl = "parser", Yl = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, Xl = /\\([\\@{}|])/g;
function Zl(e, t) {
	return t;
}
function Ql(e, t, n) {
	switch (e) {
		case "\\\\": return "\\";
		case "\\'": return "'";
		default: {
			let e = parseInt(t || n, 16);
			return e <= 55295 || e >= 57344 ? String.fromCodePoint(e) : "�";
		}
	}
}
function $l(e = {}) {
	let t = e.location !== !1, { onError: n } = e;
	function r(e, r, i, a, ...o) {
		let s = e.currentPosition();
		if (s.offset += a, s.column += a, n) {
			let e = Fl(r, t ? Pl(i, s) : null, {
				domain: Jl,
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
		return r.value = t.replace(Xl, Zl), a(r, e.currentOffset(), e.currentPosition()), r;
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
		return o.value = t.replace(Yl, Ql), e.nextToken(), a(o, e.currentOffset(), e.currentPosition()), o;
	}
	function u(e) {
		let t = e.nextToken(), n = e.context(), { lastOffset: o, lastStartLoc: s } = n, c = i(8, o, s);
		return t.type === 11 ? (t.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, n.lastStartLoc, 0, eu(t)), c.value = t.value || "", a(c, e.currentOffset(), e.currentPosition()), { node: c }) : (r(e, Q.UNEXPECTED_EMPTY_LINKED_MODIFIER, n.lastStartLoc, 0), c.value = "", a(c, o, s), {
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
		switch (o.type !== 9 && r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(o)), o = e.nextToken(), o.type === 2 && (o = e.nextToken()), o.type) {
			case 10:
				o.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(o)), n.key = d(e, o.value || "");
				break;
			case 4:
				o.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(o)), n.key = c(e, o.value || "");
				break;
			case 5:
				o.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(o)), n.key = s(e, o.value || "");
				break;
			case 6:
				o.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(o)), n.key = l(e, o.value || "");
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
					i.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(i)), n.items.push(o(e, i.value || ""));
					break;
				case 5:
					i.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(i)), n.items.push(s(e, i.value || ""));
					break;
				case 4:
					i.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(i)), n.items.push(c(e, i.value || ""));
					break;
				case 6:
					i.value ?? r(e, Q.UNEXPECTED_LEXICAL_ANALYSIS, t.lastStartLoc, 0, eu(i)), n.items.push(l(e, i.value || ""));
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
		let o = ql(n, kc({}, e)), s = o.context(), c = i(0, s.offset, s.startLoc);
		return t && c.loc && (c.loc.source = n), c.body = h(o), e.onCacheKey && (c.cacheKey = e.onCacheKey(n)), s.currentType !== 13 && r(o, Q.UNEXPECTED_LEXICAL_ANALYSIS, s.lastStartLoc, 0, n[s.offset] || ""), a(c, o.currentOffset(), o.currentPosition()), c;
	}
	return { parse: g };
}
function eu(e) {
	if (e.type === 13) return "EOF";
	let t = (e.value || "").replace(/\r?\n/gu, "\\n");
	return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function tu(e, t = {}) {
	let n = {
		ast: e,
		helpers: /* @__PURE__ */ new Set()
	};
	return {
		context: () => n,
		helper: (e) => (n.helpers.add(e), e)
	};
}
function nu(e, t) {
	for (let n = 0; n < e.length; n++) ru(e[n], t);
}
function ru(e, t) {
	switch (e.type) {
		case 1:
			nu(e.cases, t), t.helper("plural");
			break;
		case 2:
			nu(e.items, t);
			break;
		case 6:
			ru(e.key, t), t.helper("linked"), t.helper("type");
			break;
		case 5:
			t.helper("interpolate"), t.helper("list");
			break;
		case 4: t.helper("interpolate"), t.helper("named");
	}
}
function iu(e, t = {}) {
	let n = tu(e);
	n.helper("normalize"), e.body && ru(e.body, n);
	let r = n.context();
	e.helpers = Array.from(r.helpers);
}
function au(e) {
	let t = e.body;
	return t.type === 2 ? ou(t) : t.cases.forEach((e) => ou(e)), e;
}
function ou(e) {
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
			e.static = Vc(t);
			for (let t = 0; t < e.items.length; t++) {
				let n = e.items[t];
				(n.type === 3 || n.type === 9) && delete n.value;
			}
		}
	}
}
function su(e) {
	switch (e.t = e.type, e.type) {
		case 0: {
			let t = e;
			su(t.body), t.b = t.body, delete t.body;
			break;
		}
		case 1: {
			let t = e, n = t.cases;
			for (let e = 0; e < n.length; e++) su(n[e]);
			t.c = n, delete t.cases;
			break;
		}
		case 2: {
			let t = e, n = t.items;
			for (let e = 0; e < n.length; e++) su(n[e]);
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
			su(t.key), t.k = t.key, delete t.key, t.modifier && (su(t.modifier), t.m = t.modifier, delete t.modifier);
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
function cu(e, t) {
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
function lu(e, t) {
	let { helper: n } = e;
	e.push(`${n("linked")}(`), pu(e, t.key), t.modifier ? (e.push(", "), pu(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function uu(e, t) {
	let { helper: n, needIndent: r } = e;
	e.push(`${n("normalize")}([`), e.indent(r());
	let i = t.items.length;
	for (let n = 0; n < i && (pu(e, t.items[n]), n !== i - 1); n++) e.push(", ");
	e.deindent(r()), e.push("])");
}
function du(e, t) {
	let { helper: n, needIndent: r } = e;
	if (t.cases.length > 1) {
		e.push(`${n("plural")}([`), e.indent(r());
		let i = t.cases.length;
		for (let n = 0; n < i && (pu(e, t.cases[n]), n !== i - 1); n++) e.push(", ");
		e.deindent(r()), e.push("])");
	}
}
function fu(e, t) {
	t.body ? pu(e, t.body) : e.push("null");
}
function pu(e, t) {
	let { helper: n } = e;
	switch (t.type) {
		case 0:
			fu(e, t);
			break;
		case 1:
			du(e, t);
			break;
		case 2:
			uu(e, t);
			break;
		case 6:
			lu(e, t);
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
var mu = (e, t = {}) => {
	let n = J(t.mode) ? t.mode : "normal", r = J(t.filename) ? t.filename : "message.intl";
	t.sourceMap;
	let i = t.breakLineCode == null ? n === "arrow" ? ";" : "\n" : t.breakLineCode, a = t.needIndent ? t.needIndent : n !== "arrow", o = e.helpers || [], s = cu(e, {
		filename: r,
		breakLineCode: i,
		needIndent: a
	});
	s.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), s.indent(a), o.length > 0 && (s.push(`const { ${Vc(o.map((e) => `${e}: _${e}`), ", ")} } = ctx`), s.newline()), s.push("return "), pu(s, e), s.deindent(a), s.push("}"), delete e.helpers;
	let { code: c, map: l } = s.context();
	return {
		ast: e,
		code: c,
		map: l ? l.toJSON() : void 0
	};
};
function hu(e, t = {}) {
	let n = kc({}, t), r = !!n.jit, i = !!n.minify, a = n.optimize == null || n.optimize, o = $l(n).parse(e);
	return r ? (a && au(o), i && su(o), {
		ast: o,
		code: ""
	}) : (iu(o, n), mu(o, n));
}
// node_modules/@intlify/core-base/dist/core-base.mjs
function gu() {
	typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Mc().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Mc().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
}
function _u(e) {
	return X(e) && Du(e) === 0 && (Pc(e, "b") || Pc(e, "body"));
}
var vu = ["b", "body"];
function yu(e) {
	return Pu(e, vu);
}
var bu = ["c", "cases"];
function xu(e) {
	return Pu(e, bu, []);
}
var Su = ["s", "static"];
function Cu(e) {
	return Pu(e, Su);
}
var wu = ["i", "items"];
function Tu(e) {
	return Pu(e, wu, []);
}
var Eu = ["t", "type"];
function Du(e) {
	return Pu(e, Eu);
}
var Ou = ["v", "value"];
function ku(e, t) {
	let n = Pu(e, Ou);
	if (n != null) return n;
	throw Iu(t);
}
var Au = ["m", "modifier"];
function ju(e) {
	return Pu(e, Au);
}
var Mu = ["k", "key"];
function Nu(e) {
	let t = Pu(e, Mu);
	if (t) return t;
	throw Iu(6);
}
function Pu(e, t, n) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (Pc(e, r) && e[r] != null) return e[r];
	}
	return n;
}
var Fu = [
	...vu,
	...bu,
	...Su,
	...wu,
	...Mu,
	...Au,
	...Ou,
	...Eu
];
function Iu(e) {
	return /* @__PURE__ */ Error(`unhandled node type: ${e}`);
}
function Lu(e) {
	return (t) => Ru(t, e);
}
function Ru(e, t) {
	let n = yu(t);
	if (n == null) throw Iu(0);
	if (Du(n) === 1) {
		let t = xu(n);
		return e.plural(t.reduce((t, n) => [...t, zu(e, n)], []));
	}
	return zu(e, n);
}
function zu(e, t) {
	let n = Cu(t);
	if (n != null) return e.type === "text" ? n : e.normalize([n]);
	{
		let n = Tu(t).reduce((t, n) => [...t, Bu(e, n)], []);
		return e.normalize(n);
	}
}
function Bu(e, t) {
	let n = Du(t);
	switch (n) {
		case 3:
		case 9: return ku(t, n);
		case 4: {
			let r = t;
			if (Pc(r, "k") && r.k) return e.interpolate(e.named(r.k));
			if (Pc(r, "key") && r.key) return e.interpolate(e.named(r.key));
			throw Iu(n);
		}
		case 5: {
			let r = t;
			if (Pc(r, "i") && Tc(r.i)) return e.interpolate(e.list(r.i));
			if (Pc(r, "index") && Tc(r.index)) return e.interpolate(e.list(r.index));
			throw Iu(n);
		}
		case 6: {
			let n = t, r = ju(n), i = Nu(n);
			return e.linked(Bu(e, i), r ? Bu(e, r) : void 0, e.type);
		}
		case 7:
		case 8: return ku(t, n);
		default: throw Error(`unhandled node on format message part: ${n}`);
	}
}
var Vu = /* #__PURE__*/ Symbol("__staticMessage"), Hu = G(), Uu = /* @__PURE__ */ new Map();
function Wu(e, t) {
	let n = yu(t);
	if (n != null && Du(n) !== 1) {
		let t = Cu(n);
		J(t) && (e[Vu] = t);
	}
	return e;
}
function Gu(e, t = {}) {
	let n = !1, r = t.onError || Il;
	return t.onError = (e) => {
		n = !0, r(e);
	}, {
		...hu(e, t),
		detectError: n
	};
}
/* #__NO_SIDE_EFFECTS__ */
function Ku(e, t) {
	if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && J(e)) {
		Y(t.warnHtmlMessage) && t.warnHtmlMessage;
		let n = Uu.get(e);
		if (n) return n;
		let { ast: r, detectError: i } = Gu(e, {
			...t,
			location: !1,
			jit: !0
		}), a = Lu(r);
		return i || Uu.set(e, Wu(a, r)), a;
	}
	{
		if (!_u(e)) return (() => e);
		let t = e.cacheKey;
		return t ? Hu[t] || (Hu[t] = Wu(Lu(e), e)) : Lu(e);
	}
}
var qu = null;
function Ju(e) {
	qu = e;
}
function Yu(e, t, n) {
	qu && qu.emit("i18n:init", {
		timestamp: Date.now(),
		i18n: e,
		version: t,
		meta: n
	});
}
var Xu = /* #__PURE__*/ Zu("function:translate");
function Zu(e) {
	return (t) => qu && qu.emit(e, t);
}
var Qu = {
	INVALID_ARGUMENT: 17,
	INVALID_DATE_ARGUMENT: 18,
	INVALID_ISO_DATE_ARGUMENT: 19,
	NOT_SUPPORT_NON_STRING_MESSAGE: 20,
	NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
	NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
	NOT_SUPPORT_LOCALE_TYPE: 23
};
function $u(e) {
	return Fl(e, null, void 0);
}
Qu.INVALID_ARGUMENT, Qu.INVALID_DATE_ARGUMENT, Qu.INVALID_ISO_DATE_ARGUMENT, Qu.NOT_SUPPORT_NON_STRING_MESSAGE, Qu.NOT_SUPPORT_LOCALE_PROMISE_VALUE, Qu.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION, Qu.NOT_SUPPORT_LOCALE_TYPE;
function ed(e, t) {
	return t.locale == null ? nd(e.locale) : nd(t.locale);
}
var td;
function nd(e) {
	if (J(e)) return e;
	if (q(e)) {
		if (e.resolvedOnce && td != null) return td;
		if (e.constructor.name === "Function") {
			let t = e();
			if (Lc(t)) throw $u(Qu.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
			return td = t;
		}
		throw $u(Qu.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
	}
	throw $u(Qu.NOT_SUPPORT_LOCALE_TYPE);
}
function rd(e, t, n) {
	return [.../* @__PURE__ */ new Set([n, ...K(t) ? t : X(t) ? Object.keys(t).filter((e) => e !== "default") : J(t) ? [t] : [n]])];
}
function id(e, t, n) {
	let r = J(n) ? n : bd, i = e, a;
	X(t) ? (i.__localeChainObjectCache ||= /* @__PURE__ */ new WeakMap(), a = i.__localeChainObjectCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainObjectCache.set(t, a))) : (i.__localeChainCache ||= /* @__PURE__ */ new Map(), a = i.__localeChainCache.get(t), a || (a = /* @__PURE__ */ new Map(), i.__localeChainCache.set(t, a)));
	let o = a.get(r);
	if (o) return o;
	let s = [], c = [n];
	for (; K(c);) c = ad(s, c, t);
	let l = K(t) || !Z(t) ? t : t.default ? t.default : null;
	return c = J(l) ? [l] : l, K(c) && ad(s, c, !1), a.set(r, s), s;
}
function ad(e, t, n) {
	let r = !0;
	for (let i = 0; i < t.length && Y(r); i++) J(t[i]) && (r = od(e, t[i], n));
	return r;
}
function od(e, t, n) {
	let r, i = t.split("-");
	do
		r = sd(e, i.join("-"), n), i.splice(-1, 1);
	while (i.length && r === !0);
	return r;
}
function sd(e, t, n) {
	let r = !1;
	if (!e.includes(t) && (r = !0, t)) {
		r = t[t.length - 1] !== "!";
		let i = t.replace(/!/g, "");
		e.push(i), (K(n) || Z(n)) && n[i] && (r = n[i]);
	}
	return r;
}
var cd = [];
cd[0] = {
	w: [0],
	i: [3, 0],
	"[": [4],
	o: [7]
}, cd[1] = {
	w: [1],
	".": [2],
	"[": [4],
	o: [7]
}, cd[2] = {
	w: [2],
	i: [3, 0],
	0: [3, 0]
}, cd[3] = {
	i: [3, 0],
	0: [3, 0],
	w: [1, 1],
	".": [2, 1],
	"[": [4, 1],
	o: [7, 1]
}, cd[4] = {
	"'": [5, 0],
	"\"": [6, 0],
	"[": [4, 2],
	"]": [1, 3],
	o: 8,
	l: [4, 0]
}, cd[5] = {
	"'": [4, 0],
	o: 8,
	l: [5, 0]
}, cd[6] = {
	"\"": [4, 0],
	o: 8,
	l: [6, 0]
};
var ld = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function ud(e) {
	return ld.test(e);
}
function dd(e) {
	let t = e.charCodeAt(0);
	return t === e.charCodeAt(e.length - 1) && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function fd(e) {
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
function pd(e) {
	let t = e.trim();
	return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : ud(t) ? dd(t) : "*" + t;
}
function md(e) {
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
			if (i = 0, o === void 0 || (o = pd(o), o === !1)) return !1;
			f[1]();
		}
	};
	function p() {
		let t = e[n + 1];
		if (r === 5 && t === "'" || r === 6 && t === "\"") return n++, s = "\\" + t, f[0](), !0;
	}
	for (; r !== null;) if (n++, a = e[n], !(a === "\\" && p())) {
		if (c = fd(a), d = cd[r], l = d[c] || d.l || 8, l === 8 || (r = l[0], l[1] !== void 0 && (u = f[l[1]], u && (s = a, u() === !1)))) return;
		if (r === 7) return t;
	}
}
var hd = /* @__PURE__ */ new Map();
function gd(e, t) {
	return X(e) ? Fc(e, t) : null;
}
function _d(e, t) {
	if (!X(e)) return null;
	let n = hd.get(t);
	if (n || (n = md(t), n && hd.set(t, n)), !n) return null;
	let r = n.length, i = e, a = 0;
	for (; a < r;) {
		let e = n[a];
		if (Fu.includes(e) && _u(i) || !X(i)) return null;
		let t = Fc(i, e);
		if (t === void 0 || q(i)) return null;
		i = t, a++;
	}
	return i;
}
var vd = {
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
vd.NOT_FOUND_KEY, vd.FALLBACK_TO_TRANSLATE, vd.CANNOT_FORMAT_NUMBER, vd.FALLBACK_TO_NUMBER_FORMAT, vd.CANNOT_FORMAT_DATE, vd.FALLBACK_TO_DATE_FORMAT, vd.EXPERIMENTAL_CUSTOM_MESSAGE_COMPILER, vd.INVALID_NUMBER_ARGUMENT, vd.INVALID_DATE_ARGUMENT;
var yd = "11.4.25", bd = "en-US", xd = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Sd() {
	return {
		upper: (e, t) => t === "text" && J(e) ? e.toUpperCase() : t === "vnode" && X(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
		lower: (e, t) => t === "text" && J(e) ? e.toLowerCase() : t === "vnode" && X(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
		capitalize: (e, t) => t === "text" && J(e) ? xd(e) : t === "vnode" && X(e) && "__v_isVNode" in e ? xd(e.children) : e
	};
}
var Cd;
function wd(e) {
	Cd = e;
}
var Td;
function Ed(e) {
	Td = e;
}
var Dd;
function Od(e) {
	Dd = e;
}
var kd = null, Ad = /* @__NO_SIDE_EFFECTS__ */ () => kd, jd = null, Md = (e) => {
	jd = e;
}, Nd = () => jd, Pd = 0;
function Fd(e = {}) {
	let t = q(e.onWarn) ? e.onWarn : Hc, n = J(e.version) ? e.version : yd, r = J(e.locale) || q(e.locale) ? e.locale : bd, i = q(r) ? bd : r, a = K(e.fallbackLocale) || Z(e.fallbackLocale) || J(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i, o = Z(e.messages) ? e.messages : Id(i), s = Z(e.datetimeFormats) ? e.datetimeFormats : Id(i), c = Z(e.numberFormats) ? e.numberFormats : Id(i), l = kc(G(), e.modifiers, Sd()), u = e.pluralRules || G(), d = q(e.missing) ? e.missing : null, f = Y(e.missingWarn) || Dc(e.missingWarn) ? e.missingWarn : !0, p = Y(e.fallbackWarn) || Dc(e.fallbackWarn) ? e.fallbackWarn : !0, m = !!e.fallbackFormat, h = !!e.unresolving, g = q(e.postTranslation) ? e.postTranslation : null, _ = Z(e.processor) ? e.processor : null, v = !Y(e.warnHtmlMessage) || e.warnHtmlMessage, y = !!e.escapeParameter, b = q(e.messageCompiler) ? e.messageCompiler : Cd, ee = q(e.messageResolver) ? e.messageResolver : Td || gd, x = q(e.localeFallbacker) ? e.localeFallbacker : Dd || rd, S = X(e.fallbackContext) ? e.fallbackContext : void 0, te = e, ne = X(te.__datetimeFormatters) ? te.__datetimeFormatters : /* @__PURE__ */ new Map(), re = X(te.__numberFormatters) ? te.__numberFormatters : /* @__PURE__ */ new Map(), ie = X(te.__meta) ? te.__meta : {};
	Pd++;
	let C = {
		version: n,
		cid: Pd,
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
		messageResolver: ee,
		localeFallbacker: x,
		fallbackContext: S,
		onWarn: t,
		__meta: ie
	};
	return C.datetimeFormats = s, C.numberFormats = c, C.__datetimeFormatters = ne, C.__numberFormatters = re, __INTLIFY_PROD_DEVTOOLS__ && Yu(C, n, ie), C;
}
var Id = (e) => ({ [e]: G() });
function Ld(e, t, n, r, i) {
	let { missing: a, onWarn: o } = e;
	if (a !== null) {
		let r = a(e, n, t, i);
		return J(r) ? r : t;
	}
	return t;
}
function Rd(e, t) {
	let n = e;
	X(t) ? n.__localeChainObjectCache?.delete(t) : n.__localeChainCache?.delete(t);
}
function zd(e, t, n) {
	Rd(e, n), e.fallbackContext && Rd(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function Bd(e, t) {
	return e !== t && e.split("-")[0] === t.split("-")[0];
}
function Vd(e, t) {
	let n = t.indexOf(e);
	if (n === -1) return !1;
	for (let r = n + 1; r < t.length; r++) if (Bd(e, t[r])) return !0;
	return !1;
}
function Hd(e, t, n, r, i, a, o) {
	let { fallbackLocale: s, localeFallbacker: c, onWarn: l } = e, u = c(e, s, n);
	for (let n = 0; n < u.length; n++) {
		let a = u[n];
		if (Z(Fc(Fc(r, a) || {}, t)) && J(a)) return a;
		Ld(e, t, a, i, o);
	}
	return null;
}
function Ud(e, t, n) {
	let r = `${e}__${t}`;
	return Z(n) && !Oc(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Wd(e, t, n) {
	for (let r in n) {
		let n = `${t}__${r}`;
		for (let t of e.keys()) (t === n || t.startsWith(`${n}__`)) && e.delete(t);
	}
}
function Gd(e, t, n, r) {
	let [, i, a, o] = e, s = n;
	return J(i) ? t.key = i : Z(i) && Object.keys(i).forEach((e) => {
		r.includes(e) ? s[e] = i[e] : t[e] = i[e];
	}), J(a) ? t.locale = a : Z(a) && (s = a), Z(o) && (s = o), s;
}
var Kd = typeof Intl < "u";
Kd && Intl.DateTimeFormat, Kd && Intl.NumberFormat;
function qd(e, ...t) {
	let { datetimeFormats: n, unresolving: r, onWarn: i } = e, { __datetimeFormatters: a } = e;
	if (!J(t[0]) && !Ec(t[0]) && !Tc(t[0])) return "";
	let [o, s, c, l] = Yd(...t), u = Y(c.missingWarn) ? c.missingWarn : e.missingWarn, d = Y(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, f = !!c.part, p = ed(e, c);
	if (!J(o) || o === "") {
		let e = new Intl.DateTimeFormat(p.replace(/!/g, ""), l);
		return f ? e.formatToParts(s) : e.format(s);
	}
	let m = Hd(e, o, p, n, u, d, "datetime format");
	if (!J(m)) return r ? -1 : o;
	let h = n[m][o], g = Ud(m, o, l), _ = a.get(g);
	return _ || (_ = new Intl.DateTimeFormat(m, kc({}, h, l)), a.set(g, _)), f ? _.formatToParts(s) : _.format(s);
}
var Jd = [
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
function Yd(...e) {
	let [t] = e, n = G(), r = G(), i;
	if (J(t)) {
		let e = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
		if (!e) throw $u(Qu.INVALID_ISO_DATE_ARGUMENT);
		let n = e[3] ? e[3].trim().startsWith("T") ? `${e[1].trim()}${e[3].trim()}` : `${e[1].trim()}T${e[3].trim()}` : e[1].trim();
		i = new Date(n);
		try {
			i.toISOString();
		} catch {
			throw $u(Qu.INVALID_ISO_DATE_ARGUMENT);
		}
	} else if (Ec(t)) {
		if (isNaN(t.getTime())) throw $u(Qu.INVALID_DATE_ARGUMENT);
		i = t;
	} else if (Tc(t)) i = t;
	else throw $u(Qu.INVALID_ARGUMENT);
	let a = Gd(e, n, r, Jd);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function Xd(e, t, n) {
	Wd(e.__datetimeFormatters, t, n);
}
function Zd(e, ...t) {
	let { numberFormats: n, unresolving: r, onWarn: i } = e, { __numberFormatters: a } = e;
	if (!Tc(t[0])) return "";
	let [o, s, c, l] = $d(...t), u = Y(c.missingWarn) ? c.missingWarn : e.missingWarn, d = Y(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, f = !!c.part, p = ed(e, c);
	if (!J(o) || o === "") {
		let e = new Intl.NumberFormat(p.replace(/!/g, ""), l);
		return f ? e.formatToParts(s) : e.format(s);
	}
	let m = Hd(e, o, p, n, u, d, "number format");
	if (!J(m)) return r ? -1 : o;
	let h = n[m][o], g = Ud(m, o, l), _ = a.get(g);
	return _ || (_ = new Intl.NumberFormat(m, kc({}, h, l)), a.set(g, _)), f ? _.formatToParts(s) : _.format(s);
}
var Qd = [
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
function $d(...e) {
	let [t] = e, n = G(), r = G();
	if (!Tc(t)) throw $u(Qu.INVALID_ARGUMENT);
	let i = t, a = Gd(e, n, r, Qd);
	return [
		n.key || "",
		i,
		n,
		a
	];
}
function ef(e, t, n) {
	Wd(e.__numberFormatters, t, n);
}
var tf = (e) => e, nf = (e) => "", rf = "text", af = (e) => e.length === 0 ? "" : Vc(e), of = Bc;
function sf(e, t) {
	return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function cf(e) {
	let t = Tc(e.pluralIndex) ? e.pluralIndex : -1;
	return Tc(e.named?.count) ? e.named.count : Tc(e.named?.n) ? e.named.n : t;
}
function lf(e = {}) {
	let t = e.locale, n = cf(e), r = J(t) && e.pluralRules && q(Fc(e.pluralRules, t)) ? e.pluralRules[t] : sf, i = r === sf ? void 0 : sf, a = (e) => e[r(n, e.length, i)], o = e.list || [], s = (e) => o[e], c = e.named || G(), l = Tc(e.pluralIndex), u = (t) => {
		let n = Ic(t) ? Fc(c, t) : c[t];
		return l && !n && (t === "count" || t === "n") ? e.pluralIndex : n;
	};
	function d(t, n) {
		return (q(e.messages) ? e.messages(t, !!n) : X(e.messages) ? e.messages[t] : !1) || (e.parent ? e.parent.message(t) : nf);
	}
	let f = (t) => e.modifiers ? Fc(e.modifiers, t) : tf, p = q(e.processor?.normalize) ? e.processor.normalize : af, m = q(e.processor?.interpolate) ? e.processor.interpolate : of, h = {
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
		type: J(e.processor?.type) ? e.processor.type : rf,
		interpolate: m,
		normalize: p,
		values: kc(G(), o, c, l ? {
			count: u("count"),
			n: u("n")
		} : {})
	};
	return h;
}
var uf = () => "", df = (e) => q(e), ff = (e) => J(e) || _u(e) || df(e);
function pf(e, ...t) {
	let { fallbackFormat: n, postTranslation: r, unresolving: i, messageCompiler: a, fallbackLocale: o, messages: s } = e, [c, l] = bf(...t), u = Y(l.missingWarn) ? l.missingWarn : e.missingWarn, d = Y(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, f = Y(l.escapeParameter) ? l.escapeParameter : e.escapeParameter, p = !!l.resolvedMessage, m = J(l.default) || Y(l.default) ? Y(l.default) ? a ? c : () => c : l.default : n ? a ? c : () => c : null, h = n || m != null && (J(m) || q(m)), g = ed(e, l);
	f && mf(l);
	let [_, v, y] = p ? [
		c,
		g,
		Fc(s, g) || G()
	] : _f(e, c, g, o, d, u), b = _, ee = c;
	if (!p && !ff(b) && h && (b = m, ee = b), !p && (!ff(b) || !J(v))) return i ? -1 : c;
	let x = !1, S = df(b) ? b : vf(e, c, v, b, ee, () => {
		x = !0;
	});
	if (x) return b;
	let te = e.processor == null ? S[Vu] : void 0, ne = yf(e, S, te === void 0 ? lf(Sf(e, v, y, l, f)) : void 0, te), re = r ? r(ne, c) : ne;
	if (f && J(re) && (re = Al(re)), __INTLIFY_PROD_DEVTOOLS__) {
		let t = {
			timestamp: Date.now(),
			key: J(c) ? c : df(b) ? b.key : "",
			locale: v || (df(b) ? b.locale : ""),
			format: J(b) ? b : df(b) ? b.source : "",
			message: re
		};
		t.meta = kc({}, e.__meta, /* @__PURE__ */ Ad() || {}), Xu(t);
	}
	return re;
}
function mf(e) {
	if (K(e.list) && (e.list = e.list.map((e) => J(e) ? Uc(e) : e)), X(e.named)) {
		let t = e.named, n = G();
		for (let e of Object.keys(t)) {
			let r = t[e];
			n[e] = J(r) ? Uc(r) : r;
		}
		e.named = n;
	}
}
function hf(e) {
	return J(e) ? e : Uc(Bc(e));
}
function gf(e, t) {
	return !t || q(e?.interpolate) ? e : kc({}, e, { interpolate: hf });
}
function _f(e, t, n, r, i, a) {
	let { messages: o, onWarn: s, messageResolver: c, localeFallbacker: l } = e, u = l(e, r, n), d = G(), f, p = null;
	for (let n = 0; n < u.length && (f = u[n], d = Fc(o, f) || G(), (p = c(d, t)) === null && (p = Fc(d, t)), !ff(p)); n++) if (!Vd(f, u)) {
		let n = Ld(e, t, f, a, "translate");
		n !== t && (p = n);
	}
	return [
		p,
		f,
		d
	];
}
function vf(e, t, n, r, i, a) {
	let { messageCompiler: o, warnHtmlMessage: s } = e;
	if (df(r)) {
		let e = r;
		return e.locale = e.locale || n, e.key = e.key || t, e;
	}
	if (o == null) {
		let e = (() => r);
		return e.locale = n, e.key = t, e;
	}
	let c = o(r, xf(e, n, i, r, s, a));
	return c.locale = n, c.key = t, c.source = r, c;
}
function yf(e, t, n, r) {
	return n ? t(n) : r;
}
function bf(...e) {
	let [t, n, r] = e, i = G();
	if (!J(t) && !Tc(t) && !df(t) && !_u(t)) throw $u(Qu.INVALID_ARGUMENT);
	let a = Tc(t) ? String(t) : (df(t), t);
	return Tc(n) ? i.plural = n : J(n) ? i.default = n : Z(n) && !Oc(n) ? i.named = n : K(n) && (i.list = n), Tc(r) ? i.plural = r : J(r) ? i.default = r : Z(r) && kc(i, r), [a, i];
}
function xf(e, t, n, r, i, a) {
	return {
		locale: t,
		key: n,
		warnHtmlMessage: i,
		onError: (e) => {
			throw a && a(e), e;
		},
		onCacheKey: (e) => Cc(t, n, e)
	};
}
function Sf(e, t, n, r, i) {
	let { modifiers: a, pluralRules: o, messageResolver: s, fallbackLocale: c, fallbackWarn: l, missingWarn: u, fallbackContext: d } = e, f = {
		locale: t,
		modifiers: a,
		pluralRules: o,
		messages: (r, i) => {
			let a = s(n, r);
			if (a == null && (d || i)) {
				let [n, , i] = _f(d || e, r, t, c, l, u);
				a = n ?? s(i, r);
			}
			if (J(a) || _u(a)) {
				let n = !1, i = vf(e, r, t, a, r, () => {
					n = !0;
				});
				return n ? uf : i;
			}
			return df(a) ? a : uf;
		}
	}, p = gf(e.processor, i);
	return p && (f.processor = p), r.list && (f.list = r.list), r.named && (f.named = r.named), Tc(r.plural) && (f.pluralIndex = r.plural), f;
}
gu();
// node_modules/vue-i18n/dist/vue-i18n.mjs
var Cf = "11.4.25";
function wf() {
	typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (Mc().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (Mc().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Mc().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Mc().__INTLIFY_PROD_DEVTOOLS__ = !1);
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
function Tf(e, ...t) {
	return Fl(e, null, void 0);
}
$.UNEXPECTED_RETURN_TYPE, $.INVALID_ARGUMENT, $.MUST_BE_CALL_SETUP_TOP, $.NOT_INSTALLED, $.UNEXPECTED_ERROR, $.REQUIRED_VALUE, $.INVALID_VALUE, $.CANNOT_SETUP_VUE_DEVTOOLS_PLUGIN, $.NOT_INSTALLED_WITH_PROVIDE, $.NOT_COMPATIBLE_LEGACY_VUE_I18N, $.NOT_AVAILABLE_COMPOSITION_IN_LEGACY;
var Ef = /* #__PURE__*/ Sc("__translateVNode"), Df = /* #__PURE__*/ Sc("__datetimeParts"), Of = /* #__PURE__*/ Sc("__numberParts"), kf = Sc("__setPluralRules");
Sc("__intlifyMeta");
var Af = /* #__PURE__*/ Sc("__injectWithOption"), jf = /* #__PURE__*/ Sc("__dispose"), Mf = {
	FALLBACK_TO_ROOT: 10,
	NOT_FOUND_PARENT_SCOPE: 11,
	IGNORE_OBJ_FLATTEN: 12,
	DEPRECATE_LEGACY_MODE: 13,
	DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE: 14,
	DUPLICATE_USE_I18N_CALLING: 15,
	IGNORE_UNSAFE_LOCALE: 16
};
Mf.FALLBACK_TO_ROOT, Mf.NOT_FOUND_PARENT_SCOPE, Mf.IGNORE_OBJ_FLATTEN, Mf.DEPRECATE_LEGACY_MODE, Mf.DEPRECATE_TRANSLATE_CUSTOME_DIRECTIVE, Mf.DUPLICATE_USE_I18N_CALLING, Mf.IGNORE_UNSAFE_LOCALE;
var Nf = null;
{
	let e = Mc().__VUE_INSTANCE_SETTERS__;
	K(e) && e.push((e) => {
		Nf = e;
	});
}
function Pf(e) {
	return !!Ic(e);
}
function Ff(e) {
	if (!X(e) || _u(e)) return e;
	for (let t in e) if (Pc(e, t)) {
		if (!t.includes(".")) X(e[t]) && Ff(e[t]);
		else {
			let n = t.split("."), r = n.length - 1, i = e, a = !1;
			for (let e = 0; e < r; e++) {
				if (n[e] === "__proto__") throw Error(`unsafe key: ${n[e]}`);
				if (n[e] in i || (i[n[e]] = G()), !X(i[n[e]]) || _u(i[n[e]]) && (Fu.includes(n[e + 1]) || n[e + 1] === "cacheKey")) {
					a = !0;
					break;
				}
				i = i[n[e]];
			}
			a || (i[n[r]] = e[t], delete e[t]);
			let o = i[n[r]];
			X(o) && Ff(o);
		}
	}
	return e;
}
function If(e, t) {
	let { messages: n, __i18n: r, messageResolver: i, flatJson: a } = t, o = Z(n) ? n : K(r) ? G() : { [e]: G() };
	if (K(r) && r.forEach((e) => {
		if ("locale" in e && "resource" in e) {
			let { locale: t, resource: n } = e;
			if (t) {
				if (Pf(t)) return;
				o[t] = Fc(o, t) || G(), Ml(n, o[t]);
			} else Ml(n, o);
		} else J(e) && Ml(JSON.parse(e), o);
	}), i == null && a) for (let e in o) Pc(o, e) && Ff(o[e]);
	return o;
}
function Lf(e) {
	return e.type;
}
function Rf(e, t, n) {
	let r = X(t.messages) ? t.messages : G();
	"__i18nGlobal" in n && (r = If(e.locale.value, {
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
function zf(e) {
	return V(ao, null, e, 0);
}
function Bf() {
	return Nf ?? No();
}
function Vf(e) {
	return e.scope;
}
function Hf(e, t) {
	let n = Vf(e);
	n.active ? n.run(() => Rt(t)) : t();
}
var Uf = () => [], Wf = () => !1, Gf = 0;
function Kf(e) {
	return ((t, n, r, i) => e(n, r, Bf() || void 0, i));
}
function qf(e = {}) {
	let { __root: t, __injectWithOption: n } = e, r = t === void 0, i = e.flatJson, a = xc ? P : sr, o = !Y(e.inheritLocale) || e.inheritLocale, s = a(t && o ? t.locale.value : J(e.locale) ? e.locale : bd), c = a(t && o ? t.fallbackLocale.value : J(e.fallbackLocale) || K(e.fallbackLocale) || Z(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s.value), l = a(If(s.value, e)), u = a(Z(e.datetimeFormats) ? e.datetimeFormats : { [s.value]: {} }), d = a(Z(e.numberFormats) ? e.numberFormats : { [s.value]: {} }), f = t ? t.missingWarn : Y(e.missingWarn) || Dc(e.missingWarn) ? e.missingWarn : !0, p = t ? t.fallbackWarn : Y(e.fallbackWarn) || Dc(e.fallbackWarn) ? e.fallbackWarn : !0, m = t ? t.fallbackRoot : !Y(e.fallbackRoot) || e.fallbackRoot, h = !!e.fallbackFormat, g = q(e.missing) ? e.missing : null, _ = q(e.missing) ? Kf(e.missing) : null, v = q(e.postTranslation) ? e.postTranslation : null, y = t ? t.warnHtmlMessage : !Y(e.warnHtmlMessage) || e.warnHtmlMessage, b = !!e.escapeParameter, ee = t ? t.modifiers : Z(e.modifiers) ? e.modifiers : {}, x = e.pluralRules || t && t.pluralRules, S;
	S = (() => {
		r && Md(null);
		let t = {
			version: Cf,
			locale: s.value,
			fallbackLocale: c.value,
			messages: l.value,
			modifiers: ee,
			pluralRules: x,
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
		let n = Fd(t);
		return r && Md(n), n;
	})(), zd(S, s.value, c.value);
	function te() {
		return [
			s.value,
			c.value,
			l.value,
			u.value,
			d.value
		];
	}
	let ne = W({
		get: () => s.value,
		set: (e) => {
			S.locale = e, s.value = e;
		}
	});
	function re(e) {
		r || (S.fallbackContext = Nd());
		try {
			return e();
		} finally {
			r || (S.fallbackContext = void 0);
		}
	}
	function ie(e) {
		re(() => zd(S, s.value, e));
	}
	let C = W({
		get: () => c.value,
		set: (e) => {
			c.value = e, S.fallbackLocale = c.value, ie(c.value);
		}
	}), ae = W(() => l.value), oe = /* #__PURE__*/ W(() => u.value), w = /* #__PURE__*/ W(() => d.value);
	function se() {
		return q(v) ? v : null;
	}
	function ce(e) {
		v = e, S.postTranslation = e;
	}
	function le() {
		return g;
	}
	function ue(e) {
		e !== null && (_ = Kf(e)), g = e, S.missing = _;
	}
	let de = (e, n, r, i, a, o) => {
		te();
		let s;
		try {
			__INTLIFY_PROD_DEVTOOLS__, s = re(() => e(S));
		} finally {
			__INTLIFY_PROD_DEVTOOLS__;
		}
		if (r !== "translate exists" && Tc(s) && s === -1 || r === "translate exists" && !s) {
			let [e, r] = n();
			return t && m ? i(t) : a(e);
		}
		if (o(s)) return s;
		/* istanbul ignore next */
		throw Tf($.UNEXPECTED_RETURN_TYPE);
	};
	function fe(...e) {
		return de((t) => Reflect.apply(pf, null, [t, ...e]), () => bf(...e), "translate", (t) => Reflect.apply(t.t, t, [...e]), (e) => e, (e) => J(e));
	}
	function pe(e) {
		return e.map((e) => J(e) || Tc(e) || Y(e) ? zf(String(e)) : e);
	}
	let me = {
		normalize: pe,
		interpolate: (e) => e,
		type: "vnode"
	};
	function he(e) {
		x = e, S.pluralRules = x;
	}
	function ge(e, t) {
		let n = ve(e), r = S.messageResolver(n, t);
		return r === null ? Fc(n, t) : r;
	}
	function _e(e) {
		let t = null, n = S.localeFallbacker(S, c.value, s.value);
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
		return Fc(l.value, e) || {};
	}
	function ye(e, t) {
		Pf(e) || (i && Ff(t), l.value[e] = t, S.messages = l.value);
	}
	function be(e, t) {
		Pf(e) || (l.value[e] = Fc(l.value, e) || {}, i && Ff(t), Ml(t, l.value[e]), S.messages = l.value);
	}
	Gf++, $r(c, () => ie(c.value), {
		deep: !0,
		flush: "sync"
	}), t && xc && ($r(t.locale, (e) => {
		o && (s.value = e, S.locale = e, zd(S, s.value, c.value));
	}), $r(t.fallbackLocale, (e) => {
		o && (c.value = e, S.fallbackLocale = c.value, zd(S, s.value, c.value));
	}));
	let T = {
		id: Gf,
		locale: ne,
		fallbackLocale: C,
		get inheritLocale() {
			return o;
		},
		set inheritLocale(e) {
			o = e, e && t && (ne.value = t.locale.value, C.value = t.fallbackLocale.value);
		},
		get availableLocales() {
			return Object.keys(l.value).sort();
		},
		messages: ae,
		get modifiers() {
			return ee;
		},
		get pluralRules() {
			return x || {};
		},
		get isGlobal() {
			return r;
		},
		get missingWarn() {
			return f;
		},
		set missingWarn(e) {
			f = e, S.missingWarn = f;
		},
		get fallbackWarn() {
			return p;
		},
		set fallbackWarn(e) {
			p = e, S.fallbackWarn = p;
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
			h = e, S.fallbackFormat = h;
		},
		get warnHtmlMessage() {
			return y;
		},
		set warnHtmlMessage(e) {
			y = e, S.warnHtmlMessage = e;
		},
		get escapeParameter() {
			return b;
		},
		set escapeParameter(e) {
			b = e, S.escapeParameter = e;
		},
		t: fe,
		getLocaleMessage: ve,
		setLocaleMessage: ye,
		mergeLocaleMessage: be,
		getPostTranslationHandler: se,
		setPostTranslationHandler: ce,
		getMissingHandler: le,
		setMissingHandler: ue,
		[kf]: he
	};
	return T.datetimeFormats = oe, T.numberFormats = w, T.rt = function(...e) {
		let [t, n, r] = e;
		if (r && !X(r)) throw Tf($.INVALID_ARGUMENT);
		return fe(t, n, kc({ resolvedMessage: !0 }, r || {}));
	}, T.te = function(e, t) {
		return de(() => {
			if (!e) return !1;
			let n = J(t) ? t : s.value, r = J(t) ? [n] : S.localeFallbacker(S, c.value, n);
			for (let t = 0; t < r.length; t++) if (ff(ge(r[t], e))) return !0;
			return !1;
		}, () => [e], "translate exists", (n) => Reflect.apply(n.te, n, [e, t]), Wf, (e) => Y(e));
	}, T.tm = function(e) {
		return _e(e) ?? (t && t.tm(e) || {});
	}, T.d = function(...e) {
		return de((t) => Reflect.apply(qd, null, [t, ...e]), () => Yd(...e), "datetime format", (t) => Reflect.apply(t.d, t, [...e]), () => "", (e) => J(e) || K(e));
	}, T.n = function(...e) {
		return de((t) => Reflect.apply(Zd, null, [t, ...e]), () => $d(...e), "number format", (t) => Reflect.apply(t.n, t, [...e]), () => "", (e) => J(e) || K(e));
	}, T.getDateTimeFormat = function(e) {
		return Fc(u.value, e) || {};
	}, T.setDateTimeFormat = function(e, t) {
		Pf(e) || (u.value[e] = t, S.datetimeFormats = u.value, Xd(S, e, t));
	}, T.mergeDateTimeFormat = function(e, t) {
		Pf(e) || (u.value[e] = kc(Fc(u.value, e) || {}, t), S.datetimeFormats = u.value, Xd(S, e, t));
	}, T.getNumberFormat = function(e) {
		return Fc(d.value, e) || {};
	}, T.setNumberFormat = function(e, t) {
		Pf(e) || (d.value[e] = t, S.numberFormats = d.value, ef(S, e, t));
	}, T.mergeNumberFormat = function(e, t) {
		Pf(e) || (d.value[e] = kc(Fc(d.value, e) || {}, t), S.numberFormats = d.value, ef(S, e, t));
	}, T[Af] = n, T[Ef] = function(...e) {
		return de((t) => {
			let n, r = t;
			try {
				r.processor = me, n = Reflect.apply(pf, null, [r, ...e]);
			} finally {
				r.processor = null;
			}
			return n;
		}, () => bf(...e), "translate", (t) => t[Ef](...e), (e) => [zf(e)], (e) => K(e));
	}, T[Df] = function(...e) {
		return de((t) => Reflect.apply(qd, null, [t, ...e]), () => Yd(...e), "datetime format", (t) => t[Df](...e), Uf, (e) => J(e) || K(e));
	}, T[Of] = function(...e) {
		return de((t) => Reflect.apply(Zd, null, [t, ...e]), () => $d(...e), "number format", (t) => t[Of](...e), Uf, (e) => J(e) || K(e));
	}, T;
}
var Jf = /* @__PURE__ */ new WeakMap();
function Yf(e) {
	if (!Dc(e)) return !e;
	let t = Jf.get(e);
	return t || (t = RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), Jf.set(e, t), Jf.set(t, e)), t;
}
function Xf(e) {
	let t = J(e.locale) ? e.locale : bd, n = J(e.fallbackLocale) || K(e.fallbackLocale) || Z(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, r = q(e.missing) ? e.missing : void 0, i = Y(e.silentTranslationWarn) || Dc(e.silentTranslationWarn) ? Yf(e.silentTranslationWarn) : !0, a = Y(e.silentFallbackWarn) || Dc(e.silentFallbackWarn) ? Yf(e.silentFallbackWarn) : !0, o = !Y(e.fallbackRoot) || e.fallbackRoot, s = !!e.formatFallbackMessages, c = Z(e.modifiers) ? e.modifiers : {}, l = e.pluralizationRules, u = q(e.postTranslation) ? e.postTranslation : void 0, d = !J(e.warnHtmlInMessage) || e.warnHtmlInMessage !== "off", f = !!e.escapeParameterHtml, p = !Y(e.sync) || e.sync, m = e.messages;
	if (Z(e.sharedMessages)) {
		let t = e.sharedMessages;
		m = Object.keys(t).reduce((e, n) => (Pf(n) || kc(Fc(e, n) || (e[n] = {}), t[n]), e), m || {});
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
function Zf(e = {}) {
	let t = qf(Xf(e)), { __extender: n } = e, r = {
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
			return Yf(t.missingWarn);
		},
		set silentTranslationWarn(e) {
			t.missingWarn = Yf(e);
		},
		get silentFallbackWarn() {
			return Yf(t.fallbackWarn);
		},
		set silentFallbackWarn(e) {
			t.fallbackWarn = Yf(e);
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
function Qf(e, t, n) {
	return {
		beforeCreate() {
			let r = Bf();
			/* istanbul ignore if */
			if (!r) throw Tf($.UNEXPECTED_ERROR);
			let i = this.$options;
			if (i.i18n) {
				let r = kc({}, i.i18n);
				if (i.__i18n && (r.__i18n = i.__i18n), r.__root = t, this === this.$root) this.$i18n = $f(e, r);
				else {
					r.__injectWithOption = !0, r.__extender = n.__vueI18nExtend, this.$i18n = Zf(r);
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else if (i.__i18n) {
				if (this === this.$root) this.$i18n = $f(e, i);
				else {
					this.$i18n = Zf({
						__i18n: i.__i18n,
						__injectWithOption: !0,
						__extender: n.__vueI18nExtend,
						__root: t
					});
					let e = this.$i18n;
					e.__extender && (e.__disposer = e.__extender(this.$i18n));
				}
			} else this.$i18n = e;
			i.__i18nGlobal && Rf(t, i, i), this.$t = (...e) => this.$i18n.t(...e), this.$rt = (...e) => this.$i18n.rt(...e), this.$te = (e, t) => this.$i18n.te(e, t), this.$d = (...e) => this.$i18n.d(...e), this.$n = (...e) => this.$i18n.n(...e), this.$tm = (e) => this.$i18n.tm(e), n.__setInstance(r, this.$i18n);
			let a = this.$i18n;
			Hf(r, () => {
				a.__disposer && (a.__disposer(), delete a.__disposer, delete a.__extender), n.__deleteInstance(r);
			});
		},
		mounted() {},
		unmounted() {
			let e = Bf();
			/* istanbul ignore if */
			if (!e) throw Tf($.UNEXPECTED_ERROR);
			let t = this.$i18n;
			t && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, t?.__disposer && (t.__disposer(), delete t.__disposer, delete t.__extender), n.__deleteInstance(e), delete this.$i18n);
		}
	};
}
function $f(e, t) {
	e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[kf](t.pluralizationRules || e.pluralizationRules);
	let n = If(e.locale, {
		messages: t.messages,
		__i18n: t.__i18n
	});
	return Object.keys(n).forEach((t) => e.mergeLocaleMessage(t, n[t])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((n) => e.mergeDateTimeFormat(n, t.datetimeFormats[n])), t.numberFormats && Object.keys(t.numberFormats).forEach((n) => e.mergeNumberFormat(n, t.numberFormats[n])), e;
}
var ep = {
	tag: { type: [String, Object] },
	locale: { type: String },
	scope: {
		type: String,
		validator: (e) => e === "parent" || e === "global",
		default: "parent"
	},
	i18n: { type: Object }
};
function tp({ slots: e }, t) {
	return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((e, t) => [...e, ...t.type === L ? t.children : [t]], []) : t.reduce((t, n) => {
		let r = e[n];
		return r && (t[n] = r()), t;
	}, G());
}
function np() {
	return L;
}
var rp = /* @__PURE__ */ ui({
	name: "i18n-t",
	props: kc({
		keypath: {
			type: String,
			required: !0
		},
		plural: {
			type: [Number, String],
			validator: (e) => Tc(e) || !isNaN(e)
		}
	}, ep),
	setup(e, t) {
		let { slots: n, attrs: r } = t, i = e.i18n || mp({
			useScope: e.scope,
			__useComponent: !0
		});
		return () => {
			let a = () => {
				let r = Object.keys(n).filter((e) => e[0] !== "_"), a = G();
				e.locale && (a.locale = e.locale), e.plural !== void 0 && (a.plural = J(e.plural) ? +e.plural : e.plural);
				let o = tp(t, r);
				return i[Ef](e.keypath, o, a);
			}, o = kc(G(), r), s = J(e.tag) || X(e.tag) ? e.tag : np();
			return X(s) ? Xo(s, o, { default: a }) : Xo(s, o, a());
		};
	}
});
function ip(e) {
	return K(e) && !J(e[0]);
}
function ap(e, t, n, r) {
	let { slots: i, attrs: a } = t;
	return () => {
		let t = () => {
			let t = { part: !0 }, a = G();
			e.locale && (t.locale = e.locale), J(e.format) ? t.key = e.format : X(e.format) && (J(e.format.key) && (t.key = e.format.key), a = Object.keys(e.format).reduce((t, r) => n.includes(r) ? kc(G(), t, { [r]: e.format[r] }) : t, G()));
			let o = r(e.value, t, a), s = [t.key];
			return K(o) ? s = o.map((e, t) => {
				let n = i[e.type], r = n ? n({
					[e.type]: e.value,
					index: t,
					parts: o
				}) : [e.value];
				return ip(r) && (r[0].key = `${e.type}-${t}`), r;
			}) : J(o) && (s = [o]), s;
		}, o = kc(G(), a), s = J(e.tag) || X(e.tag) ? e.tag : np();
		return X(s) ? Xo(s, o, { default: t }) : Xo(s, o, t());
	};
}
var op = /* @__PURE__ */ ui({
	name: "i18n-n",
	props: kc({
		value: {
			type: Number,
			required: !0
		},
		format: { type: [String, Object] }
	}, ep),
	setup(e, t) {
		let n = e.i18n || mp({
			useScope: e.scope,
			__useComponent: !0
		});
		return ap(e, t, Qd, (...e) => n[Of](...e));
	}
});
function sp(e, t) {
	let n = e;
	if (e.mode === "composition") return n.__getInstance(t) || e.global;
	{
		let r = n.__getInstance(t);
		return r == null ? e.global.__composer : r.__composer;
	}
}
function cp(e) {
	let t = (t) => {
		let { instance: n, value: r } = t;
		/* istanbul ignore if */
		if (!n || !n.$) throw Tf($.UNEXPECTED_ERROR);
		let i = sp(e, n.$), a = lp(r);
		return [Reflect.apply(i.t, i, [...up(a)]), i];
	};
	return {
		created: (e, n) => {
			let [r, i] = t(n);
			if (xc) {
				let t = Vf(n.instance.$);
				t.active && (e.__i18nWatcher = t.run(() => $r(i.locale, () => {
					n.instance && n.instance.$forceUpdate();
				})));
			}
			e.__composer = i, e.textContent = r;
		},
		unmounted: (e) => {
			xc && e.__i18nWatcher && (e.__i18nWatcher(), e.__i18nWatcher = void 0, delete e.__i18nWatcher), e.__composer && (e.__composer = void 0, delete e.__composer);
		},
		beforeUpdate: (e, { value: t }) => {
			if (e.__composer) {
				let n = e.__composer, r = lp(t);
				e.textContent = Reflect.apply(n.t, n, [...up(r)]);
			}
		},
		getSSRProps: (e) => {
			let [n] = t(e);
			return { textContent: n };
		}
	};
}
function lp(e) {
	if (J(e)) return { path: e };
	if (Z(e)) {
		if (!("path" in e)) throw Tf($.REQUIRED_VALUE, "path");
		return e;
	}
	throw Tf($.INVALID_VALUE);
}
function up(e) {
	let { path: t, locale: n, args: r, choice: i, plural: a } = e, o = {}, s = r || {};
	return J(n) && (o.locale = n), Tc(i) && (o.plural = i), Tc(a) && (o.plural = a), [
		t,
		s,
		o
	];
}
function dp(e, t, ...n) {
	let r = Z(n[0]) ? n[0] : {};
	(!Y(r.globalInstall) || r.globalInstall) && ([rp.name, "I18nT"].forEach((t) => e.component(t, rp)), [op.name, "I18nN"].forEach((t) => e.component(t, op)), [Tp.name, "I18nD"].forEach((t) => e.component(t, Tp))), e.directive("t", cp(t));
}
var fp = /* #__PURE__*/ Sc("global-vue-i18n");
function pp(e = {}) {
	let t = __VUE_I18N_LEGACY_API__ && Y(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = !Y(e.globalInjection) || e.globalInjection, r = /* @__PURE__ */ new Map(), [i, a] = hp(e, t), o = /* #__PURE__*/ Sc("");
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
			!t && n && (i = wp(e, u.global)), __VUE_I18N_FULL_INSTALL__ && dp(e, u, ...r), __VUE_I18N_LEGACY_API__ && t && e.mixin(Qf(a, a.__composer, u));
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
function mp(e = {}) {
	let t = Bf();
	if (t == null) throw Tf($.MUST_BE_CALL_SETUP_TOP);
	if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__) throw Tf($.NOT_INSTALLED);
	let n = gp(t), r = vp(n), i = Lf(t), a = _p(e, i);
	if (a === "global") return Rf(r, e, i), r;
	if (a === "parent") {
		let i = yp(n, t, e.__useComponent);
		return i ??= r, i;
	}
	if (a === "isolated") {
		if (n.mode !== "composition") throw Tf($.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
		let i = n, a = kc({}, e);
		a.__root = yp(n, t) || r;
		let o = qf(a);
		return i.__composerExtend && (o[jf] = i.__composerExtend(o)), Lt() && Rt(() => {
			let e = o[jf];
			e && (e(), delete o[jf]);
		}), o;
	}
	let o = n, s = o.__getInstance(t);
	if (s == null) {
		let n = kc({}, e);
		"__i18n" in i && (n.__i18n = i.__i18n), r && (n.__root = r), s = qf(n), o.__composerExtend && (s[jf] = o.__composerExtend(s)), o.__setInstance(t, s), xp(o, t, s);
	}
	return s;
}
function hp(e, t) {
	let n = It(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => Zf(e)) : n.run(() => qf(e));
	if (r == null) throw Tf($.UNEXPECTED_ERROR);
	return [n, r];
}
function gp(e) {
	let t = Yr(e.isCE ? fp : e.appContext.app.__VUE_I18N_SYMBOL__);
	/* istanbul ignore if */
	if (!t) throw Tf(e.isCE ? $.NOT_INSTALLED_WITH_PROVIDE : $.UNEXPECTED_ERROR);
	return t;
}
function _p(e, t) {
	return Oc(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function vp(e) {
	return e.mode === "composition" ? e.global : e.global.__composer;
}
function yp(e, t, n = !1) {
	let r = null, i = t.root, a = bp(t, n);
	for (; a != null;) {
		let t = e;
		if (e.mode === "composition") r = t.__getInstance(a);
		else if (__VUE_I18N_LEGACY_API__) {
			let e = t.__getInstance(a);
			e != null && (r = e.__composer, n && r && !r[Af] && (r = null));
		}
		if (r != null || i === a) break;
		a = a.parent;
	}
	return r;
}
function bp(e, t = !1) {
	return e == null ? null : t && e.vnode.ctx || e.parent;
}
function xp(e, t, n) {
	Ti(() => {}, t), Hf(t, () => {
		let r = n;
		e.__deleteInstance(t);
		let i = r[jf];
		i && (i(), delete r[jf]);
	});
}
var Sp = [
	"locale",
	"fallbackLocale",
	"availableLocales"
], Cp = [
	"t",
	"rt",
	"d",
	"n",
	"tm",
	"te"
];
function wp(e, t) {
	let n = Object.create(null);
	return Sp.forEach((e) => {
		let r = Object.getOwnPropertyDescriptor(t, e);
		if (!r) throw Tf($.UNEXPECTED_ERROR);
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
	}), e.config.globalProperties.$i18n = n, Cp.forEach((n) => {
		let r = Object.getOwnPropertyDescriptor(t, n);
		if (!r || !r.value) throw Tf($.UNEXPECTED_ERROR);
		Object.defineProperty(e.config.globalProperties, `$${n}`, r);
	}), () => {
		delete e.config.globalProperties.$i18n, Cp.forEach((t) => {
			delete e.config.globalProperties[`$${t}`];
		});
	};
}
var Tp = /* @__PURE__ */ ui({
	name: "i18n-d",
	props: kc({
		value: {
			type: [Number, Date],
			required: !0
		},
		format: { type: [String, Object] }
	}, ep),
	setup(e, t) {
		let n = e.i18n || mp({
			useScope: e.scope,
			__useComponent: !0
		});
		return ap(e, t, Jd, (...e) => n[Df](...e));
	}
});
if (wf(), wd(Ku), Ed(_d), Od(id), __INTLIFY_PROD_DEVTOOLS__) {
	let e = Mc();
	e.__INTLIFY__ = !0, Ju(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
// frontend/components/ModalDialog.vue?vue&type=script&setup=true&lang.ts
var Ep = ["aria-labelledby"], Dp = /* @__PURE__ */ ui({
	__name: "ModalDialog",
	props: { labelledby: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, r = /* @__PURE__ */ P(null);
		return Ti(() => r.value?.showModal()), Oi(() => {
			r.value?.open && r.value.close();
		}), (t, i) => (R(), z("dialog", {
			ref_key: "dialog",
			ref: r,
			"aria-labelledby": e.labelledby,
			onCancel: i[0] ||= zs((e) => n("close"), ["prevent"])
		}, [Bi(t.$slots, "default")], 40, Ep));
	}
});
// frontend/helpers/ha.ts
function Op(e) {
	if (!("detail" in e) || typeof e.detail != "object" || e.detail === null || !("value" in e.detail)) throw TypeError("Home Assistant event has no value");
	return e.detail.value;
}
function kp(e) {
	let t = Op(e);
	if (typeof t != "string" && t !== void 0) throw TypeError("Entity selector returned an invalid value");
	return t ?? "";
}
function Ap(e) {
	let t = e.currentTarget;
	if (!t || !("checked" in t) || typeof t.checked != "boolean") throw TypeError("Home Assistant checkbox event has no checked state");
	return t.checked;
}
function jp(e) {
	let t = e.currentTarget;
	if (!t || !("value" in t)) throw TypeError("Home Assistant input event has no value");
	if (t.value === void 0 || t.value === null) return "";
	if (typeof t.value != "string") throw TypeError("Home Assistant input returned an invalid value");
	return t.value;
}
function Mp(e, t) {
	if (!e.currentTarget) throw Error("Entity info button is missing");
	e.currentTarget.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
function Np() {
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0"));
	return `${t.slice(0, 4).join("")}-${t.slice(4, 6).join("")}-${t.slice(6, 8).join("")}-${t.slice(8, 10).join("")}-${t.slice(10).join("")}`;
}
// frontend/components/ActivationPeriods.vue?vue&type=script&setup=true&lang.ts
var Pp = { class: "muted" }, Fp = { class: "muted" }, Ip = { class: "list" }, Lp = { id: "window-dialog-title" }, Rp = {
	key: 0,
	class: "notice error",
	role: "alert"
}, zp = { class: "muted" }, Bp = { class: "row" }, Vp = /* @__PURE__ */ ui({
	__name: "ActivationPeriods",
	props: /*@__PURE__*/ qi({
		enabled: { type: Boolean },
		scheduleEnabled: { type: Boolean },
		busy: { type: Boolean },
		windows: {},
		timezone: {},
		error: {}
	}, {
		draft: { required: !0 },
		draftModifiers: {}
	}),
	emits: /*@__PURE__*/ qi([
		"add",
		"edit",
		"delete",
		"apply",
		"cancel",
		"toggleSchedule"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = pa(e, "draft"), r = t, { t: i } = mp();
		return (t, a) => {
			let o = Fi("ha-button"), s = Fi("ha-input"), c = Fi("ha-checkbox");
			return R(), z("section", null, [
				B("h2", null, j(F(i)(e.enabled ? "control_on" : "control_off")), 1),
				V(o, {
					"aria-pressed": e.scheduleEnabled,
					disabled: e.busy,
					onClick: a[0] ||= (e) => r("toggleSchedule")
				}, {
					default: I(() => [H(j(F(i)(e.scheduleEnabled ? "schedule_disable" : "schedule_enable")), 1)]),
					_: 1
				}, 8, ["aria-pressed", "disabled"]),
				B("p", Pp, j(F(i)(e.scheduleEnabled ? "schedule_on" : "schedule_off")), 1),
				B("p", Fp, j(F(i)("control_help")), 1),
				B("ul", Ip, [(R(!0), z(L, null, zi(e.windows, (e) => (R(), z("li", { key: e.id }, [
					B("span", null, j(e.start.replace("T", " ")) + " – " + j(e.end.replace("T", " ")) + " " + j(e.enabled ? "" : F(i)("inactive")), 1),
					V(o, {
						appearance: "plain",
						onClick: (t) => r("edit", e)
					}, {
						default: I(() => [H(j(F(i)("edit")), 1)]),
						_: 1
					}, 8, ["onClick"]),
					V(o, {
						appearance: "plain",
						variant: "danger",
						onClick: (t) => r("delete", e.id)
					}, {
						default: I(() => [H(j(F(i)("delete")), 1)]),
						_: 1
					}, 8, ["onClick"])
				]))), 128))]),
				V(o, { onClick: a[1] ||= (e) => r("add") }, {
					default: I(() => [H(j(F(i)("add_window")), 1)]),
					_: 1
				}),
				n.value ? (R(), ho(Dp, {
					key: 0,
					labelledby: "window-dialog-title",
					onClose: a[7] ||= (e) => r("cancel")
				}, {
					default: I(() => [
						B("h3", Lp, j(F(i)("edit_window")), 1),
						e.error ? (R(), z("p", Rp, j(e.error), 1)) : U("", !0),
						B("p", zp, j(F(i)("timezone", { zone: e.timezone })), 1),
						B("div", Bp, [
							V(s, {
								type: "datetime-local",
								".label": F(i)("start"),
								".value": n.value.start,
								onInput: a[2] ||= (e) => n.value.start = F(jp)(e)
							}, null, 40, [".label", ".value"]),
							V(s, {
								type: "datetime-local",
								".label": F(i)("end"),
								".value": n.value.end,
								onInput: a[3] ||= (e) => n.value.end = F(jp)(e)
							}, null, 40, [".label", ".value"]),
							V(c, {
								".checked": n.value.enabled,
								onChange: a[4] ||= (e) => n.value.enabled = F(Ap)(e)
							}, {
								default: I(() => [H(j(F(i)("active")), 1)]),
								_: 1
							}, 40, [".checked"]),
							V(o, {
								appearance: "accent",
								onClick: a[5] ||= (e) => r("apply")
							}, {
								default: I(() => [H(j(F(i)("apply")), 1)]),
								_: 1
							}),
							V(o, {
								appearance: "plain",
								onClick: a[6] ||= (e) => r("cancel")
							}, {
								default: I(() => [H(j(F(i)("cancel")), 1)]),
								_: 1
							})
						])
					]),
					_: 1
				})) : U("", !0)
			]);
		};
	}
}), Hp = { class: "entity-picker" }, Up = [
	".hass",
	".selector",
	".value",
	".label",
	".disabled"
], Wp = {
	class: "notice error",
	role: "alert"
}, Gp = {
	key: 2,
	class: "muted"
}, Kp = /* @__PURE__ */ ui({
	__name: "EntityPicker",
	props: /*@__PURE__*/ qi({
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
		let t = e, n = pa(e, "modelValue"), { t: r } = mp(), i = /* @__PURE__ */ P(!1), a = /* @__PURE__ */ P(""), o = W(() => ({ entity: {
			filter: [{ domain: t.domains }],
			exclude_entities: t.exclude ?? []
		} }));
		async function s() {
			a.value = "";
			try {
				await bc(["ha-selector"]), i.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant entity selector", e), a.value = r("entity_picker_error");
			}
		}
		function c(e) {
			try {
				n.value = kp(e), a.value = "";
			} catch (e) {
				console.error("CASPER received an invalid entity selection", e), a.value = r("entity_picker_error");
			}
		}
		return Ti(s), (t, l) => {
			let u = Fi("ha-button");
			return R(), z("div", Hp, [
				i.value && e.hass ? (R(), z("ha-selector", {
					key: 0,
					".hass": e.hass,
					".selector": o.value,
					".value": n.value || void 0,
					".label": e.label,
					".required": !1,
					".disabled": e.disabled ?? !1,
					onValueChanged: c
				}, null, 40, Up)) : U("", !0),
				a.value ? (R(), z(L, { key: 1 }, [B("p", Wp, j(a.value), 1), V(u, { onClick: s }, {
					default: I(() => [H(j(F(r)("retry")), 1)]),
					_: 1
				})], 64)) : U("", !0),
				!i.value && !a.value ? (R(), z("p", Gp, j(F(r)("entity_picker_loading")), 1)) : U("", !0)
			]);
		};
	}
}), qp = { class: "ha-field" }, Jp = [
	".hass",
	".selector",
	".value",
	".label",
	".disabled"
], Yp = {
	key: 1,
	class: "notice error",
	role: "alert"
}, Xp = /* @__PURE__ */ ui({
	__name: "HaSelect",
	props: /*@__PURE__*/ qi({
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
		let t = e, n = pa(e, "modelValue"), { t: r } = mp(), i = /* @__PURE__ */ P(!1), a = W(() => ({ select: {
			mode: "dropdown",
			options: t.options
		} }));
		function o(e) {
			let r = Op(e);
			typeof r != "string" || !t.options.some((e) => e.value === r) ? (console.error("CASPER received an invalid Home Assistant selection", r), i.value = !0) : (n.value = r, i.value = !1);
		}
		return (t, s) => (R(), z("div", qp, [e.hass ? (R(), z("ha-selector", {
			key: 0,
			".hass": e.hass,
			".selector": a.value,
			".value": n.value,
			".label": e.label,
			".disabled": e.disabled,
			".required": !0,
			onValueChanged: o
		}, null, 40, Jp)) : U("", !0), i.value ? (R(), z("p", Yp, j(F(r)("selection_error")), 1)) : U("", !0)]));
	}
}), Zp = 524160;
function Qp(e) {
	return {
		days: Math.floor(e / 1440),
		hours: Math.floor(e % 1440 / 60),
		minutes: e % 60
	};
}
function $p(e) {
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
function em(e, t) {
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
function tm(e, t = 30) {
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
function nm(e) {
	return Array.from({ length: Math.ceil(e / 7) }, (t, n) => Math.min(7, e - n * 7));
}
function rm(e, t = 371) {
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
function im(e) {
	let t = /^(\d{2}):(\d{2})(?::00)?$/.exec(e);
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return n < 24 && r < 60 ? n * 60 + r : null;
}
function am(e) {
	let t = (e % 1440 + 1440) % 1440;
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function om(e, t, n) {
	return {
		...e,
		day: t,
		start: Math.max(0, Math.min(1439, Math.round(n / 5) * 5))
	};
}
function sm(e, t) {
	return {
		...e,
		duration: Math.max(1, Math.min(Zp, Math.round((e.duration + t) / 5) * 5))
	};
}
function cm(e, t) {
	let n = Math.max(e.duration - Zp, Math.min(e.duration - 1, Math.round(t / 5) * 5)), r = e.day * 1440 + e.start + n, i = 10080, a = (r % i + i) % i;
	return {
		...e,
		day: Math.floor(a / 1440),
		start: a % 1440,
		duration: e.duration - n
	};
}
// frontend/components/EntryEditor.vue?vue&type=script&setup=true&lang.ts
var lm = { class: "editor" }, um = { id: "entry-dialog-title" }, dm = { class: "row" }, fm = [
	".hass",
	".value",
	".label"
], pm = [
	".hass",
	".value",
	".label"
], mm = {
	key: 2,
	class: "notice error",
	role: "alert"
}, hm = [
	".hass",
	".selector",
	".value",
	".label"
], gm = {
	key: 4,
	class: "notice error",
	role: "alert"
}, _m = { class: "row" }, vm = [
	".hass",
	".selector",
	".value",
	".label"
], ym = [
	".hass",
	".selector",
	".value",
	".label"
], bm = [
	".hass",
	".selector",
	".value",
	".label"
], xm = {
	key: 5,
	class: "notice error",
	role: "alert"
}, Sm = { class: "muted" }, Cm = /* @__PURE__ */ ui({
	__name: "EntryEditor",
	props: /*@__PURE__*/ qi({
		name: {},
		days: {},
		hass: {}
	}, {
		draft: { required: !0 },
		draftModifiers: {}
	}),
	emits: /*@__PURE__*/ qi([
		"apply",
		"cancel",
		"delete"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = pa(e, "draft"), r = t, { t: i } = mp(), a = /* @__PURE__ */ P(!1), o = /* @__PURE__ */ P(!1), s = /* @__PURE__ */ Yn({
			mode: !1,
			cover_start: !1,
			end_action: !1
		}), c = W(() => s.mode || s.end_action || n.value.mode === "power" && s.cover_start), l = { time: { no_second: !0 } }, u = { duration: {
			enable_day: !0,
			enable_second: !1
		} }, d = /* @__PURE__ */ P(Qp(n.value.duration)), f = W({
			get: () => String(n.value.day),
			set: (e) => {
				n.value.day = Number(e);
			}
		}), p = W(() => n.value.cover_start ?? "open"), m = W({
			get: () => n.value.jitter > 0,
			set: (e) => {
				n.value.jitter = e ? 5 : 0;
			}
		}), h = W(() => ({ select: {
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
		} })), g = W(() => ({ select: { options: [{
			value: "open",
			label: i("cover_open")
		}, {
			value: "close",
			label: i("cover_close")
		}] } })), _ = W(() => ({ select: { options: [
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
		] } })), v = W(() => ({ select: {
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
			let t = Op(e);
			n.value.start = typeof t == "string" ? im(t) ?? -1 : -1;
		}
		function b(e) {
			let t = $p(Op(e));
			o.value = t === null, t !== null && (n.value.duration = t, d.value = Qp(t));
		}
		function ee(e, t) {
			let r = Op(e);
			if (t === "mode" && (r === "power" || r === "script" || r === "media" && n.value.entity_id.startsWith("media_player."))) n.value.mode = r;
			else if (t === "cover_start" && (r === "open" || r === "close")) n.value.cover_start = r;
			else if (t === "end_action" && (r === "off" || r === "none" || r === "stop" && n.value.entity_id.startsWith("media_player."))) n.value.end_action = r;
			else {
				console.error("CASPER received an invalid action selection", r), s[t] = !0;
				return;
			}
			s[t] = !1;
		}
		function x(e) {
			let t = Op(e);
			t === "100" || t === "90" || t === "75" || t === "50" ? (n.value.probability = Number(t), a.value = !1) : (console.error("CASPER received an invalid probability selection", t), a.value = !0);
		}
		return (t, s) => {
			let S = Fi("ha-checkbox"), te = Fi("ha-input"), ne = Fi("ha-button");
			return R(), z("div", lm, [
				B("h3", um, j(F(i)("entry", { name: e.name })), 1),
				B("div", dm, [
					V(Xp, {
						modelValue: f.value,
						"onUpdate:modelValue": s[0] ||= (e) => f.value = e,
						hass: e.hass,
						label: F(i)("weekday"),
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
					e.hass ? (R(), z("ha-selector", {
						key: 0,
						".hass": e.hass,
						".selector": l,
						".value": n.value.start >= 0 ? F(am)(n.value.start) : void 0,
						".label": F(i)("start"),
						".required": !0,
						onValueChanged: y
					}, null, 40, fm)) : U("", !0),
					e.hass ? (R(), z("ha-selector", {
						key: 1,
						".hass": e.hass,
						".selector": u,
						".value": d.value,
						".label": F(i)("duration"),
						".required": !0,
						onValueChanged: b
					}, null, 40, pm)) : U("", !0),
					o.value ? (R(), z("p", mm, j(F(i)("duration_error")), 1)) : U("", !0),
					V(S, {
						".checked": m.value,
						onChange: s[1] ||= (e) => m.value = F(Ap)(e)
					}, {
						default: I(() => [H(j(F(i)("random_timing")), 1)]),
						_: 1
					}, 40, [".checked"]),
					e.hass ? (R(), z("ha-selector", {
						key: 3,
						".hass": e.hass,
						".selector": v.value,
						".value": String(n.value.probability),
						".label": F(i)("probability"),
						".required": !0,
						onValueChanged: x
					}, null, 40, hm)) : U("", !0),
					a.value ? (R(), z("p", gm, j(F(i)("probability_error")), 1)) : U("", !0),
					V(S, {
						".checked": n.value.enabled,
						onChange: s[2] ||= (e) => n.value.enabled = F(Ap)(e)
					}, {
						default: I(() => [H(j(F(i)("active")), 1)]),
						_: 1
					}, 40, [".checked"])
				]),
				B("h3", null, j(F(i)("actions")), 1),
				B("div", _m, [
					e.hass ? (R(), z("ha-selector", {
						key: 0,
						".hass": e.hass,
						".selector": h.value,
						".value": n.value.mode,
						".label": F(i)("on_start"),
						".required": !0,
						onValueChanged: s[3] ||= (e) => ee(e, "mode")
					}, null, 40, vm)) : U("", !0),
					e.hass && n.value.entity_id.startsWith("cover.") && n.value.mode === "power" ? (R(), z("ha-selector", {
						key: 1,
						".hass": e.hass,
						".selector": g.value,
						".value": p.value,
						".label": F(i)("cover_start"),
						".required": !0,
						onValueChanged: s[4] ||= (e) => ee(e, "cover_start")
					}, null, 40, ym)) : U("", !0),
					n.value.mode === "media" ? (R(), z(L, { key: 2 }, [V(te, {
						".label": F(i)("media_id"),
						".value": n.value.media_id,
						onInput: s[5] ||= (e) => n.value.media_id = F(jp)(e)
					}, null, 40, [".label", ".value"]), V(te, {
						".label": F(i)("media_type"),
						".value": n.value.media_type,
						placeholder: "video",
						onInput: s[6] ||= (e) => n.value.media_type = F(jp)(e)
					}, null, 40, [".label", ".value"])], 64)) : U("", !0),
					n.value.mode === "script" ? (R(), ho(Kp, {
						key: 3,
						modelValue: n.value.script,
						"onUpdate:modelValue": s[7] ||= (e) => n.value.script = e,
						hass: e.hass,
						label: F(i)("script"),
						domains: ["script"]
					}, null, 8, [
						"modelValue",
						"hass",
						"label"
					])) : U("", !0),
					e.hass ? (R(), z("ha-selector", {
						key: 4,
						".hass": e.hass,
						".selector": _.value,
						".value": n.value.end_action,
						".label": F(i)("on_end"),
						".required": !0,
						onValueChanged: s[8] ||= (e) => ee(e, "end_action")
					}, null, 40, bm)) : U("", !0),
					c.value ? (R(), z("p", xm, j(F(i)("action_picker_error")), 1)) : U("", !0),
					V(ne, {
						appearance: "accent",
						disabled: !e.hass || c.value || a.value || o.value,
						onClick: s[9] ||= (e) => r("apply")
					}, {
						default: I(() => [H(j(F(i)("apply")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					V(ne, {
						appearance: "plain",
						onClick: s[10] ||= (e) => r("cancel")
					}, {
						default: I(() => [H(j(F(i)("cancel")), 1)]),
						_: 1
					}),
					V(ne, {
						appearance: "plain",
						variant: "danger",
						onClick: s[11] ||= (e) => r("delete")
					}, {
						default: I(() => [H(j(F(i)("delete")), 1)]),
						_: 1
					})
				]),
				B("p", Sm, j(F(i)("jitter_help")), 1)
			]);
		};
	}
});
// frontend/helpers/groups.ts
function wm(e, t) {
	return t.map((t, n) => ({
		day: n,
		label: t,
		items: e.filter((e) => e.day === n).sort((e, t) => e.start - t.start)
	})).filter((e) => e.items.length);
}
// frontend/components/HistoryDialog.vue?vue&type=script&setup=true&lang.ts
var Tm = { id: "history-dialog-title" }, Em = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Dm = ["title"], Om = {
	key: 2,
	class: "notice error",
	role: "alert"
}, km = { class: "history-coverage" }, Am = { class: "muted" }, jm = {
	key: 3,
	class: "muted"
}, Mm = { class: "muted" }, Nm = {
	key: 4,
	class: "proposal-groups"
}, Pm = { class: "proposal-content" }, Fm = {
	key: 0,
	class: "muted"
}, Im = { class: "muted" }, Lm = { key: 5 }, Rm = { class: "muted" }, zm = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Bm = ["aria-label", "value"], Vm = {
	key: 2,
	role: "alert"
}, Hm = { class: "row history-actions" }, Um = /* @__PURE__ */ ui({
	__name: "HistoryDialog",
	props: {
		proposals: {},
		entityName: {},
		days: {},
		error: {}
	},
	emits: ["apply", "close"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = mp(), a = /* @__PURE__ */ P([]), o = /* @__PURE__ */ P(!1), s = /* @__PURE__ */ P(!1);
		async function c() {
			s.value = !1;
			try {
				await bc(["ha-textarea"]), o.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant text area", e), s.value = !0;
			}
		}
		Ti(() => {
			n.proposals.diagnostics && c();
		}), $r(() => n.proposals, (e) => {
			a.value = e.proposals.map((e) => e.id);
		}, { immediate: !0 });
		let l = W(() => wm(n.proposals.proposals, n.days));
		function u() {
			r("apply", n.proposals.proposals.filter((e) => a.value.includes(e.id)).map(({ observed_days: e, total_days: t, ...n }) => n));
		}
		function d(e, t) {
			a.value = t ? [.../* @__PURE__ */ new Set([...a.value, e])] : a.value.filter((t) => t !== e);
		}
		return (t, n) => {
			let f = Fi("ha-checkbox"), p = Fi("ha-textarea"), m = Fi("ha-button");
			return R(), ho(Dp, {
				labelledby: "history-dialog-title",
				onClose: n[1] ||= (e) => r("close")
			}, {
				default: I(() => [
					B("h3", Tm, j(F(i)("history_title")), 1),
					e.error ? (R(), z("p", Em, j(e.error), 1)) : U("", !0),
					e.proposals.entity_id ? (R(), z("p", {
						key: 1,
						class: "muted",
						title: e.proposals.entity_id
					}, j(F(i)("history_entity", { entity: e.entityName })), 9, Dm)) : (R(), z("p", Om, j(F(i)("history_entity_missing")), 1)),
					B("p", km, j(F(i)("history_usable_days", { days: e.proposals.usable_days })), 1),
					B("p", Am, j(F(i)("history_coverage")), 1),
					e.proposals.partial_days ? (R(), z("p", jm, j(F(i)("history_partial", { days: e.proposals.partial_days })), 1)) : U("", !0),
					B("p", Mm, j(F(i)("history_help")), 1),
					l.value.length ? (R(), z("div", Nm, [(R(!0), z(L, null, zi(l.value, (e) => (R(), z("fieldset", {
						key: e.day,
						class: "proposal-group"
					}, [B("legend", null, j(e.label), 1), (R(!0), z(L, null, zi(e.items, (e) => (R(), ho(f, {
						key: e.id,
						class: "proposal",
						".checked": a.value.includes(e.id),
						onChange: (t) => d(e.id, F(Ap)(t))
					}, {
						default: I(() => [B("span", Pm, [B("strong", null, [H(j(F(am)(e.start)) + "–" + j(F(am)(e.start + e.duration)) + " ", 1), e.start + e.duration >= 1440 ? (R(), z("span", Fm, j(F(i)("next_day")), 1)) : U("", !0)]), B("span", Im, [e.entity_id.startsWith("cover.") ? (R(), z(L, { key: 0 }, [H(j(F(i)(e.cover_start === "close" ? "cover_close" : "cover_open")) + " → " + j(F(i)(e.cover_start === "close" ? "cover_open" : "cover_close")) + " · ", 1)], 64)) : U("", !0), H(" " + j(F(i)("history_probability", { probability: e.probability })) + " · " + j(F(i)("history_observed", {
							observed: e.observed_days,
							total: e.total_days
						})), 1)])])]),
						_: 2
					}, 1064, [".checked", "onChange"]))), 128))]))), 128))])) : U("", !0),
					e.proposals.proposals.length ? U("", !0) : (R(), z("p", Lm, j(F(i)("no_history")), 1)),
					B("details", null, [
						B("summary", null, j(F(i)("history_diagnostics")), 1),
						B("p", Rm, j(F(i)("history_diagnostics_help")), 1),
						e.proposals.diagnostics && o.value ? (R(), ho(p, {
							key: 0,
							class: "history-diagnostics",
							".label": F(i)("history_diagnostics"),
							".value": JSON.stringify(e.proposals.diagnostics, null, 2),
							rows: "8",
							readonly: ""
						}, null, 40, [".label", ".value"])) : e.proposals.diagnostics ? (R(), z(L, { key: 1 }, [s.value ? (R(), z("p", zm, [H(j(F(i)("diagnostics_control_error")) + " ", 1), V(m, { onClick: c }, {
							default: I(() => [H(j(F(i)("retry")), 1)]),
							_: 1
						})])) : U("", !0), B("textarea", {
							class: "history-diagnostics",
							"aria-label": F(i)("history_diagnostics"),
							value: JSON.stringify(e.proposals.diagnostics, null, 2),
							rows: "8",
							readonly: ""
						}, null, 8, Bm)], 64)) : (R(), z("p", Vm, j(F(i)("history_diagnostics_missing")), 1))
					]),
					B("div", Hm, [e.proposals.proposals.length ? (R(), ho(m, {
						key: 0,
						appearance: "accent",
						onClick: u
					}, {
						default: I(() => [H(j(F(i)("apply_selected")), 1)]),
						_: 1
					})) : U("", !0), V(m, {
						appearance: "plain",
						onClick: n[0] ||= (e) => r("close")
					}, {
						default: I(() => [H(j(F(i)("close")), 1)]),
						_: 1
					})])
				]),
				_: 1
			});
		};
	}
}), Wm = [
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
], Gm = {
	light: "mdi:lightbulb",
	switch: "mdi:toggle-switch",
	cover: "mdi:window-shutter",
	media_player: "mdi:speaker"
};
function Km(e) {
	let t = 0;
	for (let n of e) t = Math.imul(t, 31) + n.charCodeAt(0) >>> 0;
	return Wm[t % Wm.length];
}
function qm(e, t) {
	let n = e?.states[t], r = t.split(".")[0] ?? "", i = n?.attributes.rgb_color, a = r === "light" && Array.isArray(i) && i.length === 3 && i.every((e) => Number.isInteger(e) && e >= 0 && e <= 255) ? `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}` : Km(t), o = [
		1,
		3,
		5
	].map((e) => {
		let t = parseInt(a.slice(e, e + 2), 16) / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}), s = .2126 * o[0] + .7152 * o[1] + .0722 * o[2], c = n?.attributes.icon;
	return {
		name: n && e?.formatEntityName?.(n) || n?.attributes.friendly_name || (n ? t.split(".").slice(1).join(".").replaceAll("_", " ") : t),
		icon: e?.entities?.[t]?.icon || typeof c == "string" && c || e?.entities?.[t]?.original_icon || Gm[r] || "mdi:help-circle-outline",
		background: a,
		foreground: s > .179 ? "#000000" : "#ffffff"
	};
}
function Jm(e, t) {
	let n = new Map([...new Set(t)].map((t) => [t, qm(e, t).name])), r = /* @__PURE__ */ new Map();
	for (let e of n.values()) r.set(e, (r.get(e) ?? 0) + 1);
	return new Map([...n].map(([t, n]) => {
		if ((r.get(n) ?? 0) < 2) return [t, n];
		let i = e?.entities?.[t], a = i?.device_id ? e?.devices?.[i.device_id] : void 0, o = a?.name_by_user || a?.name, s = i?.area_id ?? a?.area_id, c = [o, s ? e?.areas?.[s]?.name : void 0].filter((e) => !!e && e !== n);
		return [t, c.length ? `${n} (${[...new Set(c)].join(" · ")})` : n];
	}));
}
// frontend/composables/useCalendarDrag.ts
var Ym = 1056;
function Xm(e, t, n, r) {
	let i = null, a, o = 0;
	function s() {
		let e = i?.target.closest(".event");
		e && (e.style.transform = ""), i = null, a !== void 0 && cancelAnimationFrame(a), a = void 0;
	}
	ki(s);
	function c(e, t, n, r) {
		if (e.button !== 0) return;
		e.preventDefault(), e.stopPropagation();
		let a = e.currentTarget;
		a.setPointerCapture(e.pointerId), i = {
			entry: t,
			mode: n,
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
		if (!i || e.pointerId !== i.pointerId || (o = e.clientX, a === void 0 && (a = requestAnimationFrame(l)), i.mode !== "move")) return;
		let t = i.target.closest(".event");
		t && (t.style.transform = `translate(${e.clientX - i.x}px, ${e.clientY - i.y}px)`);
	}
	function d(r) {
		if (!i || r.pointerId !== i.pointerId) return;
		let a = i, o = (r.clientY - a.y) * 1440 / Ym, c = Array.from(e.value?.querySelectorAll(".day-column") ?? []).findIndex((e) => {
			let t = e.getBoundingClientRect();
			return r.clientX >= t.left && r.clientX < t.right;
		}), l = c < 0 ? 0 : c - a.column;
		if (l === 0 && Math.abs(o) < 3 && Math.abs(r.clientX - a.x) < 3) {
			a.mode === "move" && n(a.entry), s();
			return;
		}
		let u = a.mode === "start" ? cm(a.entry, o + l * 1440) : a.mode === "end" ? sm(a.entry, o + l * 1440) : om(a.entry, ((a.entry.day + l) % 7 + 7) % 7, a.entry.start + o);
		s(), t(u);
	}
	return {
		pointerDown: c,
		pointerMove: u,
		pointerUp: d,
		pointerCancel: s
	};
}
// frontend/components/DeviceCalendar.vue?vue&type=script&setup=true&lang.ts
var Zm = {
	key: 0,
	class: "calendar-legend"
}, Qm = ["title"], $m = [".hass", ".stateObj"], eh = [".icon"], th = {
	key: 1,
	class: "muted",
	role: "status"
}, nh = {
	key: 2,
	class: "notice error",
	role: "alert"
}, rh = {
	key: 3,
	class: "notice error",
	role: "alert"
}, ih = { class: "row" }, ah = { class: "time-heading" }, oh = { class: "hours" }, sh = ["aria-label"], ch = ["title"], lh = [
	"aria-label",
	"onPointerdown",
	"onClick"
], uh = [
	"aria-label",
	"title",
	"onPointerdown",
	"onClick"
], dh = [".hass", ".stateObj"], fh = [".icon"], ph = {
	key: 2,
	class: "event-name"
}, mh = [
	"aria-label",
	"onPointerdown",
	"onClick"
], hh = /* @__PURE__ */ ui({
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
		let n = e, { t: r } = mp(), i = t, a = /* @__PURE__ */ P(null), o = /* @__PURE__ */ P(n.showEntities ? 7 : 14), s = /* @__PURE__ */ P(!1), c = /* @__PURE__ */ P(!1), l = /* @__PURE__ */ P(!1), u = W(() => {
			if (!n.showEntities || !n.active || !n.hass || !n.now) return null;
			try {
				return em(n.now, n.hass.config.time_zone);
			} catch (e) {
				return console.error("CASPER could not determine the current calendar time", e), null;
			}
		}), d = W(() => nm(o.value)), f = W(() => n.entries.filter((e) => !n.hiddenEntities?.includes(e.entity_id))), p = W(() => rm(f.value, o.value).map((e) => tm(e, 60))), m = W(() => p.value.map((e) => n.showEntities ? Math.max(180, ...e.map((e) => e.lanes * 88)) : 110)), h = W(() => new Map([...new Set(n.entries.map((e) => e.entity_id))].map((e) => [e, qm(n.hass ?? null, e)]))), g = W(() => n.entityNames ?? Jm(n.hass ?? null, n.entries.map((e) => e.entity_id))), _ = W(() => [...h.value].map(([e, t]) => ({
			id: e,
			...t,
			name: g.value.get(e) ?? t.name
		})).sort((e, t) => e.name.localeCompare(t.name) || e.id.localeCompare(t.id)));
		function v(e) {
			let t = h.value.get(e) ?? qm(n.hass ?? null, e);
			return {
				...t,
				name: g.value.get(e) ?? t.name
			};
		}
		async function y() {
			l.value = !1;
			try {
				await bc(["ha-icon"]), s.value = !0, await bc(["ha-state-icon"]), c.value = !0;
			} catch (e) {
				console.error("CASPER could not load Home Assistant icons", e), l.value = !0;
			}
		}
		Ti(() => {
			n.showEntities && y();
		});
		function b(e) {
			o.value = Math.min(371, o.value + e);
		}
		let { pointerDown: ee, pointerMove: x, pointerUp: S, pointerCancel: te } = Xm(a, (e) => i("update", e), (e) => i("edit", e), () => b(7));
		return (t, n) => {
			let h = Fi("ha-checkbox"), g = Fi("ha-icon-button"), ne = Fi("ha-button");
			return R(), z(L, null, [
				e.showEntities ? (R(), z("div", Zm, [(R(!0), z(L, null, zi(_.value, (t) => (R(), z("div", {
					key: t.id,
					class: "legend-item",
					title: t.id
				}, [
					V(h, {
						class: "legend-label",
						".checked": !e.hiddenEntities?.includes(t.id),
						onChange: (e) => i("visibility", t.id, F(Ap)(e))
					}, {
						default: I(() => [B("span", {
							class: "legend-icon",
							style: _t({
								background: t.background,
								color: t.foreground
							})
						}, [c.value && e.hass?.states[t.id] ? (R(), z("ha-state-icon", {
							key: 0,
							".hass": e.hass,
							".stateObj": e.hass.states[t.id]
						}, null, 40, $m)) : s.value ? (R(), z("ha-icon", {
							key: 1,
							".icon": t.icon
						}, null, 40, eh)) : U("", !0)], 4), H(" " + j(t.name), 1)]),
						_: 2
					}, 1064, [".checked", "onChange"]),
					V(g, {
						class: "icon-button",
						".label": F(r)("entity_info_for", { name: t.name }),
						onClick: (e) => F(Mp)(e, t.id)
					}, {
						default: I(() => [...n[5] ||= [B("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [B("circle", {
							cx: "12",
							cy: "12",
							r: "9"
						}), B("path", { d: "M12 11v5M12 8h.01" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"]),
					V(g, {
						class: "icon-button",
						".label": F(r)("add_entry_for", { name: t.name }),
						onClick: (e) => i("add", t.id)
					}, {
						default: I(() => [...n[6] ||= [B("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [B("path", { d: "M12 5v14M5 12h14" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"]),
					V(g, {
						class: "icon-button",
						".label": F(r)("schedule_for", { name: t.name }),
						onClick: (e) => i("schedule", t.id)
					}, {
						default: I(() => [...n[7] ||= [B("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true"
						}, [B("rect", {
							x: "4",
							y: "5",
							width: "16",
							height: "15",
							rx: "2"
						}), B("path", { d: "M8 3v4M16 3v4M4 10h16M8 14h2M14 14h2" })], -1)]]),
						_: 1
					}, 40, [".label", "onClick"])
				], 8, Qm))), 128))])) : U("", !0),
				e.showEntities && !f.value.length ? (R(), z("p", th, j(F(r)("overview_hidden")), 1)) : U("", !0),
				l.value ? (R(), z("p", nh, [H(j(F(r)("calendar_icon_error")) + " ", 1), V(ne, { onClick: y }, {
					default: I(() => [H(j(F(r)("retry")), 1)]),
					_: 1
				})])) : U("", !0),
				e.showEntities && e.active && e.hass && e.now && !u.value ? (R(), z("p", rh, j(F(r)("calendar_clock_error")), 1)) : U("", !0),
				B("div", ih, [V(ne, {
					disabled: o.value === F(371),
					onClick: n[0] ||= (e) => b(1)
				}, {
					default: I(() => [H(j(F(r)("add_day")), 1)]),
					_: 1
				}, 8, ["disabled"]), V(ne, {
					disabled: o.value === F(371),
					onClick: n[1] ||= (e) => b(7)
				}, {
					default: I(() => [H(j(F(r)("add_week")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				B("div", {
					ref_key: "calendar",
					ref: a,
					class: "calendar-scroll"
				}, [B("div", {
					class: "calendar",
					style: _t({ gridTemplateColumns: `55px ${m.value.map((e) => `${e}px`).join(" ")}` })
				}, [
					B("div", ah, j(F(r)("time")), 1),
					(R(!0), z(L, null, zi(d.value, (e, t) => (R(), z("div", {
						key: t,
						class: "week-heading",
						style: _t({ gridColumn: `span ${e}` })
					}, j(F(r)("week_heading", { week: t + 1 })), 5))), 128)),
					(R(!0), z(L, null, zi(o.value, (t) => (R(), z("div", {
						key: t,
						class: "day-heading"
					}, j(e.days[(t - 1) % 7]), 1))), 128)),
					B("div", oh, [(R(), z(L, null, zi(24, (e) => B("span", {
						key: e,
						style: _t({ top: `${(e - 1) * 44}px` })
					}, j(String(e - 1).padStart(2, "0")) + ":00", 5)), 64))]),
					(R(!0), z(L, null, zi(o.value, (t) => (R(), z("div", {
						key: t,
						class: "day-column",
						"aria-label": F(r)("week_label", {
							day: e.days[(t - 1) % 7],
							week: Math.ceil(t / 7)
						}),
						onPointermove: n[2] ||= (...e) => F(x) && F(x)(...e),
						onPointerup: n[3] ||= (...e) => F(S) && F(S)(...e),
						onPointercancel: n[4] ||= (...e) => F(te) && F(te)(...e)
					}, [u.value && t === u.value.day + 1 ? (R(), z("div", {
						key: 0,
						class: "current-time",
						style: _t({ top: `${u.value.minute / 1440 * 1056}px` }),
						title: F(r)("current_time", { time: F(am)(u.value.minute) }),
						"aria-hidden": "true"
					}, null, 12, ch)) : U("", !0), (R(!0), z(L, null, zi(p.value[t - 1], (n) => (R(), z("div", {
						key: n.entry.id,
						class: St(["event", { disabled: !n.entry.enabled }]),
						style: _t({
							top: `${n.start / 1440 * 1056}px`,
							height: `${Math.max(44, n.duration / 1440 * 1056)}px`,
							left: `calc(${n.lane / n.lanes * 100}% + 3px)`,
							width: `calc(${100 / n.lanes}% - 6px)`,
							...e.showEntities ? {
								background: v(n.entry.entity_id).background,
								color: v(n.entry.entity_id).foreground
							} : {}
						})
					}, [
						n.first ? (R(), z("button", {
							key: 0,
							class: "event-resize",
							"aria-label": F(r)(e.showEntities ? "entity_start_resize_label" : "start_resize_label", {
								name: v(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: F(am)(n.entry.start)
							}),
							onPointerdown: (e) => F(ee)(e, n.entry, "start", t - 1),
							onClick: (e) => e.detail === 0 && i("edit", n.entry)
						}, " ⋮ ", 40, lh)) : U("", !0),
						B("button", {
							class: "event-move",
							"aria-label": F(r)(e.showEntities ? "entity_event_label" : "event_label", {
								name: v(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: F(am)(n.entry.start),
								duration: n.entry.duration
							}),
							title: e.showEntities ? F(r)("entity_event_label", {
								name: v(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: F(am)(n.entry.start),
								duration: n.entry.duration
							}) : void 0,
							onPointerdown: (e) => n.first && F(ee)(e, n.entry, "move", t - 1),
							onClick: (e) => (!n.first || e.detail === 0) && i("edit", n.entry)
						}, [
							e.showEntities && c.value && e.hass?.states[n.entry.entity_id] ? (R(), z("ha-state-icon", {
								key: 0,
								".hass": e.hass,
								".stateObj": e.hass.states[n.entry.entity_id]
							}, null, 40, dh)) : e.showEntities && s.value ? (R(), z("ha-icon", {
								key: 1,
								".icon": v(n.entry.entity_id).icon
							}, null, 40, fh)) : U("", !0),
							e.showEntities ? (R(), z("span", ph, j(v(n.entry.entity_id).name), 1)) : U("", !0),
							H(" " + j(n.first ? F(am)(n.entry.start) : "↳") + " " + j(n.last ? `–${F(am)(n.start + n.duration)}` : "…"), 1)
						], 40, uh),
						n.last ? (R(), z("button", {
							key: 1,
							class: "event-resize",
							"aria-label": F(r)(e.showEntities ? "entity_resize_label" : "resize_label", {
								name: v(n.entry.entity_id).name,
								day: e.days[n.entry.day],
								time: F(am)(n.entry.start)
							}),
							onPointerdown: (e) => F(ee)(e, n.entry, "end", t - 1),
							onClick: (e) => e.detail === 0 && i("edit", n.entry)
						}, " ⋮ ", 40, mh)) : U("", !0)
					], 6))), 128))], 40, sh))), 128))
				], 4)], 512)
			], 64);
		};
	}
});
// frontend/helpers/calendar-groups.ts
function gh(e, t, n, r, i) {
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
var _h = { class: "muted" }, vh = {
	key: 2,
	class: "notice",
	role: "status"
}, yh = {
	key: 3,
	class: "muted",
	role: "status"
}, bh = {
	key: 4,
	class: "notice error",
	role: "alert"
}, xh = { key: 0 }, Sh = {
	key: 6,
	class: "muted"
}, Ch = /* @__PURE__ */ ui({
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
		let n = e, r = t, { t: i } = mp(), a = /* @__PURE__ */ P("all"), o = W({
			get: () => a.value,
			set: (e) => {
				(e === "all" || e === "area" || e === "label") && (a.value = e);
			}
		}), s = /* @__PURE__ */ P([]), c = /* @__PURE__ */ P(null), l = /* @__PURE__ */ P(!1), u = /* @__PURE__ */ P(""), d = /* @__PURE__ */ P(/* @__PURE__ */ new Date()), f;
		Ti(() => {
			f = setInterval(() => {
				d.value = /* @__PURE__ */ new Date();
			}, 1e4);
		}), ki(() => {
			f && clearInterval(f);
		});
		let p = W(() => !!n.hass?.entities && !!n.hass?.devices && !!n.hass?.areas), m = W(() => n.hass ? gh(n.entries, n.hass, a.value, c.value ?? [], i("group_unassigned")) : []);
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
		$r(a, (e) => {
			e === "label" && c.value === null && h();
		}), $r(() => n.hass, (e) => {
			e && a.value === "label" && c.value === null && !u.value && h();
		}), $r(() => n.entries.map((e) => e.entity_id), (e) => {
			let t = new Set(e);
			s.value = s.value.filter((e) => t.has(e));
		});
		function g(e, t) {
			s.value = t ? s.value.filter((t) => t !== e) : [.../* @__PURE__ */ new Set([...s.value, e])];
		}
		return (t, n) => {
			let f = Fi("ha-button");
			return R(), z("section", null, [
				B("h2", null, j(F(i)("overview_title")), 1),
				B("p", _h, j(F(i)("overview_help")), 1),
				V(f, {
					disabled: e.busy,
					onClick: n[0] ||= (e) => r("add-entity")
				}, {
					default: I(() => [H(j(F(i)("add_entity")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				e.entries.length ? (R(), ho(Xp, {
					key: 0,
					modelValue: o.value,
					"onUpdate:modelValue": n[1] ||= (e) => o.value = e,
					class: "grouping-control",
					hass: e.hass,
					label: F(i)("group_by"),
					options: [
						{
							value: "all",
							label: F(i)("group_all")
						},
						{
							value: "area",
							label: F(i)("group_area")
						},
						{
							value: "label",
							label: F(i)("group_label")
						}
					]
				}, null, 8, [
					"modelValue",
					"hass",
					"label",
					"options"
				])) : U("", !0),
				a.value === "label" && c.value && !u.value ? (R(), ho(f, {
					key: 1,
					disabled: l.value,
					onClick: h
				}, {
					default: I(() => [H(j(F(i)("labels_refresh")), 1)]),
					_: 1
				}, 8, ["disabled"])) : U("", !0),
				a.value !== "all" && !p.value ? (R(), z("p", vh, j(F(i)("group_registry_unavailable")), 1)) : a.value === "label" && l.value ? (R(), z("p", yh, j(F(i)("labels_loading")), 1)) : a.value === "label" && u.value ? (R(), z("div", bh, [H(j(u.value) + " ", 1), V(f, { onClick: h }, {
					default: I(() => [H(j(F(i)("retry")), 1)]),
					_: 1
				})])) : e.entries.length ? (R(!0), z(L, { key: 5 }, zi(m.value, (t) => (R(), z("div", {
					key: t.id,
					class: "calendar-group"
				}, [a.value === "all" ? U("", !0) : (R(), z("h3", xh, j(t.name), 1)), V(hh, {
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
				])]))), 128)) : (R(), z("p", Sh, j(F(i)("overview_empty")), 1))
			]);
		};
	}
}), wh = {
	days: 731,
	weeks: 104,
	months: 24
};
function Th(e, t = /* @__PURE__ */ new Date()) {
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
var Eh = {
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
function Dh(e, t, n, r) {
	return e === "custom" ? typeof t == "number" && Number.isInteger(t) && t >= 1 && t <= (n === "days" ? r : wh[n]) ? {
		amount: t,
		unit: n
	} : null : Eh[e] ?? null;
}
// frontend/components/ScheduleDialog.vue?vue&type=script&setup=true&lang.ts
var Oh = { id: "schedule-dialog-title" }, kh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Ah = { class: "row" }, jh = { key: 1 }, Mh = { class: "muted" }, Nh = { class: "muted" }, Ph = {
	key: 1,
	class: "notice",
	role: "note"
}, Fh = { key: 3 }, Ih = { id: "clear-entries-title" }, Lh = { class: "row" }, Rh = /* @__PURE__ */ ui({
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
		let n = e, r = t, { t: i } = mp(), a = /* @__PURE__ */ P("week"), o = /* @__PURE__ */ P(1), s = /* @__PURE__ */ P("weeks"), c = /* @__PURE__ */ P("open"), l = /* @__PURE__ */ P(!1), u = W({
			get: () => c.value,
			set: (e) => {
				(e === "open" || e === "close") && (c.value = e);
			}
		}), d = W({
			get: () => s.value,
			set: (e) => {
				(e === "days" || e === "weeks" || e === "months") && (s.value = e);
			}
		}), f = W(() => n.hass ? Th(n.hass.config.time_zone) : 0), p = W(() => Dh(a.value, o.value, s.value, f.value)), m = W(() => n.entries.filter((e) => e.entity_id === n.entity));
		function h() {
			p.value && r("learn", p.value, n.entity.startsWith("cover.") ? c.value : void 0);
		}
		function g(e) {
			let t = jp(e);
			o.value = t === "" ? "" : Number(t);
		}
		return (t, n) => {
			let c = Fi("ha-icon-button"), _ = Fi("ha-input"), v = Fi("ha-button");
			return R(), ho(Dp, {
				labelledby: "schedule-dialog-title",
				onClose: n[12] ||= (e) => r("close")
			}, {
				default: I(() => [
					B("h2", Oh, j(F(i)("device_schedule")), 1),
					e.error ? (R(), z("p", kh, j(e.error), 1)) : U("", !0),
					B("div", Ah, [
						e.newEntity ? (R(), ho(Kp, {
							key: 0,
							"model-value": e.entity,
							hass: e.hass,
							label: F(i)("device"),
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
						])) : (R(), z("strong", jh, j(e.entityName), 1)),
						V(c, {
							class: "icon-button",
							".label": F(i)("add_entry"),
							".disabled": !e.entity || e.busy,
							onClick: n[1] ||= (e) => r("add-entry")
						}, {
							default: I(() => [...n[13] ||= [B("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [B("path", { d: "M12 5v14M5 12h14" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"]),
						V(c, {
							class: "icon-button",
							".label": F(i)("clear_entity_entries"),
							".disabled": !e.entity || e.busy || !m.value.length,
							onClick: n[2] ||= (e) => l.value = !0
						}, {
							default: I(() => [...n[14] ||= [B("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [B("path", { d: "M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 10v7M14 10v7" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"]),
						V(Xp, {
							modelValue: a.value,
							"onUpdate:modelValue": n[3] ||= (e) => a.value = e,
							hass: e.hass,
							label: F(i)("history_period"),
							disabled: e.busy,
							options: [
								{
									value: "week",
									label: F(i)("history_week")
								},
								{
									value: "two_weeks",
									label: F(i)("history_two_weeks")
								},
								{
									value: "month",
									label: F(i)("history_month")
								},
								{
									value: "three_months",
									label: F(i)("history_three_months")
								},
								{
									value: "six_months",
									label: F(i)("history_six_months")
								},
								{
									value: "year",
									label: F(i)("history_year")
								},
								{
									value: "custom",
									label: F(i)("history_custom")
								}
							]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						]),
						e.entity.startsWith("cover.") ? (R(), ho(Xp, {
							key: 2,
							modelValue: u.value,
							"onUpdate:modelValue": n[4] ||= (e) => u.value = e,
							hass: e.hass,
							label: F(i)("history_cover_start"),
							disabled: e.busy,
							options: [{
								value: "open",
								label: F(i)("cover_open")
							}, {
								value: "close",
								label: F(i)("cover_close")
							}]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						])) : U("", !0),
						a.value === "custom" ? (R(), z(L, { key: 3 }, [V(_, {
							type: "number",
							min: "1",
							".label": F(i)("history_amount"),
							".value": String(o.value),
							".max": s.value === "days" ? f.value : F(wh)[s.value],
							".disabled": e.busy,
							onInput: g
						}, null, 40, [
							".label",
							".value",
							".max",
							".disabled"
						]), V(Xp, {
							modelValue: d.value,
							"onUpdate:modelValue": n[5] ||= (e) => d.value = e,
							hass: e.hass,
							label: F(i)("history_unit"),
							disabled: e.busy,
							options: [
								{
									value: "days",
									label: F(i)("history_unit_days")
								},
								{
									value: "weeks",
									label: F(i)("history_unit_weeks")
								},
								{
									value: "months",
									label: F(i)("history_unit_months")
								}
							]
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"disabled",
							"options"
						])], 64)) : U("", !0),
						V(c, {
							class: "icon-button",
							".label": F(i)("learn"),
							".disabled": !e.entity || e.busy || !p.value,
							onClick: h
						}, {
							default: I(() => [...n[15] ||= [B("svg", {
								viewBox: "0 0 24 24",
								"aria-hidden": "true"
							}, [B("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8M3 4v4h4M12 7v5l3 2" })], -1)]]),
							_: 1
						}, 40, [".label", ".disabled"])
					]),
					B("p", Mh, j(F(i)("history_period_help")), 1),
					B("p", Nh, j(F(i)("calendar_help")), 1),
					e.entity ? (R(), z("p", Ph, j(F(i)("automation_warning")), 1)) : U("", !0),
					e.entity ? (R(), ho(hh, {
						key: 2,
						entries: m.value,
						days: e.days,
						onUpdate: n[6] ||= (e) => r("update", e),
						onEdit: n[7] ||= (e) => r("edit", e)
					}, null, 8, ["entries", "days"])) : (R(), z("p", Fh, j(F(i)("choose_device")), 1)),
					V(v, {
						appearance: "plain",
						onClick: n[8] ||= (e) => r("close")
					}, {
						default: I(() => [H(j(F(i)("close")), 1)]),
						_: 1
					}),
					l.value ? (R(), ho(Dp, {
						key: 4,
						labelledby: "clear-entries-title",
						onClose: n[11] ||= (e) => l.value = !1
					}, {
						default: I(() => [
							B("h3", Ih, j(F(i)("clear_entity_entries")), 1),
							B("p", null, j(F(i)("clear_entity_entries_confirm", { name: e.entityName })), 1),
							B("div", Lh, [V(v, {
								variant: "danger",
								appearance: "accent",
								onClick: n[9] ||= (e) => {
									r("clear-entries"), l.value = !1;
								}
							}, {
								default: I(() => [H(j(F(i)("delete")), 1)]),
								_: 1
							}), V(v, {
								appearance: "plain",
								onClick: n[10] ||= (e) => l.value = !1
							}, {
								default: I(() => [H(j(F(i)("cancel")), 1)]),
								_: 1
							})])
						]),
						_: 1
					})) : U("", !0)
				]),
				_: 1
			});
		};
	}
});
// frontend/composables/usePlan.ts
function zh(e, t, n) {
	let r = /* @__PURE__ */ P(null), i = /* @__PURE__ */ P(!1), a = /* @__PURE__ */ P(""), o = /* @__PURE__ */ P(!1), s = /* @__PURE__ */ P([]), c;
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
				r.value.schedule_enabled = e, r.value.enabled = t.enabled, a.value = "";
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
					cancel_active_entities: s.value
				}), o.value = !1, s.value = [], a.value = "", i.value = !1, await d();
			} catch (e) {
				a.value = u(e);
			} finally {
				i.value = !1;
			}
		}
	}
	return $r(() => e.hass, (e) => {
		e && !r.value && !i.value && !a.value && d();
	}, { immediate: !0 }), Ti(() => {
		c = setInterval(() => {
			e.hass && !i.value && (!o.value && !n() ? d() : l("get").then((e) => {
				r.value && (r.value.enabled = e.enabled, r.value.schedule_enabled = e.schedule_enabled, r.value.last_action = e.last_action, r.value.last_error = e.last_error);
			}).catch((e) => {
				a.value = u(e);
			}));
		}, 6e4);
	}), ki(() => clearInterval(c)), {
		plan: r,
		busy: i,
		error: a,
		dirty: o,
		cancelActiveEntities: s,
		request: l,
		message: u,
		load: d,
		save: p,
		toggleSchedule: f
	};
}
// frontend/helpers/history-merge.ts
var Bh = 1440, Vh = 7 * Bh;
function Hh(e, t, n) {
	let r = n.day * Bh + n.start, i = Math.floor((e - r - n.duration) / Vh) + 1, a = Math.ceil((t - r) / Vh) - 1;
	if (i > a) return null;
	let o = (e) => Math.max(i, Math.min(a, e));
	return [
		i,
		a,
		o(Math.floor((e - r) / Vh)),
		o(Math.ceil((e - r) / Vh)),
		o(Math.ceil((t - r - n.duration) / Vh))
	].map((i) => {
		let a = r + i * Vh;
		return {
			bounds: [Math.min(e, a), Math.max(t, a + n.duration)],
			distance: Math.abs(a - e)
		};
	}).sort((e, t) => e.bounds[1] - e.bounds[0] - (t.bounds[1] - t.bounds[0]) || e.distance - t.distance || e.bounds[0] - t.bounds[0])[0]?.bounds ?? null;
}
function Uh(e, t) {
	let n = new Map(e.map((e, t) => [e.id, t])), r = [...e];
	for (let e of t) {
		let t = e.day * Bh + e.start, i = t + e.duration, a = e, o = 1e400, s = r.length, c = !0;
		for (; c;) {
			c = !1;
			for (let l = 0; l < r.length; l++) {
				let u = r[l];
				if (u.entity_id !== e.entity_id) continue;
				let d = Hh(t, i, u);
				if (!d) continue;
				if ([t, i] = d, i - t > 524160) throw RangeError("Merged duration exceeds 52 weeks");
				let f = n.get(u.id) ?? 1e400;
				(a === e || f < o) && (a = u, o = f), s = Math.min(s, l), r.splice(l, 1), c = !0;
				break;
			}
		}
		let l = (t % Vh + Vh) % Vh;
		r.splice(s, 0, {
			...a,
			day: Math.floor(l / Bh),
			start: l % Bh,
			duration: i - t
		});
	}
	return r;
}
// frontend/components/CasperApp.vue?vue&type=script&setup=true&lang.ts
var Wh = { key: 0 }, Gh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Kh = {
	key: 1,
	class: "muted",
	role: "status"
}, qh = { key: 1 }, Jh = {
	class: "notice error",
	role: "alert"
}, Yh = { key: 1 }, Xh = ["src"], Zh = {
	class: "simulation-status",
	role: "status"
}, Qh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, $h = {
	key: 1,
	class: "notice error",
	role: "status"
}, eg = {
	key: 2,
	class: "notice",
	role: "status"
}, tg = {
	key: 3,
	class: "notice"
}, ng = {
	key: 0,
	class: "notice error",
	role: "alert"
}, rg = {
	key: 0,
	class: "muted"
}, ig = { class: "list preview" }, ag = { key: 1 }, og = /* @__PURE__ */ ui({
	__name: "CasperApp",
	props: {
		state: {},
		iconUrl: {}
	},
	setup(e) {
		let t = e, { t: n } = mp(), r = /* @__PURE__ */ P(!1), i = /* @__PURE__ */ P(!1);
		async function a() {
			i.value = !1;
			try {
				await bc([
					"ha-selector",
					"ha-checkbox",
					"ha-button",
					"ha-icon-button",
					"ha-input"
				], { discovery: "card" }), r.value = !0;
			} catch (e) {
				console.error("CASPER could not load Home Assistant controls", e), i.value = !0;
			}
		}
		Ti(a);
		let o = W(() => [
			"monday",
			"tuesday",
			"wednesday",
			"thursday",
			"friday",
			"saturday",
			"sunday"
		].map((e) => n(`days.${e}`))), s = [.../* @__PURE__ */ new Set([
			"light",
			"switch",
			"cover",
			"media_player"
		])], c = /* @__PURE__ */ P(""), l = /* @__PURE__ */ P(!1), u = /* @__PURE__ */ P(!1), d = /* @__PURE__ */ P(null), f = /* @__PURE__ */ P(null), p = /* @__PURE__ */ P(""), m = /* @__PURE__ */ P(null), h = /* @__PURE__ */ P(""), { plan: g, busy: _, error: v, dirty: y, cancelActiveEntities: b, request: ee, message: x, load: S, save: te, toggleSchedule: ne } = zh(t.state, (e) => n(e), () => !!d.value || !!f.value || l.value), re = W(() => Jm(t.state.hass, [...g.value?.entries.map((e) => e.entity_id) ?? [], ...c.value ? [c.value] : []]));
		function ie(e) {
			return re.value.get(e) ?? t.state.hass?.states[e]?.attributes.friendly_name ?? e;
		}
		function C(e) {
			let t = {
				"cover.open_cover": "action_open",
				"cover.close_cover": "action_close",
				"script.turn_on": "action_script",
				"media_player.play_media": "action_play",
				"media_player.media_stop": "action_stop"
			}[e ?? ""];
			return t ? n(t) : e?.endsWith(".turn_on") ? n("action_on") : e?.endsWith(".turn_off") ? n("action_off") : "";
		}
		let ae = W(() => [.../* @__PURE__ */ new Set([...Object.values(t.state.hass?.states ?? {}).filter((e) => e.attributes.casper_control).map((e) => e.entity_id), ...u.value ? (g.value?.entries ?? []).map((e) => e.entity_id).filter((e) => e !== c.value) : []])]);
		async function oe() {
			d.value = null, f.value = null, await S() && (y.value = !1, b.value = []);
		}
		function w() {
			if (!c.value) return;
			let e;
			try {
				e = Np();
			} catch (e) {
				v.value = x(e);
				return;
			}
			d.value = {
				id: e,
				entity_id: c.value,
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
		function se(e) {
			return Number.isInteger(e.start) && e.start >= 0 && e.start < 1440 && Number.isInteger(e.duration) && e.duration >= 1 && e.duration <= 524160;
		}
		function ce() {
			let e = d.value;
			e && g.value && (!se(e) || !Number.isInteger(e.jitter) || e.jitter < 0 || e.jitter > 720 || !Number.isInteger(e.probability) || e.probability < 0 || e.probability > 100 ? v.value = n("invalid_entry") : e.mode === "media" && (!e.media_id || !e.media_type) ? v.value = n("invalid_media") : e.mode === "script" && !e.script ? v.value = n("invalid_script") : (g.value.entries = [...g.value.entries.filter((t) => t.id !== e.id), { ...e }], d.value = null, v.value = "", y.value = !0));
		}
		function le(e) {
			g.value && (g.value.entries = g.value.entries.filter((t) => t.id !== e), d.value = null, y.value = !0);
		}
		function ue() {
			if (!g.value || !c.value) return;
			let e = g.value.entries.filter((e) => e.entity_id !== c.value);
			e.length !== g.value.entries.length && (g.value.entries = e, b.value.includes(c.value) || b.value.push(c.value), y.value = !0);
		}
		function de() {
			let e;
			try {
				e = Np();
			} catch (e) {
				v.value = x(e);
				return;
			}
			p.value = "", f.value = {
				id: e,
				start: "",
				end: "",
				enabled: !0
			};
		}
		function fe(e) {
			p.value = "", f.value = { ...e };
		}
		function pe() {
			f.value = null, p.value = "";
		}
		function me() {
			let e = f.value;
			e && g.value && (!e.start || !e.end || e.end <= e.start ? p.value = n("invalid_window") : (g.value.windows = [...g.value.windows.filter((t) => t.id !== e.id), { ...e }], pe(), v.value = "", y.value = !0));
		}
		function he(e) {
			g.value && (g.value.windows = g.value.windows.filter((t) => t.id !== e), y.value = !0);
		}
		async function ge(e, t) {
			if (c.value) {
				_.value = !0;
				try {
					h.value = "", m.value = await ee("learn", {
						entity_id: c.value,
						period: e,
						...t ? { cover_start: t } : {}
					}), v.value = "";
				} catch (e) {
					v.value = x(e);
				} finally {
					_.value = !1;
				}
			}
		}
		function _e(e) {
			if (g.value) {
				try {
					g.value.entries = Uh(g.value.entries, e);
				} catch (e) {
					if (!(e instanceof RangeError)) throw e;
					h.value = n("history_merge_error");
					return;
				}
				h.value = "", m.value = null, e.length && (y.value = !0);
			}
		}
		function ve(e) {
			e !== c.value && (c.value = e, m.value = null, d.value = null);
		}
		function ye(e = "") {
			u.value = !e, ve(e), l.value = !0;
		}
		function be(e) {
			ve(e), w();
		}
		function T(e) {
			g.value && (g.value.entries = g.value.entries.map((t) => t.id === e.id ? e : t), y.value = !0);
		}
		function xe(e) {
			e.currentTarget.dispatchEvent(new Event("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, b) => {
			let ee = Fi("ha-button"), x = Fi("ha-icon-button");
			return r.value ? F(g) ? (R(), z(L, { key: 2 }, [B("header", null, [
				e.state.narrow ? (R(), ho(x, {
					key: 0,
					class: "icon-button",
					".label": F(n)("menu"),
					onClick: xe
				}, {
					default: I(() => [...b[11] ||= [B("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true"
					}, [B("path", { d: "M3 6h18M3 12h18M3 18h18" })], -1)]]),
					_: 1
				}, 40, [".label"])) : U("", !0),
				B("img", {
					src: e.iconUrl,
					alt: ""
				}, null, 8, Xh),
				b[12] ||= B("h1", null, "C.A.S.P.E.R.", -1),
				B("span", Zh, j(F(n)(F(g).enabled ? "control_on" : "control_off")), 1)
			]), B("main", null, [
				F(v) ? (R(), z("p", Qh, j(F(v)), 1)) : U("", !0),
				F(g).last_error ? (R(), z("p", $h, j(F(n)("last_error", { error: F(g).last_error })), 1)) : U("", !0),
				F(g).last_action ? (R(), z("p", eg, j(F(n)("last_action", {
					entity: ie(F(g).last_action.entity_id),
					phase: [F(n)(F(g).last_action.phase === "start" ? "action_start" : "action_end"), C(F(g).last_action.action)].filter(Boolean).join(" – "),
					result: F(n)(F(g).last_action.result === "success" ? "action_success" : "action_failed"),
					time: new Date(F(g).last_action.time).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })
				})), 1)) : U("", !0),
				F(y) ? (R(), z("div", tg, [
					H(j(F(n)("unsaved")) + " ", 1),
					V(ee, {
						appearance: "accent",
						disabled: F(_),
						onClick: F(te)
					}, {
						default: I(() => [H(j(F(n)("save")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]),
					V(ee, {
						appearance: "plain",
						disabled: F(_),
						onClick: oe
					}, {
						default: I(() => [H(j(F(n)("discard")), 1)]),
						_: 1
					}, 8, ["disabled"])
				])) : U("", !0),
				V(Vp, {
					draft: f.value,
					"onUpdate:draft": b[0] ||= (e) => f.value = e,
					enabled: F(g).enabled,
					"schedule-enabled": F(g).schedule_enabled,
					busy: F(_),
					windows: F(g).windows,
					timezone: e.state.hass?.config.time_zone ?? "",
					error: p.value,
					onAdd: de,
					onEdit: fe,
					onDelete: he,
					onApply: me,
					onCancel: pe,
					onToggleSchedule: F(ne)
				}, null, 8, [
					"draft",
					"enabled",
					"schedule-enabled",
					"busy",
					"windows",
					"timezone",
					"error",
					"onToggleSchedule"
				]),
				l.value ? (R(), ho(Rh, {
					key: 4,
					hass: e.state.hass,
					entity: c.value,
					"entity-name": ie(c.value),
					"new-entity": u.value,
					busy: F(_),
					entries: F(g).entries,
					days: o.value,
					domains: s,
					exclude: ae.value,
					error: F(v),
					onSelect: ve,
					onAddEntry: w,
					onClearEntries: ue,
					onLearn: ge,
					onUpdate: T,
					onEdit: b[1] ||= (e) => d.value = { ...e },
					onClose: b[2] ||= (e) => l.value = !1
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
				])) : U("", !0),
				d.value ? (R(), ho(Dp, {
					key: 5,
					labelledby: "entry-dialog-title",
					onClose: b[6] ||= (e) => d.value = null
				}, {
					default: I(() => [F(v) ? (R(), z("p", ng, j(F(v)), 1)) : U("", !0), V(Cm, {
						draft: d.value,
						"onUpdate:draft": b[3] ||= (e) => d.value = e,
						name: ie(d.value.entity_id),
						days: o.value,
						hass: e.state.hass,
						onApply: ce,
						onCancel: b[4] ||= (e) => d.value = null,
						onDelete: b[5] ||= (e) => le(d.value.id)
					}, null, 8, [
						"draft",
						"name",
						"days",
						"hass"
					])]),
					_: 1
				})) : U("", !0),
				m.value ? (R(), ho(Um, {
					key: 6,
					proposals: m.value,
					"entity-name": m.value.entity_id ? ie(m.value.entity_id) : "",
					days: o.value,
					error: h.value,
					onApply: _e,
					onClose: b[7] ||= (e) => m.value = null
				}, null, 8, [
					"proposals",
					"entity-name",
					"days",
					"error"
				])) : U("", !0),
				V(Ch, {
					hass: e.state.hass,
					entries: F(g).entries,
					days: o.value,
					"entity-names": re.value,
					busy: F(_),
					active: F(g).enabled,
					onAddEntity: b[8] ||= (e) => ye(),
					onUpdate: T,
					onEdit: b[9] ||= (e) => d.value = { ...e },
					onAdd: be,
					onSchedule: ye
				}, null, 8, [
					"hass",
					"entries",
					"days",
					"entity-names",
					"busy",
					"active"
				]),
				B("section", null, [
					B("h2", null, j(F(n)("preview")), 1),
					F(y) ? (R(), z("p", rg, j(F(n)("saved_preview")), 1)) : U("", !0),
					B("ul", ig, [(R(!0), z(L, null, zi(F(g).preview, (t) => (R(), z("li", { key: `${t.entry_id}:${t.source_date}` }, [B("span", null, j(ie(t.entity_id)) + " · " + j(new Date(t.start).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })) + " – " + j(new Date(t.end).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })), 1), B("span", null, j(F(n)(t.selected ? "selected" : "skipped")), 1)]))), 128))]),
					F(g).preview.length ? U("", !0) : (R(), z("p", ag, j(F(n)("no_preview")), 1))
				])
			])], 64)) : (R(), z("main", qh, [B("section", null, [b[10] ||= B("h2", null, "C.A.S.P.E.R.", -1), F(v) ? (R(), z(L, { key: 0 }, [B("p", Jh, j(F(v)), 1), V(ee, { onClick: F(S) }, {
				default: I(() => [H(j(F(n)("retry")), 1)]),
				_: 1
			}, 8, ["onClick"])], 64)) : (R(), z("p", Yh, j(F(n)("loading")), 1))])])) : (R(), z("main", Wh, [B("section", null, [i.value ? (R(), z("p", Gh, [H(j(F(n)("controls_error")) + " ", 1), B("button", { onClick: a }, j(F(n)("retry")), 1)])) : (R(), z("p", Kh, j(F(n)("controls_loading")), 1))])]));
		};
	}
}), sg = {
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
		last_action: "Letzte Aktion: {entity} · {phase} · {result} · {time}",
		action_start: "Start",
		action_end: "Ende",
		action_success: "ausgeführt",
		action_failed: "fehlgeschlagen",
		action_on: "Einschalten",
		action_off: "Ausschalten",
		action_open: "Öffnen",
		action_close: "Schliessen",
		action_script: "Script starten",
		action_play: "Medium abspielen",
		action_stop: "Wiedergabe stoppen",
		unsaved: "Ungespeicherte Änderungen.",
		save: "Änderungen speichern",
		discard: "Verwerfen und neu laden",
		control_on: "Simulation: aktiv",
		control_off: "Simulation: inaktiv",
		schedule_on: "Der Zeitplan ist eingeschaltet.",
		schedule_off: "Der Zeitplan ist pausiert; es werden keine Geräte geschaltet.",
		schedule_enable: "Zeitplan einschalten",
		schedule_disable: "Zeitplan ausschalten",
		control_help: "Geräteaktionen laufen nur zu ihren geplanten Zeiten innerhalb eines aktiven Aktivierungszeitraums. Verpasste Aktionen werden nicht nachgeholt. Beim Pausieren oder am Ende eines Aktivierungszeitraums werden Geräte nicht verändert.",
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
		controls_loading: "Lade Home-Assistant-Bedienelemente…",
		controls_error: "Die Home-Assistant-Bedienelemente konnten nicht geladen werden.",
		diagnostics_control_error: "Das Home-Assistant-Diagnosefeld konnte nicht geladen werden.",
		selection_error: "Bitte wähle eine gültige Option aus.",
		action_picker_error: "Bitte wähle eine gültige Aktion aus.",
		add_entity: "Neue Entity hinzufügen",
		add_entry: "Eintrag hinzufügen",
		clear_entity_entries: "Alle Einträge dieser Entity entfernen",
		clear_entity_entries_confirm: "Alle Einträge für {name} entfernen? Beim Speichern werden auch vorgemerkte Endaktionen gelöscht, ohne das Gerät zu schalten. Andere Entities und Aktivierungszeiträume bleiben unverändert.",
		add_entry_for: "Eintrag für {name} hinzufügen",
		schedule_for: "Wochenplan für {name} öffnen",
		history_period: "Historienzeitraum",
		learn: "Historie auswerten",
		history_week: "Letzte Woche",
		history_two_weeks: "Letzte 2 Wochen",
		history_month: "Letzter Monat",
		history_three_months: "Letzte 3 Monate",
		history_six_months: "Letztes halbes Jahr",
		history_year: "Letztes Jahr",
		history_custom: "Benutzerdefiniert",
		history_amount: "Anzahl",
		history_unit: "Einheit",
		history_unit_days: "Tage",
		history_unit_weeks: "Wochen",
		history_unit_months: "Monate",
		history_period_help: "Rückblickend ab heute; ausgewertet werden vollständig vergangene Tage. Maximal zwei Jahre. Die Recorder-Aufbewahrung kann den Zeitraum einschränken.",
		calendar_help: "Einträge verschieben oder am oberen und unteren Rand deren Start und Ende ändern. Per Tastatur: Eintrag öffnen und Zeiten oder Knöpfe verwenden. Dargestellt ist je ein exemplarischer Termin; er wiederholt sich wöchentlich.",
		automation_warning: "Andere Automatisierungen können diese Entity auch während C.A.S.P.E.R. verändern. Prüfe deren Zeitpläne auf Konflikte; C.A.S.P.E.R. deaktiviert sie nicht.",
		time: "Zeit",
		week_label: "{day}, Woche {week}",
		week_heading: "Woche {week}",
		add_day: "Tag hinzufügen",
		add_week: "Woche hinzufügen",
		event_label: "{day} {time}, {duration} Minuten; bearbeiten",
		resize_label: "Dauer von {day} {time} ändern; alternativ Eintrag bearbeiten",
		start_resize_label: "Start von {day} {time} ändern; alternativ Eintrag bearbeiten",
		entity_event_label: "{name}, {day} {time}, {duration} Minuten; bearbeiten",
		entity_resize_label: "Dauer von {name}, {day} {time} ändern; alternativ Eintrag bearbeiten",
		entity_start_resize_label: "Start von {name}, {day} {time} ändern; alternativ Eintrag bearbeiten",
		calendar_icon_error: "Die Home-Assistant-Icons konnten nicht vollständig geladen werden.",
		calendar_clock_error: "Die aktuelle Zeit in der Home-Assistant-Zeitzone kann nicht angezeigt werden.",
		current_time: "Aktuelle Zeit: {time}",
		choose_device: "Wähle ein Gerät aus.",
		entry: "Eintrag: {name}",
		weekday: "Wochentag",
		duration: "Dauer",
		duration_error: "Bitte eine Dauer zwischen einer Minute und 52 Wochen eingeben.",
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
		random_timing: "Zufallsabweichung ±5 Minuten",
		probability: "Häufigkeit",
		probability_always: "Immer",
		probability_very_often: "Sehr oft",
		probability_often: "Oft",
		probability_half: "50–50",
		probability_error: "Bitte wähle eine gültige Häufigkeit aus.",
		actions: "Aktionen",
		on_start: "Beim Start",
		power_on: "Gerät einschalten / öffnen",
		play_media: "Medium abspielen",
		run_script: "Home-Assistant-Script ausführen",
		cover_action: "Cover steuern",
		cover_start: "Cover beim Start",
		cover_open: "Öffnen",
		cover_close: "Schliessen",
		history_cover_start: "Intervalle auswerten, die beginnen mit",
		media_id: "Medien-ID",
		media_type: "Medientyp",
		script: "Script",
		select: "Bitte auswählen",
		on_end: "Am Ende",
		power_off: "Gerät ausschalten / schliessen",
		stop_media: "Wiedergabe stoppen",
		no_action: "Keine Aktion",
		jitter_help: "Die Zufallsabweichung verschiebt Start und Ende gemeinsam. Bei Script-Aktionen steuert das Script das Gerät selbst.",
		history_title: "Historienvorschläge",
		history_usable_days: "Auswertbare Tage: {days}",
		history_merge_error: "Überlappende Einträge können nicht zusammengeführt werden, weil die gemeinsame Dauer 52 Wochen überschreitet.",
		history_entity: "Ausgewertete Entity: {entity}",
		history_entity_missing: "Die ausgewertete Entity kann nicht bestätigt werden. Starte Home Assistant nach dem C.A.S.P.E.R.-Update neu und lade diese Seite erneut.",
		history_coverage: "Vollständig vergangene Tage mit bekannten Zuständen werden für die Häufigkeit verwendet. Prüfe Recorder-Aufbewahrung und Ausschlüsse, falls weniger Tage als erwartet auswertbar sind.",
		history_partial: "Tage mit teilweiser Aufzeichnung und vollständigen Intervallen: {days}. Sie zählen nur für tatsächlich beobachtete Intervalle; die Wahrscheinlichkeiten können deshalb weniger aussagekräftig sein.",
		history_help: "Bitte prüfen: Die Wahrscheinlichkeit entspricht der beobachteten Häufigkeit. Aufgezeichnete Änderungen durch Automatisierungen und frühere Simulationen werden berücksichtigt; C.A.S.P.E.R. unterscheidet deren Ursachen nicht.",
		history_diagnostics: "Historien-Diagnose",
		history_diagnostics_help: "Zur Fehlersuche kannst du diese Zusammenfassung kopieren und teilen. Sie enthält Datumsangaben, die Zeitzone, tägliche Zustandsanzahlen und Ausgangszustände, aber keinen Entity-Namen und keine genauen Schaltzeiten. Prüfe sie vor dem Teilen; es wird nichts automatisch übertragen.",
		history_diagnostics_missing: "Die Diagnose ist nicht verfügbar. Starte Home Assistant nach dem C.A.S.P.E.R.-Update neu und lade diese Seite erneut.",
		history_probability: "Wahrscheinlichkeit: {probability} %",
		history_observed: "{observed} von {total} Tagen",
		next_day: "(nächster Tag)",
		apply_selected: "Ausgewählte übernehmen",
		no_history: "Keine vollständigen passenden Intervalle gefunden.",
		close: "Schliessen",
		overview_title: "Alle Einträge",
		overview_help: "Wochenplan aller Entities, einschliesslich ungespeicherter Änderungen. Die Auswahl blendet Entities nur in dieser Ansicht ein oder aus. Farbige Lampen zeigen ihre aktuelle Lichtfarbe, falls verfügbar; andere Farben werden automatisch zugewiesen.",
		overview_empty: "Noch keine Einträge vorhanden.",
		overview_hidden: "Alle Entities sind in dieser Ansicht ausgeblendet.",
		entity_info_for: "Informationen zu {name} anzeigen",
		group_by: "Kalender gruppieren nach",
		group_all: "Keine Gruppierung",
		group_area: "Bereich",
		group_label: "Label",
		group_unassigned: "Ohne Zuordnung",
		group_registry_unavailable: "Bereiche und Labels sind noch nicht verfügbar. Bitte warte auf Home Assistant oder wähle keine Gruppierung.",
		labels_loading: "Lade Labels…",
		labels_error: "Die Home-Assistant-Labels konnten nicht geladen werden.",
		labels_refresh: "Labels aktualisieren",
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
}, cg = {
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
		last_action: "Last action: {entity} · {phase} · {result} · {time}",
		action_start: "Start",
		action_end: "End",
		action_success: "completed",
		action_failed: "failed",
		action_on: "turn on",
		action_off: "turn off",
		action_open: "open",
		action_close: "close",
		action_script: "run script",
		action_play: "play media",
		action_stop: "stop playback",
		unsaved: "Unsaved changes.",
		save: "Save changes",
		discard: "Discard and reload",
		control_on: "Simulation: active",
		control_off: "Simulation: inactive",
		schedule_on: "The schedule is enabled.",
		schedule_off: "The schedule is paused; no device actions will run.",
		schedule_enable: "Enable schedule",
		schedule_disable: "Disable schedule",
		control_help: "Devices are controlled only at scheduled times inside an enabled activation period. Missed actions are not replayed. Pausing the schedule or ending an activation period does not change devices.",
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
		controls_loading: "Loading Home Assistant controls…",
		controls_error: "Unable to load Home Assistant controls.",
		diagnostics_control_error: "Unable to load the Home Assistant diagnostics field.",
		selection_error: "Please choose a valid option.",
		action_picker_error: "Please select a valid action.",
		add_entity: "Add new entity",
		add_entry: "Add entry",
		clear_entity_entries: "Remove all entries for this entity",
		clear_entity_entries_confirm: "Remove all entries for {name}? Saving also cancels its pending end actions without changing the device. Other entities and activation periods are not affected.",
		add_entry_for: "Add entry for {name}",
		schedule_for: "Open weekly schedule for {name}",
		history_period: "History period",
		learn: "Analyse history",
		history_week: "Last week",
		history_two_weeks: "Last 2 weeks",
		history_month: "Last month",
		history_three_months: "Last 3 months",
		history_six_months: "Last 6 months",
		history_year: "Last year",
		history_custom: "Custom",
		history_amount: "Amount",
		history_unit: "Unit",
		history_unit_days: "Days",
		history_unit_weeks: "Weeks",
		history_unit_months: "Months",
		history_period_help: "Looking back from today; only fully elapsed days are analysed. Maximum two years. Recorder retention may limit the available history.",
		calendar_help: "Drag entries to move them, or drag their top and bottom edges to change the start and end. With a keyboard, open an entry and use the fields or buttons. Each displayed entry is an example of a weekly recurrence.",
		automation_warning: "Other automations can also change this entity while C.A.S.P.E.R. is running. Review their schedules to avoid conflicts; C.A.S.P.E.R. does not disable them.",
		time: "Time",
		week_label: "{day}, week {week}",
		week_heading: "Week {week}",
		add_day: "Add day",
		add_week: "Add week",
		event_label: "{day} {time}, {duration} minutes; edit",
		resize_label: "Change duration of {day} {time}; alternatively edit the entry",
		start_resize_label: "Change start of {day} {time}; alternatively edit the entry",
		entity_event_label: "{name}, {day} {time}, {duration} minutes; edit",
		entity_resize_label: "Change duration of {name}, {day} {time}; alternatively edit the entry",
		entity_start_resize_label: "Change start of {name}, {day} {time}; alternatively edit the entry",
		calendar_icon_error: "Unable to load all Home Assistant icons.",
		calendar_clock_error: "Unable to display the current time in the Home Assistant time zone.",
		current_time: "Current time: {time}",
		choose_device: "Choose a device.",
		entry: "Entry: {name}",
		weekday: "Day of week",
		duration: "Duration",
		duration_error: "Enter a duration between one minute and 52 weeks.",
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
		random_timing: "Random time variation ±5 minutes",
		probability: "Frequency",
		probability_always: "Always",
		probability_very_often: "Very often",
		probability_often: "Often",
		probability_half: "50–50",
		probability_error: "Select a valid frequency.",
		actions: "Actions",
		on_start: "At start",
		power_on: "Turn on / open device",
		play_media: "Play media",
		run_script: "Run Home Assistant script",
		cover_action: "Control cover",
		cover_start: "Cover at start",
		cover_open: "Open",
		cover_close: "Close",
		history_cover_start: "Analyse intervals starting with",
		media_id: "Media ID",
		media_type: "Media type",
		script: "Script",
		select: "Please select",
		on_end: "At end",
		power_off: "Turn off / close device",
		stop_media: "Stop playback",
		no_action: "No action",
		jitter_help: "Random variation shifts the start and end together. For script actions, the script controls the device.",
		history_title: "History suggestions",
		history_usable_days: "Usable days: {days}",
		history_merge_error: "Overlapping entries cannot be merged because the combined duration exceeds 52 weeks.",
		history_entity: "Analysed entity: {entity}",
		history_entity_missing: "The analysed entity cannot be confirmed. Restart Home Assistant after updating C.A.S.P.E.R. and reload this page.",
		history_coverage: "Complete past days with known states are used for frequency estimates. Check Recorder retention and exclusions if fewer days are usable than expected.",
		history_partial: "Partially recorded days with complete intervals: {days}. They count only for intervals actually observed, so probabilities can be less representative.",
		history_help: "Please review: probability reflects observed frequency. Recorded changes from automations and earlier simulations are included; C.A.S.P.E.R. does not distinguish their causes.",
		history_diagnostics: "History diagnostics",
		history_diagnostics_help: "For troubleshooting, you can copy and share this summary. It contains dates, the time zone, daily state counts and starting states, but no entity name or exact switching times. Review it before sharing; nothing is sent automatically.",
		history_diagnostics_missing: "Diagnostics are unavailable. Restart Home Assistant after updating C.A.S.P.E.R. and reload this page.",
		history_probability: "Probability: {probability}%",
		history_observed: "{observed} of {total} days",
		next_day: "(next day)",
		apply_selected: "Apply selected",
		no_history: "No complete matching intervals found.",
		close: "Close",
		overview_title: "All entries",
		overview_help: "Weekly schedule for all entities, including unsaved changes. Selecting entities only changes this view. Colour-capable lights use their current light colour when available; other colours are assigned automatically.",
		overview_empty: "No entries yet.",
		overview_hidden: "All entities are hidden in this view.",
		entity_info_for: "Show information for {name}",
		group_by: "Group calendars by",
		group_all: "No grouping",
		group_area: "Area",
		group_label: "Label",
		group_unassigned: "Unassigned",
		group_registry_unavailable: "Areas and labels are not available yet. Wait for Home Assistant or choose no grouping.",
		labels_loading: "Loading labels…",
		labels_error: "Unable to load Home Assistant labels.",
		labels_refresh: "Refresh labels",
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
function lg() {
	return pp({
		legacy: !1,
		locale: "en",
		fallbackLocale: "en",
		messages: {
			de: sg.config_panel,
			en: cg.config_panel
		}
	});
}
function ug(e) {
	return e.toLowerCase().split(/[-_]/)[0] === "de" ? "de" : "en";
}
// frontend/style.css?inline
var dg = ":host{color:var(--primary-text-color);background:var(--primary-background-color);min-height:100vh;display:block}*{box-sizing:border-box}header{background:var(--app-header-background-color,var(--card-background-color));z-index:3;align-items:center;gap:12px;padding:14px 20px;display:flex;position:sticky;top:0}header h1{flex:1;margin:0;font-size:1.4rem}header img{border-radius:9px;width:42px;height:42px}.simulation-status{color:var(--secondary-text-color);font-weight:600}main{max-width:1500px;margin:auto;padding:20px}section{background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 1px 5px #0002);border-radius:12px;margin-bottom:16px;padding:18px}h2{margin:0 0 12px;font-size:1.15rem}h3{margin:16px 0 10px;font-size:1rem}.row{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.entity-picker{flex:280px;min-width:0;max-width:100%}.entity-picker ha-selector{width:100%;display:block}.ha-field{min-width:180px;max-width:100%}label{gap:4px;font-size:.9rem;display:grid}input,select,button{font:inherit;border:1px solid var(--divider-color,#888);color:var(--primary-text-color);background:var(--card-background-color);border-radius:6px;padding:7px 9px}input[type=checkbox]{width:18px;height:18px}button{cursor:pointer;min-height:38px}button:disabled{cursor:not-allowed;opacity:.55}button.primary{color:var(--text-primary-color,white);background:var(--primary-color);border-color:var(--primary-color)}button.danger{color:var(--error-color,#b22)}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--primary-color);outline-offset:2px}.notice{border-left:4px solid var(--warning-color,#efb000);background:var(--secondary-background-color);margin-bottom:12px;padding:12px}.error{border-color:var(--error-color,#b22)}dialog{box-sizing:border-box;width:min(800px,100vw - 24px);max-height:calc(100dvh - 24px);color:var(--primary-text-color);background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 4px 20px #0005);border:0;border-radius:12px;padding:20px;overflow:auto}dialog::backdrop{background:#0008}dialog h3:first-child{margin-top:0}.muted{color:var(--secondary-text-color);font-size:.9rem}.history-diagnostics{box-sizing:border-box;width:100%;max-width:100%;color:var(--primary-text-color);background:var(--secondary-background-color)}.history-coverage{background:var(--secondary-background-color);border-radius:6px;padding:5px 9px;font-weight:600;display:inline-block}.history-actions{margin-top:16px}.proposal-groups{gap:12px;margin:16px 0;display:grid}.proposal-group{border:1px solid var(--divider-color);border-radius:8px;min-width:0;padding:8px}.proposal-group legend{padding:0 6px;font-weight:600}.proposal{cursor:pointer;border-radius:6px;align-items:flex-start;gap:10px;padding:9px;display:flex}.proposal+.proposal{border-top:1px solid var(--divider-color)}.proposal::part(base){align-items:flex-start}.proposal-content{gap:3px;min-width:0;display:grid}.calendar-legend{flex-wrap:wrap;gap:8px 14px;margin:12px 0;display:flex}.grouping-control{width:fit-content;margin:12px 0}.calendar-group+.calendar-group{margin-top:20px}.legend-item{overflow-wrap:anywhere;border:1px solid var(--divider-color,#888);border-radius:8px;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;padding:6px;display:flex}.legend-label{align-items:center;gap:6px;display:inline-flex}.legend-icon{border-radius:6px;flex:0 0 28px;justify-content:center;align-items:center;height:28px;display:inline-flex}.legend-icon ha-icon,.legend-icon ha-state-icon,.event-move ha-icon,.event-move ha-state-icon{--mdc-icon-size:18px;width:18px;height:18px}.icon-button{--ha-icon-button-size:40px}.icon-button svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;width:20px;height:20px}.list{margin:0;padding:0;list-style:none}.list li{border-bottom:1px solid var(--divider-color);flex-wrap:wrap;align-items:center;gap:8px;padding:8px 0;display:flex}.list li span{flex:1}.calendar-scroll{border:1px solid var(--divider-color);border-radius:8px;max-height:72vh;overflow:auto}.calendar{--calendar-header-height:36px;grid-template-columns:55px repeat(7,minmax(110px,1fr));min-width:825px;display:grid}.time-heading,.week-heading,.day-heading{background:var(--card-background-color);text-align:center;border-bottom:1px solid var(--divider-color);padding:8px;position:sticky}.time-heading{z-index:4;grid-row:span 2;top:0}.week-heading{z-index:3;height:var(--calendar-header-height);border-left:1px solid var(--divider-color);font-weight:600;top:0}.day-heading{top:var(--calendar-header-height);z-index:2;height:var(--calendar-header-height)}.hours,.day-column{height:1056px;position:relative}.hours span{color:var(--secondary-text-color);font-size:.75rem;position:absolute;right:6px;transform:translateY(-50%)}.day-column{border-left:1px solid var(--divider-color);background:repeating-linear-gradient(to bottom, transparent 0, transparent 43px, var(--divider-color) 43px, var(--divider-color) 44px)}.current-time{background:var(--error-color,#db4437);z-index:2;pointer-events:none;height:2px;position:absolute;left:0;right:0}.event{background:var(--primary-color);color:var(--text-primary-color,white);z-index:1;border-radius:6px;flex-direction:column;min-height:22px;font-size:.78rem;display:flex;position:absolute;left:3px;right:3px;overflow:hidden;box-shadow:0 1px 4px #0004}.event.disabled{opacity:.5}.event-move{color:inherit;text-align:left;touch-action:none;cursor:grab;background:0 0;border:0;border-radius:0;flex:1;min-height:0;padding:3px 4px;overflow:hidden}.event-move ha-icon,.event-move ha-state-icon{vertical-align:middle}.event-name{text-overflow:ellipsis;white-space:nowrap;vertical-align:middle;max-width:calc(100% - 20px);font-weight:600;display:inline-block;overflow:hidden}.event-resize{color:inherit;cursor:ns-resize;touch-action:none;background:#0003;border:0;border-radius:0;height:10px;min-height:10px;padding:0;line-height:10px}.preview{max-height:300px;overflow:auto}@media (width<=600px){main{padding:10px}section{padding:12px}header{padding:10px}}@media (width<=420px){header{flex-wrap:wrap}header .primary{flex:100%}}", fg = new URL("icon.png", import.meta.url).href, pg = class extends Ie {
	static properties = {
		hass: { attribute: !1 },
		narrow: { type: Boolean }
	};
	static styles = a(dg);
	state = /* @__PURE__ */ Xn({
		hass: null,
		narrow: !1
	});
	app = null;
	i18n = lg();
	connectedCallback() {
		super.connectedCallback(), this.updateComplete.then(() => {
			if (this.isConnected && !this.app) {
				let e = this.renderRoot.querySelector("#app");
				if (!e) throw Error("CASPER panel container is missing");
				this.app = Us(og, {
					state: this.state,
					iconUrl: fg
				}), this.app.use(this.i18n), this.app.mount(e);
			}
		});
	}
	disconnectedCallback() {
		this.app?.unmount(), this.app = null, super.disconnectedCallback();
	}
	willUpdate() {
		this.state.hass = this.hass ?? null, this.state.narrow = !!this.narrow, this.i18n.global.locale.value = ug(this.hass?.language ?? "en");
	}
	render() {
		return ye`<div id="app"></div>`;
	}
};
customElements.define("casper-panel", pg);
