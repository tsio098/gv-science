/**
 * ボードの .dc.html（Design Component）を React で動かす小さな実行系（お正月の説明書ムービー用・2026-12-20）。
 * 先生「ボードの動く画面をそのまま」: テンプレートの {{穴}}・<sc-if>・<sc-for>・<dc-import>・ロジックのクラス（state / ライフサイクル）を
 * ボードの書式（format.md）どおりに解釈する。画面ごとの CSS がぶつからないよう、画面ごとに Shadow DOM に入れる。
 */
import { Component, createElement, Fragment, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

type Scope = Record<string, unknown>;
type Board = { tpl: string; css: string; make: (base: typeof Component) => typeof Component };

const HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
const WHOLE = /^\{\{\s*([^}]*?)\s*\}\}$/;
const TABLE = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'select']);
const BOOL = new Set(['disabled', 'checked', 'hidden', 'readonly', 'required', 'autofocus', 'selected', 'multiple', 'open', 'novalidate']);
const NAMES: Record<string, string> = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength',
  colspan: 'colSpan', rowspan: 'rowSpan', autocomplete: 'autoComplete', inputmode: 'inputMode', crossorigin: 'crossOrigin',
  spellcheck: 'spellCheck', autofocus: 'autoFocus', contenteditable: 'contentEditable', enterkeyhint: 'enterKeyHint', srcset: 'srcSet',
  'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace',
};

/** {{ a.b.c }} の値。リテラル（true / 数 / 'x'）も読む。見つからなければ undefined */
export function lookup(path: string, scopes: Scope[]): unknown {
  if (path === 'true') return true;
  if (path === 'false') return false;
  if (path === 'null') return null;
  if (path === 'undefined' || path === '') return undefined;
  if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
  const q = /^(['"])(.*)\1$/.exec(path);
  if (q) return q[2];
  const [head, ...rest] = path.split('.');
  let v: unknown;
  for (let i = scopes.length - 1; i >= 0; i--) {
    if (scopes[i] && head in scopes[i]) { v = scopes[i][head]; break; }
  }
  for (const k of rest) v = v == null ? undefined : (v as Record<string, unknown>)[k];
  return v;
}

/** 属性・文字の値: 穴だけなら生の値、混ざっていれば文字列 */
export function valueOf(text: string, scopes: Scope[]): unknown {
  const w = WHOLE.exec(text);
  if (w) return lookup(w[1], scopes);
  if (!text.includes('{{')) return text;
  return text.replace(HOLE, (_, p: string) => { const v = lookup(p, scopes); return v == null ? '' : String(v); });
}

const camel = (s: string) => s.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

const styleCache = new Map<string, Record<string, string>>();
/** "a:b;c:d" → { a: 'b', c: 'd' }（url(...) の中の ; は分けない） */
export function styleOf(css: string): Record<string, string> {
  const hit = styleCache.get(css);
  if (hit) return hit;
  const out: Record<string, string> = {};
  let depth = 0, start = 0;
  const parts: string[] = [];
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ';' && depth === 0) { parts.push(css.slice(start, i)); start = i + 1; }
  }
  parts.push(css.slice(start));
  for (const p of parts) {
    const k = p.indexOf(':');
    if (k < 0) continue;
    const name = p.slice(0, k).trim();
    if (!name) continue;
    out[name.startsWith('--') ? name : camel(name.toLowerCase())] = p.slice(k + 1).trim();
  }
  styleCache.set(css, out);
  return out;
}

const tplCache = new Map<string, DocumentFragment>();
function parse(tpl: string): DocumentFragment {
  let f = tplCache.get(tpl);
  if (!f) {
    const t = document.createElement('template');
    t.innerHTML = tpl;
    f = t.content;
    tplCache.set(tpl, f);
  }
  return f;
}

type Ctx = { boards: Record<string, Board>; attrCase: Record<string, string> };

function propName(raw: string, ctx: Ctx): string {
  if (raw.startsWith('data-') || raw.startsWith('aria-')) return raw;
  if (NAMES[raw]) return NAMES[raw];
  const c = ctx.attrCase[raw] ?? raw;
  return c.includes('-') ? camel(c) : c;
}

