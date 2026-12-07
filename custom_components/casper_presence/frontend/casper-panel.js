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
var S = globalThis, te = (e) => e, ne = S.trustedTypes, C = ne ? ne.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, re = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, ie = "?" + w, ae = `<${ie}>`, T = document, oe = () => T.createComment(""), se = (e) => e === null || typeof e != "object" && typeof e != "function", ce = Array.isArray, le = (e) => ce(e) || typeof e?.[Symbol.iterator] == "function", ue = "[ 	\n\f\r]", de = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, fe = /-->/g, pe = />/g, me = RegExp(`>|${ue}(?:([^\\s"'>=/]+)(${ue}*=${ue}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), he = /'/g, ge = /"/g, _e = /^(?:script|style|textarea|title)$/i, ve = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), ye = Symbol.for("lit-noChange"), E = Symbol.for("lit-nothing"), be = /* @__PURE__ */ new WeakMap(), xe = T.createTreeWalker(T, 129);
function Se(e, t) {
	if (!ce(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return C === void 0 ? t : C.createHTML(t);
}
var Ce = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = de;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === de ? c[1] === "!--" ? o = fe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = me) : (_e.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = me) : o = pe : o === me ? c[0] === ">" ? (o = i ?? de, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? me : c[3] === "\"" ? ge : he) : o === ge || o === he ? o = me : o === fe || o === pe ? o = de : (o = me, i = void 0);
		let d = o === me && e[t + 1].startsWith("/>") ? " " : "";
		a += o === de ? n + ae : l >= 0 ? (r.push(s), n.slice(0, l) + re + n.slice(l) + w + d) : n + w + (l === -2 ? t : d);
	}
	return [Se(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, we = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Ce(t, n);
		if (this.el = e.createElement(l, r), xe.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = xe.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(re)) {
					let t = u[o++], n = i.getAttribute(e).split(w), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ke : r[1] === "?" ? Ae : r[1] === "@" ? je : Oe
					}), i.removeAttribute(e);
				} else e.startsWith(w) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (_e.test(i.tagName)) {
					let e = i.textContent.split(w), t = e.length - 1;
					if (t > 0) {
						i.textContent = ne ? ne.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], oe()), xe.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], oe());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ie) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(w, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += w.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = T.createElement("template");
		return n.innerHTML = e, n;
	}
};
function Te(e, t, n = e, r) {
	if (t === ye) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = se(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = Te(e, i._$AS(e, t.values), i, r)), t;
}
var Ee = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? T).importNode(t, !0);
		xe.currentNode = r;
		let i = xe.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new De(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Me(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = xe.nextNode(), a++);
		}
		return xe.currentNode = T, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, De = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = E, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = Te(this, e, t), se(e) ? e === E || e == null || e === "" ? (this._$AH !== E && this._$AR(), this._$AH = E) : e !== this._$AH && e !== ye && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? le(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== E && se(this._$AH) ? this._$AA.nextSibling.data = e : this.T(T.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = we.createElement(Se(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Ee(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = be.get(e.strings);
		return t === void 0 && be.set(e.strings, t = new we(e)), t;
	}
	k(t) {
		ce(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(oe()), this.O(oe()), this, this.options)) : r = n[i], r._$AI(a), i++;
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
}, Oe = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = E, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = E;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = Te(this, e, t, 0), a = !se(e) || e !== this._$AH && e !== ye, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = Te(this, r[n + o], t, o), s === ye && (s = this._$AH[o]), a ||= !se(s) || s !== this._$AH[o], s === E ? e = E : e !== E && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === E ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ke = class extends Oe {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === E ? void 0 : e;
	}
}, Ae = class extends Oe {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== E);
	}
}, je = class extends Oe {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = Te(this, e, t, 0) ?? E) === ye) return;
		let n = this._$AH, r = e === E && n !== E || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== E && (n === E || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Me = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		Te(this, e);
	}
};
(0, S.litHtmlPolyfillSupport)?.(we, De), (S.litHtmlVersions ??= []).push("3.3.3");
var Ne = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new De(t.insertBefore(oe(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Pe = globalThis, Fe = class extends x {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ne(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return ye;
	}
};
Fe._$litElement$ = !0, Fe.finalized = !0, Pe.litElementHydrateSupport?.({ LitElement: Fe }), (0, Pe.litElementPolyfillSupport)?.({ LitElement: Fe }), (Pe.litElementVersions ??= []).push("4.2.2");
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Ie(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var D = {}, Le = [], Re = () => {}, ze = () => !1, Be = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ve = (e) => e.startsWith("onUpdate:"), He = Object.assign, Ue = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, We = Object.prototype.hasOwnProperty, O = (e, t) => We.call(e, t), k = Array.isArray, Ge = (e) => Ze(e) === "[object Map]", Ke = (e) => Ze(e) === "[object Set]", qe = (e) => Ze(e) === "[object Date]", A = (e) => typeof e == "function", j = (e) => typeof e == "string", Je = (e) => typeof e == "symbol", M = (e) => typeof e == "object" && !!e, Ye = (e) => (M(e) || A(e)) && A(e.then) && A(e.catch), Xe = Object.prototype.toString, Ze = (e) => Xe.call(e), Qe = (e) => Ze(e).slice(8, -1), $e = (e) => Ze(e) === "[object Object]", et = (e) => j(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, tt = /* @__PURE__ */ Ie(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), nt = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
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
	if (k(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = j(r) ? yt(r) : ht(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (j(e) || M(e)) return e;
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
	if (j(e)) t = e;
	else if (k(e)) for (let n = 0; n < e.length; n++) {
		let r = bt(e[n]);
		r && (t += r + " ");
	}
	else if (M(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var xt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", St = /* @__PURE__ */ Ie(xt);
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
	let r = Ge(e), i = Ge(t);
	if (r || i || (r = Ke(e), i = Ke(t), r || i)) return r && i ? Tt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !Ot(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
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
	let r = qe(e), i = qe(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Je(e), i = Je(t), r || i ? e === t : (r = k(e), i = k(t), r || i ? r && i ? Dt(e, t, n, wt) : !1 : (r = M(e), i = M(t), r || i ? !r || !i ? !1 : Dt(e, t, n, Et) : String(e) === String(t))));
}
function kt(e, t) {
	return e.findIndex((e) => Ot(e, t));
}
var At = (e) => !!(e && e.__v_isRef === !0), N = (e) => j(e) ? e : e == null ? "" : k(e) || M(e) && (e.toString === Xe || !A(e.toString)) ? At(e) ? N(e.value) : JSON.stringify(e, jt, 2) : String(e), jt = (e, t) => At(t) ? jt(e, t.value) : Ge(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Mt(t, r) + " =>"] = n, e), {}) } : Ke(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Mt(e)) } : Je(t) ? Mt(t) : M(t) && !k(t) && !$e(t) ? String(t) : t, Mt = (e, t = "") => Je(e) ? `Symbol(${e.description ?? t})` : e, Nt, Pt = class {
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
var P, Rt = /* @__PURE__ */ new WeakSet(), zt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Nt && (Nt.active ? Nt.effects.push(this) : this.flags &= -2);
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
		let e = P, t = Qt;
		P = this, Qt = !0;
		try {
			return this.fn();
		} finally {
			qt(this), P = e, Qt = t, this.flags &= -3;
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
	let t = e.dep, n = P, r = Qt;
	P = e, Qt = !0;
	try {
		Kt(e);
		let n = e.fn(e._value);
		(t.version === 0 || lt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		P = n, Qt = r, qt(e), e.flags &= -3;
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
		let e = P;
		P = void 0;
		try {
			t();
		} finally {
			P = e;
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
		if (!P || !Qt || P === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== P) t = this.activeLink = new an(P, this), P.deps ? (t.prevDep = P.depsTail, P.depsTail.nextDep = t, P.depsTail = t) : P.deps = P.depsTail = t, sn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = P.depsTail, t.nextDep = void 0, P.depsTail.nextDep = t, P.depsTail = t, P.deps === t && (P.deps = e);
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
	if (Qt && P) {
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
		let i = k(e), a = i && et(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === dn || !Je(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(dn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(ln)), Ge(e) && s(o.get(un)));
				break;
			case "delete":
				i || (s(o.get(ln)), Ge(e) && s(o.get(un)));
				break;
			case "set": Ge(e) && s(o.get(ln));
		}
	}
	Gt();
}
function mn(e) {
	let t = /* @__PURE__ */ F(e);
	return t === e || (fn(t, "iterate", dn), /* @__PURE__ */ er(e)) ? t : /* @__PURE__ */ $n(e) ? /* @__PURE__ */ Qn(e) ? t.map((e) => ir(rr(e))) : t.map(ir) : t.map(rr);
}
function hn(e) {
	return fn(e = /* @__PURE__ */ F(e), "iterate", dn), e;
}
function gn(e, t) {
	return /* @__PURE__ */ $n(e) ? ir(/* @__PURE__ */ Qn(e) ? rr(t) : t) : rr(t);
}
var _n = {
	__proto__: null,
	[Symbol.iterator]() {
		return vn(this, Symbol.iterator, (e) => gn(this, e));
	},
	concat(...e) {
		return mn(this).concat(...e.map((e) => k(e) ? mn(e) : e));
	},
	entries() {
		return vn(this, "entries", (e) => (e[1] = gn(this, e[1]), e));
	},
	every(e, t) {
		return xn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return xn(this, "filter", e, t, (e) => e.map((e) => gn(this, e)), arguments);
	},
	find(e, t) {
		return xn(this, "find", e, t, (e) => gn(this, e), arguments);
	},
	findIndex(e, t) {
		return xn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return xn(this, "findLast", e, t, (e) => gn(this, e), arguments);
	},
	findLastIndex(e, t) {
		return xn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return xn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Cn(this, "includes", e);
	},
	indexOf(...e) {
		return Cn(this, "indexOf", e);
	},
	join(e) {
		return mn(this).join(e);
	},
	lastIndexOf(...e) {
		return Cn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return xn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return wn(this, "pop");
	},
	push(...e) {
		return wn(this, "push", e);
	},
	reduce(e, ...t) {
		return Sn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Sn(this, "reduceRight", e, t);
	},
	shift() {
		return wn(this, "shift");
	},
	some(e, t) {
		return xn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return wn(this, "splice", e);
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
		return wn(this, "unshift", e);
	},
	values() {
		return vn(this, "values", (e) => gn(this, e));
	}
};
function vn(e, t, n) {
	let r = hn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ er(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => yn(a.next(), n), i !== bn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => yn(a._next(), n);
	}
	return a;
}
function yn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var bn = Array.prototype;
function xn(e, t, n, r, i, a) {
	let o = hn(e), s = o !== e && !/* @__PURE__ */ er(e), c = o[t];
	if (c !== bn[t]) {
		let t = c.apply(e, a);
		return s ? rr(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, gn(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Sn(e, t, n, r) {
	let i = hn(e), a = i !== e && !/* @__PURE__ */ er(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = gn(e, t)), n.call(this, t, gn(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? gn(e, c) : c;
}
function Cn(e, t, n) {
	let r = /* @__PURE__ */ F(e);
	fn(r, "iterate", dn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ tr(n[0]) ? (n[0] = /* @__PURE__ */ F(n[0]), r[t](...n)) : i;
}
function wn(e, t, n = []) {
	en(), Wt();
	let r = (/* @__PURE__ */ F(e))[t].apply(e, n);
	return Gt(), tn(), r;
}
var Tn = /* @__PURE__ */ Ie("__proto__,__v_isRef,__isVue"), En = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Je));
function Dn(e) {
	Je(e) || (e = String(e));
	let t = /* @__PURE__ */ F(this);
	return fn(t, "has", e), t.hasOwnProperty(e);
}
var On = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Kn : Gn : i ? Wn : Un).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = k(e);
		if (!r) {
			let e;
			if (a && (e = _n[t])) return e;
			if (t === "hasOwnProperty") return Dn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ ar(e) ? e : n);
		if ((Je(t) ? En.has(t) : Tn(t)) || (r || fn(e, "get", t), i)) return o;
		if (/* @__PURE__ */ ar(o)) {
			let e = a && et(t) ? o : o.value;
			return r && M(e) ? /* @__PURE__ */ Xn(e) : e;
		}
		return M(o) ? r ? /* @__PURE__ */ Xn(o) : /* @__PURE__ */ Jn(o) : o;
	}
}, kn = class extends On {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = k(e) && et(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ $n(i);
			if (!/* @__PURE__ */ er(n) && !/* @__PURE__ */ $n(n) && (i = /* @__PURE__ */ F(i), n = /* @__PURE__ */ F(n)), !a && /* @__PURE__ */ ar(i) && !/* @__PURE__ */ ar(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : O(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ ar(e) ? e : r);
		return e === /* @__PURE__ */ F(r) && s && (o ? lt(n, i) && pn(e, "set", t, n, i) : pn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = O(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && pn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Je(t) && En.has(t) || fn(e, "has", t), n;
	}
	ownKeys(e) {
		return fn(e, "iterate", k(e) ? "length" : ln), Reflect.ownKeys(e);
	}
}, An = class extends On {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, jn = /* @__PURE__ */ new kn(), Mn = /* @__PURE__ */ new An(), Nn = /* @__PURE__ */ new kn(!0), Pn = (e) => e, Fn = (e) => Reflect.getPrototypeOf(e);
function In(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ F(i), o = Ge(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Pn : t ? ir : rr;
		return !t && fn(a, "iterate", c ? un : ln), He(Object.create(l), { next() {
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
function Ln(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Rn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ F(r), a = /* @__PURE__ */ F(n);
			e || (lt(n, a) && fn(i, "get", n), fn(i, "get", a));
			let { has: o } = Fn(i), s = t ? Pn : e ? ir : rr;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && fn(/* @__PURE__ */ F(t), "iterate", ln), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ F(n), i = /* @__PURE__ */ F(t);
			return e || (lt(t, i) && fn(r, "has", t), fn(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ F(a), s = t ? Pn : e ? ir : rr;
			return !e && fn(o, "iterate", ln), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return He(n, e ? {
		add: Ln("add"),
		set: Ln("set"),
		delete: Ln("delete"),
		clear: Ln("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ F(this), r = Fn(n), i = /* @__PURE__ */ F(e), a = !t && !/* @__PURE__ */ er(e) && !/* @__PURE__ */ $n(e) ? i : e;
			return r.has.call(n, a) || lt(e, a) && r.has.call(n, e) || lt(i, a) && r.has.call(n, i) || (n.add(a), pn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ er(n) || /* @__PURE__ */ $n(n) || (n = /* @__PURE__ */ F(n));
			let r = /* @__PURE__ */ F(this), { has: i, get: a } = Fn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ F(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? lt(n, s) && pn(r, "set", e, n, s) : pn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ F(this), { has: n, get: r } = Fn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ F(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && pn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ F(this), t = e.size !== 0, n = e.clear();
			return t && pn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = In(r, e, t);
	}), n;
}
function zn(e, t) {
	let n = Rn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(O(n, i) && i in r ? n : r, i, a);
}
var Bn = { get: /* @__PURE__ */ zn(!1, !1) }, Vn = { get: /* @__PURE__ */ zn(!1, !0) }, Hn = { get: /* @__PURE__ */ zn(!0, !1) }, Un = /* @__PURE__ */ new WeakMap(), Wn = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap();
function qn(e) {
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
function Jn(e) {
	return /* @__PURE__ */ $n(e) ? e : Zn(e, !1, jn, Bn, Un);
}
// @__NO_SIDE_EFFECTS__
function Yn(e) {
	return Zn(e, !1, Nn, Vn, Wn);
}
// @__NO_SIDE_EFFECTS__
function Xn(e) {
	return Zn(e, !0, Mn, Hn, Gn);
}
function Zn(e, t, n, r, i) {
	if (!M(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = qn(Qe(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Qn(e) {
	return /* @__PURE__ */ $n(e) ? /* @__PURE__ */ Qn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function $n(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function er(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function tr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ F(t) : e;
}
function nr(e) {
	return !O(e, "__v_skip") && Object.isExtensible(e) && dt(e, "__v_skip", !0), e;
}
var rr = (e) => M(e) ? /* @__PURE__ */ Jn(e) : e, ir = (e) => M(e) ? /* @__PURE__ */ Xn(e) : e;
// @__NO_SIDE_EFFECTS__
function ar(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return sr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function or(e) {
	return sr(e, !0);
}
function sr(e, t) {
	return /* @__PURE__ */ ar(e) ? e : new cr(e, t);
}
var cr = class {
	constructor(e, t) {
		this.dep = new on(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ F(e), this._value = t ? e : rr(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ er(e) || /* @__PURE__ */ $n(e);
		e = n ? e : /* @__PURE__ */ F(e), lt(e, t) && (this._rawValue = e, this._value = n ? e : rr(e), this.dep.trigger());
	}
};
function L(e) {
	return /* @__PURE__ */ ar(e) ? e.value : e;
}
var lr = {
	get: (e, t, n) => t === "__v_raw" ? e : L(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ ar(i) && !/* @__PURE__ */ ar(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function ur(e) {
	return /* @__PURE__ */ Qn(e) ? e : new Proxy(e, lr);
}
var dr = class {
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
function fr(e) {
	return new dr(e);
}
var pr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new on(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && P !== this) return Ut(this, !0), !0;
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
function mr(e, t, n = !1) {
	let r, i;
	return A(e) ? r = e : (r = e.get, i = e.set), new pr(r, i, n);
}
var hr = {}, gr = /* @__PURE__ */ new WeakMap(), _r = void 0;
function vr(e, t = !1, n = _r) {
	if (n) {
		let t = gr.get(n);
		t || gr.set(n, t = []), t.push(e);
	}
}
function yr(e, t, n = D) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ er(e) || i === !1 || i === 0 ? br(e, 1) : br(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ ar(e) ? (d = () => e.value, m = /* @__PURE__ */ er(e)) : /* @__PURE__ */ Qn(e) ? (d = () => l(e), m = !0) : k(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ Qn(e) || /* @__PURE__ */ er(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ ar(e)) return e.value;
		if (/* @__PURE__ */ Qn(e)) return l(e);
		if (A(e)) return c ? c(e, 2) : e();
	})) : d = A(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			en();
			try {
				f();
			} finally {
				tn();
			}
		}
		let t = _r;
		_r = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			_r = t;
		}
	} : Re, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => br(e(), t);
	}
	let g = It(), _ = () => {
		u.stop(), g && g.active && Ue(g.effects, u);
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
	let v = h ? Array(e.length).fill(hr) : hr, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => lt(e, v[t])) : lt(n, v))) {
					let e = _r;
					en();
					try {
						f && f(), _r = u;
						let e = [
							n,
							v === hr ? void 0 : h && v[0] === hr ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						_r = e, tn();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new zt(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => vr(e, !1, u), f = u.onStop = () => {
		let e = gr.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			gr.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function br(e, t = 1e400, n) {
	if (t <= 0 || !M(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ ar(e)) br(e.value, t, n);
	else if (k(e)) for (let r = 0; r < e.length; r++) br(e[r], t, n);
	else if (Ke(e) || Ge(e)) e.forEach((e) => {
		br(e, t, n);
	});
	else if ($e(e)) {
		for (let r in e) br(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && br(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function xr(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Cr(e, t, n);
	}
}
function Sr(e, t, n, r) {
	if (A(e)) {
		let i = xr(e, t, n, r);
		return i && Ye(i) && i.catch((e) => {
			Cr(e, t, n, void 0, !0);
		}), i;
	}
	if (k(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Sr(e[a], t, n, r));
		return i;
	}
}
function Cr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || D;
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
			en(), xr(o, null, 10, [
				e,
				a,
				s
			]), tn();
			return;
		}
	}
	wr(e, n, a, r, s);
}
function wr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Tr = [], Er = -1, Dr = [], Or = null, kr = 0, Ar = /* @__PURE__ */ Promise.resolve(), jr = null;
function Mr(e) {
	let t = jr || Ar;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Nr(e) {
	let t = Er + 1, n = Tr.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Tr[r], a = Vr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Pr(e) {
	if (!(e.flags & 1)) {
		let t = Vr(e), n = Tr[Tr.length - 1];
		!n || !(e.flags & 2) && t >= Vr(n) ? Tr.push(e) : Tr.splice(Nr(t), 0, e), e.flags |= 1, Fr();
	}
}
function Fr() {
	jr ||= Ar.then(Hr);
}
function Ir(e) {
	if (!k(e)) Or && e.id === -1 ? Or.splice(kr + 1, 0, e) : e.flags & 1 || (Dr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Dr.push(e[t]);
	Fr();
}
function Lr(e, t, n, r = Er + 1) {
	for (; r < Tr.length; r++) {
		let n = Tr[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			Tr.splice(r, 1), r = e ? r - 1 : Er, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Rr(e, t, n = 0) {
	if (Dr.length) {
		let e = Dr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Dr.length; i++) {
				let a = Dr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Dr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Vr(e) - Vr(t));
		if (Dr.length = r, Or) {
			for (let e = 0; e < i.length; e++) Or.push(i[e]);
			return;
		}
		for (Or = i, kr = 0; kr < Or.length; kr++) {
			let e = Or[kr];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Or = null, kr = 0;
	}
}
var zr = !1;
function Br(e, t) {
	if (zr) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Dr);
	e(), zr = !0;
	try {
		Lr(void 0, t), Rr(void 0, n, t);
	} finally {
		zr = !1;
	}
}
var Vr = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Hr(e) {
	try {
		for (Er = 0; Er < Tr.length; Er++) {
			let e = Tr[Er];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), xr(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Er < Tr.length; Er++) {
			let e = Tr[Er];
			e && (e.flags &= -2);
		}
		Er = -1, Tr.length = 0, Rr(e), jr = null, (Tr.length || Dr.length) && Hr(e);
	}
}
var Ur = null, Wr = null;
function Gr(e) {
	let t = Ur;
	return Ur = e, Wr = e && e.type.__scopeId || null, t;
}
function Kr(e, t = Ur, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && lo(-1);
		let i = Gr(t), a = ao.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = ao.length; e > a; e--) so();
			Gr(i), r._d && lo(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function qr(e, t) {
	if (Ur === null) return e;
	let n = Ko(Ur), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = D] = t[e];
		i && (A(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && br(a), r.push({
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = He({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (en(), Sr(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), tn());
	}
}
function Yr(e, t) {
	if (jo) {
		let n = jo.provides, r = jo.parent && jo.parent.provides;
		r === n && (n = jo.provides = Object.create(r)), n[e] = t;
	}
}
function Xr(e, t, n = !1) {
	let r = Mo();
	if (r || la) {
		let i = la ? la._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && A(t) ? t.call(r && r.proxy) : t;
	}
}
var Zr = /* @__PURE__ */ Symbol.for("v-scx"), Qr = () => Xr(Zr);
function $r(e, t) {
	return ti(e, null, { flush: "sync" });
}
function ei(e, t, n) {
	return ti(e, t, n);
}
function ti(e, t, n = D) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = He({}, n), c = t && r || !t && a !== "post", l;
	if (Ro) {
		if (a === "sync") {
			let e = Qr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = Re, e.resume = Re, e.pause = Re, e;
		}
	}
	let u = jo;
	s.call = (e, t, n) => Sr(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, Ha(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Pr(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = yr(e, t, s);
	return Ro && (l ? l.push(f) : c && f()), f;
}
function ni(e, t, n) {
	let r = this.proxy, i = j(e) ? e.includes(".") ? ri(r, e) : () => r[e] : e.bind(r, r), a;
	A(t) ? a = t : (a = t.handler, n = t);
	let o = Fo(this), s = ti(i, a.bind(r), n);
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
		for (let n of e) if (n.type !== ro) {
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
		if (t & 32 && A(n.default)) return n.default();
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
	} else if (e.transition = t, e.type === R && k(e.children)) {
		let n = _a(e.children, !1);
		n && li(n, t);
	}
}
function ui(e) {
	if (e.component) return ui(e.component.subTree);
	if (e.type === R) {
		let t = k(e.children) && _a(e.children, !1);
		return t ? ui(t) : void 0;
	}
	if (e.type !== ro) return e;
}
// @__NO_SIDE_EFFECTS__
function di(e, t) {
	return A(e) ? /* @__PURE__ */ He({ name: e.name }, t, { setup: e }) : e;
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
	if (k(e)) {
		e.forEach((e, a) => hi(e, t && (k(t) ? t[a] : t), n, r, i));
		return;
	}
	if (_i(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && hi(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Ko(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === D ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ F(d), p = d === D ? ze : (e) => !pi(u, e) && O(f, e), m = (e, t) => !(t && pi(u, t));
	if (l != null && l !== c) {
		if (gi(t), j(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ ar(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (A(c)) xr(c, s, 12, [o, u]);
	else {
		let t = j(c), r = /* @__PURE__ */ ar(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) k(n) && Ue(n, a);
					else if (k(n)) n.includes(a) || n.push(a);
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
				t.id = -1, mi.set(e, t), Ha(t, n);
			} else gi(e), s();
		}
	}
}
function gi(e) {
	let t = mi.get(e);
	t && (t.flags |= 8, mi.delete(e));
}
mt().requestIdleCallback, mt().cancelIdleCallback;
var _i = (e) => !!e.type.__asyncLoader, vi = (e) => e.type.__isKeepAlive;
function yi(e, t) {
	xi(e, "a", t);
}
function bi(e, t) {
	xi(e, "da", t);
}
function xi(e, t, n = jo) {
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
	let i = Ci(t, e, r, !0), a = Ci("um", () => Ue(r[t], i), n);
	a.flags = 16;
}
function Ci(e, t, n = jo, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			en();
			let i = Fo(n), a = Sr(t, n, e, r);
			return i(), tn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var wi = (e) => (t, n = jo) => {
	Ro && e !== "sp" || Ci(e, (...e) => t(...e), n);
}, Ti = wi("bm"), Ei = wi("m"), Di = wi("bu"), Oi = wi("u"), ki = wi("bum"), Ai = wi("um"), ji = wi("sp"), Mi = wi("rtg"), Ni = wi("rtc");
function Pi(e, t = jo) {
	Ci("ec", e, t);
}
var Fi = /* @__PURE__ */ Symbol.for("v-ndc");
function Ii(e, t, n, r) {
	let i, a = n && n[r], o = k(e);
	if (o || j(e)) {
		let n = o && /* @__PURE__ */ Qn(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ er(e), s = /* @__PURE__ */ $n(e), e = hn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? ir(rr(e[n])) : rr(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (M(e)) {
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
function Li(e, t, n, r, i, a) {
	if (n ??= {}, Ur.ce || Ur.parent && _i(Ur.parent) && Ur.parent.ce) {
		let e = a != null && n.key == null ? He({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), z(), fo(R, null, [_o("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let s = ao.length;
	z();
	let c;
	try {
		let i = o && Ri(o(n)), s = n.key || a || i && i.key;
		c = fo(R, { key: (s && !Je(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = ao.length; e > s; e--) so();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
}
function Ri(e) {
	return e.some((e) => !po(e) || !(e.type === ro || e.type === R && !Ri(e.children))) ? e : null;
}
var zi = (e) => e ? Lo(e) ? Ko(e) : zi(e.parent) : null, Bi = /* @__PURE__ */ He(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => zi(e.parent),
	$root: (e) => zi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Xi(e),
	$forceUpdate: (e) => e.f ||= () => {
		Pr(e.update);
	},
	$nextTick: (e) => e.n ||= Mr.bind(e.proxy),
	$watch: (e) => ni.bind(e)
}), Vi = (e, t) => e !== D && !e.__isScriptSetup && O(e, t), Hi = {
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
			else if (Vi(r, t)) return o[t] = 1, r[t];
			else if (i !== D && O(i, t)) return o[t] = 2, i[t];
			else if (O(a, t)) return o[t] = 3, a[t];
			else if (n !== D && O(n, t)) return o[t] = 4, n[t];
			else Gi && (o[t] = 0);
		}
		let l = Bi[t], u, d;
		if (l) return t === "$attrs" && fn(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== D && O(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, O(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Vi(i, t) ? (i[t] = n, !0) : r !== D && O(r, t) ? (r[t] = n, !0) : O(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== D && s[0] !== "$" && O(e, s) || Vi(t, s) || O(a, s) || O(r, s) || O(Bi, s) || O(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? O(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Ui(e) {
	return k(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Wi(e, t) {
	return !e || !t ? e || t : k(e) && k(t) ? e.concat(t) : He({}, Ui(e), Ui(t));
}
var Gi = !0;
function Ki(e) {
	let t = Xi(e), n = e.proxy, r = e.ctx;
	Gi = !1, t.beforeCreate && Ji(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: ee, renderTracked: x, renderTriggered: S, errorCaptured: te, serverPrefetch: ne, expose: C, inheritAttrs: re, components: w, directives: ie, filters: ae } = t;
	if (l && qi(l, r, null), o) for (let e in o) {
		let t = o[e];
		A(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		M(t) && (e.data = /* @__PURE__ */ Jn(t));
	}
	if (Gi = !0, a) for (let e in a) {
		let t = a[e], i = U({
			get: A(t) ? t.bind(n, n) : A(t.get) ? t.get.bind(n, n) : Re,
			set: !A(t) && A(t.set) ? t.set.bind(n) : Re
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) Yi(s[e], r, n, e);
	if (c) {
		let e = A(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Yr(t, e[t]);
		});
	}
	u && Ji(u, e, "c");
	function T(e, t) {
		k(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (T(Ti, d), T(Ei, f), T(Di, p), T(Oi, m), T(yi, h), T(bi, g), T(Pi, te), T(Ni, x), T(Mi, S), T(ki, v), T(Ai, b), T(ji, ne), k(C)) {
		if (C.length) {
			let t = e.exposed ||= {};
			C.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	ee && e.render === Re && (e.render = ee), re != null && (e.inheritAttrs = re), w && (e.components = w), ie && (e.directives = ie), ne && fi(e);
}
function qi(e, t, n = Re) {
	k(e) && (e = ta(e));
	for (let n in e) {
		let r = e[n], i;
		i = M(r) ? "default" in r ? Xr(r.from || n, r.default, !0) : Xr(r.from || n) : Xr(r), /* @__PURE__ */ ar(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Ji(e, t, n) {
	Sr(k(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Yi(e, t, n, r) {
	let i = r.includes(".") ? ri(n, r) : () => n[r];
	if (j(e)) {
		let n = t[e];
		A(n) && ei(i, n);
	} else if (A(e)) ei(i, e.bind(n));
	else if (M(e)) {
		if (k(e)) e.forEach((e) => Yi(e, t, n, r));
		else {
			let r = A(e.handler) ? e.handler.bind(n) : t[e.handler];
			A(r) && ei(i, r, e);
		}
	}
}
function Xi(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Zi(c, e, o, !0)), Zi(c, t, o)), M(t) && a.set(t, c), c;
}
function Zi(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Zi(e, a, n, !0), i && i.forEach((t) => Zi(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Qi[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Qi = {
	data: $i,
	props: ia,
	emits: ia,
	methods: ra,
	computed: ra,
	beforeCreate: na,
	created: na,
	beforeMount: na,
	mounted: na,
	beforeUpdate: na,
	updated: na,
	beforeDestroy: na,
	beforeUnmount: na,
	destroyed: na,
	unmounted: na,
	activated: na,
	deactivated: na,
	errorCaptured: na,
	serverPrefetch: na,
	components: ra,
	directives: ra,
	watch: aa,
	provide: $i,
	inject: ea
};
function $i(e, t) {
	return t ? e ? function() {
		return He(A(e) ? e.call(this, this) : e, A(t) ? t.call(this, this) : t);
	} : t : e;
}
function ea(e, t) {
	return ra(ta(e), ta(t));
}
function ta(e) {
	if (k(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function na(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ra(e, t) {
	return e ? He(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ia(e, t) {
	return e ? k(e) && k(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : He(/* @__PURE__ */ Object.create(null), Ui(e), Ui(t ?? {})) : t;
}
function aa(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = He(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = na(e[r], t[r]);
	return n;
}
function oa() {
	return {
		app: null,
		config: {
			isNativeTag: ze,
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
var sa = 0;
function ca(e, t) {
	return function(n, r = null) {
		A(n) || (n = He({}, n)), r != null && !M(r) && (r = null);
		let i = oa(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: sa++,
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
				return a.has(e) || (e && A(e.install) ? (a.add(e), e.install(c, ...t)) : A(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || _o(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Ko(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Sr(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = la;
				la = c;
				try {
					return e();
				} finally {
					la = t;
				}
			}
		};
		return c;
	};
}
var la = null;
function ua(e, t, n = D) {
	let r = Mo(), i = it(t), a = ot(t), o = da(e, i), s = fr((o, s) => {
		let c, l = D, u;
		return $r(() => {
			let t = e[i];
			lt(c, t) && (c = t, s());
		}), {
			get() {
				return o(), n.get ? n.get(c) : c;
			},
			set(e) {
				let o = n.set ? n.set(e) : e;
				if (!lt(o, c) && !(l !== D && lt(e, l))) return;
				let d = r.vnode.props, f = !!(d && (t in d || i in d || a in d) && (`onUpdate:${t}` in d || `onUpdate:${i}` in d || `onUpdate:${a}` in d));
				f || (c = e, s()), r.emit(`update:${t}`, o), lt(e, l) && (lt(e, o) && !lt(o, u) || f && l !== D && !lt(o, c)) && s(), l = e, u = o;
			}
		};
	});
	return s[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? o || D : s,
				done: !1
			} : { done: !0 };
		} };
	}, s;
}
var da = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${it(t)}Modifiers`] || e[`${ot(t)}Modifiers`];
function fa(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || D, i = n, a = t.startsWith("update:"), o = a && da(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => j(e) ? e.trim() : e)), o.number && (i = i.map(ft)));
	let s, c = r[s = ct(t)] || r[s = ct(it(t))];
	!c && a && (c = r[s = ct(ot(t))]), c && Sr(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Sr(l, e, 6, i);
	}
}
var pa = /* @__PURE__ */ new WeakMap();
function ma(e, t, n = !1) {
	let r = n ? pa : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!A(e)) {
		let r = (e) => {
			let n = ma(e, t, !0);
			n && (s = !0, He(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (M(e) && r.set(e, null), null) : (k(a) ? a.forEach((e) => o[e] = null) : He(o, a), M(e) && r.set(e, o), o);
}
function ha(e, t) {
	return !e || !Be(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), O(e, t[0].toLowerCase() + t.slice(1)) || O(e, ot(t)) || O(e, t));
}
function ga(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Gr(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = So(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = So(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : va(s);
		}
	} catch (t) {
		ao.length = 0, Cr(t, e, 1), _ = _o(ro);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(Ve) && (v = ya(v, a)), y = bo(y, v, !1, !0));
	}
	return n.dirs && (y = bo(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && li(ai(y.type) && ci(y) || y, n.transition), _ = y, Gr(g), _;
}
function _a(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (po(r)) {
			if (r.type !== ro || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var va = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Be(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ya = (e, t) => {
	let n = {};
	for (let r in e) Ve(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ba(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? xa(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Sa(o, r, n) && !ha(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || xa(r, o, l) : !!o;
	return !1;
}
function xa(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!O(e, a) || Sa(t, e, a) && !ha(n, a)) return !0;
	}
	return !1;
}
function Sa(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && M(r) && M(i) ? !Ot(r, i) : r !== i;
}
function Ca({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var wa = {}, Ta = () => Object.create(wa), Ea = (e) => Object.getPrototypeOf(e) === wa;
function Da(e, t, n, r = !1) {
	let i = {}, a = Ta();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ka(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Yn(i) : e.type.props ? i : a, e.attrs = a;
}
function Oa(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ F(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ha(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (O(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = it(o);
						i[t] = Aa(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		ka(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (O(t, a) || (r = ot(a)) !== a && O(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Aa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && O(t, e) || (delete a[e], l = !0);
	}
	l && pn(e.attrs, "set", "");
}
function ka(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (tt(c)) continue;
		let l = t[c], u;
		i && O(i, u = it(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : ha(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ F(n), r = s || D;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Aa(i, t, s, r[s], e, !O(r, s));
		}
	}
	return o;
}
function Aa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = O(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && A(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Fo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ot(n)) && (r = !0));
	}
	return r;
}
var ja = /* @__PURE__ */ new WeakMap();
function Ma(e, t, n = !1) {
	let r = n ? ja : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!A(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Ma(e, t, !0);
			He(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return M(e) && r.set(e, Le), Le;
	if (k(a)) for (let e = 0; e < a.length; e++) {
		let t = it(a[e]);
		Na(t) && (o[t] = D);
	}
	else if (a) for (let e in a) {
		let t = it(e);
		if (Na(t)) {
			let n = a[e], r = o[t] = k(n) || A(n) ? { type: n } : He({}, n), i = r.type, c = !1, l = !0;
			if (k(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = A(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = A(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || O(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return M(e) && r.set(e, l), l;
}
function Na(e) {
	return e[0] !== "$" && !tt(e);
}
var Pa = (e) => e === "_" || e === "_ctx" || e === "$stable", Fa = (e) => k(e) ? e.map(So) : [So(e)], Ia = (e, t, n) => {
	if (t._n) return t;
	let r = Kr((...e) => Fa(t(...e)), n);
	return r._c = !1, r;
}, La = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Pa(n)) continue;
		let i = e[n];
		if (A(i)) t[n] = Ia(n, i, r);
		else if (i != null) {
			let e = Fa(i);
			t[n] = () => e;
		}
	}
}, Ra = (e, t) => {
	let n = Fa(t);
	e.slots.default = () => n;
}, za = (e, t, n) => {
	for (let r in t) (n || !Pa(r)) && (e[r] = t[r]);
}, Ba = (e, t, n) => {
	let r = e.slots = Ta();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (za(r, t, n), n && dt(r, "_", e, !0)) : La(t, r);
	} else t && Ra(e, t);
}, Va = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = D;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : za(i, t, n) : (a = !t.$stable, La(t, i)), o = t;
	} else t && (Ra(e, t), o = { default: 1 });
	if (a) for (let e in i) !Pa(e) && o[e] == null && delete i[e];
}, Ha = to;
function Ua(e) {
	return Wa(e);
}
function Wa(e, t) {
	let n = mt();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = Re, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !mo(e, t) && (r = _e(e), fe(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Le && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case no:
				g(e, t, n, r);
				break;
			case ro:
				_(e, t, n, r);
				break;
			case io:
				e ?? v(t, n, r, o);
				break;
			case R:
				w(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? ee(e, t, n, r, i, a, o, s, c) : d & 6 ? ie(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ye);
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
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && te(e.children, f, null, i, s, Ga(e, c), l, d), _ && Jr(e, null, i, "created"), S(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !tt(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Eo(p, i, e);
		}
		_ && Jr(e, null, i, "beforeMount");
		let v = qa(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[eo] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && Ha(() => {
			try {
				p && Eo(p, i, e), v && g.enter(f), _ && Jr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, S = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || $a(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				S(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, te = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Co(e[l]) : So(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ne = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || D, m = t.props || D, h;
		if (n && Ka(n, !1), (h = m.onVnodeBeforeUpdate) && Eo(h, n, t, e), f && Jr(t, e, n, "beforeUpdate"), n && Ka(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? C(e.dynamicChildren, d, c, n, r, Ga(t, i), o) : s || ce(e, t, c, null, n, r, Ga(t, i), o, !1), l > 0) {
			if (l & 16) re(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && re(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && Ha(() => {
			h && Eo(h, n, t, e), f && Jr(t, e, n, "updated");
		}, r);
	}, C = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Qa(c), f = u && (c.type === R || !mo(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, re = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== D) for (let o in t) !tt(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (tt(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, w = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), te(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (C(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Ja(e, t, !0)) : ce(e, t, n, f, a, o, c, l, u);
	}, ie = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ae(t, n, r, i, a, o, c) : T(e, t, c);
	}, ae = (e, t, n, r, i, a, o) => {
		let s = e.component = Ao(e, r, i);
		if (vi(e) && (s.ctx.renderer = ye), zo(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, oe, o, a), !e.el) {
				let r = s.subTree = _o(ro);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else oe(s, e, t, n, i, a, o);
	}, T = (e, t, n) => {
		let r = t.component = e.component;
		if (ba(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, se(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, oe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Xa(e);
					if (n) {
						t && (t.el = c.el, se(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? Ha(t, i) : l());
							};
							t.flags = 48, Ha(t, i);
						});
						return;
					}
				}
				let u = t, f;
				Ka(e, !1), t ? (t.el = c.el, se(e, t, o)) : t = c, n && ut(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Eo(f, s, t, c), Ka(e, !0);
				let p = ga(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || Qa(m)), _e(m), e, i, a), t.el = p.el, u === null && Ca(e, p.el), r && Ha(r, i), (f = t.props && t.props.onVnodeUpdated) && Ha(() => Eo(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = _i(t);
				if (Ka(e, !1), l && ut(l), !m && (o = c && c.onVnodeBeforeMount) && Eo(o, d, t), Ka(e, !0), s && be) {
					let t = () => {
						e.subTree = ga(e), be(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ga(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Ha(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Ha(() => Eo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && _i(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Ha(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new zt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Pr(u), Ka(e, !0), l();
	}, se = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Oa(e, t.props, r, n), Va(e, t.children, n), en(), Lr(e), tn();
	}, ce = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				ue(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				le(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && ge(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? ue(l, f, n, r, i, a, o, s, c) : ge(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && te(f, n, r, i, a, o, s, c));
	}, le = (e, t, n, r, i, a, o, s, c) => {
		e ||= Le, t ||= Le;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Co(t[f]) : So(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? ge(e, i, a, !0, !1, d) : te(t, n, r, i, a, o, s, c, d);
	}, ue = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Co(t[l]) : So(t[l]);
			if (mo(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Co(t[f]) : So(t[f]);
			if (mo(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Co(t[l]) : So(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) fe(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Co(t[l]) : So(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, ee = 0, x = Array(y);
			for (l = 0; l < y; l++) x[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					fe(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (x[_ - m] === 0 && mo(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? fe(r, i, a, !0) : (x[u - m] = l + 1, u >= ee ? ee = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let S = b ? Ya(x) : Le;
			for (_ = S.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Qa(f) : r;
				x[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== S[_] ? de(d, n, p, 2) : _--);
			}
		}
	}, de = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) de(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, ye);
		else if (c === R) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) de(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === io) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[oi] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), Ha(() => l.enter(s), o));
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
	}, fe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (en(), hi(s, null, n, e, !0), tn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !_i(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Eo(_, t, e), u & 6) he(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Jr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ye, r) : l && !l.hasOnce && (a !== R || d > 0 && d & 64) ? ge(l, t, n, !1, !0) : (a === R && d & 384 || !i && u & 16) && ge(c, t, n), r && pe(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Ha(() => {
			_ && Eo(_, t, e), h && Jr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, pe = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === R;
		if (o && !a) {
			me(n, r);
			return;
		}
		if (t === io) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? ui(e) : e, c = () => {
			o ? d(n) && me(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, me = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, he = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Za(c), Za(l), r && ut(r), i.stop(), a ? (a.flags |= 8, fe(o, e, t, n)) : o && (o.transition = e.vnode.transition, fe(o, e, t, n)), s && Ha(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, Ha(u, t);
	}, ge = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) fe(e[o], t, n, r, i);
	}, _e = (e) => {
		if (e.shapeFlag & 6) return _e(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[ii];
		return n ? f(n) : t;
	}, ve = (e, t, n) => {
		Br(() => {
			e == null ? t._vnode && fe(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : ko());
	}, ye = {
		p: h,
		um: fe,
		m: de,
		r: pe,
		mt: ae,
		mc: te,
		pc: ce,
		pbc: C,
		n: _e,
		o: e
	}, E, be;
	return t && ([E, be] = t(ye)), {
		render: ve,
		hydrate: E,
		createApp: ca(ve, E)
	};
}
function Ga({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ka({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function qa(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ja(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (k(r) && k(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Co(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Ja(t, a)), a.type === no && (a.patchFlag === -1 && (a = i[e] = Co(a)), a.el = t.el), a.type === ro && !a.el && (a.el = t.el);
	}
}
function Ya(e) {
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
function Xa(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Xa(t);
}
function Za(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Qa(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Qa(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Qa(n.activeBranch) : null;
}
var $a = (e) => e.__isSuspense, eo = /* @__PURE__ */ Symbol("_deferredEnter");
function to(e, t) {
	t && t.pendingBranch ? k(e) ? t.effects.push(...e) : t.effects.push(e) : Ir(e);
}
var R = /* @__PURE__ */ Symbol.for("v-fgt"), no = /* @__PURE__ */ Symbol.for("v-txt"), ro = /* @__PURE__ */ Symbol.for("v-cmt"), io = /* @__PURE__ */ Symbol.for("v-stc"), ao = [], oo = null;
function z(e = !1) {
	ao.push(oo = e ? null : []);
}
function so() {
	ao.pop(), oo = ao[ao.length - 1] || null;
}
var co = 1;
function lo(e, t = !1) {
	co += e, e < 0 && oo && t && (oo.hasOnce = !0);
}
function uo(e) {
	return e.dynamicChildren = co > 0 ? oo || Le : null, so(), co > 0 && oo && oo.push(e), e;
}
function B(e, t, n, r, i, a) {
	return uo(V(e, t, n, r, i, a, !0));
}
function fo(e, t, n, r, i) {
	return uo(_o(e, t, n, r, i, !0));
}
function po(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function mo(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ho = ({ key: e }) => e ?? null, go = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : j(e) || /* @__PURE__ */ ar(e) || A(e) ? {
	i: Ur,
	r: e,
	k: t,
	f: !!n
} : e);
function V(e, t = null, n = null, r = 0, i = null, a = e === R ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ho(t),
		ref: t && go(t),
		scopeId: Wr,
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
		ctx: Ur
	};
	return s ? (wo(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= j(n) ? 8 : 16), co > 0 && !o && oo && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && oo.push(c), c;
}
var _o = vo;
function vo(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Fi || (e = ro), po(e)) {
		let r = bo(e, t, !0);
		return n && wo(r, n), co > 0 && !a && oo && (r.shapeFlag & 6 ? oo[oo.indexOf(e)] = r : oo.push(r)), r.patchFlag = -2, r;
	}
	if (qo(e) && (e = e.__vccOpts), t) {
		t = yo(t);
		let { class: e, style: n } = t;
		e && !j(e) && (t.class = bt(e)), M(n) && (/* @__PURE__ */ tr(n) && !k(n) && (n = He({}, n)), t.style = ht(n));
	}
	let o = j(e) ? 1 : $a(e) ? 128 : ai(e) ? 64 : M(e) ? 4 : A(e) ? 2 : 0;
	return V(e, t, n, r, i, o, a, !0);
}
function yo(e) {
	return e ? /* @__PURE__ */ tr(e) ? He({}, e) : Ea(e) ? He({}, e[Uo] || e) : e : null;
}
function bo(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? To(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ho(l),
		ref: t && t.ref ? n && a ? k(a) ? a.concat(go(t)) : [a, go(t)] : go(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== R ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && bo(e.ssContent),
		ssFallback: e.ssFallback && bo(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && li(u, c.clone(u)), u;
}
function xo(e = " ", t = 0) {
	return _o(no, null, e, t);
}
function H(e = "", t = !1) {
	return t ? (z(), fo(ro, null, e)) : _o(ro, null, e);
}
function So(e) {
	return e == null || typeof e == "boolean" ? _o(ro) : k(e) ? _o(R, null, e.slice()) : po(e) ? Co(e) : _o(no, null, String(e));
}
function Co(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : bo(e);
}
function wo(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (k(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), wo(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Ea(t) ? t._ctx = Ur : r === 3 && Ur && (Ur.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (A(t)) {
		if (r & 65) {
			wo(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Ur
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [xo(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function To(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = bt([t.class, r.class]));
		else if (e === "style") t.style = ht([t.style, r.style]);
		else if (Be(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(k(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !Ve(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Eo(e, t, n, r = null) {
	Sr(e, t, 7, [n, r]);
}
var Do = /* @__PURE__ */ oa(), Oo = 0;
function ko() {
	return Oo;
}
function Ao(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Do, a = {
		uid: Oo++,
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
		propsOptions: Ma(r, i),
		emitsOptions: ma(r, i),
		emit: null,
		emitted: null,
		propsDefaults: D,
		inheritAttrs: r.inheritAttrs,
		ctx: D,
		data: D,
		props: D,
		attrs: D,
		slots: D,
		refs: D,
		setupState: D,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = fa.bind(null, a), e.ce && e.ce(a), a;
}
var jo = null, Mo = () => jo || Ur, No, Po;
{
	let e = mt(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	No = t("__VUE_INSTANCE_SETTERS__", (e) => jo = e), Po = t("__VUE_SSR_SETTERS__", (e) => Ro = e);
}
var Fo = (e) => {
	let t = jo;
	return No(e), e.scope.on(), () => {
		e.scope.off(), No(t);
	};
}, Io = () => {
	jo && jo.scope.off(), No(null);
};
function Lo(e) {
	return e.vnode.shapeFlag & 4;
}
var Ro = !1;
function zo(e, t = !1, n = !1) {
	t && Po(t);
	let { props: r, children: i } = e.vnode, a = Lo(e);
	Da(e, r, a, t), Ba(e, i, n || t);
	let o = a ? Bo(e, t) : void 0;
	return t && Po(!1), o;
}
function Bo(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Hi);
	let { setup: r } = n;
	if (r) {
		en();
		let n = e.setupContext = r.length > 1 ? Go(e) : null, i = Fo(e), a = xr(r, e, 0, [e.props, n]), o = Ye(a);
		if (tn(), i(), (o || e.sp) && !_i(e) && fi(e), o) {
			if (a.then(Io, Io), t) return a.then((n) => {
				Po(!0);
				try {
					Vo(e, n, t);
				} finally {
					Po(!1);
				}
			}).catch((t) => {
				Cr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Vo(e, a, t);
	} else Ho(e, t);
}
function Vo(e, t, n) {
	A(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : M(t) && (e.setupState = ur(t)), Ho(e, n);
}
function Ho(e, t, n) {
	let r = e.type;
	e.render ||= r.render || Re;
	{
		let t = Fo(e);
		en();
		try {
			Ki(e);
		} finally {
			tn(), t();
		}
	}
}
var Uo = /* @__PURE__ */ Symbol(), Wo = { get(e, t) {
	return fn(e, "get", ""), t === Uo ? e : e[t];
} };
function Go(e) {
	return {
		attrs: new Proxy(e.attrs, Wo),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ko(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(ur(nr(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Bi) return Bi[n](e);
		},
		has(e, t) {
			return t in e || t in Bi;
		}
	}) : e.proxy;
}
function qo(e) {
	return A(e) && "__vccOpts" in e;
}
var U = (e, t) => /* @__PURE__ */ mr(e, t, Ro);
function Jo(e, t, n) {
	try {
		lo(-1);
		let r = arguments.length;
		return r === 2 ? M(t) && !k(t) ? po(t) ? _o(e, null, [t]) : _o(e, t) : _o(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && po(n) && (n = [n]), _o(e, t, n));
	} finally {
		lo(1);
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
	let r = e.style, i = j(n), a = !1;
	if (n && !i) {
		if (t) {
			if (j(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? fs(r, t, "");
			}
			else for (let e in t) n[e] ?? fs(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? fs(r, i, "") : gs(e, i, !j(t) && t ? t[i] : void 0, o) || fs(r, i, o);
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
	if (k(n)) n.forEach((n) => fs(e, t, n));
	else if (n ??= "", t.startsWith("--")) ds.test(n) ? e.setProperty(t, n.replace(ds, ""), "important") : e.setProperty(t, n);
	else {
		let r = hs(e, t);
		ds.test(n) ? e.setProperty(ot(r), n.replace(ds, ""), "important") : e[r] = n;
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
	let r = it(t);
	if (r !== "filter" && r in e) return ms[t] = r;
	r = st(r);
	for (let n = 0; n < ps.length; n++) {
		let i = ps[n] + r;
		if (i in e) return ms[t] = i;
	}
	return t;
}
function gs(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && j(r) && n === r;
}
var _s = "http://www.w3.org/1999/xlink";
function vs(e, t, n, r, i, a = St(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(_s, t.slice(6, t.length)) : e.setAttributeNS(_s, t, n) : n == null || a && !Ct(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Je(n) ? String(n) : n);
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
		r === "boolean" ? n = Ct(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
	return [e[2] === ":" ? e.slice(3) : ot(e.slice(2)), t];
}
var Ds = 0, Os = /* @__PURE__ */ Promise.resolve(), ks = () => Ds ||= (Os.then(() => Ds = 0), Date.now());
function As(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (k(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Sr(e, t, 5, a);
			}
		} else Sr(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ks(), n;
}
var js = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ms = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? as(e, r, o) : t === "style" ? us(e, n, r) : Be(t) ? Ve(t) || Cs(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ns(e, t, r, o)) ? (ys(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || vs(e, t, r, o, a, t !== "value")) : e._isVueCE && (Ps(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !j(r))) ? ys(e, it(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), vs(e, t, r, o));
};
function Ns(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && js(t) && A(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return js(t) && j(n) ? !1 : t in e;
}
function Ps(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = it(t);
	return Array.isArray(n) ? n.some((e) => it(e) === r) : Object.keys(n).some((e) => it(e) === r);
}
var Fs = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return k(t) ? (e) => ut(t, e) : t;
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
	return t && (e = e.trim()), n && (e = ft(e)), e;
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
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ft(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Hs = {
	deep: !0,
	created(e, t, n) {
		e[Rs] = Fs(n), bs(e, "change", () => {
			let t = e._modelValue, n = qs(e), r = e.checked, i = e[Rs];
			if (k(t)) {
				let e = kt(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (Ke(t)) {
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
	if (k(t)) i = kt(t, r.props.value) > -1;
	else if (Ke(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ot(t, Js(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Ws = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, bs(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ft(qs(e)) : qs(e)), r = e.multiple, i = r ? Ke(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? k(i) ? t.slice() : t : i];
			try {
				e[Rs](i);
			} finally {
				Mr(() => {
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
	if (!n || k(e)) return Ot(e, t);
	if (Ke(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Ks(e, t, n = !1) {
	let r = e.multiple, i = k(t);
	if (!r || i || Ke(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = qs(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : kt(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(ft(s));
			} else if (Ot(qs(o), t)) {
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
}, Qs = /* @__PURE__ */ He({ patchProp: Ms }, rs), $s;
function ec() {
	return $s ||= Ua(Qs);
}
var tc = ((...e) => {
	let t = ec().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = rc(e);
		if (!r) return;
		let i = t._component;
		A(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, nc(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function nc(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function rc(e) {
	return j(e) ? document.querySelector(e) : e;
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
	function ee(e, t) {
		let { currentType: n } = t;
		if (n !== 2) return !1;
		h(e);
		let r = e.currentPeek() === Dl;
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
			return t === "{" ? _(e.peek()) : t === "@" || t === "|" || t === ":" || t === "." || t === yl || !t ? !1 : t === xl ? (e.peek(), r()) : re(e, !1);
		}, i = r();
		return e.resetPeek(), i;
	}
	function C(e) {
		h(e);
		let t = e.currentPeek() === "|";
		return e.resetPeek(), t;
	}
	function re(e, t = !0) {
		let n = (t = !1, r = "") => {
			let i = e.currentPeek();
			return i === "{" || i === "@" || !i ? t : i === "|" ? r !== yl && r !== xl : i === yl ? (e.peek(), n(!0, yl)) : i !== xl || (e.peek(), n(!0, xl));
		}, r = n();
		return t && e.resetPeek(), r;
	}
	function w(e, t) {
		let n = e.currentChar();
		if (n !== Tl) return t(n) ? (e.next(), n) : null;
	}
	function ie(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36;
	}
	function ae(e) {
		return w(e, ie);
	}
	function T(e) {
		let t = e.charCodeAt(0);
		return t >= 97 && t <= 122 || t >= 65 && t <= 90 || t >= 48 && t <= 57 || t === 95 || t === 36 || t === 45;
	}
	function oe(e) {
		return w(e, T);
	}
	function se(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57;
	}
	function ce(e) {
		return w(e, se);
	}
	function le(e) {
		let t = e.charCodeAt(0);
		return t >= 48 && t <= 57 || t >= 65 && t <= 70 || t >= 97 && t <= 102;
	}
	function ue(e) {
		return w(e, le);
	}
	function de(e) {
		let t = "", n = "";
		for (; t = ce(e);) n += t;
		return n;
	}
	function fe(e) {
		let t = "";
		for (;;) {
			let n = e.currentChar();
			if (n === "\\") {
				let r = e.peek();
				r === "{" || r === "}" || r === "@" || r === "|" || r === "\\" ? (t += n + r, e.next(), e.next()) : (e.resetPeek(), t += n, e.next());
			} else if (n === "{" || n === "}" || n === "@" || n === "|" || !n) break;
			else if (n === yl || n === xl) {
				if (re(e)) t += n, e.next();
				else if (C(e)) break;
				else t += n, e.next();
			} else t += n, e.next();
		}
		return t;
	}
	function pe(e) {
		g(e);
		let t = "", n = "";
		for (; t = oe(e);) n += t;
		let r = e.currentChar();
		if (r && r !== "}" && r !== Tl && r !== yl && r !== xl && r !== "　") {
			let t = E(e);
			return d(Q.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n + t), n + t;
		}
		return e.currentChar() === Tl && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n;
	}
	function me(e) {
		g(e);
		let t = "";
		return e.currentChar() === "-" ? (e.next(), t += `-${de(e)}`) : t += de(e), e.currentChar() === Tl && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), t;
	}
	function he(e) {
		return e !== Dl && e !== xl;
	}
	function ge(e) {
		g(e), m(e, "'");
		let t = "", n = "";
		for (; t = w(e, he);) n += t === "\\" ? _e(e) : t;
		let r = e.currentChar();
		return r === xl || r === Tl ? (d(Q.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, a(), 0), r === xl && (e.next(), m(e, "'")), n) : (m(e, "'"), n);
	}
	function _e(e) {
		let t = e.currentChar();
		switch (t) {
			case "\\":
			case "'": return e.next(), `\\${t}`;
			case "u": return ve(e, t, 4);
			case "U": return ve(e, t, 6);
			default: return d(Q.UNKNOWN_ESCAPE_SEQUENCE, a(), 0, t), "";
		}
	}
	function ve(e, t, n) {
		m(e, t);
		let r = "";
		for (let i = 0; i < n; i++) {
			let n = ue(e);
			if (!n) {
				d(Q.INVALID_UNICODE_ESCAPE_SEQUENCE, a(), 0, `\\${t}${r}${e.currentChar()}`);
				break;
			}
			r += n;
		}
		return `\\${t}${r}`;
	}
	function ye(e) {
		return e !== "{" && e !== "}" && e !== yl && e !== xl;
	}
	function E(e) {
		g(e);
		let t = "", n = "";
		for (; t = w(e, ye);) n += t;
		return n;
	}
	function be(e) {
		let t = "", n = "";
		for (; t = ae(e);) n += t;
		return n;
	}
	function xe(e) {
		return e !== "{" && e !== "@" && e !== "|" && e !== "(" && e !== ")" && e !== yl && e !== El && e !== xl;
	}
	function Se(e) {
		for (; e.currentChar() === El;) e.next();
		let t = "", n;
		for (; (n = e.currentChar()) && xe(n);) t += n, e.next();
		return t;
	}
	function Ce(e) {
		g(e);
		let t = m(e, "|");
		return g(e), t;
	}
	function we(e, t) {
		let n = null;
		switch (e.currentChar()) {
			case "{": return t.braceNest >= 1 && d(Q.NOT_ALLOW_NEST_PLACEHOLDER, a(), 0), e.next(), n = f(t, 2, "{"), g(e), t.braceNest++, n;
			case "}": return t.braceNest > 0 && t.currentType === 2 && d(Q.EMPTY_PLACEHOLDER, a(), 0), e.next(), n = f(t, 3, "}"), t.braceNest--, t.braceNest > 0 && g(e), t.inLinked && t.braceNest === 0 && (t.inLinked = !1), n;
			case "@": return t.braceNest > 0 && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n = Te(e, t) || p(t), t.braceNest = 0, n;
			default: {
				let r = !0, i = !0, o = !0;
				if (C(e)) return t.braceNest > 0 && d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), n = f(t, 1, Ce(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (t.braceNest > 0 && (t.currentType === 4 || t.currentType === 5 || t.currentType === 6)) return d(Q.UNTERMINATED_CLOSING_BRACE, a(), 0), t.braceNest = 0, Ee(e, t);
				if (r = y(e, t)) return n = f(t, 4, pe(e)), g(e), n;
				if (i = b(e, t)) return n = f(t, 5, me(e)), g(e), n;
				if (o = ee(e, t)) return n = f(t, 6, ge(e)), g(e), n;
				if (!r && !i && !o) return n = f(t, 12, E(e)), d(Q.INVALID_TOKEN_IN_PLACEHOLDER, a(), 0, n.value), g(e), n;
				break;
			}
		}
		return n;
	}
	function Te(e, t) {
		let { currentType: n } = t, r = null, i = e.currentChar();
		switch (n !== 7 && n !== 8 && n !== 11 && n !== 9 || i !== xl && i !== yl || d(Q.INVALID_LINKED_FORMAT, a(), 0), i) {
			case "@": return e.next(), r = f(t, 7, "@"), t.inLinked = !0, r;
			case ".": return g(e), e.next(), f(t, 8, ".");
			case ":": return g(e), e.next(), f(t, 9, ":");
			default: return C(e) ? (r = f(t, 1, Ce(e)), t.braceNest = 0, t.inLinked = !1, r) : x(e, t) || te(e, t) ? (g(e), Te(e, t)) : S(e, t) ? (g(e), f(t, 11, be(e))) : ne(e, t) ? (g(e), i === "{" ? we(e, t) || r : f(t, 10, Se(e))) : (n === 7 && d(Q.INVALID_LINKED_FORMAT, a(), 0), t.braceNest = 0, t.inLinked = !1, Ee(e, t));
		}
	}
	function Ee(e, t) {
		let n = { type: 13 };
		if (t.braceNest > 0) return we(e, t) || p(t);
		if (t.inLinked) return Te(e, t) || p(t);
		switch (e.currentChar()) {
			case "{": return we(e, t) || p(t);
			case "}": return d(Q.UNBALANCED_CLOSING_BRACE, a(), 0), e.next(), f(t, 3, "}");
			case "@": return Te(e, t) || p(t);
			default:
				if (C(e)) return n = f(t, 1, Ce(e)), t.braceNest = 0, t.inLinked = !1, n;
				if (re(e)) return f(t, 0, fe(e));
		}
		return n;
	}
	function De() {
		let { currentType: e, offset: t, startLoc: n, endLoc: o } = c;
		return c.lastType = e, c.lastOffset = t, c.lastStartLoc = n, c.lastEndLoc = o, c.offset = i(), c.startLoc = a(), r.currentChar() === Tl ? f(c, 13) : Ee(r, c);
	}
	return {
		nextToken: De,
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
	let t = q(e.onWarn) ? e.onWarn : wc, n = J(e.version) ? e.version : td, r = J(e.locale) || q(e.locale) ? e.locale : nd, i = q(r) ? nd : r, a = K(e.fallbackLocale) || Z(e.fallbackLocale) || J(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i, o = Z(e.messages) ? e.messages : vd(i), s = Z(e.datetimeFormats) ? e.datetimeFormats : vd(i), c = Z(e.numberFormats) ? e.numberFormats : vd(i), l = W(G(), e.modifiers, id()), u = e.pluralRules || G(), d = q(e.missing) ? e.missing : null, f = Y(e.missingWarn) || uc(e.missingWarn) ? e.missingWarn : !0, p = Y(e.fallbackWarn) || uc(e.fallbackWarn) ? e.fallbackWarn : !0, m = !!e.fallbackFormat, h = !!e.unresolving, g = q(e.postTranslation) ? e.postTranslation : null, _ = Z(e.processor) ? e.processor : null, v = !Y(e.warnHtmlMessage) || e.warnHtmlMessage, y = !!e.escapeParameter, b = q(e.messageCompiler) ? e.messageCompiler : ad, ee = q(e.messageResolver) ? e.messageResolver : sd || Qu, x = q(e.localeFallbacker) ? e.localeFallbacker : ld || zu, S = X(e.fallbackContext) ? e.fallbackContext : void 0, te = e, ne = X(te.__datetimeFormatters) ? te.__datetimeFormatters : /* @__PURE__ */ new Map(), C = X(te.__numberFormatters) ? te.__numberFormatters : /* @__PURE__ */ new Map(), re = X(te.__meta) ? te.__meta : {};
	gd++;
	let w = {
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
		messageResolver: ee,
		localeFallbacker: x,
		fallbackContext: S,
		onWarn: t,
		__meta: re
	};
	return w.datetimeFormats = s, w.numberFormats = c, w.__datetimeFormatters = ne, w.__numberFormatters = C, __INTLIFY_PROD_DEVTOOLS__ && ju(w, n, re), w;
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
	] : Qd(e, c, g, o, d, u), b = _, ee = c;
	if (!p && !qd(b) && h && (b = m, ee = b), !p && (!qd(b) || !J(v))) return i ? -1 : c;
	let x = !1, S = Kd(b) ? b : $d(e, c, v, b, ee, () => {
		x = !0;
	});
	if (x) return b;
	let te = e.processor == null ? S[Cu] : void 0, ne = ef(e, S, te === void 0 ? Wd(rf(e, v, y, l, f)) : void 0, te), C = r ? r(ne, c) : ne;
	if (f && J(C) && (C = fl(C)), __INTLIFY_PROD_DEVTOOLS__) {
		let t = {
			timestamp: Date.now(),
			key: J(c) ? c : Kd(b) ? b.key : "",
			locale: v || (Kd(b) ? b.locale : ""),
			format: J(b) ? b : Kd(b) ? b.source : "",
			message: C
		};
		t.meta = W({}, e.__meta, /* @__PURE__ */ fd() || {}), Mu(t);
	}
	return C;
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
	return _o(no, null, e, 0);
}
function Sf() {
	return hf ?? Mo();
}
function Cf(e) {
	return e.scope;
}
function wf(e, t) {
	let n = Cf(e);
	n.active ? n.run(() => Lt(t)) : t();
}
var Tf = () => [], Ef = () => !1, Df = 0;
function Of(e) {
	return ((t, n, r, i) => e(n, r, Sf() || void 0, i));
}
function kf(e = {}) {
	let { __root: t, __injectWithOption: n } = e, r = t === void 0, i = e.flatJson, a = ic ? I : or, o = !Y(e.inheritLocale) || e.inheritLocale, s = a(t && o ? t.locale.value : J(e.locale) ? e.locale : nd), c = a(t && o ? t.fallbackLocale.value : J(e.fallbackLocale) || K(e.fallbackLocale) || Z(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s.value), l = a(vf(s.value, e)), u = a(Z(e.datetimeFormats) ? e.datetimeFormats : { [s.value]: {} }), d = a(Z(e.numberFormats) ? e.numberFormats : { [s.value]: {} }), f = t ? t.missingWarn : Y(e.missingWarn) || uc(e.missingWarn) ? e.missingWarn : !0, p = t ? t.fallbackWarn : Y(e.fallbackWarn) || uc(e.fallbackWarn) ? e.fallbackWarn : !0, m = t ? t.fallbackRoot : !Y(e.fallbackRoot) || e.fallbackRoot, h = !!e.fallbackFormat, g = q(e.missing) ? e.missing : null, _ = q(e.missing) ? Of(e.missing) : null, v = q(e.postTranslation) ? e.postTranslation : null, y = t ? t.warnHtmlMessage : !Y(e.warnHtmlMessage) || e.warnHtmlMessage, b = !!e.escapeParameter, ee = t ? t.modifiers : Z(e.modifiers) ? e.modifiers : {}, x = e.pluralRules || t && t.pluralRules, S;
	S = (() => {
		r && md(null);
		let t = {
			version: af,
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
		let n = _d(t);
		return r && md(n), n;
	})(), xd(S, s.value, c.value);
	function te() {
		return [
			s.value,
			c.value,
			l.value,
			u.value,
			d.value
		];
	}
	let ne = U({
		get: () => s.value,
		set: (e) => {
			S.locale = e, s.value = e;
		}
	});
	function C(e) {
		r || (S.fallbackContext = hd());
		try {
			return e();
		} finally {
			r || (S.fallbackContext = void 0);
		}
	}
	function re(e) {
		C(() => xd(S, s.value, e));
	}
	let w = U({
		get: () => c.value,
		set: (e) => {
			c.value = e, S.fallbackLocale = c.value, re(c.value);
		}
	}), ie = U(() => l.value), ae = /* #__PURE__*/ U(() => u.value), T = /* #__PURE__*/ U(() => d.value);
	function oe() {
		return q(v) ? v : null;
	}
	function se(e) {
		v = e, S.postTranslation = e;
	}
	function ce() {
		return g;
	}
	function le(e) {
		e !== null && (_ = Of(e)), g = e, S.missing = _;
	}
	let ue = (e, n, r, i, a, o) => {
		te();
		let s;
		try {
			__INTLIFY_PROD_DEVTOOLS__, s = C(() => e(S));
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
	function de(...e) {
		return ue((t) => Reflect.apply(Jd, null, [t, ...e]), () => tf(...e), "translate", (t) => Reflect.apply(t.t, t, [...e]), (e) => e, (e) => J(e));
	}
	function fe(e) {
		return e.map((e) => J(e) || cc(e) || Y(e) ? xf(String(e)) : e);
	}
	let pe = {
		normalize: fe,
		interpolate: (e) => e,
		type: "vnode"
	};
	function me(e) {
		x = e, S.pluralRules = x;
	}
	function he(e, t) {
		let n = _e(e), r = S.messageResolver(n, t);
		return r === null ? _c(n, t) : r;
	}
	function ge(e) {
		let t = null, n = S.localeFallbacker(S, c.value, s.value);
		for (let r = 0; r < n.length; r++) {
			let i = he(n[r], e);
			if (i != null) {
				t = i;
				break;
			}
		}
		return t;
	}
	function _e(e) {
		return _c(l.value, e) || {};
	}
	function ve(e, t) {
		gf(e) || (i && _f(t), l.value[e] = t, S.messages = l.value);
	}
	function ye(e, t) {
		gf(e) || (l.value[e] = _c(l.value, e) || {}, i && _f(t), ml(t, l.value[e]), S.messages = l.value);
	}
	Df++, ei(c, () => re(c.value), {
		deep: !0,
		flush: "sync"
	}), t && ic && (ei(t.locale, (e) => {
		o && (s.value = e, S.locale = e, xd(S, s.value, c.value));
	}), ei(t.fallbackLocale, (e) => {
		o && (c.value = e, S.fallbackLocale = c.value, xd(S, s.value, c.value));
	}));
	let E = {
		id: Df,
		locale: ne,
		fallbackLocale: w,
		get inheritLocale() {
			return o;
		},
		set inheritLocale(e) {
			o = e, e && t && (ne.value = t.locale.value, w.value = t.fallbackLocale.value);
		},
		get availableLocales() {
			return Object.keys(l.value).sort();
		},
		messages: ie,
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
		t: de,
		getLocaleMessage: _e,
		setLocaleMessage: ve,
		mergeLocaleMessage: ye,
		getPostTranslationHandler: oe,
		setPostTranslationHandler: se,
		getMissingHandler: ce,
		setMissingHandler: le,
		[df]: me
	};
	return E.datetimeFormats = ae, E.numberFormats = T, E.rt = function(...e) {
		let [t, n, r] = e;
		if (r && !X(r)) throw sf($.INVALID_ARGUMENT);
		return de(t, n, W({ resolvedMessage: !0 }, r || {}));
	}, E.te = function(e, t) {
		return ue(() => {
			if (!e) return !1;
			let n = J(t) ? t : s.value, r = J(t) ? [n] : S.localeFallbacker(S, c.value, n);
			for (let t = 0; t < r.length; t++) if (qd(he(r[t], e))) return !0;
			return !1;
		}, () => [e], "translate exists", (n) => Reflect.apply(n.te, n, [e, t]), Ef, (e) => Y(e));
	}, E.tm = function(e) {
		return ge(e) ?? (t && t.tm(e) || {});
	}, E.d = function(...e) {
		return ue((t) => Reflect.apply(kd, null, [t, ...e]), () => jd(...e), "datetime format", (t) => Reflect.apply(t.d, t, [...e]), () => "", (e) => J(e) || K(e));
	}, E.n = function(...e) {
		return ue((t) => Reflect.apply(Nd, null, [t, ...e]), () => Fd(...e), "number format", (t) => Reflect.apply(t.n, t, [...e]), () => "", (e) => J(e) || K(e));
	}, E.getDateTimeFormat = function(e) {
		return _c(u.value, e) || {};
	}, E.setDateTimeFormat = function(e, t) {
		gf(e) || (u.value[e] = t, S.datetimeFormats = u.value, Md(S, e, t));
	}, E.mergeDateTimeFormat = function(e, t) {
		gf(e) || (u.value[e] = W(_c(u.value, e) || {}, t), S.datetimeFormats = u.value, Md(S, e, t));
	}, E.getNumberFormat = function(e) {
		return _c(d.value, e) || {};
	}, E.setNumberFormat = function(e, t) {
		gf(e) || (d.value[e] = t, S.numberFormats = d.value, Id(S, e, t));
	}, E.mergeNumberFormat = function(e, t) {
		gf(e) || (d.value[e] = W(_c(d.value, e) || {}, t), S.numberFormats = d.value, Id(S, e, t));
	}, E[ff] = n, E[cf] = function(...e) {
		return ue((t) => {
			let n, r = t;
			try {
				r.processor = pe, n = Reflect.apply(Jd, null, [r, ...e]);
			} finally {
				r.processor = null;
			}
			return n;
		}, () => tf(...e), "translate", (t) => t[cf](...e), (e) => [xf(e)], (e) => K(e));
	}, E[lf] = function(...e) {
		return ue((t) => Reflect.apply(kd, null, [t, ...e]), () => jd(...e), "datetime format", (t) => t[lf](...e), Tf, (e) => J(e) || K(e));
	}, E[uf] = function(...e) {
		return ue((t) => Reflect.apply(Nd, null, [t, ...e]), () => Fd(...e), "number format", (t) => t[uf](...e), Tf, (e) => J(e) || K(e));
	}, E;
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
	return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((e, t) => [...e, ...t.type === R ? t.children : [t]], []) : t.reduce((t, n) => {
		let r = e[n];
		return r && (t[n] = r()), t;
	}, G());
}
function Rf() {
	return R;
}
var zf = /* @__PURE__ */ di({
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
var Hf = /* @__PURE__ */ di({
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
				t.active && (e.__i18nWatcher = t.run(() => ei(i.locale, () => {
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
		return i.__composerExtend && (o[pf] = i.__composerExtend(o)), It() && Lt(() => {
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
	let n = Ft(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => Nf(e)) : n.run(() => kf(e));
	if (r == null) throw sf($.UNEXPECTED_ERROR);
	return [n, r];
}
function Qf(e) {
	let t = Xr(e.isCE ? Jf : e.appContext.app.__VUE_I18N_SYMBOL__);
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
	Ei(() => {}, t), wf(t, () => {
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
		let i = /* @__PURE__ */ ar(r.value) ? {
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
var sp = /* @__PURE__ */ di({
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
// frontend/components/ModalDialog.vue?vue&type=script&setup=true&lang.ts
var cp = ["aria-labelledby"], lp = /* @__PURE__ */ di({
	__name: "ModalDialog",
	props: { labelledby: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, r = /* @__PURE__ */ I(null);
		return Ei(() => r.value?.showModal()), ki(() => {
			r.value?.open && r.value.close();
		}), (t, i) => (z(), B("dialog", {
			ref_key: "dialog",
			ref: r,
			"aria-labelledby": e.labelledby,
			onCancel: i[0] ||= Zs((e) => n("close"), ["prevent"])
		}, [Li(t.$slots, "default")], 40, cp));
	}
}), up = ["aria-pressed", "disabled"], dp = { class: "muted" }, fp = { class: "muted" }, pp = { class: "list" }, mp = ["onClick"], hp = ["onClick"], gp = { id: "window-dialog-title" }, _p = {
	key: 0,
	class: "notice error",
	role: "alert"
}, vp = { class: "muted" }, yp = { class: "row" }, bp = /* @__PURE__ */ di({
	__name: "ActivationPeriods",
	props: /*@__PURE__*/ Wi({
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
	emits: /*@__PURE__*/ Wi([
		"add",
		"edit",
		"delete",
		"apply",
		"cancel",
		"toggleSchedule"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = ua(e, "draft"), r = t, { t: i } = Xf();
		return (t, a) => (z(), B("section", null, [
			V("h2", null, N(L(i)(e.enabled ? "control_on" : "control_off")), 1),
			V("button", {
				"aria-pressed": e.scheduleEnabled,
				disabled: e.busy,
				onClick: a[0] ||= (e) => r("toggleSchedule")
			}, N(L(i)(e.scheduleEnabled ? "schedule_disable" : "schedule_enable")), 9, up),
			V("p", dp, N(L(i)(e.scheduleEnabled ? "schedule_on" : "schedule_off")), 1),
			V("p", fp, N(L(i)("control_help")), 1),
			V("ul", pp, [(z(!0), B(R, null, Ii(e.windows, (e) => (z(), B("li", { key: e.id }, [
				V("span", null, N(e.start.replace("T", " ")) + " – " + N(e.end.replace("T", " ")) + " " + N(e.enabled ? "" : L(i)("inactive")), 1),
				V("button", { onClick: (t) => r("edit", e) }, N(L(i)("edit")), 9, mp),
				V("button", {
					class: "danger",
					onClick: (t) => r("delete", e.id)
				}, N(L(i)("delete")), 9, hp)
			]))), 128))]),
			V("button", { onClick: a[1] ||= (e) => r("add") }, N(L(i)("add_window")), 1),
			n.value ? (z(), fo(lp, {
				key: 0,
				labelledby: "window-dialog-title",
				onClose: a[7] ||= (e) => r("cancel")
			}, {
				default: Kr(() => [
					V("h3", gp, N(L(i)("edit_window")), 1),
					e.error ? (z(), B("p", _p, N(e.error), 1)) : H("", !0),
					V("p", vp, N(L(i)("timezone", { zone: e.timezone })), 1),
					V("div", yp, [
						V("label", null, [xo(N(L(i)("start")) + " ", 1), qr(V("input", {
							"onUpdate:modelValue": a[2] ||= (e) => n.value.start = e,
							type: "datetime-local"
						}, null, 512), [[Vs, n.value.start]])]),
						V("label", null, [xo(N(L(i)("end")) + " ", 1), qr(V("input", {
							"onUpdate:modelValue": a[3] ||= (e) => n.value.end = e,
							type: "datetime-local"
						}, null, 512), [[Vs, n.value.end]])]),
						V("label", null, [V("span", null, N(L(i)("active")), 1), qr(V("input", {
							"onUpdate:modelValue": a[4] ||= (e) => n.value.enabled = e,
							type: "checkbox"
						}, null, 512), [[Hs, n.value.enabled]])]),
						V("button", {
							class: "primary",
							onClick: a[5] ||= (e) => r("apply")
						}, N(L(i)("apply")), 1),
						V("button", { onClick: a[6] ||= (e) => r("cancel") }, N(L(i)("cancel")), 1)
					])
				]),
				_: 1
			})) : H("", !0)
		]));
	}
}), xp = 1e4, Sp = class extends Error {
	result;
	cause;
	constructor(e, t) {
		super(e.missing.length > 0 ? `Unable to load Home Assistant components: ${e.missing.join(", ")}` : "Unable to load Home Assistant components"), this.name = "HaComponentsLoadError", this.result = Op(e), this.cause = t;
	}
}, Cp = [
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
], wp = {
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
}, Tp = [
	"config-automation",
	"history",
	"config-general",
	"config-labels",
	"media-browser"
], Ep = /* @__PURE__ */ new Map(), Dp;
function Op(e) {
	return {
		requested: [...e.requested],
		alreadyDefined: [...e.alreadyDefined],
		loaded: [...e.loaded],
		missing: [...e.missing],
		attemptedStrategies: [...e.attemptedStrategies]
	};
}
function kp(e) {
	let t = e ?? Cp, n = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = e.trim();
		t && n.add(t);
	}
	return [...n];
}
function Ap(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : xp;
}
function jp(e) {
	return e === "card" ? "card" : "targeted";
}
function Mp(e, t) {
	let n = Error(e);
	return t !== void 0 && (n.cause = t), n;
}
function Np(e, t, n) {
	let r, i = Promise.resolve(e).catch((e) => {
		throw Mp(`Failed while ${n}`, e);
	}), a = new Promise((e, i) => {
		r = setTimeout(() => {
			i(Mp(`Timed out while ${n}`));
		}, t);
	});
	return Promise.race([i, a]).finally(() => {
		r !== void 0 && clearTimeout(r);
	});
}
function Pp() {
	return typeof window < "u" && typeof document < "u" && Fp();
}
function Fp() {
	return typeof customElements < "u" && customElements !== null && typeof customElements.get == "function" && typeof customElements.whenDefined == "function";
}
function Ip(e) {
	return customElements.get(e) !== void 0;
}
function Lp(e) {
	return wp[e] ?? ["config-automation"];
}
function Rp(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of Lp(n)) t.add(e);
	return [...t];
}
function zp(e, t, n) {
	let r = e?.routes?.[t]?.load;
	if (typeof r != "function") throw Mp(`No load() route for ${t} in ${n}`);
	return r;
}
async function Bp(e, t, n) {
	if (!Pp()) throw Mp("A DOM environment is required to load Home Assistant components");
	await Np(customElements.whenDefined("partial-panel-resolver"), n, "waiting for partial-panel-resolver");
	let r = document.createElement("partial-panel-resolver");
	if (!r) throw Mp("Failed to create partial-panel-resolver");
	let i = { [t]: {
		url_path: t,
		component_name: e
	} }, a;
	if (typeof r._getRoutes == "function") a = r._getRoutes(i);
	else if (typeof r._updateRoutes == "function") {
		r.hass = { panels: i };
		let e = r._updateRoutes();
		typeof e == "object" && e && "then" in e && typeof e.then == "function" && Promise.resolve(e).catch(() => void 0), a = r.routerOptions;
	} else throw Mp("partial-panel-resolver exposes neither _getRoutes() nor _updateRoutes()");
	await Np(zp(a, t, "partial-panel-resolver").call(a?.routes?.[t]), n, `loading ${e} panel`);
}
function Vp(e) {
	if (Dp) return Dp;
	let t;
	return t = (async () => {
		await Bp("config", "tmp", e), await Np(customElements.whenDefined("ha-panel-config"), e, "waiting for ha-panel-config");
		let t = document.createElement("ha-panel-config");
		if (!t) throw Mp("Failed to create ha-panel-config");
		if (!t.routerOptions?.routes) throw Mp("ha-panel-config exposes no routes");
		return t.routerOptions;
	})().catch((e) => {
		throw Dp === t && (Dp = void 0), e;
	}), Dp = t, t;
}
async function Hp(e, t) {
	let n = await Vp(t);
	await Np(zp(n, e, "ha-panel-config").call(n.routes?.[e]), t, `loading ${e} route`);
}
function Up(e) {
	return Bp("history", "history", e);
}
function Wp(e) {
	return Bp("media-browser", "media-browser", e);
}
var Gp = {
	"config-automation": (e) => Hp("automation", e),
	history: Up,
	"config-general": (e) => Hp("general", e),
	"config-labels": (e) => Hp("labels", e),
	"media-browser": Wp
};
function Kp(e, t) {
	let n = Ep.get(e);
	if (n) return n;
	let r;
	return r = Gp[e](t).catch((t) => {
		throw Ep.get(e) === r && Ep.delete(e), t;
	}), Ep.set(e, r), r;
}
function qp(e, t, n) {
	let r = e.filter((e) => !Ip(e)), i = new Set(t);
	return {
		requested: [...e],
		alreadyDefined: [...t],
		loaded: e.filter((e) => !i.has(e) && !r.includes(e)),
		missing: r,
		attemptedStrategies: [...n]
	};
}
function Jp(e, t, n) {
	for (let [r, i] of t) (n === "card" || e.some((e) => Lp(e).includes(r))) && Ep.get(r) === i && Ep.delete(r);
}
async function Yp(e, t) {
	let n = kp(e), r = [], i = Fp() ? n.filter(Ip) : [];
	if (i.length === n.length) return qp(n, i, r);
	if (!Pp()) {
		let e = new Set(i);
		throw new Sp({
			requested: [...n],
			alreadyDefined: [...i],
			loaded: [],
			missing: n.filter((t) => !e.has(t)),
			attemptedStrategies: r
		}, Mp("A DOM environment is required to load Home Assistant components"));
	}
	let a = Ap(t?.timeoutMs), o = jp(t?.discovery), s = /* @__PURE__ */ new Map(), c;
	try {
		for (let e of Rp(n.filter((e) => !i.includes(e)))) {
			if (!n.filter((e) => !Ip(e)).some((t) => Lp(t).includes(e))) continue;
			r.push(e);
			let t = Kp(e, a);
			s.set(e, t), await t;
		}
		if (o === "card") for (let e of Tp) {
			if (s.has(e)) continue;
			if (n.every(Ip)) break;
			r.push(e);
			let t = Kp(e, a);
			s.set(e, t), await t;
		}
	} catch (e) {
		c = e;
	}
	let l = qp(n, i, r);
	if (c !== void 0 || l.missing.length > 0) throw Jp(l.missing, s, o), new Sp(l, c);
	return l;
}
// frontend/helpers/ha.ts
function Xp(e) {
	if (!("detail" in e) || typeof e.detail != "object" || e.detail === null || !("value" in e.detail)) throw TypeError("Entity selector event has no value");
	let t = e.detail.value;
	if (typeof t != "string" && t !== void 0) throw TypeError("Entity selector returned an invalid value");
	return t ?? "";
}
function Zp(e, t) {
	if (!e.currentTarget) throw Error("Entity info button is missing");
	e.currentTarget.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
function Qp() {
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0"));
	return `${t.slice(0, 4).join("")}-${t.slice(4, 6).join("")}-${t.slice(6, 8).join("")}-${t.slice(8, 10).join("")}-${t.slice(10).join("")}`;
}
// frontend/components/EntityPicker.vue?vue&type=script&setup=true&lang.ts
var $p = { class: "entity-picker" }, em = [
	".hass",
	".selector",
	".value",
	".label",
	".disabled"
], tm = {
	class: "notice error",
	role: "alert"
}, nm = {
	key: 2,
	class: "muted"
}, rm = /* @__PURE__ */ di({
	__name: "EntityPicker",
	props: /*@__PURE__*/ Wi({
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
		let t = e, n = ua(e, "modelValue"), { t: r } = Xf(), i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(""), o = U(() => ({ entity: {
			filter: [{ domain: t.domains }],
			exclude_entities: t.exclude ?? []
		} }));
		async function s() {
			a.value = "";
			try {
				await Yp(["ha-selector"]), i.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant entity selector", e), a.value = r("entity_picker_error");
			}
		}
		function c(e) {
			try {
				n.value = Xp(e), a.value = "";
			} catch (e) {
				console.error("CASPER received an invalid entity selection", e), a.value = r("entity_picker_error");
			}
		}
		return Ei(s), (t, l) => (z(), B("div", $p, [
			i.value && e.hass ? (z(), B("ha-selector", {
				key: 0,
				".hass": e.hass,
				".selector": o.value,
				".value": n.value || void 0,
				".label": e.label,
				".required": !1,
				".disabled": e.disabled ?? !1,
				onValueChanged: c
			}, null, 40, em)) : H("", !0),
			a.value ? (z(), B(R, { key: 1 }, [V("p", tm, N(a.value), 1), V("button", { onClick: s }, N(L(r)("retry")), 1)], 64)) : H("", !0),
			!i.value && !a.value ? (z(), B("p", nm, N(L(r)("entity_picker_loading")), 1)) : H("", !0)
		]));
	}
}), im = 524160;
function am(e, t) {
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
function om(e, t = 30) {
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
function sm(e) {
	return Array.from({ length: Math.ceil(e / 7) }, (t, n) => Math.min(7, e - n * 7));
}
function cm(e, t = 371) {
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
function lm(e) {
	let t = /^(\d{2}):(\d{2})(?::00)?$/.exec(e);
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return n < 24 && r < 60 ? n * 60 + r : null;
}
function um(e) {
	let t = (e % 1440 + 1440) % 1440;
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function dm(e, t, n) {
	return {
		...e,
		day: t,
		start: Math.max(0, Math.min(1439, Math.round(n / 5) * 5))
	};
}
function fm(e, t) {
	return {
		...e,
		duration: Math.max(1, Math.min(im, Math.round((e.duration + t) / 5) * 5))
	};
}
function pm(e, t) {
	let n = Math.max(e.duration - im, Math.min(e.duration - 1, Math.round(t / 5) * 5)), r = e.day * 1440 + e.start + n, i = 10080, a = (r % i + i) % i;
	return {
		...e,
		day: Math.floor(a / 1440),
		start: a % 1440,
		duration: e.duration - n
	};
}
// frontend/components/EntryEditor.vue?vue&type=script&setup=true&lang.ts
var mm = { class: "editor" }, hm = { id: "entry-dialog-title" }, gm = { class: "row" }, _m = ["value"], vm = [
	".hass",
	".value",
	".label"
], ym = {
	key: 1,
	role: "alert"
}, bm = ["max"], xm = [
	".hass",
	".selector",
	".value",
	".label"
], Sm = {
	key: 3,
	class: "notice error",
	role: "alert"
}, Cm = { class: "row" }, wm = [
	".hass",
	".selector",
	".value",
	".label"
], Tm = [
	".hass",
	".selector",
	".value",
	".label"
], Em = [
	".hass",
	".selector",
	".value",
	".label"
], Dm = {
	key: 5,
	class: "notice error",
	role: "alert"
}, Om = ["disabled"], km = { class: "muted" }, Am = /* @__PURE__ */ di({
	__name: "EntryEditor",
	props: /*@__PURE__*/ Wi({
		name: {},
		days: {},
		hass: {}
	}, {
		draft: { required: !0 },
		draftModifiers: {}
	}),
	emits: /*@__PURE__*/ Wi([
		"apply",
		"cancel",
		"delete"
	], ["update:draft"]),
	setup(e, { emit: t }) {
		let n = ua(e, "draft"), r = t, { t: i } = Xf(), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ Jn({
			mode: !1,
			cover_start: !1,
			end_action: !1
		}), l = U(() => c.mode || c.end_action || n.value.mode === "power" && c.cover_start), u = { time: { no_second: !0 } }, d = U({
			get: () => n.value.cover_start ?? "open",
			set: (e) => {
				n.value.cover_start = e;
			}
		}), f = U({
			get: () => n.value.jitter > 0,
			set: (e) => {
				n.value.jitter = e ? 5 : 0;
			}
		}), p = U(() => ({ select: { options: [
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
		] } })), m = U(() => ({ select: { options: [{
			value: "open",
			label: i("cover_open")
		}, {
			value: "close",
			label: i("cover_close")
		}] } })), h = U(() => ({ select: { options: [
			{
				value: "off",
				label: i(n.value.entity_id.startsWith("cover.") ? n.value.mode === "power" && d.value === "close" ? "cover_open" : "cover_close" : "power_off")
			},
			...n.value.entity_id.startsWith("media_player.") ? [{
				value: "stop",
				label: i("stop_media")
			}] : [],
			{
				value: "none",
				label: i("no_action")
			}
		] } })), g = U(() => ({ select: { options: [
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
		] } }));
		async function _() {
			o.value = !1;
			try {
				await Yp(["ha-selector"]), a.value = !0;
			} catch (e) {
				console.error("CASPER could not load the Home Assistant time selector", e), o.value = !0;
			}
		}
		function v(e) {
			let t = e instanceof CustomEvent ? e.detail?.value : void 0;
			n.value.start = typeof t == "string" ? lm(t) ?? -1 : -1;
		}
		function y(e, t) {
			let r = e instanceof CustomEvent ? e.detail?.value : void 0;
			if (t === "mode" && (r === "power" || r === "script" || r === "media" && n.value.entity_id.startsWith("media_player."))) n.value.mode = r;
			else if (t === "cover_start" && (r === "open" || r === "close")) n.value.cover_start = r;
			else if (t === "end_action" && (r === "off" || r === "none" || r === "stop" && n.value.entity_id.startsWith("media_player."))) n.value.end_action = r;
			else {
				console.error("CASPER received an invalid action selection", r), c[t] = !0;
				return;
			}
			c[t] = !1;
		}
		function b(e) {
			let t = e instanceof CustomEvent ? e.detail?.value : void 0;
			t === "100" || t === "90" || t === "75" || t === "50" ? (n.value.probability = Number(t), s.value = !1) : (console.error("CASPER received an invalid probability selection", t), s.value = !0);
		}
		return Ei(_), (t, c) => (z(), B("div", mm, [
			V("h3", hm, N(L(i)("entry", { name: e.name })), 1),
			V("div", gm, [
				V("label", null, [xo(N(L(i)("weekday")) + " ", 1), qr(V("select", { "onUpdate:modelValue": c[0] ||= (e) => n.value.day = e }, [(z(!0), B(R, null, Ii(e.days, (e, t) => (z(), B("option", {
					key: e,
					value: t
				}, N(e), 9, _m))), 128))], 512), [[
					Ws,
					n.value.day,
					void 0,
					{ number: !0 }
				]])]),
				a.value && e.hass ? (z(), B("ha-selector", {
					key: 0,
					".hass": e.hass,
					".selector": u,
					".value": n.value.start >= 0 ? L(um)(n.value.start) : void 0,
					".label": L(i)("start"),
					".required": !0,
					onValueChanged: v
				}, null, 40, vm)) : H("", !0),
				o.value ? (z(), B("div", ym, [xo(N(L(i)("time_picker_error")) + " ", 1), V("button", { onClick: _ }, N(L(i)("retry")), 1)])) : H("", !0),
				V("label", null, [xo(N(L(i)("duration")) + " ", 1), qr(V("input", {
					"onUpdate:modelValue": c[1] ||= (e) => n.value.duration = e,
					type: "number",
					min: "1",
					max: L(im)
				}, null, 8, bm), [[
					Vs,
					n.value.duration,
					void 0,
					{ number: !0 }
				]])]),
				V("label", null, [V("span", null, N(L(i)("random_timing")), 1), qr(V("input", {
					"onUpdate:modelValue": c[2] ||= (e) => f.value = e,
					type: "checkbox"
				}, null, 512), [[Hs, f.value]])]),
				a.value && e.hass ? (z(), B("ha-selector", {
					key: 2,
					".hass": e.hass,
					".selector": g.value,
					".value": String(n.value.probability),
					".label": L(i)("probability"),
					".required": !0,
					onValueChanged: b
				}, null, 40, xm)) : H("", !0),
				s.value ? (z(), B("p", Sm, N(L(i)("probability_error")), 1)) : H("", !0),
				V("label", null, [V("span", null, N(L(i)("active")), 1), qr(V("input", {
					"onUpdate:modelValue": c[3] ||= (e) => n.value.enabled = e,
					type: "checkbox"
				}, null, 512), [[Hs, n.value.enabled]])])
			]),
			V("h3", null, N(L(i)("actions")), 1),
			V("div", Cm, [
				a.value && e.hass ? (z(), B("ha-selector", {
					key: 0,
					".hass": e.hass,
					".selector": p.value,
					".value": n.value.mode,
					".label": L(i)("on_start"),
					".required": !0,
					onValueChanged: c[4] ||= (e) => y(e, "mode")
				}, null, 40, wm)) : H("", !0),
				a.value && e.hass && n.value.entity_id.startsWith("cover.") && n.value.mode === "power" ? (z(), B("ha-selector", {
					key: 1,
					".hass": e.hass,
					".selector": m.value,
					".value": d.value,
					".label": L(i)("cover_start"),
					".required": !0,
					onValueChanged: c[5] ||= (e) => y(e, "cover_start")
				}, null, 40, Tm)) : H("", !0),
				n.value.mode === "media" ? (z(), B(R, { key: 2 }, [V("label", null, [xo(N(L(i)("media_id")) + " ", 1), qr(V("input", { "onUpdate:modelValue": c[6] ||= (e) => n.value.media_id = e }, null, 512), [[Vs, n.value.media_id]])]), V("label", null, [xo(N(L(i)("media_type")) + " ", 1), qr(V("input", {
					"onUpdate:modelValue": c[7] ||= (e) => n.value.media_type = e,
					placeholder: "video"
				}, null, 512), [[Vs, n.value.media_type]])])], 64)) : H("", !0),
				n.value.mode === "script" ? (z(), fo(rm, {
					key: 3,
					modelValue: n.value.script,
					"onUpdate:modelValue": c[8] ||= (e) => n.value.script = e,
					hass: e.hass,
					label: L(i)("script"),
					domains: ["script"]
				}, null, 8, [
					"modelValue",
					"hass",
					"label"
				])) : H("", !0),
				a.value && e.hass ? (z(), B("ha-selector", {
					key: 4,
					".hass": e.hass,
					".selector": h.value,
					".value": n.value.end_action,
					".label": L(i)("on_end"),
					".required": !0,
					onValueChanged: c[9] ||= (e) => y(e, "end_action")
				}, null, 40, Em)) : H("", !0),
				l.value ? (z(), B("p", Dm, N(L(i)("action_picker_error")), 1)) : H("", !0),
				V("button", {
					class: "primary",
					disabled: !a.value || !e.hass || l.value || s.value,
					onClick: c[10] ||= (e) => r("apply")
				}, N(L(i)("apply")), 9, Om),
				V("button", { onClick: c[11] ||= (e) => r("cancel") }, N(L(i)("cancel")), 1),
				V("button", {
					class: "danger",
					onClick: c[12] ||= (e) => r("delete")
				}, N(L(i)("delete")), 1)
			]),
			V("p", km, N(L(i)("jitter_help")), 1)
		]));
	}
});
// frontend/helpers/groups.ts
function jm(e, t) {
	return t.map((t, n) => ({
		day: n,
		label: t,
		items: e.filter((e) => e.day === n).sort((e, t) => e.start - t.start)
	})).filter((e) => e.items.length);
}
// frontend/components/HistoryDialog.vue?vue&type=script&setup=true&lang.ts
var Mm = { id: "history-dialog-title" }, Nm = ["title"], Pm = {
	key: 1,
	class: "notice error",
	role: "alert"
}, Fm = { class: "history-coverage" }, Im = { class: "muted" }, Lm = {
	key: 2,
	class: "muted"
}, Rm = { class: "muted" }, zm = {
	key: 3,
	class: "proposal-groups"
}, Bm = ["value"], Vm = { class: "proposal-content" }, Hm = {
	key: 0,
	class: "muted"
}, Um = { class: "muted" }, Wm = { key: 5 }, Gm = { class: "muted" }, Km = ["aria-label", "value"], qm = {
	key: 1,
	role: "alert"
}, Jm = /* @__PURE__ */ di({
	__name: "HistoryDialog",
	props: {
		proposals: {},
		entityName: {},
		days: {}
	},
	emits: ["apply", "close"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Xf(), a = /* @__PURE__ */ I([]);
		ei(() => n.proposals, (e) => {
			a.value = e.proposals.map((e) => e.id);
		}, { immediate: !0 });
		let o = U(() => jm(n.proposals.proposals, n.days));
		function s() {
			r("apply", n.proposals.proposals.filter((e) => a.value.includes(e.id)).map(({ observed_days: e, total_days: t, ...n }) => n));
		}
		return (t, n) => (z(), fo(lp, {
			labelledby: "history-dialog-title",
			onClose: n[2] ||= (e) => r("close")
		}, {
			default: Kr(() => [
				V("h3", Mm, N(L(i)("history_title")), 1),
				e.proposals.entity_id ? (z(), B("p", {
					key: 0,
					class: "muted",
					title: e.proposals.entity_id
				}, N(L(i)("history_entity", { entity: e.entityName })), 9, Nm)) : (z(), B("p", Pm, N(L(i)("history_entity_missing")), 1)),
				V("p", Fm, N(L(i)("history_usable_days", { days: e.proposals.usable_days })), 1),
				V("p", Im, N(L(i)("history_coverage")), 1),
				e.proposals.partial_days ? (z(), B("p", Lm, N(L(i)("history_partial", { days: e.proposals.partial_days })), 1)) : H("", !0),
				V("p", Rm, N(L(i)("history_help")), 1),
				o.value.length ? (z(), B("div", zm, [(z(!0), B(R, null, Ii(o.value, (e) => (z(), B("fieldset", {
					key: e.day,
					class: "proposal-group"
				}, [V("legend", null, N(e.label), 1), (z(!0), B(R, null, Ii(e.items, (e) => (z(), B("label", {
					key: e.id,
					class: "proposal"
				}, [qr(V("input", {
					"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
					type: "checkbox",
					value: e.id
				}, null, 8, Bm), [[Hs, a.value]]), V("span", Vm, [V("strong", null, [xo(N(L(um)(e.start)) + "–" + N(L(um)(e.start + e.duration)) + " ", 1), e.start + e.duration >= 1440 ? (z(), B("span", Hm, N(L(i)("next_day")), 1)) : H("", !0)]), V("span", Um, [e.entity_id.startsWith("cover.") ? (z(), B(R, { key: 0 }, [xo(N(L(i)(e.cover_start === "close" ? "cover_close" : "cover_open")) + " → " + N(L(i)(e.cover_start === "close" ? "cover_open" : "cover_close")) + " · ", 1)], 64)) : H("", !0), xo(" " + N(L(i)("history_probability", { probability: e.probability })) + " · " + N(L(i)("history_observed", {
					observed: e.observed_days,
					total: e.total_days
				})), 1)])])]))), 128))]))), 128))])) : H("", !0),
				e.proposals.proposals.length ? (z(), B("button", {
					key: 4,
					onClick: s
				}, N(L(i)("apply_selected")), 1)) : (z(), B("p", Wm, N(L(i)("no_history")), 1)),
				V("details", null, [
					V("summary", null, N(L(i)("history_diagnostics")), 1),
					V("p", Gm, N(L(i)("history_diagnostics_help")), 1),
					e.proposals.diagnostics ? (z(), B("textarea", {
						key: 0,
						class: "history-diagnostics",
						"aria-label": L(i)("history_diagnostics"),
						value: JSON.stringify(e.proposals.diagnostics, null, 2),
						rows: "8",
						readonly: ""
					}, null, 8, Km)) : (z(), B("p", qm, N(L(i)("history_diagnostics_missing")), 1))
				]),
				V("button", { onClick: n[1] ||= (e) => r("close") }, N(L(i)("close")), 1)
			]),
			_: 1
		}));
	}
}), Ym = [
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
], Xm = {
	light: "mdi:lightbulb",
	switch: "mdi:toggle-switch",
	cover: "mdi:window-shutter",
	media_player: "mdi:speaker"
};
function Zm(e) {
	let t = 0;
	for (let n of e) t = Math.imul(t, 31) + n.charCodeAt(0) >>> 0;
	return Ym[t % Ym.length];
}
function Qm(e, t) {
	let n = e?.states[t], r = t.split(".")[0] ?? "", i = n?.attributes.rgb_color, a = r === "light" && Array.isArray(i) && i.length === 3 && i.every((e) => Number.isInteger(e) && e >= 0 && e <= 255) ? `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}` : Zm(t), o = [
		1,
		3,
		5
	].map((e) => {
		let t = parseInt(a.slice(e, e + 2), 16) / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}), s = .2126 * o[0] + .7152 * o[1] + .0722 * o[2], c = n?.attributes.icon;
	return {
		name: n && e?.formatEntityName?.(n) || n?.attributes.friendly_name || (n ? t.split(".").slice(1).join(".").replaceAll("_", " ") : t),
		icon: e?.entities?.[t]?.icon || typeof c == "string" && c || e?.entities?.[t]?.original_icon || Xm[r] || "mdi:help-circle-outline",
		background: a,
		foreground: s > .179 ? "#000000" : "#ffffff"
	};
}
function $m(e, t) {
	let n = new Map([...new Set(t)].map((t) => [t, Qm(e, t).name])), r = /* @__PURE__ */ new Map();
	for (let e of n.values()) r.set(e, (r.get(e) ?? 0) + 1);
	return new Map([...n].map(([t, n]) => {
		if ((r.get(n) ?? 0) < 2) return [t, n];
		let i = e?.entities?.[t], a = i?.device_id ? e?.devices?.[i.device_id] : void 0, o = a?.name_by_user || a?.name, s = i?.area_id ?? a?.area_id, c = [o, s ? e?.areas?.[s]?.name : void 0].filter((e) => !!e && e !== n);
		return [t, c.length ? `${n} (${[...new Set(c)].join(" · ")})` : n];
	}));
}
// frontend/composables/useCalendarDrag.ts
var eh = 1056;
function th(e, t, n, r) {
	let i = null, a, o = 0;
	function s() {
		let e = i?.target.closest(".event");
		e && (e.style.transform = ""), i = null, a !== void 0 && cancelAnimationFrame(a), a = void 0;
	}
	Ai(s);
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
		let a = i, o = (r.clientY - a.y) * 1440 / eh, c = Array.from(e.value?.querySelectorAll(".day-column") ?? []).findIndex((e) => {
			let t = e.getBoundingClientRect();
			return r.clientX >= t.left && r.clientX < t.right;
		}), l = c < 0 ? 0 : c - a.column;
		if (l === 0 && Math.abs(o) < 3 && Math.abs(r.clientX - a.x) < 3) {
			a.mode === "move" && n(a.entry), s();
			return;
		}
		let u = a.mode === "start" ? pm(a.entry, o + l * 1440) : a.mode === "end" ? fm(a.entry, o + l * 1440) : dm(a.entry, ((a.entry.day + l) % 7 + 7) % 7, a.entry.start + o);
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
var nh = {
	key: 0,
	class: "calendar-legend"
}, rh = ["title"], ih = { class: "legend-label" }, ah = ["checked", "onChange"], oh = [".hass", ".stateObj"], sh = [".icon"], ch = [
	"aria-label",
	"title",
	"onClick"
], lh = [
	"aria-label",
	"title",
	"onClick"
], uh = [
	"aria-label",
	"title",
	"onClick"
], dh = {
	key: 1,
	class: "muted",
	role: "status"
}, fh = {
	key: 2,
	class: "notice error",
	role: "alert"
}, ph = {
	key: 3,
	class: "notice error",
	role: "alert"
}, mh = { class: "row" }, hh = ["disabled"], gh = ["disabled"], _h = { class: "time-heading" }, vh = { class: "hours" }, yh = ["aria-label"], bh = ["title"], xh = [
	"aria-label",
	"onPointerdown",
	"onClick"
], Sh = [
	"aria-label",
	"title",
	"onPointerdown",
	"onClick"
], Ch = [".hass", ".stateObj"], wh = [".icon"], Th = {
	key: 2,
	class: "event-name"
}, Eh = [
	"aria-label",
	"onPointerdown",
	"onClick"
], Dh = /* @__PURE__ */ di({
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
		let n = e, { t: r } = Xf(), i = t, a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(n.showEntities ? 7 : 14), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(!1), u = U(() => {
			if (!n.showEntities || !n.active || !n.hass || !n.now) return null;
			try {
				return am(n.now, n.hass.config.time_zone);
			} catch (e) {
				return console.error("CASPER could not determine the current calendar time", e), null;
			}
		}), d = U(() => sm(o.value)), f = U(() => n.entries.filter((e) => !n.hiddenEntities?.includes(e.entity_id))), p = U(() => cm(f.value, o.value).map((e) => om(e, 60))), m = U(() => p.value.map((e) => n.showEntities ? Math.max(180, ...e.map((e) => e.lanes * 88)) : 110)), h = U(() => new Map([...new Set(n.entries.map((e) => e.entity_id))].map((e) => [e, Qm(n.hass ?? null, e)]))), g = U(() => n.entityNames ?? $m(n.hass ?? null, n.entries.map((e) => e.entity_id))), _ = U(() => [...h.value].map(([e, t]) => ({
			id: e,
			...t,
			name: g.value.get(e) ?? t.name
		})).sort((e, t) => e.name.localeCompare(t.name) || e.id.localeCompare(t.id)));
		function v(e) {
			let t = h.value.get(e) ?? Qm(n.hass ?? null, e);
			return {
				...t,
				name: g.value.get(e) ?? t.name
			};
		}
		async function y() {
			l.value = !1;
			try {
				await Yp(["ha-icon"]), s.value = !0, await Yp(["ha-state-icon"]), c.value = !0;
			} catch (e) {
				console.error("CASPER could not load Home Assistant icons", e), l.value = !0;
			}
		}
		Ei(() => {
			n.showEntities && y();
		});
		function b(e) {
			o.value = Math.min(371, o.value + e);
		}
		let { pointerDown: ee, pointerMove: x, pointerUp: S, pointerCancel: te } = th(a, (e) => i("update", e), (e) => i("edit", e), () => b(7));
		return (t, n) => (z(), B(R, null, [
			e.showEntities ? (z(), B("div", nh, [(z(!0), B(R, null, Ii(_.value, (t) => (z(), B("div", {
				key: t.id,
				class: "legend-item",
				title: t.id
			}, [
				V("label", ih, [
					V("input", {
						type: "checkbox",
						checked: !e.hiddenEntities?.includes(t.id),
						onChange: (e) => i("visibility", t.id, e.target.checked)
					}, null, 40, ah),
					V("span", {
						class: "legend-icon",
						style: ht({
							background: t.background,
							color: t.foreground
						})
					}, [c.value && e.hass?.states[t.id] ? (z(), B("ha-state-icon", {
						key: 0,
						".hass": e.hass,
						".stateObj": e.hass.states[t.id]
					}, null, 40, oh)) : s.value ? (z(), B("ha-icon", {
						key: 1,
						".icon": t.icon
					}, null, 40, sh)) : H("", !0)], 4),
					xo(" " + N(t.name), 1)
				]),
				V("button", {
					type: "button",
					class: "icon-button",
					"aria-label": L(r)("entity_info_for", { name: t.name }),
					title: L(r)("entity_info_for", { name: t.name }),
					onClick: (e) => L(Zp)(e, t.id)
				}, [...n[5] ||= [V("svg", {
					viewBox: "0 0 24 24",
					"aria-hidden": "true"
				}, [V("circle", {
					cx: "12",
					cy: "12",
					r: "9"
				}), V("path", { d: "M12 11v5M12 8h.01" })], -1)]], 8, ch),
				V("button", {
					class: "icon-button",
					"aria-label": L(r)("add_entry_for", { name: t.name }),
					title: L(r)("add_entry_for", { name: t.name }),
					onClick: (e) => i("add", t.id)
				}, [...n[6] ||= [V("svg", {
					viewBox: "0 0 24 24",
					"aria-hidden": "true"
				}, [V("path", { d: "M12 5v14M5 12h14" })], -1)]], 8, lh),
				V("button", {
					class: "icon-button",
					"aria-label": L(r)("schedule_for", { name: t.name }),
					title: L(r)("schedule_for", { name: t.name }),
					onClick: (e) => i("schedule", t.id)
				}, [...n[7] ||= [V("svg", {
					viewBox: "0 0 24 24",
					"aria-hidden": "true"
				}, [V("rect", {
					x: "4",
					y: "5",
					width: "16",
					height: "15",
					rx: "2"
				}), V("path", { d: "M8 3v4M16 3v4M4 10h16M8 14h2M14 14h2" })], -1)]], 8, uh)
			], 8, rh))), 128))])) : H("", !0),
			e.showEntities && !f.value.length ? (z(), B("p", dh, N(L(r)("overview_hidden")), 1)) : H("", !0),
			l.value ? (z(), B("p", fh, [xo(N(L(r)("calendar_icon_error")) + " ", 1), V("button", { onClick: y }, N(L(r)("retry")), 1)])) : H("", !0),
			e.showEntities && e.active && e.hass && e.now && !u.value ? (z(), B("p", ph, N(L(r)("calendar_clock_error")), 1)) : H("", !0),
			V("div", mh, [V("button", {
				disabled: o.value === L(371),
				onClick: n[0] ||= (e) => b(1)
			}, N(L(r)("add_day")), 9, hh), V("button", {
				disabled: o.value === L(371),
				onClick: n[1] ||= (e) => b(7)
			}, N(L(r)("add_week")), 9, gh)]),
			V("div", {
				ref_key: "calendar",
				ref: a,
				class: "calendar-scroll"
			}, [V("div", {
				class: "calendar",
				style: ht({ gridTemplateColumns: `55px ${m.value.map((e) => `${e}px`).join(" ")}` })
			}, [
				V("div", _h, N(L(r)("time")), 1),
				(z(!0), B(R, null, Ii(d.value, (e, t) => (z(), B("div", {
					key: t,
					class: "week-heading",
					style: ht({ gridColumn: `span ${e}` })
				}, N(L(r)("week_heading", { week: t + 1 })), 5))), 128)),
				(z(!0), B(R, null, Ii(o.value, (t) => (z(), B("div", {
					key: t,
					class: "day-heading"
				}, N(e.days[(t - 1) % 7]), 1))), 128)),
				V("div", vh, [(z(), B(R, null, Ii(24, (e) => V("span", {
					key: e,
					style: ht({ top: `${(e - 1) * 44}px` })
				}, N(String(e - 1).padStart(2, "0")) + ":00", 5)), 64))]),
				(z(!0), B(R, null, Ii(o.value, (t) => (z(), B("div", {
					key: t,
					class: "day-column",
					"aria-label": L(r)("week_label", {
						day: e.days[(t - 1) % 7],
						week: Math.ceil(t / 7)
					}),
					onPointermove: n[2] ||= (...e) => L(x) && L(x)(...e),
					onPointerup: n[3] ||= (...e) => L(S) && L(S)(...e),
					onPointercancel: n[4] ||= (...e) => L(te) && L(te)(...e)
				}, [u.value && t === u.value.day + 1 ? (z(), B("div", {
					key: 0,
					class: "current-time",
					style: ht({ top: `${u.value.minute / 1440 * 1056}px` }),
					title: L(r)("current_time", { time: L(um)(u.value.minute) }),
					"aria-hidden": "true"
				}, null, 12, bh)) : H("", !0), (z(!0), B(R, null, Ii(p.value[t - 1], (n) => (z(), B("div", {
					key: n.entry.id,
					class: bt(["event", { disabled: !n.entry.enabled }]),
					style: ht({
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
					n.first ? (z(), B("button", {
						key: 0,
						class: "event-resize",
						"aria-label": L(r)(e.showEntities ? "entity_start_resize_label" : "start_resize_label", {
							name: v(n.entry.entity_id).name,
							day: e.days[n.entry.day],
							time: L(um)(n.entry.start)
						}),
						onPointerdown: (e) => L(ee)(e, n.entry, "start", t - 1),
						onClick: (e) => e.detail === 0 && i("edit", n.entry)
					}, " ⋮ ", 40, xh)) : H("", !0),
					V("button", {
						class: "event-move",
						"aria-label": L(r)(e.showEntities ? "entity_event_label" : "event_label", {
							name: v(n.entry.entity_id).name,
							day: e.days[n.entry.day],
							time: L(um)(n.entry.start),
							duration: n.entry.duration
						}),
						title: e.showEntities ? L(r)("entity_event_label", {
							name: v(n.entry.entity_id).name,
							day: e.days[n.entry.day],
							time: L(um)(n.entry.start),
							duration: n.entry.duration
						}) : void 0,
						onPointerdown: (e) => n.first && L(ee)(e, n.entry, "move", t - 1),
						onClick: (e) => (!n.first || e.detail === 0) && i("edit", n.entry)
					}, [
						e.showEntities && c.value && e.hass?.states[n.entry.entity_id] ? (z(), B("ha-state-icon", {
							key: 0,
							".hass": e.hass,
							".stateObj": e.hass.states[n.entry.entity_id]
						}, null, 40, Ch)) : e.showEntities && s.value ? (z(), B("ha-icon", {
							key: 1,
							".icon": v(n.entry.entity_id).icon
						}, null, 40, wh)) : H("", !0),
						e.showEntities ? (z(), B("span", Th, N(v(n.entry.entity_id).name), 1)) : H("", !0),
						xo(" " + N(n.first ? L(um)(n.entry.start) : "↳") + " " + N(n.last ? `–${L(um)(n.start + n.duration)}` : "…"), 1)
					], 40, Sh),
					n.last ? (z(), B("button", {
						key: 1,
						class: "event-resize",
						"aria-label": L(r)(e.showEntities ? "entity_resize_label" : "resize_label", {
							name: v(n.entry.entity_id).name,
							day: e.days[n.entry.day],
							time: L(um)(n.entry.start)
						}),
						onPointerdown: (e) => L(ee)(e, n.entry, "end", t - 1),
						onClick: (e) => e.detail === 0 && i("edit", n.entry)
					}, " ⋮ ", 40, Eh)) : H("", !0)
				], 6))), 128))], 40, yh))), 128))
			], 4)], 512)
		], 64));
	}
});
// frontend/helpers/calendar-groups.ts
function Oh(e, t, n, r, i) {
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
var kh = { class: "muted" }, Ah = ["disabled"], jh = {
	key: 0,
	class: "grouping-control"
}, Mh = { value: "all" }, Nh = { value: "area" }, Ph = { value: "label" }, Fh = ["disabled"], Ih = {
	key: 2,
	class: "notice",
	role: "status"
}, Lh = {
	key: 3,
	class: "muted",
	role: "status"
}, Rh = {
	key: 4,
	class: "notice error",
	role: "alert"
}, zh = { key: 0 }, Bh = {
	key: 6,
	class: "muted"
}, Vh = /* @__PURE__ */ di({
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
		let n = e, r = t, { t: i } = Xf(), a = /* @__PURE__ */ I("all"), o = /* @__PURE__ */ I([]), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(/* @__PURE__ */ new Date()), d;
		Ei(() => {
			d = setInterval(() => {
				u.value = /* @__PURE__ */ new Date();
			}, 1e4);
		}), Ai(() => {
			d && clearInterval(d);
		});
		let f = U(() => !!n.hass?.entities && !!n.hass?.devices && !!n.hass?.areas), p = U(() => n.hass ? Oh(n.entries, n.hass, a.value, s.value ?? [], i("group_unassigned")) : []);
		async function m() {
			if (n.hass && !c.value) {
				c.value = !0, l.value = "";
				try {
					s.value = await n.hass.callWS({ type: "config/label_registry/list" });
				} catch (e) {
					console.error("CASPER could not load Home Assistant labels", e), l.value = i("labels_error");
				} finally {
					c.value = !1;
				}
			}
		}
		ei(a, (e) => {
			e === "label" && s.value === null && m();
		}), ei(() => n.hass, (e) => {
			e && a.value === "label" && s.value === null && !l.value && m();
		}), ei(() => n.entries.map((e) => e.entity_id), (e) => {
			let t = new Set(e);
			o.value = o.value.filter((e) => t.has(e));
		});
		function h(e, t) {
			o.value = t ? o.value.filter((t) => t !== e) : [.../* @__PURE__ */ new Set([...o.value, e])];
		}
		return (t, n) => (z(), B("section", null, [
			V("h2", null, N(L(i)("overview_title")), 1),
			V("p", kh, N(L(i)("overview_help")), 1),
			V("button", {
				disabled: e.busy,
				onClick: n[0] ||= (e) => r("add-entity")
			}, N(L(i)("add_entity")), 9, Ah),
			e.entries.length ? (z(), B("label", jh, [xo(N(L(i)("group_by")) + " ", 1), qr(V("select", { "onUpdate:modelValue": n[1] ||= (e) => a.value = e }, [
				V("option", Mh, N(L(i)("group_all")), 1),
				V("option", Nh, N(L(i)("group_area")), 1),
				V("option", Ph, N(L(i)("group_label")), 1)
			], 512), [[Ws, a.value]])])) : H("", !0),
			a.value === "label" && s.value && !l.value ? (z(), B("button", {
				key: 1,
				disabled: c.value,
				onClick: m
			}, N(L(i)("labels_refresh")), 9, Fh)) : H("", !0),
			a.value !== "all" && !f.value ? (z(), B("p", Ih, N(L(i)("group_registry_unavailable")), 1)) : a.value === "label" && c.value ? (z(), B("p", Lh, N(L(i)("labels_loading")), 1)) : a.value === "label" && l.value ? (z(), B("div", Rh, [xo(N(l.value) + " ", 1), V("button", { onClick: m }, N(L(i)("retry")), 1)])) : e.entries.length ? (z(!0), B(R, { key: 5 }, Ii(p.value, (t) => (z(), B("div", {
				key: t.id,
				class: "calendar-group"
			}, [a.value === "all" ? H("", !0) : (z(), B("h3", zh, N(t.name), 1)), _o(Dh, {
				entries: t.entries,
				days: e.days,
				hass: e.hass,
				"hidden-entities": o.value,
				"entity-names": e.entityNames,
				active: e.active,
				now: u.value,
				"show-entities": "",
				onUpdate: n[2] ||= (e) => r("update", e),
				onEdit: n[3] ||= (e) => r("edit", e),
				onAdd: n[4] ||= (e) => r("add", e),
				onSchedule: n[5] ||= (e) => r("schedule", e),
				onVisibility: h
			}, null, 8, [
				"entries",
				"days",
				"hass",
				"hidden-entities",
				"entity-names",
				"active",
				"now"
			])]))), 128)) : (z(), B("p", Bh, N(L(i)("overview_empty")), 1))
		]));
	}
}), Hh = {
	days: 731,
	weeks: 104,
	months: 24
};
function Uh(e, t = /* @__PURE__ */ new Date()) {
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
var Wh = {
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
function Gh(e, t, n, r) {
	return e === "custom" ? typeof t == "number" && Number.isInteger(t) && t >= 1 && t <= (n === "days" ? r : Hh[n]) ? {
		amount: t,
		unit: n
	} : null : Wh[e] ?? null;
}
// frontend/components/ScheduleDialog.vue?vue&type=script&setup=true&lang.ts
var Kh = { id: "schedule-dialog-title" }, qh = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Jh = { class: "row" }, Yh = { key: 1 }, Xh = ["disabled"], Zh = ["disabled"], Qh = { value: "week" }, $h = { value: "two_weeks" }, eg = { value: "month" }, tg = { value: "three_months" }, ng = { value: "six_months" }, rg = { value: "year" }, ig = { value: "custom" }, ag = { key: 2 }, og = ["disabled"], sg = { value: "open" }, cg = { value: "close" }, lg = ["max", "disabled"], ug = ["disabled"], dg = { value: "days" }, fg = { value: "weeks" }, pg = { value: "months" }, mg = ["disabled"], hg = { class: "muted" }, gg = { class: "muted" }, _g = {
	key: 1,
	class: "notice",
	role: "note"
}, vg = { key: 3 }, yg = /* @__PURE__ */ di({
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
		"learn",
		"update",
		"edit",
		"close"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Xf(), a = /* @__PURE__ */ I("week"), o = /* @__PURE__ */ I(1), s = /* @__PURE__ */ I("weeks"), c = /* @__PURE__ */ I("open"), l = U(() => n.hass ? Uh(n.hass.config.time_zone) : 0), u = U(() => Gh(a.value, o.value, s.value, l.value)), d = U(() => n.entries.filter((e) => e.entity_id === n.entity));
		function f() {
			u.value && r("learn", u.value, n.entity.startsWith("cover.") ? c.value : void 0);
		}
		return (t, n) => (z(), fo(lp, {
			labelledby: "schedule-dialog-title",
			onClose: n[9] ||= (e) => r("close")
		}, {
			default: Kr(() => [
				V("h2", Kh, N(L(i)("device_schedule")), 1),
				e.error ? (z(), B("p", qh, N(e.error), 1)) : H("", !0),
				V("div", Jh, [
					e.newEntity ? (z(), fo(rm, {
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
					])) : (z(), B("strong", Yh, N(e.entityName), 1)),
					V("button", {
						disabled: !e.entity || e.busy,
						onClick: n[1] ||= (e) => r("add-entry")
					}, N(L(i)("add_entry")), 9, Xh),
					V("label", null, [xo(N(L(i)("history_period")) + " ", 1), qr(V("select", {
						"onUpdate:modelValue": n[2] ||= (e) => a.value = e,
						disabled: e.busy
					}, [
						V("option", Qh, N(L(i)("history_week")), 1),
						V("option", $h, N(L(i)("history_two_weeks")), 1),
						V("option", eg, N(L(i)("history_month")), 1),
						V("option", tg, N(L(i)("history_three_months")), 1),
						V("option", ng, N(L(i)("history_six_months")), 1),
						V("option", rg, N(L(i)("history_year")), 1),
						V("option", ig, N(L(i)("history_custom")), 1)
					], 8, Zh), [[Ws, a.value]])]),
					e.entity.startsWith("cover.") ? (z(), B("label", ag, [xo(N(L(i)("history_cover_start")) + " ", 1), qr(V("select", {
						"onUpdate:modelValue": n[3] ||= (e) => c.value = e,
						disabled: e.busy
					}, [V("option", sg, N(L(i)("cover_open")), 1), V("option", cg, N(L(i)("cover_close")), 1)], 8, og), [[Ws, c.value]])])) : H("", !0),
					a.value === "custom" ? (z(), B(R, { key: 3 }, [V("label", null, [xo(N(L(i)("history_amount")) + " ", 1), qr(V("input", {
						"onUpdate:modelValue": n[4] ||= (e) => o.value = e,
						type: "number",
						min: "1",
						max: s.value === "days" ? l.value : L(Hh)[s.value],
						disabled: e.busy
					}, null, 8, lg), [[
						Vs,
						o.value,
						void 0,
						{ number: !0 }
					]])]), V("label", null, [xo(N(L(i)("history_unit")) + " ", 1), qr(V("select", {
						"onUpdate:modelValue": n[5] ||= (e) => s.value = e,
						disabled: e.busy
					}, [
						V("option", dg, N(L(i)("history_unit_days")), 1),
						V("option", fg, N(L(i)("history_unit_weeks")), 1),
						V("option", pg, N(L(i)("history_unit_months")), 1)
					], 8, ug), [[Ws, s.value]])])], 64)) : H("", !0),
					V("button", {
						disabled: !e.entity || e.busy || !u.value,
						onClick: f
					}, N(L(i)("learn")), 9, mg)
				]),
				V("p", hg, N(L(i)("history_period_help")), 1),
				V("p", gg, N(L(i)("calendar_help")), 1),
				e.entity ? (z(), B("p", _g, N(L(i)("automation_warning")), 1)) : H("", !0),
				e.entity ? (z(), fo(Dh, {
					key: 2,
					entries: d.value,
					days: e.days,
					onUpdate: n[6] ||= (e) => r("update", e),
					onEdit: n[7] ||= (e) => r("edit", e)
				}, null, 8, ["entries", "days"])) : (z(), B("p", vg, N(L(i)("choose_device")), 1)),
				V("button", { onClick: n[8] ||= (e) => r("close") }, N(L(i)("close")), 1)
			]),
			_: 1
		}));
	}
});
// frontend/composables/usePlan.ts
function bg(e, t, n) {
	let r = /* @__PURE__ */ I(null), i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(!1), s;
	async function c(n, r = {}) {
		if (!e.hass) throw Error(t("not_connected"));
		return e.hass.callWS({
			type: `casper_presence/${n}`,
			...r
		});
	}
	function l(e) {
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
	async function u() {
		if (!i.value) {
			i.value = !0;
			try {
				r.value = await c("get"), a.value = "";
			} catch (e) {
				a.value = l(e);
			} finally {
				i.value = !1;
			}
		}
	}
	async function d() {
		if (r.value && !i.value) {
			i.value = !0;
			try {
				let e = !r.value.schedule_enabled, t = await c("set_schedule_enabled", { enabled: e });
				r.value.schedule_enabled = e, r.value.enabled = t.enabled, a.value = "";
			} catch (e) {
				a.value = l(e);
			} finally {
				i.value = !1;
			}
		}
	}
	async function f() {
		if (r.value) {
			i.value = !0;
			try {
				await c("save", {
					revision: r.value.revision,
					entries: r.value.entries,
					windows: r.value.windows
				}), o.value = !1, a.value = "", i.value = !1, await u();
			} catch (e) {
				a.value = l(e);
			} finally {
				i.value = !1;
			}
		}
	}
	return ei(() => e.hass, (e) => {
		e && !r.value && !i.value && !a.value && u();
	}, { immediate: !0 }), Ei(() => {
		s = setInterval(() => {
			e.hass && !i.value && (!o.value && !n() ? u() : c("get").then((e) => {
				r.value && (r.value.enabled = e.enabled, r.value.schedule_enabled = e.schedule_enabled, r.value.last_action = e.last_action, r.value.last_error = e.last_error);
			}).catch((e) => {
				a.value = l(e);
			}));
		}, 6e4);
	}), Ai(() => clearInterval(s)), {
		plan: r,
		busy: i,
		error: a,
		dirty: o,
		request: c,
		message: l,
		load: u,
		save: f,
		toggleSchedule: d
	};
}
// frontend/components/CasperApp.vue?vue&type=script&setup=true&lang.ts
var xg = { key: 0 }, Sg = {
	class: "notice error",
	role: "alert"
}, Cg = { key: 1 }, wg = ["aria-label"], Tg = ["src"], Eg = {
	class: "simulation-status",
	role: "status"
}, Dg = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Og = {
	key: 1,
	class: "notice error",
	role: "status"
}, kg = {
	key: 2,
	class: "notice",
	role: "status"
}, Ag = {
	key: 3,
	class: "notice"
}, jg = ["disabled"], Mg = ["disabled"], Ng = {
	key: 0,
	class: "notice error",
	role: "alert"
}, Pg = {
	key: 0,
	class: "muted"
}, Fg = { class: "list preview" }, Ig = { key: 1 }, Lg = /* @__PURE__ */ di({
	__name: "CasperApp",
	props: {
		state: {},
		iconUrl: {}
	},
	setup(e) {
		let t = e, { t: n } = Xf(), r = U(() => [
			"monday",
			"tuesday",
			"wednesday",
			"thursday",
			"friday",
			"saturday",
			"sunday"
		].map((e) => n(`days.${e}`))), i = [.../* @__PURE__ */ new Set([
			"light",
			"switch",
			"cover",
			"media_player"
		])], a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(null), { plan: f, busy: p, error: m, dirty: h, request: g, message: _, load: v, save: y, toggleSchedule: b } = bg(t.state, (e) => n(e), () => !!c.value || !!l.value || o.value), ee = U(() => $m(t.state.hass, [...f.value?.entries.map((e) => e.entity_id) ?? [], ...a.value ? [a.value] : []]));
		function x(e) {
			return ee.value.get(e) ?? t.state.hass?.states[e]?.attributes.friendly_name ?? e;
		}
		function S(e) {
			let t = {
				"cover.open_cover": "action_open",
				"cover.close_cover": "action_close",
				"script.turn_on": "action_script",
				"media_player.play_media": "action_play",
				"media_player.media_stop": "action_stop"
			}[e ?? ""];
			return t ? n(t) : e?.endsWith(".turn_on") ? n("action_on") : e?.endsWith(".turn_off") ? n("action_off") : "";
		}
		let te = U(() => [.../* @__PURE__ */ new Set([...Object.values(t.state.hass?.states ?? {}).filter((e) => e.attributes.casper_control).map((e) => e.entity_id), ...s.value ? (f.value?.entries ?? []).map((e) => e.entity_id).filter((e) => e !== a.value) : []])]);
		function ne() {
			h.value = !1, c.value = null, l.value = null, v();
		}
		function C() {
			if (!a.value) return;
			let e;
			try {
				e = Qp();
			} catch (e) {
				m.value = _(e);
				return;
			}
			c.value = {
				id: e,
				entity_id: a.value,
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
		function re(e) {
			return Number.isInteger(e.start) && e.start >= 0 && e.start < 1440 && Number.isInteger(e.duration) && e.duration >= 1 && e.duration <= 524160;
		}
		function w() {
			let e = c.value;
			e && f.value && (!re(e) || !Number.isInteger(e.jitter) || e.jitter < 0 || e.jitter > 720 || !Number.isInteger(e.probability) || e.probability < 0 || e.probability > 100 ? m.value = n("invalid_entry") : e.mode === "media" && (!e.media_id || !e.media_type) ? m.value = n("invalid_media") : e.mode === "script" && !e.script ? m.value = n("invalid_script") : (f.value.entries = [...f.value.entries.filter((t) => t.id !== e.id), { ...e }], c.value = null, m.value = "", h.value = !0));
		}
		function ie(e) {
			f.value && (f.value.entries = f.value.entries.filter((t) => t.id !== e), c.value = null, h.value = !0);
		}
		function ae() {
			let e;
			try {
				e = Qp();
			} catch (e) {
				m.value = _(e);
				return;
			}
			u.value = "", l.value = {
				id: e,
				start: "",
				end: "",
				enabled: !0
			};
		}
		function T(e) {
			u.value = "", l.value = { ...e };
		}
		function oe() {
			l.value = null, u.value = "";
		}
		function se() {
			let e = l.value;
			e && f.value && (!e.start || !e.end || e.end <= e.start ? u.value = n("invalid_window") : (f.value.windows = [...f.value.windows.filter((t) => t.id !== e.id), { ...e }], oe(), m.value = "", h.value = !0));
		}
		function ce(e) {
			f.value && (f.value.windows = f.value.windows.filter((t) => t.id !== e), h.value = !0);
		}
		async function le(e, t) {
			if (a.value) {
				p.value = !0;
				try {
					d.value = await g("learn", {
						entity_id: a.value,
						period: e,
						...t ? { cover_start: t } : {}
					}), m.value = "";
				} catch (e) {
					m.value = _(e);
				} finally {
					p.value = !1;
				}
			}
		}
		function ue(e) {
			f.value && (f.value.entries.push(...e), d.value = null, e.length && (h.value = !0));
		}
		function de(e) {
			e !== a.value && (a.value = e, d.value = null, c.value = null);
		}
		function fe(e = "") {
			s.value = !e, de(e), o.value = !0;
		}
		function pe(e) {
			de(e), C();
		}
		function me(e) {
			f.value && (f.value.entries = f.value.entries.map((t) => t.id === e.id ? e : t), h.value = !0);
		}
		function he(e) {
			e.currentTarget.dispatchEvent(new Event("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, g) => L(f) ? (z(), B(R, { key: 1 }, [V("header", null, [
			e.state.narrow ? (z(), B("button", {
				key: 0,
				"aria-label": L(n)("menu"),
				onClick: he
			}, " ☰ ", 8, wg)) : H("", !0),
			V("img", {
				src: e.iconUrl,
				alt: ""
			}, null, 8, Tg),
			g[13] ||= V("h1", null, "C.A.S.P.E.R.", -1),
			V("span", Eg, N(L(n)(L(f).enabled ? "control_on" : "control_off")), 1)
		]), V("main", null, [
			L(m) ? (z(), B("p", Dg, N(L(m)), 1)) : H("", !0),
			L(f).last_error ? (z(), B("p", Og, N(L(n)("last_error", { error: L(f).last_error })), 1)) : H("", !0),
			L(f).last_action ? (z(), B("p", kg, N(L(n)("last_action", {
				entity: x(L(f).last_action.entity_id),
				phase: [L(n)(L(f).last_action.phase === "start" ? "action_start" : "action_end"), S(L(f).last_action.action)].filter(Boolean).join(" – "),
				result: L(n)(L(f).last_action.result === "success" ? "action_success" : "action_failed"),
				time: new Date(L(f).last_action.time).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })
			})), 1)) : H("", !0),
			L(h) ? (z(), B("div", Ag, [
				xo(N(L(n)("unsaved")) + " ", 1),
				V("button", {
					class: "primary",
					disabled: L(p),
					onClick: g[1] ||= (...e) => L(y) && L(y)(...e)
				}, N(L(n)("save")), 9, jg),
				V("button", {
					disabled: L(p),
					onClick: ne
				}, N(L(n)("discard")), 9, Mg)
			])) : H("", !0),
			_o(bp, {
				draft: l.value,
				"onUpdate:draft": g[2] ||= (e) => l.value = e,
				enabled: L(f).enabled,
				"schedule-enabled": L(f).schedule_enabled,
				busy: L(p),
				windows: L(f).windows,
				timezone: e.state.hass?.config.time_zone ?? "",
				error: u.value,
				onAdd: ae,
				onEdit: T,
				onDelete: ce,
				onApply: se,
				onCancel: oe,
				onToggleSchedule: L(b)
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
			o.value ? (z(), fo(yg, {
				key: 4,
				hass: e.state.hass,
				entity: a.value,
				"entity-name": x(a.value),
				"new-entity": s.value,
				busy: L(p),
				entries: L(f).entries,
				days: r.value,
				domains: i,
				exclude: te.value,
				error: L(m),
				onSelect: de,
				onAddEntry: C,
				onLearn: le,
				onUpdate: me,
				onEdit: g[3] ||= (e) => c.value = { ...e },
				onClose: g[4] ||= (e) => o.value = !1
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
			])) : H("", !0),
			c.value ? (z(), fo(lp, {
				key: 5,
				labelledby: "entry-dialog-title",
				onClose: g[8] ||= (e) => c.value = null
			}, {
				default: Kr(() => [L(m) ? (z(), B("p", Ng, N(L(m)), 1)) : H("", !0), _o(Am, {
					draft: c.value,
					"onUpdate:draft": g[5] ||= (e) => c.value = e,
					name: x(c.value.entity_id),
					days: r.value,
					hass: e.state.hass,
					onApply: w,
					onCancel: g[6] ||= (e) => c.value = null,
					onDelete: g[7] ||= (e) => ie(c.value.id)
				}, null, 8, [
					"draft",
					"name",
					"days",
					"hass"
				])]),
				_: 1
			})) : H("", !0),
			d.value ? (z(), fo(Jm, {
				key: 6,
				proposals: d.value,
				"entity-name": d.value.entity_id ? x(d.value.entity_id) : "",
				days: r.value,
				onApply: ue,
				onClose: g[9] ||= (e) => d.value = null
			}, null, 8, [
				"proposals",
				"entity-name",
				"days"
			])) : H("", !0),
			_o(Vh, {
				hass: e.state.hass,
				entries: L(f).entries,
				days: r.value,
				"entity-names": ee.value,
				busy: L(p),
				active: L(f).enabled,
				onAddEntity: g[10] ||= (e) => fe(),
				onUpdate: me,
				onEdit: g[11] ||= (e) => c.value = { ...e },
				onAdd: pe,
				onSchedule: fe
			}, null, 8, [
				"hass",
				"entries",
				"days",
				"entity-names",
				"busy",
				"active"
			]),
			V("section", null, [
				V("h2", null, N(L(n)("preview")), 1),
				L(h) ? (z(), B("p", Pg, N(L(n)("saved_preview")), 1)) : H("", !0),
				V("ul", Fg, [(z(!0), B(R, null, Ii(L(f).preview, (t) => (z(), B("li", { key: `${t.entry_id}:${t.source_date}` }, [V("span", null, N(x(t.entity_id)) + " · " + N(new Date(t.start).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })) + " – " + N(new Date(t.end).toLocaleString(e.state.hass?.language.replaceAll("_", "-"), { timeZone: e.state.hass?.config.time_zone })), 1), V("span", null, N(L(n)(t.selected ? "selected" : "skipped")), 1)]))), 128))]),
				L(f).preview.length ? H("", !0) : (z(), B("p", Ig, N(L(n)("no_preview")), 1))
			])
		])], 64)) : (z(), B("main", xg, [V("section", null, [g[12] ||= V("h2", null, "C.A.S.P.E.R.", -1), L(m) ? (z(), B(R, { key: 0 }, [V("p", Sg, N(L(m)), 1), V("button", { onClick: g[0] ||= (...e) => L(v) && L(v)(...e) }, N(L(n)("retry")), 1)], 64)) : (z(), B("p", Cg, N(L(n)("loading")), 1))])]));
	}
}), Rg = {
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
		time_picker_error: "Die Home-Assistant-Zeitauswahl konnte nicht geladen werden.",
		action_picker_error: "Bitte wähle eine gültige Aktion aus.",
		add_entity: "Neue Entity hinzufügen",
		add_entry: "Eintrag hinzufügen",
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
}, zg = {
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
		time_picker_error: "Unable to load the Home Assistant time selector.",
		action_picker_error: "Please select a valid action.",
		add_entity: "Add new entity",
		add_entry: "Add entry",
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
function Bg() {
	return Yf({
		legacy: !1,
		locale: "en",
		fallbackLocale: "en",
		messages: {
			de: Rg.config_panel,
			en: zg.config_panel
		}
	});
}
function Vg(e) {
	return e.toLowerCase().split(/[-_]/)[0] === "de" ? "de" : "en";
}
// frontend/style.css?inline
var Hg = ":host{color:var(--primary-text-color);background:var(--primary-background-color);min-height:100vh;display:block}*{box-sizing:border-box}header{background:var(--app-header-background-color,var(--card-background-color));z-index:3;align-items:center;gap:12px;padding:14px 20px;display:flex;position:sticky;top:0}header h1{flex:1;margin:0;font-size:1.4rem}header img{border-radius:9px;width:42px;height:42px}.simulation-status{color:var(--secondary-text-color);font-weight:600}main{max-width:1500px;margin:auto;padding:20px}section{background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 1px 5px #0002);border-radius:12px;margin-bottom:16px;padding:18px}h2{margin:0 0 12px;font-size:1.15rem}h3{margin:16px 0 10px;font-size:1rem}.row{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.entity-picker{flex:280px;min-width:0;max-width:100%}.entity-picker ha-selector{width:100%;display:block}label{gap:4px;font-size:.9rem;display:grid}input,select,button{font:inherit;border:1px solid var(--divider-color,#888);color:var(--primary-text-color);background:var(--card-background-color);border-radius:6px;padding:7px 9px}input[type=checkbox]{width:18px;height:18px}button{cursor:pointer;min-height:38px}button:disabled{cursor:not-allowed;opacity:.55}button.primary{color:var(--text-primary-color,white);background:var(--primary-color);border-color:var(--primary-color)}button.danger{color:var(--error-color,#b22)}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--primary-color);outline-offset:2px}.notice{border-left:4px solid var(--warning-color,#efb000);background:var(--secondary-background-color);margin-bottom:12px;padding:12px}.error{border-color:var(--error-color,#b22)}dialog{box-sizing:border-box;width:min(800px,100vw - 24px);max-height:calc(100dvh - 24px);color:var(--primary-text-color);background:var(--card-background-color);box-shadow:var(--ha-card-box-shadow,0 4px 20px #0005);border:0;border-radius:12px;padding:20px;overflow:auto}dialog::backdrop{background:#0008}dialog h3:first-child{margin-top:0}.muted{color:var(--secondary-text-color);font-size:.9rem}.history-diagnostics{box-sizing:border-box;width:100%;max-width:100%;color:var(--primary-text-color);background:var(--secondary-background-color)}.history-coverage{background:var(--secondary-background-color);border-radius:6px;padding:5px 9px;font-weight:600;display:inline-block}.proposal-groups{gap:12px;margin:16px 0;display:grid}.proposal-group{border:1px solid var(--divider-color);border-radius:8px;min-width:0;padding:8px}.proposal-group legend{padding:0 6px;font-weight:600}.proposal{cursor:pointer;border-radius:6px;align-items:flex-start;gap:10px;padding:9px;display:flex}.proposal+.proposal{border-top:1px solid var(--divider-color)}.proposal input{flex:none;margin:2px 0 0}.proposal-content{gap:3px;min-width:0;display:grid}.calendar-legend{flex-wrap:wrap;gap:8px 14px;margin:12px 0;display:flex}.grouping-control{width:fit-content;margin:12px 0}.calendar-group+.calendar-group{margin-top:20px}.legend-item{overflow-wrap:anywhere;border:1px solid var(--divider-color,#888);border-radius:8px;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;padding:6px;display:flex}.legend-label{align-items:center;gap:6px;display:inline-flex}.legend-label input{flex:none}.legend-icon{border-radius:6px;flex:0 0 28px;justify-content:center;align-items:center;height:28px;display:inline-flex}.legend-icon ha-icon,.legend-icon ha-state-icon,.event-move ha-icon,.event-move ha-state-icon{--mdc-icon-size:18px;width:18px;height:18px}.icon-button{justify-content:center;align-items:center;width:38px;padding:6px;display:inline-flex}.icon-button svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;width:20px;height:20px}.list{margin:0;padding:0;list-style:none}.list li{border-bottom:1px solid var(--divider-color);flex-wrap:wrap;align-items:center;gap:8px;padding:8px 0;display:flex}.list li span{flex:1}.calendar-scroll{border:1px solid var(--divider-color);border-radius:8px;max-height:72vh;overflow:auto}.calendar{--calendar-header-height:36px;grid-template-columns:55px repeat(7,minmax(110px,1fr));min-width:825px;display:grid}.time-heading,.week-heading,.day-heading{background:var(--card-background-color);text-align:center;border-bottom:1px solid var(--divider-color);padding:8px;position:sticky}.time-heading{z-index:4;grid-row:span 2;top:0}.week-heading{z-index:3;height:var(--calendar-header-height);border-left:1px solid var(--divider-color);font-weight:600;top:0}.day-heading{top:var(--calendar-header-height);z-index:2;height:var(--calendar-header-height)}.hours,.day-column{height:1056px;position:relative}.hours span{color:var(--secondary-text-color);font-size:.75rem;position:absolute;right:6px;transform:translateY(-50%)}.day-column{border-left:1px solid var(--divider-color);background:repeating-linear-gradient(to bottom, transparent 0, transparent 43px, var(--divider-color) 43px, var(--divider-color) 44px)}.current-time{background:var(--error-color,#db4437);z-index:2;pointer-events:none;height:2px;position:absolute;left:0;right:0}.event{background:var(--primary-color);color:var(--text-primary-color,white);z-index:1;border-radius:6px;flex-direction:column;min-height:22px;font-size:.78rem;display:flex;position:absolute;left:3px;right:3px;overflow:hidden;box-shadow:0 1px 4px #0004}.event.disabled{opacity:.5}.event-move{color:inherit;text-align:left;touch-action:none;cursor:grab;background:0 0;border:0;border-radius:0;flex:1;min-height:0;padding:3px 4px;overflow:hidden}.event-move ha-icon,.event-move ha-state-icon{vertical-align:middle}.event-name{text-overflow:ellipsis;white-space:nowrap;vertical-align:middle;max-width:calc(100% - 20px);font-weight:600;display:inline-block;overflow:hidden}.event-resize{color:inherit;cursor:ns-resize;touch-action:none;background:#0003;border:0;border-radius:0;height:10px;min-height:10px;padding:0;line-height:10px}.preview{max-height:300px;overflow:auto}@media (width<=600px){main{padding:10px}section{padding:12px}header{padding:10px}}@media (width<=420px){header{flex-wrap:wrap}header .primary{flex:100%}}", Ug = new URL("icon.png", import.meta.url).href, Wg = class extends Fe {
	static properties = {
		hass: { attribute: !1 },
		narrow: { type: Boolean }
	};
	static styles = a(Hg);
	state = /* @__PURE__ */ Yn({
		hass: null,
		narrow: !1
	});
	app = null;
	i18n = Bg();
	connectedCallback() {
		super.connectedCallback(), this.updateComplete.then(() => {
			if (this.isConnected && !this.app) {
				let e = this.renderRoot.querySelector("#app");
				if (!e) throw Error("CASPER panel container is missing");
				this.app = tc(Lg, {
					state: this.state,
					iconUrl: Ug
				}), this.app.use(this.i18n), this.app.mount(e);
			}
		});
	}
	disconnectedCallback() {
		this.app?.unmount(), this.app = null, super.disconnectedCallback();
	}
	willUpdate() {
		this.state.hass = this.hass ?? null, this.state.narrow = !!this.narrow, this.i18n.global.locale.value = Vg(this.hass?.language ?? "en");
	}
	render() {
		return ve`<div id="app"></div>`;
	}
};
customElements.define("casper-panel", Wg);