function children(node: Node, scopes: Scope[], ctx: Ctx, parentTag: string): ReactNode[] {
  const out: ReactNode[] = [];
  node.childNodes.forEach((ch, i) => {
    const r = render(ch, scopes, ctx, parentTag, i);
    if (r != null) out.push(r);
  });
  return out;
}

function render(node: Node, scopes: Scope[], ctx: Ctx, parentTag: string, key: number): ReactNode {
  if (node.nodeType === Node.TEXT_NODE) {
    const t = node.nodeValue ?? '';
    if (TABLE.has(parentTag) && !t.trim()) return null;
    const v = valueOf(t, scopes);
    return v == null || v === false ? null : String(v);
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const el = node as Element;
  const tag = el.localName;
  if (tag === 'sc-if') {
    return lookup(WHOLE.exec(el.getAttribute('value') ?? '')?.[1] ?? '', scopes)
      ? createElement(Fragment, { key }, ...children(el, scopes, ctx, parentTag))
      : null;
  }
  if (tag === 'sc-for') {
    const list = lookup(WHOLE.exec(el.getAttribute('list') ?? '')?.[1] ?? '', scopes);
    const as = el.getAttribute('as') || 'item';
    if (!Array.isArray(list)) return null;
    return createElement(Fragment, { key }, ...list.map((item, i) =>
      createElement(Fragment, { key: i }, ...children(el, [...scopes, { [as]: item, $index: i }], ctx, parentTag))));
  }
  if (tag === 'dc-import') {
    const props: Record<string, unknown> = { key };
    let name = '';
    for (const a of Array.from(el.attributes)) {
      if (a.name === 'name') name = a.value;
      else if (!a.name.startsWith('hint-')) props[camel(a.name)] = valueOf(a.value, scopes);
    }
    return createElement(DcBoard, { ...props, name, ctx } as never);
  }
  const props: Record<string, unknown> = { key };
  for (const a of Array.from(el.attributes)) {
    const name = propName(a.name, ctx);
    let v = valueOf(a.value, scopes);
    if (name === 'style') {
      if (typeof v === 'string') v = styleOf(v);
      else if (v == null) continue;
    } else if (BOOL.has(a.name) && typeof v === 'string' && !WHOLE.test(a.value)) {
      v = true;
    }
    if (v === undefined) continue;
    props[name] = v;
  }
  const kids = children(el, scopes, ctx, tag);
  return createElement(tag, props, ...kids);
}

/** 画面ごとの Shadow DOM（ボードの CSS（.px・.row・@keyframes …）が画面どうし・LIFF とぶつからないように） */
function Shadow({ css, children: kids }: { css: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [root, setRoot] = useState<ShadowRoot | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (el) setRoot(el.shadowRoot ?? el.attachShadow({ mode: 'open' }));
  }, []);
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      {root && createPortal(<>{css && <style>{css}</style>}{kids}</>, root)}
    </div>
  );
}

const classes = new Map<string, typeof Component>();
function classOf(name: string, ctx: Ctx): typeof Component {
  let C = classes.get(name);
  if (C) return C;
  const b = ctx.boards[name];
  if (!b) throw new Error(`board ${name} がない`);
  class Base extends Component<Scope> {
    // declare: フィールドにすると undefined が子クラスのメソッドを隠す（useDefineForClassFields）
    declare renderVals?: () => Scope;
    render() {
      const vals = { $close: this.props.$close, ...(this.renderVals ? this.renderVals() : {}) };
      return createElement(Fragment, null, ...children(parse(b.tpl), [vals], ctx, ''));
    }
  }
  C = b.make(Base as unknown as typeof Component);
  classes.set(name, C);
  return C;
}

export function DcBoard({ name, ctx, ...props }: { name: string; ctx: Ctx } & Scope) {
  const C = classOf(name, ctx);
  return <Shadow css={ctx.boards[name].css}>{createElement(C as never, props)}</Shadow>;
}
