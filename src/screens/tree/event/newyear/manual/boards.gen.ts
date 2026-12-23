// @ts-nocheck
/* 自動生成（scripts/build_ny_manual.py）・手で直さない。ボード（お正月 U00 の説明書ムービーと、その中の画面）のテンプレート・CSS・ロジック */
/* eslint-disable */
export const ENTRY = "U00_manual";
export const ATTR_CASE: Record<string, string> = {"onclick": "onClick", "viewbox": "viewBox", "onchange": "onChange", "oninput": "onInput"};
export const BOARDS: Record<string, any> = {
  "I02_ikki_list": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<a aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M10 3L5 8l5 5\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></a>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">{{titleEn}}</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">{{title}}</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:1;color:#8A9AC8\">回数の更新まで 14:08</span>\n</div>\n\n<div role=\"tablist\" aria-label=\"対戦の種類\" style=\"position:absolute;left:12px;right:12px;top:64px;height:44px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:rgba(0,229,255,.22);border:1.5px solid rgba(0,229,255,.5);box-shadow:0 0 20px rgba(0,229,255,.14)\">\n<sc-for list=\"{{tabs}}\" as=\"t\" hint-placeholder-count=\"2\"><button type=\"button\" role=\"tab\" aria-selected=\"{{t.on}}\" onClick=\"{{t.go}}\" style=\"border:0;margin:0;padding:0 10px;background:{{t.bg}};color:{{t.ink}};font:inherit;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px\">{{t.name}}<span style=\"font-size:11px;color:{{t.sub}}\">{{t.left}}</span></button></sc-for>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:118px;height:40px;box-sizing:border-box;border:1px solid #15254D;background:rgba(10,19,40,.7);padding:0 10px;display:flex;align-items:center;gap:10px\"><span style=\"font-size:11px;color:#8A9AC8\">あなた</span><span class=\"rj\" style=\"margin-left:auto;font-size:18px;font-weight:700;line-height:1\">表面確率 82%</span></div>\n\n<sc-if value=\"{{duel}}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"position:absolute;left:12px;right:12px;top:168px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:#15254D;border:1.5px solid rgba(0,229,255,.5)\">\n<sc-for list=\"{{chips}}\" as=\"c\" hint-placeholder-count=\"6\"><button type=\"button\" aria-pressed=\"{{c.on}}\" onClick=\"{{c.go}}\" style=\"height:30px;min-width:0;display:flex;align-items:center;gap:6px;padding:0 8px;border:0;margin:0;background:{{c.bg}};color:{{c.ink}};font:inherit;cursor:pointer\"><span class=\"px\" style=\"font-size:7px;width:8px;flex:none;color:{{c.rc}}\">{{c.rank}}</span><svg viewBox=\"0 0 5 5\" width=\"9\" height=\"9\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"{{c.g}}\" fill=\"{{c.gc}}\"></path></svg><span style=\"flex:1;min-width:0;font-size:11px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">{{c.name}}</span><span style=\"flex:none;font-size:10px;color:{{c.rc}}\">{{c.n}}</span></button></sc-for>\n</div>\n</sc-if>\n\n<div role=\"list\" style=\"position:absolute;left:12px;right:12px;top:{{listTop}};bottom:72px;overflow-y:auto;display:flex;flex-direction:column;gap:6px\">\n<sc-for list=\"{{rows}}\" as=\"r\" hint-placeholder-count=\"6\"><button type=\"button\" role=\"listitem\" aria-pressed=\"{{r.sel}}\" aria-disabled=\"{{r.dis}}\" aria-label=\"{{r.aria}}\" onClick=\"{{r.pick}}\" style=\"flex:none;position:relative;height:52px;box-sizing:border-box;border:1.5px solid {{r.bd}};background:{{r.bg}};box-shadow:{{r.sh}};padding:0 12px 0 16px;margin:0;display:flex;align-items:center;gap:10px;color:#E8EEFF;font:inherit;text-align:left;cursor:pointer;opacity:{{r.op}}\">\n<span aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;bottom:0;width:4px;background:{{r.c}}\"></span>\n<div style=\"flex:1;min-width:0;display:flex;align-items:center;gap:6px\"><svg viewBox=\"0 0 5 5\" width=\"9\" height=\"9\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"{{r.g}}\" fill=\"{{r.c}}\"></path></svg><span style=\"font-size:15px;line-height:1;white-space:nowrap\">{{r.name}}</span><span style=\"font-size:10px;line-height:1;color:#8A9AC8;white-space:nowrap\">{{r.team}}</span><sc-if value=\"{{r.top}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size:9px;line-height:14px;height:14px;padding:0 5px;background:#3A0C16;border:1px solid #FF5068;color:#FFB4C0;white-space:nowrap\">トップ −10%</span></sc-if><sc-if value=\"{{r.done}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size:10px;line-height:1;color:#8A9AC8;white-space:nowrap\">挑戦済み</span></sc-if></div>\n<div style=\"flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:3px\">\n<span class=\"rj\" style=\"font-size:22px;font-weight:700;line-height:1;color:{{r.pInk}}\">{{r.p}}<span style=\"font-size:12px;color:#8A9AC8\">%</span></span>\n<span style=\"font-size:9px;line-height:1;color:#8A9AC8;white-space:nowrap\">{{r.pWhy}}</span>\n</div>\n</button></sc-for>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px;display:flex;flex-direction:column;gap:6px\">\n<sc-if value=\"{{canGo}}\" hint-placeholder-val=\"{{ true }}\"><a style=\"height:48px;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:15px\">{{ctaText}}</a></sc-if>\n<sc-if value=\"{{noGo}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"height:48px;box-sizing:border-box;border:1.5px solid #2A3A66;color:#5A6A96;display:flex;align-items:center;justify-content:center;font-size:13px\">相手を選ぶ</div></sc-if>\n</div>\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const s = this.state || {}, tab = s.tab || 'duel', duel = tab === 'duel';
    const T = {
      ao: { name: '青嵐', c: '#4F8BFF', g: 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z', rank: 1, n: 15 },
      kin: { name: '金波', c: '#FFD84A', g: 'M2 0h1v1H2zM0 1h5v1H0zM1 2h3v1H1zM1 3h1v1H1zM3 3h1v1H3zM0 4h1v1H0zM4 4h1v1H4z', rank: 2, n: 13 },
      gv: { name: 'GV連合', c: '#C77DFF', g: 'M2 0h1v4H2zM1 1h3v1H1zM0 3h1v1H0zM4 3h1v1H4zM1 4h3v1H1z', rank: 3, n: 13 },
      beni: { name: '紅潮丸', c: '#FF5068', g: 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z', rank: 4, n: 12 },
      haku: { name: '白鯨', c: '#EAF0FF', g: 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v1H0zM1 3h3v1H1zM2 4h1v1H2z', rank: 5, n: 11 },
      waka: { name: '若潮', c: '#3DF29A', g: 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z', rank: 6, n: 10 }
    };
    // 見本の子（ニックネームだけ）。m = マスター度。p は式どおり（12-12 15:27 上限 90%）: 1 科目 70 + 20m／2 科目以上 70 + 20 × 平均(min(m, .5)) ÷ .5／トップ −10
    const DUEL = [
      { id: 'kaito', name: 'かいと', t: 'ao', base: 90, top: true },
      { id: 'mio', name: 'みお', t: 'ao', base: 78, top: true, done: true },
      { id: 'sora', name: 'そら', t: 'kin', base: 86 },
      { id: 'aoi', name: 'あおい', t: 'kin', base: 76, done: true },
      { id: 'ren', name: 'れん', t: 'gv', base: 88 },
      { id: 'yuzu', name: 'ゆず', t: 'haku', base: 74 },
      { id: 'kana', name: 'かな', t: 'waka', base: 88 },
      { id: 'haru', name: 'はる', t: 'waka', base: 70 }
    ];
    const MOCK = [
      { id: 'nagi', name: 'なぎ', t: 'beni', base: 80 },
      { id: 'koharu', name: 'こはる', t: 'beni', base: 86 },
      { id: 'taiga', name: 'たいが', t: 'beni', base: 80 }
    ];
    const filt = s.team || 'all';
    const src = duel ? DUEL.filter((k) => filt === 'all' || k.t === filt) : MOCK;
    const sel = s.sel || null;
    const rows = src.map((k) => {
      const tm = T[k.t], p = k.base - (duel && k.top ? 10 : 0), on = sel === k.id;
      return {
        name: k.name, team: tm.name, c: tm.c, g: tm.g, top: !!(duel && k.top && !k.done), done: !!k.done,
        p: String(p), pInk: k.done ? '#5A6A96' : '#FFFFFF', pWhy: duel && k.top ? k.base + ' − 10' : '',
        sel: on ? 'true' : 'false', dis: k.done ? 'true' : 'false', op: k.done ? '0.55' : '1',
        bd: on ? '#00E5FF' : '#15254D', bg: on ? '#0C1B3A' : '#0A1328', sh: on ? '0 0 14px rgba(0,229,255,.35)' : 'none',
        aria: k.name + '（' + tm.name + '） · 表面確率 ' + p + '%' + (k.done ? ' · 今日はもう挑まれた' : ''),
        pick: () => { if (k.done) return; this.setState({ sel: on ? null : k.id }); }
      };
    });
    const order = ['ao', 'kin', 'gv', 'haku', 'waka'];
    const chips = [{ k: 'all', name: 'すべて', rank: '', g: '', c: '#00E5FF', n: '' }].concat(order.map((k) => ({ k, name: T[k].name, rank: String(T[k].rank), g: T[k].g, c: T[k].c, n: String(T[k].n) }))).map((c) => {
      const on = filt === c.k;
      return { rank: c.rank, name: c.name, g: c.g, gc: on ? '#031B24' : c.c, n: c.n, on: on ? 'true' : 'false', bg: on ? '#00E5FF' : '#0A1328', ink: on ? '#031B24' : '#E8EEFF', rc: on ? '#031B24' : '#8A9AC8', go: () => this.setState({ team: c.k, sel: null }) };
    });
    const tabs = [['duel', '一騎打ち', '残り 1'], ['mock', '模擬戦', '残り 3']].map(([k, name, left]) => {
      const on = tab === k;
      return { name, left, on: on ? 'true' : 'false', bg: on ? '#00E5FF' : '#0A1328', ink: on ? '#031B24' : '#E8EEFF', sub: on ? '#0B4652' : '#8A9AC8', go: () => this.setState({ tab: k, sel: null }) };
    });
    const pick = (duel ? DUEL : MOCK).find((k) => k.id === sel);
    return {
      duel, tabs, chips, rows, titleEn: duel ? 'DUEL' : 'PRACTICE', title: duel ? '一騎打ちの相手' : '模擬戦の相手（同じチーム）',
      listTop: duel ? '246px' : '168px',
      canGo: !!pick, noGo: !pick, ctaText: pick ? (duel ? pick.name + ' に一騎打ち' : pick.name + ' と模擬戦') : ''
    };
  }
}
      return Component;
    },
  },
  "I04_ikki_battle": {
    tpl: "<div style=\"position:relative;width:390px;height:844px;overflow:hidden;background:#071838;color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;inset:0;animation:{{wAnim}}\">\n<img class=\"pix\" src=\"/tree/newyear/duel/bg.png\" alt=\"\" style=\"position:absolute;left:0;top:0;width:390px;height:798px\">\n<div aria-hidden=\"true\" style=\"position:absolute;inset:0;background:rgba(4,8,22,.28)\"></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;width:390px;height:150px;background:linear-gradient(180deg,rgba(2,5,14,.9),rgba(2,5,14,0));pointer-events:none\"></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:640px;width:390px;height:204px;background:linear-gradient(0deg,rgba(2,5,14,.92),rgba(2,5,14,0));pointer-events:none\"></div>\n\n<sc-for list=\"{{eslots}}\" as=\"sl\" hint-placeholder-count=\"2\"><div style=\"position:absolute;left:{{sl.l}};top:{{sl.t}};width:70px;height:96px\">\n<div style=\"position:absolute;left:-12px;top:0;width:94px;height:16px;display:flex;justify-content:center;align-items:center;gap:4px;white-space:nowrap\">\n<sc-if value=\"{{sl.hasPow}}\" hint-placeholder-val=\"{{ true }}\"><span class=\"rj\" style=\"font-size:20px;font-weight:700;line-height:16px;color:{{sl.numInk}}\">{{sl.pow}}</span></sc-if>\n<div style=\"display:flex;flex:none;gap:2px\"><sc-for list=\"{{sl.coins}}\" as=\"c\" hint-placeholder-count=\"2\"><div style=\"position:relative;flex:none;width:14px;height:14px;overflow:hidden;opacity:{{c.op}};animation:{{c.land}}\"><img class=\"pix\" src=\"/tree/newyear/duel/coin.png\" alt=\"{{c.alt}}\" style=\"position:absolute;left:0;top:0;max-width:none;width:98px;height:14px;transform:{{c.tf}};animation:{{c.spin}}\"></div></sc-for></div>\n</div>\n<div style=\"position:absolute;left:9px;top:20px;width:52px;height:52px\">\n<sc-if value=\"{{sl.hidden}}\" hint-placeholder-val=\"{{ false }}\"><span role=\"img\" aria-label=\"{{sl.name}}\" class=\"rj\" style=\"position:absolute;left:0;top:0;width:52px;height:52px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:#8A9AC8;background:#050B1C\">?</span></sc-if><sc-if value=\"{{sl.shown}}\" hint-placeholder-val=\"{{ true }}\"><img class=\"pix\" src=\"{{sl.src}}\" alt=\"{{sl.name}}\" style=\"position:absolute;left:0;top:0;width:52px;height:52px\"></sc-if>\n<img class=\"pix\" src=\"{{sl.frame}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:52px;height:52px\">\n</div>\n<span aria-hidden=\"true\" style=\"position:absolute;left:4px;top:76px;width:62px;height:18px;background:#0A0A0C;border:1px solid {{sl.ink}};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:10px;line-height:1;white-space:nowrap;color:#C8D2F0\">{{sl.short}}</span>\n</div></sc-for>\n\n<div style=\"position:absolute;left:140px;top:128px;width:228px;height:168px;animation:{{eMove}}\">\n<div style=\"position:absolute;inset:0;transform:scaleX(-1)\">\n<div style=\"position:absolute;inset:0;overflow:hidden\">\n<div style=\"position:absolute;left:0;top:0;width:2052px;height:168px;animation:{{ePose}}\">\n<img class=\"pix\" src=\"/tree/newyear/duel/bas_sheet.png\" alt=\"{{enName}}\" style=\"position:absolute;left:0;top:0;max-width:none;width:2052px;height:168px;animation:{{eFlash}}\">\n</div>\n</div>\n</div>\n</div>\n\n<div style=\"position:absolute;left:8px;top:450px;width:228px;height:168px;animation:{{pMove}}\">\n<div style=\"position:absolute;inset:0;overflow:hidden\">\n<div style=\"position:absolute;left:0;top:0;width:2052px;height:168px;animation:{{pPose}}\">\n<img class=\"pix\" src=\"/tree/newyear/duel/bas_sheet.png\" alt=\"あなたのバスピス\" style=\"position:absolute;left:0;top:0;max-width:none;width:2052px;height:168px;animation:{{pFlash}}\">\n</div>\n</div>\n</div>\n\n<sc-for list=\"{{slots}}\" as=\"sl\" hint-placeholder-count=\"2\"><div style=\"position:absolute;left:{{sl.l}};top:{{sl.t}};width:98px;height:136px\">\n<div style=\"position:absolute;left:-10px;top:0;width:118px;height:20px;display:flex;justify-content:center;align-items:center;gap:6px;white-space:nowrap\">\n<sc-if value=\"{{sl.hasPow}}\" hint-placeholder-val=\"{{ true }}\"><span class=\"rj\" style=\"font-size:30px;font-weight:700;line-height:20px;color:{{sl.numInk}};text-shadow:{{sl.numGlow}}\">{{sl.pow}}</span></sc-if>\n<div style=\"display:flex;flex:none;gap:3px\"><sc-for list=\"{{sl.coins}}\" as=\"c\" hint-placeholder-count=\"2\"><div style=\"position:relative;flex:none;width:{{c.sz}};height:{{c.sz}};overflow:hidden;opacity:{{c.op}};animation:{{c.land}}\"><img class=\"pix\" src=\"/tree/newyear/duel/coin.png\" alt=\"{{c.alt}}\" style=\"position:absolute;left:0;top:0;max-width:none;width:{{c.iw}};height:{{c.sz}};transform:{{c.tf}};animation:{{c.spin}}\"></div></sc-for></div>\n</div>\n<button type=\"button\" onClick=\"{{sl.tap}}\" aria-label=\"{{sl.aria}}\" aria-expanded=\"{{sl.open}}\" style=\"position:absolute;left:10px;top:26px;width:78px;height:78px;padding:0;border:0;margin:0;background:transparent;cursor:pointer\">\n<img class=\"pix\" src=\"{{sl.src}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:78px;height:78px\">\n<img class=\"pix\" src=\"{{sl.frame}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:78px;height:78px\">\n</button>\n<div aria-hidden=\"true\" style=\"position:absolute;left:2px;top:112px;width:94px;height:24px;background:{{sl.ink}};clip-path:polygon(10px 0,100% 0,84px 100%,0 100%)\"></div>\n<span aria-hidden=\"true\" style=\"position:absolute;left:3px;top:113px;width:92px;height:22px;background:#0A0A0C;clip-path:polygon(10px 0,100% 0,82px 100%,0 100%);display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;line-height:1;white-space:nowrap\"><span class=\"rj\" style=\"font-size:15px;font-weight:700;color:{{sl.ink}}\">{{sl.no}}</span>{{sl.short}}</span>\n</div></sc-for>\n\n<sc-for list=\"{{fxs}}\" as=\"e\" hint-placeholder-count=\"0\"><div aria-hidden=\"true\" style=\"position:absolute;left:{{e.l}};top:{{e.t}};width:{{e.w}};height:{{e.w}};overflow:hidden;pointer-events:none;transform:{{e.tf}}\"><img class=\"pix\" src=\"{{e.src}}\" alt=\"\" style=\"position:absolute;left:0;top:0;max-width:none;width:{{e.sw}};height:{{e.w}};animation:{{e.anim}}\"></div></sc-for>\n<sc-for list=\"{{pops}}\" as=\"p\" hint-placeholder-count=\"0\"><span style=\"position:absolute;{{p.st}};font-family:'Press Start 2P','DotGothic16',monospace;line-height:1;text-shadow:3px 0 #02050E,-3px 0 #02050E,0 3px #02050E,0 -3px #02050E,3px 3px #02050E,-3px 3px #02050E,3px -3px #02050E,-3px -3px #02050E;animation:pop .8s ease-out forwards;pointer-events:none;white-space:nowrap\">{{p.t}}</span></sc-for>\n<sc-if value=\"{{tideOn}}\" hint-placeholder-val=\"{{ false }}\"><div aria-hidden=\"true\" style=\"position:absolute;inset:0;overflow:hidden;pointer-events:none\">\n<div style=\"position:absolute;left:0;top:540px;width:390px;height:600px;animation:tideDownB 2.4s cubic-bezier(.5,0,1,1) forwards\"><div style=\"position:absolute;left:0;top:177px;width:390px;height:420px;background:#06183E\"></div><div style=\"position:absolute;left:-180px;top:0;width:900px;height:180px;animation:tideR 2.4s linear forwards\"><sc-for list=\"{{tideTiles}}\" as=\"t\" hint-placeholder-count=\"0\"><div style=\"position:absolute;left:{{t.x}};top:0;width:180px;height:180px;overflow:hidden\"><img class=\"pix\" src=\"/tree/newyear/duel/tide_back.png\" alt=\"\" style=\"position:absolute;left:0;top:0;max-width:none;width:1080px;height:180px;animation:fxrun .9s steps(6,end) infinite\"></div></sc-for></div></div>\n<div style=\"position:absolute;left:0;top:570px;width:390px;height:600px;animation:tideDown 2.4s cubic-bezier(.5,0,1,1) forwards\"><div style=\"position:absolute;left:0;top:177px;width:390px;height:420px;background:#06183E\"></div><div style=\"position:absolute;left:-180px;top:0;width:900px;height:180px;animation:tideL 2.4s linear forwards\"><sc-for list=\"{{tideTiles}}\" as=\"t\" hint-placeholder-count=\"0\"><div style=\"position:absolute;left:{{t.x}};top:0;width:180px;height:180px;overflow:hidden\"><img class=\"pix\" src=\"/tree/newyear/duel/tide_front.png\" alt=\"\" style=\"position:absolute;left:0;top:0;max-width:none;width:1080px;height:180px;animation:fxrun .54s steps(6,end) infinite\"></div></sc-for></div></div>\n<sc-for list=\"{{tideSprays}}\" as=\"sp\" hint-placeholder-count=\"0\"><div style=\"position:absolute;left:{{sp.x}};top:477px;width:180px;height:180px;overflow:hidden;opacity:0;animation:sprayOn .6s linear {{sp.d}}\"><img class=\"pix\" src=\"/tree/newyear/duel/tide_spray.png\" alt=\"\" style=\"position:absolute;left:0;top:0;max-width:none;width:1080px;height:180px;animation:fxrun .6s steps(6,end) {{sp.d}} both\"></div></sc-for>\n</div></sc-if>\n</div>\n\n<div style=\"position:absolute;left:20px;top:16px;display:flex;align-items:center;gap:8px\">\n<svg viewBox=\"0 0 5 5\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{enGlyph}}\" fill=\"{{enInk}}\"></path></svg>\n<span style=\"font-size:14px;line-height:1;color:#E8EEFF\">{{enName}}</span>\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">{{enTeam}}</span>\n</div>\n<div style=\"position:absolute;right:16px;top:10px;display:flex;align-items:center;gap:8px\"><sc-if value=\"{{tmOn}}\" hint-placeholder-val=\"{{ true }}\"><span role=\"timer\" aria-label=\"{{tmAria}}\" class=\"rj\" style=\"height:26px;box-sizing:border-box;padding:0 12px 0 10px;border-radius:13px;border:1px solid {{tmBd}};background:rgba(2,5,14,.6);display:flex;align-items:center;gap:6px;color:{{tmInk}};white-space:nowrap;animation:{{tmAnim}}\"><svg viewBox=\"0 0 12 12\" width=\"13\" height=\"13\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"6.6\" r=\"4.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"></circle><path d=\"M6 4.2V6.8L7.6 7.9M4.6 1H7.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"></path></svg><span style=\"font-size:17px;font-weight:700;line-height:1;letter-spacing:.04em\">{{tmTxt}}</span></span></sc-if><span class=\"rj\" role=\"img\" aria-label=\"{{roundAria}}\" style=\"height:26px;padding:0 12px;border-radius:13px;border:1px solid rgba(232,238,255,.35);background:rgba(2,5,14,.6);font-size:15px;font-weight:600;line-height:26px;letter-spacing:.08em;color:#C8D2F0;white-space:nowrap\">ROUND <span style=\"color:#FFD86B\">{{roundTxt}}</span></span></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:20px;top:50px;width:288px;height:6px;border-radius:3px;background:rgba(232,238,255,.16);overflow:hidden\">\n<div style=\"position:absolute;inset:0;background:#FFF3C4;transform-origin:left;transform:{{eS}};transition:transform .5s ease-out .35s\"></div>\n<div style=\"position:absolute;inset:0;background:{{enInk}};transform-origin:left;transform:{{eS}};transition:transform .15s steps(2,end)\"></div>\n</div>\n<span class=\"rj\" role=\"img\" aria-label=\"{{eAria}}\" style=\"position:absolute;right:16px;top:42px;text-align:right;font-size:22px;font-weight:700;line-height:1;color:#FFFFFF\">{{eTxt}}</span>\n<div style=\"position:absolute;left:20px;top:66px;display:flex;gap:6px;align-items:center\">\n<span class=\"rj\" style=\"height:20px;padding:0 8px;border:1px solid rgba(232,238,255,.35);background:rgba(2,5,14,.6);font-size:13px;font-weight:700;line-height:20px;color:#E8EEFF;white-space:nowrap\">表面確率 {{enP}}%</span>\n<sc-if value=\"{{isTop}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{tapTop}}\" aria-expanded=\"{{topOpen}}\" style=\"height:32px;margin:-6px 0;padding:6px 0;border:0;background:transparent;font:inherit;cursor:pointer;box-sizing:border-box\"><span style=\"display:block;height:20px;padding:0 8px;background:#3A0C16;border:1px solid #FF5068;box-sizing:border-box;font-size:11px;line-height:18px;color:#FFB4C0;white-space:nowrap\">トップ −10%</span></button></sc-if>\n\n</div>\n<sc-if value=\"{{hasTide}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" onClick=\"{{tapTide}}\" aria-expanded=\"{{tideOpen}}\" style=\"position:absolute;right:16px;top:86px;height:32px;padding:6px 0;border:0;background:transparent;font:inherit;cursor:pointer;box-sizing:border-box\"><span style=\"display:block;height:20px;padding:0 8px;background:#06263A;border:1px solid #00E5FF;box-sizing:border-box;font-size:11px;line-height:18px;color:#B8F6FF;white-space:nowrap\">{{tideTxt}}</span></button></sc-if>\n<div style=\"position:absolute;left:142px;top:304px;width:236px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:15px 3px\"><sc-for list=\"{{enSt}}\" as=\"st\" hint-placeholder-count=\"0\"><button type=\"button\" onClick=\"{{st.tap}}\" aria-label=\"{{st.aria}}\" aria-expanded=\"{{st.open}}\" style=\"height:44px;margin:-10px 0;padding:0 6px;border:0;background:transparent;color:inherit;font:inherit;display:flex;align-items:center;cursor:pointer\"><span class=\"chipDoku\"><span class=\"icD\" aria-hidden=\"true\" style=\"background-position:-24px 0\"></span><span class=\"px\" style=\"font-size:16px;line-height:1;color:#F4F7FF;padding:0 6px 0 3px\">{{st.n}}</span></span></button></sc-for></div>\n<div style=\"position:absolute;left:12px;top:636px;width:162px;display:flex;flex-wrap:wrap;gap:15px 3px\"><sc-for list=\"{{meSt}}\" as=\"st\" hint-placeholder-count=\"0\"><button type=\"button\" onClick=\"{{st.tap}}\" aria-label=\"{{st.aria}}\" aria-expanded=\"{{st.open}}\" style=\"height:44px;margin:-10px 0;padding:0 6px;border:0;background:transparent;color:inherit;font:inherit;display:flex;align-items:center;cursor:pointer\"><span class=\"chipDoku\"><span class=\"icD\" aria-hidden=\"true\" style=\"background-position:-24px 0\"></span><span class=\"px\" style=\"font-size:16px;line-height:1;color:#F4F7FF;padding:0 6px 0 3px\">{{st.n}}</span></span></button></sc-for></div>\n<sc-if value=\"{{hasTip}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" onClick=\"{{closeTip}}\" aria-live=\"polite\" style=\"position:absolute;left:20px;top:{{tip.top}};max-width:350px;box-sizing:border-box;padding:8px 12px;border:1px solid {{tip.ink}};background:#0A1328;color:#E8EEFF;font:inherit;text-align:left;display:flex;flex-direction:column;gap:4px;cursor:pointer\"><span style=\"font-size:13px;line-height:1.2;color:{{tip.ink}}\">{{tip.name}}</span><span style=\"font-size:12px;line-height:1.4;color:#C8D2F0\">{{tip.eff}}</span></button></sc-if>\n\n<div style=\"position:absolute;left:20px;top:706px;display:flex;align-items:center;gap:8px\">\n<span style=\"font-size:13px;line-height:1;letter-spacing:.12em;color:#C8D2F0\">あなた</span>\n<span class=\"rj\" style=\"height:20px;padding:0 8px;border:1px solid rgba(232,238,255,.35);background:rgba(2,5,14,.6);font-size:13px;font-weight:700;line-height:20px;color:#E8EEFF;white-space:nowrap\">表面確率 {{meP}}%</span>\n\n</div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:20px;top:734px;width:150px;height:6px;border-radius:3px;background:rgba(232,238,255,.16);overflow:hidden\">\n<div style=\"position:absolute;inset:0;background:#FFF3C4;transform-origin:left;transform:{{hpS}};transition:transform .5s ease-out .35s\"></div>\n<div style=\"position:absolute;inset:0;background:{{hpCol}};transform-origin:left;transform:{{hpS}};transition:transform .15s steps(2,end)\"></div>\n</div>\n<span class=\"rj\" role=\"img\" aria-label=\"{{hpAria}}\" style=\"position:absolute;left:20px;top:746px;font-size:26px;font-weight:700;line-height:1;color:#FFFFFF\">{{hpTxt}}<span style=\"font-size:15px;color:#8A9AC8\">/120</span></span>\n<button type=\"button\" onClick=\"{{toggleFast}}\" aria-pressed=\"{{fastOn}}\" style=\"position:absolute;left:90px;top:786px;height:44px;padding:0 14px;border:1px solid rgba(232,238,255,.35);border-radius:22px;background:{{fastBg}};color:{{fastInk}};font:inherit;font-size:13px;cursor:pointer\">早送り</button>\n<button type=\"button\" onClick=\"{{doQuit}}\" style=\"position:absolute;left:14px;top:786px;height:44px;padding:0 14px;border:1px solid rgba(232,238,255,.35);border-radius:22px;background:rgba(2,5,14,.6);color:#C8D2F0;font:inherit;font-size:13px;cursor:pointer;opacity:{{idleOp}}\">降参</button>\n\n<div style=\"position:absolute;left:278px;top:648px;width:100px;height:100px;opacity:{{engOp}}\">\n<svg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;transform-origin:50px 50px;animation:{{engPulse}}\"><polygon points=\"30.9,4.0 69.1,4.0 96.0,30.9 96.0,69.1 69.1,96.0 30.9,96.0 4.0,69.1 4.0,30.9\" fill=\"none\" stroke=\"#FFD86B\" stroke-width=\"2\"></polygon></svg>\n<svg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;transform-origin:50px 50px;animation:{{engSpin}}\"><polygon points=\"29.7,1.0 70.3,1.0 99.0,29.7 99.0,70.3 70.3,99.0 29.7,99.0 1.0,70.3 1.0,29.7\" fill=\"none\" stroke=\"rgba(255,216,107,.55)\" stroke-width=\"1\"></polygon><path d=\"M50 0V7M50 93V100M0 50H7M93 50H100\" stroke=\"#FFD86B\" stroke-width=\"2\"></path></svg>\n<button type=\"button\" onClick=\"{{go}}\" aria-label=\"ENGAGE\" style=\"position:absolute;left:8px;top:8px;width:84px;height:84px;border:0;padding:0;background:#FFD86B;clip-path:polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%);overflow:hidden;cursor:pointer\">\n<span aria-hidden=\"true\" style=\"position:absolute;left:3px;top:3px;width:78px;height:78px;background:#0A0A0C;clip-path:polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%)\"></span>\n<span class=\"rj\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:31px;width:84px;text-align:center;font-size:19px;font-weight:700;letter-spacing:.1em;text-indent:.1em;line-height:1;color:#FFD86B\">ENGAGE</span>\n</button>\n</div>\n\n<sc-if value=\"{{hasBanner}}\" hint-placeholder-val=\"{{ false }}\"><div aria-live=\"polite\" style=\"position:absolute;left:0;top:392px;width:390px;height:52px;background:rgba(2,5,14,.82);border-top:1px solid {{bannerInk}};border-bottom:1px solid {{bannerInk}};display:flex;align-items:center;justify-content:center;gap:12px;animation:{{bannerAnim}};pointer-events:none\">\n<span class=\"px\" style=\"font-size:10px;letter-spacing:.12em;color:{{bannerInk}}\">{{bannerEn}}</span>\n<span style=\"font-size:16px;color:#E8EEFF\">{{bannerTxt}}</span>\n</div></sc-if>\n\n<sc-if value=\"{{menuOpen}}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"dialog\" aria-label=\"{{sheetTitle}}\" style=\"position:absolute;left:0;right:0;bottom:0;height:204px;box-sizing:border-box;border-top:1.5px solid #E6B65C;background:#0A1328;padding:10px 16px 16px;display:flex;flex-direction:column;gap:10px;animation:{{sheetAnim}}\">\n<div style=\"display:flex;align-items:center;justify-content:space-between;height:36px\">\n<span style=\"font-size:13px;color:#A9B6DC\">{{sheetTitle}}</span>\n<button type=\"button\" onClick=\"{{closeMenu}}\" aria-label=\"閉じる\" style=\"width:44px;height:36px;border:0;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 3L13 13M13 3L3 13\" stroke=\"#E8EEFF\" stroke-width=\"1.6\" fill=\"none\"></path></svg></button>\n</div>\n<div style=\"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px\">\n<sc-for list=\"{{menu}}\" as=\"m\" hint-placeholder-count=\"4\"><button type=\"button\" onClick=\"{{m.pick}}\" aria-pressed=\"{{m.on}}\" style=\"height:66px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0 4px;border:1.5px solid {{m.bd}};background:{{m.bg}};color:#E8EEFF;font:inherit;font-size:11px;cursor:pointer;min-width:0\">\n<img class=\"pix\" src=\"{{m.src}}\" alt=\"\" style=\"width:39px;height:39px\">\n<span style=\"white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%\">{{m.short}}</span>\n</button></sc-for>\n</div>\n<div style=\"display:flex;flex-direction:column;gap:4px;border-top:1px solid #1C2C58;padding-top:10px\">\n<span style=\"font-size:15px;line-height:1.2\">{{det.name}}</span>\n<span style=\"font-size:12px;line-height:1.4;color:#C8D2F0\">{{det.eff}}</span>\n</div>\n</div>\n</sc-if>\n\n<sc-if value=\"{{endOpen}}\" hint-placeholder-val=\"{{ false }}\"><a ref=\"{{endRef}}\" style=\"position:absolute;left:0;top:384px;width:390px;height:68px;box-sizing:border-box;background:rgba(2,5,14,.9);border-top:1px solid {{endInk}};border-bottom:1px solid {{endInk}};text-decoration:none;display:flex;align-items:center;justify-content:center;gap:14px\"><span class=\"px\" style=\"font-size:16px;letter-spacing:.1em;color:{{endInk}}\">{{endEn}}</span><span style=\"font-size:15px;color:#E8EEFF\">結果へ ▶</span></a></sc-if>\n</div>",
    css: "body{margin:0}\n@keyframes tmBlink{50%{opacity:.4}}\n.px{font-family:'Press Start 2P',monospace}\n.pix{image-rendering:pixelated;display:block}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\n@keyframes mochi{0%{transform:translateX(0)}12.5%{transform:translateX(-1596px)}25%{transform:translateX(-228px)}37.5%{transform:translateX(-1824px)}50%{transform:translateX(-456px)}62.5%{transform:translateX(-1596px)}75%{transform:translateX(-684px)}87.5%{transform:translateX(-1824px)}100%{transform:translateX(0)}}\n@keyframes bigPose{0%{transform:translateX(-912px)}20%{transform:translateX(-1368px)}50%{transform:translateX(-1140px)}80%{transform:translateX(-1824px)}100%{transform:translateX(0)}}\n@keyframes hurtPose{0%{transform:translateX(-1368px)}30%{transform:translateX(-912px)}60%{transform:translateX(-1596px)}100%{transform:translateX(0)}}\n@keyframes lungeMe{0%{transform:translate(0,0)}35%{transform:translate(0,8px)}70%{transform:translate(120px,-130px)}100%{transform:translate(0,0)}}\n@keyframes lungeEn{0%{transform:translate(0,0)}35%{transform:translate(0,-8px)}70%{transform:translate(-120px,130px)}100%{transform:translate(0,0)}}\n@keyframes hurtMove{0%{transform:translateX(0)}20%{transform:translateX(-14px)}60%{transform:translateX(-6px)}100%{transform:translateX(0)}}\n@keyframes hurtMoveE{0%{transform:translateX(0)}20%{transform:translateX(14px)}60%{transform:translateX(6px)}100%{transform:translateX(0)}}\n@keyframes wshake{0%{transform:translate(0,0)}25%{transform:translate(-5px,3px)}50%{transform:translate(4px,-3px)}75%{transform:translate(-2px,2px)}100%{transform:translate(0,0)}}\n@keyframes cspinS{0%{transform:translateX(0)}8.33%{transform:translateX(-20px)}16.66%{transform:translateX(-40px)}25%{transform:translateX(-60px)}33.33%{transform:translateX(-80px)}41.66%{transform:translateX(-100px)}50%{transform:translateX(-120px)}58.33%{transform:translateX(-100px)}66.66%{transform:translateX(-80px)}75%{transform:translateX(-60px)}83.33%{transform:translateX(-40px)}91.66%{transform:translateX(-20px)}100%{transform:translateX(0)}}\n@keyframes cspinM{0%{transform:translateX(0)}8.33%{transform:translateX(-14px)}16.66%{transform:translateX(-28px)}25%{transform:translateX(-42px)}33.33%{transform:translateX(-56px)}41.66%{transform:translateX(-70px)}50%{transform:translateX(-84px)}58.33%{transform:translateX(-70px)}66.66%{transform:translateX(-56px)}75%{transform:translateX(-42px)}83.33%{transform:translateX(-28px)}91.66%{transform:translateX(-14px)}100%{transform:translateX(0)}}\n@keyframes fxrun{from{transform:translateX(0)}to{transform:translateX(-100%)}}\n@keyframes flashWK{0%,50%{filter:brightness(0) invert(1)}25%,75%{filter:brightness(0)}100%{filter:none}}\n.icD{display:block;width:24px;height:24px;flex:none;background-image:url(/tree/newyear/duel/debuff.png);background-size:192px 24px;background-repeat:no-repeat;image-rendering:pixelated}\n.chipDoku{display:flex;align-items:center;height:24px;background:#0A1328;box-shadow:0 -3px 0 0 #C77DFF,0 3px 0 0 #C77DFF,-3px 0 0 0 #C77DFF,3px 0 0 0 #C77DFF,0 -6px 0 0 #02050E,0 6px 0 0 #02050E,-6px 0 0 0 #02050E,6px 0 0 0 #02050E,-3px -3px 0 0 #02050E,3px -3px 0 0 #02050E,-3px 3px 0 0 #02050E,3px 3px 0 0 #02050E,0 12px 0 0 rgba(2,5,14,.55)}\n@keyframes tideDown{0%,15%{transform:translateY(0)}100%{transform:translateY(300px)}}\n@keyframes tideDownB{0%,15%{transform:translateY(0)}100%{transform:translateY(240px)}}\n@keyframes tideR{from{transform:translateX(0)}to{transform:translateX(72px)}}\n@keyframes tideL{from{transform:translateX(0)}to{transform:translateX(-72px)}}\n@keyframes sprayOn{0%{opacity:1}99%{opacity:1}100%{opacity:0}}\n@keyframes cland{0%{transform:translateY(-10px)}60%{transform:translateY(2px)}100%{transform:translateY(0)}}\n@keyframes pop{0%{transform:translateY(12px) scale(.6);opacity:1}20%{transform:translateY(-6px) scale(1.15);opacity:1}75%{transform:translateY(-6px) scale(1);opacity:1}100%{transform:translateY(-22px) scale(1);opacity:0}}\n@keyframes sheetIn{from{transform:translateY(100%)}to{transform:translateY(0)}}\n@keyframes bannerIn{0%{transform:translateX(-390px)}18%{transform:translateX(0)}82%{transform:translateX(0)}100%{transform:translateX(390px)}}\n@keyframes engSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}\n@keyframes engPulse{0%{transform:scale(.92);opacity:.8}70%{transform:scale(1.28);opacity:0}100%{transform:scale(1.28);opacity:0}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  componentDidMount() {
    this.t0 = Date.now(); this.tmIv = setInterval(() => this.tmTick(), 250);
    this.W = new Set(); this.pid = 0;
    try { this.rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { this.rm = false; }
    this.init(); this.setState({ ready: 1 });
  }
  componentWillUnmount() { clearInterval(this.tmIv); if (this.W) this.W.forEach((o) => clearTimeout(o.t)); }
  init() {
    this.hp = { me: 120, en: 120 }; this.poison = { me: 0, en: 0 }; this.round = 1; this.CS = {}; this.PW = {}; this.busy = false; this.done = null; this.pickEn();
  }
  // 相手の枠 2 つ（12-14 15:20: 攻撃・防御に好きに使える）。見本 = HP が多いうちは半々でスキル 2 回・減ったら攻撃＋防御
  pickEn() { this.EK = this.hp.en > 60 && Math.random() < 0.5 ? ['fang', 'tackle'] : ['fang', 'guard']; }
  // 見本の相手（12-12 15:27 表の上限 90%）。一騎打ち = 青嵐（トップ）の かいと（化学 100% → 90、トップ −10 で 80）／模擬戦 = 同じ紅潮丸の なぎ（80）
  FOE() {
    return this.props.mode === '模擬戦'
      ? { name: 'なぎ', team: '紅潮丸', c: '#FF5068', g: 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z', p: 80, top: false }
      : { name: 'かいと', team: '青嵐', c: '#4F8BFF', g: 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z', p: 80, top: true };
  }
  ME_P() { return 82; }
  // 12-12 15:37 先生: 9 ラウンド目から潮が満ちる = 防御のコインの表 −5% ずつ（両方）。甲も増えない（試算 t_tide3.py の潮甲2）
  tide() { return 5 * Math.max(0, this.round - 8); }
  SK() {
    return {
      tackle: { name: '体当たり', c: [2, 2], src: '/tree/newyear/duel/sk_tackle.png', eff: 'コイン 2 枚（威力 2・2）で攻撃します。ほかの効果はありません。' },
      fang: { name: '毒牙', c: [2, 2], src: '/tree/newyear/duel/sk_fang.png', eff: 'コイン 2 枚（威力 2・2）で攻撃します。当たったコイン 1 枚ごとに、相手に毒を 1 つ付けます。毒は 4 つまで重なり、ラウンドの終わりに 1 つにつき 5 ダメージを与えたあと、1 つ減ります。' },
      chain: { name: 'チェインライトニング', c: [1, 1, 1, 1], src: '/tree/newyear/duel/sk_chain.png', eff: 'コイン 4 枚（威力 1・1・1・1）で攻撃します。コインは 1 枚目から順に見て、裏が出たら、そのあとのコインは表でも当たりません。' },
      guard: { name: '防御', c: [0], guard: true, src: '/tree/newyear/duel/sk_guard.png', eff: '相手のスキルを 1 つ防ぎます。枠 1 の防御は相手の 1 つ目のスキルを、枠 2 の防御は 2 つ目のスキルを受け持ち、防御のコインが表なら、そのスキルのダメージを受けません。枠を 2 つとも防御にして 2 枚とも表だったときは、相手に 2.5 の反撃をします。' }
    };
  }
  keys(side) { const s = this.state || {}; return side === 'me' ? [s.s1 || 'fang', s.s2 || 'guard'] : (this.EK || ['fang', 'guard']); }
  wait(ms) {
    if (this.rm) return Promise.resolve();
    if (this.fast) ms = Math.round(ms * 0.2);
    return new Promise((r) => { const o = { r }; o.t = setTimeout(() => { this.W.delete(o); r(); }, ms); this.W.add(o); });
  }
  anim(field, val) {
    const o = {}; o[field] = 'none'; this.setState(o);
    if (this.rm) return;
    setTimeout(() => { const p = {}; p[field] = val; this.setState(p); }, 20);
  }
  pop(t, x, y, col, size) {
    if (this.rm) return;
    const id = ++this.pid;
    this.setState({ pops: (this.state.pops || []).concat([{ id, t, st: 'left:' + x + 'px;top:' + y + 'px;color:' + col + ';font-size:' + Math.round(size * 1.5) + 'px' }]) });
    setTimeout(() => this.setState({ pops: (this.state.pops || []).filter((p) => p.id !== id) }), 900);
  }
  // エフェクト = 12-14 の試作 14c で OK の絵（vfx_codex_1214・60×60 × 6 コマ・バスピスの上は 3 倍）。d = 1 回の秒数
  FXD() { return { tackle: { src: '/tree/newyear/duel/fx_tackle.png', n: 60, F: 6, d: 0.54, k: 3 }, fang: { src: '/tree/newyear/duel/fx_fang.png', n: 60, F: 6, d: 0.6, k: 3 }, zap: { src: '/tree/newyear/duel/fx_zap.png', n: 60, F: 6, d: 0.48, k: 3 }, guard: { src: '/tree/newyear/duel/fx_guard.png', n: 60, F: 6, d: 0.8, k: 3 } }; }
  fx(kind, cx, cy, flip) {
    if (this.rm) return;
    const D = this.FXD()[kind], w = D.n * D.k, id = ++this.pid;
    const e = { id, src: D.src, l: Math.round(cx - w / 2) + 'px', t: Math.round(cy - w / 2) + 'px', w: w + 'px', sw: (w * D.F) + 'px', tf: flip ? 'scaleX(-1)' : 'none', anim: 'fxrun ' + D.d + 's steps(' + D.F + ',end) forwards' };
    this.FXL = (this.FXL || []).concat([e]); this.setState({ fxs: this.FXL });
    setTimeout(() => { this.FXL = (this.FXL || []).filter((x) => x.id !== id); this.setState({ fxs: this.FXL }); }, D.d * 1000 + 80);
  }
  push() {
    const cs = {}, pw = {};
    Object.keys(this.CS).forEach((k) => { cs[k] = this.CS[k].map((c) => Object.assign({}, c)); });
    Object.keys(this.PW).forEach((k) => { pw[k] = this.PW[k]; });
    this.setState({ cs, pw });
  }
  flip(p) {
    const r = this.props.result;
    if (r === '勝ちで終わる') return this.side === 'me' ? Math.random() < 0.95 : Math.random() < 0.35;
    if (r === '負けで終わる') return this.side === 'me' ? Math.random() < 0.35 : Math.random() < 0.95;
    return Math.random() < p / 100;
  }
  async banner(side) {
    const f = this.FOE();
    this.setState({ banner: side === 'me' ? { en: 'YOUR TURN', t: 'あなたの番', c: '#FFD86B' } : { en: 'ENEMY TURN', t: f.name + ' の番', c: f.c } });
    this.anim('bannerAnim', 'bannerIn .9s ease-in-out forwards');
    await this.wait(950);
    this.setState({ banner: null });
  }
  // 1 つの番: スキルを 1 つずつ（コイン → そのスキルへの相手の防御 1 枚 → 当たり）。n つ目の防御が n つ目のスキルを防ぐ。2 つとも表なら反撃 20
  async turn(side) {
    const foe = side === 'me' ? 'en' : 'me', SK = this.SK(), f = this.FOE();
    const myP = side === 'me' ? this.ME_P() : f.p, foeP = side === 'me' ? f.p : this.ME_P();
    const tx = side === 'me' ? 254 : 122, ty = side === 'me' ? 212 : 532;
    await this.banner(side);
    const ks = this.keys(side), gids = [];
    this.keys(foe).forEach((k, i) => { if (k === 'guard') gids.push(foe + (i + 1)); });
    let an = 0, heads = 0, ko = false;
    for (let no = 1; no <= 2 && !ko; no++) {
      const key = ks[no - 1], sk = SK[key];
      if (sk.guard) continue;
      const id = side + no, g = an++;
      // ① このスキルのコイン
      this.CS[id] = sk.c.map((p) => ({ p, st: 'spin' })); this.push(); this.setState({ act: id, enShown: side === 'en' ? true : !!(this.state || {}).enShown });
      await this.wait(560);
      this.PW[id] = 0;
      let cum = 0, broken = false;
      const hits = [];
      for (let i = 0; i < sk.c.length; i++) {
        this.side = side;
        const ok = this.flip(myP), hit = ok && !broken;
        if (!ok && key === 'chain') broken = true;
        if (hit) { cum += sk.c[i]; hits.push(cum * 4); }
        this.CS[id][i].st = ok ? 'h' : 't'; this.PW[id] = cum; this.push();
        this.anim('cl' + id + '_' + i, 'cland .3s ease-out');
        await this.wait(260);
      }
      await this.wait(160);
      // ② このスキルへの相手の防御（あれば 1 枚）
      let blocked = false;
      if (hits.length && g < gids.length) {
        const gid = gids[g];
        this.CS[gid] = [{ p: 0, st: 'spin' }]; this.push(); this.setState({ act: gid, enG: foe === 'en' ? true : !!(this.state || {}).enG });
        await this.wait(560);
        this.side = foe;
        blocked = this.flip(Math.max(0, foeP - this.tide()));
        this.CS[gid][0].st = blocked ? 'h' : 't'; this.push(); this.anim('cl' + gid + '_0', 'cland .3s ease-out');
        if (blocked) heads++;
        await this.wait(360);
        this.setState({ act: id });
      }
      // ③ 当たり
      if (!hits.length) { this.pop('0', tx - 4, ty - 22, '#8A9AC8', 14); await this.wait(600); }
      else {
        this.anim(side === 'me' ? 'pMove' : 'eMove', (side === 'me' ? 'lungeMe' : 'lungeEn') + ' .6s ease-in');
        if (side === 'me') this.anim('pPose', 'bigPose .6s step-end'); else this.anim('ePose', 'bigPose .6s step-end');
        await this.wait(420);
        if (blocked) {
          if (side === 'me') this.fx('guard', 168, 215, true); else this.fx('guard', 208, 537);
          this.pop('防いだ', tx - 40, ty - 36, '#B8F6FF', 12);
          await this.wait(800);
        } else {
          for (let j = 0; j < hits.length; j++) {
            const jx = Math.round(Math.random() * 30 - 15), jy = Math.round(Math.random() * 24 - 12);
            this.fx(key === 'chain' ? 'zap' : key === 'fang' ? 'fang' : 'tackle', tx + jx, ty + jy);
            if (foe === 'me') { this.anim('pFlash', 'flashWK .28s step-end'); this.anim('pPose', 'hurtPose .4s step-end'); this.anim('pMove', 'hurtMove .4s ease-out'); this.anim('wAnim', 'wshake .3s steps(4,end)'); }
            else { this.anim('eFlash', 'flashWK .28s step-end'); this.anim('ePose', 'hurtPose .4s step-end'); this.anim('eMove', 'hurtMoveE .4s ease-out'); }
            this.hp[foe] = Math.max(0, this.hp[foe] - hits[j]);
            if (key === 'fang') this.poison[foe] = Math.min(4, this.poison[foe] + 1);
            this.setState({ hp: Object.assign({}, this.hp), poison: Object.assign({}, this.poison) });
            this.pop(String(hits[j]), tx - 40 + Math.round(Math.random() * 60), ty - 40, foe === 'me' ? '#FF5068' : '#FFF3C4', 16);
            await this.wait(200);
          }
          await this.wait(560);
        }
      }
      this.setState({ act: 0, pPose: 'none', ePose: 'none', pMove: 'none', eMove: 'none' });
      ko = this.hp[foe] <= 0;
      if (!ko && no === 1) await this.wait(300);
    }
    if (!ko && gids.length === 2 && heads === 2) {
      const ax = side === 'me' ? 122 : 254, ay = side === 'me' ? 532 : 212;
      this.hp[side] = Math.max(0, this.hp[side] - 20); this.setState({ hp: Object.assign({}, this.hp) });
      this.pop('反撃 20', ax - 52, ay - 40, side === 'me' ? '#FF5068' : '#FFF3C4', 14);
      await this.wait(500);
      if (this.hp[side] <= 0) return true;
    }
    return ko;
  }
  async run() {
    if (this.busy || this.done) return;
    this.busy = true; this.setState({ busy: true, menuOpen: false, open: 0 });
    const first = this.round % 2 === 1 ? 'me' : 'en', order = first === 'me' ? ['me', 'en'] : ['en', 'me'];
    // 9 ラウンド目から、ラウンドの始めに潮が引く絵（試作 14c の tide・2.4 秒）
    if (this.round >= 9 && !this.rm) { this.setState({ tideOn: true }); await this.wait(2500); this.setState({ tideOn: false }); }
    let ko = false;
    for (const s of order) { ko = await this.turn(s); if (ko) break; }
    if (!ko) {
      for (const s of ['en', 'me']) {
        if (this.poison[s] > 0) {
          const d = this.poison[s] * 5; this.hp[s] = Math.max(0, this.hp[s] - d);
          this.setState({ hp: Object.assign({}, this.hp) });
          this.pop(String(d), s === 'en' ? 300 : 120, s === 'en' ? 150 : 470, '#C77DFF', 14);
          await this.wait(500);
        }
      }
    }
    let end = null;
    if (this.hp.en <= 0) end = 'win'; else if (this.hp.me <= 0) end = 'lose';
    this.CS = {}; this.PW = {};
    if (!end) { this.round++; this.pickEn(); this.setState({ round: this.round, cs: {}, pw: {}, enShown: false, enG: false }); }
    this.busy = false;
    if (end) { this.done = end; this.setState({ done: end, endRound: this.round }); this.toResult(); }
    this.setState({ busy: false });
  }
  // 終わったら結果の画面へそのまま移る（下の帯のリンクを自動で押す。編集中は移らないので、帯を押せば移る）
  /* 行動を選ぶ時間（12-18 先生: 60 秒・過ぎたら戦闘を終える）。選んでいるあいだだけ数え、ENGAGE のあとは数え直す。Tweaks の秒数で早く見られる */
  tmTick() {
    if (this.props.still) { this.t0 = Date.now(); return; }  // 説明のムービーでは時間切れにしない
    if (this.busy || this.done) { this.t0 = Date.now(); if ((this.state || {}).tl != null) this.setState({ tl: null }); return; }
    const lim = Math.max(5, Number(this.props.limit) || 60), left = Math.max(0, lim - Math.floor((Date.now() - this.t0) / 1000));
    if (left !== (this.state || {}).tl) this.setState({ tl: left });
    if (left <= 0) { this.done = 'lose'; this.setState({ done: 'lose', timeUp: true, endRound: this.round, menuOpen: false, open: 0 }); this.toResult(); }
  }
  toResult() {
    if (this.endT) clearTimeout(this.endT);
    this.endT = setTimeout(() => { try { if (this.endA && this.endA.click) this.endA.click(); } catch (e) {} }, this.rm ? 200 : 900);
  }
  renderVals() {
    const s = this.state || {}, SK = this.SK(), f = this.FOE(), mode = this.props.mode || '一騎打ち', mock = mode === '模擬戦';
    const tl = s.tl != null ? s.tl : Math.max(5, Number(this.props.limit) || 60);
    const s1 = s.s1 || 'fang', s2 = s.s2 || 'guard';
    const busy = !!s.busy, open = s.open || 0, act = s.act || 0, round = s.round || 1;
    const hp = s.hp || { me: 120, en: 120 }, poison = s.poison || { me: 0, en: 0 };
    const cs = s.cs || {}, pw = s.pw || {};
    const coinV = (st, i, land) => {
      const spin = st === 'spin' && !this.rm;
      return { alt: st === 'h' ? '表' : st === 't' ? '裏' : st === 'spin' ? '回っている' : 'コイン', tf: spin ? 'none' : (st === 't' ? 'translateX(-120px)' : 'translateX(0)'), spin: spin ? 'cspinS .24s step-end ' + (-0.07 * i).toFixed(2) + 's infinite' : 'none', land: land || 'none', op: st === 'idle' ? '0.6' : '1' };
    };
    const coinS = (st, i, land) => { const v = coinV(st, i, land); if (v.tf === 'translateX(-120px)') v.tf = 'translateX(-84px)'; if (v.spin !== 'none') v.spin = v.spin.replace('cspinS', 'cspinM'); return v; };
    const FR = { gold: '/tree/newyear/duel/fr_gold.png', steel: '/tree/newyear/duel/fr_steel.png', cyan: '/tree/newyear/duel/fr_cyan.png' };
    const shortOf = (n) => (n.length > 6 ? 'チェイン' : n);
    const mk = (no, key) => {
      const sk = SK[key], id = 'me' + no, live = pw[id] != null, sum = sk.c.reduce((a, b) => a + b, 0);
      const list = cs[id] || sk.c.map((p) => ({ p, st: 'idle' }));
      return {
        no: String(no), ink: no === 1 ? '#FFD86B' : '#A9B6DC', l: no === 1 ? '265px' : '177px', t: no === 1 ? '495px' : '647px', short: shortOf(sk.name), hasPow: !sk.guard,
        src: sk.src, aria: '枠 ' + no + '・' + sk.name + '（押して選ぶ）', open: open === no ? 'true' : 'false',
        frame: (open === no || act === id) ? FR.cyan : no === 1 ? FR.gold : FR.steel,
        pow: sk.guard ? '' : String(live ? pw[id] : sum), numInk: live ? '#FFF3C4' : '#8A9AC8', numGlow: live ? '0 0 10px rgba(255,216,107,.6)' : 'none',
        coins: list.map((c, i) => Object.assign(coinV(c.st, i, s['cl' + id + '_' + i]), { sz: '20px', iw: '140px' })),
        tap: () => { if (this.busy || this.done) return; this.setState({ open: open === no ? 0 : no, menuOpen: open !== no, tip: null }); }
      };
    };
    const ek = this.keys('en');
    const eslots = ek.map((key, i) => {
      const sk = SK[key], id = 'en' + (i + 1), live = pw[id] != null, vis = !!s.enShown || (sk.guard && !!s.enG && !!cs[id]), list = cs[id] || sk.c.map((p) => ({ p, st: 'idle' }));
      return {
        l: '14px', t: i === 0 ? '96px' : '196px', name: vis ? sk.name : 'まだ見えない行動', short: vis ? shortOf(sk.name) : '？', src: vis ? sk.src : '', hidden: !vis, shown: vis, hasPow: vis && !sk.guard,
        pow: sk.guard ? '' : String(live ? pw[id] : sk.c.reduce((a, b) => a + b, 0)), numInk: live ? '#FFF3C4' : '#8A9AC8',
        frame: act === id ? FR.cyan : FR.steel, ink: act === id ? '#00E5FF' : f.c,
        coins: vis ? list.map((c, j) => coinS(c.st, j, s['cl' + id + '_' + j])) : []
      };
    });
    const cur = open === 2 ? s2 : s1;
    const det = { name: SK[cur].name, eff: SK[cur].eff };
    const menu = Object.keys(SK).map((k) => ({
      short: shortOf(SK[k].name), src: SK[k].src, on: k === cur ? 'true' : 'false', bd: k === cur ? '#E6B65C' : '#1C2C58', bg: k === cur ? '#0C1B3A' : '#050B1C',
      pick: () => { if (this.busy) return; const o = { cs: {}, pw: {} }; o[open === 2 ? 's2' : 's1'] = k; this.CS = {}; this.PW = {}; this.setState(o); }
    }));
    // バフ・デバフのチップ: 押すと効果が出る（もう一度押すか、出た札を押すと閉じる）
    const tipKey = s.done ? null : (s.tip || null);
    const setTip = (k) => this.setState({ tip: tipKey === k ? null : k });
    const TIPS = {
      'psn-en': { top: '338px', ink: '#C77DFF', name: '毒 ' + poison.en, eff: 'ラウンドの終わりに、毒 1 つにつき 5 ダメージを受けます（いま ' + poison.en * 5 + '）。ダメージのあと、毒は 1 つ減ります。毒は 4 つまで重なります。' },
      'psn-me': { top: '572px', ink: '#C77DFF', name: '毒 ' + poison.me, eff: 'ラウンドの終わりに、毒 1 つにつき 5 ダメージを受けます（いま ' + poison.me * 5 + '）。ダメージのあと、毒は 1 つ減ります。毒は 4 つまで重なります。' },
      top: { top: '92px', ink: '#FF5068', name: 'トップ −10%', eff: 'いま 1 位のチームの子は、一騎打ちで表面確率が 10% 下がります。模擬戦では下がりません。' },
      tide: { top: '120px', ink: '#00E5FF', name: '潮', eff: '9 ラウンド目から、ラウンドが進むたびに、両方の防御のコインの表面確率が 5% ずつ下がります。9 ラウンド目からは甲も増えません。' }
    };
    const tip = tipKey ? TIPS[tipKey] : null;
    const chip = (side, n) => ({ n: String(n), aria: '毒 ' + n + '（押すと効果）', open: tipKey === 'psn-' + side ? 'true' : 'false', tap: () => setTip('psn-' + side) });
    // 結果
    const done = s.done || null, win = done === 'win';
    const banner = s.banner;
    return {
      enName: f.name, enTeam: f.team, enInk: f.c, enGlyph: f.g, enP: String(f.p), meP: String(this.ME_P()), isTop: f.top && !mock,
      eTxt: String(hp.en), eAria: f.name + ' の HP ' + hp.en + ' / 120', eS: 'scaleX(' + (hp.en / 120).toFixed(4) + ')',
      hpTxt: String(hp.me), hpAria: 'あなたの HP ' + hp.me + ' / 120', hpS: 'scaleX(' + (hp.me / 120).toFixed(4) + ')', hpCol: hp.me > 60 ? '#3DDC97' : hp.me > 24 ? '#FFD86B' : '#FF5068',
      roundAria: 'ラウンド ' + round, roundTxt: String(round),
      hasTide: round >= 9, tideTxt: '潮 · 防御 −' + (5 * Math.max(0, round - 8)) + '%',
      fastOn: s.fast ? 'true' : 'false', fastBg: s.fast ? '#FFD86B' : 'rgba(2,5,14,.6)', fastInk: s.fast ? '#2A1A00' : '#C8D2F0',
      toggleFast: () => { this.fast = !this.fast; this.setState({ fast: this.fast }); },
      enSt: poison.en > 0 ? [chip('en', poison.en)] : [], meSt: poison.me > 0 ? [chip('me', poison.me)] : [],
      hasTip: !!tip && !done, tip: tip || { top: '0px', ink: '#C77DFF', name: '', eff: '' },
      tapTop: () => setTip('top'), topOpen: tipKey === 'top' ? 'true' : 'false', tapTide: () => setTip('tide'), tideOpen: tipKey === 'tide' ? 'true' : 'false',
      closeTip: () => this.setState({ tip: null }),
      slots: [mk(1, s1), mk(2, s2)], eslots, menu, det, menuOpen: !!s.menuOpen && !busy && !done, sheetTitle: '枠 ' + (open || 1) + ' の行動（スキルか防御）',
      closeMenu: () => this.setState({ open: 0, menuOpen: false }),
      sheetAnim: this.rm ? 'none' : 'sheetIn .22s ease-out',
      tmOn: !busy && !s.done, tmTxt: Math.floor(tl / 60) + ':' + String(tl % 60).padStart(2, '0'), tmAria: '行動を選ぶ残り時間 ' + tl + ' 秒', tmInk: tl <= 10 ? '#FF5068' : '#FFD86B', tmBd: tl <= 10 ? '#FF5068' : 'rgba(232,238,255,.35)', tmAnim: tl <= 10 && !this.rm ? 'tmBlink 1s steps(2,end) infinite' : 'none',
      engOp: busy || done ? '0.3' : '1', engSpin: (this.rm || busy) ? 'none' : 'engSpin 14s linear infinite', engPulse: (this.rm || busy) ? 'none' : 'engPulse 1.8s ease-out infinite', idleOp: busy ? '0.35' : '1',
      hasBanner: !!banner, bannerEn: banner ? banner.en : '', bannerTxt: banner ? banner.t : '', bannerInk: banner ? banner.c : '#FFD86B', bannerAnim: s.bannerAnim || 'none',
      pops: s.pops || [], fxs: s.fxs || [],
      pPose: s.pPose && s.pPose !== 'none' ? s.pPose : (this.rm ? 'none' : 'mochi 1.8s step-end infinite'),
      ePose: s.ePose && s.ePose !== 'none' ? s.ePose : (this.rm ? 'none' : 'mochi 2.1s step-end -0.6s infinite'),
      pMove: s.pMove || 'none', eMove: s.eMove || 'none', pFlash: s.pFlash || 'none', eFlash: s.eFlash || 'none', wAnim: s.wAnim || 'none',
      tideOn: !!s.tideOn, tideTiles: [0, 180, 360, 540, 720].map((x) => ({ x: x + 'px' })), tideSprays: [{ x: '20px', d: '.56s' }, { x: '190px', d: '.7s' }, { x: '290px', d: '.5s' }],
      endOpen: !!done, endRef: this.endRefFn || (this.endRefFn = (el) => { this.endA = el; }), endEn: win ? 'WIN' : s.timeUp ? 'TIME OVER' : 'LOSE', endInk: win ? '#FFD86B' : '#A9B6DC',
      endHref: mock ? (win ? 'I08_ikki_practice.dc.html' : 'I08b_ikki_practice_lose.dc.html') : win ? 'I06_ikki_win.dc.html' : 'I07_ikki_lose.dc.html',
      go: () => this.run(),
      doQuit: () => { if (this.busy || this.done) return; this.done = 'lose'; this.setState({ done: 'lose', endRound: this.round }); this.toResult(); },
      doReset: () => { if (this.busy) return; this.init(); this.setState({ hp: { me: 120, en: 120 }, poison: { me: 0, en: 0 }, round: 1, cs: {}, pw: {}, open: 0, menuOpen: false, done: null, timeUp: false, banner: null, enShown: false, enG: false, tip: null }); }
    };
  }
}
      return Component;
    },
  },
  "I06_ikki_win": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0B2A4C 0%,#06142C 40%,#040B1A 100%);color:#EAF6FF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:16px;right:14px;top:14px;display:flex;align-items:center;gap:10px\">\n<span style=\"flex:1;min-width:0;height:16px;display:flex;align-items:center;gap:8px;white-space:nowrap\"><span class=\"arc\" style=\"font-size:9px;line-height:16px;color:#EAF6FF\">RULE THE WAVES</span><span class=\"dot\" style=\"font-size:13px;line-height:16px;color:#9FC3DA\">{{b.crumb}}</span></span>\n<a class=\"px2\" aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;padding:2px;box-sizing:border-box;background:#3D74B8;display:block\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z\" fill=\"#EAF6FF\"></path></svg></span></a>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;top:66px;bottom:94px;overflow:auto;padding:4px 16px 16px;display:flex;flex-direction:column;gap:12px\">\n<div class=\"px box\" style=\"background:{{b.frame}}\"><div class=\"px\" style=\"padding:18px 16px 20px;display:flex;flex-direction:column;gap:14px\">\n<span class=\"dot\" style=\"font-size:13px;line-height:1;color:#9FC3DA\">{{b.who}}</span>\n<span class=\"arc chrome\" style=\"font-size:40px;line-height:1;background-image:{{b.bigC}}\">{{b.big}}</span>\n<span class=\"dot\" style=\"font-size:16px;line-height:1;color:#FFFFFF\">{{b.msg}}</span>\n</div></div>\n\n<sc-if value=\"{{hasMap}}\" hint-placeholder-val=\"{{ true }}\"><div class=\"px2 box\"><div class=\"px2\" style=\"padding:12px 14px;display:flex;justify-content:center\">\n<svg viewBox=\"0 0 150 118\" width=\"225\" height=\"177\" role=\"img\" aria-label=\"{{mapAria}}\">\n<sc-for list=\"{{hex}}\" as=\"h\" hint-placeholder-count=\"7\"><path d=\"{{h.d}}\" fill=\"{{h.f}}\" stroke=\"{{h.s}}\" stroke-width=\"{{h.w}}\" stroke-linejoin=\"round\"></path></sc-for>\n<sc-for list=\"{{hex}}\" as=\"h\" hint-placeholder-count=\"7\"><text x=\"{{h.x}}\" y=\"{{h.y}}\" text-anchor=\"middle\" font-size=\"9\" fill=\"#FFFFFF\" font-family=\"DotGothic16, sans-serif\">{{h.t}}</text></sc-for>\n</svg>\n</div></div></sc-if>\n\n<div class=\"px2 box\"><div class=\"px2\" style=\"padding:2px 14px;display:flex;flex-direction:column\">\n<sc-for list=\"{{rows}}\" as=\"r\" hint-placeholder-count=\"3\"><div style=\"display:flex;align-items:center;gap:8px;height:42px;border-top:{{r.bd}}\">\n<span class=\"dot\" style=\"font-size:13px;color:#EAF6FF;white-space:nowrap\">{{r.k}}</span>\n<span style=\"margin-left:auto;display:flex;align-items:baseline;gap:6px;white-space:nowrap\"><span class=\"dot\" style=\"font-size:11px;color:#9FC3DA\">{{r.s}}</span><span class=\"arc\" style=\"font-size:8px;color:#9FC3DA\">{{r.a}}</span><span class=\"{{r.f}}\" style=\"font-size:{{r.z}};color:{{r.c}}\">{{r.v}}</span></span>\n</div></sc-for>\n</div></div>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;bottom:0\">\n<div class=\"pxtop\" style=\"padding:2px 2px 0;background:#3D74B8\">\n<div class=\"pxtop\" style=\"padding:16px 16px 26px;background:#06142C;display:flex;gap:8px\">\n<a class=\"px2 dot\" style=\"flex:1;height:52px;background:{{b.btnBg}};color:#02101E;font-size:15px;text-decoration:none;display:flex;align-items:center;justify-content:center\">{{b.btn}}</a>\n<sc-if value=\"{{b.two}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"px2\" style=\"flex:none;height:52px;padding:2px;box-sizing:border-box;background:#3D74B8;text-decoration:none;display:block\"><span class=\"px2 dot\" style=\"height:100%;box-sizing:border-box;padding:0 16px;background:#071630;color:#EAF6FF;font-size:13px;display:flex;align-items:center\">{{b.sec}}</span></a></sc-if>\n</div>\n</div>\n</div>\n</div>",
    css: "body{margin:0}\n.px{clip-path:polygon(8px 0,calc(100% - 8px) 0,calc(100% - 8px) 4px,calc(100% - 4px) 4px,calc(100% - 4px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 4px) calc(100% - 8px),calc(100% - 4px) calc(100% - 4px),calc(100% - 8px) calc(100% - 4px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 4px),4px calc(100% - 4px),4px calc(100% - 8px),0 calc(100% - 8px),0 8px,4px 8px,4px 4px,8px 4px)}\n.px2{clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 2px,calc(100% - 2px) 2px,calc(100% - 2px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 2px) calc(100% - 4px),calc(100% - 2px) calc(100% - 2px),calc(100% - 4px) calc(100% - 2px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 2px),2px calc(100% - 2px),2px calc(100% - 4px),0 calc(100% - 4px),0 4px,2px 4px,2px 2px,4px 2px)}\n.pxtop{clip-path:polygon(12px 0,calc(100% - 12px) 0,calc(100% - 12px) 4px,calc(100% - 8px) 4px,calc(100% - 8px) 8px,calc(100% - 4px) 8px,calc(100% - 4px) 12px,100% 12px,100% 100%,0 100%,0 12px,4px 12px,4px 8px,8px 8px,8px 4px,12px 4px)}\n.arc{font-family:'Press Start 2P',monospace}\n.dot{font-family:'DotGothic16','Hiragino Sans',sans-serif}\n.chrome{-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(2px 2px 0 #02101E)}\n.box{padding:2px;background:#3D74B8}\n.box>div{background:rgba(3,10,28,.92)}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const RES = this.props.res || '勝ち';
    const kind = RES === '勝ち' ? 'win' : RES === '負け' ? 'lose' : /^模擬戦（勝/.test(RES) ? 'pwin' : /^模擬戦/.test(RES) ? 'plose' : /敗れた|負けた/.test(RES) ? 'mlost' : 'mheld';
    const two = !/^1/.test(this.props.take || '2 つ（コマのマス＋隣）');
    const REDC = 'linear-gradient(180deg,#FFFFFF 0%,#FFE0E4 30%,#FF8A98 52%,#A0142C 52%,#E0405A 74%,#FFC4CC 100%)';
    const SEAC = 'linear-gradient(180deg,#FFFFFF 0%,#D8F8FF 30%,#62CCF2 52%,#1E5AA8 52%,#2F8FD2 74%,#9FE6F2 100%)';
    const TINC = 'linear-gradient(180deg,#FFFFFF 0%,#E4E8D8 30%,#A9B09A 52%,#4C523F 52%,#6E7560 72%,#C7CDB5 100%)';
    // 枠の色: 勝ち・守った = シアン／負け・敗れた = 灰／模擬戦 = 海の青
    const lit = { frame: '#55BDCE', btnBg: '#55BDCE', two: false, sec: '', secHref: '', btn: '盤面へ' };
    const tin = Object.assign({}, lit, { frame: '#A9B09A', btnBg: '#A9B09A' });
    const sea = Object.assign({}, lit, { frame: '#3D74B8', two: true, sec: 'もう一度', secHref: 'I02_ikki_list.dc.html' });
    const B = {
      win: Object.assign({}, lit, { crumb: '· 一騎打ち', who: 'かいと（青嵐）', big: 'WIN', bigC: REDC, msg: '一騎打ちで勝った' }),
      lose: Object.assign({}, tin, { crumb: '· 一騎打ち', who: 'かいと（青嵐）', big: 'LOSE', bigC: TINC, msg: '一騎打ちで敗れた', two: true, sec: '模擬戦', secHref: 'I02_ikki_list.dc.html' }),
      pwin: Object.assign({}, sea, { crumb: '· 模擬戦', who: 'なぎ（紅潮丸）', big: 'WIN', bigC: SEAC, msg: '模擬戦で勝った' }),
      plose: Object.assign({}, sea, { crumb: '· 模擬戦', who: 'なぎ（紅潮丸）', big: 'LOSE', bigC: SEAC, msg: '模擬戦で敗れた' }),
      mlost: Object.assign({}, tin, { crumb: '· けさの知らせ', who: '12/28 · そら（金波）', big: 'LOSE', bigC: TINC, msg: '一騎打ちで敗れた' }),
      mheld: Object.assign({}, lit, { crumb: '· けさの知らせ', who: '12/28 · そら（金波）', big: 'WIN', bigC: REDC, msg: '一騎打ちで守った' })
    };
    // 行 = 題 · 小さな見出し · 前の数 → 後の数（取ったマスの守備スコア = 元 −100・12-13 決定）
    const num = (k, s, a, v) => ({ k, s, a: a ? a + ' →' : '', v, f: 'arc', z: '11px', c: '#FFFFFF' });
    const txt = (k, v, c) => ({ k, s: '', a: '', v, f: 'dot', z: '13px', c: c || '#EAF6FF' });
    const R = {
      win: [num('かいと のコマのマス', '守備スコア', '820', '720')].concat(two ? [num('隣の青嵐のマス', '守備スコア', '760', '660')] : [])
        .concat([num('紅潮丸のマス', '', '12', two ? '14' : '13'), num('MVP スコア', '', '', '+50')]),
      lose: [txt('マス', '変わらない'), txt('次の一騎打ち', 'あす 5:00')],
      pwin: [txt('盤面', '変わらない'), num('模擬戦 残り', '', '', '2/3')],
      plose: [txt('盤面', '変わらない'), num('模擬戦 残り', '', '', '2/3')],
      mlost: [txt('あなたのコマのマス', '金波へ', '#FFE58A')].concat(two ? [txt('隣のマス', '金波へ', '#FFE58A')] : [])
        .concat([num('紅潮丸のマス', '', '14', two ? '12' : '13'), txt('あなたのコマ', '近くの自軍のマスへ')]),
      mheld: [txt('マス', '変わらない')]
    };
    const rows = R[kind].map((r, i) => Object.assign(r, { bd: i ? '1px solid rgba(234,246,255,.1)' : '0' }));
    // 変化したマス（一騎打ちに勝ったときだけ）: 取ったマス = 紅に白い縁・新しい守備スコア／まわり = 暗い色
    const Rr = 17, P = (q, r) => [75 + Rr * Math.sqrt(3) * (q + r / 2), 59 + Rr * 1.5 * r];
    const hexD = (cx, cy, r) => { const p = []; for (let i = 0; i < 6; i++) { const a = (60 * i - 90) * Math.PI / 180; p.push((cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1)); } return 'M' + p.join('L') + 'Z'; };
    const CELLS = [[0, 0, 'koma'], [1, 0, two ? 'take' : 'me'], [-1, 0, 'foe'], [0, -1, 'me'], [1, -1, 'me'], [-1, 1, 'foe'], [0, 1, 'foe']];
    const hex = CELLS.map(([q, r, k]) => {
      const [x, y] = P(q, r), got = k === 'koma' || k === 'take';
      return { d: hexD(x, y, Rr - 1), f: got ? '#C23A50' : k === 'me' ? '#4A1E32' : '#1E355E', s: got ? '#FFFFFF' : k === 'me' ? '#8A3A4C' : '#3D74B8', w: got ? '2' : '1',
        x: x.toFixed(1), y: (y + 3).toFixed(1), t: k === 'koma' ? '720' : k === 'take' ? '660' : '' };
    });
    return { b: B[kind], rows, hasMap: kind === 'win', hex, mapAria: two ? '取ったマス 2 つ' : '取ったマス 1 つ' };
  }
}
      return Component;
    },
  },
  "J4_ny_result": {
    tpl: "<div style=\"width:390px;min-height:1800px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0B2A4C 0%,#06142C 30%,#040B1A 100%);color:#EAF6FF;font-family:'DotGothic16','Hiragino Sans',sans-serif;display:flex;flex-direction:column\">\n<div aria-hidden=\"true\" style=\"position:absolute;left:-40px;right:-40px;top:-40px;height:300px;background:radial-gradient(ellipse 60% 70% at 50% 0%,rgba(255,216,74,.18),rgba(0,0,0,0) 70%)\"></div>\n\n<div style=\"position:relative;padding:14px 14px 0 16px;display:flex;align-items:center;gap:10px\">\n<span style=\"flex:1;min-width:0;height:16px;display:flex;align-items:center;gap:8px;white-space:nowrap\"><span class=\"arc\" style=\"font-size:9px;line-height:16px;color:#EAF6FF\">RULE THE WAVES</span><span class=\"dot\" style=\"font-size:13px;line-height:16px;color:#9FC3DA\">· 結果</span></span>\n<a class=\"px2\" aria-label=\"ツリーへ戻る\" style=\"width:44px;height:44px;flex:none;padding:2px;box-sizing:border-box;background:#3D74B8;display:block\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z\" fill=\"#EAF6FF\"></path></svg></span></a>\n</div>\n\n<div style=\"position:relative;padding:8px 18px 20px 14px;display:flex;flex-direction:column;gap:12px\">\n\n<div class=\"r-in\" style=\"filter:drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 14px rgba(255,216,74,.35))\">\n<div class=\"px box\" style=\"background:#FFD86B\"><div class=\"px\" style=\"height:150px;box-sizing:border-box;padding:14px 16px\">\n<div style=\"position:relative;z-index:1;display:flex;flex-direction:column;gap:8px;max-width:220px\">\n<span class=\"arc chrome\" style=\"font-size:12px;line-height:1.4;background-image:linear-gradient(180deg,#FFFFFF 0%,#FFF4C4 30%,#FFD84A 52%,#8A5A00 52%,#C88A10 74%,#FFE9A0 100%)\">FINAL RESULT</span>\n<span class=\"dot\" style=\"font-size:12px;color:#C4DDEC\">優勝</span>\n<span class=\"dot r-pct\" style=\"font-size:30px;line-height:1.1;color:{{win.c}};text-shadow:2px 2px 0 #02101E\">{{win.n}}</span>\n<span class=\"dot\" style=\"font-size:12px;color:#9FC3DA\">SCORE <span class=\"arc\" style=\"font-size:10px;color:#EAF6FF\">{{win.score}}</span></span>\n</div>\n<span aria-hidden=\"true\" style=\"position:absolute;right:14px;top:22px;width:96px;height:102px\">\n<span class=\"r-glow\" style=\"position:absolute;left:-14px;top:-12px;width:124px;height:124px;border-radius:50%;background:radial-gradient(circle,rgba(255,216,74,.55) 0,rgba(0,0,0,0) 66%)\"></span>\n<img class=\"pix\" src=\"/tree/newyear/toast/cup.png\" alt=\"\" style=\"position:absolute;left:0;top:0;width:96px;height:102px\">\n</span>\n<div class=\"scan\" style=\"opacity:.35\"></div>\n</div></div>\n</div>\n\n<div class=\"r-in2 px box\"><div class=\"px\" style=\"padding:12px 12px 10px\">\n<div style=\"display:flex;align-items:center;gap:8px;padding:0 2px\"><span class=\"dot\" style=\"font-size:12px;color:#9FC3DA\">盤面の移り変わり</span><span style=\"margin-left:auto\" class=\"dot\"><span class=\"arc px2\" style=\"display:inline-block;font-size:7px;line-height:1;padding:4px 6px;background:{{chipBg}};color:{{chipFg}}\">{{chip}}</span> <span style=\"font-size:12px;color:#EAF6FF\">{{date}}</span></span></div>\n<div style=\"position:relative;margin-top:8px\">\n<svg viewBox=\"0 0 342 309\" width=\"342\" height=\"309\" role=\"img\" aria-label=\"{{mapLabel}}\" style=\"display:block;max-width:100%;height:auto\">\n<sc-for list=\"{{hex}}\" as=\"h\" hint-placeholder-count=\"12\"><path class=\"hx\" d=\"{{h.d}}\" fill=\"{{h.f}}\" stroke=\"{{h.s}}\" stroke-width=\"{{h.w}}\" stroke-linejoin=\"round\"></path></sc-for>\n</svg>\n<sc-if value=\"{{isEnd}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"r-flash\" aria-hidden=\"true\" style=\"position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(255,216,74,.35),rgba(0,0,0,0) 70%)\"></span></sc-if>\n</div>\n<div aria-hidden=\"true\" style=\"display:flex;height:10px;margin-top:8px;background:rgba(234,246,255,.08)\"><sc-for list=\"{{share}}\" as=\"g\" hint-placeholder-count=\"6\"><span class=\"seg\" style=\"height:100%;width:{{g.w}};background:{{g.c}}\"></span></sc-for></div>\n<div style=\"display:flex;align-items:center;gap:10px;margin-top:6px\">\n<button type=\"button\" onClick=\"{{toggle}}\" aria-label=\"{{playLabel}}\" class=\"px2\" style=\"width:44px;height:44px;flex:none;border:0;padding:2px;background:#3D74B8;cursor:pointer\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{playIcon}}\" fill=\"#EAF6FF\"></path></svg></span></button>\n<label style=\"flex:1;min-width:0;position:relative\"><span class=\"sr\">日を選ぶ</span><input class=\"rng\" type=\"range\" min=\"1\" max=\"13\" step=\"1\" value=\"{{day}}\" onChange=\"{{seek}}\" onInput=\"{{seek}}\"></label>\n</div>\n</div></div>\n\n<div class=\"r-in2 px2 box\"><div class=\"px2\" style=\"padding:11px 14px 6px\">\n<div class=\"dot\" style=\"display:flex;align-items:center;gap:8px;font-size:12px;color:#9FC3DA\"><span class=\"arc px2\" style=\"font-size:7px;line-height:1;padding:4px 5px;background:#FFD86B;color:#1A0E00\">RANKING</span>最終順位</div>\n<sc-for list=\"{{rank}}\" as=\"r\" hint-placeholder-count=\"6\">\n<div style=\"display:flex;align-items:center;gap:10px;min-height:48px;border-top:1px solid rgba(234,246,255,.08);background:{{r.bg}};margin:0 -14px;padding:0 14px\">\n<span class=\"arc\" style=\"width:22px;font-size:{{r.rs}};color:{{r.rc}};text-align:center\">{{r.no}}</span>\n<span style=\"width:12px;height:12px;flex:none;background:{{r.c}};box-shadow:0 0 6px {{r.c}}\"></span>\n<span style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:3px\">\n<span style=\"display:flex;align-items:center;gap:6px\"><span style=\"font-size:15px;color:#FFFFFF\">{{r.n}}</span><sc-if value=\"{{r.me}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"px2\" style=\"font-size:10px;line-height:1.6;padding:0 6px;background:#55BDCE;color:#02101E\">自分のチーム</span></sc-if></span>\n<span style=\"font-size:11px;color:#9FC3DA\">マス <span class=\"arc\" style=\"font-size:8px;color:#EAF6FF\">{{r.cells}}</span>　挑戦 <span class=\"arc\" style=\"font-size:8px;color:#EAF6FF\">{{r.plays}}</span></span>\n</span>\n<span class=\"arc\" style=\"font-size:12px;color:{{r.sc}}\">{{r.score}}</span>\n</div>\n</sc-for>\n</div></div>\n\n<div class=\"px2 box\"><div class=\"px2\" style=\"padding:11px 14px 12px;display:flex;flex-direction:column;gap:10px\">\n<div class=\"dot\" style=\"display:flex;align-items:center;gap:8px;font-size:12px;color:#9FC3DA\"><span class=\"arc px2\" style=\"font-size:7px;line-height:1;padding:4px 5px;background:#B9A6FF;color:#14161C\">MVP</span>MVP</div>\n<sc-for list=\"{{mvps}}\" as=\"m\" hint-placeholder-count=\"2\">\n<div style=\"border-top:1px solid rgba(234,246,255,.08);padding-top:10px;display:flex;flex-direction:column;gap:8px\">\n<div style=\"display:flex;align-items:center;gap:12px\">\n<span class=\"px2 bass\" role=\"img\" aria-label=\"{{m.n}}のバスピス\"><span class=\"run\"><img src=\"/tree/brand/ev/newyear/manual/5b5533915972de31d3df6987d2a5e35c.png\" alt=\"\"><img src=\"{{m.sheet}}\" alt=\"\"></span></span>\n<span style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:6px\">\n<span style=\"display:flex;align-items:center;gap:8px\"><span style=\"font-size:12px;color:#9FC3DA\">{{m.k}}</span><span style=\"margin-left:auto;display:flex;align-items:center;gap:6px\"><span style=\"width:10px;height:10px;background:{{m.c}}\"></span><span style=\"font-size:12px;color:#C4DDEC\">{{m.t}}</span></span></span>\n<span style=\"display:flex;align-items:baseline;gap:10px\"><span style=\"font-size:20px;color:#FFFFFF\">{{m.n}}</span><span class=\"arc\" style=\"margin-left:auto;font-size:16px;color:#FFD86B\">{{m.score}}</span></span>\n</span>\n</div>\n<div style=\"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px\"><sc-for list=\"{{m.parts}}\" as=\"p\" hint-placeholder-count=\"4\"><span class=\"px2\" style=\"background:rgba(234,246,255,.07);padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:4px\"><span style=\"font-size:11px;color:#9FC3DA\">{{p.k}}</span><span style=\"font-size:11px;color:#EAF6FF;white-space:nowrap\">{{p.n}}</span><span class=\"arc\" style=\"font-size:8px;color:#FFD86B\">{{p.pt}}</span></span></sc-for></div>\n</div>\n</sc-for>\n</div></div>\n\n<div class=\"px box\" style=\"background:#55BDCE\"><div class=\"px\" style=\"padding:12px 14px 14px;display:flex;flex-direction:column;gap:10px\">\n<div class=\"dot\" style=\"display:flex;align-items:center;gap:8px;font-size:12px;color:#9FC3DA\"><span class=\"arc px2\" style=\"font-size:7px;line-height:1;padding:4px 5px;background:#55BDCE;color:#02101E\">YOU</span>あなた<span style=\"margin-left:auto;display:flex;align-items:center;gap:6px\"><span style=\"width:10px;height:10px;background:{{me.c}}\"></span><span style=\"font-size:13px;color:#EAF6FF\">{{me.t}}</span><span class=\"arc\" style=\"font-size:10px;color:#EAF6FF\">{{me.rank}}</span><span style=\"font-size:12px;color:#9FC3DA\">位</span></span></div>\n<div style=\"display:flex;align-items:baseline;gap:10px\"><span style=\"font-size:12px;color:#9FC3DA\">MVP スコア</span><span class=\"arc\" style=\"margin-left:auto;font-size:16px;color:#EAF6FF\">{{me.score}}</span></div>\n<div style=\"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px\"><sc-for list=\"{{me.parts}}\" as=\"p\" hint-placeholder-count=\"4\"><span class=\"px2\" style=\"background:rgba(234,246,255,.07);padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:4px\"><span style=\"font-size:11px;color:#9FC3DA\">{{p.k}}</span><span style=\"font-size:11px;color:#EAF6FF;white-space:nowrap\">{{p.n}}</span><span class=\"arc\" style=\"font-size:8px;color:#55BDCE\">{{p.pt}}</span></span></sc-for></div>\n<div style=\"display:flex;align-items:center;gap:8px\"><span style=\"font-size:12px;color:#9FC3DA;white-space:nowrap\">参加</span><span aria-hidden=\"true\" style=\"display:flex;gap:3px;flex:1\"><sc-for list=\"{{me.pips}}\" as=\"p\" hint-placeholder-count=\"11\"><span style=\"flex:1;height:10px;background:{{p.c}}\"></span></sc-for></span><span style=\"font-size:12px;color:#EAF6FF;white-space:nowrap\"><span class=\"arc\" style=\"font-size:9px\">{{me.days}}</span> / 11 日</span></div>\n<sc-if value=\"{{me.hasGot}}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display:flex;flex-direction:column\">\n<sc-for list=\"{{me.got}}\" as=\"g\" hint-placeholder-count=\"2\">\n<div style=\"display:flex;align-items:center;gap:10px;min-height:44px;border-top:1px solid rgba(234,246,255,.08)\">\n<span class=\"arc px2\" style=\"font-size:7px;line-height:1;padding:4px 5px;background:{{g.bg}};color:{{g.fg}};flex:none\">{{g.k}}</span>\n<span style=\"flex:1;min-width:0;font-size:13px;color:#FFFFFF\">{{g.n}}</span>\n<span style=\"font-size:11px;color:#9FC3DA;white-space:nowrap\">{{g.s}}</span>\n</div>\n</sc-for>\n</div>\n</sc-if>\n<sc-if value=\"{{me.hasTicket}}\" hint-placeholder-val=\"{{ true }}\"><a class=\"px2 dot\" style=\"height:48px;background:#FFD86B;color:#1A0E00;font-size:14px;text-decoration:none;display:flex;align-items:center;justify-content:center\">チケットを見る ›</a></sc-if>\n</div></div>\n\n</div>\n\n<div style=\"margin-top:auto;position:relative\">\n<div class=\"pxtop\" style=\"padding:2px 2px 0;background:#3D74B8\">\n<div class=\"pxtop\" style=\"padding:16px 16px 26px;background:#06142C;display:flex;gap:8px\">\n<span style=\"flex:1;filter:drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))\"><a class=\"px2 dot\" style=\"width:100%;height:52px;background:#55BDCE;color:#02101E;font-size:15px;text-decoration:none;display:flex;align-items:center;justify-content:center\">ツリーへ ▶</a></span>\n</div>\n</div>\n</div>\n</div>",
    css: "body{margin:0}\n.px{clip-path:polygon(8px 0,calc(100% - 8px) 0,calc(100% - 8px) 4px,calc(100% - 4px) 4px,calc(100% - 4px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 4px) calc(100% - 8px),calc(100% - 4px) calc(100% - 4px),calc(100% - 8px) calc(100% - 4px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 4px),4px calc(100% - 4px),4px calc(100% - 8px),0 calc(100% - 8px),0 8px,4px 8px,4px 4px,8px 4px)}\n.px2{clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 2px,calc(100% - 2px) 2px,calc(100% - 2px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 2px) calc(100% - 4px),calc(100% - 2px) calc(100% - 2px),calc(100% - 4px) calc(100% - 2px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 2px),2px calc(100% - 2px),2px calc(100% - 4px),0 calc(100% - 4px),0 4px,2px 4px,2px 2px,4px 2px)}\n.pxtop{clip-path:polygon(12px 0,calc(100% - 12px) 0,calc(100% - 12px) 4px,calc(100% - 8px) 4px,calc(100% - 8px) 8px,calc(100% - 4px) 8px,calc(100% - 4px) 12px,100% 12px,100% 100%,0 100%,0 12px,4px 12px,4px 8px,8px 8px,8px 4px,12px 4px)}\n.arc{font-family:'Press Start 2P',monospace}\n.dot{font-family:'DotGothic16','Hiragino Sans',sans-serif}\n.chrome{-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(2px 2px 0 #02101E)}\n.scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(0,0,0,.22) 0 1px,rgba(0,0,0,0) 1px 3px)}\n.box{padding:2px;background:#3D74B8}\n.box>div{position:relative;background:rgba(3,10,28,.92);overflow:hidden}\n.pix{image-rendering:pixelated}\n.bass{width:76px;height:70px;flex:none;background:#123A66;overflow:hidden;position:relative;display:block}\n.bass .run{position:absolute;left:0;top:-14px;width:608px;height:70px;animation:bass8 1.28s steps(8,end) infinite}\n.bass img{position:absolute;left:0;top:0;width:608px;height:70px;max-width:none;image-rendering:pixelated}\n@keyframes bass8{from{transform:translateX(0)}to{transform:translateX(-608px)}}\n.hx{transition:fill .36s steps(3)}\n.seg{transition:width .36s steps(3)}\n.rng{width:100%;height:44px;margin:0;accent-color:#55BDCE;background:transparent}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n@keyframes drawIn{from{clip-path:inset(0 100% 0 0);transform:translateX(-16px)}to{clip-path:inset(-30px -30px -30px -30px);transform:none}}\n@keyframes stamp{0%{transform:scale(2.6);opacity:0}30%{opacity:1}60%{transform:scale(.9)}100%{transform:none;opacity:1}}\n@keyframes bloom{0%{transform:scale(0);opacity:0}40%{transform:scale(1.6);opacity:1}100%{transform:none}}\n@keyframes flash{0%{opacity:0}50%{opacity:1}100%{opacity:0}}\n.r-in{animation:drawIn .3s steps(8) .05s backwards}\n.r-in2{animation:drawIn .3s steps(8) .3s backwards}\n.r-pct{animation:stamp .4s steps(6) .5s backwards}\n.r-glow{animation:bloom .5s steps(5) .7s backwards}\n.r-flash{opacity:0;animation:flash .5s steps(2) both}\n@media (prefers-reduced-motion: reduce){.bass .run{animation:none}.r-in,.r-in2,.r-pct,.r-glow,.r-flash{animation:none}.hx,.seg{transition:none}}",
    make: (DCLogic) => {
const GEO = [{"p":"M219.2 9.0L219.2 14.2L214.7 16.9L210.1 14.2L210.1 9.0L214.7 6.3Z","t":"s","d":12},{"p":"M228.9 9.0L228.9 14.2L224.4 16.9L219.8 14.2L219.8 9.0L224.4 6.3Z","t":"s","d":12},{"p":"M238.6 9.0L238.6 14.2L234.1 16.9L229.5 14.2L229.5 9.0L234.1 6.3Z","t":"s","d":12},{"p":"M248.4 9.0L248.4 14.2L243.8 16.9L239.2 14.2L239.2 9.0L243.8 6.3Z","t":"s","d":12},{"p":"M88.2 17.4L88.2 22.6L83.6 25.3L79.1 22.6L79.1 17.4L83.6 14.7Z","t":"s","d":12},{"p":"M204.7 17.4L204.7 22.6L200.1 25.3L195.6 22.6L195.6 17.4L200.1 14.7Z","t":"s","d":11},{"p":"M214.4 17.4L214.4 22.6L209.8 25.3L205.3 22.6L205.3 17.4L209.8 14.7Z","t":"s","d":11},{"p":"M224.1 17.4L224.1 22.6L219.5 25.3L215.0 22.6L215.0 17.4L219.5 14.7Z","t":"s","d":11},{"p":"M233.8 17.4L233.8 22.6L229.2 25.3L224.7 22.6L224.7 17.4L229.2 14.7Z","t":"s","d":12},{"p":"M243.5 17.4L243.5 22.6L238.9 25.3L234.4 22.6L234.4 17.4L238.9 14.7Z","t":"s","d":12},{"p":"M83.4 25.8L83.4 31.0L78.8 33.7L74.2 31.0L74.2 25.8L78.8 23.1Z","t":"s","d":12},{"p":"M93.1 25.8L93.1 31.0L88.5 33.7L83.9 31.0L83.9 25.8L88.5 23.1Z","t":"s","d":12},{"p":"M190.1 25.8L190.1 31.0L185.6 33.7L181.0 31.0L181.0 25.8L185.6 23.1Z","t":"s","d":10},{"p":"M199.8 25.8L199.8 31.0L195.3 33.7L190.7 31.0L190.7 25.8L195.3 23.1Z","t":"r","d":9},{"p":"M209.5 25.8L209.5 31.0L205.0 33.7L200.4 31.0L200.4 25.8L205.0 23.1Z","t":"s","d":10},{"p":"M219.2 25.8L219.2 31.0L214.7 33.7L210.1 31.0L210.1 25.8L214.7 23.1Z","t":"s","d":11},{"p":"M228.9 25.8L228.9 31.0L224.4 33.7L219.8 31.0L219.8 25.8L224.4 23.1Z","t":"s","d":11},{"p":"M238.6 25.8L238.6 31.0L234.1 33.7L229.5 31.0L229.5 25.8L234.1 23.1Z","t":"s","d":11},{"p":"M78.5 34.2L78.5 39.5L73.9 42.1L69.4 39.5L69.4 34.2L73.9 31.6Z","t":"s","d":12},{"p":"M88.2 34.2L88.2 39.5L83.6 42.1L79.1 39.5L79.1 34.2L83.6 31.6Z","t":"s","d":12},{"p":"M97.9 34.2L97.9 39.5L93.4 42.1L88.8 39.5L88.8 34.2L93.4 31.6Z","t":"s","d":11},{"p":"M195.0 34.2L195.0 39.5L190.4 42.1L185.8 39.5L185.8 34.2L190.4 31.6Z","t":"s","d":9},{"p":"M204.7 34.2L204.7 39.5L200.1 42.1L195.6 39.5L195.6 34.2L200.1 31.6Z","t":"s","d":10},{"p":"M214.4 34.2L214.4 39.5L209.8 42.1L205.3 39.5L205.3 34.2L209.8 31.6Z","t":"s","d":10},{"p":"M224.1 34.2L224.1 39.5L219.5 42.1L215.0 39.5L215.0 34.2L219.5 31.6Z","t":"s","d":10},{"p":"M233.8 34.2L233.8 39.5L229.2 42.1L224.7 39.5L224.7 34.2L229.2 31.6Z","t":"s","d":10},{"p":"M73.6 42.6L73.6 47.9L69.1 50.5L64.5 47.9L64.5 42.6L69.1 40.0Z","t":"s","d":12},{"p":"M83.4 42.6L83.4 47.9L78.8 50.5L74.2 47.9L74.2 42.6L78.8 40.0Z","t":"s","d":11},{"p":"M93.1 42.6L93.1 47.9L88.5 50.5L83.9 47.9L83.9 42.6L88.5 40.0Z","t":"s","d":11},{"p":"M102.8 42.6L102.8 47.9L98.2 50.5L93.6 47.9L93.6 42.6L98.2 40.0Z","t":"s","d":10},{"p":"M180.4 42.6L180.4 47.9L175.9 50.5L171.3 47.9L171.3 42.6L175.9 40.0Z","t":"s","d":8},{"p":"M190.1 42.6L190.1 47.9L185.6 50.5L181.0 47.9L181.0 42.6L185.6 40.0Z","t":"s","d":9},{"p":"M199.8 42.6L199.8 47.9L195.3 50.5L190.7 47.9L190.7 42.6L195.3 40.0Z","t":"s","d":9},{"p":"M209.5 42.6L209.5 47.9L205.0 50.5L200.4 47.9L200.4 42.6L205.0 40.0Z","t":"s","d":9},{"p":"M219.2 42.6L219.2 47.9L214.7 50.5L210.1 47.9L210.1 42.6L214.7 40.0Z","t":"s","d":9},{"p":"M228.9 42.6L228.9 47.9L224.4 50.5L219.8 47.9L219.8 42.6L224.4 40.0Z","t":"s","d":9},{"p":"M78.5 51.0L78.5 56.3L73.9 58.9L69.4 56.3L69.4 51.0L73.9 48.4Z","t":"s","d":11},{"p":"M88.2 51.0L88.2 56.3L83.6 58.9L79.1 56.3L79.1 51.0L83.6 48.4Z","t":"s","d":11},{"p":"M97.9 51.0L97.9 56.3L93.4 58.9L88.8 56.3L88.8 51.0L93.4 48.4Z","t":"s","d":10},{"p":"M107.6 51.0L107.6 56.3L103.1 58.9L98.5 56.3L98.5 51.0L103.1 48.4Z","t":"s","d":9},{"p":"M175.6 51.0L175.6 56.3L171.0 58.9L166.4 56.3L166.4 51.0L171.0 48.4Z","t":"s","d":7},{"p":"M185.3 51.0L185.3 56.3L180.7 58.9L176.1 56.3L176.1 51.0L180.7 48.4Z","t":"s","d":7},{"p":"M195.0 51.0L195.0 56.3L190.4 58.9L185.8 56.3L185.8 51.0L190.4 48.4Z","t":"s","d":8},{"p":"M204.7 51.0L204.7 56.3L200.1 58.9L195.6 56.3L195.6 51.0L200.1 48.4Z","t":"s","d":8},{"p":"M214.4 51.0L214.4 56.3L209.8 58.9L205.3 56.3L205.3 51.0L209.8 48.4Z","t":"s","d":8},{"p":"M224.1 51.0L224.1 56.3L219.5 58.9L215.0 56.3L215.0 51.0L219.5 48.4Z","t":"s","d":8},{"p":"M73.6 59.4L73.6 64.7L69.1 67.3L64.5 64.7L64.5 59.4L69.1 56.8Z","t":"s","d":11},{"p":"M83.4 59.4L83.4 64.7L78.8 67.3L74.2 64.7L74.2 59.4L78.8 56.8Z","t":"s","d":10},{"p":"M93.1 59.4L93.1 64.7L88.5 67.3L83.9 64.7L83.9 59.4L88.5 56.8Z","t":"s","d":10},{"p":"M102.8 59.4L102.8 64.7L98.2 67.3L93.6 64.7L93.6 59.4L98.2 56.8Z","t":"s","d":9},{"p":"M112.5 59.4L112.5 64.7L107.9 67.3L103.3 64.7L103.3 59.4L107.9 56.8Z","t":"s","d":8},{"p":"M122.2 59.4L122.2 64.7L117.6 67.3L113.1 64.7L113.1 59.4L117.6 56.8Z","t":"s","d":8},{"p":"M161.0 59.4L161.0 64.7L156.4 67.3L151.9 64.7L151.9 59.4L156.4 56.8Z","t":"r","d":5},{"p":"M180.4 59.4L180.4 64.7L175.9 67.3L171.3 64.7L171.3 59.4L175.9 56.8Z","t":"s","d":6},{"p":"M190.1 59.4L190.1 64.7L185.6 67.3L181.0 64.7L181.0 59.4L185.6 56.8Z","t":"r","d":6},{"p":"M199.8 59.4L199.8 64.7L195.3 67.3L190.7 64.7L190.7 59.4L195.3 56.8Z","t":"s","d":7},{"p":"M209.5 59.4L209.5 64.7L205.0 67.3L200.4 64.7L200.4 59.4L205.0 56.8Z","t":"s","d":7},{"p":"M219.2 59.4L219.2 64.7L214.7 67.3L210.1 64.7L210.1 59.4L214.7 56.8Z","t":"s","d":7},{"p":"M228.9 59.4L228.9 64.7L224.4 67.3L219.8 64.7L219.8 59.4L224.4 56.8Z","t":"s","d":8},{"p":"M78.5 67.8L78.5 73.1L73.9 75.7L69.4 73.1L69.4 67.8L73.9 65.2Z","t":"r","d":9},{"p":"M88.2 67.8L88.2 73.1L83.6 75.7L79.1 73.1L79.1 67.8L83.6 65.2Z","t":"s","d":10},{"p":"M97.9 67.8L97.9 73.1L93.4 75.7L88.8 73.1L88.8 67.8L93.4 65.2Z","t":"s","d":9},{"p":"M107.6 67.8L107.6 73.1L103.1 75.7L98.5 73.1L98.5 67.8L103.1 65.2Z","t":"s","d":8},{"p":"M117.3 67.8L117.3 73.1L112.8 75.7L108.2 73.1L108.2 67.8L112.8 65.2Z","t":"s","d":7},{"p":"M127.0 67.8L127.0 73.1L122.5 75.7L117.9 73.1L117.9 67.8L122.5 65.2Z","t":"s","d":7},{"p":"M156.1 67.8L156.1 73.1L151.6 75.7L147.0 73.1L147.0 67.8L151.6 65.2Z","t":"r","d":5},{"p":"M165.9 67.8L165.9 73.1L161.3 75.7L156.7 73.1L156.7 67.8L161.3 65.2Z","t":"s","d":5},{"p":"M175.6 67.8L175.6 73.1L171.0 75.7L166.4 73.1L166.4 67.8L171.0 65.2Z","t":"s","d":6},{"p":"M185.3 67.8L185.3 73.1L180.7 75.7L176.1 73.1L176.1 67.8L180.7 65.2Z","t":"r","d":5},{"p":"M195.0 67.8L195.0 73.1L190.4 75.7L185.8 73.1L185.8 67.8L190.4 65.2Z","t":"s","d":6},{"p":"M204.7 67.8L204.7 73.1L200.1 75.7L195.6 73.1L195.6 67.8L200.1 65.2Z","t":"s","d":6},{"p":"M214.4 67.8L214.4 73.1L209.8 75.7L205.3 73.1L205.3 67.8L209.8 65.2Z","t":"s","d":6},{"p":"M224.1 67.8L224.1 73.1L219.5 75.7L215.0 73.1L215.0 67.8L219.5 65.2Z","t":"s","d":7},{"p":"M73.6 76.2L73.6 81.5L69.1 84.1L64.5 81.5L64.5 76.2L69.1 73.6Z","t":"s","d":10},{"p":"M83.4 76.2L83.4 81.5L78.8 84.1L74.2 81.5L74.2 76.2L78.8 73.6Z","t":"s","d":9},{"p":"M93.1 76.2L93.1 81.5L88.5 84.1L83.9 81.5L83.9 76.2L88.5 73.6Z","t":"s","d":9},{"p":"M102.8 76.2L102.8 81.5L98.2 84.1L93.6 81.5L93.6 76.2L98.2 73.6Z","t":"s","d":8},{"p":"M112.5 76.2L112.5 81.5L107.9 84.1L103.3 81.5L103.3 76.2L107.9 73.6Z","t":"s","d":7},{"p":"M122.2 76.2L122.2 81.5L117.6 84.1L113.1 81.5L113.1 76.2L117.6 73.6Z","t":"s","d":6},{"p":"M131.9 76.2L131.9 81.5L127.3 84.1L122.8 81.5L122.8 76.2L127.3 73.6Z","t":"s","d":6},{"p":"M141.6 76.2L141.6 81.5L137.0 84.1L132.5 81.5L132.5 76.2L137.0 73.6Z","t":"s","d":5},{"p":"M151.3 76.2L151.3 81.5L146.7 84.1L142.2 81.5L142.2 76.2L146.7 73.6Z","t":"r","d":4},{"p":"M161.0 76.2L161.0 81.5L156.4 84.1L151.9 81.5L151.9 76.2L156.4 73.6Z","t":"r","d":4},{"p":"M170.7 76.2L170.7 81.5L166.1 84.1L161.6 81.5L161.6 76.2L166.1 73.6Z","t":"s","d":4},{"p":"M180.4 76.2L180.4 81.5L175.9 84.1L171.3 81.5L171.3 76.2L175.9 73.6Z","t":"r","d":3},{"p":"M190.1 76.2L190.1 81.5L185.6 84.1L181.0 81.5L181.0 76.2L185.6 73.6Z","t":"s","d":5},{"p":"M199.8 76.2L199.8 81.5L195.3 84.1L190.7 81.5L190.7 76.2L195.3 73.6Z","t":"s","d":5},{"p":"M209.5 76.2L209.5 81.5L205.0 84.1L200.4 81.5L200.4 76.2L205.0 73.6Z","t":"s","d":5},{"p":"M219.2 76.2L219.2 81.5L214.7 84.1L210.1 81.5L210.1 76.2L214.7 73.6Z","t":"s","d":6},{"p":"M88.2 84.6L88.2 89.9L83.6 92.5L79.1 89.9L79.1 84.6L83.6 82.0Z","t":"s","d":9},{"p":"M97.9 84.6L97.9 89.9L93.4 92.5L88.8 89.9L88.8 84.6L93.4 82.0Z","t":"s","d":8},{"p":"M107.6 84.6L107.6 89.9L103.1 92.5L98.5 89.9L98.5 84.6L103.1 82.0Z","t":"s","d":7},{"p":"M117.3 84.6L117.3 89.9L112.8 92.5L108.2 89.9L108.2 84.6L112.8 82.0Z","t":"s","d":6},{"p":"M127.0 84.6L127.0 89.9L122.5 92.5L117.9 89.9L117.9 84.6L122.5 82.0Z","t":"s","d":5},{"p":"M136.7 84.6L136.7 89.9L132.2 92.5L127.6 89.9L127.6 84.6L132.2 82.0Z","t":"s","d":5},{"p":"M146.4 84.6L146.4 89.9L141.9 92.5L137.3 89.9L137.3 84.6L141.9 82.0Z","t":"s","d":4},{"p":"M156.1 84.6L156.1 89.9L151.6 92.5L147.0 89.9L147.0 84.6L151.6 82.0Z","t":"r","d":3},{"p":"M165.9 84.6L165.9 89.9L161.3 92.5L156.7 89.9L156.7 84.6L161.3 82.0Z","t":"r","d":3},{"p":"M175.6 84.6L175.6 89.9L171.0 92.5L166.4 89.9L166.4 84.6L171.0 82.0Z","t":"s","d":3},{"p":"M185.3 84.6L185.3 89.9L180.7 92.5L176.1 89.9L176.1 84.6L180.7 82.0Z","t":"s","d":4},{"p":"M195.0 84.6L195.0 89.9L190.4 92.5L185.8 89.9L185.8 84.6L190.4 82.0Z","t":"r","d":3},{"p":"M204.7 84.6L204.7 89.9L200.1 92.5L195.6 89.9L195.6 84.6L200.1 82.0Z","t":"s","d":4},{"p":"M214.4 84.6L214.4 89.9L209.8 92.5L205.3 89.9L205.3 84.6L209.8 82.0Z","t":"s","d":5},{"p":"M224.1 84.6L224.1 89.9L219.5 92.5L215.0 89.9L215.0 84.6L219.5 82.0Z","t":"s","d":5},{"p":"M83.4 93.0L83.4 98.3L78.8 100.9L74.2 98.3L74.2 93.0L78.8 90.4Z","t":"s","d":8},{"p":"M93.1 93.0L93.1 98.3L88.5 100.9L83.9 98.3L83.9 93.0L88.5 90.4Z","t":"s","d":7},{"p":"M102.8 93.0L102.8 98.3L98.2 100.9L93.6 98.3L93.6 93.0L98.2 90.4Z","t":"r","d":6},{"p":"M112.5 93.0L112.5 98.3L107.9 100.9L103.3 98.3L103.3 93.0L107.9 90.4Z","t":"s","d":6},{"p":"M122.2 93.0L122.2 98.3L117.6 100.9L113.1 98.3L113.1 93.0L117.6 90.4Z","t":"s","d":5},{"p":"M131.9 93.0L131.9 98.3L127.3 100.9L122.8 98.3L122.8 93.0L127.3 90.4Z","t":"s","d":4},{"p":"M141.6 93.0L141.6 98.3L137.0 100.9L132.5 98.3L132.5 93.0L137.0 90.4Z","t":"s","d":4},{"p":"M151.3 93.0L151.3 98.3L146.7 100.9L142.2 98.3L142.2 93.0L146.7 90.4Z","t":"s","d":3},{"p":"M161.0 93.0L161.0 98.3L156.4 100.9L151.9 98.3L151.9 93.0L156.4 90.4Z","t":"s","d":3},{"p":"M170.7 93.0L170.7 98.3L166.1 100.9L161.6 98.3L161.6 93.0L166.1 90.4Z","t":"s","d":3},{"p":"M180.4 93.0L180.4 98.3L175.9 100.9L171.3 98.3L171.3 93.0L175.9 90.4Z","t":"x","d":6},{"p":"M190.1 93.0L190.1 98.3L185.6 100.9L181.0 98.3L181.0 93.0L185.6 90.4Z","t":"s","d":3},{"p":"M199.8 93.0L199.8 98.3L195.3 100.9L190.7 98.3L190.7 93.0L195.3 90.4Z","t":"s","d":3},{"p":"M209.5 93.0L209.5 98.3L205.0 100.9L200.4 98.3L200.4 93.0L205.0 90.4Z","t":"s","d":4},{"p":"M219.2 93.0L219.2 98.3L214.7 100.9L210.1 98.3L210.1 93.0L214.7 90.4Z","t":"s","d":4},{"p":"M228.9 93.0L228.9 98.3L224.4 100.9L219.8 98.3L219.8 93.0L224.4 90.4Z","t":"r","d":4},{"p":"M238.6 93.0L238.6 98.3L234.1 100.9L229.5 98.3L229.5 93.0L234.1 90.4Z","t":"r","d":5},{"p":"M248.4 93.0L248.4 98.3L243.8 100.9L239.2 98.3L239.2 93.0L243.8 90.4Z","t":"r","d":5},{"p":"M88.2 101.4L88.2 106.7L83.6 109.3L79.1 106.7L79.1 101.4L83.6 98.8Z","t":"s","d":7},{"p":"M97.9 101.4L97.9 106.7L93.4 109.3L88.8 106.7L88.8 101.4L93.4 98.8Z","t":"s","d":6},{"p":"M107.6 101.4L107.6 106.7L103.1 109.3L98.5 106.7L98.5 101.4L103.1 98.8Z","t":"r","d":5},{"p":"M117.3 101.4L117.3 106.7L112.8 109.3L108.2 106.7L108.2 101.4L112.8 98.8Z","t":"s","d":5},{"p":"M127.0 101.4L127.0 106.7L122.5 109.3L117.9 106.7L117.9 101.4L122.5 98.8Z","t":"r","d":3},{"p":"M136.7 101.4L136.7 106.7L132.2 109.3L127.6 106.7L127.6 101.4L132.2 98.8Z","t":"s","d":3},{"p":"M146.4 101.4L146.4 106.7L141.9 109.3L137.3 106.7L137.3 101.4L141.9 98.8Z","t":"s","d":4},{"p":"M156.1 101.4L156.1 106.7L151.6 109.3L147.0 106.7L147.0 101.4L151.6 98.8Z","t":"r","d":2},{"p":"M165.9 101.4L165.9 106.7L161.3 109.3L156.7 106.7L156.7 101.4L161.3 98.8Z","t":"s","d":2},{"p":"M175.6 101.4L175.6 106.7L171.0 109.3L166.4 106.7L166.4 101.4L171.0 98.8Z","t":"s","d":2},{"p":"M185.3 101.4L185.3 106.7L180.7 109.3L176.1 106.7L176.1 101.4L180.7 98.8Z","t":"s","d":2},{"p":"M195.0 101.4L195.0 106.7L190.4 109.3L185.8 106.7L185.8 101.4L190.4 98.8Z","t":"r","d":2},{"p":"M204.7 101.4L204.7 106.7L200.1 109.3L195.6 106.7L195.6 101.4L200.1 98.8Z","t":"s","d":4},{"p":"M214.4 101.4L214.4 106.7L209.8 109.3L205.3 106.7L205.3 101.4L209.8 98.8Z","t":"s","d":3},{"p":"M224.1 101.4L224.1 106.7L219.5 109.3L215.0 106.7L215.0 101.4L219.5 98.8Z","t":"r","d":3},{"p":"M233.8 101.4L233.8 106.7L229.2 109.3L224.7 106.7L224.7 101.4L229.2 98.8Z","t":"r","d":4},{"p":"M243.5 101.4L243.5 106.7L238.9 109.3L234.4 106.7L234.4 101.4L238.9 98.8Z","t":"s","d":5},{"p":"M262.9 101.4L262.9 106.7L258.4 109.3L253.8 106.7L253.8 101.4L258.4 98.8Z","t":"s","d":7},{"p":"M272.6 101.4L272.6 106.7L268.1 109.3L263.5 106.7L263.5 101.4L268.1 98.8Z","t":"s","d":8},{"p":"M292.0 101.4L292.0 106.7L287.5 109.3L282.9 106.7L282.9 101.4L287.5 98.8Z","t":"s","d":10},{"p":"M102.8 109.8L102.8 115.1L98.2 117.7L93.6 115.1L93.6 109.8L98.2 107.2Z","t":"s","d":6},{"p":"M112.5 109.8L112.5 115.1L107.9 117.7L103.3 115.1L103.3 109.8L107.9 107.2Z","t":"r","d":3},{"p":"M122.2 109.8L122.2 115.1L117.6 117.7L113.1 115.1L113.1 109.8L117.6 107.2Z","t":"s","d":4},{"p":"M131.9 109.8L131.9 115.1L127.3 117.7L122.8 115.1L122.8 109.8L127.3 107.2Z","t":"s","d":3},{"p":"M141.6 109.8L141.6 115.1L137.0 117.7L132.5 115.1L132.5 109.8L137.0 107.2Z","t":"r","d":2},{"p":"M151.3 109.8L151.3 115.1L146.7 117.7L142.2 115.1L142.2 109.8L146.7 107.2Z","t":"r","d":1},{"p":"M161.0 109.8L161.0 115.1L156.4 117.7L151.9 115.1L151.9 109.8L156.4 107.2Z","t":"s","d":2},{"p":"M170.7 109.8L170.7 115.1L166.1 117.7L161.6 115.1L161.6 109.8L166.1 107.2Z","t":"s","d":2},{"p":"M180.4 109.8L180.4 115.1L175.9 117.7L171.3 115.1L171.3 109.8L175.9 107.2Z","t":"b","d":1},{"p":"M190.1 109.8L190.1 115.1L185.6 117.7L181.0 115.1L181.0 109.8L185.6 107.2Z","t":"s","d":2},{"p":"M199.8 109.8L199.8 115.1L195.3 117.7L190.7 115.1L190.7 109.8L195.3 107.2Z","t":"r","d":1},{"p":"M209.5 109.8L209.5 115.1L205.0 117.7L200.4 115.1L200.4 109.8L205.0 107.2Z","t":"r","d":2},{"p":"M219.2 109.8L219.2 115.1L214.7 117.7L210.1 115.1L210.1 109.8L214.7 107.2Z","t":"s","d":3},{"p":"M228.9 109.8L228.9 115.1L224.4 117.7L219.8 115.1L219.8 109.8L224.4 107.2Z","t":"r","d":3},{"p":"M238.6 109.8L238.6 115.1L234.1 117.7L229.5 115.1L229.5 109.8L234.1 107.2Z","t":"s","d":4},{"p":"M248.4 109.8L248.4 115.1L243.8 117.7L239.2 115.1L239.2 109.8L243.8 107.2Z","t":"s","d":6},{"p":"M258.1 109.8L258.1 115.1L253.5 117.7L248.9 115.1L248.9 109.8L253.5 107.2Z","t":"s","d":6},{"p":"M267.8 109.8L267.8 115.1L263.2 117.7L258.6 115.1L258.6 109.8L263.2 107.2Z","t":"s","d":7},{"p":"M277.5 109.8L277.5 115.1L272.9 117.7L268.3 115.1L268.3 109.8L272.9 107.2Z","t":"s","d":9},{"p":"M287.2 109.8L287.2 115.1L282.6 117.7L278.1 115.1L278.1 109.8L282.6 107.2Z","t":"s","d":9},{"p":"M296.9 109.8L296.9 115.1L292.3 117.7L287.8 115.1L287.8 109.8L292.3 107.2Z","t":"r","d":9},{"p":"M306.6 109.8L306.6 115.1L302.0 117.7L297.5 115.1L297.5 109.8L302.0 107.2Z","t":"s","d":11},{"p":"M88.2 118.2L88.2 123.5L83.6 126.1L79.1 123.5L79.1 118.2L83.6 115.6Z","t":"r","d":5},{"p":"M97.9 118.2L97.9 123.5L93.4 126.1L88.8 123.5L88.8 118.2L93.4 115.6Z","t":"s","d":5},{"p":"M107.6 118.2L107.6 123.5L103.1 126.1L98.5 123.5L98.5 118.2L103.1 115.6Z","t":"s","d":4},{"p":"M117.3 118.2L117.3 123.5L112.8 126.1L108.2 123.5L108.2 118.2L112.8 115.6Z","t":"s","d":3},{"p":"M127.0 118.2L127.0 123.5L122.5 126.1L117.9 123.5L117.9 118.2L122.5 115.6Z","t":"x","d":6},{"p":"M136.7 118.2L136.7 123.5L132.2 126.1L127.6 123.5L127.6 118.2L132.2 115.6Z","t":"s","d":2},{"p":"M146.4 118.2L146.4 123.5L141.9 126.1L137.3 123.5L137.3 118.2L141.9 115.6Z","t":"s","d":2},{"p":"M156.1 118.2L156.1 123.5L151.6 126.1L147.0 123.5L147.0 118.2L151.6 115.6Z","t":"s","d":1},{"p":"M165.9 118.2L165.9 123.5L161.3 126.1L156.7 123.5L156.7 118.2L161.3 115.6Z","t":"s","d":1},{"p":"M175.6 118.2L175.6 123.5L171.0 126.1L166.4 123.5L166.4 118.2L171.0 115.6Z","t":"s","d":1},{"p":"M185.3 118.2L185.3 123.5L180.7 126.1L176.1 123.5L176.1 118.2L180.7 115.6Z","t":"s","d":1},{"p":"M195.0 118.2L195.0 123.5L190.4 126.1L185.8 123.5L185.8 118.2L190.4 115.6Z","t":"s","d":1},{"p":"M204.7 118.2L204.7 123.5L200.1 126.1L195.6 123.5L195.6 118.2L200.1 115.6Z","t":"s","d":2},{"p":"M214.4 118.2L214.4 123.5L209.8 126.1L205.3 123.5L205.3 118.2L209.8 115.6Z","t":"s","d":2},{"p":"M224.1 118.2L224.1 123.5L219.5 126.1L215.0 123.5L215.0 118.2L219.5 115.6Z","t":"s","d":3},{"p":"M233.8 118.2L233.8 123.5L229.2 126.1L224.7 123.5L224.7 118.2L229.2 115.6Z","t":"s","d":3},{"p":"M243.5 118.2L243.5 123.5L238.9 126.1L234.4 123.5L234.4 118.2L238.9 115.6Z","t":"r","d":3},{"p":"M253.2 118.2L253.2 123.5L248.6 126.1L244.1 123.5L244.1 118.2L248.6 115.6Z","t":"r","d":5},{"p":"M262.9 118.2L262.9 123.5L258.4 126.1L253.8 123.5L253.8 118.2L258.4 115.6Z","t":"r","d":6},{"p":"M272.6 118.2L272.6 123.5L268.1 126.1L263.5 123.5L263.5 118.2L268.1 115.6Z","t":"s","d":8},{"p":"M282.3 118.2L282.3 123.5L277.8 126.1L273.2 123.5L273.2 118.2L277.8 115.6Z","t":"s","d":9},{"p":"M292.0 118.2L292.0 123.5L287.5 126.1L282.9 123.5L282.9 118.2L287.5 115.6Z","t":"s","d":10},{"p":"M301.7 118.2L301.7 123.5L297.2 126.1L292.6 123.5L292.6 118.2L297.2 115.6Z","t":"s","d":10},{"p":"M311.4 118.2L311.4 123.5L306.9 126.1L302.3 123.5L302.3 118.2L306.9 115.6Z","t":"s","d":11},{"p":"M321.1 118.2L321.1 123.5L316.6 126.1L312.0 123.5L312.0 118.2L316.6 115.6Z","t":"s","d":12},{"p":"M93.1 126.6L93.1 131.9L88.5 134.5L83.9 131.9L83.9 126.6L88.5 124.0Z","t":"r","d":5},{"p":"M102.8 126.6L102.8 131.9L98.2 134.5L93.6 131.9L93.6 126.6L98.2 124.0Z","t":"r","d":4},{"p":"M112.5 126.6L112.5 131.9L107.9 134.5L103.3 131.9L103.3 126.6L107.9 124.0Z","t":"r","d":3},{"p":"M122.2 126.6L122.2 131.9L117.6 134.5L113.1 131.9L113.1 126.6L117.6 124.0Z","t":"s","d":3},{"p":"M131.9 126.6L131.9 131.9L127.3 134.5L122.8 131.9L122.8 126.6L127.3 124.0Z","t":"s","d":2},{"p":"M141.6 126.6L141.6 131.9L137.0 134.5L132.5 131.9L132.5 126.6L137.0 124.0Z","t":"b","d":1},{"p":"M151.3 126.6L151.3 131.9L146.7 134.5L142.2 131.9L142.2 126.6L146.7 124.0Z","t":"s","d":1},{"p":"M161.0 126.6L161.0 131.9L156.4 134.5L151.9 131.9L151.9 126.6L156.4 124.0Z","t":"s","d":1},{"p":"M170.7 126.6L170.7 131.9L166.1 134.5L161.6 131.9L161.6 126.6L166.1 124.0Z","t":"s","d":1},{"p":"M180.4 126.6L180.4 131.9L175.9 134.5L171.3 131.9L171.3 126.6L175.9 124.0Z","t":"s","d":1},{"p":"M190.1 126.6L190.1 131.9L185.6 134.5L181.0 131.9L181.0 126.6L185.6 124.0Z","t":"s","d":1},{"p":"M199.8 126.6L199.8 131.9L195.3 134.5L190.7 131.9L190.7 126.6L195.3 124.0Z","t":"s","d":1},{"p":"M209.5 126.6L209.5 131.9L205.0 134.5L200.4 131.9L200.4 126.6L205.0 124.0Z","t":"s","d":2},{"p":"M219.2 126.6L219.2 131.9L214.7 134.5L210.1 131.9L210.1 126.6L214.7 124.0Z","t":"s","d":2},{"p":"M228.9 126.6L228.9 131.9L224.4 134.5L219.8 131.9L219.8 126.6L224.4 124.0Z","t":"x","d":6},{"p":"M238.6 126.6L238.6 131.9L234.1 134.5L229.5 131.9L229.5 126.6L234.1 124.0Z","t":"s","d":4},{"p":"M248.4 126.6L248.4 131.9L243.8 134.5L239.2 131.9L239.2 126.6L243.8 124.0Z","t":"s","d":5},{"p":"M258.1 126.6L258.1 131.9L253.5 134.5L248.9 131.9L248.9 126.6L253.5 124.0Z","t":"s","d":6},{"p":"M267.8 126.6L267.8 131.9L263.2 134.5L258.6 131.9L258.6 126.6L263.2 124.0Z","t":"s","d":7},{"p":"M277.5 126.6L277.5 131.9L272.9 134.5L268.3 131.9L268.3 126.6L272.9 124.0Z","t":"s","d":8},{"p":"M287.2 126.6L287.2 131.9L282.6 134.5L278.1 131.9L278.1 126.6L282.6 124.0Z","t":"s","d":9},{"p":"M296.9 126.6L296.9 131.9L292.3 134.5L287.8 131.9L287.8 126.6L292.3 124.0Z","t":"s","d":10},{"p":"M306.6 126.6L306.6 131.9L302.0 134.5L297.5 131.9L297.5 126.6L302.0 124.0Z","t":"s","d":11},{"p":"M316.3 126.6L316.3 131.9L311.7 134.5L307.2 131.9L307.2 126.6L311.7 124.0Z","t":"s","d":11},{"p":"M326.0 126.6L326.0 131.9L321.4 134.5L316.9 131.9L316.9 126.6L321.4 124.0Z","t":"s","d":12},{"p":"M97.9 135.1L97.9 140.3L93.4 143.0L88.8 140.3L88.8 135.1L93.4 132.4Z","t":"r","d":4},{"p":"M107.6 135.1L107.6 140.3L103.1 143.0L98.5 140.3L98.5 135.1L103.1 132.4Z","t":"r","d":3},{"p":"M117.3 135.1L117.3 140.3L112.8 143.0L108.2 140.3L108.2 135.1L112.8 132.4Z","t":"s","d":3},{"p":"M127.0 135.1L127.0 140.3L122.5 143.0L117.9 140.3L117.9 135.1L122.5 132.4Z","t":"s","d":2},{"p":"M136.7 135.1L136.7 140.3L132.2 143.0L127.6 140.3L127.6 135.1L132.2 132.4Z","t":"s","d":2},{"p":"M146.4 135.1L146.4 140.3L141.9 143.0L137.3 140.3L137.3 135.1L141.9 132.4Z","t":"s","d":1},{"p":"M156.1 135.1L156.1 140.3L151.6 143.0L147.0 140.3L147.0 135.1L151.6 132.4Z","t":"s","d":1},{"p":"M165.9 135.1L165.9 140.3L161.3 143.0L156.7 140.3L156.7 135.1L161.3 132.4Z","t":"r","d":1},{"p":"M175.6 135.1L175.6 140.3L171.0 143.0L166.4 140.3L166.4 135.1L171.0 132.4Z","t":"s","d":1},{"p":"M185.3 135.1L185.3 140.3L180.7 143.0L176.1 140.3L176.1 135.1L180.7 132.4Z","t":"r","d":1},{"p":"M195.0 135.1L195.0 140.3L190.4 143.0L185.8 140.3L185.8 135.1L190.4 132.4Z","t":"s","d":1},{"p":"M204.7 135.1L204.7 140.3L200.1 143.0L195.6 140.3L195.6 135.1L200.1 132.4Z","t":"s","d":1},{"p":"M214.4 135.1L214.4 140.3L209.8 143.0L205.3 140.3L205.3 135.1L209.8 132.4Z","t":"b","d":1},{"p":"M224.1 135.1L224.1 140.3L219.5 143.0L215.0 140.3L215.0 135.1L219.5 132.4Z","t":"s","d":2},{"p":"M233.8 135.1L233.8 140.3L229.2 143.0L224.7 140.3L224.7 135.1L229.2 132.4Z","t":"s","d":3},{"p":"M243.5 135.1L243.5 140.3L238.9 143.0L234.4 140.3L234.4 135.1L238.9 132.4Z","t":"r","d":3},{"p":"M253.2 135.1L253.2 140.3L248.6 143.0L244.1 140.3L244.1 135.1L248.6 132.4Z","t":"s","d":5},{"p":"M262.9 135.1L262.9 140.3L258.4 143.0L253.8 140.3L253.8 135.1L258.4 132.4Z","t":"s","d":6},{"p":"M272.6 135.1L272.6 140.3L268.1 143.0L263.5 140.3L263.5 135.1L268.1 132.4Z","t":"s","d":7},{"p":"M282.3 135.1L282.3 140.3L277.8 143.0L273.2 140.3L273.2 135.1L277.8 132.4Z","t":"s","d":8},{"p":"M292.0 135.1L292.0 140.3L287.5 143.0L282.9 140.3L282.9 135.1L287.5 132.4Z","t":"s","d":9},{"p":"M301.7 135.1L301.7 140.3L297.2 143.0L292.6 140.3L292.6 135.1L297.2 132.4Z","t":"s","d":10},{"p":"M311.4 135.1L311.4 140.3L306.9 143.0L302.3 140.3L302.3 135.1L306.9 132.4Z","t":"s","d":11},{"p":"M321.1 135.1L321.1 140.3L316.6 143.0L312.0 140.3L312.0 135.1L316.6 132.4Z","t":"s","d":12},{"p":"M330.9 135.1L330.9 140.3L326.3 143.0L321.7 140.3L321.7 135.1L326.3 132.4Z","t":"s","d":12},{"p":"M93.1 143.5L93.1 148.7L88.5 151.4L83.9 148.7L83.9 143.5L88.5 140.8Z","t":"s","d":5},{"p":"M102.8 143.5L102.8 148.7L98.2 151.4L93.6 148.7L93.6 143.5L98.2 140.8Z","t":"s","d":4},{"p":"M112.5 143.5L112.5 148.7L107.9 151.4L103.3 148.7L103.3 143.5L107.9 140.8Z","t":"s","d":3},{"p":"M122.2 143.5L122.2 148.7L117.6 151.4L113.1 148.7L113.1 143.5L117.6 140.8Z","t":"r","d":2},{"p":"M131.9 143.5L131.9 148.7L127.3 151.4L122.8 148.7L122.8 143.5L127.3 140.8Z","t":"s","d":2},{"p":"M141.6 143.5L141.6 148.7L137.0 151.4L132.5 148.7L132.5 143.5L137.0 140.8Z","t":"s","d":1},{"p":"M151.3 143.5L151.3 148.7L146.7 151.4L142.2 148.7L142.2 143.5L146.7 140.8Z","t":"s","d":1},{"p":"M161.0 143.5L161.0 148.7L156.4 151.4L151.9 148.7L151.9 143.5L156.4 140.8Z","t":"s","d":1},{"p":"M170.7 143.5L170.7 148.7L166.1 151.4L161.6 148.7L161.6 143.5L166.1 140.8Z","t":"s","d":1},{"p":"M180.4 143.5L180.4 148.7L175.9 151.4L171.3 148.7L171.3 143.5L175.9 140.8Z","t":"s","d":1},{"p":"M190.1 143.5L190.1 148.7L185.6 151.4L181.0 148.7L181.0 143.5L185.6 140.8Z","t":"s","d":1},{"p":"M199.8 143.5L199.8 148.7L195.3 151.4L190.7 148.7L190.7 143.5L195.3 140.8Z","t":"s","d":1},{"p":"M209.5 143.5L209.5 148.7L205.0 151.4L200.4 148.7L200.4 143.5L205.0 140.8Z","t":"s","d":1},{"p":"M219.2 143.5L219.2 148.7L214.7 151.4L210.1 148.7L210.1 143.5L214.7 140.8Z","t":"s","d":2},{"p":"M228.9 143.5L228.9 148.7L224.4 151.4L219.8 148.7L219.8 143.5L224.4 140.8Z","t":"r","d":2},{"p":"M238.6 143.5L238.6 148.7L234.1 151.4L229.5 148.7L229.5 143.5L234.1 140.8Z","t":"s","d":3},{"p":"M248.4 143.5L248.4 148.7L243.8 151.4L239.2 148.7L239.2 143.5L243.8 140.8Z","t":"s","d":4},{"p":"M258.1 143.5L258.1 148.7L253.5 151.4L248.9 148.7L248.9 143.5L253.5 140.8Z","t":"s","d":5},{"p":"M267.8 143.5L267.8 148.7L263.2 151.4L258.6 148.7L258.6 143.5L263.2 140.8Z","t":"s","d":6},{"p":"M277.5 143.5L277.5 148.7L272.9 151.4L268.3 148.7L268.3 143.5L272.9 140.8Z","t":"s","d":7},{"p":"M287.2 143.5L287.2 148.7L282.6 151.4L278.1 148.7L278.1 143.5L282.6 140.8Z","t":"s","d":8},{"p":"M296.9 143.5L296.9 148.7L292.3 151.4L287.8 148.7L287.8 143.5L292.3 140.8Z","t":"s","d":9},{"p":"M306.6 143.5L306.6 148.7L302.0 151.4L297.5 148.7L297.5 143.5L302.0 140.8Z","t":"s","d":10},{"p":"M316.3 143.5L316.3 148.7L311.7 151.4L307.2 148.7L307.2 143.5L311.7 140.8Z","t":"s","d":11},{"p":"M326.0 143.5L326.0 148.7L321.4 151.4L316.9 148.7L316.9 143.5L321.4 140.8Z","t":"s","d":12},{"p":"M335.7 143.5L335.7 148.7L331.1 151.4L326.6 148.7L326.6 143.5L331.1 140.8Z","t":"s","d":12},{"p":"M68.8 151.9L68.8 157.1L64.2 159.8L59.7 157.1L59.7 151.9L64.2 149.2Z","t":"s","d":8},{"p":"M78.5 151.9L78.5 157.1L73.9 159.8L69.4 157.1L69.4 151.9L73.9 149.2Z","t":"s","d":7},{"p":"M88.2 151.9L88.2 157.1L83.6 159.8L79.1 157.1L79.1 151.9L83.6 149.2Z","t":"s","d":6},{"p":"M97.9 151.9L97.9 157.1L93.4 159.8L88.8 157.1L88.8 151.9L93.4 149.2Z","t":"s","d":5},{"p":"M107.6 151.9L107.6 157.1L103.1 159.8L98.5 157.1L98.5 151.9L103.1 149.2Z","t":"s","d":4},{"p":"M117.3 151.9L117.3 157.1L112.8 159.8L108.2 157.1L108.2 151.9L112.8 149.2Z","t":"s","d":4},{"p":"M127.0 151.9L127.0 157.1L122.5 159.8L117.9 157.1L117.9 151.9L122.5 149.2Z","t":"r","d":1},{"p":"M136.7 151.9L136.7 157.1L132.2 159.8L127.6 157.1L127.6 151.9L132.2 149.2Z","t":"s","d":1},{"p":"M146.4 151.9L146.4 157.1L141.9 159.8L137.3 157.1L137.3 151.9L141.9 149.2Z","t":"s","d":1},{"p":"M156.1 151.9L156.1 157.1L151.6 159.8L147.0 157.1L147.0 151.9L151.6 149.2Z","t":"r","d":1},{"p":"M165.9 151.9L165.9 157.1L161.3 159.8L156.7 157.1L156.7 151.9L161.3 149.2Z","t":"s","d":1},{"p":"M175.6 151.9L175.6 157.1L171.0 159.8L166.4 157.1L166.4 151.9L171.0 149.2Z","t":"c","d":1},{"p":"M185.3 151.9L185.3 157.1L180.7 159.8L176.1 157.1L176.1 151.9L180.7 149.2Z","t":"s","d":1},{"p":"M195.0 151.9L195.0 157.1L190.4 159.8L185.8 157.1L185.8 151.9L190.4 149.2Z","t":"r","d":1},{"p":"M204.7 151.9L204.7 157.1L200.1 159.8L195.6 157.1L195.6 151.9L200.1 149.2Z","t":"s","d":1},{"p":"M214.4 151.9L214.4 157.1L209.8 159.8L205.3 157.1L205.3 151.9L209.8 149.2Z","t":"s","d":1},{"p":"M224.1 151.9L224.1 157.1L219.5 159.8L215.0 157.1L215.0 151.9L219.5 149.2Z","t":"r","d":1},{"p":"M233.8 151.9L233.8 157.1L229.2 159.8L224.7 157.1L224.7 151.9L229.2 149.2Z","t":"s","d":4},{"p":"M243.5 151.9L243.5 157.1L238.9 159.8L234.4 157.1L234.4 151.9L238.9 149.2Z","t":"s","d":4},{"p":"M253.2 151.9L253.2 157.1L248.6 159.8L244.1 157.1L244.1 151.9L248.6 149.2Z","t":"s","d":5},{"p":"M262.9 151.9L262.9 157.1L258.4 159.8L253.8 157.1L253.8 151.9L258.4 149.2Z","t":"s","d":6},{"p":"M272.6 151.9L272.6 157.1L268.1 159.8L263.5 157.1L263.5 151.9L268.1 149.2Z","t":"s","d":7},{"p":"M282.3 151.9L282.3 157.1L277.8 159.8L273.2 157.1L273.2 151.9L277.8 149.2Z","t":"s","d":8},{"p":"M15.4 160.3L15.4 165.5L10.9 168.2L6.3 165.5L6.3 160.3L10.9 157.6Z","t":"s","d":12},{"p":"M25.1 160.3L25.1 165.5L20.6 168.2L16.0 165.5L16.0 160.3L20.6 157.6Z","t":"s","d":12},{"p":"M34.8 160.3L34.8 165.5L30.3 168.2L25.7 165.5L25.7 160.3L30.3 157.6Z","t":"s","d":11},{"p":"M44.5 160.3L44.5 165.5L40.0 168.2L35.4 165.5L35.4 160.3L40.0 157.6Z","t":"s","d":10},{"p":"M54.2 160.3L54.2 165.5L49.7 168.2L45.1 165.5L45.1 160.3L49.7 157.6Z","t":"s","d":9},{"p":"M63.9 160.3L63.9 165.5L59.4 168.2L54.8 165.5L54.8 160.3L59.4 157.6Z","t":"s","d":8},{"p":"M73.6 160.3L73.6 165.5L69.1 168.2L64.5 165.5L64.5 160.3L69.1 157.6Z","t":"s","d":7},{"p":"M83.4 160.3L83.4 165.5L78.8 168.2L74.2 165.5L74.2 160.3L78.8 157.6Z","t":"s","d":6},{"p":"M93.1 160.3L93.1 165.5L88.5 168.2L83.9 165.5L83.9 160.3L88.5 157.6Z","t":"s","d":5},{"p":"M102.8 160.3L102.8 165.5L98.2 168.2L93.6 165.5L93.6 160.3L98.2 157.6Z","t":"s","d":4},{"p":"M112.5 160.3L112.5 165.5L107.9 168.2L103.3 165.5L103.3 160.3L107.9 157.6Z","t":"s","d":3},{"p":"M122.2 160.3L122.2 165.5L117.6 168.2L113.1 165.5L113.1 160.3L117.6 157.6Z","t":"r","d":2},{"p":"M131.9 160.3L131.9 165.5L127.3 168.2L122.8 165.5L122.8 160.3L127.3 157.6Z","t":"s","d":2},{"p":"M141.6 160.3L141.6 165.5L137.0 168.2L132.5 165.5L132.5 160.3L137.0 157.6Z","t":"s","d":1},{"p":"M151.3 160.3L151.3 165.5L146.7 168.2L142.2 165.5L142.2 160.3L146.7 157.6Z","t":"s","d":1},{"p":"M161.0 160.3L161.0 165.5L156.4 168.2L151.9 165.5L151.9 160.3L156.4 157.6Z","t":"s","d":1},{"p":"M170.7 160.3L170.7 165.5L166.1 168.2L161.6 165.5L161.6 160.3L166.1 157.6Z","t":"s","d":1},{"p":"M180.4 160.3L180.4 165.5L175.9 168.2L171.3 165.5L171.3 160.3L175.9 157.6Z","t":"s","d":1},{"p":"M190.1 160.3L190.1 165.5L185.6 168.2L181.0 165.5L181.0 160.3L185.6 157.6Z","t":"s","d":1},{"p":"M199.8 160.3L199.8 165.5L195.3 168.2L190.7 165.5L190.7 160.3L195.3 157.6Z","t":"s","d":1},{"p":"M209.5 160.3L209.5 165.5L205.0 168.2L200.4 165.5L200.4 160.3L205.0 157.6Z","t":"s","d":1},{"p":"M219.2 160.3L219.2 165.5L214.7 168.2L210.1 165.5L210.1 160.3L214.7 157.6Z","t":"s","d":2},{"p":"M228.9 160.3L228.9 165.5L224.4 168.2L219.8 165.5L219.8 160.3L224.4 157.6Z","t":"r","d":2},{"p":"M238.6 160.3L238.6 165.5L234.1 168.2L229.5 165.5L229.5 160.3L234.1 157.6Z","t":"s","d":3},{"p":"M248.4 160.3L248.4 165.5L243.8 168.2L239.2 165.5L239.2 160.3L243.8 157.6Z","t":"s","d":4},{"p":"M258.1 160.3L258.1 165.5L253.5 168.2L248.9 165.5L248.9 160.3L253.5 157.6Z","t":"s","d":5},{"p":"M20.3 168.7L20.3 173.9L15.7 176.6L11.1 173.9L11.1 168.7L15.7 166.0Z","t":"s","d":12},{"p":"M30.0 168.7L30.0 173.9L25.4 176.6L20.8 173.9L20.8 168.7L25.4 166.0Z","t":"s","d":12},{"p":"M39.7 168.7L39.7 173.9L35.1 176.6L30.6 173.9L30.6 168.7L35.1 166.0Z","t":"s","d":11},{"p":"M49.4 168.7L49.4 173.9L44.8 176.6L40.3 173.9L40.3 168.7L44.8 166.0Z","t":"s","d":10},{"p":"M59.1 168.7L59.1 173.9L54.5 176.6L50.0 173.9L50.0 168.7L54.5 166.0Z","t":"s","d":9},{"p":"M68.8 168.7L68.8 173.9L64.2 176.6L59.7 173.9L59.7 168.7L64.2 166.0Z","t":"s","d":8},{"p":"M78.5 168.7L78.5 173.9L73.9 176.6L69.4 173.9L69.4 168.7L73.9 166.0Z","t":"s","d":7},{"p":"M88.2 168.7L88.2 173.9L83.6 176.6L79.1 173.9L79.1 168.7L83.6 166.0Z","t":"s","d":6},{"p":"M97.9 168.7L97.9 173.9L93.4 176.6L88.8 173.9L88.8 168.7L93.4 166.0Z","t":"s","d":5},{"p":"M107.6 168.7L107.6 173.9L103.1 176.6L98.5 173.9L98.5 168.7L103.1 166.0Z","t":"r","d":3},{"p":"M117.3 168.7L117.3 173.9L112.8 176.6L108.2 173.9L108.2 168.7L112.8 166.0Z","t":"s","d":3},{"p":"M127.0 168.7L127.0 173.9L122.5 176.6L117.9 173.9L117.9 168.7L122.5 166.0Z","t":"s","d":2},{"p":"M136.7 168.7L136.7 173.9L132.2 176.6L127.6 173.9L127.6 168.7L132.2 166.0Z","t":"b","d":1},{"p":"M146.4 168.7L146.4 173.9L141.9 176.6L137.3 173.9L137.3 168.7L141.9 166.0Z","t":"s","d":1},{"p":"M156.1 168.7L156.1 173.9L151.6 176.6L147.0 173.9L147.0 168.7L151.6 166.0Z","t":"s","d":1},{"p":"M165.9 168.7L165.9 173.9L161.3 176.6L156.7 173.9L156.7 168.7L161.3 166.0Z","t":"r","d":1},{"p":"M175.6 168.7L175.6 173.9L171.0 176.6L166.4 173.9L166.4 168.7L171.0 166.0Z","t":"s","d":1},{"p":"M185.3 168.7L185.3 173.9L180.7 176.6L176.1 173.9L176.1 168.7L180.7 166.0Z","t":"r","d":1},{"p":"M195.0 168.7L195.0 173.9L190.4 176.6L185.8 173.9L185.8 168.7L190.4 166.0Z","t":"s","d":1},{"p":"M204.7 168.7L204.7 173.9L200.1 176.6L195.6 173.9L195.6 168.7L200.1 166.0Z","t":"s","d":1},{"p":"M214.4 168.7L214.4 173.9L209.8 176.6L205.3 173.9L205.3 168.7L209.8 166.0Z","t":"s","d":2},{"p":"M224.1 168.7L224.1 173.9L219.5 176.6L215.0 173.9L215.0 168.7L219.5 166.0Z","t":"s","d":2},{"p":"M233.8 168.7L233.8 173.9L229.2 176.6L224.7 173.9L224.7 168.7L229.2 166.0Z","t":"s","d":3},{"p":"M243.5 168.7L243.5 173.9L238.9 176.6L234.4 173.9L234.4 168.7L238.9 166.0Z","t":"r","d":3},{"p":"M253.2 168.7L253.2 173.9L248.6 176.6L244.1 173.9L244.1 168.7L248.6 166.0Z","t":"r","d":4},{"p":"M25.1 177.1L25.1 182.3L20.6 185.0L16.0 182.3L16.0 177.1L20.6 174.4Z","t":"s","d":12},{"p":"M34.8 177.1L34.8 182.3L30.3 185.0L25.7 182.3L25.7 177.1L30.3 174.4Z","t":"s","d":11},{"p":"M44.5 177.1L44.5 182.3L40.0 185.0L35.4 182.3L35.4 177.1L40.0 174.4Z","t":"s","d":11},{"p":"M54.2 177.1L54.2 182.3L49.7 185.0L45.1 182.3L45.1 177.1L49.7 174.4Z","t":"s","d":10},{"p":"M63.9 177.1L63.9 182.3L59.4 185.0L54.8 182.3L54.8 177.1L59.4 174.4Z","t":"s","d":9},{"p":"M73.6 177.1L73.6 182.3L69.1 185.0L64.5 182.3L64.5 177.1L69.1 174.4Z","t":"s","d":8},{"p":"M83.4 177.1L83.4 182.3L78.8 185.0L74.2 182.3L74.2 177.1L78.8 174.4Z","t":"s","d":7},{"p":"M93.1 177.1L93.1 182.3L88.5 185.0L83.9 182.3L83.9 177.1L88.5 174.4Z","t":"s","d":6},{"p":"M102.8 177.1L102.8 182.3L98.2 185.0L93.6 182.3L93.6 177.1L98.2 174.4Z","t":"s","d":5},{"p":"M112.5 177.1L112.5 182.3L107.9 185.0L103.3 182.3L103.3 177.1L107.9 174.4Z","t":"s","d":4},{"p":"M122.2 177.1L122.2 182.3L117.6 185.0L113.1 182.3L113.1 177.1L117.6 174.4Z","t":"x","d":6},{"p":"M131.9 177.1L131.9 182.3L127.3 185.0L122.8 182.3L122.8 177.1L127.3 174.4Z","t":"s","d":2},{"p":"M141.6 177.1L141.6 182.3L137.0 185.0L132.5 182.3L132.5 177.1L137.0 174.4Z","t":"s","d":2},{"p":"M151.3 177.1L151.3 182.3L146.7 185.0L142.2 182.3L142.2 177.1L146.7 174.4Z","t":"s","d":1},{"p":"M161.0 177.1L161.0 182.3L156.4 185.0L151.9 182.3L151.9 177.1L156.4 174.4Z","t":"s","d":1},{"p":"M170.7 177.1L170.7 182.3L166.1 185.0L161.6 182.3L161.6 177.1L166.1 174.4Z","t":"s","d":1},{"p":"M180.4 177.1L180.4 182.3L175.9 185.0L171.3 182.3L171.3 177.1L175.9 174.4Z","t":"s","d":1},{"p":"M190.1 177.1L190.1 182.3L185.6 185.0L181.0 182.3L181.0 177.1L185.6 174.4Z","t":"s","d":1},{"p":"M199.8 177.1L199.8 182.3L195.3 185.0L190.7 182.3L190.7 177.1L195.3 174.4Z","t":"s","d":1},{"p":"M209.5 177.1L209.5 182.3L205.0 185.0L200.4 182.3L200.4 177.1L205.0 174.4Z","t":"b","d":1},{"p":"M219.2 177.1L219.2 182.3L214.7 185.0L210.1 182.3L210.1 177.1L214.7 174.4Z","t":"s","d":2},{"p":"M228.9 177.1L228.9 182.3L224.4 185.0L219.8 182.3L219.8 177.1L224.4 174.4Z","t":"s","d":3},{"p":"M238.6 177.1L238.6 182.3L234.1 185.0L229.5 182.3L229.5 177.1L234.1 174.4Z","t":"r","d":3},{"p":"M248.4 177.1L248.4 182.3L243.8 185.0L239.2 182.3L239.2 177.1L243.8 174.4Z","t":"r","d":4},{"p":"M258.1 177.1L258.1 182.3L253.5 185.0L248.9 182.3L248.9 177.1L253.5 174.4Z","t":"r","d":5},{"p":"M30.0 185.5L30.0 190.8L25.4 193.4L20.8 190.8L20.8 185.5L25.4 182.9Z","t":"s","d":12},{"p":"M39.7 185.5L39.7 190.8L35.1 193.4L30.6 190.8L30.6 185.5L35.1 182.9Z","t":"s","d":11},{"p":"M49.4 185.5L49.4 190.8L44.8 193.4L40.3 190.8L40.3 185.5L44.8 182.9Z","t":"s","d":10},{"p":"M59.1 185.5L59.1 190.8L54.5 193.4L50.0 190.8L50.0 185.5L54.5 182.9Z","t":"s","d":10},{"p":"M68.8 185.5L68.8 190.8L64.2 193.4L59.7 190.8L59.7 185.5L64.2 182.9Z","t":"s","d":9},{"p":"M78.5 185.5L78.5 190.8L73.9 193.4L69.4 190.8L69.4 185.5L73.9 182.9Z","t":"s","d":8},{"p":"M88.2 185.5L88.2 190.8L83.6 193.4L79.1 190.8L79.1 185.5L83.6 182.9Z","t":"r","d":6},{"p":"M97.9 185.5L97.9 190.8L93.4 193.4L88.8 190.8L88.8 185.5L93.4 182.9Z","t":"r","d":5},{"p":"M107.6 185.5L107.6 190.8L103.1 193.4L98.5 190.8L98.5 185.5L103.1 182.9Z","t":"r","d":3},{"p":"M117.3 185.5L117.3 190.8L112.8 193.4L108.2 190.8L108.2 185.5L112.8 182.9Z","t":"s","d":3},{"p":"M127.0 185.5L127.0 190.8L122.5 193.4L117.9 190.8L117.9 185.5L122.5 182.9Z","t":"s","d":3},{"p":"M136.7 185.5L136.7 190.8L132.2 193.4L127.6 190.8L127.6 185.5L132.2 182.9Z","t":"s","d":2},{"p":"M146.4 185.5L146.4 190.8L141.9 193.4L137.3 190.8L137.3 185.5L141.9 182.9Z","t":"s","d":2},{"p":"M156.1 185.5L156.1 190.8L151.6 193.4L147.0 190.8L147.0 185.5L151.6 182.9Z","t":"s","d":1},{"p":"M165.9 185.5L165.9 190.8L161.3 193.4L156.7 190.8L156.7 185.5L161.3 182.9Z","t":"s","d":1},{"p":"M175.6 185.5L175.6 190.8L171.0 193.4L166.4 190.8L166.4 185.5L171.0 182.9Z","t":"s","d":1},{"p":"M185.3 185.5L185.3 190.8L180.7 193.4L176.1 190.8L176.1 185.5L180.7 182.9Z","t":"s","d":1},{"p":"M195.0 185.5L195.0 190.8L190.4 193.4L185.8 190.8L185.8 185.5L190.4 182.9Z","t":"s","d":1},{"p":"M204.7 185.5L204.7 190.8L200.1 193.4L195.6 190.8L195.6 185.5L200.1 182.9Z","t":"s","d":2},{"p":"M214.4 185.5L214.4 190.8L209.8 193.4L205.3 190.8L205.3 185.5L209.8 182.9Z","t":"s","d":2},{"p":"M224.1 185.5L224.1 190.8L219.5 193.4L215.0 190.8L215.0 185.5L219.5 182.9Z","t":"x","d":6},{"p":"M233.8 185.5L233.8 190.8L229.2 193.4L224.7 190.8L224.7 185.5L229.2 182.9Z","t":"s","d":3},{"p":"M243.5 185.5L243.5 190.8L238.9 193.4L234.4 190.8L234.4 185.5L238.9 182.9Z","t":"s","d":4},{"p":"M253.2 185.5L253.2 190.8L248.6 193.4L244.1 190.8L244.1 185.5L248.6 182.9Z","t":"s","d":5},{"p":"M262.9 185.5L262.9 190.8L258.4 193.4L253.8 190.8L253.8 185.5L258.4 182.9Z","t":"r","d":5},{"p":"M44.5 193.9L44.5 199.2L40.0 201.8L35.4 199.2L35.4 193.9L40.0 191.3Z","t":"s","d":11},{"p":"M54.2 193.9L54.2 199.2L49.7 201.8L45.1 199.2L45.1 193.9L49.7 191.3Z","t":"r","d":9},{"p":"M63.9 193.9L63.9 199.2L59.4 201.8L54.8 199.2L54.8 193.9L59.4 191.3Z","t":"s","d":9},{"p":"M73.6 193.9L73.6 199.2L69.1 201.8L64.5 199.2L64.5 193.9L69.1 191.3Z","t":"s","d":9},{"p":"M83.4 193.9L83.4 199.2L78.8 201.8L74.2 199.2L74.2 193.9L78.8 191.3Z","t":"s","d":7},{"p":"M93.1 193.9L93.1 199.2L88.5 201.8L83.9 199.2L83.9 193.9L88.5 191.3Z","t":"s","d":6},{"p":"M102.8 193.9L102.8 199.2L98.2 201.8L93.6 199.2L93.6 193.9L98.2 191.3Z","t":"s","d":6},{"p":"M112.5 193.9L112.5 199.2L107.9 201.8L103.3 199.2L103.3 193.9L107.9 191.3Z","t":"s","d":4},{"p":"M122.2 193.9L122.2 199.2L117.6 201.8L113.1 199.2L113.1 193.9L117.6 191.3Z","t":"r","d":3},{"p":"M131.9 193.9L131.9 199.2L127.3 201.8L122.8 199.2L122.8 193.9L127.3 191.3Z","t":"s","d":3},{"p":"M141.6 193.9L141.6 199.2L137.0 201.8L132.5 199.2L132.5 193.9L137.0 191.3Z","t":"r","d":2},{"p":"M151.3 193.9L151.3 199.2L146.7 201.8L142.2 199.2L142.2 193.9L146.7 191.3Z","t":"r","d":1},{"p":"M161.0 193.9L161.0 199.2L156.4 201.8L151.9 199.2L151.9 193.9L156.4 191.3Z","t":"s","d":2},{"p":"M170.7 193.9L170.7 199.2L166.1 201.8L161.6 199.2L161.6 193.9L166.1 191.3Z","t":"b","d":1},{"p":"M180.4 193.9L180.4 199.2L175.9 201.8L171.3 199.2L171.3 193.9L175.9 191.3Z","t":"s","d":2},{"p":"M190.1 193.9L190.1 199.2L185.6 201.8L181.0 199.2L181.0 193.9L185.6 191.3Z","t":"s","d":2},{"p":"M199.8 193.9L199.8 199.2L195.3 201.8L190.7 199.2L190.7 193.9L195.3 191.3Z","t":"r","d":1},{"p":"M209.5 193.9L209.5 199.2L205.0 201.8L200.4 199.2L200.4 193.9L205.0 191.3Z","t":"r","d":2},{"p":"M219.2 193.9L219.2 199.2L214.7 201.8L210.1 199.2L210.1 193.9L214.7 191.3Z","t":"s","d":3},{"p":"M228.9 193.9L228.9 199.2L224.4 201.8L219.8 199.2L219.8 193.9L224.4 191.3Z","t":"s","d":4},{"p":"M238.6 193.9L238.6 199.2L234.1 201.8L229.5 199.2L229.5 193.9L234.1 191.3Z","t":"r","d":3},{"p":"M248.4 193.9L248.4 199.2L243.8 201.8L239.2 199.2L239.2 193.9L243.8 191.3Z","t":"s","d":6},{"p":"M59.1 202.3L59.1 207.6L54.5 210.2L50.0 207.6L50.0 202.3L54.5 199.7Z","t":"s","d":10},{"p":"M78.5 202.3L78.5 207.6L73.9 210.2L69.4 207.6L69.4 202.3L73.9 199.7Z","t":"s","d":8},{"p":"M88.2 202.3L88.2 207.6L83.6 210.2L79.1 207.6L79.1 202.3L83.6 199.7Z","t":"s","d":7},{"p":"M107.6 202.3L107.6 207.6L103.1 210.2L98.5 207.6L98.5 202.3L103.1 199.7Z","t":"s","d":5},{"p":"M117.3 202.3L117.3 207.6L112.8 210.2L108.2 207.6L108.2 202.3L112.8 199.7Z","t":"r","d":4},{"p":"M127.0 202.3L127.0 207.6L122.5 210.2L117.9 207.6L117.9 202.3L122.5 199.7Z","t":"r","d":3},{"p":"M136.7 202.3L136.7 207.6L132.2 210.2L127.6 207.6L127.6 202.3L132.2 199.7Z","t":"s","d":3},{"p":"M146.4 202.3L146.4 207.6L141.9 210.2L137.3 207.6L137.3 202.3L141.9 199.7Z","t":"s","d":4},{"p":"M156.1 202.3L156.1 207.6L151.6 210.2L147.0 207.6L147.0 202.3L151.6 199.7Z","t":"r","d":2},{"p":"M165.9 202.3L165.9 207.6L161.3 210.2L156.7 207.6L156.7 202.3L161.3 199.7Z","t":"s","d":2},{"p":"M175.6 202.3L175.6 207.6L171.0 210.2L166.4 207.6L166.4 202.3L171.0 199.7Z","t":"s","d":2},{"p":"M185.3 202.3L185.3 207.6L180.7 210.2L176.1 207.6L176.1 202.3L180.7 199.7Z","t":"s","d":2},{"p":"M195.0 202.3L195.0 207.6L190.4 210.2L185.8 207.6L185.8 202.3L190.4 199.7Z","t":"r","d":2},{"p":"M204.7 202.3L204.7 207.6L200.1 210.2L195.6 207.6L195.6 202.3L200.1 199.7Z","t":"s","d":4},{"p":"M214.4 202.3L214.4 207.6L209.8 210.2L205.3 207.6L205.3 202.3L209.8 199.7Z","t":"s","d":3},{"p":"M224.1 202.3L224.1 207.6L219.5 210.2L215.0 207.6L215.0 202.3L219.5 199.7Z","t":"r","d":3},{"p":"M233.8 202.3L233.8 207.6L229.2 210.2L224.7 207.6L224.7 202.3L229.2 199.7Z","t":"s","d":5},{"p":"M243.5 202.3L243.5 207.6L238.9 210.2L234.4 207.6L234.4 202.3L238.9 199.7Z","t":"r","d":5},{"p":"M253.2 202.3L253.2 207.6L248.6 210.2L244.1 207.6L244.1 202.3L248.6 199.7Z","t":"s","d":6},{"p":"M262.9 202.3L262.9 207.6L258.4 210.2L253.8 207.6L253.8 202.3L258.4 199.7Z","t":"s","d":7},{"p":"M102.8 210.7L102.8 216.0L98.2 218.6L93.6 216.0L93.6 210.7L98.2 208.1Z","t":"r","d":5},{"p":"M112.5 210.7L112.5 216.0L107.9 218.6L103.3 216.0L103.3 210.7L107.9 208.1Z","t":"r","d":5},{"p":"M122.2 210.7L122.2 216.0L117.6 218.6L113.1 216.0L113.1 210.7L117.6 208.1Z","t":"r","d":4},{"p":"M131.9 210.7L131.9 216.0L127.3 218.6L122.8 216.0L122.8 210.7L127.3 208.1Z","t":"s","d":4},{"p":"M141.6 210.7L141.6 216.0L137.0 218.6L132.5 216.0L132.5 210.7L137.0 208.1Z","t":"s","d":4},{"p":"M151.3 210.7L151.3 216.0L146.7 218.6L142.2 216.0L142.2 210.7L146.7 208.1Z","t":"s","d":3},{"p":"M161.0 210.7L161.0 216.0L156.4 218.6L151.9 216.0L151.9 210.7L156.4 208.1Z","t":"s","d":3},{"p":"M170.7 210.7L170.7 216.0L166.1 218.6L161.6 216.0L161.6 210.7L166.1 208.1Z","t":"x","d":6},{"p":"M180.4 210.7L180.4 216.0L175.9 218.6L171.3 216.0L171.3 210.7L175.9 208.1Z","t":"s","d":3},{"p":"M190.1 210.7L190.1 216.0L185.6 218.6L181.0 216.0L181.0 210.7L185.6 208.1Z","t":"s","d":3},{"p":"M199.8 210.7L199.8 216.0L195.3 218.6L190.7 216.0L190.7 210.7L195.3 208.1Z","t":"s","d":3},{"p":"M209.5 210.7L209.5 216.0L205.0 218.6L200.4 216.0L200.4 210.7L205.0 208.1Z","t":"s","d":4},{"p":"M219.2 210.7L219.2 216.0L214.7 218.6L210.1 216.0L210.1 210.7L214.7 208.1Z","t":"s","d":4},{"p":"M228.9 210.7L228.9 216.0L224.4 218.6L219.8 216.0L219.8 210.7L224.4 208.1Z","t":"s","d":5},{"p":"M238.6 210.7L238.6 216.0L234.1 218.6L229.5 216.0L229.5 210.7L234.1 208.1Z","t":"s","d":6},{"p":"M248.4 210.7L248.4 216.0L243.8 218.6L239.2 216.0L239.2 210.7L243.8 208.1Z","t":"r","d":6},{"p":"M258.1 210.7L258.1 216.0L253.5 218.6L248.9 216.0L248.9 210.7L253.5 208.1Z","t":"s","d":7},{"p":"M267.8 210.7L267.8 216.0L263.2 218.6L258.6 216.0L258.6 210.7L263.2 208.1Z","t":"s","d":8},{"p":"M127.0 219.1L127.0 224.4L122.5 227.0L117.9 224.4L117.9 219.1L122.5 216.5Z","t":"s","d":5},{"p":"M136.7 219.1L136.7 224.4L132.2 227.0L127.6 224.4L127.6 219.1L132.2 216.5Z","t":"s","d":5},{"p":"M146.4 219.1L146.4 224.4L141.9 227.0L137.3 224.4L137.3 219.1L141.9 216.5Z","t":"s","d":4},{"p":"M156.1 219.1L156.1 224.4L151.6 227.0L147.0 224.4L147.0 219.1L151.6 216.5Z","t":"r","d":3},{"p":"M165.9 219.1L165.9 224.4L161.3 227.0L156.7 224.4L156.7 219.1L161.3 216.5Z","t":"s","d":4},{"p":"M175.6 219.1L175.6 224.4L171.0 227.0L166.4 224.4L166.4 219.1L171.0 216.5Z","t":"s","d":3},{"p":"M185.3 219.1L185.3 224.4L180.7 227.0L176.1 224.4L176.1 219.1L180.7 216.5Z","t":"r","d":3},{"p":"M195.0 219.1L195.0 224.4L190.4 227.0L185.8 224.4L185.8 219.1L190.4 216.5Z","t":"r","d":3},{"p":"M204.7 219.1L204.7 224.4L200.1 227.0L195.6 224.4L195.6 219.1L200.1 216.5Z","t":"s","d":4},{"p":"M214.4 219.1L214.4 224.4L209.8 227.0L205.3 224.4L205.3 219.1L209.8 216.5Z","t":"s","d":5},{"p":"M224.1 219.1L224.1 224.4L219.5 227.0L215.0 224.4L215.0 219.1L219.5 216.5Z","t":"s","d":5},{"p":"M233.8 219.1L233.8 224.4L229.2 227.0L224.7 224.4L224.7 219.1L229.2 216.5Z","t":"s","d":6},{"p":"M243.5 219.1L243.5 224.4L238.9 227.0L234.4 224.4L234.4 219.1L238.9 216.5Z","t":"s","d":7},{"p":"M253.2 219.1L253.2 224.4L248.6 227.0L244.1 224.4L244.1 219.1L248.6 216.5Z","t":"s","d":8},{"p":"M262.9 219.1L262.9 224.4L258.4 227.0L253.8 224.4L253.8 219.1L258.4 216.5Z","t":"s","d":9},{"p":"M131.9 227.5L131.9 232.8L127.3 235.4L122.8 232.8L122.8 227.5L127.3 224.9Z","t":"s","d":6},{"p":"M141.6 227.5L141.6 232.8L137.0 235.4L132.5 232.8L132.5 227.5L137.0 224.9Z","t":"s","d":5},{"p":"M151.3 227.5L151.3 232.8L146.7 235.4L142.2 232.8L142.2 227.5L146.7 224.9Z","t":"s","d":5},{"p":"M161.0 227.5L161.0 232.8L156.4 235.4L151.9 232.8L151.9 227.5L156.4 224.9Z","t":"s","d":5},{"p":"M170.7 227.5L170.7 232.8L166.1 235.4L161.6 232.8L161.6 227.5L166.1 224.9Z","t":"r","d":3},{"p":"M180.4 227.5L180.4 232.8L175.9 235.4L171.3 232.8L171.3 227.5L175.9 224.9Z","t":"s","d":4},{"p":"M190.1 227.5L190.1 232.8L185.6 235.4L181.0 232.8L181.0 227.5L185.6 224.9Z","t":"r","d":4},{"p":"M199.8 227.5L199.8 232.8L195.3 235.4L190.7 232.8L190.7 227.5L195.3 224.9Z","t":"r","d":4},{"p":"M209.5 227.5L209.5 232.8L205.0 235.4L200.4 232.8L200.4 227.5L205.0 224.9Z","t":"s","d":5},{"p":"M219.2 227.5L219.2 232.8L214.7 235.4L210.1 232.8L210.1 227.5L214.7 224.9Z","t":"s","d":6},{"p":"M228.9 227.5L228.9 232.8L224.4 235.4L219.8 232.8L219.8 227.5L224.4 224.9Z","t":"s","d":6},{"p":"M238.6 227.5L238.6 232.8L234.1 235.4L229.5 232.8L229.5 227.5L234.1 224.9Z","t":"s","d":7},{"p":"M248.4 227.5L248.4 232.8L243.8 235.4L239.2 232.8L239.2 227.5L243.8 224.9Z","t":"s","d":8},{"p":"M258.1 227.5L258.1 232.8L253.5 235.4L248.9 232.8L248.9 227.5L253.5 224.9Z","t":"s","d":9},{"p":"M267.8 227.5L267.8 232.8L263.2 235.4L258.6 232.8L258.6 227.5L263.2 224.9Z","t":"s","d":9},{"p":"M277.5 227.5L277.5 232.8L272.9 235.4L268.3 232.8L268.3 227.5L272.9 224.9Z","t":"s","d":10},{"p":"M127.0 235.9L127.0 241.2L122.5 243.8L117.9 241.2L117.9 235.9L122.5 233.3Z","t":"s","d":7},{"p":"M136.7 235.9L136.7 241.2L132.2 243.8L127.6 241.2L127.6 235.9L132.2 233.3Z","t":"s","d":6},{"p":"M146.4 235.9L146.4 241.2L141.9 243.8L137.3 241.2L137.3 235.9L141.9 233.3Z","t":"s","d":6},{"p":"M156.1 235.9L156.1 241.2L151.6 243.8L147.0 241.2L147.0 235.9L151.6 233.3Z","t":"s","d":6},{"p":"M165.9 235.9L165.9 241.2L161.3 243.8L156.7 241.2L156.7 235.9L161.3 233.3Z","t":"r","d":5},{"p":"M175.6 235.9L175.6 241.2L171.0 243.8L166.4 241.2L166.4 235.9L171.0 233.3Z","t":"s","d":6},{"p":"M185.3 235.9L185.3 241.2L180.7 243.8L176.1 241.2L176.1 235.9L180.7 233.3Z","t":"s","d":5},{"p":"M195.0 235.9L195.0 241.2L190.4 243.8L185.8 241.2L185.8 235.9L190.4 233.3Z","t":"r","d":5},{"p":"M224.1 235.9L224.1 241.2L219.5 243.8L215.0 241.2L215.0 235.9L219.5 233.3Z","t":"s","d":7},{"p":"M233.8 235.9L233.8 241.2L229.2 243.8L224.7 241.2L224.7 235.9L229.2 233.3Z","t":"s","d":7},{"p":"M243.5 235.9L243.5 241.2L238.9 243.8L234.4 241.2L234.4 235.9L238.9 233.3Z","t":"s","d":8},{"p":"M253.2 235.9L253.2 241.2L248.6 243.8L244.1 241.2L244.1 235.9L248.6 233.3Z","t":"s","d":9},{"p":"M262.9 235.9L262.9 241.2L258.4 243.8L253.8 241.2L253.8 235.9L258.4 233.3Z","t":"s","d":10},{"p":"M272.6 235.9L272.6 241.2L268.1 243.8L263.5 241.2L263.5 235.9L268.1 233.3Z","t":"r","d":9},{"p":"M122.2 244.3L122.2 249.6L117.6 252.2L113.1 249.6L113.1 244.3L117.6 241.7Z","t":"s","d":8},{"p":"M131.9 244.3L131.9 249.6L127.3 252.2L122.8 249.6L122.8 244.3L127.3 241.7Z","t":"s","d":7},{"p":"M141.6 244.3L141.6 249.6L137.0 252.2L132.5 249.6L132.5 244.3L137.0 241.7Z","t":"s","d":7},{"p":"M151.3 244.3L151.3 249.6L146.7 252.2L142.2 249.6L142.2 244.3L146.7 241.7Z","t":"s","d":7},{"p":"M161.0 244.3L161.0 249.6L156.4 252.2L151.9 249.6L151.9 244.3L156.4 241.7Z","t":"r","d":6},{"p":"M170.7 244.3L170.7 249.6L166.1 252.2L161.6 249.6L161.6 244.3L166.1 241.7Z","t":"s","d":6},{"p":"M190.1 244.3L190.1 249.6L185.6 252.2L181.0 249.6L181.0 244.3L185.6 241.7Z","t":"r","d":5},{"p":"M228.9 244.3L228.9 249.6L224.4 252.2L219.8 249.6L219.8 244.3L224.4 241.7Z","t":"s","d":8},{"p":"M238.6 244.3L238.6 249.6L234.1 252.2L229.5 249.6L229.5 244.3L234.1 241.7Z","t":"s","d":8},{"p":"M248.4 244.3L248.4 249.6L243.8 252.2L239.2 249.6L239.2 244.3L243.8 241.7Z","t":"s","d":9},{"p":"M258.1 244.3L258.1 249.6L253.5 252.2L248.9 249.6L248.9 244.3L253.5 241.7Z","t":"s","d":10},{"p":"M267.8 244.3L267.8 249.6L263.2 252.2L258.6 249.6L258.6 244.3L263.2 241.7Z","t":"s","d":10},{"p":"M277.5 244.3L277.5 249.6L272.9 252.2L268.3 249.6L268.3 244.3L272.9 241.7Z","t":"s","d":11},{"p":"M127.0 252.7L127.0 258.0L122.5 260.6L117.9 258.0L117.9 252.7L122.5 250.1Z","t":"s","d":8},{"p":"M136.7 252.7L136.7 258.0L132.2 260.6L127.6 258.0L127.6 252.7L132.2 250.1Z","t":"s","d":8},{"p":"M146.4 252.7L146.4 258.0L141.9 260.6L137.3 258.0L137.3 252.7L141.9 250.1Z","t":"s","d":8},{"p":"M156.1 252.7L156.1 258.0L151.6 260.6L147.0 258.0L147.0 252.7L151.6 250.1Z","t":"s","d":8},{"p":"M165.9 252.7L165.9 258.0L161.3 260.6L156.7 258.0L156.7 252.7L161.3 250.1Z","t":"s","d":7},{"p":"M175.6 252.7L175.6 258.0L171.0 260.6L166.4 258.0L166.4 252.7L171.0 250.1Z","t":"s","d":7},{"p":"M243.5 252.7L243.5 258.0L238.9 260.6L234.4 258.0L234.4 252.7L238.9 250.1Z","t":"s","d":9},{"p":"M253.2 252.7L253.2 258.0L248.6 260.6L244.1 258.0L244.1 252.7L248.6 250.1Z","t":"s","d":10},{"p":"M262.9 252.7L262.9 258.0L258.4 260.6L253.8 258.0L253.8 252.7L258.4 250.1Z","t":"s","d":11},{"p":"M272.6 252.7L272.6 258.0L268.1 260.6L263.5 258.0L263.5 252.7L268.1 250.1Z","t":"s","d":11},{"p":"M122.2 261.1L122.2 266.4L117.6 269.0L113.1 266.4L113.1 261.1L117.6 258.5Z","t":"s","d":9},{"p":"M131.9 261.1L131.9 266.4L127.3 269.0L122.8 266.4L122.8 261.1L127.3 258.5Z","t":"s","d":9},{"p":"M141.6 261.1L141.6 266.4L137.0 269.0L132.5 266.4L132.5 261.1L137.0 258.5Z","t":"s","d":9},{"p":"M151.3 261.1L151.3 266.4L146.7 269.0L142.2 266.4L142.2 261.1L146.7 258.5Z","t":"s","d":9},{"p":"M161.0 261.1L161.0 266.4L156.4 269.0L151.9 266.4L151.9 261.1L156.4 258.5Z","t":"s","d":9},{"p":"M170.7 261.1L170.7 266.4L166.1 269.0L161.6 266.4L161.6 261.1L166.1 258.5Z","t":"s","d":8},{"p":"M248.4 261.1L248.4 266.4L243.8 269.0L239.2 266.4L239.2 261.1L243.8 258.5Z","t":"s","d":10},{"p":"M258.1 261.1L258.1 266.4L253.5 269.0L248.9 266.4L248.9 261.1L253.5 258.5Z","t":"s","d":11},{"p":"M267.8 261.1L267.8 266.4L263.2 269.0L258.6 266.4L258.6 261.1L263.2 258.5Z","t":"s","d":11},{"p":"M277.5 261.1L277.5 266.4L272.9 269.0L268.3 266.4L268.3 261.1L272.9 258.5Z","t":"s","d":12},{"p":"M117.3 269.5L117.3 274.8L112.8 277.4L108.2 274.8L108.2 269.5L112.8 266.9Z","t":"s","d":10},{"p":"M127.0 269.5L127.0 274.8L122.5 277.4L117.9 274.8L117.9 269.5L122.5 266.9Z","t":"s","d":10},{"p":"M136.7 269.5L136.7 274.8L132.2 277.4L127.6 274.8L127.6 269.5L132.2 266.9Z","t":"s","d":10},{"p":"M146.4 269.5L146.4 274.8L141.9 277.4L137.3 274.8L137.3 269.5L141.9 266.9Z","t":"s","d":10},{"p":"M156.1 269.5L156.1 274.8L151.6 277.4L147.0 274.8L147.0 269.5L151.6 266.9Z","t":"s","d":9},{"p":"M253.2 269.5L253.2 274.8L248.6 277.4L244.1 274.8L244.1 269.5L248.6 266.9Z","t":"s","d":11},{"p":"M262.9 269.5L262.9 274.8L258.4 277.4L253.8 274.8L253.8 269.5L258.4 266.9Z","t":"s","d":12},{"p":"M272.6 269.5L272.6 274.8L268.1 277.4L263.5 274.8L263.5 269.5L268.1 266.9Z","t":"s","d":12},{"p":"M112.5 277.9L112.5 283.2L107.9 285.8L103.3 283.2L103.3 277.9L107.9 275.3Z","t":"s","d":11},{"p":"M122.2 277.9L122.2 283.2L117.6 285.8L113.1 283.2L113.1 277.9L117.6 275.3Z","t":"s","d":11},{"p":"M131.9 277.9L131.9 283.2L127.3 285.8L122.8 283.2L122.8 277.9L127.3 275.3Z","t":"s","d":11},{"p":"M141.6 277.9L141.6 283.2L137.0 285.8L132.5 283.2L132.5 277.9L137.0 275.3Z","t":"s","d":10},{"p":"M151.3 277.9L151.3 283.2L146.7 285.8L142.2 283.2L142.2 277.9L146.7 275.3Z","t":"r","d":9},{"p":"M161.0 277.9L161.0 283.2L156.4 285.8L151.9 283.2L151.9 277.9L156.4 275.3Z","t":"s","d":10},{"p":"M258.1 277.9L258.1 283.2L253.5 285.8L248.9 283.2L248.9 277.9L253.5 275.3Z","t":"s","d":12},{"p":"M267.8 277.9L267.8 283.2L263.2 285.8L258.6 283.2L258.6 277.9L263.2 275.3Z","t":"s","d":12},{"p":"M107.6 286.4L107.6 291.6L103.1 294.3L98.5 291.6L98.5 286.4L103.1 283.7Z","t":"s","d":12},{"p":"M117.3 286.4L117.3 291.6L112.8 294.3L108.2 291.6L108.2 286.4L112.8 283.7Z","t":"s","d":12},{"p":"M127.0 286.4L127.0 291.6L122.5 294.3L117.9 291.6L117.9 286.4L122.5 283.7Z","t":"s","d":11},{"p":"M136.7 286.4L136.7 291.6L132.2 294.3L127.6 291.6L127.6 286.4L132.2 283.7Z","t":"s","d":11},{"p":"M146.4 286.4L146.4 291.6L141.9 294.3L137.3 291.6L137.3 286.4L141.9 283.7Z","t":"s","d":11},{"p":"M262.9 286.4L262.9 291.6L258.4 294.3L253.8 291.6L253.8 286.4L258.4 283.7Z","t":"s","d":12},{"p":"M102.8 294.8L102.8 300.0L98.2 302.7L93.6 300.0L93.6 294.8L98.2 292.1Z","t":"s","d":12},{"p":"M112.5 294.8L112.5 300.0L107.9 302.7L103.3 300.0L103.3 294.8L107.9 292.1Z","t":"s","d":12},{"p":"M122.2 294.8L122.2 300.0L117.6 302.7L113.1 300.0L113.1 294.8L117.6 292.1Z","t":"s","d":12},{"p":"M131.9 294.8L131.9 300.0L127.3 302.7L122.8 300.0L122.8 294.8L127.3 292.1Z","t":"s","d":12}];
const FRAMES = ["......................................................................................................................................................4...........................................3...............................5...................................................................................................2...............................0...........................................1......................................................................................................................................................", "..................................................................................................................................444................44..................33.44...5...............333444..55..............3333....55.................33....555...................33.....50....................3.2..0000...............22.2...0000...............222210000...............22.11.000..................11................11...................................................................................................................................", "................................................................................................................44.44.............444..5.............444..5............3.33444..5555............3333344.555.............33333.4.5555.............3.333..0.505...................33...0.50...................3332000000...............2222...00000.............22222200000..............221120000.0...............1110..0............111.............11...................................................................................................................", "................................................................................................................44.44.5...........444.55............4444..5...........33.333444.5555............33333444555.5...........33333.3.5555............33.3333300505................33.33.000.00.................3.2300000000.0.............2232.0.00000.............22222000000............22221222000.00...........2..1100..00...........111..0..........11.1...........1.1...................................................................................................", ".....................................................................................................4.5........44.44.5...........444.55............3344..5...........33.333344.5555............33333444555.55..........33333.3.55555...........33.3333000555................33.33.000.00..0............333.2300000000.0............32233.0.00000...........3.22222000000............22221222000.00...........2..1100..00.........1.110..0.........111.1...........1.11...........1......................................................................................", ".......................................................................4...............44............445.......444.4455...........344.55............3344..5.55........33.33334445555............33333444555.55..........33333.0.05555...........33.3330000555...............333.33.000.05..0............333.2300000000.00.........3.22230.0.00000...........3.33332000000............22221220000.00...........2..1100..00.0......21.110.00.........111.1100......111.11..0.......11..1............11.....................................................................", ".......................................................................4..............444............445.......444.4455.........4.344.55............3344..5.55........33.33333445555............33333444555.555.........33333.0.05555.50........33.3333000555..05...........333.33.000.00..005..........333.2303000000.00.........3.23233.2.00000...........3322332000000............32221120000.00.........2.2..1100..00.0...2..21.110.00.........111.110000....111.11..000.....111.1...........111..1........1.1.......................................................", ".......................................................................44............4444............455.......444.4455.........4.344.55............3344..5.55........33.33333445555............33333004555.5505........33333.0.05555.00........33.3333000055.0055..........333.33.000.00..005..........333.3330000000.005........3.23223.2.00000...........3322332000000............322221000000000.......22.2..2100..00.0...2..21.111.00.........111.110000....111.11..000....1111.1..00.......111..1........111..........111..........................................", "..........................................................4...........444............4444............444.......44454455........44.344.55............3344..5.55.......333.33333445555............33333304055.5500........33333.0.05555.00........33.3333000005.0050.........3333.33.000.00..0055.........333.2233000000.000........3.23223.2.00000..........33322332000000............322232200000000.......22.2..2100..00.0...2..11.111.00.0......11111111000....111.11..0000...1111.1..00.......111..1........111..........111..........1...............................", ".........................................................44..........4444............4444..........5.444......444454455........44.344.45............3344..5.55.......333233333345555............33333304055.5500........33333.3.05555.00........33.3333300000.0050.........3333.23.000.00..0055.........333.2233000000.000.......33.23223.2.00000.........333322332000000............322232100000000......222.2..2100..00.0...2..21.111.00.0.0....211111110000...111.11..0000...1111.1..00.......111..1.......1111.........1111........111...............................", ".......................................................4444..........4444............4444.....44...5.444......444455455........44.334.45.........4..3344..5.55.......333233333345555...0........33333304055355000.......33333.3.00555.000.......33.3333300000.0000........33333.33.000.00.00055.........333.2230000000.000.......33.32220.2.00000.........333333332000000............322222100000000......222.2..2110..00.0..22..21.111.00.0.0....211111110000...111.11..00000..1111.1..0000.....111.11.00....1111.1.......111111......111...............................", ".............................................4.........4444..........4444.......4....4444.....44...5.444......444455455........44.335.44.........4..3344..5.555......333233333000555...0........33333300055355000.......33333.3.05555.0000......33.3333300050.00000.......33333.33.000.00.00055........3333.2230020000.000.......33.32230.2.00000........3333333332000000............322222200000000.....2222.2..2100..00.0..22..21.110.00.0.0....211111110000...111.11..00000..1111.1..0000.....111.11.0000..1111.1....0..111111.....11111......1......11.......1.......", "............................................44.........4444..........4444.....4.4....5444...4444..55.444......444455455........44.335.45...5.....4..3344..5.555.0....333233333000555...0........33333300055335000.......33333.3.05555.0000......33.3333300000.000000......33333.33.000.00.00000........3333.2230020000.000.......33.32230.2.00000........3333333333000000............322223300000000.....2222.2..2110..00.0..22..21.220.00.0.0....211111100000...211.11..00000..1111.1..00000....111.11.00000.1111.1..0.0..111111.....11111......111....11.......1......."];
const TEAMS = [{ n: '紅潮丸', c: '#FF5068' }, { n: '白鯨', c: '#EAF0FF' }, { n: '金波', c: '#FFD84A' }, { n: '青嵐', c: '#4F8BFF' }, { n: '若潮', c: '#3DF29A' }, { n: '藤波', c: '#C77DFF' }];
const PLAYS = [312, 241, 268, 295, 188, 226];
const PLAY = 'M1 0h1v7H1zM2 1h1v5H2zM3 2h1v3H3zM4 3h1v1H4z', PAUSE = 'M1 0h2v7H1zM4 0h2v7H4z', AGAIN = 'M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v1H6zM5 3h2v1H5zM1 5h1v1H1zM2 6h3v1H2zM5 5h1v1H5z';
const reduce = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
// 12/25 0:00 開戦 = 1 行目・12/25 5:00〜1/5 5:00 の朝の集計 = 2〜13 行目（ny_days の day）
const dateOf = (d) => (d === 1 ? '12/25 0:00' : (d <= 8 ? '12/' + (23 + d) : '1/' + (d - 8)) + ' 5:00');
const cellsOf = (fr) => { const n = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < fr.length; i++) { const o = fr.charCodeAt(i) - 48; if (o >= 0 && o < 6) n[o] += GEO[i].t === 'c' || GEO[i].t === 'x' ? 5 : 1; } return n; };
const FINAL = cellsOf(FRAMES[FRAMES.length - 1]);
const SCORE = FINAL.map((c, t) => c * 100 + PLAYS[t] * 5);
const ORDER = [0, 1, 2, 3, 4, 5].sort((a, b) => SCORE[b] - SCORE[a]);
const fmt = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const parts = (x, cap, duel, boss, kill) => {
  const pts = [cap * 10, duel * 50, Math.round(boss * 500), kill * 50];
  return { score: fmt(pts.reduce((a, b) => a + b, 0)), parts: [{ k: '占領', n: cap + ' マス', pt: fmt(pts[0]) }, { k: '一騎打ち', n: duel + ' 勝', pt: fmt(pts[1]) }, { k: 'ボス', n: boss.toFixed(2) + ' 体分', pt: fmt(pts[2]) }, { k: 'とどめ', n: kill + ' 回', pt: fmt(pts[3]) }] };
};
// トロフィー（優勝・MVP ほか）はトーストで知らせ、この画面には出さない（12-19 先生）
const OTO = { k: 'TICKET', bg: '#FF5068', fg: '#FFFFFF', n: 'お年玉チケット', s: '1/7 に使える' };
const MINI = { k: 'TICKET', bg: '#EAF0FF', fg: '#14161C', n: 'ミニチケット', s: '1/7 に使える' };
const WHO = {
  '優勝チーム・6 日以上（お年玉）': { t: 0, days: 8, p: [12, 1, 0.21, 0], got: [OTO] },
  '優勝チーム・5 日以下': { t: 0, days: 4, p: [5, 0, 0.08, 0], got: [] },
  'ほかのチーム・11 日すべて（ミニ）': { t: 3, days: 11, p: [19, 3, 0.3, 1], got: [MINI] },
  'ほかのチーム': { t: 3, days: 7, p: [9, 1, 0.12, 0], got: [] },
  '全体の MVP（ほかのチーム）': { t: 3, days: 11, p: [26, 7, 0.55, 0], got: [MINI] },
};
class Component extends DCLogic {
  componentDidMount() {
    this.mq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    this.onMq = () => { if (reduce()) { this.stop(); this.setState({ day: 13 }); } };
    if (this.mq && this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);
    if (reduce()) this.setState({ day: 13 }); else this.play(1);
  }
  componentWillUnmount() { this.stop(); if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq); }
  stop() { if (this.timer) clearInterval(this.timer); this.timer = null; if (this.state && this.state.playing) this.setState({ playing: false }); }
  play(from) {
    this.stop();
    if (reduce()) { this.setState({ day: 13 }); return; }
    this.setState({ day: from, playing: true });
    this.timer = setInterval(() => {
      const d = ((this.state && this.state.day) || 1) + 1;
      if (d >= 13) { clearInterval(this.timer); this.timer = null; this.setState({ day: 13, playing: false }); } else this.setState({ day: d });
    }, 700);
  }
  renderVals() {
    const st = this.state || {}, day = st.day || 1, playing = !!st.playing, fr = FRAMES[day - 1], opened = Math.min(day, 12);
    const hex = GEO.map((g, i) => {
      const o = fr.charCodeAt(i) - 48;
      if (g.d > opened) return { d: g.p, f: 'rgba(234,246,255,.035)', s: 'none', w: 0 };
      if (g.t === 'r') return { d: g.p, f: '#26304A', s: '#06142C', w: 0.6 };
      if (o >= 0 && o < 6) return { d: g.p, f: TEAMS[o].c, s: g.t === 'b' || g.t === 'c' || g.t === 'x' ? '#FFFFFF' : '#06142C', w: g.t === 'b' || g.t === 'c' || g.t === 'x' ? 1.4 : 0.6 };
      if (g.t === 'c' || g.t === 'x') return { d: g.p, f: '#6A1A36', s: '#FF8A98', w: 1.2 };
      return { d: g.p, f: '#123A66', s: '#06142C', w: 0.6 };
    });
    const n = cellsOf(fr), tot = Math.max(1, n.reduce((a, b) => a + b, 0));
    const share = ORDER.map((t) => ({ c: TEAMS[t].c, w: (n[t] / tot * 100).toFixed(2) + '%' }));
    const isEnd = day === 13;
    const who = WHO[this.props.who] || WHO['優勝チーム・6 日以上（お年玉）'];
    const rank = ORDER.map((t, k) => ({
      no: String(k + 1), n: TEAMS[t].n, c: TEAMS[t].c, cells: String(FINAL[t]), plays: String(PLAYS[t]), score: fmt(SCORE[t]),
      me: t === who.t, bg: t === who.t ? 'rgba(85,189,206,.14)' : 'transparent', rs: k === 0 ? '12px' : '10px', rc: k === 0 ? '#FFD86B' : '#9FC3DA', sc: k === 0 ? '#FFD86B' : '#EAF6FF',
    }));
    const mv = parts(0, 26, 7, 0.55, 0), wm = parts(0, 31, 4, 0.62, 1);
    const mvps = [
      Object.assign({ k: '全体の MVP', n: 'なみのり', sheet: '/tree/newyear/story/wear/kaigara.png', t: TEAMS[3].n, c: TEAMS[3].c }, mv),
      Object.assign({ k: '優勝チームの MVP', n: 'うみねこ', sheet: '/tree/newyear/story/wear/plank.png', t: TEAMS[ORDER[0]].n, c: TEAMS[ORDER[0]].c }, wm),
    ];
    const mp = parts(0, who.p[0], who.p[1], who.p[2], who.p[3]);
    const me = Object.assign({ t: TEAMS[who.t].n, c: TEAMS[who.t].c, rank: String(ORDER.indexOf(who.t) + 1), days: String(who.days),
      pips: Array.from({ length: 11 }, (_, k) => ({ c: k < who.days ? '#55BDCE' : 'rgba(234,246,255,.12)' })),
      got: who.got, hasGot: who.got.length > 0, hasTicket: who.got.length > 0 }, mp);
    return {
      hex, share, isEnd, day: String(day), date: dateOf(day),
      chip: day === 1 ? 'START' : isEnd ? 'END' : 'DAY ' + day, chipBg: isEnd ? '#FFD86B' : 'rgba(0,229,255,.18)', chipFg: isEnd ? '#1A0E00' : '#BFF6FF',
      mapLabel: dateOf(day) + 'の盤面 ' + ORDER.map((t) => TEAMS[t].n + ' ' + n[t] + ' マス').join('・'),
      playIcon: playing ? PAUSE : isEnd ? AGAIN : PLAY, playLabel: playing ? '止める' : isEnd ? 'はじめから再生' : '再生',
      toggle: () => (playing ? this.stop() : this.play(isEnd ? 1 : day)),
      seek: (e) => { this.stop(); this.setState({ day: Math.max(1, Math.min(13, Number(e.target.value) || 1)) }); },
      win: { n: TEAMS[ORDER[0]].n, c: TEAMS[ORDER[0]].c, score: fmt(SCORE[ORDER[0]]) },
      rank, mvps, me,
    };
  }
}
      return Component;
    },
  },
  "K03c_boss_thumb": {
    tpl: "<div style=\"position:relative;width:390px;height:844px;overflow:hidden;background:#071838;color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;inset:0;animation:{{wAnim}}\">\n<img class=\"pix\" src=\"/tree/newyear/duel/bg.png\" alt=\"\" style=\"position:absolute;left:0;top:0;width:390px;height:798px\">\n<div aria-hidden=\"true\" style=\"position:absolute;inset:0;pointer-events:none\">\n<sc-for list=\"{{snow}}\" as=\"f\" hint-placeholder-count=\"0\"><div style=\"position:absolute;top:-9px;{{f.x}};animation:{{f.fall}}\"><div style=\"width:{{f.s}};height:{{f.s}};background:{{f.c}};opacity:{{f.o}};animation:{{f.sway}}\"></div></div></sc-for>\n</div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;width:390px;height:140px;background:linear-gradient(180deg,rgba(2,5,14,.88),rgba(2,5,14,0));pointer-events:none\"></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:640px;width:390px;height:204px;background:linear-gradient(0deg,rgba(2,5,14,.92),rgba(2,5,14,0));pointer-events:none\"></div>\n\n<div style=\"position:absolute;left:76px;top:128px;width:20px;height:20px;overflow:hidden;opacity:{{bc.op}};animation:{{bc.land}}\"><img class=\"pix\" src=\"/tree/newyear/duel/coin.png\" alt=\"{{bc.alt}}\" style=\"position:absolute;left:0;top:0;max-width:none;width:140px;height:20px;transform:{{bc.tf}};animation:{{bc.spin}}\"></div>\n<div style=\"position:absolute;left:60px;top:154px;width:52px;height:52px;animation:{{telAnim}}\"><div style=\"position:absolute;left:3px;top:3px;width:46px;height:46px;background:#2A0A12;clip-path:polygon(28% 0,72% 0,100% 28%,100% 72%,72% 100%,28% 100%,0 72%,0 28%)\"></div><span class=\"tk {{telCls}}\" aria-hidden=\"true\"></span><img class=\"pix\" src=\"/tree/newyear/boss/tel.png\" alt=\"\" style=\"position:absolute;left:0;top:0;width:52px;height:52px\"></div>\n<button type=\"button\" onClick=\"{{tapTel}}\" aria-label=\"{{telBtnAria}}\" aria-expanded=\"{{telOpen}}\" style=\"position:absolute;left:60px;top:154px;width:52px;height:52px;padding:0;border:0;margin:0;background:transparent;cursor:pointer\"></button>\n<span class=\"rj\" role=\"img\" aria-label=\"{{telAria}}\" style=\"position:absolute;left:10px;top:162px;width:48px;text-align:right;font-size:34px;font-weight:700;line-height:1;color:#FF5068;text-shadow:0 0 12px rgba(255,80,104,.6)\">{{telTxt}}</span>\n\n<div style=\"position:absolute;left:136px;top:112px;width:240px;height:240px;animation:{{bMove}}\">\n<div style=\"position:absolute;inset:0;animation:{{bShake}}\">\n<div style=\"position:absolute;inset:0;overflow:hidden\">\n<div style=\"position:absolute;left:0;top:0;width:720px;height:240px;animation:{{bIdle}}\">\n<img class=\"pix\" src=\"/tree/brand/ev/newyear/manual/24d580be1d3114af503624ca071044a7.png\" alt=\"チョウチンアンコウ\" style=\"position:absolute;left:0;top:0;max-width:none;width:720px;height:240px\">\n<img class=\"pix\" src=\"/tree/brand/ev/newyear/manual/efc053a8de7d3717328f5ebe1b3c182c.png\" alt=\"\" style=\"position:absolute;left:0;top:0;max-width:none;width:720px;height:240px;opacity:0;animation:{{bFlash}}\">\n</div>\n</div>\n</div>\n</div>\n\n<div style=\"position:absolute;left:8px;top:450px;width:228px;height:168px;animation:{{pMove}}\">\n<div style=\"position:absolute;inset:0;transform-origin:114px 110px;animation:{{pSpin}}\">\n<div style=\"position:absolute;inset:0;overflow:hidden\">\n<div style=\"position:absolute;left:0;top:0;width:2052px;height:168px;animation:{{pPose}}\">\n<img class=\"pix\" src=\"/tree/newyear/duel/bas_sheet.png\" alt=\"〇〇バスピス\" style=\"position:absolute;left:0;top:0;max-width:none;width:2052px;height:168px\">\n<img class=\"pix\" src=\"/tree/brand/ev/newyear/manual/5c9468386b46039611b5e114476116b8.png\" alt=\"\" style=\"position:absolute;left:0;top:0;max-width:none;width:2052px;height:168px;opacity:0;animation:{{pFlash}}\">\n</div>\n</div>\n</div>\n</div>\n\n<sc-for list=\"{{slots}}\" as=\"sl\" hint-placeholder-count=\"2\"><div style=\"position:absolute;left:{{sl.l}};top:{{sl.t}};width:98px;height:136px\">\n<div style=\"position:absolute;left:-10px;top:0;width:118px;height:20px;display:flex;justify-content:center;align-items:center;gap:6px;white-space:nowrap\">\n<sc-if value=\"{{sl.hasPow}}\" hint-placeholder-val=\"{{ true }}\"><span class=\"rj\" style=\"font-size:30px;font-weight:700;line-height:20px;color:{{sl.numInk}};text-shadow:{{sl.numGlow}};animation:{{sl.powAnim}}\">{{sl.pow}}</span></sc-if>\n<div style=\"display:flex;flex:none;gap:3px\">\n<sc-for list=\"{{sl.coins}}\" as=\"c\" hint-placeholder-count=\"2\"><div style=\"position:relative;flex:none;width:20px;height:20px;overflow:hidden;opacity:{{c.op}};animation:{{c.land}}\"><img class=\"pix\" src=\"/tree/newyear/duel/coin.png\" alt=\"{{c.alt}}\" style=\"position:absolute;left:0;top:0;max-width:none;width:140px;height:20px;transform:{{c.tf}};animation:{{c.spin}}\"></div></sc-for>\n</div>\n</div>\n<button type=\"button\" onClick=\"{{sl.tap}}\" aria-label=\"{{sl.aria}}\" aria-expanded=\"{{sl.open}}\" style=\"position:absolute;left:10px;top:26px;width:78px;height:78px;padding:0;border:0;margin:0;background:transparent;cursor:pointer\">\n<img class=\"pix\" src=\"{{sl.src}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:78px;height:78px\">\n<img class=\"pix\" src=\"{{sl.frame}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:78px;height:78px\">\n</button>\n<div aria-hidden=\"true\" style=\"position:absolute;left:2px;top:112px;width:94px;height:24px;background:{{sl.ink}};clip-path:polygon(10px 0,100% 0,84px 100%,0 100%)\"></div>\n<span aria-hidden=\"true\" style=\"position:absolute;left:3px;top:113px;width:92px;height:22px;background:#0A0A0C;clip-path:polygon(10px 0,100% 0,82px 100%,0 100%);display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;line-height:1;white-space:nowrap\"><span class=\"rj\" style=\"font-size:15px;font-weight:700;color:{{sl.ink}}\">{{sl.no}}</span>{{sl.name}}</span>\n</div></sc-for>\n\n<sc-for list=\"{{fxs}}\" as=\"e\" hint-placeholder-count=\"0\"><div aria-hidden=\"true\" style=\"position:absolute;left:{{e.l}};top:{{e.t}};width:{{e.w}};height:{{e.w}};overflow:hidden;pointer-events:none\"><img class=\"pix\" src=\"{{e.src}}\" alt=\"\" style=\"position:absolute;left:0;top:0;max-width:none;width:{{e.sw}};height:{{e.w}};animation:{{e.anim}}\"></div></sc-for>\n<sc-for list=\"{{pops}}\" as=\"p\" hint-placeholder-count=\"0\"><span style=\"position:absolute;{{p.st}};font-family:'Press Start 2P','DotGothic16',monospace;line-height:1;text-shadow:3px 0 #02050E,-3px 0 #02050E,0 3px #02050E,0 -3px #02050E,3px 3px #02050E,-3px 3px #02050E,3px -3px #02050E,-3px -3px #02050E;animation:pop .8s ease-out forwards;pointer-events:none;white-space:nowrap\">{{p.t}}</span></sc-for>\n<sc-if value=\"{{hasTotal}}\" hint-placeholder-val=\"{{ false }}\"><div aria-hidden=\"true\" style=\"position:absolute;left:116px;top:176px;width:280px;display:flex;flex-direction:column;align-items:center;gap:10px;pointer-events:none;transform-origin:140px 50px;animation:totalSlam 1.5s ease-out forwards\">\n<span class=\"px\" style=\"font-size:11px;line-height:1;letter-spacing:.3em;text-indent:.3em;color:#FFF3C4;text-shadow:2px 2px 0 #02050E\">TOTAL</span>\n<span class=\"px totalNum\" style=\"font-size:52px;line-height:1\">{{totalTxt}}</span>\n</div></sc-if>\n</div>\n\n<span style=\"position:absolute;left:20px;top:26px;font-size:13px;line-height:1;letter-spacing:.12em;color:#C8D2F0\">チョウチンアンコウ</span>\n<div style=\"position:absolute;left:142px;top:364px;width:236px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:15px 3px\"><sc-for list=\"{{bossSt}}\" as=\"st\" hint-placeholder-count=\"1\"><button type=\"button\" onClick=\"{{st.tap}}\" aria-label=\"{{st.aria}}\" aria-expanded=\"{{st.open}}\" style=\"height:44px;margin:-10px 0;padding:0 6px;border:0;background:transparent;color:inherit;font:inherit;display:flex;align-items:center;cursor:pointer\"><span class=\"chip14 {{st.cls}}\"><span class=\"{{st.ic}}\" aria-hidden=\"true\" style=\"background-position:{{st.pos}}\"></span><span class=\"px\" style=\"font-size:16px;line-height:1;color:#F4F7FF;padding:0 6px 0 3px\">{{st.n}}</span></span></button></sc-for></div>\n<div style=\"position:absolute;right:16px;top:20px;display:flex;align-items:center;gap:8px\"><sc-if value=\"{{tmOn}}\" hint-placeholder-val=\"{{ true }}\"><span role=\"timer\" aria-label=\"{{tmAria}}\" class=\"rj\" style=\"height:26px;box-sizing:border-box;padding:0 12px 0 10px;border-radius:13px;border:1px solid {{tmBd}};background:rgba(2,5,14,.6);display:flex;align-items:center;gap:6px;color:{{tmInk}};white-space:nowrap;animation:{{tmAnim}}\"><svg viewBox=\"0 0 12 12\" width=\"13\" height=\"13\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"6.6\" r=\"4.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"></circle><path d=\"M6 4.2V6.8L7.6 7.9M4.6 1H7.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"></path></svg><span style=\"font-size:17px;font-weight:700;line-height:1;letter-spacing:.04em\">{{tmTxt}}</span></span></sc-if><span class=\"rj\" role=\"img\" aria-label=\"{{roundAria}}\" style=\"height:26px;padding:0 12px;border-radius:13px;border:1px solid rgba(232,238,255,.35);background:rgba(2,5,14,.6);font-size:15px;font-weight:600;line-height:26px;letter-spacing:.08em;color:#C8D2F0;white-space:nowrap\">ROUND <span style=\"color:#FFD86B\">{{roundTxt}}</span>/8</span></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:20px;top:58px;width:288px;height:6px;border-radius:3px;background:rgba(232,238,255,.16);overflow:hidden\">\n<div style=\"position:absolute;inset:0;background:#FFF3C4;transform-origin:left;transform:{{gS}};transition:transform .5s ease-out .35s\"></div>\n<div style=\"position:absolute;inset:0;background:#FF5068;transform-origin:left;transform:{{gS}};transition:transform .15s steps(2,end)\"></div>\n</div>\n<span class=\"rj\" role=\"img\" aria-label=\"{{gAria}}\" style=\"position:absolute;right:16px;top:48px;text-align:right;font-size:22px;font-weight:700;line-height:1;color:#FFFFFF\">{{gTxt}}</span>\n\n<span style=\"position:absolute;left:20px;top:706px;font-size:13px;line-height:1;letter-spacing:.12em;color:#C8D2F0\">〇〇バスピス</span>\n<div style=\"position:absolute;left:12px;top:636px;width:162px;display:flex;flex-wrap:wrap;gap:15px 3px\"><sc-for list=\"{{meSt}}\" as=\"st\" hint-placeholder-count=\"1\"><button type=\"button\" onClick=\"{{st.tap}}\" aria-label=\"{{st.aria}}\" aria-expanded=\"{{st.open}}\" style=\"height:44px;margin:-10px 0;padding:0 6px;border:0;background:transparent;color:inherit;font:inherit;display:flex;align-items:center;cursor:pointer\"><span class=\"chip14 {{st.cls}}\"><span class=\"{{st.ic}}\" aria-hidden=\"true\" style=\"background-position:{{st.pos}}\"></span><span class=\"px\" style=\"font-size:16px;line-height:1;color:#F4F7FF;padding:0 6px 0 3px\">{{st.n}}</span></span></button></sc-for></div>\n<sc-if value=\"{{hasTip}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" onClick=\"{{closeTip}}\" aria-live=\"polite\" style=\"position:absolute;left:20px;top:{{tip.top}};max-width:350px;box-sizing:border-box;padding:8px 12px;border:1px solid {{tip.ink}};background:#0A1328;color:#E8EEFF;font:inherit;text-align:left;display:flex;flex-direction:column;gap:4px;cursor:pointer\"><span style=\"font-size:13px;line-height:1.2;color:{{tip.ink}}\">{{tip.name}}</span><span style=\"font-size:12px;line-height:1.4;color:#C8D2F0\">{{tip.eff}}</span></button></sc-if>\n<div aria-hidden=\"true\" style=\"position:absolute;left:20px;top:726px;width:150px;height:6px;border-radius:3px;background:rgba(232,238,255,.16);overflow:hidden\">\n<div style=\"position:absolute;inset:0;background:#FFF3C4;transform-origin:left;transform:{{hpS}};transition:transform .5s ease-out .35s\"></div>\n<div style=\"position:absolute;inset:0;background:{{hpCol}};transform-origin:left;transform:{{hpS}};transition:transform .15s steps(2,end)\"></div>\n</div>\n<span class=\"rj\" role=\"img\" aria-label=\"{{hpAria}}\" style=\"position:absolute;left:20px;top:740px;font-size:26px;font-weight:700;line-height:1;color:#FFFFFF\">{{hpTxt}}<span style=\"font-size:15px;color:#8A9AC8\">/120</span></span>\n<button type=\"button\" onClick=\"{{doReset}}\" style=\"position:absolute;left:14px;top:786px;height:44px;padding:0 14px;border:1px solid rgba(232,238,255,.35);border-radius:22px;background:rgba(2,5,14,.6);color:#C8D2F0;font:inherit;font-size:13px;cursor:pointer;opacity:{{idleOp}}\">撤退</button>\n\n<div style=\"position:absolute;left:278px;top:648px;width:100px;height:100px;opacity:{{engOp}}\">\n<svg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;transform-origin:50px 50px;animation:{{engPulse}}\"><polygon points=\"30.9,4.0 69.1,4.0 96.0,30.9 96.0,69.1 69.1,96.0 30.9,96.0 4.0,69.1 4.0,30.9\" fill=\"none\" stroke=\"#FFD86B\" stroke-width=\"2\"></polygon></svg>\n<svg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;transform-origin:50px 50px;animation:{{engSpin}}\"><polygon points=\"29.7,1.0 70.3,1.0 99.0,29.7 99.0,70.3 70.3,99.0 29.7,99.0 1.0,70.3 1.0,29.7\" fill=\"none\" stroke=\"rgba(255,216,107,.55)\" stroke-width=\"1\"></polygon><path d=\"M50 0V7M50 93V100M0 50H7M93 50H100\" stroke=\"#FFD86B\" stroke-width=\"2\"></path></svg>\n<button type=\"button\" onClick=\"{{go}}\" aria-label=\"ENGAGE\" style=\"position:absolute;left:8px;top:8px;width:84px;height:84px;border:0;padding:0;background:#FFD86B;clip-path:polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%);overflow:hidden;cursor:pointer\">\n<span aria-hidden=\"true\" style=\"position:absolute;left:3px;top:3px;width:78px;height:78px;background:#0A0A0C;clip-path:polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%)\"></span>\n<span aria-hidden=\"true\" style=\"position:absolute;left:-40px;top:0;width:20px;height:84px;background:rgba(255,216,107,.22);animation:{{engSheen}}\"></span>\n<span class=\"rj\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:31px;width:84px;text-align:center;font-size:19px;font-weight:700;letter-spacing:.1em;text-indent:.1em;line-height:1;color:#FFD86B\">ENGAGE</span>\n</button>\n</div>\n\n<sc-if value=\"{{endOpen}}\" hint-placeholder-val=\"{{ false }}\"><a ref=\"{{endRef}}\" style=\"position:absolute;left:0;top:384px;width:390px;height:68px;box-sizing:border-box;background:rgba(2,5,14,.9);border-top:1px solid {{endInk}};border-bottom:1px solid {{endInk}};text-decoration:none;display:flex;align-items:center;justify-content:center;gap:14px\"><span class=\"px\" style=\"font-size:16px;letter-spacing:.1em;color:{{endInk}}\">{{endEn}}</span><span style=\"font-size:15px;color:#E8EEFF\">結果へ ▶</span></a></sc-if>\n<sc-if value=\"{{menuOpen}}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"dialog\" aria-label=\"{{sheetTitle}}\" style=\"position:absolute;left:0;right:0;bottom:0;height:204px;box-sizing:border-box;border-top:1.5px solid #E6B65C;background:#0A1328;padding:10px 16px 16px;display:flex;flex-direction:column;gap:10px;animation:{{sheetAnim}}\">\n<div style=\"display:flex;align-items:center;justify-content:space-between;height:36px\">\n<span style=\"font-size:13px;color:#A9B6DC\">{{sheetTitle}}</span>\n<button type=\"button\" onClick=\"{{closeMenu}}\" aria-label=\"閉じる\" style=\"width:44px;height:36px;border:0;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 3L13 13M13 3L3 13\" stroke=\"#E8EEFF\" stroke-width=\"1.6\" fill=\"none\"></path></svg></button>\n</div>\n<div style=\"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px\">\n<sc-for list=\"{{menu}}\" as=\"m\" hint-placeholder-count=\"4\"><button type=\"button\" onClick=\"{{m.pick}}\" aria-pressed=\"{{m.on}}\" style=\"height:66px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0 4px;border:1.5px solid {{m.bd}};background:{{m.bg}};color:#E8EEFF;font:inherit;font-size:11px;cursor:pointer;min-width:0\">\n<img class=\"pix\" src=\"{{m.src}}\" alt=\"\" style=\"width:39px;height:39px\">\n<span style=\"white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%\">{{m.short}}</span>\n</button></sc-for>\n</div>\n<div style=\"display:flex;flex-direction:column;gap:6px;border-top:1px solid #1C2C58;padding-top:10px\">\n<div style=\"display:flex;align-items:center;gap:12px\">\n<span style=\"font-size:16px;line-height:1.2\">{{det.name}}</span>\n<div style=\"display:flex;align-items:center;gap:8px\">\n<sc-for list=\"{{det.coins}}\" as=\"dc\" hint-placeholder-count=\"2\"><div style=\"display:flex;align-items:center;gap:3px\"><div style=\"width:20px;height:20px;overflow:hidden\"><img class=\"pix\" src=\"/tree/newyear/duel/coin.png\" alt=\"\" style=\"max-width:none;width:140px;height:20px\"></div><span class=\"px\" style=\"font-size:9px;color:#FFF3C4\">{{dc.p}}</span></div></sc-for>\n</div>\n</div>\n<span style=\"font-size:13px;line-height:1.4;color:#C8D2F0\">{{det.eff}}</span>\n</div>\n</div>\n</sc-if>\n\n<sc-if value=\"{{qOpen}}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"dialog\" aria-label=\"{{q.aria}}\" style=\"position:absolute;left:0;right:0;bottom:0;height:452px;box-sizing:border-box;border-top:1.5px solid {{q.line}};background:#0A1328;padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px;animation:{{sheetAnim}}\">\n<div style=\"display:flex;align-items:center;gap:12px;height:40px\">\n<img class=\"pix\" src=\"{{q.src}}\" alt=\"{{q.name}}\" style=\"width:39px;height:39px;flex:none\">\n<div style=\"flex:1;display:flex;gap:6px\">\n<sc-for list=\"{{q.coins}}\" as=\"c\" hint-placeholder-count=\"2\"><div style=\"display:flex;flex-direction:column;align-items:center;gap:4px\"><div style=\"position:relative;width:20px;height:20px;overflow:hidden\"><img class=\"pix\" src=\"/tree/newyear/duel/coin.png\" alt=\"{{c.alt}}\" style=\"position:absolute;left:0;top:0;max-width:none;width:140px;height:20px;transform:{{c.tf}};animation:{{c.spin}}\"></div><div style=\"width:12px;height:2px;background:#FFD86B;opacity:{{c.caret}}\"></div></div></sc-for>\n</div>\n<span class=\"px\" style=\"font-size:12px;color:#E8EEFF\">{{q.prog}}</span>\n<button type=\"button\" onClick=\"{{q.mk.tog}}\" aria-pressed=\"{{q.mk.on}}\" style=\"height:26px;flex:none;box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;padding:0 9px 0 6px;margin:0;border:1px {{q.mk.bs}} {{q.mk.bc}};background:{{q.mk.bg}};color:{{q.mk.ink}};font-family:'DotGothic16','Hiragino Sans',sans-serif;font-size:11px;line-height:1;cursor:pointer;white-space:nowrap\"><span style=\"width:14px;height:14px;box-sizing:border-box;border:1.5px solid {{q.mk.ink}};background:{{q.mk.box}};display:flex;align-items:center;justify-content:center\"><sc-if value=\"{{q.mk.is}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.2 6.3 4.8 8.8 9.8 3.4\" fill=\"none\" stroke=\"#14161C\" stroke-width=\"2\" stroke-linecap=\"square\"></path></svg></sc-if></span>あとで復習</button>\n</div>\n<div style=\"flex:1;min-height:0;box-sizing:border-box;border:1px dashed rgba(232,238,255,.3);display:flex;align-items:center;justify-content:center;font-size:13px;color:#A9B6DC\">{{q.ph}}</div>\n<div style=\"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px\">\n<sc-for list=\"{{q.opts}}\" as=\"o\" hint-placeholder-count=\"4\"><button type=\"button\" onClick=\"{{o.pick}}\" aria-label=\"{{o.aria}}\" class=\"px\" style=\"height:56px;border:1.5px solid rgba(232,238,255,.35);background:#050B1C;color:#E8EEFF;font-size:14px;cursor:pointer\">{{o.t}}</button></sc-for>\n</div>\n</div>\n</sc-if>\n</div>",
    css: "body{margin:0}\n@keyframes tmBlink{50%{opacity:.4}}\n.px{font-family:'Press Start 2P',monospace}\n.pix{image-rendering:pixelated;display:block}\n@keyframes mochi{0%{transform:translateX(0)}12.5%{transform:translateX(-1596px)}25%{transform:translateX(-228px)}37.5%{transform:translateX(-1824px)}50%{transform:translateX(-456px)}62.5%{transform:translateX(-1596px)}75%{transform:translateX(-684px)}87.5%{transform:translateX(-1824px)}100%{transform:translateX(0)}}\n@keyframes bigPose{0%{transform:translateX(-912px)}8%{transform:translateX(-1368px)}24%{transform:translateX(-1140px)}34%{transform:translateX(-1824px)}40%{transform:translateX(0)}62%{transform:translateX(0)}66%{transform:translateX(-1140px)}78%{transform:translateX(-1368px)}86%{transform:translateX(-1824px)}93%{transform:translateX(-1596px)}100%{transform:translateX(0)}}\n@keyframes bigMove{0%{transform:translate(0,0)}8%{transform:translate(0,6px)}10%{transform:translate(1px,6px)}12%{transform:translate(-1px,6px)}14%{transform:translate(1px,6px)}16%{transform:translate(-1px,6px)}18%{transform:translate(1px,6px)}20%{transform:translate(0,6px)}24%{transform:translate(0,-60px)}40%{transform:translate(0,-180px)}62%{transform:translate(0,-190px)}66%{transform:translate(0,-140px)}78%{transform:translate(0,0)}86%{transform:translate(0,-14px)}93%{transform:translate(0,0)}100%{transform:translate(0,0)}}\n@keyframes bigSpin{0%{transform:rotate(0)}42%{transform:rotate(90deg)}46%{transform:rotate(180deg)}50%{transform:rotate(270deg)}54%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}\n@keyframes hurtPose{0%{transform:translateX(-1368px)}30%{transform:translateX(-912px)}60%{transform:translateX(-1596px)}100%{transform:translateX(0)}}\n@keyframes hurtMove{0%{transform:translateX(0)}20%{transform:translateX(-14px)}60%{transform:translateX(-6px)}100%{transform:translateX(0)}}\n@keyframes bumpPose{0%{transform:translateX(-1596px)}40%{transform:translateX(-1824px)}100%{transform:translateX(0)}}\n@keyframes blinkW{0%{opacity:1}20%{opacity:0}40%{opacity:1}60%{opacity:0}100%{opacity:0}}\n@keyframes bossIdle{0%{transform:translateX(0)}25%{transform:translateX(-240px)}50%{transform:translateX(0)}75%{transform:translateX(-480px)}100%{transform:translateX(0)}}\n@keyframes bshake{0%{transform:translateX(0)}25%{transform:translateX(8px)}50%{transform:translateX(-6px)}75%{transform:translateX(3px)}100%{transform:translateX(0)}}\n@keyframes bshakeBig{0%{transform:translateX(0)}25%{transform:translateX(16px)}50%{transform:translateX(-12px)}75%{transform:translateX(6px)}100%{transform:translateX(0)}}\n@keyframes bflash{0%{opacity:1}100%{opacity:0}}\n@keyframes lunge{0%{transform:translate(0,0) scale(1)}45%{transform:translate(0,-10px) scale(.95)}75%{transform:translate(-162px,114px) scale(1.15)}100%{transform:translate(0,0) scale(1)}}\n@keyframes wshake{0%{transform:translate(0,0)}25%{transform:translate(-5px,3px)}50%{transform:translate(4px,-3px)}75%{transform:translate(-2px,2px)}100%{transform:translate(0,0)}}\n@keyframes wshakeBig{0%{transform:translate(0,0)}25%{transform:translate(-9px,6px)}50%{transform:translate(8px,-6px)}75%{transform:translate(-4px,3px)}100%{transform:translate(0,0)}}\n@keyframes cspinS{0%{transform:translateX(0)}8.33%{transform:translateX(-20px)}16.66%{transform:translateX(-40px)}25%{transform:translateX(-60px)}33.33%{transform:translateX(-80px)}41.66%{transform:translateX(-100px)}50%{transform:translateX(-120px)}58.33%{transform:translateX(-100px)}66.66%{transform:translateX(-80px)}75%{transform:translateX(-60px)}83.33%{transform:translateX(-40px)}91.66%{transform:translateX(-20px)}100%{transform:translateX(0)}}\n@keyframes snowfall{0%{transform:translateY(0)}100%{transform:translateY(879px)}}\n@keyframes sway{0%{transform:translateX(0)}50%{transform:translateX(6px)}100%{transform:translateX(0)}}\n.icD,.icB{display:block;width:24px;height:24px;flex:none;background-repeat:no-repeat;image-rendering:pixelated}\n.icD{background-image:url(/tree/newyear/duel/debuff.png);background-size:192px 24px}\n.icB{background-image:url(/tree/newyear/boss/buff.png);background-size:144px 24px}\n.chip14{display:flex;align-items:center;height:24px;background:#0A1328}\n.chipDoku{box-shadow:0 -3px 0 0 #C77DFF,0 3px 0 0 #C77DFF,-3px 0 0 0 #C77DFF,3px 0 0 0 #C77DFF,0 -6px 0 0 #02050E,0 6px 0 0 #02050E,-6px 0 0 0 #02050E,6px 0 0 0 #02050E,-3px -3px 0 0 #02050E,3px -3px 0 0 #02050E,-3px 3px 0 0 #02050E,3px 3px 0 0 #02050E,0 12px 0 0 rgba(2,5,14,.55)}\n.chipKo{box-shadow:0 -3px 0 0 #C9D6EA,0 3px 0 0 #C9D6EA,-3px 0 0 0 #C9D6EA,3px 0 0 0 #C9D6EA,0 -6px 0 0 #02050E,0 6px 0 0 #02050E,-6px 0 0 0 #02050E,6px 0 0 0 #02050E,-3px -3px 0 0 #02050E,3px -3px 0 0 #02050E,-3px 3px 0 0 #02050E,3px 3px 0 0 #02050E,0 12px 0 0 rgba(2,5,14,.55)}\n@keyframes fxrun{from{transform:translateX(0)}to{transform:translateX(-100%)}}\n@keyframes cland{0%{transform:translateY(-10px)}60%{transform:translateY(2px)}100%{transform:translateY(0)}}\n@keyframes punch{0%{transform:scale(1.5)}100%{transform:scale(1)}}\n@keyframes pop{0%{transform:translateY(12px) scale(.6);opacity:1}20%{transform:translateY(-6px) scale(1.15);opacity:1}75%{transform:translateY(-6px) scale(1);opacity:1}100%{transform:translateY(-22px) scale(1);opacity:0}}\n@keyframes blink{0%{opacity:1}25%{opacity:.25}50%{opacity:1}75%{opacity:.25}100%{opacity:1}}\n@keyframes sheetIn{from{transform:translateY(100%)}to{transform:translateY(0)}}\n.tk{position:absolute;left:3px;top:3px;width:46px;height:46px;background-size:360px 60px;background-repeat:no-repeat;image-rendering:pixelated;clip-path:polygon(28% 0,72% 0,100% 28%,100% 72%,72% 100%,28% 100%,0 72%,0 28%)}\n.tkSasoi{background-image:url(/tree/newyear/boss/fxb_sasoi.png);background-position:-140px -6px}\n.tkKiba{background-image:url(/tree/newyear/boss/fxb_kiba.png);background-position:-131px -6px}\n@keyframes totalSlam{0%{transform:scale(3.2);opacity:0}10%{transform:scale(.86);opacity:1}17%{transform:scale(1.14)}24%{transform:scale(1)}82%{transform:scale(1);opacity:1}100%{transform:translateY(-12px) scale(1);opacity:0}}\n.totalNum{background-image:linear-gradient(180deg,#FFFFFF 0%,#FFF3C4 28%,#FFD84A 50%,#B8741A 50%,#E6A52E 76%,#FFE9A0 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(3px 0 0 #02050E) drop-shadow(-3px 0 0 #02050E) drop-shadow(0 3px 0 #02050E) drop-shadow(0 -3px 0 #02050E) drop-shadow(5px 6px 0 #7A1024)}\n@keyframes totalIn{0%{opacity:0;transform:translateX(28px)}10%{opacity:1;transform:translateX(0)}82%{opacity:1;transform:translateX(0)}100%{opacity:0;transform:translateY(-10px)}}\n@keyframes shJump{0%{transform:scale(1);opacity:.55}20%{transform:scale(1);opacity:.55}40%{transform:scale(.45);opacity:.3}62%{transform:scale(.45);opacity:.3}78%{transform:scale(1);opacity:.55}100%{transform:scale(1);opacity:.55}}\n@keyframes shFade{0%{opacity:.55}45%{opacity:.55}75%{opacity:.12}100%{opacity:.55}}\n@keyframes sheen{0%{transform:translateX(0) skewX(-17deg)}28%{transform:translateX(200px) skewX(-17deg)}100%{transform:translateX(200px) skewX(-17deg)}}\n@keyframes lineIn{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\n@keyframes engSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}\n@keyframes engPulse{0%{transform:scale(.92);opacity:.8}70%{transform:scale(1.28);opacity:0}100%{transform:scale(1.28);opacity:0}}\n@keyframes engSheen{0%{transform:translateX(0) skewX(-17deg)}30%{transform:translateX(170px) skewX(-17deg)}100%{transform:translateX(170px) skewX(-17deg)}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  componentDidMount() {
    this.t0 = Date.now(); this.tmIv = setInterval(() => this.tmTick(), 250);
    this.W = new Set(); this.fast = false; this.pid = 0; this.answerR = null; this.busy = false; this.auto = false; this.autoI = 0;
    this.init();
    try { this.rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { this.rm = false; }
    this.setState({ ready: 1 });
  }
  componentWillUnmount() { clearInterval(this.tmIv); if (this.W) this.W.forEach((o) => clearTimeout(o.t)); }
  init() { this.g = 1240; this.hp = 120; this.armor = 1; this.bp = 2; this.round = 3; this.CS = {}; this.PW = {}; this.done = null; if (this.endT) clearTimeout(this.endT); }
  SK() {
    return {
      tackle: { name: '体当たり', c: [2, 2], src: '/tree/newyear/duel/sk_tackle.png', eff: '効果なし' },
      fang: { name: '毒牙', c: [2, 2], src: '/tree/newyear/duel/sk_fang.png', eff: '1 ヒットごとにボスの毒 +1' },
      chain: { name: 'チェインライトニング', c: [1, 1, 1, 1], src: '/tree/newyear/duel/sk_chain.png', eff: '裏が出たら、そこから先は当たらない' },
      guard: { name: '防御', c: [0], guard: true, src: '/tree/newyear/duel/sk_guard.png', eff: '表ならボスの攻撃を防ぐ' }
    };
  }
  keys() { const s = this.state || {}; return [s.s1 || 'tackle', s.s2 || 'guard']; }
  guardNo() { const SK = this.SK(), k = this.keys(); return SK[k[0]].guard ? 1 : SK[k[1]].guard ? 2 : 0; }
  wait(ms) {
    if (this.fast || this.rm) return Promise.resolve();
    return new Promise((r) => { const o = { r }; o.t = setTimeout(() => { this.W.delete(o); r(); }, ms); this.W.add(o); });
  }
  anim(field, val) {
    const o = {}; o[field] = 'none'; this.setState(o);
    if (this.fast || this.rm) return;
    setTimeout(() => { const p = {}; p[field] = val; this.setState(p); }, 20);
  }
  pop(t, x, y, col, size) {
    if (this.fast || this.rm) return;
    const id = ++this.pid;
    this.setState({ pops: (this.state.pops || []).concat([{ id, t, st: 'left:' + x + 'px;top:' + y + 'px;color:' + col + ';font-size:' + Math.round(size * 1.5) + 'px' }]) });
    setTimeout(() => this.setState({ pops: (this.state.pops || []).filter((p) => p.id !== id) }), 900);
  }
  total(n) {
    if (this.fast || this.rm) return;
    const id = ++this.pid;
    this.setState({ total: { id, t: String(n) } });
    setTimeout(() => { if (this.state.total && this.state.total.id === id) this.setState({ total: null }); }, 1600);
  }
  // エフェクト = 12-14 の試作 14c で OK の絵（60×60 × 6 コマ・ボスの上 4 倍／バスピスの上 3 倍）。big（とどめの大きい当たり）は前のまま
  FXD() { return { tackle: { src: '/tree/newyear/duel/fx_tackle.png', n: 60, F: 6, d: 0.54, k: 4 }, fang: { src: '/tree/newyear/duel/fx_fang.png', n: 60, F: 6, d: 0.6, k: 4 }, zap: { src: '/tree/newyear/duel/fx_zap.png', n: 60, F: 6, d: 0.48, k: 4 }, guard: { src: '/tree/newyear/duel/fx_guard.png', n: 60, F: 6, d: 0.8, k: 3 }, bSasoi: { src: '/tree/newyear/boss/fxb_sasoi.png', n: 60, F: 6, d: 0.66, k: 3 }, bKiba: { src: '/tree/newyear/boss/fxb_kiba.png', n: 60, F: 6, d: 0.66, k: 3 }, big: { src: '/tree/brand/ev/newyear/manual/0e9f54b7318a87f89286ded103be330d.png', n: 80, F: 12, d: 0.8, k: 4 } }; }
  fx(kind, cx, cy) {
    if (this.fast || this.rm) return;
    const D = this.FXD()[kind], w = D.n * D.k, id = ++this.pid;
    const e = { id, src: D.src, l: Math.round(cx - w / 2) + 'px', t: Math.round(cy - w / 2) + 'px', w: w + 'px', sw: (w * D.F) + 'px', anim: 'fxrun ' + D.d + 's steps(' + D.F + ',end) forwards' };
    this.FXL = (this.FXL || []).concat([e]); this.setState({ fxs: this.FXL });
    setTimeout(() => { this.FXL = (this.FXL || []).filter((x) => x.id !== id); this.setState({ fxs: this.FXL }); }, D.d * 1000 + 80);
  }
  push() {
    const cs = {}, pw = {};
    Object.keys(this.CS).forEach((k) => { cs[k] = this.CS[k].map((c) => Object.assign({}, c)); });
    Object.keys(this.PW).forEach((k) => { pw[k] = this.PW[k]; });
    this.setState({ cs, pw });
  }
  ask(q) {
    this.setState({ q });
    if (this.auto) return this.wait(750).then(() => !![1, 1, 0, 1][(this.autoI++) % 4]);
    this.fast = false;
    return new Promise((r) => { this.answerR = (ok) => { this.answerR = null; r(ok); }; });
  }
  hitBoss(key, big, dmg) {
    const jx = Math.round(Math.random() * 40 - 20), jy = Math.round(Math.random() * 30 - 15);
    this.fx(key === 'chain' ? 'zap' : key === 'fang' ? 'fang' : 'tackle', 256 + jx, 232 + jy);
    if (big) this.fx('big', 256, 232);
    this.anim('bFlash', 'bflash ' + (big ? '.26s' : '.18s') + ' steps(2,end)');
    this.anim('bShake', (big ? 'bshakeBig .42s' : 'bshake .3s') + ' steps(4,end)');
    if (big) this.anim('wAnim', 'wshakeBig .4s steps(4,end)');
    this.g = Math.max(0, this.g - dmg); this.setState({ g: this.g });
    this.pop(String(dmg), 176 + Math.round(Math.random() * 120), 190 + Math.round(Math.random() * 60), '#FFF3C4', 16);
  }
  async attack(no) {
    const key = this.keys()[no - 1], sk = this.SK()[key], n = sk.c.length;
    this.CS[no] = sk.c.map((p) => ({ p, st: 'spin' })); this.push(); this.setState({ act: no });
    const ans = [];
    for (let i = 0; i < n; i++) ans.push(await this.ask({ kind: 'atk', no, i, n }));
    this.setState({ q: null }); await this.wait(320);
    let cum = 0, broken = false; const hits = [];
    this.PW[no] = 0; this.push();
    for (let i = 0; i < n; i++) {
      const ok = ans[i], hit = ok && !broken;
      if (!ok && key === 'chain') broken = true;
      if (hit) { cum += sk.c[i]; hits.push(cum * 8); }
      this.CS[no][i].st = ok ? 'h' : 't'; this.PW[no] = cum; this.push();
      this.anim('cl' + no + '_' + i, 'cland .3s ease-out');
      if (hit) this.anim('powAnim', 'punch .22s ease-out');
      await this.wait(300);
    }
    await this.wait(180);
    if (!hits.length) { this.pop('0', 246, 200, '#8A9AC8', 14); await this.wait(600); }
    else {
      this.anim('pMove', 'bigMove 1.2s ease-in-out'); this.anim('pPose', 'bigPose 1.2s step-end'); this.anim('pSpin', 'bigSpin 1.2s step-end'); this.anim('pSh', 'shJump 1.2s ease-in-out');
      await this.wait(940);
      let sum = 0;
      for (let j = 0; j < hits.length; j++) {
        const last = j === hits.length - 1; sum += hits[j];
        this.hitBoss(key, last, hits[j]);
        if (key === 'fang') { this.bp++; this.setState({ bp: this.bp }); }
        if (!last) await this.wait(150);
      }
      // 合計は最後に: 当たりが出きってから、大きな数字が落ちてきて画面が揺れる
      if (hits.length > 1) { await this.wait(380); this.total(sum); setTimeout(() => this.anim('wAnim', 'wshakeBig .4s steps(4,end)'), 150); await this.wait(1100); }
      else await this.wait(760);
      this.setState({ pPose: 'none', pMove: 'none', pSpin: 'none', pSh: 'none' });
    }
    this.setState({ act: 0 });
  }
  async defend() {
    const dmg = this.round % 3 === 0 ? 60 : 30, gno = this.guardNo();
    this.anim('telAnim', 'blink .52s steps(4,end)');
    await this.wait(560);
    let ok = false;
    this.setState({ bcoin: 'spin' });
    if (!gno) await this.wait(500);
    if (gno) {
      this.CS[gno] = [{ p: 0, st: 'spin' }]; this.push(); this.setState({ act: gno });
      ok = await this.ask({ kind: 'def', no: gno, i: 0, n: 1 });
      this.setState({ q: null }); await this.wait(320);
      this.CS[gno][0].st = ok ? 'h' : 't'; this.push(); this.anim('cl' + gno + '_0', 'cland .3s ease-out');
      await this.wait(320);
    }
    this.setState({ bcoin: ok ? 't' : 'h' }); this.anim('bcl', 'cland .3s ease-out');
    await this.wait(320);
    this.anim('bMove', 'lunge .56s ease-in'); this.anim('bSh', 'shFade .56s ease-in');
    await this.wait(420);
    this.fx(dmg === 60 ? 'bKiba' : 'bSasoi', 122, 537); // ボスのスキルの絵（試作 14c: 誘いの灯／牙の檻）
    if (ok || this.armor > 0) {
      if (!ok) { this.armor--; this.setState({ armor: this.armor }); }
      this.fx('guard', 208, 537); this.anim('pPose', 'bumpPose .4s step-end');
    } else {
      this.anim('wAnim', 'wshake .3s steps(4,end)'); this.anim('pMove', 'hurtMove .52s ease-out'); this.anim('pPose', 'hurtPose .52s step-end'); this.anim('pFlash', 'blinkW .52s steps(5,end)');
      this.hp = Math.max(0, this.hp - dmg); this.setState({ hp: this.hp }); this.pop(String(dmg), 98, 454, '#FF5068', 20);
    }
    await this.wait(700);
    this.setState({ pPose: 'none', pMove: 'none', pFlash: 'none', bMove: 'none', bSh: 'none', act: 0 });
  }
  async endRound() {
    if (this.bp > 0) {
      const d = this.bp * 10;
      this.anim('bFlash', 'bflash .18s steps(2,end)'); this.g = Math.max(0, this.g - d); this.setState({ g: this.g }); this.pop(String(d), 300, 176, '#C77DFF', 16);
      await this.wait(700);
    }
    this.round = Math.min(8, this.round + 1); this.CS = {}; this.PW = {};
    this.setState({ round: this.round, cs: {}, pw: {}, bcoin: 'idle' });
  }
  async run(auto) {
    if (this.busy || this.done) return; this.busy = true; this.auto = !!auto; this.autoI = 0; this.fast = false;
    this.CS = {}; this.PW = {};
    this.setState({ busy: true, menuOpen: false, open: 0, cs: {}, pw: {} });
    try {
      const k = this.keys(), SK = this.SK();
      // 終わり: ボスの残り 0 = 撃破（M09 へ）／自分の HP 0・8 ラウンド目が終わった = 結果（M06 へ）
      for (let no = 1; no <= 2 && this.g > 0; no++) if (!SK[k[no - 1]].guard) { await this.attack(no); await this.wait(350); }
      const last = this.round >= 8;
      if (this.g > 0) { await this.defend(); await this.wait(300); if (this.hp > 0) await this.endRound(); }
      const end = this.g <= 0 ? 'down' : this.hp <= 0 ? 'out' : last ? 'end' : null;
      if (end) { this.done = end; this.setState({ done: end }); this.toResult(); }
    } finally { this.busy = false; this.fast = false; this.auto = false; this.setState({ busy: false, q: null, act: 0 }); }
  }
  // 終わったら結果の画面へそのまま移る（下の帯のリンクを自動で押す。編集中は移らないので、帯を押せば移る）
  /* 行動を選ぶ時間（12-18 先生: 60 秒・過ぎたら戦闘を終える）。選んでいるあいだだけ数え、ENGAGE のあとは数え直す。Tweaks の秒数で早く見られる */
  tmTick() {
    if (this.props.still) { this.t0 = Date.now(); return; }  // 説明のムービーでは時間切れにしない
    if (this.busy || this.done) { this.t0 = Date.now(); if ((this.state || {}).tl != null) this.setState({ tl: null }); return; }
    const lim = Math.max(5, Number(this.props.limit) || 60), left = Math.max(0, lim - Math.floor((Date.now() - this.t0) / 1000));
    if (left !== (this.state || {}).tl) this.setState({ tl: left });
    if (left <= 0) { this.done = 'left'; this.setState({ done: 'left', menuOpen: false, open: 0 }); this.toResult(); }
  }
  toResult() {
    if (this.endT) clearTimeout(this.endT);
    this.endT = setTimeout(() => { try { if (this.endA && this.endA.click) this.endA.click(); } catch (e) {} }, this.rm ? 200 : 900);
  }
  skip() {
    this.fast = true;
    this.W.forEach((o) => { clearTimeout(o.t); o.r(); }); this.W.clear();
    this.FXL = []; this.setState({ pops: [], fxs: [], total: null, pPose: 'none', pMove: 'none', pSpin: 'none', pFlash: 'none', pSh: 'none', bSh: 'none', bMove: 'none', bShake: 'none', bFlash: 'none', wAnim: 'none', telAnim: 'none' });
    if (this.answerR) this.answerR(true);
  }
  renderVals() {
    const s = this.state || {};
    const tl = s.tl != null ? s.tl : Math.max(5, Number(this.props.limit) || 60);
    const SNOW = this.SNOW || (this.SNOW = [
      { x: 'left:360px', s: '2px', c: '#BFF4FF', o: '0.5', fall: 'snowfall 13s steps(293,end) -6.6s infinite', sway: 'sway 4s steps(2,end) -3.2s infinite' },
      { x: 'left:144px', s: '2px', c: '#BFD0F0', o: '0.5', fall: 'snowfall 10s steps(293,end) -4.5s infinite', sway: 'sway 3s steps(2,end) -1.8s infinite' },
      { x: 'left:348px', s: '2px', c: '#BFF4FF', o: '0.5', fall: 'snowfall 15s steps(293,end) -11.1s infinite', sway: 'sway 3s steps(2,end) -2.5s infinite' },
      { x: 'left:30px', s: '3px', c: '#DDE6FA', o: '0.9', fall: 'snowfall 7s steps(293,end) -6.2s infinite', sway: 'sway 5s steps(2,end) -2.2s infinite' },
      { x: 'left:180px', s: '2px', c: '#BFD0F0', o: '0.7', fall: 'snowfall 15s steps(293,end) -4.4s infinite', sway: 'sway 3s steps(2,end) -1.4s infinite' },
      { x: 'left:66px', s: '3px', c: '#BFD0F0', o: '0.9', fall: 'snowfall 9s steps(293,end) -2.3s infinite', sway: 'sway 3s steps(2,end) -0.2s infinite' },
      { x: 'left:309px', s: '2px', c: '#8FA8D8', o: '0.5', fall: 'snowfall 10s steps(293,end) -8.5s infinite', sway: 'sway 3s steps(2,end) -2.5s infinite' },
      { x: 'left:162px', s: '3px', c: '#FFFFFF', o: '0.9', fall: 'snowfall 7s steps(293,end) -3.3s infinite', sway: 'sway 3s steps(2,end) -1.7s infinite' },
      { x: 'left:210px', s: '3px', c: '#BFF4FF', o: '0.8', fall: 'snowfall 8s steps(293,end) -0.7s infinite', sway: 'sway 6s steps(2,end) -4.5s infinite' },
      { x: 'left:192px', s: '3px', c: '#DDE6FA', o: '0.9', fall: 'snowfall 9s steps(293,end) -0.9s infinite', sway: 'sway 6s steps(2,end) -1.1s infinite' },
      { x: 'left:345px', s: '2px', c: '#BFF4FF', o: '0.5', fall: 'snowfall 14s steps(293,end) -2.7s infinite', sway: 'sway 6s steps(2,end) -3.9s infinite' },
      { x: 'left:324px', s: '3px', c: '#BFF4FF', o: '0.8', fall: 'snowfall 7s steps(293,end) -0.0s infinite', sway: 'sway 4s steps(2,end) -0.7s infinite' },
      { x: 'left:78px', s: '2px', c: '#BFD0F0', o: '0.6', fall: 'snowfall 10s steps(293,end) -9.9s infinite', sway: 'sway 5s steps(2,end) -0.0s infinite' },
      { x: 'left:228px', s: '2px', c: '#BFD0F0', o: '0.5', fall: 'snowfall 13s steps(293,end) -1.0s infinite', sway: 'sway 4s steps(2,end) -0.1s infinite' },
      { x: 'left:351px', s: '2px', c: '#8FA8D8', o: '0.7', fall: 'snowfall 11s steps(293,end) -10.6s infinite', sway: 'sway 4s steps(2,end) -3.5s infinite' },
      { x: 'left:120px', s: '3px', c: '#BFD0F0', o: '0.8', fall: 'snowfall 8s steps(293,end) -7.3s infinite', sway: 'sway 4s steps(2,end) -3.0s infinite' },
      { x: 'left:153px', s: '2px', c: '#8FA8D8', o: '0.7', fall: 'snowfall 15s steps(293,end) -14.3s infinite', sway: 'sway 3s steps(2,end) -1.3s infinite' },
      { x: 'left:30px', s: '3px', c: '#BFD0F0', o: '0.9', fall: 'snowfall 9s steps(293,end) -8.7s infinite', sway: 'sway 5s steps(2,end) -2.1s infinite' },
      { x: 'left:378px', s: '2px', c: '#BFF4FF', o: '0.5', fall: 'snowfall 12s steps(293,end) -6.2s infinite', sway: 'sway 4s steps(2,end) -0.9s infinite' },
      { x: 'left:57px', s: '2px', c: '#BFD0F0', o: '0.7', fall: 'snowfall 12s steps(293,end) -2.5s infinite', sway: 'sway 3s steps(2,end) -0.2s infinite' },
      { x: 'left:192px', s: '2px', c: '#8FA8D8', o: '0.6', fall: 'snowfall 10s steps(293,end) -0.5s infinite', sway: 'sway 4s steps(2,end) -0.4s infinite' },
      { x: 'left:348px', s: '3px', c: '#BFD0F0', o: '0.8', fall: 'snowfall 8s steps(293,end) -5.3s infinite', sway: 'sway 3s steps(2,end) -1.4s infinite' },
      { x: 'left:240px', s: '2px', c: '#BFF4FF', o: '0.5', fall: 'snowfall 10s steps(293,end) -0.2s infinite', sway: 'sway 6s steps(2,end) -0.4s infinite' },
      { x: 'left:105px', s: '2px', c: '#BFF4FF', o: '0.6', fall: 'snowfall 10s steps(293,end) -0.8s infinite', sway: 'sway 3s steps(2,end) -2.7s infinite' },
      { x: 'left:102px', s: '2px', c: '#BFF4FF', o: '0.6', fall: 'snowfall 12s steps(293,end) -4.2s infinite', sway: 'sway 3s steps(2,end) -2.6s infinite' },
      { x: 'left:24px', s: '2px', c: '#BFF4FF', o: '0.7', fall: 'snowfall 13s steps(293,end) -7.4s infinite', sway: 'sway 6s steps(2,end) -2.3s infinite' },
      { x: 'left:57px', s: '3px', c: '#DDE6FA', o: '0.9', fall: 'snowfall 7s steps(293,end) -0.6s infinite', sway: 'sway 6s steps(2,end) -4.4s infinite' },
      { x: 'left:354px', s: '2px', c: '#BFF4FF', o: '0.5', fall: 'snowfall 13s steps(293,end) -6.0s infinite', sway: 'sway 3s steps(2,end) -0.9s infinite' },
      { x: 'left:18px', s: '3px', c: '#DDE6FA', o: '0.9', fall: 'snowfall 7s steps(293,end) -6.7s infinite', sway: 'sway 6s steps(2,end) -1.5s infinite' },
      { x: 'left:234px', s: '3px', c: '#BFD0F0', o: '0.8', fall: 'snowfall 7s steps(293,end) -4.7s infinite', sway: 'sway 5s steps(2,end) -3.3s infinite' },
      { x: 'left:186px', s: '2px', c: '#8FA8D8', o: '0.5', fall: 'snowfall 12s steps(293,end) -4.9s infinite', sway: 'sway 6s steps(2,end) -4.8s infinite' },
      { x: 'left:156px', s: '2px', c: '#BFF4FF', o: '0.6', fall: 'snowfall 11s steps(293,end) -4.2s infinite', sway: 'sway 4s steps(2,end) -0.5s infinite' },
      { x: 'left:33px', s: '2px', c: '#8FA8D8', o: '0.5', fall: 'snowfall 15s steps(293,end) -1.0s infinite', sway: 'sway 3s steps(2,end) -1.4s infinite' },
      { x: 'left:165px', s: '3px', c: '#FFFFFF', o: '0.9', fall: 'snowfall 8s steps(293,end) -3.1s infinite', sway: 'sway 6s steps(2,end) -1.9s infinite' },
      { x: 'left:216px', s: '2px', c: '#BFF4FF', o: '0.6', fall: 'snowfall 14s steps(293,end) -0.6s infinite', sway: 'sway 5s steps(2,end) -1.5s infinite' },
      { x: 'left:15px', s: '2px', c: '#8FA8D8', o: '0.5', fall: 'snowfall 15s steps(293,end) -2.0s infinite', sway: 'sway 3s steps(2,end) -2.3s infinite' },
      { x: 'left:111px', s: '3px', c: '#DDE6FA', o: '0.9', fall: 'snowfall 7s steps(293,end) -6.9s infinite', sway: 'sway 3s steps(2,end) -1.9s infinite' },
      { x: 'left:285px', s: '2px', c: '#BFD0F0', o: '0.6', fall: 'snowfall 10s steps(293,end) -6.8s infinite', sway: 'sway 5s steps(2,end) -0.9s infinite' },
      { x: 'left:363px', s: '3px', c: '#BFD0F0', o: '0.8', fall: 'snowfall 9s steps(293,end) -6.4s infinite', sway: 'sway 5s steps(2,end) -3.9s infinite' },
      { x: 'left:123px', s: '2px', c: '#BFF4FF', o: '0.5', fall: 'snowfall 13s steps(293,end) -11.0s infinite', sway: 'sway 3s steps(2,end) -1.2s infinite' },
      { x: 'left:300px', s: '2px', c: '#BFD0F0', o: '0.7', fall: 'snowfall 11s steps(293,end) -5.0s infinite', sway: 'sway 3s steps(2,end) -1.1s infinite' },
      { x: 'left:264px', s: '2px', c: '#BFD0F0', o: '0.5', fall: 'snowfall 13s steps(293,end) -4.2s infinite', sway: 'sway 3s steps(2,end) -0.6s infinite' },
      { x: 'left:69px', s: '2px', c: '#8FA8D8', o: '0.6', fall: 'snowfall 12s steps(293,end) -6.4s infinite', sway: 'sway 3s steps(2,end) -1.0s infinite' },
      { x: 'left:339px', s: '3px', c: '#BFF4FF', o: '0.9', fall: 'snowfall 8s steps(293,end) -4.4s infinite', sway: 'sway 3s steps(2,end) -0.7s infinite' }
    ]);
    const SK = this.SK();
    const s1 = s.s1 || 'tackle', s2 = s.s2 || 'guard', keys = [s1, s2];
    const busy = !!s.busy, open = s.open || 0, act = s.act || 0;
    const round = s.round || 3, strong = round % 3 === 0;
    const g = s.g != null ? s.g : 1240, hp = s.hp != null ? s.hp : 120;
    const armor = s.armor != null ? s.armor : 1, bp = s.bp != null ? s.bp : 2;
    const cs = s.cs || {}, pw = s.pw || {};
    const coinV = (st, i, land) => {
      const spin = st === 'spin' && !this.rm;
      return {
        alt: st === 'h' ? '表' : st === 't' ? '裏' : st === 'spin' ? '回っている' : 'コイン',
        tf: spin ? 'none' : (st === 't' ? 'translateX(-120px)' : 'translateX(0)'),
        spin: spin ? 'cspinS .24s step-end ' + (-0.07 * i).toFixed(2) + 's infinite' : 'none',
        land: land || 'none', op: st === 'idle' ? '0.6' : '1', caret: '0'
      };
    };
    const FR = { gold: '/tree/newyear/duel/fr_gold.png', steel: '/tree/newyear/duel/fr_steel.png', cyan: '/tree/newyear/duel/fr_cyan.png' };
    const mk = (no, key) => {
      const sk = SK[key], live = pw[no] != null, sum = sk.c.reduce((a, b) => a + b, 0);
      const val = live ? pw[no] : sum;
      const list = cs[no] || sk.c.map((p) => ({ p, st: 'idle' }));
      return {
        no: String(no), ink: no === 1 ? '#FFD86B' : '#A9B6DC', l: no === 1 ? '265px' : '177px', t: no === 1 ? '495px' : '647px', name: sk.name.length > 6 ? 'チェイン' : sk.name, hasPow: !sk.guard,
        src: sk.src, aria: '行動 ' + no + '・' + sk.name + (sk.guard ? '' : '・威力 ' + val), open: open === no ? 'true' : 'false',
        frame: (open === no || act === no) ? FR.cyan : no === 1 ? FR.gold : FR.steel,
        pow: sk.guard ? '' : String(val), numInk: live ? '#FFF3C4' : '#8A9AC8',
        numGlow: live ? '0 0 10px rgba(255,216,107,.6)' : 'none',
        powAnim: act === no ? (s.powAnim || 'none') : 'none',
        coins: list.map((c, i) => coinV(c.st, i, s['cl' + no + '_' + i])),
        tap: () => { if (this.busy) return; this.setState({ open: open === no ? 0 : no, menuOpen: open !== no }); }
      };
    };
    const cur = open === 2 ? s2 : s1;
    const det = { name: SK[cur].name, eff: SK[cur].eff, coins: SK[cur].c.map((p) => ({ p: SK[cur].guard ? '' : String(p) })) };
    const menu = Object.keys(SK).map((k) => ({
      short: SK[k].name.length > 6 ? 'チェイン' : SK[k].name, src: SK[k].src, on: k === cur ? 'true' : 'false',
      bd: k === cur ? '#E6B65C' : '#1C2C58', bg: k === cur ? '#0C1B3A' : '#050B1C',
      pick: () => { if (this.busy) return; const o = { cs: {}, pw: {} }; o[open === 2 ? 's2' : 's1'] = k; this.CS = {}; this.PW = {}; this.setState(o); }
    }));
    const Q = s.q;
    /* 「あとで復習」（ツリーと同じ: 選択肢とは別の小さな札・付けるとラベンダー #B9A6FF）*/
    const markV = (on, tog) => ({ on: on ? 'true' : 'false', is: on, tog, bs: on ? 'solid' : 'dashed', bc: on ? '#B9A6FF' : 'rgba(232,238,255,.35)',
      bg: on ? 'rgba(185,166,255,.16)' : 'transparent', ink: on ? '#B9A6FF' : '#A9B6DC', box: on ? '#B9A6FF' : 'transparent' });
    let q = { aria: '', src: '', name: '', line: '#E6B65C', prog: '', ph: '', coins: [], opts: [], mk: markV(false, () => {}) };
    if (Q) {
      const sk = SK[keys[Q.no - 1]], def = Q.kind === 'def';
      q = {
        aria: def ? '防御の問題' : '攻撃の問題 ' + (Q.i + 1) + ' / ' + Q.n, src: sk.src, name: sk.name, line: def ? '#FF5068' : '#E6B65C',
        prog: def ? '' : (Q.i + 1) + '/' + Q.n, ph: def ? '問題（ABYSS の小問 1 つ）' : '問題（共テ型の単問）',
        coins: Array.from({ length: Q.n }, (_, i) => Object.assign(coinV('spin', i), { caret: i === Q.i ? '1' : '0' })),
        mk: (() => { const mks = s.marks || {}, key = round + '-' + Q.no + '-' + Q.kind + '-' + Q.i; return markV(!!mks[key], () => this.setState({ marks: Object.assign({}, mks, { [key]: !mks[key] }) })); })(),
        opts: ['1', '2', '3', '4'].map((t, i) => ({ t, aria: '選択肢 ' + t, pick: () => { if (this.answerR) this.answerR(i < 2); } }))
      };
    }
    const pips = Array.from({ length: 8 }, (_, i) => i < round - 1
      ? { bd: '#8C7440', bg: '#8C7440', glow: 'none' }
      : i === round - 1 ? { bd: '#FFF3C4', bg: '#FFD86B', glow: '0 0 8px rgba(255,216,107,.8)' }
      : { bd: 'rgba(232,238,255,.45)', bg: 'transparent', glow: 'none' });
    // バフ・デバフのチップ（試作 14c の形・置き場所）: 押すと効果が出る。もう一度押すか、出た札を押すと閉じる
    const tipKey = Q ? null : (s.tip || null);
    const setTip = (k) => this.setState({ tip: tipKey === k ? null : k });
    const TIPS = {
      doku: { top: '398px', ink: '#C77DFF', name: '毒 ' + bp, eff: 'ラウンドの終わりに 毒 1 つにつき 10 ダメージ（いま ' + bp * 10 + '）' },
      tel: strong ? { top: '214px', ink: '#FF5068', name: '牙の檻 60（強力なスキル）', eff: '防げないと、次の行動を 1 回とばされる' } : { top: '214px', ink: '#FF5068', name: '誘いの灯 30', eff: '当たると、次のスキルの 1 枚目のコインの威力 −1' },
      ko: { top: '572px', ink: '#C9D6EA', name: '甲 ' + armor, eff: '防御が裏でも、ボスの攻撃を 1 回防ぐ（防ぐと 1 つ減る）' }
    };
    const chipV = (k, n, name, cls, ic, pos) => ({ n: String(n), cls, ic, pos, aria: name + ' ' + n + '（押すと効果）', open: tipKey === k ? 'true' : 'false', tap: () => setTip(k) });
    const bossSt = bp > 0 ? [chipV('doku', bp, '毒', 'chipDoku', 'icD', '-24px 0')] : [];
    const meSt = armor > 0 ? [chipV('ko', armor, '甲', 'chipKo', 'icB', '-72px 0')] : [];
    const tip = (tipKey === 'doku' && bp > 0) || (tipKey === 'ko' && armor > 0) || tipKey === 'tel' ? TIPS[tipKey] : null;
    return {
      gTxt: String(g), gAria: 'ボスの残り ' + g, gS: 'scaleX(' + (g / 1500).toFixed(4) + ')', hpTxt: String(hp), hpAria: '自分の HP ' + hp + ' / 120', hpS: 'scaleX(' + (hp / 120).toFixed(4) + ')', hpCol: hp > 60 ? '#3DDC97' : hp > 24 ? '#FFD86B' : '#FF5068',
      roundAria: 'ラウンド ' + round + ' / 8', pips,
      telTxt: strong ? '60' : '30', telInk: strong ? '#FF5068' : '#F0B4BE', telAria: 'ボスの次の攻撃 ' + (strong ? '60' : '30'),
      slots: [mk(1, s1), mk(2, s2)], menu, det, menuOpen: !!s.menuOpen && !busy, sheetTitle: '行動 ' + (open || 1) + ' のスキル',
      closeMenu: () => this.setState({ open: 0, menuOpen: false }),
      qOpen: !!Q, q, sheetAnim: this.rm ? 'none' : 'sheetIn .22s ease-out',
      tmOn: !busy && !s.done, tmTxt: Math.floor(tl / 60) + ':' + String(tl % 60).padStart(2, '0'), tmAria: '行動を選ぶ残り時間 ' + tl + ' 秒', tmInk: tl <= 10 ? '#FF5068' : '#FFD86B', tmBd: tl <= 10 ? '#FF5068' : 'rgba(232,238,255,.35)', tmAnim: tl <= 10 && !this.rm ? 'tmBlink 1s steps(2,end) infinite' : 'none',
      canGo: !busy && !s.menuOpen, engOp: busy || s.done ? '0.3' : '1', engSpin: (this.rm || busy) ? 'none' : 'engSpin 14s linear infinite', engPulse: (this.rm || busy) ? 'none' : 'engPulse 1.8s ease-out infinite', engSheen: (this.rm || busy) ? 'none' : 'engSheen 2.8s ease-in-out infinite', roundTxt: String(round), idleOp: busy ? '0.35' : '1',
      hasTotal: !!s.total, totalTxt: s.total ? s.total.t : '',
      pops: s.pops || [], fxs: s.fxs || [],
      pPose: s.pPose && s.pPose !== 'none' ? s.pPose : (this.rm ? 'none' : 'mochi 1.8s step-end infinite'),
      pSh: s.pSh || 'none', bSh: s.bSh || 'none', pMove: s.pMove || 'none', pSpin: s.pSpin || 'none', pFlash: s.pFlash || 'none',
      bIdle: this.rm ? 'none' : 'bossIdle .9s step-end infinite', bMove: s.bMove || 'none', bShake: s.bShake || 'none', bFlash: s.bFlash || 'none',
      wAnim: s.wAnim || 'none', telAnim: s.telAnim || 'none',
      snow: this.rm ? [] : SNOW,
      endOpen: !!s.done, endRef: this.endRefFn || (this.endRefFn = (el) => { this.endA = el; }), endEn: s.done === 'down' ? 'BOSS DOWN' : s.done === 'out' ? 'OUT' : s.done === 'left' ? 'TIME OVER' : 'TIDE OUT', endInk: s.done === 'down' ? '#FFD86B' : '#A9B6DC',
      endHref: s.done === 'down' ? 'M09_boss_down.dc.html' : 'M06_boss_result.dc.html',
      telCls: strong ? 'tkKiba' : 'tkSasoi', tapTel: () => setTip('tel'), telOpen: tipKey === 'tel' ? 'true' : 'false', telBtnAria: 'ボスの次のスキル ' + (strong ? '牙の檻 60' : '誘いの灯 30') + '（押すと効果）',
      hasTip: !!tip, tip: tip || { top: '0px', ink: '#C77DFF', name: '', eff: '' }, closeTip: () => this.setState({ tip: null }),
      bossSt, meSt, bc: coinV(s.bcoin || 'idle', 0, s.bcl),
      go: () => this.run(false),
      doRound: () => this.run(true),
      doSkip: () => this.skip(),
      doReset: () => { if (this.busy) return; this.init(); this.setState({ done: null, g: 1240, hp: 120, armor: 1, bp: 2, round: 3, cs: {}, pw: {}, open: 0, menuOpen: false, total: null, bcoin: 'idle', tip: null }); }
    };
  }
}
      return Component;
    },
  },
  "M01_cell_sheet": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:#050B1E;color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div ref=\"{{stageRef}}\" role=\"region\" aria-label=\"立体の盤面（ドラッグで動かす・2 本指で回す・マスをタップ）\" style=\"position:absolute;inset:0;touch-action:none\"></div>\n<sc-if value=\"{{loading}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#8A9AC8;pointer-events:none\">海を描いています…</div></sc-if>\n\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;width:390px;height:120px;background:linear-gradient(180deg,rgba(2,5,14,.85),rgba(2,5,14,0));pointer-events:none\"></div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<a aria-label=\"ツリーへ戻る\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M10 3L5 8l5 5\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></a>\n<h1 aria-label=\"RULE THE WAVES 紅白お年玉チャレンジ\" style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">RULE THE WAVES</span>\n<span style=\"display:flex;align-items:center;gap:6px;font-size:10px;line-height:1;color:#8A9AC8\"><span aria-hidden=\"true\" style=\"display:flex\"><span style=\"display:block;width:6px;height:6px;background:#FF5068\"></span><span style=\"display:block;width:6px;height:6px;background:#E8EEFF\"></span></span>紅白お年玉チャレンジ</span>\n</h1>\n<div style=\"margin-left:auto;display:flex;flex-direction:column;align-items:flex-end;gap:7px\">\n<span class=\"px\" style=\"font-size:8px;line-height:1;letter-spacing:.08em;color:#8A9AC8\">DAY <span style=\"color:#E8EEFF\">03</span>/12</span>\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">回数の更新まで 14:08</span>\n</div>\n</div>\n\n<div style=\"position:absolute;right:12px;top:66px;display:flex;flex-direction:column;gap:1px;background:rgba(0,229,255,.22);border:1.5px solid rgba(0,229,255,.5);box-shadow:0 0 20px rgba(0,229,255,.14)\">\n<button type=\"button\" onClick=\"{{dg}}\" aria-pressed=\"{{dgOn}}\" aria-label=\"{{dgLabel}}\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:{{dgBg}};display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"{{dgIcon}}\" fill=\"none\" stroke=\"{{dgInk}}\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{rl}}\" aria-label=\"左に回す\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4.4 5.2A5.4 5.4 0 1 1 2.8 9.6\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path><path d=\"M2.4 2.4v3.6H6\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{rr}}\" aria-label=\"右に回す\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M11.6 5.2A5.4 5.4 0 1 0 13.2 9.6\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path><path d=\"M13.6 2.4v3.6H10\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{tl}}\" aria-label=\"傾き（斜め・真上・低く）\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M8 2.5l5.5 5.5L8 13.5L2.5 8z\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{zi}}\" aria-label=\"近づく\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 8h10M8 3v10\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{zo}}\" aria-label=\"離れる\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 8h10\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px;border:1.5px solid rgba(0,229,255,.5);background:rgba(10,19,40,.94);box-shadow:0 0 20px rgba(0,229,255,.14);padding:12px;display:flex;flex-direction:column;gap:10px\">\n\n<sc-if value=\"{{noSheet}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"display:flex;flex-direction:column;gap:5px\">\n<span style=\"font-size:14px;line-height:1.3\">どのマスに挑戦する？</span>\n<span style=\"font-size:11px;line-height:1.4;color:#8A9AC8\">光る点線のマスに挑戦できる · 1 マスに 1 人 1 回 · 角の灯 = 守り</span>\n</div></sc-if>\n<sc-if value=\"{{noSheet}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:rgba(0,229,255,.22);border:1.5px solid rgba(0,229,255,.5)\">\n<a style=\"height:44px;background:#0A1328;color:#E8EEFF;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px\"><span style=\"font-size:12px;line-height:1\">一騎打ち</span><span style=\"font-size:10px;line-height:1;color:#FFD86B\">残り 1</span></a>\n<a style=\"height:44px;background:#0A1328;color:#E8EEFF;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px\"><span style=\"font-size:12px;line-height:1\">模擬戦</span><span style=\"font-size:10px;line-height:1;color:#00E5FF\">残り 3</span></a>\n<button type=\"button\" onClick=\"{{goMe}}\" style=\"height:44px;border:0;margin:0;padding:0;background:#0A1328;color:#E8EEFF;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px\"><span style=\"font-size:12px;line-height:1\">わたしのコマ</span><span style=\"font-size:10px;line-height:1;color:#3DF29A\">動かせる 2</span></button>\n<a style=\"height:44px;background:#0A1328;color:#E8EEFF;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px\"><span style=\"font-size:12px;line-height:1\">パーツ</span><span style=\"font-size:10px;line-height:1;color:#FFD86B\">付け替え</span></a>\n</div></sc-if>\n\n<sc-if value=\"{{sheet}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:flex;flex-direction:column;gap:9px\">\n<div style=\"display:flex;align-items:center;gap:8px;min-height:30px\">\n<svg viewBox=\"0 0 7 7\" width=\"12\" height=\"12\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"{{sh.g}}\" fill=\"{{sh.c}}\"></path></svg>\n<h2 style=\"margin:0;font-size:15px;line-height:1.25;font-weight:400;min-width:0\">{{sh.title}}</h2>\n<span style=\"margin-left:auto;flex:none;display:flex;align-items:baseline;gap:5px\"><span style=\"font-size:11px;color:#8A9AC8\">{{sh.numK}}</span><span class=\"rj\" style=\"font-size:24px;font-weight:700;line-height:.9;color:{{sh.numC}}\">{{sh.num}}</span><span style=\"font-size:11px;color:#8A9AC8\">{{sh.numSub}}</span></span>\n<button type=\"button\" onClick=\"{{close}}\" aria-label=\"閉じる\" style=\"width:30px;height:30px;flex:none;border:0;margin:0 -4px 0 0;padding:0;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M3.5 3.5l9 9M12.5 3.5l-9 9\" stroke=\"#8A9AC8\" stroke-width=\"1.6\"></path></svg></button>\n</div>\n<sc-if value=\"{{sh.hasTags}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:flex;flex-wrap:wrap;gap:4px\"><sc-for list=\"{{sh.tags}}\" as=\"t\" hint-placeholder-count=\"2\"><span style=\"height:22px;box-sizing:border-box;padding:0 7px;border:1px solid {{t.bd}};background:{{t.bg}};display:flex;align-items:center;gap:5px;font-size:11px;color:{{t.c}}\"><svg viewBox=\"0 0 7 7\" width=\"9\" height=\"9\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{t.i}}\" fill=\"{{t.c}}\"></path></svg>{{t.t}}</span></sc-for></div></sc-if>\n<sc-if value=\"{{sh.hasBuff}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:flex;align-items:baseline;gap:8px;padding-top:7px;border-top:1px solid #15254D\"><span style=\"flex:none;font-size:11px;color:#8A9AC8\">占領のバフ</span><span style=\"font-size:12px;line-height:1.45;color:#C8D2F0\">{{sh.buff}}</span></div></sc-if>\n<sc-if value=\"{{sh.hasCond}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:flex;align-items:baseline;gap:8px;padding-top:7px;border-top:1px solid #15254D\"><span style=\"flex:none;font-size:11px;color:#8A9AC8\">{{sh.condK}}</span><span style=\"font-size:12px;line-height:1.45;color:{{sh.condC}}\">{{sh.cond}}</span></div></sc-if>\n<sc-if value=\"{{sh.can}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:grid;grid-template-columns:repeat({{sh.cols}},minmax(0,1fr));gap:8px\">\n<a style=\"height:48px;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px\"><span style=\"font-size:15px;line-height:1\">{{sh.btn}}</span><sc-if value=\"{{sh.hasSub}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size:10px;line-height:1;color:#0B4652\">{{sh.btnSub}}</span></sc-if></a>\n<sc-if value=\"{{sh.sup}}\" hint-placeholder-val=\"{{ false }}\"><a style=\"height:48px;box-sizing:border-box;border:1.5px solid #00E5FF;color:#E8EEFF;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px\"><span style=\"font-size:15px;line-height:1\">支援</span></a></sc-if>\n</div></sc-if>\n<sc-if value=\"{{sh.isAct}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" onClick=\"{{doAct}}\" style=\"height:48px;box-sizing:border-box;border:1.5px solid #3DF29A;background:transparent;color:#E8EEFF;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px\"><span style=\"font-size:15px;line-height:1\">{{sh.btn}}</span><span style=\"font-size:10px;line-height:1;color:#8A9AC8\">{{sh.btnSub}}</span></button></sc-if>\n<sc-if value=\"{{sh.no}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"height:44px;box-sizing:border-box;border:1.5px dashed #2A3A66;color:#8A9AC8;display:flex;align-items:center;justify-content:center;font-size:12px\">{{sh.why}}</div></sc-if>\n</div></sc-if>\n\n<div style=\"display:flex;align-items:center;gap:9px;padding-top:10px;border-top:1px solid #15254D\">\n<span style=\"font-size:11px;color:#8A9AC8\">今日</span>\n<span role=\"img\" aria-label=\"今日の挑戦 6 回のうち残り 5 回\" style=\"display:flex;gap:3px\"><sc-for list=\"{{pips}}\" as=\"p\" hint-placeholder-count=\"6\"><span style=\"display:block;width:8px;height:14px;box-sizing:border-box;background:{{p.bg}};border:1px solid {{p.bd}};box-shadow:{{p.sh}}\"></span></sc-for></span>\n<span style=\"font-size:12px\">残り 5</span>\n<span aria-hidden=\"true\" style=\"width:1px;height:16px;background:#1A2D60\"></span>\n<span style=\"font-size:12px;display:flex;align-items:center;gap:5px\"><svg viewBox=\"0 0 7 7\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" fill=\"#B8F6FF\" d=\"M2 1h3v1H2zM1 2h1v1H1zM5 2h1v1H5zM0 3h1v1H0zM6 3h1v1H6zM1 4h1v1H1zM5 4h1v1H5zM2 5h3v1H2zM3 3h1v1H3zM1 6h1v1H1zM3 6h1v1H3zM5 6h1v1H5z\"></path></svg>ボス 1</span>\n<a style=\"margin-left:auto;height:44px;box-sizing:border-box;padding:0 12px;border:1.5px solid rgba(0,229,255,.45);color:#E8EEFF;text-decoration:none;display:flex;align-items:center;gap:8px\"><span style=\"font-size:12px\">アイテム</span><span class=\"px\" style=\"font-size:8px;color:#00E5FF\">2</span></a>\n</div>\n</div>\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}",
    make: (DCLogic) => {
class Component extends DCLogic {
  exKey() { const e = this.props.ex || '敵のマス（攻撃）'; return /^敵/.test(e) ? 'enemy' : /^中立/.test(e) ? 'neutral' : /^自軍/.test(e) ? 'own' : /^ボス/.test(e) ? 'boss' : 'none'; }
  componentDidMount() { this.tryBoot(); }
  componentDidUpdate() { if (this.api && this.bootEx !== this.exKey()) { this.api.dispose(); this.api = null; this.tryBoot(); } }
  componentWillUnmount() { clearTimeout(this.wt); if (this.api) this.api.dispose(); this.api = null; }
  tryBoot() {
    clearTimeout(this.wt);
    if (this.api || !this.stage) return;
    if (typeof window.THREE === 'undefined') { this.wt = setTimeout(() => this.tryBoot(), 120); return; }
    const ex = this.exKey();
    this.bootEx = ex;
    try {
      this.api = this.bootSea(this.stage, { ex, bossOpen: ex === 'boss', ui: (s) => this.setState({ sh: s, ready: true }) });
      if (!this.state || !this.state.ready) this.setState({ ready: true });
    } catch (err) { this.setState({ ready: true, err: String(err) }); }
  }
  bootSea(stage, OPT) {
    const THREE = window.THREE;
    const T = THREE;
    // ---------- 色（48 色。この中にない色は出さない）
    const TEAM = [ // 明るい・中・暗い・海（明）・海（暗）
     ['#FF5068','#C8304A','#8E2238','#45142E','#2A0C22'], ['#EAF0FF','#C6CEDF','#6E7896','#2E3552','#1C2238'], ['#FFD84A','#C9952E','#8A6A1C','#3A2E1A','#241C12'],
     ['#4F8BFF','#3460C0','#24407A','#142C66','#0C1C45'], ['#3DF29A','#22B070','#1A7A52','#0E3A3A','#0A2628'], ['#C77DFF','#7A44B0','#3A1F5C','#2A1648','#1A0E30']];
    const PAL = [...new Set(['#02050F','#050B1E','#0A1530','#0F1F45','#16305E','#1E4A7A','#2A6E9A','#3FA7C9','#7FE3F0','#00E5FF',
     '#3A0F2A','#6E1430','#B01E36','#E8364A','#FF5A3C','#FF8A3A','#FFC15A','#FFE9A8',
     '#4A5373','#98A2BC','#EEF2FA','#2A1A16','#4A2E22','#6E4630','#9A6A44','#FFFFFF', ...TEAM.flat()])];
    while (PAL.length < 64) PAL.push(PAL[0]);
    const W3 = (q, r) => [43.30127 * (q + r / 2), 37.5 * r];
    const R = 25, INR = 21.6506;

    // ---------- 見本の盤面（半径 4 の 61 マス）
    const cells = new Map(); const K = (q, r) => q + ',' + r;
    for (let q = -4; q <= 4; q++) for (let r = -4; r <= 4; r++) if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= 4) cells.set(K(q, r), { q, r, own: -1, kind: '', ch: 0, def: 0 });
    const own = (t, list) => list.forEach(([q, r]) => { const c = cells.get(K(q, r)); if (c) c.own = t; });
    own(0, [[-2,1],[-1,1],[-2,2],[-3,2],[-3,1],[-2,0],[-1,0],[0,0],[0,1],[-1,2],[-3,3],[-2,3],[-4,3],[-4,2]]);
    own(3, [[3,-1],[2,-1],[2,0],[3,0],[4,-1],[4,-2],[3,-2],[2,1],[1,1],[4,-3]]);
    own(4, [[-4,0],[-4,1],[-3,0],[-4,4]]);
    const kind = (q, r, k) => { cells.get(K(q, r)).kind = k; };
    kind(-2, 1, 'hq'); kind(0, 0, 'fort'); kind(-3, 3, 'toride'); kind(3, -1, 'hq2'); kind(2, 1, 'toride'); kind(0, -3, 'boss'); kind(2, 2, 'rock'); kind(-3, -1, 'rock'); kind(1, -4, 'rock');
    [[-1,-1],[0,-1],[1,0],[1,1]].forEach(([q, r]) => { cells.get(K(q, r)).ch = 1; });
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    cells.forEach((c) => { if (c.own >= 0) c.def = c.kind === 'hq' || c.kind === 'hq2' ? 1000 : c.kind === 'fort' ? 860 : Math.round(rnd() * 900); });
    const DIRS = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
    // 盤面の見本に「挑戦」の例を足す（M01）: ボスの例では渦の隣の海を自軍に。挑めるマス = 自軍の隣（中立・敵）
    if (OPT.bossOpen) DIRS.forEach(([dq, dr]) => { const n = cells.get(K(dq, -3 + dr)); if (n && !n.kind) { n.own = 0; if (!n.def) n.def = Math.round(600 + rnd() * 300); } });
    if (OPT.ex === 'enemy') [[1, 0], [1, 2]].forEach(([q, r]) => { const n = cells.get(K(q, r)); n.own = 0; n.def = q === 1 && r === 0 ? 712 : 655; });   // 例: 青嵐のマス (1,1) を挟撃・魚鱗で攻める形
    cells.forEach((c) => { c.ch = 0; });
    cells.forEach((c) => { if (c.own === 0 || ['rock', 'boss', 'hq', 'hq2', 'fort'].includes(c.kind)) return; if (DIRS.some(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return n && n.own === 0; })) c.ch = 1; });
    { const bc = cells.get(K(0, -3)); bc.ch = DIRS.every(([dq, dr]) => { const n = cells.get(K(dq, -3 + dr)); return !n || n.kind === 'rock' || n.own === 0; }) ? 1 : 0; }

    // ---------- 形を作る道具（色つき・平らな面）
    const M4 = (x, y, z, ry, rx, rz, s, sy, sz) => new T.Matrix4().compose(new T.Vector3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new T.Vector3(s == null ? 1 : s, sy == null ? (s == null ? 1 : s) : sy, sz == null ? (s == null ? 1 : s) : sz));
    class B {
      constructor() { this.p = []; this.c = []; }
      add(g, col, m) { const gg = g.index ? g.toNonIndexed() : g; if (m) gg.applyMatrix4(m); const a = gg.attributes.position.array, c = new T.Color(col); for (let i = 0; i < a.length; i += 3) { this.p.push(a[i], a[i + 1], a[i + 2]); this.c.push(c.r, c.g, c.b); } return this; }
      mesh() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, LAMB); m.castShadow = m.receiveShadow = true; return m; }
    }
    const box = (w, h, d) => new T.BoxGeometry(w, h, d).translate(0, h / 2, 0);
    const cyl = (rt, rb, h, seg) => new T.CylinderGeometry(rt, rb, h, seg || 6).translate(0, h / 2, 0);
    const cone = (r, h, seg) => new T.ConeGeometry(r, h, seg || 4).translate(0, h / 2, 0);
    const LAMB = new T.MeshLambertMaterial({ vertexColors: true });
    const glow = (col) => new T.MeshBasicMaterial({ color: col });

    // 天守（本陣の主塔。s = 大きさ）
    function keep(b, x, y, z, s, t) {
      const tc = TEAM[t];
      b.add(cyl(11 * s, 14.5 * s, 7 * s, 4), '#98A2BC', M4(x, y, z, Math.PI / 4));            // 石垣
      b.add(cyl(14.6 * s, 14.9 * s, 1.2 * s, 4), '#6E7896', M4(x, y, z, Math.PI / 4));
      let yy = y + 7 * s; const tiers = [[17, 8, 14], [12.5, 6.5, 10.5], [8.5, 5.5, 7]];
      tiers.forEach(([w, h, d], i) => {
        b.add(box(w * s, h * s, d * s), '#EEF2FA', M4(x, yy, z));
        for (let k = -1; k <= 1; k += 2) { b.add(box(1.6 * s, 2.2 * s, 0.4 * s), '#1C2238', M4(x + k * w * s * 0.24, yy + h * s * 0.45, z + d * s / 2)); b.add(box(0.4 * s, 2.2 * s, 1.6 * s), '#1C2238', M4(x + w * s / 2, yy + h * s * 0.45, z + k * d * s * 0.24)); }
        yy += h * s;
        const rw = Math.hypot(w + 5, d + 5) / 2 * s, rh = (i === 2 ? 6 : 4.2) * s;
        b.add(cyl(i === 2 ? 0.8 * s : rw * 0.45, rw, rh, 4), '#2E3552', M4(x, yy - 0.6 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
        b.add(cyl(rw * 1.02, rw * 1.02, 0.7 * s, 4), '#4A5373', M4(x, yy - 0.9 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
        if (i === 0) for (let k = -1; k <= 1; k += 2) b.add(box(2.6 * s, 5 * s, 0.4 * s), tc[0], M4(x + k * 4.5 * s, yy - 6.4 * s, z + d * s / 2 + 0.3 * s)); // 垂れ幕（チームの色はここだけ）
        if (i < 2) yy += 2.2 * s;
        else { b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x - 2.6 * s, yy + 4 * s, z)); b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x + 2.6 * s, yy + 4 * s, z)); }
      });
      return yy;
    }
    function flag(b, x, y, z, h, t) {
      b.add(cyl(0.45, 0.45, h, 5), '#C6CEDF', M4(x, y, z));
      b.add(box(7, 4.4, 0.5), TEAM[t][0], M4(x + 3.7, y + h - 4.8, z));
      b.add(box(7, 1.2, 0.55), TEAM[t][1], M4(x + 3.7, y + h - 4.8, z));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + h + 0.4, z));
    }
    // 本陣の船着き場（石の台・階段・係船柱）
    function dock(b, x, z, t) {
      b.add(cyl(21.8, 23, 4, 6), '#2E3552', M4(x, -3, z));             // 濡れた石
      b.add(cyl(20.6, 21.8, 5.5, 6), '#6E7896', M4(x, 1, z));
      b.add(new T.CircleGeometry(20.6, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 6.52, z));
      for (let k = 0; k < 3; k++) b.add(box(10, 1.8, 3), k % 2 ? '#6E7896' : '#4A5373', M4(x, 4.7 - k * 1.8, z + 19 + k * 2.6));
      for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i + 30) * Math.PI / 180; b.add(cyl(1.1, 1.3, 2.4, 6), '#1C2238', M4(x + Math.cos(a) * 16.5, 6.5, z + Math.sin(a) * 16.5)); }
      flag(b, x - 15.5, 6.5, z + 6, 20, t);
    }
    function lighthouse(b, x, z, t) {
      for (let i = 0; i < 5; i++) { const a = i * 1.3, rr = 9 + (i % 2) * 3; b.add(new T.DodecahedronGeometry(5 + (i % 3), 0), i % 2 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, 5.5, z + Math.sin(a) * rr, a, a * 0.7, 0, 1, 0.8, 1)); }
      b.add(cyl(9.5, 12, 9, 8), '#98A2BC', M4(x, 6.4, z));
      const tc = TEAM[t]; let y = 15.4;
      const seg = [[8, 7.2, 9, '#EEF2FA'], [7.2, 6.6, 3, tc[0]], [6.6, 5.8, 9, '#EEF2FA'], [5.8, 5.4, 3, '#C6CEDF']];
      seg.forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 8), col, M4(x, y, z)); y += h; });
      b.add(cyl(8, 8, 1.2, 8), '#1C2238', M4(x, y, z)); y += 1.2;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.add(box(0.5, 2.6, 0.5), '#1C2238', M4(x + Math.cos(a) * 7.6, y, z + Math.sin(a) * 7.6)); }
      b.add(cyl(4.6, 4.6, 0.8, 8), '#2E3552', M4(x, y + 6.2, z));
      b.add(cone(5.4, 4, 8), '#2E3552', M4(x, y + 7, z));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + 11.4, z));
      flag(b, x + 13, 9, z - 4, 18, t);
      return y;
    }
    function fort(b, x, z, t) {
      const tc = TEAM[t], rr = 17.5;
      for (let i = 0; i < 6; i++) {
        const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180;
        const x0 = Math.cos(a0) * rr, z0 = Math.sin(a0) * rr, x1 = Math.cos(a1) * rr, z1 = Math.sin(a1) * rr;
        const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, ry = -Math.atan2(z1 - z0, x1 - x0), len = Math.hypot(x1 - x0, z1 - z0);
        b.add(box(len, 4, 4.4), '#2E3552', M4(x + mx, -3, z + mz, ry));
        b.add(box(len, 10, 3.6), '#6E7896', M4(x + mx, 1, z + mz, ry));
        for (let k = 0; k < 4; k++) b.add(box(2.2, 2, 3.7), '#98A2BC', M4(x + mx + Math.cos(ry) * (k - 1.5) * len / 4.6, 11, z + mz - Math.sin(ry) * (k - 1.5) * len / 4.6, ry));
        if (i === 1 || i === 4) b.add(box(4.5, 6.5, 0.4), tc[0], M4(x + mx * 1.12, 3.2, z + mz * 1.12, ry));
        if (i === 0 || i === 2 || i === 3 || i === 5) b.add(cyl(0.9, 0.9, 4.5, 6), '#1C2238', M4(x + mx * 1.06, 8.2, z + mz * 1.06, ry, Math.PI / 2));
        b.add(cyl(4.6, 5.4, 14.5, 8), '#98A2BC', M4(x + x0, -2, z + z0));
        b.add(cyl(5.2, 5.2, 1.4, 8), '#6E7896', M4(x + x0, 12.5, z + z0));
        for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; b.add(box(1.8, 1.8, 1.8), '#C6CEDF', M4(x + x0 + Math.cos(a) * 4.4, 13.9, z + z0 + Math.sin(a) * 4.4, -a)); }
      }
      b.add(new T.CircleGeometry(16, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#4A5373', M4(x, 8.8, z));
      keep(b, x, 8.8, z, 0.5, t);
      flag(b, x + 2, 23, z, 12, t);
    }
    function toride(b, x, z, t) {
      const tc = TEAM[t];
      for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A2E22', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
      for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#9A6A44' : '#6E4630', M4(x + k * 3.3, 6, z));
      for (let i = 0; i < 6; i++) {
        if (i === 1) continue; const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13.2;
        for (let k = 0; k < 5; k++) { const f = (k + 0.5) / 5, px = Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, pz = Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f;
          b.add(cyl(0.9, 1, 4.6 + (k % 2), 5), '#6E4630', M4(x + px, 7.6, z + pz)); b.add(cone(0.95, 1.6, 5), '#9A6A44', M4(x + px, 12.2 + (k % 2), z + pz)); }
      }
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; b.add(box(1, 12, 1), '#4A2E22', M4(x - 2 + Math.cos(a) * 4, 7.6, z - 2 + Math.sin(a) * 4)); }
      b.add(box(9, 1.2, 9), '#9A6A44', M4(x - 2, 19.6, z - 2));
      for (let k = -1; k <= 1; k += 2) { b.add(box(9, 2.2, 0.6), '#6E4630', M4(x - 2, 20.8, z - 2 + k * 4.2)); b.add(box(0.6, 2.2, 9), '#6E4630', M4(x - 2 + k * 4.2, 20.8, z - 2)); }
      b.add(cyl(0.6, 7.6, 4.6, 4), '#4A2E22', M4(x - 2, 23, z - 2, Math.PI / 4));
      b.add(box(5, 3, 0.4), tc[0], M4(x - 2, 15.5, z + 2.8));
      flag(b, x + 7, 7.6, z + 6, 15, t);
    }
    // 2 点をつなぐ棒（柱・筋かい・クレーン）
    function beam(b, x0, y0, z0, x1, y1, z1, r, col, seg) {
      const d = new T.Vector3(x1 - x0, y1 - y0, z1 - z0), L = d.length();
      const g = new T.CylinderGeometry(r, r, L, seg || 4).translate(0, L / 2, 0);
      const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      b.add(g, col, new T.Matrix4().compose(new T.Vector3(x0, y0, z0), q, new T.Vector3(1, 1, 1)));
    }
    const GLOWS = []; // 灯（光る部分）: [x, y, z, 半径, 高さ]
    const BEAMS = []; // 回る光の帯: [x, y, z, 長さ]
    const gable = (w, h, d) => new T.CylinderGeometry(h, h, w, 3).rotateZ(Math.PI / 2).rotateX(Math.PI / 2 * 0).translate(0, h / 2, 0).scale(1, 1, d / (h * 1.732));
    // 本陣 = 港（石の岸壁・防波堤と小さな港の灯・倉庫・クレーン・停泊する船）
    function port(b, x, z, t, rot) {
      const ca = Math.cos(rot || 0), sa = Math.sin(rot || 0), tc = TEAM[t];
      const P = (lx, ly, lz, ry, rx, rz, s1, s2, s3) => M4(x + lx * ca + lz * sa, ly, z - lx * sa + lz * ca, (ry || 0) + (rot || 0), rx, rz, s1, s2, s3);
      const quay = (lx, lz, w, d) => { b.add(box(w + 0.8, 3.4, d + 0.8), '#2E3552', P(lx, -3, lz)); b.add(box(w, 6.6, d), '#6E7896', P(lx, -2.6, lz)); b.add(box(w - 0.6, 0.3, d - 0.6), '#98A2BC', P(lx, 4, lz)); };
      quay(0, -10.5, 38, 11);            // 奥の岸壁
      quay(-15.5, 3, 7, 18);             // 左の突堤
      quay(15.5, 0, 6, 13);              // 右の防波堤
      b.add(box(5, 5.6, 6), '#4A5373', P(14, -2.6, 9, -0.5)); b.add(box(4.6, 0.3, 5.6), '#98A2BC', P(14, 3, 9, -0.5));
      // 防波堤の先の港の灯（紅白）
      b.add(cyl(1.7, 2.1, 3, 8), '#EEF2FA', P(13.5, 3.3, 10)); b.add(cyl(1.6, 1.7, 2.2, 8), '#E8364A', P(13.5, 6.3, 10)); b.add(cyl(1.5, 1.6, 2, 8), '#EEF2FA', P(13.5, 8.5, 10));
      b.add(cone(2, 1.6, 8), '#2E3552', P(13.5, 12, 10));
      { const m = P(13.5, 0, 10); const v = new T.Vector3().setFromMatrixPosition(m); GLOWS.push([v.x, 11.2, v.z, 1.3, 1.6]); }
      // 階段（左の突堤の内側）
      for (let k = 0; k < 3; k++) b.add(box(2.4, 1.4, 5), k % 2 ? '#6E7896' : '#4A5373', P(-10.8 - k * 0.1 + k * 2.2 * 0, 2.6 - k * 1.4, 6 + 0));
      // 倉庫（白壁・切妻屋根・扉）
      b.add(box(15, 6.5, 7.5), '#C6CEDF', P(-5, 4, -11.5)); b.add(box(15.6, 0.8, 8.1), '#98A2BC', P(-5, 10.5, -11.5));
      b.add(new T.CylinderGeometry(4.6, 4.6, 16.4, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', P(-5, 13.1, -11.5, 0, 0, 0, 1, 0.75, 1));
      for (let k = -1; k <= 1; k++) b.add(box(2.6, 3.8, 0.4), '#2A1A16', P(-5 + k * 4.6, 4, -7.6));
      // クレーン（木の柱と腕・つり荷）
      b.add(box(3.4, 1.6, 3.4), '#4A2E22', P(9, 4, -10));
      { const a = P(9, 5.6, -10), c = P(9, 17, -10), e = P(6, 15, 2), v0 = new T.Vector3().setFromMatrixPosition(a), v1 = new T.Vector3().setFromMatrixPosition(c), v2 = new T.Vector3().setFromMatrixPosition(e);
        beam(b, v0.x, 5.6, v0.z, v1.x, 17, v1.z, 0.8, '#6E4630'); beam(b, v1.x, 16, v1.z, v2.x, 15, v2.z, 0.6, '#9A6A44'); beam(b, v2.x, 9, v2.z, v2.x, 15, v2.z, 0.15, '#1C2238');
        b.add(box(2.6, 2.2, 2.6), '#9A6A44', M4(v2.x, 6.8, v2.z)); }
      // 荷（木箱と樽）・係船柱
      [[-14, -7], [-12, -8.5], [-13.5, -9.5]].forEach(([lx, lz], i) => b.add(box(2.4, 2.4 - i * 0.4, 2.4), i % 2 ? '#6E4630' : '#9A6A44', P(lx, 4, lz, i * 0.4)));
      [[-12.5, -2], [-12.5, 6], [-12.5, 11], [12.8, -4], [12.8, 3], [6, -5.4], [-4, -5.4]].forEach(([lx, lz]) => b.add(cyl(0.8, 1, 1.8, 6), '#1C2238', P(lx, 4, lz)));
      // 停泊する船（帆にチームの帯）
      const sx = 1, sz = 3;
      b.add(box(6.4, 3.6, 14), '#4A2E22', P(sx, -2.2, sz)); b.add(box(6.8, 1, 14.4), '#6E4630', P(sx, 1.2, sz));
      b.add(new T.CylinderGeometry(0.2, 3.4, 6, 4).rotateY(Math.PI / 4).rotateX(Math.PI / 2), '#4A2E22', P(sx, 0.4, sz + 9.5, 0, 0, 0, 1, 0.55, 1));
      b.add(box(5.6, 0.3, 13.4), '#9A6A44', P(sx, 2, sz)); b.add(box(4, 2.6, 3.6), '#6E4630', P(sx, 2.2, sz - 4.6));
      b.add(cyl(0.35, 0.45, 15, 5), '#4A2E22', P(sx, 2, sz + 1));
      b.add(box(9, 6.6, 0.35), '#EEF2FA', P(sx, 6.2, sz + 1.3)); b.add(box(9.1, 1.5, 0.4), tc[0], P(sx, 9.2, sz + 1.3));
      b.add(box(2.6, 1.6, 0.3), tc[0], P(sx + 1.3, 15.6, sz + 1));
      b.add(box(3, 1.2, 6), '#6E4630', P(-8, -0.6, 11)); // 小舟
      // 本陣の大きな旗
      { const v = new T.Vector3().setFromMatrixPosition(P(-17, 0, -12)); flag(b, v.x, 4, v.z, 24, t); }
    }
    // 要塞 = 海から立つ大きな石の灯台（石の台座・胸壁・大砲・灯台守の家・回る光）
    function lightFort(b, x, z, t) {
      const tc = TEAM[t];
      b.add(cyl(17.5, 19, 4, 12), '#2E3552', M4(x, -3, z));
      b.add(cyl(16, 17.5, 8, 12), '#6E7896', M4(x, 1, z));
      b.add(new T.CircleGeometry(15.8, 12).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 9.02, z));
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; if (i % 2) b.add(box(2.6, 2.2, 1.6), '#98A2BC', M4(x + Math.cos(a) * 15.6, 9, z + Math.sin(a) * 15.6, -a + Math.PI / 2)); }
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 8; b.add(new T.CylinderGeometry(0.8, 1, 5, 6).rotateZ(Math.PI / 2), '#1C2238', M4(x + Math.cos(a) * 15.2, 10.2, z + Math.sin(a) * 15.2, -a)); }
      for (let k = 0; k < 2; k++) { const a = k ? 2.2 : 0.9; b.add(box(3.6, 5.4, 0.4), tc[0], M4(x + Math.cos(a) * 17.2, 2.6, z + Math.sin(a) * 17.2, -a + Math.PI / 2)); }
      // 灯台守の家
      b.add(box(8, 4.6, 6.4), '#C6CEDF', M4(x - 7.5, 9, z + 5)); b.add(new T.CylinderGeometry(3.6, 3.6, 8.6, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', M4(x - 7.5, 15.3, z + 5, 0, 0, 0, 1, 0.65, 1));
      b.add(box(1.8, 2.8, 0.3), '#2A1A16', M4(x - 7.5, 9, z + 8.3));
      // 塔（白と石の段・チームの帯）
      const tx = x + 2.5, tz = z - 2.5; let y = 9;
      [[7.4, 6.8, 10, '#EEF2FA'], [6.8, 6.5, 2.6, tc[0]], [6.5, 5.8, 10, '#EEF2FA'], [5.8, 5.6, 2, '#98A2BC']].forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 10), col, M4(tx, y, tz)); y += h; });
      for (let k = 0; k < 3; k++) b.add(box(1.3, 2, 0.4), '#1C2238', M4(tx, 12 + k * 7, tz + 7 - k * 0.6));
      b.add(cyl(7.2, 7.2, 1.2, 10), '#1C2238', M4(tx, y, tz)); y += 1.2;
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; b.add(box(0.45, 2.2, 0.45), '#1C2238', M4(tx + Math.cos(a) * 6.8, y, tz + Math.sin(a) * 6.8)); }
      GLOWS.push([tx, y + 2.6, tz, 3.8, 5.2]); BEAMS.push([tx, y + 2.6, tz, 90]);
      b.add(cyl(4.6, 4.6, 0.8, 10), '#2E3552', M4(tx, y + 5.2, tz)); b.add(cone(5, 3.8, 10), '#2E3552', M4(tx, y + 6, tz));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(tx, y + 10.2, tz));
      flag(b, x + 11, 9, z + 8, 12, t);
      return y + 11;
    }
    // 砦 = 杭の上の小さな灯台（板の台・低い柵・木組みの灯台）
    function lightToride(b, x, z, t) {   // 12-12 先生: 配色は基本グレーと自チームの色（コマと同じ）
      const tc = TEAM[t];
      for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A5373', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
      for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#98A2BC' : '#6E7896', M4(x + k * 3.3, 6, z));
      for (const i of [0, 3, 4]) { const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13;
        for (let k = 0; k < 4; k++) { const f = (k + 0.5) / 4; b.add(cyl(0.8, 0.9, 3.4, 5), '#6E7896', M4(x + Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, 7.6, z + Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f)); } }
      // 灯台の骨組み（4 本脚・筋かい）
      const cx = x - 1.5, cz = z - 1.5, H = 17, y0 = 7.6, R0 = 5.4, R1 = 2.4;
      const leg = (i, h) => { const a = Math.PI / 4 + i * Math.PI / 2, r = R0 + (R1 - R0) * h / H; return [cx + Math.cos(a) * r, y0 + h, cz + Math.sin(a) * r]; };
      for (let i = 0; i < 4; i++) { const [a0, b0, c0] = leg(i, 0), [a1, b1, c1] = leg(i, H); beam(b, a0, b0, c0, a1, b1, c1, 0.7, '#6E7896');
        const [p0, q0, r0] = leg(i, 1.5), [p1, q1, r1] = leg((i + 1) % 4, 9), [p2, q2, r2] = leg((i + 1) % 4, 1.5), [p3, q3, r3] = leg(i, 9);
        beam(b, p0, q0, r0, p1, q1, r1, 0.35, '#98A2BC'); beam(b, p2, q2, r2, p3, q3, r3, 0.35, '#98A2BC'); }
      b.add(box(6.6, 1, 6.6), '#C6CEDF', M4(cx, y0 + H, cz));
      b.add(box(5.8, 1.4, 0.4), tc[1], M4(cx, y0 + H - 1.4, cz + 3.4));
      GLOWS.push([cx, y0 + H + 2.2, cz, 1.9, 2.6, tc[0]]);   // 灯 = 自チームの色に光る
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; b.add(box(0.5, 2.8, 0.5), '#4A5373', M4(cx + Math.cos(a) * 2.6, y0 + H + 1, cz + Math.sin(a) * 2.6)); }
      b.add(cone(4.4, 2.8, 4), tc[1], M4(cx, y0 + H + 3.8, cz, Math.PI / 4));
      flag(b, x + 8, 7.6, z + 5, 14, t);
      return y0 + H + 7;
    }
    // 西洋の城（本陣の型。石の主塔・角の丸い塔 4 本と尖り屋根・門）
    function euroCastle(b, x, y, z, t) {
      const tc = TEAM[t];
      b.add(box(18, 9, 18), '#98A2BC', M4(x, y, z));
      for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const a = i * Math.PI / 2, f = (k - 1.5) * 4.2; b.add(box(2, 2, 1.6), '#C6CEDF', M4(x + Math.cos(a) * 8.6 - Math.sin(a) * f, y + 9, z + Math.sin(a) * 8.6 + Math.cos(a) * f, -a + Math.PI / 2)); }
      b.add(box(10, 14, 10), '#C6CEDF', M4(x - 1, y + 9, z - 1));
      for (let k = 0; k < 3; k++) { b.add(box(1.4, 2.4, 0.4), '#1C2238', M4(x - 4 + k * 3, y + 17, z + 4.1)); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; b.add(box(1.8, 1.8, 1.8), '#EEF2FA', M4(x - 1 + Math.cos(a) * 5, y + 23, z - 1 + Math.sin(a) * 5, -a)); }
      b.add(cone(5.8, 7, 8), '#2E3552', M4(x - 1, y + 24.8, z - 1));
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, px = x + Math.cos(a) * 11.5, pz = z + Math.sin(a) * 11.5;
        b.add(cyl(3.4, 3.8, 15, 8), '#C6CEDF', M4(px, y, pz)); b.add(cyl(4, 4, 1, 8), '#98A2BC', M4(px, y + 15, pz)); b.add(cone(4.4, 6.5, 8), '#2E3552', M4(px, y + 16, pz));
        b.add(box(0.9, 1.8, 0.3), '#1C2238', M4(px + Math.cos(a) * 3.6, y + 10, pz + Math.sin(a) * 3.6, -a + Math.PI / 2)); }
      b.add(box(5, 6.4, 0.6), '#2A1A16', M4(x, y, z + 9)); b.add(cyl(2.5, 2.5, 0.6, 8, ).rotateX(Math.PI / 2), '#2A1A16', M4(x, y + 6.4, z + 9.3));
      for (let k = -1; k <= 1; k += 2) b.add(box(2.6, 5.4, 0.4), tc[0], M4(x + k * 5.5, y + 2.5, z + 9.2));
      flag(b, x - 1, y + 31.8, z - 1, 8, t);
      return y + 40;
    }
    function rocks(b, x, z, seed) {
      sd = seed; for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, rr = i ? 5 + rnd() * 10 : 0, h = i ? 0.6 + rnd() * 0.8 : 1.6, s = i ? 3 + rnd() * 4 : 7.5;
        const g = new T.DodecahedronGeometry(s, 0); b.add(g, rnd() > 0.5 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, -1, z + Math.sin(a) * rr, rnd() * 6, rnd() * 0.6, rnd() * 0.6, 1, h * 1.4, 1)); }
    }

    // ---------- three.js の準備
    const renderer = new T.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(3, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.BasicShadowMap;
    stage.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', touchAction: 'none' });
    const scene = new T.Scene(); scene.background = new T.Color('#050B1E'); scene.fog = new T.Fog('#0A1530', 900, 2600);
    const camera = new T.PerspectiveCamera(30, 1, 10, 6000);
    const SUN = new T.Vector3(-0.42, 0.34, -0.84).normalize(); // 夜明けの方角（空の紅・光の道）
    const KEY = new T.Vector3(-0.5, 0.78, 0.38).normalize();
    scene.add(new T.HemisphereLight('#8EA4DA', '#241A3A', 0.62));
    const rim = new T.DirectionalLight('#FF6A4A', 0.55); rim.position.copy(SUN).multiplyScalar(400); scene.add(rim);
    const sun = new T.DirectionalLight('#FFE6D0', 0.72); sun.position.copy(KEY).multiplyScalar(400); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 10, far: 1200 }); sun.shadow.bias = -0.0015; scene.add(sun); scene.add(sun.target);

    // 空（紅の残光は太陽の向きに・横縞で切る）
    const sky = new T.Mesh(new T.SphereGeometry(4000, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
      uniforms: { sun: { value: SUN } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vD; uniform vec3 sun;
      void main(){ float h = vD.y; vec2 a = normalize(vD.xz), s = normalize(sun.xz); float az = max(dot(a,s),0.);
        vec3 c = mix(vec3(.04,.08,.19), vec3(.008,.02,.06), smoothstep(0.,.5,h));
        float g = pow(az, 18.) * exp(-max(h,0.)*16.); c = mix(c, vec3(.69,.12,.21), clamp(g*1.4,0.,1.)); c = mix(c, vec3(1.,.35,.24), clamp(g*g*1.3,0.,1.));
        float st = step(.5, fract(h*90.)); c = mix(c, vec3(.43,.08,.19), g*.5*st*step(.01,h));
        if (h < 0.) c = vec3(.02,.04,.12);
        gl_FragColor = vec4(c,1.); }` }));
    sky.renderOrder = -1; scene.add(sky);

    // ---------- 海（平らな水面。マス・持ち主・波・きらめき・泡・渦はここで描く）
    const OWN_D = new Uint8Array(32 * 32 * 4);
    const ownTex = (() => { const N = 32, d = OWN_D; cells.forEach((c) => { const i = ((c.r + 16) * N + (c.q + 16)) * 4; d[i] = c.own + 1; d[i + 1] = c.ch; d[i + 2] = c.kind === 'rock' ? 1 : 0; d[i + 3] = 255; });
      const t = new T.DataTexture(d, N, N, T.RGBAFormat); t.magFilter = t.minFilter = T.NearestFilter; t.needsUpdate = true; return t; })();
    const FOAM = []; const foamAt = (q, r, rad) => { const [x, z] = W3(q, r); FOAM.push(new T.Vector4(x, z, rad, 0)); };
    foamAt(-2, 1, 22.6); foamAt(3, -1, 22.6); foamAt(0, 0, 18.6); foamAt(2, 2, 13); foamAt(-3, -1, 13); foamAt(1, -4, 13);
    [[-3, 3], [2, 1]].forEach(([q, r]) => { const [x, z] = W3(q, r); for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; FOAM.push(new T.Vector4(x + Math.cos(a) * rr, z + Math.sin(a) * rr, 1.6, 1)); } });
    while (FOAM.length < 32) FOAM.push(new T.Vector4(0, 0, -99, 0));
    while (FOAM.length < 24) FOAM.push(new T.Vector4(0, 0, -99, 0));
    const bossXZ = W3(0, -3);
    const U = { uBd: { value: 2 }, uT: { value: 0 }, uOwn: { value: ownTex }, uSun: { value: SUN }, uFoam: { value: FOAM }, uBoss: { value: new T.Vector4(bossXZ[0], bossXZ[1], 23, 1) }, uHole: { value: new T.Vector4(0, 0, 0, 0) },
      uTeamA: { value: TEAM.map((t) => new T.Color(t[0])) }, uTeamM: { value: TEAM.map((t) => new T.Color(t[2])) }, uTeamS: { value: TEAM.map((t) => new T.Color(t[3])) }, uTeamD: { value: TEAM.map((t) => new T.Color(t[4])) } };
    const waterMat = new T.MeshLambertMaterial({ color: '#0A1530' });
    waterMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
    varying vec3 vW; uniform float uT; uniform sampler2D uOwn; uniform vec3 uSun; uniform vec4 uFoam[32]; uniform vec4 uBoss; uniform vec4 uHole; uniform float uBd; uniform vec3 uTeamA[6]; uniform vec3 uTeamM[6]; uniform vec3 uTeamS[6]; uniform vec3 uTeamD[6];
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
    vec2 hround(vec2 a){ vec3 c=vec3(a.x,-a.x-a.y,a.y), rc=floor(c+.5), d=abs(rc-c); if(d.x>d.y&&d.x>d.z) rc.x=-rc.y-rc.z; else if(d.y>d.z) rc.y=-rc.x-rc.z; else rc.z=-rc.x-rc.y; return vec2(rc.x,rc.z); }
    vec4 cellAt(vec2 h){ vec2 uv=(h+16.5)/32.; if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) return vec4(0.); return texture2D(uOwn, uv)*255.; }
    vec3 wCol; vec3 wGlint;`).replace('vec4 diffuseColor = vec4( diffuse, opacity );', `vec4 diffuseColor = vec4( diffuse, opacity );
    { vec2 p = vW.xz; float t = uT; if (length(p - uHole.xy) < uHole.z) discard;
      vec2 hf = vec2((0.57735*p.x - p.y/3.)/25., (2./3.*p.y)/25.); vec2 h = hround(hf);
      vec2 cc = vec2(43.30127*(h.x+h.y/2.), 37.5*h.y), l = p - cc;
      float a0 = l.x, a1 = dot(l, vec2(.5,.8660254)), a2 = dot(l, vec2(-.5,.8660254));
      float m = max(abs(a0), max(abs(a1), abs(a2))); float ed = 21.6506 - m;
      vec2 nd = abs(a0)>=m-1e-4 ? vec2(sign(a0),0.) : abs(a1)>=m-1e-4 ? vec2(0.,sign(a1)) : vec2(-sign(a2), sign(a2));
      vec4 me = cellAt(h), nb = cellAt(h + nd);
      float fw = max(fwidth(ed), .02);
      float inB = step(254., me.a);
      float dist = length(cameraPosition - vW);
      // 水の地色: ゆっくり動く濃淡を 3 段に（床に見せない）
      float sw = n2(p*.011 + vec2(t*.02, -t*.015)) * .6 + n2(p*.045 - vec2(t*.05, 0.)) * .4;
      int ow = int(me.r + .5) - 1;
      vec3 tA = vec3(0.), tM = vec3(0.), tS = vec3(0.), tD = vec3(0.);
      for (int i = 0; i < 6; i++) if (i == ow) { tA = uTeamA[i]; tM = uTeamM[i]; tS = uTeamS[i]; tD = uTeamD[i]; }
      vec3 c = sw < .42 ? vec3(.020,.043,.118) : sw < .7 ? vec3(.039,.082,.188) : vec3(.059,.122,.271);
      if (ow >= 0) c = sw < .64 ? tD : tS;
      if (inB < .5) c = sw < .62 ? vec3(.020,.043,.118) : vec3(.039,.082,.188);
      // 波頭: 1 ドットの細い横線が切れ切れに流れる
      float fz = max(fwidth(p.y), .05), ln = p.y / 8.;
      float lane = floor(ln), ly = (fract(ln) - .5) * 8.;
      float ph = h21(vec2(lane, 3.));
      float segx = fract(p.x / 46. + ph * 9. + t * (.035 + ph * .05) + sin(lane * .9 + t * .5) * .08);
      float wmask = (1. - step(fz * .9, abs(ly - sin(p.x*.05 + lane)*1.2))) * step(.74, segx) * step(.35, n2(vec2(p.x*.02 - t*.1, lane*1.3)));
      vec3 crest = ow >= 0 ? tM : (n2(vec2(lane, p.x*.01)) > .5 ? vec3(.118,.29,.478) : vec3(.165,.431,.604));
      c = mix(c, crest, wmask * (1. - step(1300., dist)));
      // マスの線: 1 ドット幅。持ち主の変わる辺はチームの色で太く
      int no = int(nb.r + .5) - 1;
      if (inB > .5) {
        float edgeL = 1. - step(fw*1.05, ed);
        vec3 lc = ow >= 0 ? (no == ow ? tS : tM) : vec3(.059,.122,.271);
        float fade = 1. - step(1500., dist);
        c = mix(c, lc, edgeL * fade);
        if (ow >= 0 && no != ow) {
          if (uBd < 1.5) c = mix(c, tA, (1. - step(fw*2.1, ed)) * fade);
          else if (uBd < 2.5) c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade);
          else if (uBd < 3.5) { float along = dot(l, vec2(-nd.y, nd.x)) + h.x*13. + h.y*29.;
            float fb = (1. - step(fw*1.7, ed)) * step(.38, n2(vec2(along*.32 - t*.9, ed*.4 + t*.3)));
            c = mix(c, tA, step(fw*1.7, ed) * (1. - step(fw*2.8, ed)) * fade);
            c = mix(c, vec3(.867,.957,1.), fb * fade); }
          else { float gl = 1. - smoothstep(0., 7., ed); c = mix(c, tM, step(.5, gl) * fade); c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade); }
        }
        // 挑めるマス: シアンの点線（流れる）
        if (me.g > .5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 - t*.35));
          float band = step(fw*2.2, ed) * (1. - step(fw*4.2, ed)); c = mix(c, vec3(0.,.898,1.), band * dsh); }
        // コマを動かせるマス（緑）・一騎打ちで取れるマス（黄）: 流れる点線
        if (me.b > 1.5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 + (me.b > 2.5 ? -t : t)*.5));
          float band = step(fw*2.2, ed) * (1. - step(fw*4.8, ed)); c = mix(c, me.b > 2.5 ? vec3(1.,.757,.353) : vec3(.239,.949,.604), band * dsh); }
      }
      // ボスの渦
      float bd = length(p - uBoss.xy);
      if (bd < uBoss.z + 6.) { float ang = atan(p.y - uBoss.y, p.x - uBoss.x);
        float sp = fract(ang/6.2832*3. + log(bd + 1.)*1.5 - t*.45);
        float inside = 1. - smoothstep(uBoss.z - 4., uBoss.z + 4., bd);
        c = mix(c, vec3(.008,.02,.059), inside * (1. - smoothstep(0., 16., bd)) * .9);
        c = mix(c, vec3(.118,.29,.478), inside * step(.82, sp) * smoothstep(3., 9., bd));
        c = mix(c, vec3(.867,.957,1.), inside * step(.94, sp) * smoothstep(12., 20., bd) * step(.4, n2(p*.3 + t)));
        c = mix(c, vec3(0.,.898,1.), step(abs(bd - uBoss.z - 2.), 1.2) * step(.5, fract(ang*3.8197 + t*.3)) * .9); }
      // 泡: 建物と岩のまわり（ちぎれた白い輪）
      float fo = 0.;
      for (int i = 0; i < 32; i++) { vec4 f = uFoam[i]; if (f.z < 0.) continue; float d = length(p - f.xy) - f.z;
        float wdt = f.w > .5 ? 1.4 : 2.2; float br = step(.5, n2(vec2(atan(p.y-f.y, p.x-f.x)*(f.w>.5?2.:7.), t*.8) + p*.06));
        fo = max(fo, (1. - step(wdt, d)) * step(-.6, d) * br);
        if (f.w < .5) { float rp = fract(t*.18 + float(i)*.37); fo = max(fo, step(abs(d - 4. - rp*10.), .7) * (1. - rp) * step(.55, n2(vec2(atan(p.y-f.y,p.x-f.x)*9., float(i))))); } }
      c = mix(c, vec3(.867,.957,1.), fo * .95);
      // 夜明けの光の道: カメラから太陽の向きにならぶ紅と橙の短い線
      vec2 vd = normalize(vW.xz - cameraPosition.xz); float al = dot(vd, normalize(uSun.xz));
      float col = smoothstep(.93, .995, al) * smoothstep(80., 420., dist);
      float dash = step(.62, fract(p.x*.06 + h21(vec2(floor(p.y/3.), 9.))*5. + t*.25)) * step(.5, h21(vec2(floor(p.y/3.), floor(t*1.5))));
      wGlint = col * dash * mix(vec3(.69,.12,.21), vec3(1.,.54,.23), smoothstep(.97,.995,al));
      // 小さなきらめき（ときどき点く白とシアンの 1 ドット）
      vec2 sg = floor(p / 7.); float sk = h21(sg); vec2 sl = (fract(p / 7.) - .5) * 7.; float on = step(.93, sk) * step(.7, fract(t*.5 + sk*13.)) * (1. - step(max(fwidth(p.x), fz) * .7, max(abs(sl.x), abs(sl.y))));
      wGlint += on * (1. - smoothstep(300., 1200., dist)) * (sk > .993 ? vec3(.9) : vec3(.3,.75,.85));
      wCol = c; }`).replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive;')
      .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', 'gl_FragColor = vec4( wCol * mix(.6, 1., getShadowMask()) + wGlint, 1. );');
    };
    waterMat.extensions = { derivatives: true };
    const water = new T.Mesh(new T.PlaneGeometry(9000, 9000, 1, 1).rotateX(-Math.PI / 2), waterMat); water.receiveShadow = true; scene.add(water);

    // ---------- 建物・岩・防材・灯浮標
    const tagPts = [];
    const tag = (name, x, y, z) => tagPts.push({ name, v: new T.Vector3(x, y, z) });
    {
      const b = new B();
      let [x, z] = W3(-2, 1); dock(b, x, z, 0); const ky = keep(b, x + 2, 6.5, z - 2, 1, 0); tag('本陣（天守）', x, ky + 10, z);
      [x, z] = W3(3, -1); dock(b, x, z, 3); const ey = euroCastle(b, x, 6.5, z, 3); tag('本陣（西洋の城）', x, ey + 2, z);
      [x, z] = W3(0, 0); const fy = lightFort(b, x, z, 0); tag('要塞（灯台）', x + 2.5, fy + 4, z - 2.5);
      [x, z] = W3(-3, 3); const ty = lightToride(b, x, z, 0); tag('砦（小さな灯台）', x - 1.5, ty + 3, z - 1.5);
      [x, z] = W3(2, 1); lightToride(b, x, z, 3);
      [x, z] = W3(2, 2); rocks(b, x, z, 11); tag('岩礁', x, 16, z);
      [x, z] = W3(-3, -1); rocks(b, x, z, 23);
      [x, z] = W3(1, -4); rocks(b, x, z, 5);
      scene.add(b.mesh());
    }
    // 境界線の形（切り替えで見せ分け）: 防材 = 丸太と浮き・ロープ = 浮きを細い綱でつなぐ
    const boomMesh = (() => { const b = new B();
      cells.forEach((c) => {
        if (c.own < 0 || c.kind) return;
        DIRS.forEach(([dq, dr], i) => {
          const n = cells.get(K(c.q + dq, c.r + dr)); if (!n || n.own === c.own || n.kind === 'rock' || n.kind === 'boss') return;
          const [cx, cz] = W3(c.q, c.r), [nx, nz] = W3(c.q + dq, c.r + dr), mx = (cx + nx) / 2, mz = (cz + nz) / 2;
          const dx = nx - cx, dz = nz - cz, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
          const ex = -uz, ez = ux, ry = Math.atan2(-ez, ex), off = 2.4;
          for (let k = -1; k <= 1; k++) { const px = mx - ux * off + ex * k * 7.3, pz = mz - uz * off + ez * k * 7.3;
            b.add(new T.CylinderGeometry(1.15, 1.15, 6.6, 6).rotateZ(Math.PI / 2), k ? '#6E4630' : '#9A6A44', M4(px, 0.35, pz, ry));
            b.add(new T.IcosahedronGeometry(1.1, 0), TEAM[c.own][1], M4(px + ex * 3.6, 0.9, pz + ez * 3.6)); }
          for (let k = -1; k <= 1; k += 2) b.add(cyl(0.9, 1.1, 5.5, 5), '#4A2E22', M4(mx - ux * off + ex * k * 11.6, -1.5, mz - uz * off + ez * k * 11.6));
        });
      });
      const m = b.mesh(); scene.add(m); return m; })();
    const ropeMesh = (() => { const b = new B();
      cells.forEach((c) => {
        if (c.own < 0 || c.kind === 'hq' || c.kind === 'hq2') return;
        DIRS.forEach(([dq, dr]) => {
          const n = cells.get(K(c.q + dq, c.r + dr)); if (!n || n.own === c.own) return;
          const [cx, cz] = W3(c.q, c.r), [nx, nz] = W3(c.q + dq, c.r + dr), mx = (cx + nx) / 2, mz = (cz + nz) / 2;
          const dx = nx - cx, dz = nz - cz, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len, ex = -uz, ez = ux, off = 2.2;
          beam(b, mx - ux * off - ex * 12, 0.7, mz - uz * off - ez * 12, mx - ux * off + ex * 12, 0.7, mz - uz * off + ez * 12, 0.22, '#C6CEDF', 4);
          for (let k = -2; k <= 2; k++) { const px = mx - ux * off + ex * k * 5.2, pz = mz - uz * off + ez * k * 5.2;
            b.add(cyl(1, 1.3, 1.6, 6), TEAM[c.own][k % 2 ? 1 : 0], M4(px, -0.3, pz)); b.add(cyl(0.2, 0.2, 1.4, 4), '#1C2238', M4(px, 1.3, pz)); }
        });
      });
      const m = b.mesh(); m.castShadow = false; scene.add(m); return m; })();
    tag('ボス（ダイオウイカ）', bossXZ[0], 34, bossXZ[1]);
    // 灯浮標（マスの角に 6 つ。守り 1000 で 6 つ点く）
    {
      const pts = []; cells.forEach((c) => { if (c.own < 0 || c.kind === 'hq' || c.kind === 'hq2' || c.kind === 'fort') return; const n = Math.round(Math.min(1000, c.def) / 1000 * 6), [x, z] = W3(c.q, c.r);
        for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i) * Math.PI / 180; pts.push([x + Math.cos(a) * 18.6, z + Math.sin(a) * 18.6, i < n, c.own]); } });
      const body = new T.InstancedMesh(new T.CylinderGeometry(1.3, 1.8, 3.6, 6).translate(0, 0.6, 0), new T.MeshLambertMaterial({ color: '#2E3552' }), pts.length);
      const lamp = new T.InstancedMesh(new T.BoxGeometry(1.7, 1.7, 1.7), new T.MeshBasicMaterial({ color: '#ffffff' }), pts.length);
      pts.forEach(([x, z, lit, t], i) => { body.setMatrixAt(i, M4(x, 0, z)); lamp.setMatrixAt(i, M4(x, 3.3, z, Math.PI / 4)); lamp.setColorAt(i, new T.Color(lit ? '#FFC15A' : '#16305E')); });
      body.castShadow = true; scene.add(body, lamp);
    }
    // ボス: M11 と同じ形（12-14 先生）= Codex の渦を漏斗に貼って回す＋ボスのドット絵（Codex）を縁から厚くした立体。海は渦の所だけくり抜く（uHole）
    const BC = (() => {
      const g = new T.Group(); g.position.set(bossXZ[0], 0, bossXZ[1]); scene.add(g);
      const vtx = new T.Group(); g.add(vtx);
      const pts = []; for (let i = 0; i <= 14; i++) { const f = i / 14; pts.push(new T.Vector2(Math.max(0.6, 21.6 * (1 - f)), -16 * Math.pow(f, 1.7) + 0.05)); }
      const lg = new T.LatheGeometry(pts, 48); { const pa = lg.attributes.position, uv = lg.attributes.uv; for (let i = 0; i < pa.count; i++) uv.setXY(i, 0.5 + pa.getX(i) / 43.2, 0.5 - pa.getZ(i) / 43.2); uv.needsUpdate = true; }
      const funMat = new T.MeshBasicMaterial({ side: T.DoubleSide, alphaTest: 0.5, fog: false, color: '#050B1E' });
      const fun = new T.Mesh(lg, funMat); vtx.add(fun);
      const ring = new T.Mesh(new T.RingGeometry(21.9, 23.6, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.9 })); ring.position.y = 0.2; vtx.add(ring);
      const vox = new T.Group(); g.add(vox); let voxH = 40;
      const spray = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#FFFFFF' }), 22); spray.frustumCulled = false; g.add(spray);
      const SP = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * Math.PI * 2, ph: (i * 0.37) % 1, s: 0.8 + (i % 3) * 0.35 }));
      const load = (id, cb) => { const im = new Image(); im.onload = () => { try { cb(im); } catch (_) {} }; im.src = '' + id; };
      load('/tree/newyear/board/vortex64.png', (im) => { const tex = new T.Texture(im); tex.magFilter = tex.minFilter = T.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true; funMat.map = tex; funMat.color.set('#FFFFFF'); funMat.needsUpdate = true; });
      load('/tree/newyear/board/boss_squid.png', (im) => {   // ダイオウイカ（48×48・目は 2 つ 12-14）
        const W = 48, BS = 0.98, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, W, W);
        const d = x.getImageData(0, 0, W, W).data, on = (i, j) => i >= 0 && j >= 0 && i < W && j < W && d[(j * W + i) * 4 + 3] > 127;
        const dist = new Int8Array(W * W), q = [];
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j) && (!on(i - 1, j) || !on(i + 1, j) || !on(i, j - 1) || !on(i, j + 1))) { dist[j * W + i] = 1; q.push(i, j); }
        for (let k = 0; k < q.length; k += 2) { const i = q[k], j = q[k + 1], v = dist[j * W + i]; if (v >= 3) continue;
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const ii = i + a, jj = j + b; if (on(ii, jj) && !dist[jj * W + ii]) { dist[jj * W + ii] = v + 1; q.push(ii, jj); } }); }
        const vv = []; let minY = W, maxY = 0;
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j)) { const tt = Math.min(3, dist[j * W + i] || 3), o = (j * W + i) * 4; minY = Math.min(minY, j); maxY = Math.max(maxY, j);
          for (let z = -tt; z < tt; z++) vv.push([i, j, z, d[o], d[o + 1], d[o + 2]]); }
        const imh = new T.InstancedMesh(new T.BoxGeometry(BS, BS, BS), new T.MeshLambertMaterial(), vv.length); imh.castShadow = true; const col = new T.Color();
        vv.forEach(([i, j, z, r, gg, b], k) => { imh.setMatrixAt(k, M4((i - 23.5) * BS, (maxY - j) * BS, (z + 0.5) * BS)); col.setRGB(r / 255, gg / 255, b / 255); imh.setColorAt(k, col); });
        imh.instanceMatrix.needsUpdate = true; if (imh.instanceColor) imh.instanceColor.needsUpdate = true; vox.add(imh); voxH = (maxY - minY + 1) * BS; });
      U.uBoss.value.x = 1e5;   // 水面に描いていた渦は使わない
      return { tick(t, dt, o) { o = o || {};
        const vs = Math.max(0.001, 1 - (o.close || 0)), sk = o.sink || 0, on = !o.hide;
        g.visible = on; vtx.scale.set(vs, 1, vs); fun.rotation.y -= dt * 0.9; ring.material.opacity = 0.55 + 0.4 * (Math.floor(t * 2.5) % 2);
        vox.position.y = -voxH * 0.26 + Math.sin(t * 1.3) * 1.2 * (1 - sk) - 60 * sk;
        vox.rotation.y = Math.sin(t * 0.7) * 0.28 + Math.sin(t * 21) * 0.25 * (o.thrash || 0); vox.rotation.z = Math.sin(t * 1.1) * 0.03 + (o.tilt || 0);
        SP.forEach((p, i) => { const u = (t * 0.35 + p.ph) % 1, a = p.a - t * 1.6 - u * 3, rr = 22 * (1 - u * 0.85), y = -14 * Math.pow(u, 1.7) + 0.6 + Math.sin(u * Math.PI) * 2.5;
          spray.setMatrixAt(i, M4(Math.cos(a) * rr * vs, y, Math.sin(a) * rr * vs, a, 0, 0, p.s * (1 - u * 0.6))); });
        spray.instanceMatrix.needsUpdate = true;
        U.uHole.value.set(bossXZ[0], bossXZ[1], on ? 21.4 * vs : 0, 0); } };
    })();
    // 灯台の灯と回る光
    const beams = [];
    { const lm = new T.MeshBasicMaterial({ color: '#FFE9A8' });
      GLOWS.forEach(([x, y, z, r, h, col]) => { const g = new T.Mesh(new T.CylinderGeometry(r, r, h, 10), col ? new T.MeshBasicMaterial({ color: col }) : lm); g.position.set(x, y, z); scene.add(g); });
      const bm = new T.MeshBasicMaterial({ color: '#FFE9A8', transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide, fog: false });
      BEAMS.forEach(([x, y, z, L]) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, L, -6, -7, L, -6, 7, 0, 0, 0, -L, -6, 7, -L, -6, -7], 3));
        const m = new T.Mesh(g, bm); m.position.set(x, y, z); m.renderOrder = 4; scene.add(m); beams.push(m); }); }

    // ---------- 一騎打ちのコマ（影）— PVP_お正月 §7 の I01。形と色はポーンのモデル 6jAJWD6cnDR4zKN3ETb7z6（12-12 18:47 先生が決定）
    //   基本はグレー・襟の下の環と台の縁は自チームの色（光らない）・光るのは頭の宝石だけ（あなたはシアン）・今日挑まれた子は宝石を消して全体を灰に。コマは自軍のマスだけ（本陣は不可）
    const TN = { 0: '紅潮丸', 3: '青嵐', 4: '翠波' }, TOP_TEAM = 3;
    const KOMA = [
     { name: 'あなた', t: 0, q: -1, r: 0, p: 82, me: true }, { name: 'はると', t: 0, q: -2, r: 2, p: 76 }, { name: 'みお', t: 0, q: 0, r: 1, p: 88 }, { name: 'そら', t: 0, q: -3, r: 1, p: 72 },
     { name: 'かいと', t: 3, q: 2, r: 0, p: 90 }, { name: 'りこ', t: 3, q: 1, r: 1, p: 85 }, { name: 'そうた', t: 3, q: 3, r: -2, p: 80, hit: true }, { name: 'ゆうき', t: 3, q: 4, r: -1, p: 78 },
     { name: 'ゆい', t: 4, q: -3, r: 0, p: 76 }, { name: 'れん', t: 4, q: -4, r: 1, p: 88 }, { name: 'あおい', t: 4, q: -4, r: 4, p: 70 }, { name: 'けい', t: 4, q: -4, r: 0, p: 80 }];
    const LEFT = { duel: 1, spar: 3, move: 2 };
    let KOMA_ON = 1;
    const KOMA_HIT = new T.MeshBasicMaterial({ visible: false });
    const HALO_TEX = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
    const glowM = (col) => new T.MeshBasicMaterial({ color: col });
    function halo(ud, parent, col, s, x, y, z, op = 1) { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: op, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
      m.position.set(x, y, z); m.scale.set(s, s, 1); m.renderOrder = 5; m.userData.s = s; parent.add(m); ud.halos.push(m); }
    GLOWS.forEach(([x, y, z, r, h, col]) => { if (!col) return; const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: 0.8, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(14, 14, 1); m.renderOrder = 5; scene.add(m); });
    function kCols(k) { const tc = TEAM[k.t];
      if (k.hit) return { head: '#4A5373', body: '#4A5373', metal: '#6E7896', base: '#2E3552', band: '#4A5373', gem: '#2E3552', on: false };
      return { head: '#C6CEDF', body: '#98A2BC', metal: '#C6CEDF', base: '#6E7896', band: tc[1], gem: k.me ? '#00E5FF' : tc[0], on: true }; }
    // ポーン: 回転体の輪郭（半径, 高さ）。1 = マスの 1/50。モデルと同じ
    const PAWN = (() => { const V = (a) => a.map(([x, y]) => new T.Vector2(x, y)); return {
      base: V([[0, -1.2], [7.4, -1.2], [7.6, 0.2], [7.2, 1.2], [6.6, 1.6]]),
      skirt: V([[6.6, 1.6], [6.4, 2.6], [5, 3.4], [4.4, 4.4]]),
      body: V([[4.4, 4.4], [3.4, 6.4], [2.7, 9.5], [2.3, 12.4], [2.3, 13.2]]),
      collar: V([[2.3, 13.2], [4.3, 13.6], [4.6, 14.6], [3.7, 15.2], [2.2, 15.5], [0, 15.5]]) }; })();
    function pawn(body, c, ud) {
      const b = new B();   // 光らない部分（1 つの形にまとめる）
      b.add(new T.LatheGeometry(PAWN.base, 14), c.base);
      b.add(new T.LatheGeometry(PAWN.skirt, 14), c.metal);
      b.add(new T.LatheGeometry(PAWN.body, 14), c.body);
      b.add(new T.LatheGeometry(PAWN.collar, 14), c.metal);
      b.add(new T.IcosahedronGeometry(4.3, 1), c.head, M4(0, 19.6, 0));
      b.add(new T.TorusGeometry(7.45, 0.42, 4, 20).rotateX(Math.PI / 2), c.band, M4(0, 0.5, 0));    // 台の縁の線
      b.add(new T.TorusGeometry(2.75, 0.55, 4, 14).rotateX(Math.PI / 2), c.band, M4(0, 12.6, 0));   // 襟の下の環
      body.add(b.mesh());
      const gem = new T.Mesh(new T.OctahedronGeometry(1.5, 0), glowM(c.gem)); gem.position.y = 25.1; body.add(gem);   // 光る部分 = 頭の宝石だけ
      if (c.on) halo(ud, body, c.gem, 16, 0, 25.1, 0);
    }
    function komaMesh(k) {
      const g = new T.Group(), c = kCols(k), body = new T.Group(); body.rotation.order = 'YXZ'; g.add(body);
      const ud = { body, halos: [] }; g.userData = ud;
      pawn(body, c, ud);   // 足もとの輪と光の柱はなし（12-12 17:58 先生）
      const hm = new T.Mesh(new T.CylinderGeometry(9, 9, 34, 8).translate(0, 15, 0), KOMA_HIT); hm.userData.k = k; g.add(hm); k.hm = hm;
      return g;
    }
    const selRing = new T.Mesh(new T.RingGeometry(9.6, 11.2, 6).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#EEF2FA' })); selRing.visible = false; scene.add(selRing);
    // 選んだマス: 白い六角の縁＋浮かぶひし形（M01）
    const selHex = new T.Group(); selHex.visible = false; scene.add(selHex);
    selHex.add(new T.Mesh(new T.RingGeometry(19.6, 23.2, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2).translate(0, 0.9, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })));
    const selGem = new T.Mesh(new T.OctahedronGeometry(3.4, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })); selGem.scale.set(1, 1.5, 1); selHex.add(selGem);
    function slotPos(k) {
      const c = cells.get(K(k.q, k.r)), [x, z] = W3(k.q, k.r), same = KOMA.filter((o) => o.q === k.q && o.r === k.r), i = same.indexOf(k);
      const base = c.kind === 'fort' ? [-7, 9, -8] : c.kind === 'toride' ? [6, 7.6, -6] : [0, 0, 0], off = [[0, 0], [10, 5], [-10, 5], [0, -11]][i % 4];
      return new T.Vector3(x + base[0] + off[0], base[1], z + base[2] + off[1]);
    }
    KOMA.forEach((k, i) => { k.ph = i * 1.3; k.g = komaMesh(k); scene.add(k.g); k.to = slotPos(k); k.cur = k.to.clone(); k.yaw = Math.atan2(-k.to.x, -k.to.z);
      k.tag = { name: k.name, v: new T.Vector3(), cls: 'km' + (k.me ? ' me' : ''), sty: k.hit ? '#4A5373' : TEAM[k.t][0] }; tagPts.push(k.tag); });
    function remesh(k) { scene.remove(k.g); k.g = komaMesh(k); k.g.visible = !!KOMA_ON; scene.add(k.g); k.tag.sty = k.hit ? '#4A5373' : TEAM[k.t][0]; }
    function komaTick(t, now) {
      KOMA.forEach((k) => {
        let p = k.to;
        if (k.anim) { const f = Math.min(1, (now - k.anim.s) / 480), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
          p = k.anim.from.clone().lerp(k.to, e); p.y += Math.sin(Math.PI * f) * 14; if (f >= 1) k.anim = null; }
        k.cur.copy(p); k.g.position.copy(p);
        if (sel === k) k.g.position.y += 1.6 + Math.sin(t * 4) * 1.2;
        const ud = k.g.userData; if (k.yc === undefined) k.yc = k.yaw; let dy = k.yaw - k.yc; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); k.yc += dy * 0.15;
        ud.body.rotation.y = k.yc;
        ud.halos.forEach((h, i) => { const s = h.userData.s * (1 + 0.12 * Math.sin(t * 2.6 + k.ph + i)); h.scale.set(s, s, 1); });
        k.tag.v.set(p.x, p.y + 36, p.z);
      });
      if (sel) selRing.position.set(sel.cur.x, sel.cur.y + 0.4, sel.cur.z);
    }
    function mark(list, v) {
      cells.forEach((c) => { OWN_D[((c.r + 16) * 32 + (c.q + 16)) * 4 + 2] = c.kind === 'rock' ? 1 : 0; });
      list.forEach(([q, r]) => { OWN_D[((r + 16) * 32 + (q + 16)) * 4 + 2] = v; }); ownTex.needsUpdate = true;
    }

    const nbrs = (q, r, f) => DIRS.map(([dq, dr]) => cells.get(K(q + dq, r + dr))).filter((n) => n && f(n));
    let sel = null, selC = null, moveSet = new Set();
    const TG = { 0: 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z', 3: 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z', 4: 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z' };
    const PIXI = { gyorin: 'M3 0h1v1H3zM2 1h3v1H2zM1 2h2v1H1zM4 2h2v1H4zM3 3h1v1H3zM2 4h3v1H2zM1 5h2v1H1zM4 5h2v1H4z', tsuru: 'M0 1h1v1H0zM6 1h1v1H6zM1 2h1v1H1zM5 2h1v1H5zM2 3h3v1H2zM3 4h1v2H3z', hasami: 'M0 1h1v5H0zM1 2h1v3H1zM6 1h1v5H6zM5 2h1v3H5zM2 3h3v1H2z', iso: 'M1 1h2v1H1zM0 2h1v3H0zM1 5h2v1H1zM4 1h2v1H4zM6 2h1v3H6zM4 5h2v1H4z', shield: 'M0 0h7v4H0zM1 4h5v1H1zM2 5h3v1H2zM3 6h1v1H3z', tower: 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM6 0h1v1H6zM0 1h7v1H0zM1 2h5v5H1z', buff: 'M3 0h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM2 2h3v3H2zM3 5h1v2H3z', pawn: 'M3 0h1v1H3zM2 1h3v2H2zM3 3h1v2H3zM1 5h5v2H1z' };
    const EYE = 'M2 1h3v1H2zM1 2h1v1H1zM5 2h1v1H5zM0 3h1v1H0zM6 3h1v1H6zM1 4h1v1H1zM5 4h1v1H5zM2 5h3v1H2zM3 3h1v1H3zM1 6h1v1H1zM3 6h1v1H3zM5 6h1v1H5z';
    const LEFT_CH = 5;
    const isoSet = (() => { const out = new Set(); [[0, -2, 1], [3, 3, -1]].forEach(([t, hq, hr]) => { const seen = new Set([K(hq, hr)]), qu = [cells.get(K(hq, hr))];
      while (qu.length) { const c = qu.pop(); nbrs(c.q, c.r, (n) => n.own === t && !seen.has(K(n.q, n.r))).forEach((n) => { seen.add(K(n.q, n.r)); qu.push(n); }); }
      cells.forEach((c) => { if (c.own === t && !seen.has(K(c.q, c.r))) out.add(K(c.q, c.r)); }); }); return out; })();
    const fxOf = (c) => {
      const E = c.own, ns = DIRS.map(([dq, dr]) => cells.get(K(c.q + dq, c.r + dr)) || null), mine = (n) => n && n.own === 0 && n.kind !== 'boss';
      const myN = ns.filter(mine).length, tsuru = myN >= 4, hasami = !tsuru && [0, 1, 2].some((i) => mine(ns[i]) && mine(ns[i + 3])), iso = isoSet.has(K(c.q, c.r));
      const atk = [], tm = [];
      if (tsuru) atk.push(['鶴翼', 10, 'tsuru']); else if (hasami) atk.push(['挟撃', 10, 'hasami']);
      if (iso) atk.push(['孤立', 10, 'iso']);
      const dn = tsuru || iso ? 0 : ns.filter((n) => n && n.own === E).length;
      if (dn) tm.push(['守る側の支援', Math.min(10, dn * 2), 'shield']);
      // 光らせるマス（§13-5）: 鶴翼 = 隣の自軍すべて／挟撃 = 向かい合う 2 つ／魚鱗 = 隣とその後ろ／守る側の支援 = 隣の守るチームのマス
      const lit = [], seen = new Set(), add = (n, kind, to) => { if (n && !seen.has(n)) { seen.add(n); lit.push({ n, kind, to }); } };
      if (tsuru) ns.forEach((n) => { if (mine(n)) add(n, 'tsuru', c); });
      else if (hasami) [0, 1, 2].forEach((i) => { if (mine(ns[i]) && mine(ns[i + 3])) { add(ns[i], 'hasami', c); add(ns[i + 3], 'hasami', c); } });
      let gy = false;
      DIRS.forEach(([dq, dr], i) => { const n2 = cells.get(K(c.q + 2 * dq, c.r + 2 * dr)); if (mine(ns[i]) && mine(n2)) { gy = true; add(ns[i], 'gyorin', c); add(n2, 'gyorin', ns[i]); } });
      if (gy) tm.push(['魚鱗', -4, 'gyorin']);
      if (!iso && !tsuru) ns.forEach((n) => { if (n && n.own === E) add(n, 'shield', c); });
      const mult = 1 + Math.min(50, atk.reduce((s, a) => s + a[1], 0)) / 100;
      const def = c.kind === 'toride' ? Math.round(c.def * 1.2) : c.def;
      return { atk, tm, mult, def, need: Math.floor(def / mult * 10 + 1e-6) / 10 + 0.1, iso, lit };
    };
    const mc = TEAM[0][0];
    const tg = (t, i, good, team) => good ? { t, i: PIXI[i] || PIXI.buff, c: mc, bd: '#8E2238', bg: '#1E0E22' } : { t, i: PIXI[i] || PIXI.buff, c: team != null ? TEAM[team][0] : '#FFB4C0', bd: team != null ? TEAM[team][2] : '#6E1430', bg: '#0A1328' };
    const cost = '';
    function sheetOf(c) {
      const base = { g: 'M0 0h5v5H0z', c: '#3C6FA8', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], buff: '', condK: '', cond: '', condC: '#E8EEFF', can: false, href: 'M02_brief.dc.html', btn: '', btnSub: '', sup: false, why: '', act: '', alt: false, altTxt: '', altSub: '', altHref: '' };
      const s = Object.assign({}, base);
      if (c.kind === 'rock') return Object.assign(s, { title: '岩礁', g: 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v3H0z', c: '#8A96BC', condK: '', cond: '島 · 隣の数に入らない', why: '通れない・挑戦できない' });
      if (c.kind === 'boss') {
        const all = DIRS.every(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return !n || n.kind === 'rock' || n.own === 0; });
        return Object.assign(s, { title: 'ダイオウイカ', g: EYE, c: '#B8F6FF', numK: 'ゲージ', num: '2,140', numSub: '/ 2,500', numC: '#FF7A8C',
          buff: '占領している間、占領した子は 1 日の挑戦回数が 1 回増えます。ほかのチームに奪われたら、奪った子に移ります。', condK: '状態', cond: all ? 'ABYSSからの使者 · 包囲中 · 撃破したチームが占領（5 マス分）' : 'ABYSSからの使者 · 隣 6 マスがすべて自軍のとき挑戦できる', condC: '#C8D2F0',
          can: all, href: 'M05_boss_entry.dc.html', btn: 'ボス戦', btnSub: '', why: all ? '' : 'まだ包囲していない' });
      }
      if (c.own < 0) return Object.assign(s, { title: '中立のマス', condK: '条件', cond: '正解 6 問以上（正答率 60%）· スコアがそのまま守りに', can: !!c.ch, btn: '占領', btnSub: cost, why: c.ch ? '' : 'まだ隣に自軍のマスがない' });
      const tn = TN[c.own] || '', t = TEAM[c.own][0];
      if (c.own === 0) {
        if (c.kind === 'hq') return Object.assign(s, { title: '紅潮丸 の本陣', g: TG[0], c: t, why: '奪えない · 隣のマスに挑戦できる' });
        if (c.kind === 'fort') return Object.assign(s, { title: '自軍のマス · 要塞', g: TG[0], c: t, numK: '守り', num: String(c.def), tags: [tg('要塞 · 取られない', 'tower', true)], condK: '', cond: '', why: '要塞は補強できない' });
        return Object.assign(s, { title: '自軍のマス' + (c.kind === 'toride' ? ' · 砦' : ''), g: TG[0], c: t, numK: '守り', num: String(c.kind === 'toride' ? Math.round(c.def * 1.2) : c.def), numSub: c.kind === 'toride' ? '（' + c.def + '）' : '',
          tags: (isoSet.has(K(c.q, c.r)) ? [tg('孤立', 'iso', false)] : []).concat(c.kind === 'toride' ? [tg('砦 守り +20%', 'tower', true)] : []),
          condK: '補強', cond: 'スコア ' + c.def + ' を超えれば守りを書き換え · 低ければそのまま', can: true, btn: '補強', btnSub: cost });
      }
      if (c.kind === 'hq' || c.kind === 'hq2') return Object.assign(s, { title: tn + ' の本陣', g: TG[c.own], c: t, why: '奪えない' });
      const f = fxOf(c), no = f.need > 1000;
      const tags = f.atk.map((a) => tg(a[0] + ' +' + a[1] + '%', a[2], true)).concat(f.tm.map((x) => x[1] < 0 ? tg(x[0] + ' ' + x[1] + ' 秒', x[2], true) : tg(x[0] + ' +' + x[1] + ' 秒', x[2], false, c.own)));
      if (c.kind === 'toride') tags.push(tg('砦 守り +20%', 'tower', false, c.own));
      return Object.assign(s, { title: tn + ' のマス', g: TG[c.own], c: t, numK: '守り', num: String(f.def), numSub: c.kind === 'toride' ? '（' + c.def + '）' : '', tags,
        condK: '条件', cond: '正解 6 問以上 · スコア ' + (no ? '満点でも届かない' : f.need.toFixed(1) + ' 以上') + (f.mult > 1 ? '（×' + f.mult.toFixed(2) + '）' : ''), condC: no ? '#FFB4C0' : '#E8EEFF',
        can: !!c.ch && !no, btn: '攻撃', btnSub: cost, sup: !!c.ch && !no, why: no ? '満点でも守りに届かない' : c.ch ? '' : '隣に自軍のマスがない' });
    }
    const push = (s) => OPT.ui(s ? Object.assign({ hasTags: s.tags.length > 0, hasBuff: !!s.buff, no: !s.can && !s.act, cols: s.sup || s.alt ? 2 : 1 }, s) : null);
    // ---------- 陣形の効果の見せ方（§13-5）: 光るマス・白い 7×7 のドット絵の矢印・印・札（矢印と札はドットにせず上に重ねて描く）
    const ov = new T.Scene(); let fxObjs = [];
    const PIXR = { tsuru: ['X.....X', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], hasami: ['X.....X', 'XX...XX', 'XXX.XXX', 'XX...XX', 'X.....X'], gyorin: ['...X...', '..XXX..', '.XX.XX.', '...X...', '..XXX..', '.XX.XX.'],
      iso: ['.XX.XX.', 'X.....X', '.......', 'X.....X', '.XX.XX.'], shield: ['XXXXXXX', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], tower: ['X.X.X.X', 'XXXXXXX', '.XXXXX.', '.XXXXX.', '.XXXXX.', 'XXXXXXX'],
      mark: ['...X...', '..XXX..', '.XX.XX.', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], bolt: ['...XX..', '..XX...', '.XXXXX.', '...XX..', '..XX...', '.XX....'], dot: ['.......', '..XXX..', '..XXX..', '..XXX..'] };
    const TEXC = new Map();
    const ctex = (key, w, h, paint) => { let t = TEXC.get(key); if (t) return t; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); paint(x, w, h); t = new T.CanvasTexture(cv); t.minFilter = T.LinearFilter; t.generateMipmaps = false; TEXC.set(key, t); return t; };
    const pixDraw = (x, rows, ox, oy, px, col) => { x.fillStyle = col; rows.forEach((r, yy) => { for (let xx = 0; xx < r.length; xx++) if (r[xx] === 'X') x.fillRect(ox + xx * px, oy + yy * px, px, px); }); };
    const iconTex = (kind, col) => ctex('i' + kind + col, 64, 64, (x) => { x.fillStyle = 'rgba(2,5,14,.88)'; x.fillRect(4, 4, 56, 56); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(5.5, 5.5, 53, 53); const rows = PIXR[kind]; pixDraw(x, rows, 32 - 3.5 * 6, 32 - rows.length * 3, 6, col); });
    const tagTex = (str, col, kind) => ctex('t' + col + str, 512, 64, (x, w, h) => { x.font = '34px DotGothic16, "Hiragino Sans", sans-serif'; const tw = Math.min(w - 90, x.measureText(str).width), bw = tw + 76, x0 = (w - bw) / 2, rows = PIXR[kind] || PIXR.dot; x.fillStyle = 'rgba(2,5,14,.9)'; x.fillRect(x0, 6, bw, h - 12); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(x0 + 1.5, 7.5, bw - 3, h - 15); pixDraw(x, rows, x0 + 12, h / 2 - rows.length * 2.5, 5, col); x.fillStyle = col; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(str, x0 + 58, h / 2 + 2, w - 90); });
    const chevGeo = (() => { const rows = ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX', '..XXX..', '..XXX..', '..XXX..'], sz = 2.2, v = []; rows.forEach((r, yy) => { for (let xx = 0; xx < 7; xx++) if (r[xx] === 'X') { const x0 = (xx - 3.5) * sz, x1 = x0 + sz, z1 = (3.5 - yy) * sz, z0 = z1 - sz; v.push(x0, 0, z0, x1, 0, z0, x1, 0, z1, x0, 0, z0, x1, 0, z1, x0, 0, z1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); return g; })();
    const chevM = new T.MeshBasicMaterial({ color: '#FFFFFF', side: T.DoubleSide, depthTest: false, depthWrite: false, fog: false });
    const fillGeo = new T.CircleGeometry(21.2, 6, Math.PI / 2).rotateX(-Math.PI / 2), colGeo = new T.CylinderGeometry(22.6, 20.8, 1, 6, 1, true).translate(0, 0.5, 0), ringGeo = new T.RingGeometry(19.8, 22.4, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
    const FXC = { tsuru: '#FFD84A', hasami: '#FF9A3D', gyorin: '#FFFFFF', iso: '#B8C4E8' };
    const tintH = (a, b, f) => { const A = new T.Color(a), B2 = new T.Color(b); return '#' + A.lerp(B2, f).getHexString(); };
    function clearFx() { fxObjs.forEach((o) => { if (o.parent) o.parent.remove(o); if (o.material) o.material.dispose(); }); fxObjs = []; }
    function spr(tex, x, y, z, w, h) { const m = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(w, h, 1); ov.add(m); fxObjs.push(m); }
    function addTo(par, o) { par.add(o); fxObjs.push(o); return o; }
    function showFx(c) {
      clearFx();
      if (!(c.own > 0) || c.kind === 'hq' || c.kind === 'hq2' || c.kind === 'fort') return;
      const f = fxOf(c), [x, z] = W3(c.q, c.r);
      f.lit.forEach(({ n, kind, to }) => {
        const [nx, nz] = W3(n.q, n.r), [tx, tz] = W3(to.q, to.r), col = TEAM[n.own][0];
        const fm = addTo(scene, new T.Mesh(fillGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42, depthWrite: false })));
        fm.position.set(nx, 0.5, nz); fm.renderOrder = 3;
        const cm = addTo(scene, new T.Mesh(colGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false })));
        cm.position.set(nx, 0.6, nz); cm.scale.set(1, 16, 1); cm.renderOrder = 4;
        const rm = addTo(scene, new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: tintH(col, '#FFFFFF', 0.45) })));
        rm.position.set(nx, 0.7, nz);
        const ar = addTo(ov, new T.Mesh(chevGeo, chevM)); ar.position.set((nx + tx) / 2, 13, (nz + tz) / 2); ar.rotation.y = Math.atan2(tx - nx, tz - nz); ar.renderOrder = 6;
        spr(iconTex(kind, col), nx, 21, nz, 8, 8);
      });
      const tags = f.atk.map((a) => [a[0] + ' +' + a[1] + '%', a[2], a[2] === 'iso' ? FXC.iso : TEAM[0][0]])
        .concat(f.tm.map((t) => [t[0] + (t[1] < 0 ? ' ' : ' +') + t[1] + ' 秒', t[2], t[1] < 0 ? TEAM[0][0] : TEAM[c.own][0]]))
        .concat(c.kind === 'toride' ? [['砦 +20%', 'tower', TEAM[c.own][0]]] : []);
      tags.forEach(([str, kind, col], i) => spr(tagTex(str, col, kind), x, 34 + i * 8.4, z, 60, 7.5));
    }
    // 孤立したマス（本陣とつながっていない）には盤面に「Help!」の札（12-13 先生）
    isoSet.forEach((key) => { const c = cells.get(key), [x, z] = W3(c.q, c.r), col = TEAM[c.own][0];
      const m = new T.Sprite(new T.SpriteMaterial({ map: ctex('help' + col, 160, 64, (g, w, h) => { g.fillStyle = 'rgba(2,5,14,.9)'; g.fillRect(4, 6, w - 8, h - 12); g.strokeStyle = col; g.lineWidth = 3; g.strokeRect(5.5, 7.5, w - 11, h - 15); g.font = '34px DotGothic16, sans-serif'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Help!', w / 2, h / 2 + 2); }), transparent: true, depthTest: false, depthWrite: false, fog: false }));
      m.position.set(x, 26, z); m.scale.set(19, 7.6, 1); ov.add(m); });
    function select(k, note = '') {
      clearFx();
      sel = k; selC = null; selHex.visible = false; moveSet.clear(); selRing.visible = !!k; mark([], 0);
      if (!k) { push(null); return; }
      const me = KOMA[0], b = { g: PIXI.pawn, c: '#C6CEDF', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], condK: '', condC: '#E8EEFF', can: false, href: 'I03_ikki_entry.dc.html', btnSub: '', sup: false, why: '', act: '', alt: false, altTxt: '', altSub: '', altHref: '' };
      if (k.me) push(Object.assign(b, { title: 'あなたのコマ', c: '#00E5FF', numK: '表', num: String(me.p), numSub: '%', condK: 'コマ', cond: (note || 'マスかボスに 1 回挑戦するごとに隣の自軍のマスへ 1 つ（あと ' + LEFT.move + '）· コマのマスは守り +10%'), act: LEFT.move ? 'move' : '', btn: 'コマを動かす', btnSub: 'あと ' + LEFT.move, why: LEFT.move ? '' : '動かせる数 0（マスかボスに挑戦すると増える）' }));
      else if (k.t === me.t) push(Object.assign(b, { title: k.name + ' の影', c: TEAM[k.t][0], numK: '表', num: String(k.p), numSub: '%', condK: '模擬戦', cond: '同じチーム · 勝っても負けても盤面は変わらない', can: true, btn: '模擬戦をする', btnSub: '模擬戦 残り ' + LEFT.spar }));
      else if (k.hit) push(Object.assign(b, { title: k.name + ' の影', c: '#6E7896', numK: '表', num: String(k.p), numSub: '%', condK: '一騎打ち', cond: TN[k.t] + ' の子', why: '今日はもう挑まれた（あす 5:00 から）' }));
      else {
        const cand = nbrs(k.q, k.r, (n) => n.own === k.t && !['hq', 'hq2', 'fort', 'boss', 'rock'].includes(n.kind));
        mark([[k.q, k.r], ...cand.map((n) => [n.q, n.r])], 3);
        const top = k.t === TOP_TEAM;
        push(Object.assign(b, { title: k.name + ' の影', c: TEAM[k.t][0], numK: '表', num: String(top ? k.p - 10 : k.p), numSub: '%', tags: top ? [tg('トップのチーム −10', 'buff', false, k.t)] : [],
          condK: '一騎打ち', cond: 'あなた 82% · 勝てば このマス＋隣の' + TN[k.t] + 'のマス 1 つ（黄の点線）', can: true, btn: '一騎打ちを申し込む', btnSub: '今日 1 回 · 問題なし' }));
      }
    }
    function selectCell(c) {
      sel = null; selRing.visible = false; moveSet.clear(); mark([], 0); selC = c;
      const [x, z] = W3(c.q, c.r); selHex.position.set(x, 0, z); selHex.visible = true;
      showFx(c);
      push(sheetOf(c));
    }
    function startMove() {
      const me = KOMA[0], ns = nbrs(me.q, me.r, (n) => n.own === me.t && n.kind !== 'hq' && n.kind !== 'hq2');
      moveSet = new Set(ns.map((n) => K(n.q, n.r))); mark(ns.map((n) => [n.q, n.r]), 2); clearFx();
      push({ title: 'コマを動かす', g: PIXI.pawn, c: '#3DF29A', numK: 'あと', num: String(LEFT.move), numSub: '', numC: '#3DF29A', tags: [], condK: '', cond: '隣の自軍のマス（緑の点線）をタップ · 本陣には置けない', condC: '#E8EEFF', can: false, act: 'cancel', btn: 'やめる', btnSub: 'コマはいまのマスのまま', href: '', sup: false, why: '', alt: false, altTxt: '', altSub: '', altHref: '' });
    }
    function moveMe(c) {
      const me = KOMA[0], [ax, az] = W3(me.q, me.r), [bx, bz] = W3(c.q, c.r); me.yaw = Math.atan2(bx - ax, bz - az); me.q = c.q; me.r = c.r; LEFT.move--;
      KOMA.forEach((k) => { const to = slotPos(k); if (!to.equals(k.to)) { k.anim = { from: k.cur.clone(), s: performance.now() }; k.to = to; } });
      select(me, '動かした · コマのマスは守り +10%');
    }
    function hexAt(x, z) {
      const r = z / 37.5, q = x / 43.30127 - r / 2, s = -q - r; let rq = Math.round(q), rr = Math.round(r); const rs = Math.round(s);
      const dq = Math.abs(rq - q), dr = Math.abs(rr - r), ds = Math.abs(rs - s);
      if (dq > dr && dq > ds) rq = -rr - rs; else if (dr > ds) rr = -rq - rs;
      return cells.get(K(rq, rr));
    }
    const RC = new T.Raycaster(), NDC = new T.Vector2(), SEA = new T.Plane(new T.Vector3(0, 1, 0), 0);
    function tapAt(e) {
      const rr = renderer.domElement.getBoundingClientRect(); NDC.set((e.clientX - rr.left) / rr.width * 2 - 1, -((e.clientY - rr.top) / rr.height) * 2 + 1);
      applyCam(); camera.updateMatrixWorld(); RC.setFromCamera(NDC, camera);
      const pt = new T.Vector3(), c = RC.ray.intersectPlane(SEA, pt) ? hexAt(pt.x, pt.z) : null;
      if (moveSet.size && c && moveSet.has(K(c.q, c.r))) { moveMe(c); return; }
      const hit = RC.intersectObjects(KOMA.map((k) => k.hm), false)[0];
      if (hit) { select(hit.object.userData.k); return; }
      if (!c) { select(null); return; }
      if (selC === c) { select(null); return; }
      selectCell(c);
    }

    // ---------- 低い解像度で描いて、輪郭と色をそろえて拡大する
    let rt = null, PX = 1.5, QUANT = 1, LABEL = 0, CW = 1, CH = 1;   // 名前札は基本すべてなし（12-12 19:41 先生）
    const post = new T.ShaderMaterial({
      uniforms: { tC: { value: null }, tD: { value: null }, res: { value: new T.Vector2() }, nf: { value: new T.Vector2(10, 6000) }, pal: { value: PAL.map((h) => new T.Color(h)) }, q: { value: 1 }, ol: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D tC, tD; uniform vec2 res, nf; uniform vec3 pal[64]; uniform float q, ol;
      float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2. - 1.; return 2.*nf.x*nf.y / (nf.y + nf.x - z*(nf.y - nf.x)); }
      float bay(vec2 p){ int x = int(mod(p.x,4.)), y = int(mod(p.y,4.)); int i = x + y*4; float m[16];
        m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
        float v = 0.; for (int k = 0; k < 16; k++) if (k == i) v = m[k]; return v/16.; }
      void main(){ vec2 px = floor(vUv*res), uv = (px + .5)/res; vec3 c = texture2D(tC, uv).rgb;
        if (ol > .5) { float d0 = lin(uv), th = max(1.4, d0*.022); vec2 e = 1./res; float far = 0.;
          far = max(far, lin(uv+vec2(e.x,0.)) - d0); far = max(far, lin(uv-vec2(e.x,0.)) - d0); far = max(far, lin(uv+vec2(0.,e.y)) - d0); far = max(far, lin(uv-vec2(0.,e.y)) - d0);
          if (far > th && d0 < 3000.) c = mix(c, vec3(.008,.02,.059), .88); }
        if (q > .5) { c += (bay(px) - .47) * .016; float best = 1e9; vec3 bc = c;
          for (int i = 0; i < 64; i++) { vec3 d = c - pal[i]; float e = dot(d*d, vec3(.35,.5,.15)); if (e < best) { best = e; bc = pal[i]; } } c = bc; }
        gl_FragColor = vec4(c, 1.); }` });
    const pScene = new T.Scene(), pCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); pScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), post));
    function makeRT() {
      if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
      const dpr = renderer.getPixelRatio(), blk = PX === 1 ? 1 : Math.max(2, Math.round(PX * dpr)), w = Math.max(60, Math.round(CW * dpr / blk)), h = Math.max(60, Math.round(CH * dpr / blk));
      rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
      rt.depthTexture = new T.DepthTexture(w, h); rt.depthTexture.type = T.UnsignedIntType;
      post.uniforms.tC.value = rt.texture; post.uniforms.tD.value = rt.depthTexture; post.uniforms.res.value.set(w, h);
    }
    const cam = { tx: -14, tz: 8, az: 0, el: 50, d: 470 };
    function applyCam() { const e = cam.el * Math.PI / 180, a = cam.az * Math.PI / 180;
      camera.position.set(cam.tx + Math.sin(a) * Math.cos(e) * cam.d, Math.sin(e) * cam.d, cam.tz + Math.cos(a) * Math.cos(e) * cam.d); camera.lookAt(cam.tx, 0, cam.tz); }
    function resize() { const r = stage.getBoundingClientRect(); CW = Math.max(1, r.width); CH = Math.max(1, r.height); renderer.setSize(CW, CH, false); camera.aspect = CW / CH; camera.updateProjectionMatrix(); makeRT(); }
    function labels() {}
    let last = 0, t0 = performance.now(), alive = true, raf = 0;
    function frame(now) {
      if (!alive) return; raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < 33) return; last = now;
      const t = (now - t0) / 1000; U.uT.value = t;
      BC.tick(t, 0.033);
      beams.forEach((m) => { m.rotation.y = t * 0.7; });
      komaTick(t, now);
      if (selHex.visible) selGem.position.y = 17 + Math.sin(t * 3) * 1.6;
      applyCam();
      if (PX === 1 && !QUANT) { renderer.setRenderTarget(null); renderer.render(scene, camera); }
      else { renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); post.uniforms.q.value = QUANT; post.uniforms.ol.value = PX === 1 ? 0 : 1; renderer.render(pScene, pCam); }
      renderer.autoClear = false; renderer.render(ov, camera); renderer.autoClear = true;
      labels();
    }
    // ---------- 操作
    const clampCam = () => { cam.el = Math.max(22, Math.min(88, cam.el)); cam.d = Math.max(220, Math.min(1500, cam.d)); };
    let tw = null; const fly = (to) => { const from = { ...cam }, s = performance.now(); cancelAnimationFrame(tw);
      const step = (n) => { const f = Math.min(1, (n - s) / 320), e = 1 - Math.pow(1 - f, 3); for (const k in to) cam[k] = from[k] + (to[k] - from[k]) * e; clampCam(); if (f < 1) tw = requestAnimationFrame(step); }; tw = requestAnimationFrame(step); };
    // ドラッグ = 動かす（✥ で「回す」に切り替え）／2 本指 = つまんで拡大・ひねって回す・そろえて動かす／右ドラッグ・Shift = 回す（play_sea/world.js と同じ）
    const ptr = new Map(); let pinch = null, btn = 0, dragMode = 'pan';
    let down = null;
    renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());
    const pinchOf = () => { const [p1, p2] = [...ptr.values()]; return { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), ang: Math.atan2(p2[1] - p1[1], p2[0] - p1[0]), mx: (p1[0] + p2[0]) / 2, my: (p1[1] + p2[1]) / 2 }; };
    const panBy = (dx, dy) => { const a = cam.az * Math.PI / 180, k = cam.d / 900; cam.tx -= (Math.cos(a) * dx - Math.sin(a) * dy * 1.2) * k; cam.tz -= (-Math.sin(a) * dx - Math.cos(a) * dy * 1.2) * k; };
    renderer.domElement.addEventListener('pointerdown', (e) => { cancelAnimationFrame(tw); try { renderer.domElement.setPointerCapture(e.pointerId); } catch (er) { } ptr.set(e.pointerId, [e.clientX, e.clientY]); btn = e.button; down = ptr.size === 1 ? [e.clientX, e.clientY, performance.now()] : null; pinch = ptr.size === 2 ? pinchOf() : null; });
    renderer.domElement.addEventListener('pointermove', (e) => { if (!ptr.has(e.pointerId)) return; const [px, py] = ptr.get(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptr.size === 1) { const dx = e.clientX - px, dy = e.clientY - py;
        if (dragMode === 'rotate' || btn === 2 || e.shiftKey) { cam.az += dx * 0.35; cam.el += dy * 0.25; } else panBy(dx, dy); }
      else if (ptr.size === 2 && pinch) { const n = pinchOf(); if (n.d > 8 && pinch.d > 8) cam.d *= pinch.d / n.d;
        let da = n.ang - pinch.ang; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2; cam.az += da * 180 / Math.PI;
        panBy(n.mx - pinch.mx, n.my - pinch.my); pinch = n; }
      clampCam(); });
    const up = (e) => { if (down && e.type === 'pointerup' && ptr.size === 1 && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 500) tapAt(e); down = null; ptr.delete(e.pointerId); pinch = ptr.size === 2 ? pinchOf() : null; };
    renderer.domElement.addEventListener('pointerup', up); renderer.domElement.addEventListener('pointercancel', up);
    renderer.domElement.addEventListener('wheel', (e) => { e.preventDefault(); cam.d *= Math.exp(e.deltaY * 0.001); clampCam(); }, { passive: false });

    const setBd = (v) => { U.uBd.value = v; boomMesh.visible = v === 1; ropeMesh.visible = v === 2; }; setBd(4);
    const ro = new ResizeObserver(resize); ro.observe(stage);
    resize(); applyCam(); raf = requestAnimationFrame(frame);
    // 例のマスを選んでおく（Tweaks）
    { const pick = OPT.ex === 'boss' ? cells.get(K(0, -3)) : null;
      let c = pick;
      if (!c) { const list = [...cells.values()];
        if (OPT.ex === 'enemy') c = cells.get(K(1, 1));
        else if (false) { const e = list.filter((x) => x.ch && x.own > 0 && !x.kind).map((x) => ({ x, n: (() => { const f = fxOf(x); return f.atk.length * 2 + f.tm.length; })() })).sort((a, b) => b.n - a.n || a.x.q - b.x.q)[0]; c = e ? e.x : null; }
        else if (OPT.ex === 'neutral') c = list.filter((x) => x.ch && x.own < 0 && !x.kind).sort((a, b) => a.r - b.r || a.q - b.q)[0];
        else if (OPT.ex === 'own') c = cells.get(K(-1, 2)); }
      if (c) { selectCell(c); const [x, z] = W3(c.q, c.r); cam.tx = x * 0.6 - 14 * 0.4; cam.tz = z * 0.6 + 8 * 0.4 + 30; } }
    return {
      act: (a) => { if (a === 'move') startMove(); else if (a === 'cancel') select(KOMA[0]); else if (a === 'close') select(null); else if (a === 'me') { const me = KOMA[0]; fly({ tx: me.to.x, tz: me.to.z, d: Math.min(cam.d, 420) }); select(me); } },
      rl: () => fly({ az: cam.az - 60 }), rr: () => fly({ az: cam.az + 60 }), tl: () => fly({ el: cam.el > 70 ? 30 : cam.el > 40 ? 82 : 48 }), zi: () => fly({ d: cam.d * 0.78 }), zo: () => fly({ d: cam.d / 0.78 }),
      dg: () => { dragMode = dragMode === 'pan' ? 'rotate' : 'pan'; return dragMode; },
      dispose: () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); try { renderer.dispose(); } catch (er) { } if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); }
    };
  }
  renderVals() {
    const st = this.state || {};
    if (!this._ref) this._ref = (el) => { this.stage = el; if (el) this.tryBoot(); };
    const raw = st.sh || null;
    const sh = raw ? Object.assign({ hasCond: !!raw.cond, isAct: !!raw.act, hasSub: !!raw.btnSub }, raw) : { tags: [], hasTags: false, hasSub: false, hasCond: false, can: false, isAct: false, no: false, sup: false, cols: 1 };
    const on = st.drag === 'rotate';
    const call = (f) => () => { if (this.api) this.api[f](); };
    return {
      stageRef: this._ref, loading: !st.ready,
      sheet: !!raw, noSheet: !raw, sh,
      close: () => { if (this.api) this.api.act('close'); },
      doAct: () => { if (this.api && raw) this.api.act(raw.act); },
      goMe: () => { if (this.api) this.api.act('me'); },
      rl: call('rl'), rr: call('rr'), tl: call('tl'), zi: call('zi'), zo: call('zo'),
      dg: () => { if (this.api) this.setState({ drag: this.api.dg() }); },
      dgOn: on ? 'true' : 'false', dgLabel: on ? 'ドラッグで回す（いま）' : 'ドラッグで動かす（いま）', dgBg: on ? '#00E5FF' : '#0A1328', dgInk: on ? '#031B24' : '#E8EEFF',
      dgIcon: on ? 'M11.6 5.2A5.4 5.4 0 1 0 13.2 9.6M13.6 2.4v3.6H10' : 'M8 1.5v13M1.5 8h13M8 1.5l-2 2M8 1.5l2 2M8 14.5l-2-2M8 14.5l2-2M1.5 8l2-2M1.5 8l2 2M14.5 8l-2-2M14.5 8l-2 2',
      pips: Array.from({ length: 6 }, (_, i) => (i < 5 ? { bg: '#00E5FF', bd: '#00E5FF', sh: '0 0 8px rgba(0,229,255,.6)' } : { bg: 'transparent', bd: '#2A3A66', sh: 'none' }))
    };
  }
}
      return Component;
    },
  },
  "M02_brief": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0B2A4C 0%,#06142C 40%,#040B1A 100%);color:#EAF6FF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n<div aria-hidden=\"true\" style=\"position:absolute;left:-40px;right:-40px;top:-40px;height:260px;background:radial-gradient(ellipse 60% 70% at 50% 0%,rgba(159,230,242,.16),rgba(0,0,0,0) 70%)\"></div>\n\n<div style=\"position:absolute;left:14px;right:16px;top:14px;display:flex;align-items:center;gap:10px\">\n<a class=\"px2\" aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;padding:2px;box-sizing:border-box;background:#3D74B8;display:block\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M4 0h1v1H4zM3 1h1v1H3zM2 2h1v1H2zM1 3h1v1H1zM2 4h1v1H2zM3 5h1v1H3zM4 6h1v1H4z\" fill=\"#EAF6FF\"></path></svg></span></a>\n<span style=\"flex:1;min-width:0;height:16px;display:flex;align-items:center;gap:8px;white-space:nowrap\"><span class=\"arc\" style=\"font-size:9px;line-height:16px;color:#EAF6FF\">BRIEFING</span><span class=\"dot\" style=\"font-size:13px;line-height:16px;color:#9FC3DA\">· {{title}}</span></span>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;top:66px;bottom:94px;overflow:auto;padding:4px 18px 16px 14px;display:flex;flex-direction:column;gap:12px\">\n\n<div style=\"filter:drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 14px rgba(85,189,206,.35))\">\n<div class=\"px box\" style=\"background:#55BDCE\"><div class=\"px\" style=\"padding:8px 14px 8px 8px;display:flex;gap:10px\">\n<svg viewBox=\"0 0 150 150\" width=\"150\" height=\"150\" role=\"img\" aria-label=\"{{hexAria}}\" style=\"flex:none;position:relative;z-index:1\">\n<sc-for list=\"{{hex}}\" as=\"h\" hint-placeholder-count=\"7\"><path d=\"{{h.d}}\" fill=\"none\" stroke=\"{{h.gl}}\" stroke-width=\"7\" stroke-opacity=\"{{h.glo}}\" stroke-linejoin=\"round\"></path></sc-for>\n<sc-for list=\"{{hex}}\" as=\"h\" hint-placeholder-count=\"7\"><path d=\"{{h.d}}\" fill=\"{{h.f}}\" stroke=\"{{h.s}}\" stroke-width=\"{{h.w}}\" stroke-dasharray=\"{{h.dash}}\" stroke-linejoin=\"round\"></path></sc-for>\n<sc-for list=\"{{hex}}\" as=\"h\" hint-placeholder-count=\"7\"><path shape-rendering=\"crispEdges\" d=\"{{h.i}}\" fill=\"{{h.ic}}\" transform=\"{{h.it}}\"></path></sc-for>\n</svg>\n<div style=\"flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:10px;position:relative;z-index:1\">\n<div style=\"display:flex;align-items:center;gap:6px\"><svg viewBox=\"0 0 5 5\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{tg}}\" fill=\"{{tc}}\"></path></svg><span style=\"font-size:12px;color:#9FC3DA\">{{cellName}}</span></div>\n<sc-if value=\"{{hasDef}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;color:#9FC3DA\">守り</span><span class=\"arc chrome\" style=\"font-size:28px;line-height:1;background-image:linear-gradient(180deg,#FFFFFF 0%,#D8F8FF 30%,#62CCF2 52%,#1E5AA8 52%,#2F8FD2 74%,#9FE6F2 100%)\">{{defTxt}}</span></div></sc-if>\n</div>\n<div class=\"scan\" style=\"opacity:.35\"></div>\n</div></div>\n</div>\n\n<div class=\"px2 box\"><div class=\"px2\" style=\"padding:11px 14px 12px;display:flex;flex-direction:column;gap:10px\">\n<span style=\"font-size:12px;color:#9FC3DA\">{{goalH}}</span>\n<sc-if value=\"{{showQ}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:flex;align-items:center;gap:10px\">\n<span style=\"width:44px;flex:none;font-size:11px;color:#9FC3DA\">正解</span>\n<span role=\"img\" aria-label=\"10 問のうち {{needQ}} 問以上\" style=\"flex:1;display:flex;gap:3px\"><sc-for list=\"{{q10}}\" as=\"b\" hint-placeholder-count=\"10\"><span style=\"flex:1;height:12px;box-sizing:border-box;background:{{b.bg}};border:1px solid {{b.bd}}\"></span></sc-for></span>\n<span style=\"width:72px;flex:none;text-align:right;font-size:12px\"><span class=\"arc\" style=\"font-size:9px\">{{needQ}}</span> 問以上</span>\n</div></sc-if>\n<sc-if value=\"{{showG}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:flex;align-items:center;gap:10px\">\n<span style=\"width:44px;flex:none;font-size:11px;color:#9FC3DA\">スコア</span>\n<span role=\"img\" aria-label=\"1000 点の目盛りで {{needTxt}}\" style=\"flex:1;position:relative;height:12px;background:rgba(234,246,255,.1)\">\n<span style=\"position:absolute;left:0;top:0;bottom:0;width:{{gOk}};background:repeating-linear-gradient(90deg,rgba(85,189,206,.35) 0 6px,rgba(0,0,0,0) 6px 8px)\"></span>\n<span style=\"position:absolute;left:{{gOk}};top:-3px;width:2px;height:18px;background:#FFD86B\"></span>\n</span>\n<span class=\"arc\" style=\"width:72px;flex:none;text-align:right;font-size:9px;color:{{needC}}\">{{needTxt}}</span>\n</div></sc-if>\n<sc-if value=\"{{showSup}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px\">\n<div class=\"px2\" style=\"background:rgba(234,246,255,.06);padding:8px;display:flex;flex-direction:column;gap:6px\"><span style=\"font-size:11px;color:#9FC3DA\">正解 6〜10</span><span class=\"arc\" style=\"font-size:12px;color:#EAF6FF\">×1.20</span></div>\n<div class=\"px2\" style=\"background:rgba(234,246,255,.06);padding:8px;display:flex;flex-direction:column;gap:6px\"><span style=\"font-size:11px;color:#9FC3DA\">正解 5</span><span class=\"arc\" style=\"font-size:12px;color:#EAF6FF\">×1.10</span></div>\n<div class=\"px2\" style=\"background:rgba(234,246,255,.06);padding:8px;display:flex;flex-direction:column;gap:6px\"><span style=\"font-size:11px;color:#9FC3DA\">正解 4 以下</span><span style=\"font-size:13px;color:#9FC3DA\">失敗</span></div>\n</div></sc-if>\n<div class=\"scan\" style=\"opacity:.3\"></div>\n</div></div>\n\n<sc-if value=\"{{showBk}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px\">\n<div class=\"px2 box\"><div class=\"px2\" style=\"height:100%;padding:10px 12px 11px;display:flex;flex-direction:column;gap:7px;min-height:76px;box-sizing:border-box\">\n<div style=\"display:flex;align-items:baseline;justify-content:space-between\"><span style=\"font-size:11px;color:#9FC3DA\">攻撃倍率</span><span class=\"arc\" style=\"font-size:10px;color:#EAF6FF\">{{multTxt}}</span></div>\n<sc-for list=\"{{atk}}\" as=\"a\" hint-placeholder-count=\"2\"><div style=\"display:flex;align-items:center;gap:6px\"><svg viewBox=\"0 0 7 7\" width=\"11\" height=\"11\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"{{a.i}}\" fill=\"{{a.c}}\"></path></svg><span style=\"flex:1;font-size:12px\">{{a.t}}</span><span class=\"arc\" style=\"font-size:8px;color:{{a.c}}\">{{a.v}}</span></div></sc-for>\n<span style=\"font-size:10px;color:#9FC3DA\">{{capTxt}}</span>\n</div></div>\n<div class=\"px2 box\"><div class=\"px2\" style=\"height:100%;padding:10px 12px 11px;display:flex;flex-direction:column;gap:7px;min-height:76px;box-sizing:border-box\">\n<div style=\"display:flex;align-items:baseline;justify-content:space-between\"><span style=\"font-size:11px;color:#9FC3DA\">解答時間</span><span class=\"arc\" style=\"font-size:10px;color:#EAF6FF\">{{dtTxt}}</span></div>\n<sc-for list=\"{{tm}}\" as=\"a\" hint-placeholder-count=\"1\"><div style=\"display:flex;align-items:center;gap:6px\"><svg viewBox=\"0 0 7 7\" width=\"11\" height=\"11\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"{{a.i}}\" fill=\"{{a.c}}\"></path></svg><span style=\"flex:1;font-size:12px\">{{a.t}}</span><span class=\"arc\" style=\"font-size:8px;color:{{a.c}}\">{{a.v}}</span></div></sc-for>\n</div></div>\n</div></sc-if>\n\n<div class=\"px2 box\"><div class=\"px2\" style=\"padding:6px 14px;display:flex;flex-direction:column\">\n<div style=\"display:flex;align-items:center;gap:10px;min-height:44px\">\n<span style=\"width:56px;flex:none;font-size:11px;color:#9FC3DA\">問題</span>\n<span style=\"font-size:14px\"><span class=\"arc\" style=\"font-size:9px\">10</span> 問 · {{subj}}</span>\n</div>\n<sc-if value=\"{{hasItems}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:flex;align-items:center;gap:10px;min-height:52px;border-top:1px solid rgba(234,246,255,.08)\">\n<span style=\"width:56px;flex:none;font-size:11px;color:#9FC3DA\">アイテム</span>\n<sc-for list=\"{{items}}\" as=\"it\" hint-placeholder-count=\"1\"><button type=\"button\" onClick=\"{{it.go}}\" aria-pressed=\"{{it.on}}\" class=\"px2\" style=\"height:40px;border:0;margin:0;padding:2px;background:{{it.bd}};cursor:pointer\"><span class=\"px2 dot\" style=\"height:100%;box-sizing:border-box;padding:0 12px;background:{{it.bg}};color:{{it.ink}};display:flex;align-items:center;gap:8px;font-size:13px\"><svg viewBox=\"0 0 7 7\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{it.i}}\" fill=\"{{it.ic}}\"></path></svg>{{it.t}}</span></button></sc-for>\n</div></sc-if>\n</div></div>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;bottom:0\">\n<div class=\"pxtop\" style=\"padding:2px 2px 0;background:#3D74B8\">\n<div class=\"pxtop\" style=\"padding:16px 16px 26px;background:#06142C;display:flex\">\n<span style=\"flex:1;filter:drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))\"><a class=\"px2 dot\" style=\"width:100%;height:52px;background:#55BDCE;color:#02101E;font-size:15px;text-decoration:none;display:flex;align-items:center;justify-content:center\">{{cta}}</a></span>\n</div>\n</div>\n</div>\n</div>",
    css: "body{margin:0}\n.px{clip-path:polygon(8px 0,calc(100% - 8px) 0,calc(100% - 8px) 4px,calc(100% - 4px) 4px,calc(100% - 4px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 4px) calc(100% - 8px),calc(100% - 4px) calc(100% - 4px),calc(100% - 8px) calc(100% - 4px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 4px),4px calc(100% - 4px),4px calc(100% - 8px),0 calc(100% - 8px),0 8px,4px 8px,4px 4px,8px 4px)}\n.px2{clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 2px,calc(100% - 2px) 2px,calc(100% - 2px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 2px) calc(100% - 4px),calc(100% - 2px) calc(100% - 2px),calc(100% - 4px) calc(100% - 2px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 2px),2px calc(100% - 2px),2px calc(100% - 4px),0 calc(100% - 4px),0 4px,2px 4px,2px 2px,4px 2px)}\n.pxtop{clip-path:polygon(12px 0,calc(100% - 12px) 0,calc(100% - 12px) 4px,calc(100% - 8px) 4px,calc(100% - 8px) 8px,calc(100% - 4px) 8px,calc(100% - 4px) 12px,100% 12px,100% 100%,0 100%,0 12px,4px 12px,4px 8px,8px 8px,8px 4px,12px 4px)}\n.arc{font-family:'Press Start 2P',monospace}\n.dot{font-family:'DotGothic16','Hiragino Sans',sans-serif}\n.chrome{-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(2px 2px 0 #02101E)}\n.scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(0,0,0,.22) 0 1px,rgba(0,0,0,0) 1px 3px)}\n.box{padding:2px;background:#3D74B8}\n.box>div{position:relative;background:rgba(3,10,28,.92);overflow:hidden}",
    make: (DCLogic) => {
class Component extends DCLogic {
  hexPath(cx, cy, r) {
    const p = [];
    for (let i = 0; i < 6; i++) { const a = (60 * i - 90) * Math.PI / 180; p.push((cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1)); }
    return 'M' + p.join('L') + 'Z';
  }
  renderVals() {
    const st = this.state || {};
    const K = this.props.kind || '攻撃（敵のマス）';
    const kind = /^攻撃/.test(K) ? 'atk' : /^占領/.test(K) ? 'neu' : /^補強/.test(K) ? 'rei' : 'sup';
    const RED = '#FF5068', BLUE = '#4F8BFF', NEU = '#0B1D40';
    const RG = 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z', BG = 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z';
    const tint = (a, b, t) => { const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)); return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, '0')).join(''); };
    const PIX = { hasami: 'M0 1h1v5H0zM1 2h1v3H1zM6 1h1v5H6zM5 2h1v3H5zM2 3h3v1H2z', iso: 'M1 1h2v1H1zM0 2h1v3H0zM1 5h2v1H1zM4 1h2v1H4zM6 2h1v3H6zM4 5h2v1H4z', shield: 'M0 0h7v4H0zM1 4h5v1H1zM2 5h3v1H2zM3 6h1v1H3z', bolt: 'M3 0h3v1H3zM2 1h3v1H2zM1 2h3v1H1zM2 3h4v1H2zM3 4h2v1H3zM2 5h2v1H2zM1 6h2v1H1z', bag: 'M2 0h3v1H2zM1 1h5v2H1zM0 3h7v4H0z', redo: 'M1 0h4v1H1zM0 1h1v3H0zM5 1h2v1H5zM6 2h1v1H6zM4 2h1v1H4zM1 4h1v1H1zM2 5h4v1H2z' };
    // 7 マス: 0 = 狙うマス・1〜6 = 隣（右・右上・左上・左・左下・右下）
    const R = 21, H = (q, r) => [75 + R * Math.sqrt(3) * (q + r / 2), 75 + R * 1.5 * r];
    const pos = [[0, 0], [1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    const LAY = {
      atk: [['tgtB'], ['me', 'hasami'], ['neu'], ['defB', 'shield'], ['me', 'hasami'], ['neu'], ['defB', 'shield']],
      neu: [['tgtN'], ['me'], ['me'], ['neu'], ['neu'], ['neu'], ['me']],
      rei: [['tgtR'], ['me'], ['me'], ['neu'], ['defB'], ['me'], ['me']],
      sup: [['tgtB'], ['me'], ['neu'], ['defB', 'shield'], ['me'], ['neu'], ['defB', 'shield']]
    }[kind];
    const hex = LAY.map((L, i) => {
      const [x, y] = H(pos[i][0], pos[i][1]);
      const S = {
        tgtB: { f: tint('#0C1B3A', BLUE, 0.62), s: '#FFFFFF', w: '2.4', dash: 'none', gl: '#00E5FF', glo: '.45' },
        tgtN: { f: NEU, s: '#FFFFFF', w: '2.4', dash: 'none', gl: '#00E5FF', glo: '.45' },
        tgtR: { f: tint('#0C1B3A', RED, 0.62), s: '#FFFFFF', w: '2.4', dash: 'none', gl: '#00E5FF', glo: '.45' },
        me: { f: tint('#0C1B3A', RED, 0.55), s: RED, w: '1.2', dash: 'none', gl: RED, glo: L[1] ? '.55' : '0' },
        defB: { f: tint('#0C1B3A', BLUE, 0.5), s: BLUE, w: '1.2', dash: 'none', gl: BLUE, glo: L[1] ? '.5' : '0' },
        neu: { f: NEU, s: '#1C3466', w: '1', dash: 'none', gl: 'none', glo: '0' }
      }[L[0]];
      const ic = L[1] ? PIX[L[1]] : (L[0] === 'tgtN' ? PIX.bag : '');
      const icC = L[1] === 'shield' ? '#CFE0FF' : L[1] ? '#FFE3E8' : '#FFD84A';
      const sc = 1.6, ty = L[0].startsWith('tgt') ? y - 15 : y - 5.6;
      return Object.assign({ d: this.hexPath(x, y, R - 1), i: ic, ic: icC, it: 'translate(' + (x - 3.5 * sc).toFixed(1) + ' ' + (ty).toFixed(1) + ') scale(' + sc + ')' }, S);
    });
    const allout = !!st.allout, redo = !!st.redo;
    const atkBase = [{ t: '挟撃', p: 10, i: PIX.hasami }, { t: '孤立', p: 10, i: PIX.iso }];
    const base = 1 + atkBase.reduce((s, a) => s + a.p, 0) / 100;
    const mult = Math.min(1.5, base) + (allout ? 0.2 : 0);
    const DEF = 820, need = Math.floor(DEF / mult * 10 + 1e-6) / 10 + 0.1;
    const atk = atkBase.map((a) => ({ t: a.t, v: '+' + a.p + '%', i: a.i, c: RED })).concat(allout ? [{ t: '総攻撃', v: '+20%', i: PIX.bolt, c: RED }] : []);
    const tm = [{ t: '守る側の支援 ×2', v: '+4 秒', i: PIX.shield, c: BLUE }];
    const q10 = (k) => Array.from({ length: 10 }, (_, i) => (i >= k - 1 ? { bg: i === k - 1 ? '#55BDCE' : 'rgba(85,189,206,.3)', bd: '#55BDCE' } : { bg: 'rgba(234,246,255,.06)', bd: '#3D74B8' }));
    const itemBtn = (id, t, i, s0, s1) => { const on = !!st[id]; return { t, i, on: on ? 'true' : 'false', s: on ? s1 : s0, ic: on ? '#031B24' : '#FFD84A', bg: on ? '#FFD86B' : '#071630', ink: on ? '#2A1A00' : '#E8EEFF', sub: on ? '#6A4A10' : '#8A9AC8', bd: on ? '#FFD86B' : '#3D74B8', sh: on ? '0 0 12px rgba(255,216,107,.45)' : 'none', go: () => this.setState({ [id]: !on }) }; };
    const commonNotes = [
      { t: '画面を離れたら終了 · 決定した問題だけで採点', c: '#FFD86B' },
      { t: '正誤は 10 問のあとにまとめて', c: '#00E5FF' },
      { t: '挑戦するとコマを隣の自軍のマスへ 1 つ動かせる', c: '#3DF29A' }
    ];
    let v;
    if (kind === 'atk') {
      v = {
        title: '攻撃 · 青嵐', tc: BLUE, tg: BG, cellName: '青嵐 のマス', hasDef: true, noDef: false, defTxt: String(DEF), bigTxt: '', cellSub: '', centerTxt: '',
        hexAria: '狙う青嵐のマスと隣 6 マス。紅潮丸の 2 マスで挟撃・青嵐の 2 マスが守る側の支援',
        goalH: '占領条件', showQ: true, needQ: 6, q10: q10(6), showG: true, showSup: false,
        gOk: (need / 10).toFixed(1) + '%', gZone: need > 1000 ? 'transparent' : 'rgba(0,229,255,.28)',
        needTxt: need > 1000 ? '届かない' : need.toFixed(1) + ' 以上', needC: need > 1000 ? '#FFB4C0' : '#E8EEFF',
        goalNote: 'スコア × ' + mult.toFixed(2) + ' が守り ' + DEF + ' を超えれば奪取 · 同点は守る側',
        showBk: true, multTxt: '×' + mult.toFixed(2), atk, tm, dtTxt: '+4 秒/問', capTxt: allout ? '総攻撃は上限 ×1.5 を超える' : '上限 ×1.5',
        hasItems: true, items: [itemBtn('allout', '総攻撃', PIX.bolt, '付ける', '使う')],
        notes: [{ t: '始めた時点の盤面で条件が決まる', c: '#FFD86B' }].concat(commonNotes), cta: '攻撃開始'
      };
    } else if (kind === 'neu') {
      v = {
        title: '占領 · 中立', tc: '#3C6FA8', tg: 'M0 0h5v5H0z', cellName: '中立のマス · 補給拠点', hasDef: false, noDef: true, defTxt: '', bigTxt: '', cellSub: '', centerTxt: '',
        hexAria: '狙う中立のマス（補給拠点）と隣 6 マス。紅潮丸のマスが 3 つ',
        goalH: '占領条件', showQ: true, needQ: 6, q10: q10(6), showG: false, showSup: false, gOk: '0%', gZone: 'transparent', needTxt: '', needC: '#E8EEFF',
        goalNote: '正答率 60% 以上で占領',
        showBk: false, multTxt: '', atk: [], tm: [], dtTxt: '', capTxt: '',
        hasItems: false, items: [], notes: commonNotes, cta: '占領開始'
      };
    } else if (kind === 'rei') {
      v = {
        title: '補強 · 自軍', tc: RED, tg: RG, cellName: '自軍のマス', hasDef: true, noDef: false, defTxt: '773', bigTxt: '', cellSub: '', centerTxt: '',
        hexAria: '補強する自軍のマスと隣 6 マス',
        goalH: '補強条件', showQ: false, needQ: 0, q10: [], showG: true, showSup: false,
        gOk: '77.3%', gZone: 'rgba(0,229,255,.28)', needTxt: '773 を超える', needC: '#E8EEFF',
        goalNote: '超えたら守りをそのスコアに書き換え · 低ければそのまま（1 回は使う）',
        showBk: false, multTxt: '', atk: [], tm: [], dtTxt: '', capTxt: '',
        hasItems: false, items: [], notes: commonNotes, cta: '補強開始'
      };
    } else {
      v = {
        title: '支援 · 青嵐', tc: BLUE, tg: BG, cellName: '青嵐 のマス', hasDef: true, noDef: false, defTxt: '820', bigTxt: '', cellSub: '', centerTxt: '',
        hexAria: '支援する青嵐のマスと隣 6 マス',
        goalH: '支援の倍率（味方の次の 1 回の挑戦）', showQ: false, needQ: 0, q10: [], showG: false, showSup: true, gOk: '0%', gZone: 'transparent', needTxt: '', needC: '#E8EEFF',
        goalNote: '重ねがけなし · 使われなければ次の 5:00 に消える · このマスの 1 人 1 回を使う',
        showBk: false, multTxt: '', atk: [], tm: [], dtTxt: '', capTxt: '',
        hasItems: false, items: [], notes: commonNotes, cta: '支援開始'
      };
    }
    const goalH = v.showSup ? 108 : (v.showQ ? 24 : 0) + (v.showG ? 24 : 0) + (v.showQ && v.showG ? 10 : 0);
    const goalBottom = 246 + 24 + 22 + goalH + 10 + 16 + 4;
    const bkTop = goalBottom + 12;
    v.bkTop = bkTop + 'px';
    v.rowTop = (v.showBk ? bkTop + 114 + 10 : goalBottom + 12) + 'px';
    v.subj = '化学';
    v.hex = hex;
    return v;
  }
}
      return Component;
    },
  },
  "M05_boss_entry": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0B2A4C 0%,#06142C 40%,#040B1A 100%);color:#EAF6FF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n<div aria-hidden=\"true\" style=\"position:absolute;left:-40px;right:-40px;top:-40px;height:260px;background:radial-gradient(ellipse 60% 70% at 50% 0%,rgba(159,230,242,.16),rgba(0,0,0,0) 70%)\"></div>\n\n<div style=\"position:absolute;left:14px;right:16px;top:14px;display:flex;align-items:center;gap:10px\">\n<a class=\"px2\" aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;padding:2px;box-sizing:border-box;background:#3D74B8;display:block\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M4 0h1v1H4zM3 1h1v1H3zM2 2h1v1H2zM1 3h1v1H1zM2 4h1v1H2zM3 5h1v1H3zM4 6h1v1H4z\" fill=\"#EAF6FF\"></path></svg></span></a>\n<span style=\"flex:1;min-width:0;height:16px;display:flex;align-items:center;gap:8px;white-space:nowrap\"><span class=\"arc\" style=\"font-size:9px;line-height:16px;color:#EAF6FF\">BOSS BATTLE</span><span class=\"dot\" style=\"font-size:13px;line-height:16px;color:#9FC3DA\">· 化学</span></span>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;top:66px;bottom:94px;overflow:auto;padding:4px 18px 16px 14px;display:flex;flex-direction:column;gap:12px\">\n\n<div style=\"filter:drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 14px rgba(85,189,206,.35))\">\n<div class=\"px box\" style=\"background:#55BDCE\"><div class=\"px\" style=\"padding:8px 14px 10px 8px;display:flex;gap:10px\">\n<div style=\"width:180px;height:132px;flex:none;position:relative;z-index:1;margin-left:-14px\">\n<div aria-hidden=\"true\" class=\"b-glow\" style=\"position:absolute;inset:-6px;background:radial-gradient(circle at 50% 56%,rgba(255,80,104,.34) 0,rgba(0,0,0,0) 62%)\"></div>\n<div style=\"position:absolute;inset:0;overflow:hidden\"><div class=\"b-mochi\" style=\"position:absolute;left:0;top:-27px;width:540px;height:180px\"><img class=\"pix\" src=\"/tree/newyear/boss/b0.png\" alt=\"ダイオウイカ\" style=\"max-width:none;width:540px;height:180px\"></div></div>\n</div>\n<div style=\"flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:9px;position:relative;z-index:1\">\n<span style=\"font-size:11px;color:#9FC3DA\">ABYSSからの使者</span>\n<span style=\"font-size:19px;line-height:1.2;color:#FFFFFF;text-shadow:2px 2px 0 #02101E\">ダイオウイカ</span>\n<span role=\"img\" aria-label=\"ゲージ 残り {{gTxt}} / 2,500\" style=\"position:relative;height:10px;background:rgba(234,246,255,.1)\">\n<span style=\"position:absolute;left:0;top:0;bottom:0;width:{{gW}};background:repeating-linear-gradient(90deg,#FF5068 0 6px,rgba(255,80,104,.55) 6px 8px)\"></span>\n</span>\n<span style=\"display:flex;align-items:baseline;gap:6px;white-space:nowrap\"><span class=\"arc\" style=\"font-size:15px;color:#FFFFFF\">{{gTxt}}</span><span class=\"arc\" style=\"font-size:8px;color:#9FC3DA\">/2,500</span></span>\n</div>\n<div class=\"scan\" style=\"opacity:.35\"></div>\n</div></div>\n</div>\n\n<div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px\">\n<div class=\"px2 box\"><div class=\"px2\" style=\"height:100%;box-sizing:border-box;padding:10px 12px 11px;display:flex;flex-direction:column;gap:9px\">\n<span style=\"font-size:11px;color:#9FC3DA\">自分の HP</span>\n<span style=\"display:flex;align-items:baseline;gap:6px\"><span class=\"arc\" style=\"font-size:16px;color:#FFFFFF\">120</span><span class=\"arc\" style=\"font-size:8px;color:#9FC3DA\">/120</span></span>\n</div></div>\n<div class=\"px2 box\"><div class=\"px2\" style=\"height:100%;box-sizing:border-box;padding:10px 12px 11px;display:flex;flex-direction:column;gap:9px\">\n<span style=\"display:flex;align-items:center;gap:6px;font-size:11px;color:#9FC3DA\"><svg viewBox=\"0 0 7 7\" width=\"11\" height=\"11\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M0 2h2v1H0zM2 1h2v1H2zM4 2h2v1H4zM6 1h1v1H6zM0 5h2v1H0zM2 4h2v1H2zM4 5h2v1H4zM6 4h1v1H6z\" fill=\"#9FE6F2\"></path></svg>航跡</span>\n<sc-if value=\"{{wake}}\" hint-placeholder-val=\"{{ true }}\"><span style=\"display:flex;align-items:baseline;gap:6px;white-space:nowrap\"><span class=\"arc\" style=\"font-size:16px;color:#9FE6F2\">+24</span><span style=\"font-size:11px;color:#C4DDEC\">最初の攻撃</span></span></sc-if>\n<sc-if value=\"{{noWake}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size:13px;color:#9FC3DA\">なし</span></sc-if>\n</div></div>\n</div>\n\n<div class=\"px2 box\"><div class=\"px2\" style=\"padding:10px 12px 4px\">\n<div style=\"display:flex;align-items:center;gap:8px;flex-wrap:wrap\">\n<span style=\"font-size:12px;color:#9FC3DA;margin-right:auto\">パーツ</span>\n<sc-for list=\"{{sets}}\" as=\"s\" hint-placeholder-count=\"2\"><span class=\"px2\" style=\"padding:2px;background:{{s.bd}}\"><span class=\"px2\" style=\"height:24px;box-sizing:border-box;padding:0 8px;background:{{s.bg}};display:flex;align-items:center;gap:6px;white-space:nowrap\"><span style=\"font-size:12px;color:{{s.ink}}\">{{s.name}}</span><span class=\"arc\" style=\"font-size:8px;color:{{s.ink}}\">{{s.n}}/5</span><sc-if value=\"{{s.on}}\" hint-placeholder-val=\"{{ true }}\"><span style=\"font-size:11px;color:#FFD86B\">{{s.bonus}}</span></sc-if></span></span></sc-for>\n</div>\n<div style=\"margin-top:6px;display:flex;flex-direction:column\">\n<sc-for list=\"{{parts}}\" as=\"p\" hint-placeholder-count=\"5\">\n<div style=\"border-top:1px solid rgba(234,246,255,.08)\">\n<button type=\"button\" onClick=\"{{p.tap}}\" aria-expanded=\"{{p.ex}}\" style=\"display:flex;align-items:center;gap:10px;width:100%;min-height:64px;border:0;margin:0;padding:6px 0;background:transparent;color:#EAF6FF;cursor:pointer;font-family:'DotGothic16','Hiragino Sans',sans-serif;text-align:left\">\n<span style=\"width:48px;height:48px;flex:none;position:relative\">\n<sc-if value=\"{{p.hasIcon}}\" hint-placeholder-val=\"{{ true }}\"><img class=\"pix\" src=\"{{p.src}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:48px;height:48px\"><img class=\"pix\" src=\"{{p.frame}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:48px;height:48px\"></sc-if>\n<sc-if value=\"{{p.hasMark}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"px2\" style=\"position:absolute;inset:0;padding:2px;background:{{p.mbd}}\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"26\" height=\"26\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{p.mark}}\" fill=\"{{p.mc}}\"></path></svg></span></span></sc-if>\n</span>\n<span style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:5px\">\n<span style=\"font-size:11px;line-height:1;color:#9FC3DA;white-space:nowrap\">{{p.slot}} · {{p.series}}</span>\n<span style=\"display:flex;align-items:center;gap:6px;font-size:14px;line-height:1.1;white-space:nowrap\">{{p.name}}<sc-if value=\"{{p.rare}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 5 5\" width=\"10\" height=\"10\" role=\"img\" aria-label=\"レア\"><path shape-rendering=\"crispEdges\" d=\"M2 0h1v2H2zM0 2h5v1H0zM1 3h3v1H1zM0 4h2v1H0zM3 4h2v1H3z\" fill=\"#FFD86B\"></path></svg></sc-if></span>\n<span style=\"display:flex;align-items:center;gap:6px;white-space:nowrap\"><span style=\"font-size:10px;line-height:1;padding:2px 5px;color:{{p.kc}};border:1px solid {{p.kc}}\">{{p.kind}}</span><span style=\"font-size:12px;line-height:1;color:#EAF6FF\">{{p.skill}}</span></span>\n</span>\n<svg viewBox=\"0 0 7 7\" width=\"10\" height=\"10\" aria-hidden=\"true\" style=\"flex:none;transform:{{p.rot}}\"><path shape-rendering=\"crispEdges\" d=\"M2 0h1v1H2zM3 1h1v1H3zM4 2h1v1H4zM5 3h1v1H5zM4 4h1v1H4zM3 5h1v1H3zM2 6h1v1H2z\" fill=\"#9FC3DA\"></path></svg>\n</button>\n<sc-if value=\"{{p.open}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"margin:0 0 10px 58px;font-size:12px;line-height:1.55;color:#C4DDEC\">{{p.eff}}</div></sc-if>\n</div>\n</sc-for>\n</div>\n</div></div>\n\n<div style=\"display:flex;flex-wrap:wrap;gap:6px 14px;padding:0 2px;font-size:11px;color:#9FC3DA\">\n<span>1 日 1 回</span><span>最大 8 ラウンド</span>\n</div>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;bottom:0\">\n<div class=\"pxtop\" style=\"padding:2px 2px 0;background:#3D74B8\">\n<div class=\"pxtop\" style=\"padding:16px 16px 26px;background:#06142C;display:flex\">\n<sc-if value=\"{{can}}\" hint-placeholder-val=\"{{ true }}\"><span style=\"flex:1;filter:drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))\"><a class=\"px2 dot\" style=\"width:100%;height:52px;background:#55BDCE;color:#02101E;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px\"><span style=\"font-size:15px;line-height:1\">挑戦する</span></a></span></sc-if>\n<sc-if value=\"{{cant}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"flex:1;filter:drop-shadow(3px 3px 0 #02101E)\"><button type=\"button\" disabled class=\"px2 dot\" style=\"width:100%;height:52px;border:0;margin:0;background:#2A3A58;color:#9FC3DA;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:not-allowed;font-family:'DotGothic16','Hiragino Sans',sans-serif\"><span style=\"font-size:15px;line-height:1\">{{why}}</span><span style=\"font-size:11px;line-height:1\">{{whySub}}</span></button></span></sc-if>\n</div>\n</div>\n</div>\n</div>",
    css: "body{margin:0}\n.px{clip-path:polygon(8px 0,calc(100% - 8px) 0,calc(100% - 8px) 4px,calc(100% - 4px) 4px,calc(100% - 4px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 4px) calc(100% - 8px),calc(100% - 4px) calc(100% - 4px),calc(100% - 8px) calc(100% - 4px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 4px),4px calc(100% - 4px),4px calc(100% - 8px),0 calc(100% - 8px),0 8px,4px 8px,4px 4px,8px 4px)}\n.px2{clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 2px,calc(100% - 2px) 2px,calc(100% - 2px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 2px) calc(100% - 4px),calc(100% - 2px) calc(100% - 2px),calc(100% - 4px) calc(100% - 2px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 2px),2px calc(100% - 2px),2px calc(100% - 4px),0 calc(100% - 4px),0 4px,2px 4px,2px 2px,4px 2px)}\n.pxtop{clip-path:polygon(12px 0,calc(100% - 12px) 0,calc(100% - 12px) 4px,calc(100% - 8px) 4px,calc(100% - 8px) 8px,calc(100% - 4px) 8px,calc(100% - 4px) 12px,100% 12px,100% 100%,0 100%,0 12px,4px 12px,4px 8px,8px 8px,8px 4px,12px 4px)}\n.arc{font-family:'Press Start 2P',monospace}\n.dot{font-family:'DotGothic16','Hiragino Sans',sans-serif}\n.chrome{-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(2px 2px 0 #02101E)}\n.scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(0,0,0,.22) 0 1px,rgba(0,0,0,0) 1px 3px)}\n.box{padding:2px;background:#3D74B8}\n.box>div{position:relative;background:rgba(3,10,28,.92);overflow:hidden}\n.pix{image-rendering:pixelated;display:block}\n@keyframes squidIdle{0%{transform:translateX(0)}25%{transform:translateX(-180px)}50%{transform:translateX(0)}75%{transform:translateX(-360px)}100%{transform:translateX(0)}}\n@keyframes eyeGlow{0%{opacity:.55}50%{opacity:1}100%{opacity:.55}}\n.b-mochi{animation:squidIdle .9s step-end infinite}\n.b-glow{animation:eyeGlow 1.6s steps(4) infinite}\n@media (prefers-reduced-motion: reduce){.b-mochi,.b-glow{animation:none}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    const S = this.props.st || '挑める';
    const wake = (this.props.wake || '航跡あり') === '航跡あり';
    const can = S === '挑める';
    const wait = /^順番/.test(S);
    const GOLD = '/tree/newyear/duel/fr_gold.png', STEEL = '/tree/newyear/duel/fr_steel.png';
    const RING = 'M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2z';
    const BAG = 'M2 0h3v1H2zM3 1h1v1H3zM1 2h5v1H1zM0 3h7v3H0zM1 6h5v1H1z';
    const P = [
      { slot: '頭', series: 'テンペスト', name: '雷雲の頭巾', kind: 'パッシブスキル', skill: 'スパーク', src: '/tree/newyear/parts/spark.png', eff: '1 回の行動で 3 ヒット以上なら、最後にボスへ 20' },
      { slot: '目', series: 'テンペスト', name: '空読みの目', kind: 'パッシブスキル', skill: 'テタヌス', src: '/tree/newyear/parts/tetanus.png', eff: '同じスキルを続けて使うと、コインの威力 +1（3 回続けて +2 まで）' },
      { slot: '持ち物', series: 'テンペスト', name: '雷の欠片', rare: true, kind: 'スキル', skill: 'チェインライトニング', src: '/tree/newyear/duel/sk_chain.png', eff: 'コイン 1・1・1・1 · 裏が出たら、そこから先のコインは当たらない' },
      { slot: 'リング', series: '黒旗', name: '黒旗の結び紐', kind: 'パッシブスキル', skill: 'アルカロイド', mark: RING, mc: '#B05CD0', mbd: '#6A3A86', eff: 'ボスの毒が 2 以上のあいだ、体当たりの威力 +1' },
      { slot: 'アイテム', series: '黒旗', name: 'くわえた短剣', kind: 'スキル', skill: '毒牙', mark: BAG, mc: '#E6B65C', mbd: '#3D74B8', eff: 'コイン 2・2 · 1 ヒットごとにボスの毒 +1' }
    ];
    const parts = P.map((p, i) => {
      const open = st.open === i;
      return Object.assign({ rare: false }, p, {
        hasIcon: !!p.src, hasMark: !p.src, frame: p.kind === 'スキル' ? GOLD : STEEL,
        mark: p.mark || '', mc: p.mc || '#FFFFFF', mbd: p.mbd || '#3D74B8',
        kc: p.kind === 'スキル' ? '#FFD86B' : '#A9B6DC',
        open, ex: open ? 'true' : 'false', rot: open ? 'rotate(90deg)' : 'none',
        tap: () => this.setState({ open: open ? -1 : i })
      });
    });
    const sets = [
      { name: 'テンペスト', n: '3', on: true, bonus: '二の矢', bd: '#FFD86B', bg: '#1E1A08', ink: '#FFF3C4' },
      { name: '黒旗', n: '2', on: false, bonus: '', bd: '#3D74B8', bg: '#071630', ink: '#C4DDEC' }
    ];
    const G = 2140, FULL = 2500;
    return {
      gTxt: G.toLocaleString('en-US'), gW: (G / FULL * 100).toFixed(1) + '%',
      wake, noWake: !wake, parts, sets,
      can, cant: !can,
      why: wait ? '順番待ち' : '今日はもう挑戦した',
      whySub: wait ? 'ほかの子が戦っている' : 'ボス戦は 1 日 1 回'
    };
  }
}
      return Component;
    },
  },
  "M07_parts": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0B2A4C 0%,#06142C 40%,#040B1A 100%);color:#EAF6FF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n<div aria-hidden=\"true\" style=\"position:absolute;left:-40px;right:-40px;top:-40px;height:260px;background:radial-gradient(ellipse 60% 70% at 50% 0%,rgba(159,230,242,.16),rgba(0,0,0,0) 70%)\"></div>\n\n<div style=\"position:absolute;left:14px;right:16px;top:14px;display:flex;align-items:center;gap:10px\">\n<a class=\"px2\" aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;padding:2px;box-sizing:border-box;background:#3D74B8;display:block\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M4 0h1v1H4zM3 1h1v1H3zM2 2h1v1H2zM1 3h1v1H1zM2 4h1v1H2zM3 5h1v1H3zM4 6h1v1H4z\" fill=\"#EAF6FF\"></path></svg></span></a>\n<span style=\"flex:1;min-width:0;height:16px;display:flex;align-items:center;gap:8px;white-space:nowrap\"><span class=\"arc\" style=\"font-size:9px;line-height:16px;color:#EAF6FF\">PARTS</span><span class=\"dot\" style=\"font-size:13px;line-height:16px;color:#9FC3DA\">· 付け替え</span></span>\n</div>\n\n<div style=\"position:absolute;left:14px;right:16px;top:66px;height:232px;filter:drop-shadow(4px 4px 0 #02101E)\">\n<div class=\"px box\" style=\"height:100%;box-sizing:border-box\"><div class=\"px\" style=\"height:100%\">\n<div aria-hidden=\"true\" style=\"position:absolute;inset:0;background:radial-gradient(ellipse 52% 62% at 50% 46%,rgba(159,230,242,.20),rgba(0,0,0,0) 72%)\"></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;right:0;top:170px;bottom:0;background:rgba(61,116,184,.16);border-top:2px solid rgba(159,230,242,.22)\"></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:30px;top:186px;width:18px;height:2px;background:rgba(159,230,242,.30)\"></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:296px;top:196px;width:24px;height:2px;background:rgba(159,230,242,.24)\"></div>\n<div aria-hidden=\"true\" style=\"position:absolute;left:103px;top:163px;width:150px;height:10px;border-radius:50%;background:rgba(2,16,30,.55);animation:{{shadowAnim}}\"></div>\n<sc-if value=\"{{idleFx}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"fxv\" aria-hidden=\"true\"><img src=\"{{fx.back}}\" alt=\"\"></div></sc-if>\n<div class=\"stage\" role=\"img\" aria-label=\"{{fishAria}}\">\n<sc-if value=\"{{idleOn}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"position:absolute;left:0;top:0;width:1824px;height:210px;animation:idle8 1.28s steps(8,end) infinite\">\n<img src=\"/tree/brand/ev/newyear/manual/5b5533915972de31d3df6987d2a5e35c.png\" alt=\"\" style=\"width:1824px\">\n<sc-for list=\"{{layers}}\" as=\"L\" hint-placeholder-count=\"4\"><img src=\"{{L.idle}}\" alt=\"\" style=\"width:1824px\"></sc-for>\n</div></sc-if>\n<sc-if value=\"{{idleFx}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;left:0;top:0;width:1824px;height:210px;animation:idle8 1.28s steps(8,end) infinite\">\n<img src=\"/tree/brand/ev/newyear/manual/5b5533915972de31d3df6987d2a5e35c.png\" alt=\"\" style=\"width:1824px\">\n<sc-for list=\"{{layers}}\" as=\"L\" hint-placeholder-count=\"4\"><img src=\"{{L.idle}}\" alt=\"\" style=\"width:1824px\"></sc-for>\n</div></sc-if>\n<sc-if value=\"{{hopA}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;left:0;top:0;width:2280px;height:210px;animation:hop10 1.32s steps(10,jump-none) 1 forwards\">\n<img src=\"/tree/brand/ev/newyear/manual/2b451621f0fdd84c442527aa27314d4a.png\" alt=\"\" style=\"width:2280px\">\n<sc-for list=\"{{layers}}\" as=\"L\" hint-placeholder-count=\"4\"><img src=\"{{L.hop}}\" alt=\"\" style=\"width:2280px\"></sc-for>\n</div></sc-if>\n<sc-if value=\"{{hopB}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;left:0;top:0;width:2280px;height:210px;animation:hop10 1.32s steps(10,jump-none) 1 forwards\">\n<img src=\"/tree/brand/ev/newyear/manual/2b451621f0fdd84c442527aa27314d4a.png\" alt=\"\" style=\"width:2280px\">\n<sc-for list=\"{{layers}}\" as=\"L\" hint-placeholder-count=\"4\"><img src=\"{{L.hop}}\" alt=\"\" style=\"width:2280px\"></sc-for>\n</div></sc-if>\n</div>\n<sc-if value=\"{{idleFx}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"fxv\" aria-hidden=\"true\"><img src=\"{{fx.front}}\" alt=\"\"></div></sc-if>\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0\"><sc-for list=\"{{preload}}\" as=\"u\" hint-placeholder-count=\"2\"><img src=\"{{u.src}}\" alt=\"\" style=\"width:1px;height:1px\"></sc-for></div>\n<div class=\"scan\" style=\"opacity:.3\"></div>\n</div></div>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;top:306px;bottom:94px;overflow:auto;padding:4px 18px 16px 14px;display:flex;flex-direction:column;gap:12px\">\n\n<div style=\"filter:drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 14px rgba(85,189,206,.35))\">\n<div class=\"px box\" style=\"background:#55BDCE\"><div class=\"px\" style=\"padding:8px 14px;display:flex;flex-direction:column\">\n<sc-for list=\"{{sets}}\" as=\"s\" hint-placeholder-count=\"2\"><div role=\"img\" aria-label=\"{{s.aria}}\" style=\"display:flex;align-items:center;gap:10px;height:28px;position:relative;z-index:1\">\n<span style=\"width:78px;flex:none;font-size:13px;color:{{s.ink}};white-space:nowrap\">{{s.name}}</span>\n<span style=\"display:flex;gap:3px\"><sc-for list=\"{{s.pips}}\" as=\"p\" hint-placeholder-count=\"5\"><span style=\"width:12px;height:12px;box-sizing:border-box;background:{{p.bg}};border:1px solid {{p.bd}}\"></span></sc-for></span>\n<span class=\"arc\" style=\"font-size:8px;color:{{s.ink}}\">{{s.n}}/5</span>\n<span style=\"margin-left:auto;font-size:11px;color:{{s.bc}};white-space:nowrap\">{{s.bonus}}</span>\n</div></sc-for>\n<div class=\"scan\" style=\"opacity:.35\"></div>\n</div></div>\n</div>\n\n<div style=\"display:grid;grid-template-columns:repeat(5,1fr);gap:6px\">\n<sc-for list=\"{{eq}}\" as=\"p\" hint-placeholder-count=\"5\">\n<button type=\"button\" class=\"px2\" onClick=\"{{p.tap}}\" aria-pressed=\"{{p.sel}}\" aria-label=\"{{p.aria}}\" style=\"border:0;margin:0;padding:2px;background:{{p.tbd}};cursor:pointer;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n<span class=\"px2\" style=\"height:80px;box-sizing:border-box;padding:7px 0 6px;background:{{p.bg}};display:flex;flex-direction:column;align-items:center;gap:6px\">\n<span style=\"width:44px;height:44px;position:relative;display:block\">\n<sc-if value=\"{{p.hasIcon}}\" hint-placeholder-val=\"{{ true }}\"><img class=\"pix\" src=\"{{p.src}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:44px;height:44px\"><img class=\"pix\" src=\"{{p.frame}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:44px;height:44px\"></sc-if>\n<sc-if value=\"{{p.hasMark}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"px2\" style=\"position:absolute;inset:0;padding:2px;background:{{p.mbd}}\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"24\" height=\"24\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{p.mark}}\" fill=\"{{p.mc}}\"></path></svg></span></span></sc-if>\n</span>\n<span style=\"font-size:11px;line-height:1;color:{{p.nc}};white-space:nowrap\">{{p.slot}}</span>\n</span>\n</button>\n</sc-for>\n</div>\n\n<div class=\"px2 box\" style=\"background:#55BDCE\"><div class=\"px2\" style=\"padding:10px 12px 4px\">\n<span style=\"font-size:12px;color:#9FC3DA\">{{slotName}} · 持っているパーツ</span>\n<div style=\"margin-top:6px;display:flex;flex-direction:column\">\n<sc-for list=\"{{cand}}\" as=\"p\" hint-placeholder-count=\"3\">\n<button type=\"button\" class=\"row\" onClick=\"{{p.pick}}\" aria-pressed=\"{{p.on}}\" style=\"align-items:flex-start;padding:10px 0;border-top:1px solid rgba(234,246,255,.08);background:transparent\">\n<span style=\"width:44px;height:44px;flex:none;position:relative\">\n<sc-if value=\"{{p.hasIcon}}\" hint-placeholder-val=\"{{ true }}\"><img class=\"pix\" src=\"{{p.src}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:44px;height:44px\"><img class=\"pix\" src=\"{{p.frame}}\" alt=\"\" style=\"position:absolute;left:0;top:0;width:44px;height:44px\"></sc-if>\n<sc-if value=\"{{p.hasMark}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"px2\" style=\"position:absolute;inset:0;padding:2px;background:{{p.mbd}}\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"24\" height=\"24\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{p.mark}}\" fill=\"{{p.mc}}\"></path></svg></span></span></sc-if>\n</span>\n<span style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:5px\">\n<span style=\"display:flex;align-items:center;gap:6px;font-size:14px;line-height:1.1;white-space:nowrap\">{{p.name}}<sc-if value=\"{{p.rare}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 5 5\" width=\"10\" height=\"10\" role=\"img\" aria-label=\"レア\"><path shape-rendering=\"crispEdges\" d=\"M2 0h1v2H2zM0 2h5v1H0zM1 3h3v1H1zM0 4h2v1H0zM3 4h2v1H3z\" fill=\"#FFD86B\"></path></svg></sc-if><span style=\"font-size:11px;color:#9FC3DA\">{{p.series}}</span></span>\n<span style=\"display:flex;align-items:center;gap:6px;white-space:nowrap\"><span style=\"font-size:10px;line-height:1;padding:2px 5px;color:{{p.kc}};border:1px solid {{p.kc}}\">{{p.kind}}</span><span style=\"font-size:12px;line-height:1\">{{p.skill}}</span></span>\n<span style=\"font-size:11px;line-height:1.5;color:#C4DDEC\">{{p.eff}}</span>\n</span>\n<span class=\"px2\" style=\"flex:none;margin-top:4px;padding:2px;background:{{p.tbd}}\"><span class=\"px2\" style=\"height:26px;box-sizing:border-box;padding:0 8px;background:{{p.tbg}};color:{{p.tink}};display:flex;align-items:center;font-size:11px;white-space:nowrap\">{{p.tag}}</span></span>\n</button>\n</sc-for>\n</div>\n</div></div>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;bottom:0\">\n<div class=\"pxtop\" style=\"padding:2px 2px 0;background:#3D74B8\">\n<div class=\"pxtop\" style=\"padding:16px 16px 26px;background:#06142C;display:flex\">\n<span style=\"flex:1;filter:drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))\"><a class=\"px2 dot\" style=\"width:100%;height:52px;background:#55BDCE;color:#02101E;font-size:15px;text-decoration:none;display:flex;align-items:center;justify-content:center\">決定</a></span>\n</div>\n</div>\n</div>\n</div>",
    css: "body{margin:0}\n.px{clip-path:polygon(8px 0,calc(100% - 8px) 0,calc(100% - 8px) 4px,calc(100% - 4px) 4px,calc(100% - 4px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 4px) calc(100% - 8px),calc(100% - 4px) calc(100% - 4px),calc(100% - 8px) calc(100% - 4px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 4px),4px calc(100% - 4px),4px calc(100% - 8px),0 calc(100% - 8px),0 8px,4px 8px,4px 4px,8px 4px)}\n.px2{clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 2px,calc(100% - 2px) 2px,calc(100% - 2px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 2px) calc(100% - 4px),calc(100% - 2px) calc(100% - 2px),calc(100% - 4px) calc(100% - 2px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 2px),2px calc(100% - 2px),2px calc(100% - 4px),0 calc(100% - 4px),0 4px,2px 4px,2px 2px,4px 2px)}\n.pxtop{clip-path:polygon(12px 0,calc(100% - 12px) 0,calc(100% - 12px) 4px,calc(100% - 8px) 4px,calc(100% - 8px) 8px,calc(100% - 4px) 8px,calc(100% - 4px) 12px,100% 12px,100% 100%,0 100%,0 12px,4px 12px,4px 8px,8px 8px,8px 4px,12px 4px)}\n.arc{font-family:'Press Start 2P',monospace}\n.dot{font-family:'DotGothic16','Hiragino Sans',sans-serif}\n.scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(0,0,0,.22) 0 1px,rgba(0,0,0,0) 1px 3px)}\n.box{padding:2px;background:#3D74B8}\n.box>div{position:relative;background:rgba(3,10,28,.92);overflow:hidden}\n.pix{image-rendering:pixelated;display:block}\n.stage{position:absolute;left:64px;top:-28px;width:228px;height:210px;overflow:hidden}\n.stage img{position:absolute;left:0;top:0;max-width:none;height:210px;image-rendering:pixelated}\n@keyframes idle8{from{transform:translateX(0)}to{transform:translateX(-1824px)}}\n@keyframes hop10{from{transform:translateX(0)}to{transform:translateX(-2052px)}}\n@keyframes shadowHop{0%{transform:scaleX(1)}30%{transform:scaleX(.62)}50%{transform:scaleX(.55)}75%{transform:scaleX(.8)}100%{transform:scaleX(1)}}\n@keyframes shadowHop2{0%{transform:scaleX(1)}30%{transform:scaleX(.62)}50%{transform:scaleX(.55)}75%{transform:scaleX(.8)}100%{transform:scaleX(1)}}\n.fxv{position:absolute;left:-8px;top:-64px;width:372px;height:276px;overflow:hidden;pointer-events:none}\n.fxv img{position:absolute;left:0;top:0;max-width:none;width:17856px;height:276px;image-rendering:pixelated;animation:fx48 3.84s steps(48,end) infinite}\n@keyframes fx48{from{transform:translateX(0)}to{transform:translateX(-17856px)}}\n@media (prefers-reduced-motion:reduce){.stage div,.fxv img{animation:none !important}}\n.row{display:flex;align-items:center;gap:10px;width:100%;border:0;margin:0;color:#EAF6FF;cursor:pointer;font-family:'DotGothic16','Hiragino Sans',sans-serif;text-align:left}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    const GOLD = '/tree/newyear/duel/fr_gold.png', STEEL = '/tree/newyear/duel/fr_steel.png';
    const RING = 'M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2z';
    const BAG = 'M2 0h3v1H2zM3 1h1v1H3zM1 2h5v1H1zM0 3h7v3H0zM1 6h5v1H1z';
    const PS = 'パッシブスキル', SK = 'スキル';
    const SLOTS = ['頭', '目', '持ち物', 'リング', 'アイテム'];
    const OWN = {
      '頭': [
        { id: 'zukin', name: '雷雲の頭巾', series: 'テンペスト', kind: PS, skill: 'スパーク', src: '/tree/newyear/parts/spark.png', eff: '1 回の行動で 3 ヒット以上なら、最後にボスへ 20' },
        { id: 'fuji', name: '富士の雪冠', series: 'テンペスト', kind: PS, skill: '紫電', src: '/tree/newyear/parts/shiden.png', eff: '戦闘の最初のラウンドは行動が 2 回（2 回目は体当たり）' },
        { id: 'hachi', name: '初日の鉢巻', series: '無所属', kind: PS, skill: 'ファーストライト', src: '/tree/newyear/parts/firstlight.png', eff: '戦闘の最初の 2 ラウンドは、スキルの全コインの威力 2 倍' }
      ],
      '目': [
        { id: 'sora', name: '空読みの目', series: 'テンペスト', kind: PS, skill: 'テタヌス', src: '/tree/newyear/parts/tetanus.png', eff: '同じスキルを続けて使うと、コインの威力 +1（3 回続けて +2 まで）' }
      ],
      '持ち物': [
        { id: 'kakera', name: '雷の欠片', rare: true, series: 'テンペスト', kind: SK, skill: 'チェインライトニング', src: '/tree/newyear/duel/sk_chain.png', eff: 'コイン 1・1・1・1 · 裏が出たら、そこから先のコインは当たらない' },
        { id: 'hobashira', name: '嵐の帆柱', series: 'テンペスト', kind: SK, skill: '霹靂', src: '/tree/newyear/parts/hekireki.png', eff: 'コイン 3 · 当たれば、このラウンドもう 1 回行動' },
        { id: 'rashin', name: '古い羅針盤', series: '無所属', kind: PS, skill: 'コンパスローズ', src: '/tree/newyear/parts/compassrose.png', eff: 'ほかの 4 枠のシリーズが 3 種類以上なら、全コインの威力 +1' }
      ],
      'リング': [
        { id: 'musubi', name: '黒旗の結び紐', series: '黒旗', kind: PS, skill: 'アルカロイド', mark: RING, mc: '#B05CD0', mbd: '#6A3A86', eff: 'ボスの毒が 2 以上のあいだ、体当たりの威力 +1' },
        { id: 'hozuna', name: '帆綱の輪', series: 'テンペスト', kind: PS, skill: '活動電位', mark: RING, mc: '#FFD86B', mbd: '#8A6A20', eff: 'そのラウンド 2 回目の行動は、全コインの威力 +1' }
      ],
      'アイテム': [
        { id: 'tanken', name: 'くわえた短剣', series: '黒旗', kind: SK, skill: '毒牙', mark: BAG, mc: '#E6B65C', mbd: '#3D74B8', eff: 'コイン 2・2 · 1 ヒットごとにボスの毒 +1' },
        { id: 'taka', name: '鷹の羽', series: 'テンペスト', kind: SK, skill: 'インパルス', mark: BAG, mc: '#E6B65C', mbd: '#3D74B8', eff: 'コイン 1・1・1 · 全部表なら、このラウンドもう 1 回行動' },
        { id: 'soba', name: '年越しそば', series: '無所属', kind: PS, skill: '延寿', mark: BAG, mc: '#E6B65C', mbd: '#3D74B8', eff: '5 ラウンドめから、ラウンドの終わりに HP +10' }
      ]
    };
    const SHEET = {
      zukin: { idle: '/tree/brand/ev/newyear/manual/c695ea86e55e4e5a91d3e2af05ec0fe2.png', hop: '/tree/brand/ev/newyear/manual/61e1808a8331d5158a6774530e9cbc83.png' },
      fuji: { idle: '/tree/brand/ev/newyear/manual/5c9e33bfd270c24be42d463309e144b9.png', hop: '/tree/brand/ev/newyear/manual/6df1a0c7e43c53bbb521c4d1397a1acb.png' },
      hachi: { idle: '/tree/brand/ev/newyear/manual/e4f047ba5ffe06ded79f17182309da7a.png', hop: '/tree/brand/ev/newyear/manual/f778d1e070cb86452b4efc43a92ff477.png' },
      sora: { idle: '/tree/brand/ev/newyear/manual/ffd5a9feba90b0f656c4ae9773e1c045.png', hop: '/tree/brand/ev/newyear/manual/6cd7a125a9d02ef71e2790c713aa06fd.png' },
      kakera: { idle: '/tree/brand/ev/newyear/manual/f66769a88e9e82d0662ac929218d791f.png', hop: '/tree/brand/ev/newyear/manual/a7111d61ecb784832db317b6f40d4906.png' },
      hobashira: { idle: '/tree/brand/ev/newyear/manual/879c635270225ac696191a883a0b69af.png', hop: '/tree/brand/ev/newyear/manual/3f76ef040d347b5089c89b7ff2b8bd46.png' },
      rashin: { idle: '/tree/brand/ev/newyear/manual/c76ac3cda3329d5895b3d374141d3fee.png', hop: '/tree/brand/ev/newyear/manual/3a6fe7bd3e3e293c099dfec7a0cf89bb.png' },
      musubi: { idle: '/tree/brand/ev/newyear/manual/2149e5d5cb6f7d70d3a7f3dc5981c4f5.png', hop: '/tree/brand/ev/newyear/manual/4c968a045742477005d87ac00b26b0db.png' },
      hozuna: { idle: '/tree/newyear/story/wear/hozuna.png', hop: '/tree/brand/ev/newyear/manual/af781563db062196bcdeeddb1b2c5177.png' },
    };
    const DEF = { '頭': 'zukin', '目': 'sora', '持ち物': 'kakera', 'リング': 'musubi', 'アイテム': 'tanken' };
    const cur = Object.assign({}, DEF, st.eq || {});
    const sel = SLOTS.includes(st.slot) ? st.slot : '持ち物';
    const look = (p) => Object.assign({ rare: false, mark: '', mc: '#FFFFFF', mbd: '#3D74B8', src: '' }, p, {
      hasIcon: !!p.src, hasMark: !p.src, frame: p.kind === SK ? GOLD : STEEL, kc: p.kind === SK ? '#FFD86B' : '#A9B6DC'
    });
    const worn = SLOTS.map((s) => OWN[s].find((p) => p.id === cur[s]));
    const SET = [
      { name: 'テンペスト', b3: '二の矢', b5: '姿「雷雲の主」', on: '#FFD86B', ink: '#FFF3C4' },
      { name: '黒旗', b3: '後引き', b5: '姿「黒旗の副長」', on: '#B05CD0', ink: '#EBD2F6' }
    ];
    const sets = SET.map((S) => {
      const n = worn.filter((p) => p.series === S.name).length;
      return {
        name: S.name, n: String(n), ink: n >= 3 ? S.ink : '#9FC3DA',
        bonus: n >= 3 ? S.b3 : '', bc: n >= 3 ? '#FFD86B' : '#6F8FAA',
        pips: [0, 1, 2, 3, 4].map((i) => ({ bg: i < n ? S.on : 'rgba(234,246,255,.06)', bd: i < n ? S.on : (i === 2 || i === 4 ? '#6F8FAA' : '#3D74B8') })),
        aria: S.name + ' ' + n + ' / 5'
      };
    });
    const eq = SLOTS.map((s, i) => {
      const p = worn[i], on = s === sel;
      return Object.assign(look(p), { slot: s, sel: on ? 'true' : 'false', aria: s + ' ' + p.name,
        bg: on ? '#0E3350' : '#071630', tbd: on ? '#9FE6F2' : '#3D74B8', nc: on ? '#9FE6F2' : '#9FC3DA',
        tap: () => this.setState({ slot: s }) });
    });
    /* 絵に出す順 = リング → 目 → 頭 → 持ち物（f9.js の TORD と同じ）・アイテムは絵なし */
    const layers = ['リング', '目', '頭', '持ち物'].map((s) => SHEET[cur[s]]).filter(Boolean);
    const hopping = !!st.hopping, par = (st.hop || 0) % 2;
    /* 5 つそろえ = 姿のエフェクト（sugata/fx.js を魚とパーツの形で描いたシート・後ろと前の 2 枚・48 コマ × 80ms）。見本で 5 つそろうのはテンペストだけ */
    const FXS = {
      zukin_kakera: { back: '/tree/brand/ev/newyear/manual/34dc1ed53ff763949b9bf38914456044.png', front: '/tree/brand/ev/newyear/manual/c624d87cf7af16189a55dbbf939ad10c.png' },
      zukin_hobashira: { back: '/tree/brand/ev/newyear/manual/ba0070498b1461a6ce7c7ffc626d1119.png', front: '/tree/brand/ev/newyear/manual/d35a5e4245b29ccc2d1d8bd49a0d71ba.png' },
      fuji_kakera: { back: '/tree/brand/ev/newyear/manual/a772305577a955642b9757c98bdd21a4.png', front: '/tree/brand/ev/newyear/manual/60f57d91383dfd41473ec0b1547818b4.png' },
      fuji_hobashira: { back: '/tree/brand/ev/newyear/manual/6b74e9b4ff08513ea56505b8c143d864.png', front: '/tree/brand/ev/newyear/manual/2b068fd4d9fdc21c8a52d596e352142d.png' }
    };
    const full = worn.filter((p) => p.series === 'テンペスト').length >= 5;
    const fx = full ? FXS[cur['頭'] + '_' + cur['持ち物']] || null : null;
    const cand = OWN[sel].map((p) => {
      const on = cur[sel] === p.id;
      return Object.assign(look(p), { on: on ? 'true' : 'false', tag: on ? '着けている' : '着ける',
        tbd: on ? '#3D74B8' : '#55BDCE', tbg: on ? '#071630' : '#55BDCE', tink: on ? '#9FC3DA' : '#02101E',
        pick: () => {
          if (on) return;
          const id = (st.hop || 0) + 1;
          this.setState({ eq: Object.assign({}, cur, { [sel]: p.id }), slot: sel, hop: id, hopping: true });
          setTimeout(() => { if ((this.state || {}).hop === id) this.setState({ hopping: false }); }, 1340);
        } });
    });
    /* 付け替えた瞬間に絵が出るよう、全部のシートを先に読んでおく */
    const preload = Object.values(SHEET).flatMap((x) => [{ src: x.idle }, { src: x.hop }]).concat(Object.values(FXS).flatMap((x) => [{ src: x.back }, { src: x.front }]));
    return { sets, eq, cand, slotName: sel, layers, preload,
      idleOn: !hopping && !fx, idleFx: !hopping && !!fx, fx: fx || { back: '', front: '' }, hopA: hopping && par === 1, hopB: hopping && par === 0,
      shadowAnim: hopping ? (par ? 'shadowHop' : 'shadowHop2') + ' 1.32s linear 1' : 'none',
      fishAria: 'バスピス · ' + worn.map((p) => p.name).join('・') };
  }
}
      return Component;
    },
  },
  "M08_boss_play": {
    tpl: "<div style=\"position:relative;width:390px;height:844px;overflow:hidden;background:linear-gradient(180deg,#0A1E44 0%,#071838 30%,#040C20 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<span style=\"position:absolute;left:20px;top:26px;font-size:13px;line-height:1;letter-spacing:.12em;color:#C8D2F0\">ダイオウイカ</span>\n<span class=\"rj\" role=\"img\" aria-label=\"ラウンド 3 / 8\" style=\"position:absolute;right:16px;top:8px;height:26px;padding:0 12px;border-radius:13px;border:1px solid rgba(232,238,255,.35);background:rgba(2,5,14,.6);font-size:15px;font-weight:600;line-height:26px;letter-spacing:.08em;color:#C8D2F0;white-space:nowrap\">ROUND <span style=\"color:#FFD86B\">3</span>/8</span>\n<div role=\"img\" aria-label=\"紅潮丸のゲージ 2,140 / 2,500\" style=\"position:absolute;left:20px;top:58px;width:288px;height:6px;border-radius:3px;background:rgba(232,238,255,.16);overflow:hidden\"><div style=\"position:absolute;left:0;top:0;bottom:0;width:85.6%;background:#FF5068\"></div></div>\n\n<div style=\"position:absolute;left:0;right:0;top:78px;height:56px;box-sizing:border-box;border-top:1.5px solid {{line}};border-bottom:1px solid rgba(232,238,255,.12);background:rgba(2,5,14,.55);padding:0 16px;display:flex;align-items:center;gap:10px\">\n<img class=\"pix\" src=\"{{skSrc}}\" alt=\"\" style=\"width:39px;height:39px;flex:none\">\n<div style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:5px\">\n<span style=\"font-size:13px;line-height:1;color:{{lineInk}};white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">{{skName}}</span>\n</div>\n<sc-if value=\"{{hasProg}}\" hint-placeholder-val=\"{{ true }}\"><span class=\"px\" style=\"font-size:12px;color:#E8EEFF;flex:none\">{{prog}}</span></sc-if>\n<span class=\"px\" role=\"timer\" aria-label=\"残り {{left}}\" style=\"font-size:12px;color:{{tInk}};flex:none\">{{left}}</span>\n<button type=\"button\" onClick=\"{{mk.tog}}\" aria-pressed=\"{{mk.on}}\" style=\"height:26px;flex:none;box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;padding:0 9px 0 6px;margin:0;border:1px {{mk.bs}} {{mk.bc}};background:{{mk.bg}};color:{{mk.ink}};font-family:'DotGothic16','Hiragino Sans',sans-serif;font-size:11px;line-height:1;cursor:pointer;white-space:nowrap\"><span style=\"width:14px;height:14px;box-sizing:border-box;border:1.5px solid {{mk.ink}};background:{{mk.box}};display:flex;align-items:center;justify-content:center\"><sc-if value=\"{{mk.is}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.2 6.3 4.8 8.8 9.8 3.4\" fill=\"none\" stroke=\"#14161C\" stroke-width=\"2\" stroke-linecap=\"square\"></path></svg></sc-if></span>あとで復習</button>\n</div>\n\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;right:0;top:133px;height:3px;background:rgba(232,238,255,.1)\"><div style=\"position:absolute;left:0;top:0;bottom:0;width:100%;background:{{tInk}};transform-origin:left;transform:scaleX({{tFrac}})\"></div></div>\n<div style=\"position:absolute;left:14px;right:14px;top:144px;bottom:{{paperBottom}}\">\n<div class=\"cut\" style=\"height:100%;box-sizing:border-box;padding:1.5px;background:{{line}}\"><div class=\"cut\" style=\"height:100%;box-sizing:border-box;background:#F7F8FB;overflow:auto;padding:16px 16px 18px;color:#14161C;font-family:'Noto Serif JP','Hiragino Mincho ProN',serif\">\n<div style=\"margin-bottom:10px;display:flex;gap:6px;align-items:center\"><span style=\"font-family:'DotGothic16','Hiragino Sans',sans-serif;font-size:11px;color:#FFFFFF;background:#14161C;padding:2px 6px\">{{q.tag}}</span><sc-if value=\"{{q.tw}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-family:'DotGothic16','Hiragino Sans',sans-serif;font-size:11px;color:#140A05;background:{{acc}};padding:2px 6px;display:inline-flex;align-items:center;gap:4px\"><svg viewBox=\"0 0 10 10\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M8.2 3.4A3.6 3.6 0 1 0 8.6 6.4\" fill=\"none\" stroke=\"#140A05\" stroke-width=\"1.5\"></path><path d=\"M8.9 0.8V3.9H5.8\" fill=\"none\" stroke=\"#140A05\" stroke-width=\"1.5\"></path></svg>{{q.twTxt}}</span></sc-if></div>\n<sc-if value=\"{{q.again}}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin:0 0 10px;font-family:'DotGothic16','Hiragino Sans',sans-serif;font-size:12px;line-height:1.5;color:#5A4410\">1 回目は不正解でした。選択肢はそのままで、もう 1 回答えられます。</p></sc-if>\n<p style=\"margin:0 0 14px;font-size:15px;line-height:1.75\">{{q.t}}</p>\n<div style=\"display:flex;flex-direction:column;gap:8px\">\n<sc-for list=\"{{q.c}}\" as=\"o\" hint-placeholder-count=\"5\"><div style=\"display:flex;gap:10px;font-size:15px;line-height:1.6;color:#14161C\"><span style=\"flex:none;width:20px\">{{o.m}}</span><span>{{o.t}}</span></div></sc-for>\n</div>\n<sc-if value=\"{{isNum}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"margin-top:4px;padding-top:12px;border-top:1px dashed rgba(20,22,28,.25);display:flex;align-items:center;gap:8px;font-family:'DotGothic16','Hiragino Sans',sans-serif\"><span style=\"font-size:11px;color:#FFFFFF;background:#14161C;padding:2px 6px\">問い</span><span style=\"font-size:14px\">[H⁺] = ア × 10<sup>イ</sup> mol/L</span></div></sc-if>\n</div></div>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;bottom:0;box-sizing:border-box;border-top:1.5px solid {{line}};background:#0A1328;padding:14px 16px 24px;display:flex;flex-direction:column;gap:12px\">\n<sc-if value=\"{{isChoice}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"display:grid;grid-template-columns:repeat({{nKeys}},minmax(0,1fr));gap:8px\">\n<sc-for list=\"{{keys}}\" as=\"k\" hint-placeholder-count=\"5\"><button type=\"button\" onClick=\"{{k.go}}\" aria-pressed=\"{{k.on}}\" aria-label=\"{{k.aria}}\" class=\"cut\" style=\"position:relative;height:58px;border:0;margin:0;padding:1.5px;background:{{k.bd}};cursor:pointer\"><span class=\"cut\" style=\"height:100%;background:{{k.bg}};color:{{k.ink}};display:flex;align-items:center;justify-content:center;font-size:22px\">{{k.m}}</span></button></sc-for>\n</div></sc-if>\n<sc-if value=\"{{isNum}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"display:flex;flex-direction:column;gap:10px\">\n<div style=\"display:flex;align-items:center;gap:8px;height:48px\">\n<button type=\"button\" onClick=\"{{fM}}\" aria-pressed=\"{{mOn}}\" aria-label=\"ア（仮数）\" class=\"cut\" style=\"flex:1;height:48px;border:0;margin:0;padding:1.5px;background:{{mBd}};cursor:pointer\"><span class=\"cut\" style=\"height:100%;background:#050B1C;color:#E8EEFF;display:flex;align-items:center;justify-content:space-between;padding:0 10px;box-sizing:border-box\"><span style=\"font-size:11px;color:#A9B6DC\">ア</span><span class=\"rj\" style=\"font-size:24px;font-weight:700\">{{mTxt}}</span></span></button>\n<span class=\"rj\" style=\"font-size:20px;font-weight:600;color:#C8D2F0\">× 10</span>\n<button type=\"button\" onClick=\"{{fE}}\" aria-pressed=\"{{eOn}}\" aria-label=\"イ（指数）\" class=\"cut\" style=\"width:84px;height:48px;border:0;margin:0;padding:1.5px;background:{{eBd}};cursor:pointer;align-self:flex-start\"><span class=\"cut\" style=\"height:100%;background:#050B1C;color:#E8EEFF;display:flex;align-items:center;justify-content:space-between;padding:0 10px;box-sizing:border-box\"><span style=\"font-size:11px;color:#A9B6DC\">イ</span><span class=\"rj\" style=\"font-size:20px;font-weight:700\">{{eTxt}}</span></span></button>\n<span style=\"font-size:12px;color:#A9B6DC\">mol/L</span>\n</div>\n<div style=\"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px\">\n<sc-for list=\"{{pad}}\" as=\"k\" hint-placeholder-count=\"16\"><button type=\"button\" onClick=\"{{k.go}}\" aria-label=\"{{k.aria}}\" class=\"cut\" style=\"height:44px;border:0;margin:0;padding:1.5px;background:rgba(232,238,255,.28);cursor:pointer\"><span class=\"cut rj\" style=\"height:100%;background:#050B1C;color:{{k.ink}};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700\">{{k.t}}</span></button></sc-for>\n</div>\n</div></sc-if>\n<sc-if value=\"{{notLast}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{decide}}\" aria-disabled=\"{{noPick}}\" class=\"oct\" style=\"width:100%;height:52px;border:0;margin:0;background:{{dBg}};color:{{dInk}};font-family:'DotGothic16','Hiragino Sans',sans-serif;font-size:15px;cursor:pointer\">決定</button></sc-if>\n<sc-if value=\"{{lastOk}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"oct\" style=\"width:100%;height:52px;background:{{acc}};color:#140A05;text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:15px\">決定</a></sc-if>\n<sc-if value=\"{{lastNo}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" aria-disabled=\"true\" class=\"oct\" style=\"width:100%;height:52px;border:0;margin:0;background:#1C2C58;color:#5A6888;font-family:'DotGothic16','Hiragino Sans',sans-serif;font-size:15px\">決定</button></sc-if>\n</div>\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\n.pix{image-rendering:pixelated;display:block}\n.cut{clip-path:polygon(6px 0,calc(100% - 6px) 0,100% 6px,100% calc(100% - 6px),calc(100% - 6px) 100%,6px 100%,0 calc(100% - 6px),0 6px)}\n.oct{clip-path:polygon(14px 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,14px 100%,0 50%)}",
    make: (DCLogic) => {
class Component extends DCLogic {
  componentDidMount() { this.iv = setInterval(() => this.tick(), 250); }
  componentWillUnmount() { clearInterval(this.iv); }
  /* 制限時間を過ぎたら、答えていなくても次の問題へ（最後の問題なら着地へ進めるだけにする）*/
  tick() {
    const st = this.state || {}, kind = this.kind, s = st[kind] || {}, lim = this.lim * 1000;
    if (!kind) return;
    const t0 = s.t0 || this.t00 || (this.t00 = Date.now());
    if (!s.t0) { this.setState({ [kind]: Object.assign({}, s, { t0 }) }); return; }
    if (Date.now() - t0 >= lim && !s.over) {
      if ((s.i || 0) < this.n - 1) this.setState({ [kind]: Object.assign({}, s, { i: (s.i || 0) + 1, pick: 0, m: '', e: '', t0: Date.now() }) });
      else this.setState({ [kind]: Object.assign({}, s, { over: true }) });
    } else this.setState({ now: Date.now() });
  }
  renderVals() {
    const st = this.state || {};
    const sc = this.props.scene || '攻撃（共テの単問）';
    const kind = /数値/.test(sc) ? 'num' : /記号/.test(sc) ? 'sym' : 'atk';
    /* 場面ごとに別の状態（Tweaks で場面を切り替えたら、その場面の 1 問目から）*/
    const sk = kind + (/2 回目/.test(this.props.twice || '') ? '2' : ''), s = st[sk] || {};
    const up = (o) => this.setState({ [sk]: Object.assign({}, s, o) });
    const i = s.i || 0, pick = s.pick || 0, tw = this.props.twice || 'なし', again = /2 回目/.test(tw), first = /1 回目/.test(tw);
    const GOLD = '#E6B65C', RED = '#FF5068';
    const CIR = ['①', '②', '③', '④', '⑤'], KANA = ['ア', 'イ', 'ウ', 'エ'];
    const ATK = [
      { t: '0.10 mol/L の酢酸水溶液の pH に最も近い値を、次のうちから一つ選べ。ただし、酢酸の電離度は 0.010 とする。', c: ['1', '2', '3', '4', '5'], x: 4 },
      { t: '次の塩のうち、その水溶液が塩基性を示すものを一つ選べ。', c: ['NaCl', 'NH₄Cl', 'CH₃COONa', 'KNO₃', 'Na₂SO₄'], x: 0 },
      { t: '同温・同圧で、体積が最も大きいものを、次のうちから一つ選べ。', c: ['1.0 g の水素 H₂', '1.0 g のヘリウム He', '1.0 g のメタン CH₄', '1.0 g の酸素 O₂'], x: 3 },
      { t: '次の物質のうち、分子結晶をつくるものを一つ選べ。', c: ['ダイヤモンド', '塩化ナトリウム', 'ヨウ素', '銅', '二酸化ケイ素'], x: 3 }
    ];
    const SYM = { t: '次の記述ア〜エのうち、誤りを含むものを一つ選べ。', c: ['ハロゲンの単体の酸化力は F₂ > Cl₂ > Br₂ > I₂ の順に強い。', '塩化水素の水溶液は強酸である。', 'フッ化水素の沸点は塩化水素より低い。', '臭素は常温で液体である。'], x: 1 };
    const NUM = { t: '0.10 mol/L の酢酸水溶液 20 mL に、0.10 mol/L の水酸化ナトリウム水溶液を 10 mL 加えた。このときの水素イオン濃度 [H⁺] を有効数字 2 桁で求めよ。ただし、酢酸の電離定数は Ka = 2.7 × 10⁻⁵ mol/L とする。', c: [] };
    /* 2 回チャンス（12-18 先生: 選択肢は減らさない）: 1 回目は 2 回チャンスのある問題にしるし（攻撃は 1・2 問目の例）。2 回目は間違えた問題だけ（攻撃は 2 問目の例）がもう 1 回出る */
    const atk = kind === 'atk', n = atk && !again ? 4 : 1;
    const lim = Math.max(10, Number(this.props.limit) || 60);
    this.kind = kind + (again ? '2' : ''); this.n = n; this.lim = lim;
    const rem = Math.max(0, lim - ((st.now || Date.now()) - (s.t0 || Date.now())) / 1000), over = !!s.over;
    const left = Math.floor(Math.ceil(rem) / 60) + ':' + String(Math.ceil(rem) % 60).padStart(2, '0');
    const Q = atk ? ATK[again ? 1 : i % 4] : kind === 'sym' ? SYM : NUM;
    const marks = s.marks || {};
    const mon = !!marks[i];
    const mk = { on: mon ? 'true' : 'false', is: mon, tog: () => up({ marks: Object.assign({}, marks, { [i]: !mon }) }),
      bs: mon ? 'solid' : 'dashed', bc: mon ? '#B9A6FF' : 'rgba(232,238,255,.35)', bg: mon ? 'rgba(185,166,255,.16)' : 'transparent', ink: mon ? '#B9A6FF' : '#A9B6DC', box: mon ? '#B9A6FF' : 'transparent' };
    const marksOf = atk ? CIR : KANA;
    const tw1 = first && (!atk || i < 2);
    const q = { tag: atk ? '共テ · 化学' : 'ABYSS · 化学', t: Q.t, tw: tw1 || again, twTxt: again ? 'もう 1 回' : '2 回チャンス', again,
      c: Q.c.map((t, k) => ({ m: marksOf[k], t })) };
    const acc = atk ? GOLD : RED;
    const keys = Q.c.map((_, k) => {
      const on = pick === k + 1;
      return { m: marksOf[k], on: on ? 'true' : 'false', aria: '答え ' + marksOf[k],
        bd: on ? acc : 'rgba(232,238,255,.35)', bg: on ? acc : '#050B1C', ink: on ? '#140A05' : '#E8EEFF',
        go: () => up({ pick: on ? 0 : k + 1 }) };
    });
    // 数値（ABYSS の numeric・sci）: ア = 仮数・イ = 指数
    const f = s.f || 'm', mv = s.m || '', ev = s.e || '';
    const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    const typeK = (ch) => {
      const cur = f === 'm' ? mv : ev;
      let nx = cur;
      if (ch === '⌫') nx = cur.slice(0, -1);
      else if (ch === '−') nx = f === 'e' ? (cur.startsWith('-') ? cur.slice(1) : '-' + cur) : cur;
      else if (ch === '.') nx = f === 'm' && !cur.includes('.') ? (cur || '0') + '.' : cur;
      else nx = (cur + ch).slice(0, f === 'm' ? 6 : 3);
      up(f === 'm' ? { m: nx } : { e: nx });
    };
    const PADK = ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', '.', '0', 'ア', 'イ', 'C'];
    const pad = PADK.map((t) => ({ t, aria: t === '⌫' ? '1 文字消す' : t === '−' ? 'マイナス' : t === 'ア' ? 'アに入れる' : t === 'イ' ? 'イに入れる' : t === 'C' ? '消す' : t,
      ink: t === 'ア' || t === 'イ' ? ((t === 'ア') === (f === 'm') ? RED : '#A9B6DC') : t === 'C' || t === '⌫' ? '#A9B6DC' : '#E8EEFF',
      go: () => { if (t === 'ア') up({ f: 'm' }); else if (t === 'イ') up({ f: 'e' }); else if (t === 'C') up(f === 'm' ? { m: '' } : { e: '' }); else typeK(t); } }));
    const filled = over || (kind === 'num' ? /[0-9]/.test(mv) : pick > 0);
    const last = i >= n - 1;
    return {
      line: acc, lineInk: atk ? '#FFE3A0' : '#FF8A98',
      skSrc: atk ? '/tree/newyear/duel/sk_chain.png' : '/tree/newyear/duel/sk_guard.png',
      skName: atk ? 'チェインライトニング' : '防御 · 締めつけ 60',
      hasProg: atk, prog: (i + 1) + '/' + n, mk,
      q, isChoice: kind !== 'num', isNum: kind === 'num', keys, nKeys: keys.length,
      paperBottom: kind === 'num' ? '392px' : '182px',
      pad, mTxt: mv || '—', eTxt: ev ? ev.split('').map((c) => SUP[c] || c).join('') : '—',
      mOn: f === 'm' ? 'true' : 'false', eOn: f === 'e' ? 'true' : 'false', mBd: f === 'm' ? RED : 'rgba(232,238,255,.35)', eBd: f === 'e' ? RED : 'rgba(232,238,255,.35)',
      fM: () => up({ f: 'm' }), fE: () => up({ f: 'e' }),
      notLast: !last, lastOk: last && filled, lastNo: last && !filled, noPick: filled ? 'false' : 'true', acc,
      dBg: filled ? acc : '#1C2C58', dInk: filled ? '#140A05' : '#5A6888',
      decide: () => { if (filled) up({ i: i + 1, pick: 0, m: '', e: '', t0: Date.now() }); },
      left, tInk: rem <= 10 ? '#FF5068' : '#E8EEFF', tFrac: (rem / lim).toFixed(3)
    };
  }
}
      return Component;
    },
  },
  "M09_boss_down": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:#050B1E;color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div ref=\"{{stageRef}}\" role=\"img\" aria-label=\"盤面: ダイオウイカが渦に沈み、ボスのマスが持ち上がって裏返り、自チームの色で着地して水柱が上がる\" style=\"position:absolute;inset:0;touch-action:none\"></div>\n<sc-if value=\"{{loading}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#8A9AC8;pointer-events:none\">海を描いています…</div></sc-if>\n<div ref=\"{{flashRef}}\" aria-hidden=\"true\" style=\"position:absolute;inset:0;background:#FFFFFF;opacity:0;pointer-events:none\"></div>\n\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;width:390px;height:120px;background:linear-gradient(180deg,rgba(2,5,14,.85),rgba(2,5,14,0));pointer-events:none\"></div>\n<div style=\"position:absolute;left:16px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<h1 aria-label=\"RULE THE WAVES 紅白お年玉チャレンジ\" style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">RULE THE WAVES</span>\n<span style=\"display:flex;align-items:center;gap:6px;font-size:10px;line-height:1;color:#8A9AC8\"><span aria-hidden=\"true\" style=\"display:flex\"><span style=\"display:block;width:6px;height:6px;background:#FF5068\"></span><span style=\"display:block;width:6px;height:6px;background:#E8EEFF\"></span></span>紅白お年玉チャレンジ</span>\n</h1>\n<button type=\"button\" onClick=\"{{replay}}\" aria-label=\"もう一度（見本だけ）\" style=\"margin-left:auto;width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M11.6 5.2A5.4 5.4 0 1 0 13.2 9.6\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path><path d=\"M13.6 2.4v3.6H10\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n</div>\n\n<sc-if value=\"{{done}}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"position:absolute;left:0;right:0;top:118px;display:flex;flex-direction:column;align-items:center;gap:12px;pointer-events:none\">\n<span class=\"px st\" style=\"font-size:27px;line-height:1;color:#FFFFFF;text-shadow:3px 3px 0 {{tDark}},0 0 18px {{tCol}}\">BOSS DOWN!</span>\n<span class=\"sb\" style=\"font-size:16px;line-height:1;color:#FFFFFF;text-shadow:2px 2px 0 #02050F\">ダイオウイカを撃破</span>\n</div>\n</sc-if>\n\n<sc-if value=\"{{done}}\" hint-placeholder-val=\"{{ true }}\">\n<div class=\"sb2\" style=\"position:absolute;left:12px;right:12px;bottom:12px;border:1.5px solid rgba(0,229,255,.5);background:rgba(10,19,40,.94);box-shadow:0 0 20px rgba(0,229,255,.14);padding:12px;display:flex;flex-direction:column;gap:12px\">\n<div style=\"display:flex;align-items:center;gap:8px;min-height:30px\">\n<svg viewBox=\"0 0 7 7\" width=\"12\" height=\"12\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"M1 0h5v1H1zM0 1h7v4H0zM1 5h5v1H1zM2 6h1v1H2zM4 6h1v1H4z\" fill=\"{{tCol}}\"></path></svg>\n<h2 style=\"margin:0;font-size:15px;line-height:1.25;font-weight:400\">{{tName}} が占領</h2>\n<span style=\"margin-left:auto;height:24px;box-sizing:border-box;padding:0 8px;border:1px solid {{tMid}};background:#1E0E22;display:flex;align-items:center;gap:5px;font-size:11px;color:{{tCol}}\"><svg viewBox=\"0 0 7 7\" width=\"9\" height=\"9\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M3 0h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM2 2h3v3H2zM3 5h1v2H3z\" fill=\"{{tCol}}\"></path></svg>挑戦数 +1</span>\n</div>\n<a style=\"height:48px;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:15px\">結果へ</a>\n</div>\n</sc-if>\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\n@keyframes stamp{0%{transform:scale(2.6);opacity:0}30%{opacity:1}60%{transform:scale(.92)}100%{transform:none;opacity:1}}\n@keyframes rise{from{transform:translateY(12px);opacity:0}to{transform:none;opacity:1}}\n.st{display:inline-block;animation:stamp .42s steps(6) both}\n.sb{animation:rise .3s steps(3) .3s both}\n.sb2{animation:rise .3s steps(3) .55s both}\n@media (prefers-reduced-motion: reduce){.st,.sb,.sb2{animation:none}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  teamIx() { const v = this.props.team || '翠波'; return /^青/.test(v) ? 3 : /^翠/.test(v) ? 4 : 0; }
  componentDidMount() { this.tryBoot(); }
  componentDidUpdate() { if (this.api && this.bootTeam !== this.teamIx() + (this.props.mon || '')) { this.api.dispose(); this.api = null; this.tryBoot(); } }
  componentWillUnmount() { clearTimeout(this.wt); if (this.api) this.api.dispose(); this.api = null; }
  tryBoot() {
    clearTimeout(this.wt);
    if (this.api || !this.stage) return;
    if (typeof window.THREE === 'undefined') { this.wt = setTimeout(() => this.tryBoot(), 120); return; }
    const team = this.teamIx();
    this.bootTeam = team + (this.props.mon || '');
    try {
      this.api = this.bootSea(this.stage, { ex: 'boss', bossOpen: true, team, mon: 'anchor', ui: () => {}, flash: () => this.flashEl, done: (v) => { if (!this.state || this.state.done !== v || !this.state.ready) this.setState({ done: v, ready: true }); } });
      if (!this.state || !this.state.ready) this.setState({ ready: true });
    } catch (err) { this.setState({ ready: true, err: String(err) }); }
  }
  bootSea(stage, OPT) {
    const THREE = window.THREE;
    const T = THREE;
    // ---------- 色（48 色。この中にない色は出さない）
    const TEAM = [ // 明るい・中・暗い・海（明）・海（暗）
     ['#FF5068','#C8304A','#8E2238','#45142E','#2A0C22'], ['#EAF0FF','#C6CEDF','#6E7896','#2E3552','#1C2238'], ['#FFD84A','#C9952E','#8A6A1C','#3A2E1A','#241C12'],
     ['#4F8BFF','#3460C0','#24407A','#142C66','#0C1C45'], ['#3DF29A','#22B070','#1A7A52','#0E3A3A','#0A2628'], ['#C77DFF','#7A44B0','#3A1F5C','#2A1648','#1A0E30']];
    const PAL = [...new Set(['#02050F','#050B1E','#0A1530','#0F1F45','#16305E','#1E4A7A','#2A6E9A','#3FA7C9','#7FE3F0','#00E5FF',
     '#3A0F2A','#6E1430','#B01E36','#E8364A','#FF5A3C','#FF8A3A','#FFC15A','#FFE9A8',
     '#4A5373','#98A2BC','#EEF2FA','#2A1A16','#4A2E22','#6E4630','#9A6A44','#FFFFFF', ...TEAM.flat()])];
    while (PAL.length < 64) PAL.push(PAL[0]);
    const W3 = (q, r) => [43.30127 * (q + r / 2), 37.5 * r];
    const R = 25, INR = 21.6506;

    // ---------- 見本の盤面（半径 4 の 61 マス）
    const cells = new Map(); const K = (q, r) => q + ',' + r;
    for (let q = -4; q <= 4; q++) for (let r = -4; r <= 4; r++) if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= 4) cells.set(K(q, r), { q, r, own: -1, kind: '', ch: 0, def: 0 });
    const own = (t, list) => list.forEach(([q, r]) => { const c = cells.get(K(q, r)); if (c) c.own = t; });
    own(0, [[-2,1],[-1,1],[-2,2],[-3,2],[-3,1],[-2,0],[-1,0],[0,0],[0,1],[-1,2],[-3,3],[-2,3],[-4,3],[-4,2]]);
    own(3, [[3,-1],[2,-1],[2,0],[3,0],[4,-1],[4,-2],[3,-2],[2,1],[1,1],[4,-3]]);
    own(4, [[-4,0],[-4,1],[-3,0],[-4,4]]);
    const kind = (q, r, k) => { cells.get(K(q, r)).kind = k; };
    kind(-2, 1, 'hq'); kind(0, 0, 'fort'); kind(-3, 3, 'toride'); kind(3, -1, 'hq2'); kind(2, 1, 'toride'); kind(0, -3, 'boss'); kind(2, 2, 'rock'); kind(-3, -1, 'rock'); kind(1, -4, 'rock');
    [[-1,-1],[0,-1],[1,0],[1,1]].forEach(([q, r]) => { cells.get(K(q, r)).ch = 1; });
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    cells.forEach((c) => { if (c.own >= 0) c.def = c.kind === 'hq' || c.kind === 'hq2' ? 1000 : c.kind === 'fort' ? 860 : Math.round(rnd() * 900); });
    const DIRS = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
    // 盤面の見本に「挑戦」の例を足す（M01）: ボスの例では渦の隣の海を自軍に。挑めるマス = 自軍の隣（中立・敵）
    if (OPT.bossOpen) DIRS.forEach(([dq, dr]) => { const n = cells.get(K(dq, -3 + dr)); if (n && !n.kind) { n.own = OPT.team; if (!n.def) n.def = Math.round(600 + rnd() * 300); } });
    if (OPT.ex === 'enemy') [[1, 0], [1, 2]].forEach(([q, r]) => { const n = cells.get(K(q, r)); n.own = 0; n.def = q === 1 && r === 0 ? 712 : 655; });   // 例: 青嵐のマス (1,1) を挟撃・魚鱗で攻める形
    cells.forEach((c) => { c.ch = 0; });
    cells.forEach((c) => { if (c.own === 0 || ['rock', 'boss', 'hq', 'hq2', 'fort'].includes(c.kind)) return; if (DIRS.some(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return n && n.own === 0; })) c.ch = 1; });
    { const bc = cells.get(K(0, -3)); bc.ch = 0 && DIRS.every(([dq, dr]) => { const n = cells.get(K(dq, -3 + dr)); return !n || n.kind === 'rock' || n.own === 0; }) ? 1 : 0; }

    // ---------- 形を作る道具（色つき・平らな面）
    const M4 = (x, y, z, ry, rx, rz, s, sy, sz) => new T.Matrix4().compose(new T.Vector3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new T.Vector3(s == null ? 1 : s, sy == null ? (s == null ? 1 : s) : sy, sz == null ? (s == null ? 1 : s) : sz));
    class B {
      constructor() { this.p = []; this.c = []; }
      add(g, col, m) { const gg = g.index ? g.toNonIndexed() : g; if (m) gg.applyMatrix4(m); const a = gg.attributes.position.array, c = new T.Color(col); for (let i = 0; i < a.length; i += 3) { this.p.push(a[i], a[i + 1], a[i + 2]); this.c.push(c.r, c.g, c.b); } return this; }
      mesh() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, LAMB); m.castShadow = m.receiveShadow = true; return m; }
    }
    const box = (w, h, d) => new T.BoxGeometry(w, h, d).translate(0, h / 2, 0);
    const cyl = (rt, rb, h, seg) => new T.CylinderGeometry(rt, rb, h, seg || 6).translate(0, h / 2, 0);
    const cone = (r, h, seg) => new T.ConeGeometry(r, h, seg || 4).translate(0, h / 2, 0);
    const LAMB = new T.MeshLambertMaterial({ vertexColors: true });
    const glow = (col) => new T.MeshBasicMaterial({ color: col });

    // 天守（本陣の主塔。s = 大きさ）
    function keep(b, x, y, z, s, t) {
      const tc = TEAM[t];
      b.add(cyl(11 * s, 14.5 * s, 7 * s, 4), '#98A2BC', M4(x, y, z, Math.PI / 4));            // 石垣
      b.add(cyl(14.6 * s, 14.9 * s, 1.2 * s, 4), '#6E7896', M4(x, y, z, Math.PI / 4));
      let yy = y + 7 * s; const tiers = [[17, 8, 14], [12.5, 6.5, 10.5], [8.5, 5.5, 7]];
      tiers.forEach(([w, h, d], i) => {
        b.add(box(w * s, h * s, d * s), '#EEF2FA', M4(x, yy, z));
        for (let k = -1; k <= 1; k += 2) { b.add(box(1.6 * s, 2.2 * s, 0.4 * s), '#1C2238', M4(x + k * w * s * 0.24, yy + h * s * 0.45, z + d * s / 2)); b.add(box(0.4 * s, 2.2 * s, 1.6 * s), '#1C2238', M4(x + w * s / 2, yy + h * s * 0.45, z + k * d * s * 0.24)); }
        yy += h * s;
        const rw = Math.hypot(w + 5, d + 5) / 2 * s, rh = (i === 2 ? 6 : 4.2) * s;
        b.add(cyl(i === 2 ? 0.8 * s : rw * 0.45, rw, rh, 4), '#2E3552', M4(x, yy - 0.6 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
        b.add(cyl(rw * 1.02, rw * 1.02, 0.7 * s, 4), '#4A5373', M4(x, yy - 0.9 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
        if (i === 0) for (let k = -1; k <= 1; k += 2) b.add(box(2.6 * s, 5 * s, 0.4 * s), tc[0], M4(x + k * 4.5 * s, yy - 6.4 * s, z + d * s / 2 + 0.3 * s)); // 垂れ幕（チームの色はここだけ）
        if (i < 2) yy += 2.2 * s;
        else { b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x - 2.6 * s, yy + 4 * s, z)); b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x + 2.6 * s, yy + 4 * s, z)); }
      });
      return yy;
    }
    function flag(b, x, y, z, h, t) {
      b.add(cyl(0.45, 0.45, h, 5), '#C6CEDF', M4(x, y, z));
      b.add(box(7, 4.4, 0.5), TEAM[t][0], M4(x + 3.7, y + h - 4.8, z));
      b.add(box(7, 1.2, 0.55), TEAM[t][1], M4(x + 3.7, y + h - 4.8, z));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + h + 0.4, z));
    }
    // 本陣の船着き場（石の台・階段・係船柱）
    function dock(b, x, z, t) {
      b.add(cyl(21.8, 23, 4, 6), '#2E3552', M4(x, -3, z));             // 濡れた石
      b.add(cyl(20.6, 21.8, 5.5, 6), '#6E7896', M4(x, 1, z));
      b.add(new T.CircleGeometry(20.6, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 6.52, z));
      for (let k = 0; k < 3; k++) b.add(box(10, 1.8, 3), k % 2 ? '#6E7896' : '#4A5373', M4(x, 4.7 - k * 1.8, z + 19 + k * 2.6));
      for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i + 30) * Math.PI / 180; b.add(cyl(1.1, 1.3, 2.4, 6), '#1C2238', M4(x + Math.cos(a) * 16.5, 6.5, z + Math.sin(a) * 16.5)); }
      flag(b, x - 15.5, 6.5, z + 6, 20, t);
    }
    function lighthouse(b, x, z, t) {
      for (let i = 0; i < 5; i++) { const a = i * 1.3, rr = 9 + (i % 2) * 3; b.add(new T.DodecahedronGeometry(5 + (i % 3), 0), i % 2 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, 5.5, z + Math.sin(a) * rr, a, a * 0.7, 0, 1, 0.8, 1)); }
      b.add(cyl(9.5, 12, 9, 8), '#98A2BC', M4(x, 6.4, z));
      const tc = TEAM[t]; let y = 15.4;
      const seg = [[8, 7.2, 9, '#EEF2FA'], [7.2, 6.6, 3, tc[0]], [6.6, 5.8, 9, '#EEF2FA'], [5.8, 5.4, 3, '#C6CEDF']];
      seg.forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 8), col, M4(x, y, z)); y += h; });
      b.add(cyl(8, 8, 1.2, 8), '#1C2238', M4(x, y, z)); y += 1.2;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.add(box(0.5, 2.6, 0.5), '#1C2238', M4(x + Math.cos(a) * 7.6, y, z + Math.sin(a) * 7.6)); }
      b.add(cyl(4.6, 4.6, 0.8, 8), '#2E3552', M4(x, y + 6.2, z));
      b.add(cone(5.4, 4, 8), '#2E3552', M4(x, y + 7, z));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + 11.4, z));
      flag(b, x + 13, 9, z - 4, 18, t);
      return y;
    }
    function fort(b, x, z, t) {
      const tc = TEAM[t], rr = 17.5;
      for (let i = 0; i < 6; i++) {
        const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180;
        const x0 = Math.cos(a0) * rr, z0 = Math.sin(a0) * rr, x1 = Math.cos(a1) * rr, z1 = Math.sin(a1) * rr;
        const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, ry = -Math.atan2(z1 - z0, x1 - x0), len = Math.hypot(x1 - x0, z1 - z0);
        b.add(box(len, 4, 4.4), '#2E3552', M4(x + mx, -3, z + mz, ry));
        b.add(box(len, 10, 3.6), '#6E7896', M4(x + mx, 1, z + mz, ry));
        for (let k = 0; k < 4; k++) b.add(box(2.2, 2, 3.7), '#98A2BC', M4(x + mx + Math.cos(ry) * (k - 1.5) * len / 4.6, 11, z + mz - Math.sin(ry) * (k - 1.5) * len / 4.6, ry));
        if (i === 1 || i === 4) b.add(box(4.5, 6.5, 0.4), tc[0], M4(x + mx * 1.12, 3.2, z + mz * 1.12, ry));
        if (i === 0 || i === 2 || i === 3 || i === 5) b.add(cyl(0.9, 0.9, 4.5, 6), '#1C2238', M4(x + mx * 1.06, 8.2, z + mz * 1.06, ry, Math.PI / 2));
        b.add(cyl(4.6, 5.4, 14.5, 8), '#98A2BC', M4(x + x0, -2, z + z0));
        b.add(cyl(5.2, 5.2, 1.4, 8), '#6E7896', M4(x + x0, 12.5, z + z0));
        for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; b.add(box(1.8, 1.8, 1.8), '#C6CEDF', M4(x + x0 + Math.cos(a) * 4.4, 13.9, z + z0 + Math.sin(a) * 4.4, -a)); }
      }
      b.add(new T.CircleGeometry(16, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#4A5373', M4(x, 8.8, z));
      keep(b, x, 8.8, z, 0.5, t);
      flag(b, x + 2, 23, z, 12, t);
    }
    function toride(b, x, z, t) {
      const tc = TEAM[t];
      for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A2E22', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
      for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#9A6A44' : '#6E4630', M4(x + k * 3.3, 6, z));
      for (let i = 0; i < 6; i++) {
        if (i === 1) continue; const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13.2;
        for (let k = 0; k < 5; k++) { const f = (k + 0.5) / 5, px = Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, pz = Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f;
          b.add(cyl(0.9, 1, 4.6 + (k % 2), 5), '#6E4630', M4(x + px, 7.6, z + pz)); b.add(cone(0.95, 1.6, 5), '#9A6A44', M4(x + px, 12.2 + (k % 2), z + pz)); }
      }
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; b.add(box(1, 12, 1), '#4A2E22', M4(x - 2 + Math.cos(a) * 4, 7.6, z - 2 + Math.sin(a) * 4)); }
      b.add(box(9, 1.2, 9), '#9A6A44', M4(x - 2, 19.6, z - 2));
      for (let k = -1; k <= 1; k += 2) { b.add(box(9, 2.2, 0.6), '#6E4630', M4(x - 2, 20.8, z - 2 + k * 4.2)); b.add(box(0.6, 2.2, 9), '#6E4630', M4(x - 2 + k * 4.2, 20.8, z - 2)); }
      b.add(cyl(0.6, 7.6, 4.6, 4), '#4A2E22', M4(x - 2, 23, z - 2, Math.PI / 4));
      b.add(box(5, 3, 0.4), tc[0], M4(x - 2, 15.5, z + 2.8));
      flag(b, x + 7, 7.6, z + 6, 15, t);
    }
    // 2 点をつなぐ棒（柱・筋かい・クレーン）
    function beam(b, x0, y0, z0, x1, y1, z1, r, col, seg) {
      const d = new T.Vector3(x1 - x0, y1 - y0, z1 - z0), L = d.length();
      const g = new T.CylinderGeometry(r, r, L, seg || 4).translate(0, L / 2, 0);
      const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      b.add(g, col, new T.Matrix4().compose(new T.Vector3(x0, y0, z0), q, new T.Vector3(1, 1, 1)));
    }
    const GLOWS = []; // 灯（光る部分）: [x, y, z, 半径, 高さ]
    const BEAMS = []; // 回る光の帯: [x, y, z, 長さ]
    const gable = (w, h, d) => new T.CylinderGeometry(h, h, w, 3).rotateZ(Math.PI / 2).rotateX(Math.PI / 2 * 0).translate(0, h / 2, 0).scale(1, 1, d / (h * 1.732));
    // 本陣 = 港（石の岸壁・防波堤と小さな港の灯・倉庫・クレーン・停泊する船）
    function port(b, x, z, t, rot) {
      const ca = Math.cos(rot || 0), sa = Math.sin(rot || 0), tc = TEAM[t];
      const P = (lx, ly, lz, ry, rx, rz, s1, s2, s3) => M4(x + lx * ca + lz * sa, ly, z - lx * sa + lz * ca, (ry || 0) + (rot || 0), rx, rz, s1, s2, s3);
      const quay = (lx, lz, w, d) => { b.add(box(w + 0.8, 3.4, d + 0.8), '#2E3552', P(lx, -3, lz)); b.add(box(w, 6.6, d), '#6E7896', P(lx, -2.6, lz)); b.add(box(w - 0.6, 0.3, d - 0.6), '#98A2BC', P(lx, 4, lz)); };
      quay(0, -10.5, 38, 11);            // 奥の岸壁
      quay(-15.5, 3, 7, 18);             // 左の突堤
      quay(15.5, 0, 6, 13);              // 右の防波堤
      b.add(box(5, 5.6, 6), '#4A5373', P(14, -2.6, 9, -0.5)); b.add(box(4.6, 0.3, 5.6), '#98A2BC', P(14, 3, 9, -0.5));
      // 防波堤の先の港の灯（紅白）
      b.add(cyl(1.7, 2.1, 3, 8), '#EEF2FA', P(13.5, 3.3, 10)); b.add(cyl(1.6, 1.7, 2.2, 8), '#E8364A', P(13.5, 6.3, 10)); b.add(cyl(1.5, 1.6, 2, 8), '#EEF2FA', P(13.5, 8.5, 10));
      b.add(cone(2, 1.6, 8), '#2E3552', P(13.5, 12, 10));
      { const m = P(13.5, 0, 10); const v = new T.Vector3().setFromMatrixPosition(m); GLOWS.push([v.x, 11.2, v.z, 1.3, 1.6]); }
      // 階段（左の突堤の内側）
      for (let k = 0; k < 3; k++) b.add(box(2.4, 1.4, 5), k % 2 ? '#6E7896' : '#4A5373', P(-10.8 - k * 0.1 + k * 2.2 * 0, 2.6 - k * 1.4, 6 + 0));
      // 倉庫（白壁・切妻屋根・扉）
      b.add(box(15, 6.5, 7.5), '#C6CEDF', P(-5, 4, -11.5)); b.add(box(15.6, 0.8, 8.1), '#98A2BC', P(-5, 10.5, -11.5));
      b.add(new T.CylinderGeometry(4.6, 4.6, 16.4, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', P(-5, 13.1, -11.5, 0, 0, 0, 1, 0.75, 1));
      for (let k = -1; k <= 1; k++) b.add(box(2.6, 3.8, 0.4), '#2A1A16', P(-5 + k * 4.6, 4, -7.6));
      // クレーン（木の柱と腕・つり荷）
      b.add(box(3.4, 1.6, 3.4), '#4A2E22', P(9, 4, -10));
      { const a = P(9, 5.6, -10), c = P(9, 17, -10), e = P(6, 15, 2), v0 = new T.Vector3().setFromMatrixPosition(a), v1 = new T.Vector3().setFromMatrixPosition(c), v2 = new T.Vector3().setFromMatrixPosition(e);
        beam(b, v0.x, 5.6, v0.z, v1.x, 17, v1.z, 0.8, '#6E4630'); beam(b, v1.x, 16, v1.z, v2.x, 15, v2.z, 0.6, '#9A6A44'); beam(b, v2.x, 9, v2.z, v2.x, 15, v2.z, 0.15, '#1C2238');
        b.add(box(2.6, 2.2, 2.6), '#9A6A44', M4(v2.x, 6.8, v2.z)); }
      // 荷（木箱と樽）・係船柱
      [[-14, -7], [-12, -8.5], [-13.5, -9.5]].forEach(([lx, lz], i) => b.add(box(2.4, 2.4 - i * 0.4, 2.4), i % 2 ? '#6E4630' : '#9A6A44', P(lx, 4, lz, i * 0.4)));
      [[-12.5, -2], [-12.5, 6], [-12.5, 11], [12.8, -4], [12.8, 3], [6, -5.4], [-4, -5.4]].forEach(([lx, lz]) => b.add(cyl(0.8, 1, 1.8, 6), '#1C2238', P(lx, 4, lz)));
      // 停泊する船（帆にチームの帯）
      const sx = 1, sz = 3;
      b.add(box(6.4, 3.6, 14), '#4A2E22', P(sx, -2.2, sz)); b.add(box(6.8, 1, 14.4), '#6E4630', P(sx, 1.2, sz));
      b.add(new T.CylinderGeometry(0.2, 3.4, 6, 4).rotateY(Math.PI / 4).rotateX(Math.PI / 2), '#4A2E22', P(sx, 0.4, sz + 9.5, 0, 0, 0, 1, 0.55, 1));
      b.add(box(5.6, 0.3, 13.4), '#9A6A44', P(sx, 2, sz)); b.add(box(4, 2.6, 3.6), '#6E4630', P(sx, 2.2, sz - 4.6));
      b.add(cyl(0.35, 0.45, 15, 5), '#4A2E22', P(sx, 2, sz + 1));
      b.add(box(9, 6.6, 0.35), '#EEF2FA', P(sx, 6.2, sz + 1.3)); b.add(box(9.1, 1.5, 0.4), tc[0], P(sx, 9.2, sz + 1.3));
      b.add(box(2.6, 1.6, 0.3), tc[0], P(sx + 1.3, 15.6, sz + 1));
      b.add(box(3, 1.2, 6), '#6E4630', P(-8, -0.6, 11)); // 小舟
      // 本陣の大きな旗
      { const v = new T.Vector3().setFromMatrixPosition(P(-17, 0, -12)); flag(b, v.x, 4, v.z, 24, t); }
    }
    // 要塞 = 海から立つ大きな石の灯台（石の台座・胸壁・大砲・灯台守の家・回る光）
    function lightFort(b, x, z, t) {
      const tc = TEAM[t];
      b.add(cyl(17.5, 19, 4, 12), '#2E3552', M4(x, -3, z));
      b.add(cyl(16, 17.5, 8, 12), '#6E7896', M4(x, 1, z));
      b.add(new T.CircleGeometry(15.8, 12).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 9.02, z));
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; if (i % 2) b.add(box(2.6, 2.2, 1.6), '#98A2BC', M4(x + Math.cos(a) * 15.6, 9, z + Math.sin(a) * 15.6, -a + Math.PI / 2)); }
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 8; b.add(new T.CylinderGeometry(0.8, 1, 5, 6).rotateZ(Math.PI / 2), '#1C2238', M4(x + Math.cos(a) * 15.2, 10.2, z + Math.sin(a) * 15.2, -a)); }
      for (let k = 0; k < 2; k++) { const a = k ? 2.2 : 0.9; b.add(box(3.6, 5.4, 0.4), tc[0], M4(x + Math.cos(a) * 17.2, 2.6, z + Math.sin(a) * 17.2, -a + Math.PI / 2)); }
      // 灯台守の家
      b.add(box(8, 4.6, 6.4), '#C6CEDF', M4(x - 7.5, 9, z + 5)); b.add(new T.CylinderGeometry(3.6, 3.6, 8.6, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', M4(x - 7.5, 15.3, z + 5, 0, 0, 0, 1, 0.65, 1));
      b.add(box(1.8, 2.8, 0.3), '#2A1A16', M4(x - 7.5, 9, z + 8.3));
      // 塔（白と石の段・チームの帯）
      const tx = x + 2.5, tz = z - 2.5; let y = 9;
      [[7.4, 6.8, 10, '#EEF2FA'], [6.8, 6.5, 2.6, tc[0]], [6.5, 5.8, 10, '#EEF2FA'], [5.8, 5.6, 2, '#98A2BC']].forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 10), col, M4(tx, y, tz)); y += h; });
      for (let k = 0; k < 3; k++) b.add(box(1.3, 2, 0.4), '#1C2238', M4(tx, 12 + k * 7, tz + 7 - k * 0.6));
      b.add(cyl(7.2, 7.2, 1.2, 10), '#1C2238', M4(tx, y, tz)); y += 1.2;
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; b.add(box(0.45, 2.2, 0.45), '#1C2238', M4(tx + Math.cos(a) * 6.8, y, tz + Math.sin(a) * 6.8)); }
      GLOWS.push([tx, y + 2.6, tz, 3.8, 5.2]); BEAMS.push([tx, y + 2.6, tz, 90]);
      b.add(cyl(4.6, 4.6, 0.8, 10), '#2E3552', M4(tx, y + 5.2, tz)); b.add(cone(5, 3.8, 10), '#2E3552', M4(tx, y + 6, tz));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(tx, y + 10.2, tz));
      flag(b, x + 11, 9, z + 8, 12, t);
      return y + 11;
    }
    // 砦 = 杭の上の小さな灯台（板の台・低い柵・木組みの灯台）
    function lightToride(b, x, z, t) {   // 12-12 先生: 配色は基本グレーと自チームの色（コマと同じ）
      const tc = TEAM[t];
      for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A5373', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
      for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#98A2BC' : '#6E7896', M4(x + k * 3.3, 6, z));
      for (const i of [0, 3, 4]) { const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13;
        for (let k = 0; k < 4; k++) { const f = (k + 0.5) / 4; b.add(cyl(0.8, 0.9, 3.4, 5), '#6E7896', M4(x + Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, 7.6, z + Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f)); } }
      // 灯台の骨組み（4 本脚・筋かい）
      const cx = x - 1.5, cz = z - 1.5, H = 17, y0 = 7.6, R0 = 5.4, R1 = 2.4;
      const leg = (i, h) => { const a = Math.PI / 4 + i * Math.PI / 2, r = R0 + (R1 - R0) * h / H; return [cx + Math.cos(a) * r, y0 + h, cz + Math.sin(a) * r]; };
      for (let i = 0; i < 4; i++) { const [a0, b0, c0] = leg(i, 0), [a1, b1, c1] = leg(i, H); beam(b, a0, b0, c0, a1, b1, c1, 0.7, '#6E7896');
        const [p0, q0, r0] = leg(i, 1.5), [p1, q1, r1] = leg((i + 1) % 4, 9), [p2, q2, r2] = leg((i + 1) % 4, 1.5), [p3, q3, r3] = leg(i, 9);
        beam(b, p0, q0, r0, p1, q1, r1, 0.35, '#98A2BC'); beam(b, p2, q2, r2, p3, q3, r3, 0.35, '#98A2BC'); }
      b.add(box(6.6, 1, 6.6), '#C6CEDF', M4(cx, y0 + H, cz));
      b.add(box(5.8, 1.4, 0.4), tc[1], M4(cx, y0 + H - 1.4, cz + 3.4));
      GLOWS.push([cx, y0 + H + 2.2, cz, 1.9, 2.6, tc[0]]);   // 灯 = 自チームの色に光る
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; b.add(box(0.5, 2.8, 0.5), '#4A5373', M4(cx + Math.cos(a) * 2.6, y0 + H + 1, cz + Math.sin(a) * 2.6)); }
      b.add(cone(4.4, 2.8, 4), tc[1], M4(cx, y0 + H + 3.8, cz, Math.PI / 4));
      flag(b, x + 8, 7.6, z + 5, 14, t);
      return y0 + H + 7;
    }
    // 西洋の城（本陣の型。石の主塔・角の丸い塔 4 本と尖り屋根・門）
    function euroCastle(b, x, y, z, t) {
      const tc = TEAM[t];
      b.add(box(18, 9, 18), '#98A2BC', M4(x, y, z));
      for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const a = i * Math.PI / 2, f = (k - 1.5) * 4.2; b.add(box(2, 2, 1.6), '#C6CEDF', M4(x + Math.cos(a) * 8.6 - Math.sin(a) * f, y + 9, z + Math.sin(a) * 8.6 + Math.cos(a) * f, -a + Math.PI / 2)); }
      b.add(box(10, 14, 10), '#C6CEDF', M4(x - 1, y + 9, z - 1));
      for (let k = 0; k < 3; k++) { b.add(box(1.4, 2.4, 0.4), '#1C2238', M4(x - 4 + k * 3, y + 17, z + 4.1)); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; b.add(box(1.8, 1.8, 1.8), '#EEF2FA', M4(x - 1 + Math.cos(a) * 5, y + 23, z - 1 + Math.sin(a) * 5, -a)); }
      b.add(cone(5.8, 7, 8), '#2E3552', M4(x - 1, y + 24.8, z - 1));
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, px = x + Math.cos(a) * 11.5, pz = z + Math.sin(a) * 11.5;
        b.add(cyl(3.4, 3.8, 15, 8), '#C6CEDF', M4(px, y, pz)); b.add(cyl(4, 4, 1, 8), '#98A2BC', M4(px, y + 15, pz)); b.add(cone(4.4, 6.5, 8), '#2E3552', M4(px, y + 16, pz));
        b.add(box(0.9, 1.8, 0.3), '#1C2238', M4(px + Math.cos(a) * 3.6, y + 10, pz + Math.sin(a) * 3.6, -a + Math.PI / 2)); }
      b.add(box(5, 6.4, 0.6), '#2A1A16', M4(x, y, z + 9)); b.add(cyl(2.5, 2.5, 0.6, 8, ).rotateX(Math.PI / 2), '#2A1A16', M4(x, y + 6.4, z + 9.3));
      for (let k = -1; k <= 1; k += 2) b.add(box(2.6, 5.4, 0.4), tc[0], M4(x + k * 5.5, y + 2.5, z + 9.2));
      flag(b, x - 1, y + 31.8, z - 1, 8, t);
      return y + 40;
    }
    function rocks(b, x, z, seed) {
      sd = seed; for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, rr = i ? 5 + rnd() * 10 : 0, h = i ? 0.6 + rnd() * 0.8 : 1.6, s = i ? 3 + rnd() * 4 : 7.5;
        const g = new T.DodecahedronGeometry(s, 0); b.add(g, rnd() > 0.5 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, -1, z + Math.sin(a) * rr, rnd() * 6, rnd() * 0.6, rnd() * 0.6, 1, h * 1.4, 1)); }
    }

    // ---------- three.js の準備
    const renderer = new T.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(3, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.BasicShadowMap;
    stage.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', touchAction: 'none' });
    const scene = new T.Scene(); scene.background = new T.Color('#050B1E'); scene.fog = new T.Fog('#0A1530', 900, 2600);
    const camera = new T.PerspectiveCamera(30, 1, 10, 6000);
    const SUN = new T.Vector3(-0.42, 0.34, -0.84).normalize(); // 夜明けの方角（空の紅・光の道）
    const KEY = new T.Vector3(-0.5, 0.78, 0.38).normalize();
    scene.add(new T.HemisphereLight('#8EA4DA', '#241A3A', 0.62));
    const rim = new T.DirectionalLight('#FF6A4A', 0.55); rim.position.copy(SUN).multiplyScalar(400); scene.add(rim);
    const sun = new T.DirectionalLight('#FFE6D0', 0.72); sun.position.copy(KEY).multiplyScalar(400); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 10, far: 1200 }); sun.shadow.bias = -0.0015; scene.add(sun); scene.add(sun.target);

    // 空（紅の残光は太陽の向きに・横縞で切る）
    const sky = new T.Mesh(new T.SphereGeometry(4000, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
      uniforms: { sun: { value: SUN } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vD; uniform vec3 sun;
      void main(){ float h = vD.y; vec2 a = normalize(vD.xz), s = normalize(sun.xz); float az = max(dot(a,s),0.);
        vec3 c = mix(vec3(.04,.08,.19), vec3(.008,.02,.06), smoothstep(0.,.5,h));
        float g = pow(az, 18.) * exp(-max(h,0.)*16.); c = mix(c, vec3(.69,.12,.21), clamp(g*1.4,0.,1.)); c = mix(c, vec3(1.,.35,.24), clamp(g*g*1.3,0.,1.));
        float st = step(.5, fract(h*90.)); c = mix(c, vec3(.43,.08,.19), g*.5*st*step(.01,h));
        if (h < 0.) c = vec3(.02,.04,.12);
        gl_FragColor = vec4(c,1.); }` }));
    sky.renderOrder = -1; scene.add(sky);

    // ---------- 海（平らな水面。マス・持ち主・波・きらめき・泡・渦はここで描く）
    const OWN_D = new Uint8Array(32 * 32 * 4);
    const ownTex = (() => { const N = 32, d = OWN_D; cells.forEach((c) => { const i = ((c.r + 16) * N + (c.q + 16)) * 4; d[i] = c.own + 1; d[i + 1] = c.ch; d[i + 2] = c.kind === 'rock' ? 1 : 0; d[i + 3] = 255; });
      const t = new T.DataTexture(d, N, N, T.RGBAFormat); t.magFilter = t.minFilter = T.NearestFilter; t.needsUpdate = true; return t; })();
    const FOAM = []; const foamAt = (q, r, rad) => { const [x, z] = W3(q, r); FOAM.push(new T.Vector4(x, z, rad, 0)); };
    foamAt(-2, 1, 22.6); foamAt(3, -1, 22.6); foamAt(0, 0, 18.6); foamAt(2, 2, 13); foamAt(-3, -1, 13); foamAt(1, -4, 13);
    [[-3, 3], [2, 1]].forEach(([q, r]) => { const [x, z] = W3(q, r); for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; FOAM.push(new T.Vector4(x + Math.cos(a) * rr, z + Math.sin(a) * rr, 1.6, 1)); } });
    while (FOAM.length < 32) FOAM.push(new T.Vector4(0, 0, -99, 0));
    while (FOAM.length < 24) FOAM.push(new T.Vector4(0, 0, -99, 0));
    const bossXZ = W3(0, -3);
    const U = { uBd: { value: 2 }, uT: { value: 0 }, uOwn: { value: ownTex }, uSun: { value: SUN }, uFoam: { value: FOAM }, uBoss: { value: new T.Vector4(bossXZ[0], bossXZ[1], 23, 1) }, uHole: { value: new T.Vector4(0, 0, 0, 0) },
      uTeamA: { value: TEAM.map((t) => new T.Color(t[0])) }, uTeamM: { value: TEAM.map((t) => new T.Color(t[2])) }, uTeamS: { value: TEAM.map((t) => new T.Color(t[3])) }, uTeamD: { value: TEAM.map((t) => new T.Color(t[4])) } };
    const waterMat = new T.MeshLambertMaterial({ color: '#0A1530' });
    waterMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
    varying vec3 vW; uniform float uT; uniform sampler2D uOwn; uniform vec3 uSun; uniform vec4 uFoam[32]; uniform vec4 uBoss; uniform vec4 uHole; uniform float uBd; uniform vec3 uTeamA[6]; uniform vec3 uTeamM[6]; uniform vec3 uTeamS[6]; uniform vec3 uTeamD[6];
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
    vec2 hround(vec2 a){ vec3 c=vec3(a.x,-a.x-a.y,a.y), rc=floor(c+.5), d=abs(rc-c); if(d.x>d.y&&d.x>d.z) rc.x=-rc.y-rc.z; else if(d.y>d.z) rc.y=-rc.x-rc.z; else rc.z=-rc.x-rc.y; return vec2(rc.x,rc.z); }
    vec4 cellAt(vec2 h){ vec2 uv=(h+16.5)/32.; if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) return vec4(0.); return texture2D(uOwn, uv)*255.; }
    vec3 wCol; vec3 wGlint;`).replace('vec4 diffuseColor = vec4( diffuse, opacity );', `vec4 diffuseColor = vec4( diffuse, opacity );
    { vec2 p = vW.xz; float t = uT; if (length(p - uHole.xy) < uHole.z) discard;
      vec2 hf = vec2((0.57735*p.x - p.y/3.)/25., (2./3.*p.y)/25.); vec2 h = hround(hf);
      vec2 cc = vec2(43.30127*(h.x+h.y/2.), 37.5*h.y), l = p - cc;
      float a0 = l.x, a1 = dot(l, vec2(.5,.8660254)), a2 = dot(l, vec2(-.5,.8660254));
      float m = max(abs(a0), max(abs(a1), abs(a2))); float ed = 21.6506 - m;
      vec2 nd = abs(a0)>=m-1e-4 ? vec2(sign(a0),0.) : abs(a1)>=m-1e-4 ? vec2(0.,sign(a1)) : vec2(-sign(a2), sign(a2));
      vec4 me = cellAt(h), nb = cellAt(h + nd);
      float fw = max(fwidth(ed), .02);
      float inB = step(254., me.a);
      float dist = length(cameraPosition - vW);
      // 水の地色: ゆっくり動く濃淡を 3 段に（床に見せない）
      float sw = n2(p*.011 + vec2(t*.02, -t*.015)) * .6 + n2(p*.045 - vec2(t*.05, 0.)) * .4;
      int ow = int(me.r + .5) - 1;
      vec3 tA = vec3(0.), tM = vec3(0.), tS = vec3(0.), tD = vec3(0.);
      for (int i = 0; i < 6; i++) if (i == ow) { tA = uTeamA[i]; tM = uTeamM[i]; tS = uTeamS[i]; tD = uTeamD[i]; }
      vec3 c = sw < .42 ? vec3(.020,.043,.118) : sw < .7 ? vec3(.039,.082,.188) : vec3(.059,.122,.271);
      if (ow >= 0) c = sw < .64 ? tD : tS;
      if (inB < .5) c = sw < .62 ? vec3(.020,.043,.118) : vec3(.039,.082,.188);
      // 波頭: 1 ドットの細い横線が切れ切れに流れる
      float fz = max(fwidth(p.y), .05), ln = p.y / 8.;
      float lane = floor(ln), ly = (fract(ln) - .5) * 8.;
      float ph = h21(vec2(lane, 3.));
      float segx = fract(p.x / 46. + ph * 9. + t * (.035 + ph * .05) + sin(lane * .9 + t * .5) * .08);
      float wmask = (1. - step(fz * .9, abs(ly - sin(p.x*.05 + lane)*1.2))) * step(.74, segx) * step(.35, n2(vec2(p.x*.02 - t*.1, lane*1.3)));
      vec3 crest = ow >= 0 ? tM : (n2(vec2(lane, p.x*.01)) > .5 ? vec3(.118,.29,.478) : vec3(.165,.431,.604));
      c = mix(c, crest, wmask * (1. - step(1300., dist)));
      // マスの線: 1 ドット幅。持ち主の変わる辺はチームの色で太く
      int no = int(nb.r + .5) - 1;
      if (inB > .5) {
        float edgeL = 1. - step(fw*1.05, ed);
        vec3 lc = ow >= 0 ? (no == ow ? tS : tM) : vec3(.059,.122,.271);
        float fade = 1. - step(1500., dist);
        c = mix(c, lc, edgeL * fade);
        if (ow >= 0 && no != ow) {
          if (uBd < 1.5) c = mix(c, tA, (1. - step(fw*2.1, ed)) * fade);
          else if (uBd < 2.5) c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade);
          else if (uBd < 3.5) { float along = dot(l, vec2(-nd.y, nd.x)) + h.x*13. + h.y*29.;
            float fb = (1. - step(fw*1.7, ed)) * step(.38, n2(vec2(along*.32 - t*.9, ed*.4 + t*.3)));
            c = mix(c, tA, step(fw*1.7, ed) * (1. - step(fw*2.8, ed)) * fade);
            c = mix(c, vec3(.867,.957,1.), fb * fade); }
          else { float gl = 1. - smoothstep(0., 7., ed); c = mix(c, tM, step(.5, gl) * fade); c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade); }
        }
        // 挑めるマス: シアンの点線（流れる）
        if (me.g > .5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 - t*.35));
          float band = step(fw*2.2, ed) * (1. - step(fw*4.2, ed)); c = mix(c, vec3(0.,.898,1.), band * dsh); }
        // コマを動かせるマス（緑）・一騎打ちで取れるマス（黄）: 流れる点線
        if (me.b > 1.5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 + (me.b > 2.5 ? -t : t)*.5));
          float band = step(fw*2.2, ed) * (1. - step(fw*4.8, ed)); c = mix(c, me.b > 2.5 ? vec3(1.,.757,.353) : vec3(.239,.949,.604), band * dsh); }
      }
      // ボスの渦
      float bd = length(p - uBoss.xy);
      if (bd < uBoss.z + 6.) { float ang = atan(p.y - uBoss.y, p.x - uBoss.x);
        float sp = fract(ang/6.2832*3. + log(bd + 1.)*1.5 - t*.45);
        float inside = 1. - smoothstep(uBoss.z - 4., uBoss.z + 4., bd);
        c = mix(c, vec3(.008,.02,.059), inside * (1. - smoothstep(0., 16., bd)) * .9);
        c = mix(c, vec3(.118,.29,.478), inside * step(.82, sp) * smoothstep(3., 9., bd));
        c = mix(c, vec3(.867,.957,1.), inside * step(.94, sp) * smoothstep(12., 20., bd) * step(.4, n2(p*.3 + t)));
        c = mix(c, vec3(0.,.898,1.), step(abs(bd - uBoss.z - 2.), 1.2) * step(.5, fract(ang*3.8197 + t*.3)) * .9); }
      // 泡: 建物と岩のまわり（ちぎれた白い輪）
      float fo = 0.;
      for (int i = 0; i < 32; i++) { vec4 f = uFoam[i]; if (f.z < 0.) continue; float d = length(p - f.xy) - f.z;
        float wdt = f.w > .5 ? 1.4 : 2.2; float br = step(.5, n2(vec2(atan(p.y-f.y, p.x-f.x)*(f.w>.5?2.:7.), t*.8) + p*.06));
        fo = max(fo, (1. - step(wdt, d)) * step(-.6, d) * br);
        if (f.w < .5) { float rp = fract(t*.18 + float(i)*.37); fo = max(fo, step(abs(d - 4. - rp*10.), .7) * (1. - rp) * step(.55, n2(vec2(atan(p.y-f.y,p.x-f.x)*9., float(i))))); } }
      c = mix(c, vec3(.867,.957,1.), fo * .95);
      // 夜明けの光の道: カメラから太陽の向きにならぶ紅と橙の短い線
      vec2 vd = normalize(vW.xz - cameraPosition.xz); float al = dot(vd, normalize(uSun.xz));
      float col = smoothstep(.93, .995, al) * smoothstep(80., 420., dist);
      float dash = step(.62, fract(p.x*.06 + h21(vec2(floor(p.y/3.), 9.))*5. + t*.25)) * step(.5, h21(vec2(floor(p.y/3.), floor(t*1.5))));
      wGlint = col * dash * mix(vec3(.69,.12,.21), vec3(1.,.54,.23), smoothstep(.97,.995,al));
      // 小さなきらめき（ときどき点く白とシアンの 1 ドット）
      vec2 sg = floor(p / 7.); float sk = h21(sg); vec2 sl = (fract(p / 7.) - .5) * 7.; float on = step(.93, sk) * step(.7, fract(t*.5 + sk*13.)) * (1. - step(max(fwidth(p.x), fz) * .7, max(abs(sl.x), abs(sl.y))));
      wGlint += on * (1. - smoothstep(300., 1200., dist)) * (sk > .993 ? vec3(.9) : vec3(.3,.75,.85));
      wCol = c; }`).replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive;')
      .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', 'gl_FragColor = vec4( wCol * mix(.6, 1., getShadowMask()) + wGlint, 1. );');
    };
    waterMat.extensions = { derivatives: true };
    const water = new T.Mesh(new T.PlaneGeometry(9000, 9000, 1, 1).rotateX(-Math.PI / 2), waterMat); water.receiveShadow = true; scene.add(water);

    // ---------- 建物・岩・防材・灯浮標
    const tagPts = [];
    const tag = (name, x, y, z) => tagPts.push({ name, v: new T.Vector3(x, y, z) });
    {
      const b = new B();
      let [x, z] = W3(-2, 1); dock(b, x, z, 0); const ky = keep(b, x + 2, 6.5, z - 2, 1, 0); tag('本陣（天守）', x, ky + 10, z);
      [x, z] = W3(3, -1); dock(b, x, z, 3); const ey = euroCastle(b, x, 6.5, z, 3); tag('本陣（西洋の城）', x, ey + 2, z);
      [x, z] = W3(0, 0); const fy = lightFort(b, x, z, 0); tag('要塞（灯台）', x + 2.5, fy + 4, z - 2.5);
      [x, z] = W3(-3, 3); const ty = lightToride(b, x, z, 0); tag('砦（小さな灯台）', x - 1.5, ty + 3, z - 1.5);
      [x, z] = W3(2, 1); lightToride(b, x, z, 3);
      [x, z] = W3(2, 2); rocks(b, x, z, 11); tag('岩礁', x, 16, z);
      [x, z] = W3(-3, -1); rocks(b, x, z, 23);
      [x, z] = W3(1, -4); rocks(b, x, z, 5);
      scene.add(b.mesh());
    }
    // 境界線の形（切り替えで見せ分け）: 防材 = 丸太と浮き・ロープ = 浮きを細い綱でつなぐ
    const boomMesh = (() => { const b = new B();
      cells.forEach((c) => {
        if (c.own < 0 || c.kind) return;
        DIRS.forEach(([dq, dr], i) => {
          const n = cells.get(K(c.q + dq, c.r + dr)); if (!n || n.own === c.own || n.kind === 'rock' || n.kind === 'boss') return;
          const [cx, cz] = W3(c.q, c.r), [nx, nz] = W3(c.q + dq, c.r + dr), mx = (cx + nx) / 2, mz = (cz + nz) / 2;
          const dx = nx - cx, dz = nz - cz, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
          const ex = -uz, ez = ux, ry = Math.atan2(-ez, ex), off = 2.4;
          for (let k = -1; k <= 1; k++) { const px = mx - ux * off + ex * k * 7.3, pz = mz - uz * off + ez * k * 7.3;
            b.add(new T.CylinderGeometry(1.15, 1.15, 6.6, 6).rotateZ(Math.PI / 2), k ? '#6E4630' : '#9A6A44', M4(px, 0.35, pz, ry));
            b.add(new T.IcosahedronGeometry(1.1, 0), TEAM[c.own][1], M4(px + ex * 3.6, 0.9, pz + ez * 3.6)); }
          for (let k = -1; k <= 1; k += 2) b.add(cyl(0.9, 1.1, 5.5, 5), '#4A2E22', M4(mx - ux * off + ex * k * 11.6, -1.5, mz - uz * off + ez * k * 11.6));
        });
      });
      const m = b.mesh(); scene.add(m); return m; })();
    const ropeMesh = (() => { const b = new B();
      cells.forEach((c) => {
        if (c.own < 0 || c.kind === 'hq' || c.kind === 'hq2') return;
        DIRS.forEach(([dq, dr]) => {
          const n = cells.get(K(c.q + dq, c.r + dr)); if (!n || n.own === c.own) return;
          const [cx, cz] = W3(c.q, c.r), [nx, nz] = W3(c.q + dq, c.r + dr), mx = (cx + nx) / 2, mz = (cz + nz) / 2;
          const dx = nx - cx, dz = nz - cz, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len, ex = -uz, ez = ux, off = 2.2;
          beam(b, mx - ux * off - ex * 12, 0.7, mz - uz * off - ez * 12, mx - ux * off + ex * 12, 0.7, mz - uz * off + ez * 12, 0.22, '#C6CEDF', 4);
          for (let k = -2; k <= 2; k++) { const px = mx - ux * off + ex * k * 5.2, pz = mz - uz * off + ez * k * 5.2;
            b.add(cyl(1, 1.3, 1.6, 6), TEAM[c.own][k % 2 ? 1 : 0], M4(px, -0.3, pz)); b.add(cyl(0.2, 0.2, 1.4, 4), '#1C2238', M4(px, 1.3, pz)); }
        });
      });
      const m = b.mesh(); m.castShadow = false; scene.add(m); return m; })();
    tag('ボス（ダイオウイカ）', bossXZ[0], 34, bossXZ[1]);
    // 灯浮標（マスの角に 6 つ。守り 1000 で 6 つ点く）
    {
      const pts = []; cells.forEach((c) => { if (c.own < 0 || c.kind === 'hq' || c.kind === 'hq2' || c.kind === 'fort') return; const n = Math.round(Math.min(1000, c.def) / 1000 * 6), [x, z] = W3(c.q, c.r);
        for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i) * Math.PI / 180; pts.push([x + Math.cos(a) * 18.6, z + Math.sin(a) * 18.6, i < n, c.own]); } });
      const body = new T.InstancedMesh(new T.CylinderGeometry(1.3, 1.8, 3.6, 6).translate(0, 0.6, 0), new T.MeshLambertMaterial({ color: '#2E3552' }), pts.length);
      const lamp = new T.InstancedMesh(new T.BoxGeometry(1.7, 1.7, 1.7), new T.MeshBasicMaterial({ color: '#ffffff' }), pts.length);
      pts.forEach(([x, z, lit, t], i) => { body.setMatrixAt(i, M4(x, 0, z)); lamp.setMatrixAt(i, M4(x, 3.3, z, Math.PI / 4)); lamp.setColorAt(i, new T.Color(lit ? '#FFC15A' : '#16305E')); });
      body.castShadow = true; scene.add(body, lamp);
    }
    // ボス: M11 と同じ形（12-14 先生）= Codex の渦を漏斗に貼って回す＋ボスのドット絵（Codex）を縁から厚くした立体。海は渦の所だけくり抜く（uHole）
    const BC = (() => {
      const g = new T.Group(); g.position.set(bossXZ[0], 0, bossXZ[1]); scene.add(g);
      const vtx = new T.Group(); g.add(vtx);
      const pts = []; for (let i = 0; i <= 14; i++) { const f = i / 14; pts.push(new T.Vector2(Math.max(0.6, 21.6 * (1 - f)), -16 * Math.pow(f, 1.7) + 0.05)); }
      const lg = new T.LatheGeometry(pts, 48); { const pa = lg.attributes.position, uv = lg.attributes.uv; for (let i = 0; i < pa.count; i++) uv.setXY(i, 0.5 + pa.getX(i) / 43.2, 0.5 - pa.getZ(i) / 43.2); uv.needsUpdate = true; }
      const funMat = new T.MeshBasicMaterial({ side: T.DoubleSide, alphaTest: 0.5, fog: false, color: '#050B1E' });
      const fun = new T.Mesh(lg, funMat); vtx.add(fun);
      const ring = new T.Mesh(new T.RingGeometry(21.9, 23.6, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.9 })); ring.position.y = 0.2; vtx.add(ring);
      const vox = new T.Group(); g.add(vox); let voxH = 40;
      const spray = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#FFFFFF' }), 22); spray.frustumCulled = false; g.add(spray);
      const SP = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * Math.PI * 2, ph: (i * 0.37) % 1, s: 0.8 + (i % 3) * 0.35 }));
      const load = (id, cb) => { const im = new Image(); im.onload = () => { try { cb(im); } catch (_) {} }; im.src = '' + id; };
      load('/tree/newyear/board/vortex64.png', (im) => { const tex = new T.Texture(im); tex.magFilter = tex.minFilter = T.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true; funMat.map = tex; funMat.color.set('#FFFFFF'); funMat.needsUpdate = true; });
      load('/tree/newyear/board/boss_squid.png', (im) => {   // ダイオウイカ（48×48・目は 2 つ 12-14）
        const W = 48, BS = 0.98, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, W, W);
        const d = x.getImageData(0, 0, W, W).data, on = (i, j) => i >= 0 && j >= 0 && i < W && j < W && d[(j * W + i) * 4 + 3] > 127;
        const dist = new Int8Array(W * W), q = [];
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j) && (!on(i - 1, j) || !on(i + 1, j) || !on(i, j - 1) || !on(i, j + 1))) { dist[j * W + i] = 1; q.push(i, j); }
        for (let k = 0; k < q.length; k += 2) { const i = q[k], j = q[k + 1], v = dist[j * W + i]; if (v >= 3) continue;
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const ii = i + a, jj = j + b; if (on(ii, jj) && !dist[jj * W + ii]) { dist[jj * W + ii] = v + 1; q.push(ii, jj); } }); }
        const vv = []; let minY = W, maxY = 0;
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j)) { const tt = Math.min(3, dist[j * W + i] || 3), o = (j * W + i) * 4; minY = Math.min(minY, j); maxY = Math.max(maxY, j);
          for (let z = -tt; z < tt; z++) vv.push([i, j, z, d[o], d[o + 1], d[o + 2]]); }
        const imh = new T.InstancedMesh(new T.BoxGeometry(BS, BS, BS), new T.MeshLambertMaterial(), vv.length); imh.castShadow = true; const col = new T.Color();
        vv.forEach(([i, j, z, r, gg, b], k) => { imh.setMatrixAt(k, M4((i - 23.5) * BS, (maxY - j) * BS, (z + 0.5) * BS)); col.setRGB(r / 255, gg / 255, b / 255); imh.setColorAt(k, col); });
        imh.instanceMatrix.needsUpdate = true; if (imh.instanceColor) imh.instanceColor.needsUpdate = true; vox.add(imh); voxH = (maxY - minY + 1) * BS; });
      U.uBoss.value.x = 1e5;   // 水面に描いていた渦は使わない
      return { tick(t, dt, o) { o = o || {};
        const vs = Math.max(0.001, 1 - (o.close || 0)), sk = o.sink || 0, on = !o.hide;
        g.visible = on; vtx.scale.set(vs, 1, vs); fun.rotation.y -= dt * 0.9; ring.material.opacity = 0.55 + 0.4 * (Math.floor(t * 2.5) % 2);
        vox.position.y = -voxH * 0.26 + Math.sin(t * 1.3) * 1.2 * (1 - sk) - 60 * sk;
        vox.rotation.y = Math.sin(t * 0.7) * 0.28 + Math.sin(t * 21) * 0.25 * (o.thrash || 0); vox.rotation.z = Math.sin(t * 1.1) * 0.03 + (o.tilt || 0);
        SP.forEach((p, i) => { const u = (t * 0.35 + p.ph) % 1, a = p.a - t * 1.6 - u * 3, rr = 22 * (1 - u * 0.85), y = -14 * Math.pow(u, 1.7) + 0.6 + Math.sin(u * Math.PI) * 2.5;
          spray.setMatrixAt(i, M4(Math.cos(a) * rr * vs, y, Math.sin(a) * rr * vs, a, 0, 0, p.s * (1 - u * 0.6))); });
        spray.instanceMatrix.needsUpdate = true;
        U.uHole.value.set(bossXZ[0], bossXZ[1], on ? 21.4 * vs : 0, 0); } };
    })();
    // 灯台の灯と回る光
    const beams = [];
    { const lm = new T.MeshBasicMaterial({ color: '#FFE9A8' });
      GLOWS.forEach(([x, y, z, r, h, col]) => { const g = new T.Mesh(new T.CylinderGeometry(r, r, h, 10), col ? new T.MeshBasicMaterial({ color: col }) : lm); g.position.set(x, y, z); scene.add(g); });
      const bm = new T.MeshBasicMaterial({ color: '#FFE9A8', transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide, fog: false });
      BEAMS.forEach(([x, y, z, L]) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, L, -6, -7, L, -6, 7, 0, 0, 0, -L, -6, 7, -L, -6, -7], 3));
        const m = new T.Mesh(g, bm); m.position.set(x, y, z); m.renderOrder = 4; scene.add(m); beams.push(m); }); }

    // ---------- 一騎打ちのコマ（影）— PVP_お正月 §7 の I01。形と色はポーンのモデル 6jAJWD6cnDR4zKN3ETb7z6（12-12 18:47 先生が決定）
    //   基本はグレー・襟の下の環と台の縁は自チームの色（光らない）・光るのは頭の宝石だけ（あなたはシアン）・今日挑まれた子は宝石を消して全体を灰に。コマは自軍のマスだけ（本陣は不可）
    const TN = { 0: '紅潮丸', 3: '青嵐', 4: '翠波' }, TOP_TEAM = 3;
    const KOMA = [
     { name: 'あなた', t: 0, q: -1, r: 0, p: 82, me: true }, { name: 'はると', t: 0, q: -2, r: 2, p: 76 }, { name: 'みお', t: 0, q: 0, r: 1, p: 88 }, { name: 'そら', t: 0, q: -3, r: 1, p: 72 },
     { name: 'かいと', t: 3, q: 2, r: 0, p: 90 }, { name: 'りこ', t: 3, q: 1, r: 1, p: 85 }, { name: 'そうた', t: 3, q: 3, r: -2, p: 80, hit: true }, { name: 'ゆうき', t: 3, q: 4, r: -1, p: 78 },
     { name: 'ゆい', t: 4, q: -3, r: 0, p: 76 }, { name: 'れん', t: 4, q: -4, r: 1, p: 88 }, { name: 'あおい', t: 4, q: -4, r: 4, p: 70 }, { name: 'けい', t: 4, q: -4, r: 0, p: 80 }];
    const LEFT = { duel: 1, spar: 3, move: 2 };
    let KOMA_ON = 1;
    const KOMA_HIT = new T.MeshBasicMaterial({ visible: false });
    const HALO_TEX = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
    const glowM = (col) => new T.MeshBasicMaterial({ color: col });
    function halo(ud, parent, col, s, x, y, z, op = 1) { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: op, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
      m.position.set(x, y, z); m.scale.set(s, s, 1); m.renderOrder = 5; m.userData.s = s; parent.add(m); ud.halos.push(m); }
    GLOWS.forEach(([x, y, z, r, h, col]) => { if (!col) return; const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: 0.8, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(14, 14, 1); m.renderOrder = 5; scene.add(m); });
    function kCols(k) { const tc = TEAM[k.t];
      if (k.hit) return { head: '#4A5373', body: '#4A5373', metal: '#6E7896', base: '#2E3552', band: '#4A5373', gem: '#2E3552', on: false };
      return { head: '#C6CEDF', body: '#98A2BC', metal: '#C6CEDF', base: '#6E7896', band: tc[1], gem: k.me ? '#00E5FF' : tc[0], on: true }; }
    // ポーン: 回転体の輪郭（半径, 高さ）。1 = マスの 1/50。モデルと同じ
    const PAWN = (() => { const V = (a) => a.map(([x, y]) => new T.Vector2(x, y)); return {
      base: V([[0, -1.2], [7.4, -1.2], [7.6, 0.2], [7.2, 1.2], [6.6, 1.6]]),
      skirt: V([[6.6, 1.6], [6.4, 2.6], [5, 3.4], [4.4, 4.4]]),
      body: V([[4.4, 4.4], [3.4, 6.4], [2.7, 9.5], [2.3, 12.4], [2.3, 13.2]]),
      collar: V([[2.3, 13.2], [4.3, 13.6], [4.6, 14.6], [3.7, 15.2], [2.2, 15.5], [0, 15.5]]) }; })();
    function pawn(body, c, ud) {
      const b = new B();   // 光らない部分（1 つの形にまとめる）
      b.add(new T.LatheGeometry(PAWN.base, 14), c.base);
      b.add(new T.LatheGeometry(PAWN.skirt, 14), c.metal);
      b.add(new T.LatheGeometry(PAWN.body, 14), c.body);
      b.add(new T.LatheGeometry(PAWN.collar, 14), c.metal);
      b.add(new T.IcosahedronGeometry(4.3, 1), c.head, M4(0, 19.6, 0));
      b.add(new T.TorusGeometry(7.45, 0.42, 4, 20).rotateX(Math.PI / 2), c.band, M4(0, 0.5, 0));    // 台の縁の線
      b.add(new T.TorusGeometry(2.75, 0.55, 4, 14).rotateX(Math.PI / 2), c.band, M4(0, 12.6, 0));   // 襟の下の環
      body.add(b.mesh());
      const gem = new T.Mesh(new T.OctahedronGeometry(1.5, 0), glowM(c.gem)); gem.position.y = 25.1; body.add(gem);   // 光る部分 = 頭の宝石だけ
      if (c.on) halo(ud, body, c.gem, 16, 0, 25.1, 0);
    }
    function komaMesh(k) {
      const g = new T.Group(), c = kCols(k), body = new T.Group(); body.rotation.order = 'YXZ'; g.add(body);
      const ud = { body, halos: [] }; g.userData = ud;
      pawn(body, c, ud);   // 足もとの輪と光の柱はなし（12-12 17:58 先生）
      const hm = new T.Mesh(new T.CylinderGeometry(9, 9, 34, 8).translate(0, 15, 0), KOMA_HIT); hm.userData.k = k; g.add(hm); k.hm = hm;
      return g;
    }
    const selRing = new T.Mesh(new T.RingGeometry(9.6, 11.2, 6).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#EEF2FA' })); selRing.visible = false; scene.add(selRing);
    // 選んだマス: 白い六角の縁＋浮かぶひし形（M01）
    const selHex = new T.Group(); selHex.visible = false; scene.add(selHex);
    selHex.add(new T.Mesh(new T.RingGeometry(19.6, 23.2, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2).translate(0, 0.9, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })));
    const selGem = new T.Mesh(new T.OctahedronGeometry(3.4, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })); selGem.scale.set(1, 1.5, 1); selHex.add(selGem);
    function slotPos(k) {
      const c = cells.get(K(k.q, k.r)), [x, z] = W3(k.q, k.r), same = KOMA.filter((o) => o.q === k.q && o.r === k.r), i = same.indexOf(k);
      const base = c.kind === 'fort' ? [-7, 9, -8] : c.kind === 'toride' ? [6, 7.6, -6] : [0, 0, 0], off = [[0, 0], [10, 5], [-10, 5], [0, -11]][i % 4];
      return new T.Vector3(x + base[0] + off[0], base[1], z + base[2] + off[1]);
    }
    KOMA.forEach((k, i) => { k.ph = i * 1.3; k.g = komaMesh(k); scene.add(k.g); k.to = slotPos(k); k.cur = k.to.clone(); k.yaw = Math.atan2(-k.to.x, -k.to.z);
      k.tag = { name: k.name, v: new T.Vector3(), cls: 'km' + (k.me ? ' me' : ''), sty: k.hit ? '#4A5373' : TEAM[k.t][0] }; tagPts.push(k.tag); });
    function remesh(k) { scene.remove(k.g); k.g = komaMesh(k); k.g.visible = !!KOMA_ON; scene.add(k.g); k.tag.sty = k.hit ? '#4A5373' : TEAM[k.t][0]; }
    function komaTick(t, now) {
      KOMA.forEach((k) => {
        let p = k.to;
        if (k.anim) { const f = Math.min(1, (now - k.anim.s) / 480), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
          p = k.anim.from.clone().lerp(k.to, e); p.y += Math.sin(Math.PI * f) * 14; if (f >= 1) k.anim = null; }
        k.cur.copy(p); k.g.position.copy(p);
        if (sel === k) k.g.position.y += 1.6 + Math.sin(t * 4) * 1.2;
        const ud = k.g.userData; if (k.yc === undefined) k.yc = k.yaw; let dy = k.yaw - k.yc; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); k.yc += dy * 0.15;
        ud.body.rotation.y = k.yc;
        ud.halos.forEach((h, i) => { const s = h.userData.s * (1 + 0.12 * Math.sin(t * 2.6 + k.ph + i)); h.scale.set(s, s, 1); });
        k.tag.v.set(p.x, p.y + 36, p.z);
      });
      if (sel) selRing.position.set(sel.cur.x, sel.cur.y + 0.4, sel.cur.z);
    }
    function mark(list, v) {
      cells.forEach((c) => { OWN_D[((c.r + 16) * 32 + (c.q + 16)) * 4 + 2] = c.kind === 'rock' ? 1 : 0; });
      list.forEach(([q, r]) => { OWN_D[((r + 16) * 32 + (q + 16)) * 4 + 2] = v; }); ownTex.needsUpdate = true;
    }

    const nbrs = (q, r, f) => DIRS.map(([dq, dr]) => cells.get(K(q + dq, r + dr))).filter((n) => n && f(n));
    let sel = null, selC = null, moveSet = new Set();
    const TG = { 0: 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z', 3: 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z', 4: 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z' };
    const PIXI = { gyorin: 'M3 0h1v1H3zM2 1h3v1H2zM1 2h2v1H1zM4 2h2v1H4zM3 3h1v1H3zM2 4h3v1H2zM1 5h2v1H1zM4 5h2v1H4z', tsuru: 'M0 1h1v1H0zM6 1h1v1H6zM1 2h1v1H1zM5 2h1v1H5zM2 3h3v1H2zM3 4h1v2H3z', hasami: 'M0 1h1v5H0zM1 2h1v3H1zM6 1h1v5H6zM5 2h1v3H5zM2 3h3v1H2z', iso: 'M1 1h2v1H1zM0 2h1v3H0zM1 5h2v1H1zM4 1h2v1H4zM6 2h1v3H6zM4 5h2v1H4z', shield: 'M0 0h7v4H0zM1 4h5v1H1zM2 5h3v1H2zM3 6h1v1H3z', tower: 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM6 0h1v1H6zM0 1h7v1H0zM1 2h5v5H1z', buff: 'M3 0h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM2 2h3v3H2zM3 5h1v2H3z', pawn: 'M3 0h1v1H3zM2 1h3v2H2zM3 3h1v2H3zM1 5h5v2H1z' };
    const EYE = 'M2 1h3v1H2zM1 2h1v1H1zM5 2h1v1H5zM0 3h1v1H0zM6 3h1v1H6zM1 4h1v1H1zM5 4h1v1H5zM2 5h3v1H2zM3 3h1v1H3zM1 6h1v1H1zM3 6h1v1H3zM5 6h1v1H5z';
    const LEFT_CH = 5;
    const isoSet = (() => { const out = new Set(); [[0, -2, 1], [3, 3, -1]].forEach(([t, hq, hr]) => { const seen = new Set([K(hq, hr)]), qu = [cells.get(K(hq, hr))];
      while (qu.length) { const c = qu.pop(); nbrs(c.q, c.r, (n) => n.own === t && !seen.has(K(n.q, n.r))).forEach((n) => { seen.add(K(n.q, n.r)); qu.push(n); }); }
      cells.forEach((c) => { if (c.own === t && !seen.has(K(c.q, c.r))) out.add(K(c.q, c.r)); }); }); return out; })();
    const fxOf = (c) => {
      const E = c.own, ns = DIRS.map(([dq, dr]) => cells.get(K(c.q + dq, c.r + dr)) || null), mine = (n) => n && n.own === 0 && n.kind !== 'boss';
      const myN = ns.filter(mine).length, tsuru = myN >= 4, hasami = !tsuru && [0, 1, 2].some((i) => mine(ns[i]) && mine(ns[i + 3])), iso = isoSet.has(K(c.q, c.r));
      const atk = [], tm = [];
      if (tsuru) atk.push(['鶴翼', 10, 'tsuru']); else if (hasami) atk.push(['挟撃', 10, 'hasami']);
      if (iso) atk.push(['孤立', 10, 'iso']);
      const dn = tsuru || iso ? 0 : ns.filter((n) => n && n.own === E).length;
      if (dn) tm.push(['守る側の支援', Math.min(10, dn * 2), 'shield']);
      // 光らせるマス（§13-5）: 鶴翼 = 隣の自軍すべて／挟撃 = 向かい合う 2 つ／魚鱗 = 隣とその後ろ／守る側の支援 = 隣の守るチームのマス
      const lit = [], seen = new Set(), add = (n, kind, to) => { if (n && !seen.has(n)) { seen.add(n); lit.push({ n, kind, to }); } };
      if (tsuru) ns.forEach((n) => { if (mine(n)) add(n, 'tsuru', c); });
      else if (hasami) [0, 1, 2].forEach((i) => { if (mine(ns[i]) && mine(ns[i + 3])) { add(ns[i], 'hasami', c); add(ns[i + 3], 'hasami', c); } });
      let gy = false;
      DIRS.forEach(([dq, dr], i) => { const n2 = cells.get(K(c.q + 2 * dq, c.r + 2 * dr)); if (mine(ns[i]) && mine(n2)) { gy = true; add(ns[i], 'gyorin', c); add(n2, 'gyorin', ns[i]); } });
      if (gy) tm.push(['魚鱗', -4, 'gyorin']);
      if (!iso && !tsuru) ns.forEach((n) => { if (n && n.own === E) add(n, 'shield', c); });
      const mult = 1 + Math.min(50, atk.reduce((s, a) => s + a[1], 0)) / 100;
      const def = c.kind === 'toride' ? Math.round(c.def * 1.2) : c.def;
      return { atk, tm, mult, def, need: Math.floor(def / mult * 10 + 1e-6) / 10 + 0.1, iso, lit };
    };
    const mc = TEAM[0][0];
    const tg = (t, i, good, team) => good ? { t, i: PIXI[i] || PIXI.buff, c: mc, bd: '#8E2238', bg: '#1E0E22' } : { t, i: PIXI[i] || PIXI.buff, c: team != null ? TEAM[team][0] : '#FFB4C0', bd: team != null ? TEAM[team][2] : '#6E1430', bg: '#0A1328' };
    const cost = '';
    function sheetOf(c) {
      const base = { g: 'M0 0h5v5H0z', c: '#3C6FA8', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], condK: '', cond: '', condC: '#E8EEFF', can: false, href: 'M02_brief.dc.html', btn: '', btnSub: '', sup: false, why: '', act: '', alt: false, altTxt: '', altSub: '', altHref: '' };
      const s = Object.assign({}, base);
      if (c.kind === 'rock') return Object.assign(s, { title: '岩礁', g: 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v3H0z', c: '#8A96BC', condK: '', cond: '島 · 隣の数に入らない', why: '通れない・挑戦できない' });
      if (c.kind === 'boss') {
        const all = DIRS.every(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return !n || n.kind === 'rock' || n.own === 0; });
        return Object.assign(s, { title: 'ダイオウイカ', g: EYE, c: '#B8F6FF', numK: 'ゲージ', num: '2,140', numSub: '/ 2,500', numC: '#FF7A8C',
          tags: [tg('占領で 占領した子の 1 日の挑戦 +1', 'buff', true)], condK: '状態', cond: all ? 'ABYSSからの使者 · 包囲中 · 撃破したチームが占領（5 マス分）' : 'ABYSSからの使者 · 隣 6 マスがすべて自軍のとき挑戦できる', condC: '#C8D2F0',
          can: all, href: 'M05_boss_entry.dc.html', btn: 'ボス戦', btnSub: '', why: all ? '' : 'まだ包囲していない' });
      }
      if (c.own < 0) return Object.assign(s, { title: '中立のマス', condK: '条件', cond: '正解 6 問以上（正答率 60%）· スコアがそのまま守りに', can: !!c.ch, btn: '占領', btnSub: cost, why: c.ch ? '' : 'まだ隣に自軍のマスがない' });
      const tn = TN[c.own] || '', t = TEAM[c.own][0];
      if (c.own === 0) {
        if (c.kind === 'hq') return Object.assign(s, { title: '紅潮丸 の本陣', g: TG[0], c: t, why: '奪えない · 隣のマスに挑戦できる' });
        if (c.kind === 'fort') return Object.assign(s, { title: '自軍のマス · 要塞', g: TG[0], c: t, numK: '守り', num: String(c.def), tags: [tg('要塞 · 取られない', 'tower', true)], condK: '', cond: '', why: '要塞は補強できない' });
        return Object.assign(s, { title: '自軍のマス' + (c.kind === 'toride' ? ' · 砦' : ''), g: TG[0], c: t, numK: '守り', num: String(c.kind === 'toride' ? Math.round(c.def * 1.2) : c.def), numSub: c.kind === 'toride' ? '（' + c.def + '）' : '',
          tags: (isoSet.has(K(c.q, c.r)) ? [tg('孤立', 'iso', false)] : []).concat(c.kind === 'toride' ? [tg('砦 守り +20%', 'tower', true)] : []),
          condK: '補強', cond: 'スコア ' + c.def + ' を超えれば守りを書き換え · 低ければそのまま', can: true, btn: '補強', btnSub: cost });
      }
      if (c.kind === 'hq' || c.kind === 'hq2') return Object.assign(s, { title: tn + ' の本陣', g: TG[c.own], c: t, why: '奪えない' });
      const f = fxOf(c), no = f.need > 1000;
      const tags = f.atk.map((a) => tg(a[0] + ' +' + a[1] + '%', a[2], true)).concat(f.tm.map((x) => x[1] < 0 ? tg(x[0] + ' ' + x[1] + ' 秒', x[2], true) : tg(x[0] + ' +' + x[1] + ' 秒', x[2], false, c.own)));
      if (c.kind === 'toride') tags.push(tg('砦 守り +20%', 'tower', false, c.own));
      return Object.assign(s, { title: tn + ' のマス', g: TG[c.own], c: t, numK: '守り', num: String(f.def), numSub: c.kind === 'toride' ? '（' + c.def + '）' : '', tags,
        condK: '条件', cond: '正解 6 問以上 · スコア ' + (no ? '満点でも届かない' : f.need.toFixed(1) + ' 以上') + (f.mult > 1 ? '（×' + f.mult.toFixed(2) + '）' : ''), condC: no ? '#FFB4C0' : '#E8EEFF',
        can: !!c.ch && !no, btn: '攻撃', btnSub: cost, sup: !!c.ch && !no, why: no ? '満点でも守りに届かない' : c.ch ? '' : '隣に自軍のマスがない' });
    }
    const push = (s) => OPT.ui(s ? Object.assign({ hasTags: s.tags.length > 0, no: !s.can && !s.act, cols: s.sup || s.alt ? 2 : 1 }, s) : null);
    // ---------- 陣形の効果の見せ方（§13-5）: 光るマス・白い 7×7 のドット絵の矢印・印・札（矢印と札はドットにせず上に重ねて描く）
    const ov = new T.Scene(); let fxObjs = [];
    const PIXR = { tsuru: ['X.....X', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], hasami: ['X.....X', 'XX...XX', 'XXX.XXX', 'XX...XX', 'X.....X'], gyorin: ['...X...', '..XXX..', '.XX.XX.', '...X...', '..XXX..', '.XX.XX.'],
      iso: ['.XX.XX.', 'X.....X', '.......', 'X.....X', '.XX.XX.'], shield: ['XXXXXXX', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], tower: ['X.X.X.X', 'XXXXXXX', '.XXXXX.', '.XXXXX.', '.XXXXX.', 'XXXXXXX'],
      mark: ['...X...', '..XXX..', '.XX.XX.', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], bolt: ['...XX..', '..XX...', '.XXXXX.', '...XX..', '..XX...', '.XX....'], dot: ['.......', '..XXX..', '..XXX..', '..XXX..'] };
    const TEXC = new Map();
    const ctex = (key, w, h, paint) => { let t = TEXC.get(key); if (t) return t; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); paint(x, w, h); t = new T.CanvasTexture(cv); t.minFilter = T.LinearFilter; t.generateMipmaps = false; TEXC.set(key, t); return t; };
    const pixDraw = (x, rows, ox, oy, px, col) => { x.fillStyle = col; rows.forEach((r, yy) => { for (let xx = 0; xx < r.length; xx++) if (r[xx] === 'X') x.fillRect(ox + xx * px, oy + yy * px, px, px); }); };
    const iconTex = (kind, col) => ctex('i' + kind + col, 64, 64, (x) => { x.fillStyle = 'rgba(2,5,14,.88)'; x.fillRect(4, 4, 56, 56); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(5.5, 5.5, 53, 53); const rows = PIXR[kind]; pixDraw(x, rows, 32 - 3.5 * 6, 32 - rows.length * 3, 6, col); });
    const tagTex = (str, col, kind) => ctex('t' + col + str, 512, 64, (x, w, h) => { x.font = '34px DotGothic16, "Hiragino Sans", sans-serif'; const tw = Math.min(w - 90, x.measureText(str).width), bw = tw + 76, x0 = (w - bw) / 2, rows = PIXR[kind] || PIXR.dot; x.fillStyle = 'rgba(2,5,14,.9)'; x.fillRect(x0, 6, bw, h - 12); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(x0 + 1.5, 7.5, bw - 3, h - 15); pixDraw(x, rows, x0 + 12, h / 2 - rows.length * 2.5, 5, col); x.fillStyle = col; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(str, x0 + 58, h / 2 + 2, w - 90); });
    const chevGeo = (() => { const rows = ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX', '..XXX..', '..XXX..', '..XXX..'], sz = 2.2, v = []; rows.forEach((r, yy) => { for (let xx = 0; xx < 7; xx++) if (r[xx] === 'X') { const x0 = (xx - 3.5) * sz, x1 = x0 + sz, z1 = (3.5 - yy) * sz, z0 = z1 - sz; v.push(x0, 0, z0, x1, 0, z0, x1, 0, z1, x0, 0, z0, x1, 0, z1, x0, 0, z1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); return g; })();
    const chevM = new T.MeshBasicMaterial({ color: '#FFFFFF', side: T.DoubleSide, depthTest: false, depthWrite: false, fog: false });
    const fillGeo = new T.CircleGeometry(21.2, 6, Math.PI / 2).rotateX(-Math.PI / 2), colGeo = new T.CylinderGeometry(22.6, 20.8, 1, 6, 1, true).translate(0, 0.5, 0), ringGeo = new T.RingGeometry(19.8, 22.4, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
    const FXC = { tsuru: '#FFD84A', hasami: '#FF9A3D', gyorin: '#FFFFFF', iso: '#B8C4E8' };
    const tintH = (a, b, f) => { const A = new T.Color(a), B2 = new T.Color(b); return '#' + A.lerp(B2, f).getHexString(); };
    function clearFx() { fxObjs.forEach((o) => { if (o.parent) o.parent.remove(o); if (o.material) o.material.dispose(); }); fxObjs = []; }
    function spr(tex, x, y, z, w, h) { const m = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(w, h, 1); ov.add(m); fxObjs.push(m); }
    function addTo(par, o) { par.add(o); fxObjs.push(o); return o; }
    function showFx(c) {
      clearFx();
      if (!(c.own > 0) || c.kind === 'hq' || c.kind === 'hq2' || c.kind === 'fort') return;
      const f = fxOf(c), [x, z] = W3(c.q, c.r);
      f.lit.forEach(({ n, kind, to }) => {
        const [nx, nz] = W3(n.q, n.r), [tx, tz] = W3(to.q, to.r), col = TEAM[n.own][0];
        const fm = addTo(scene, new T.Mesh(fillGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42, depthWrite: false })));
        fm.position.set(nx, 0.5, nz); fm.renderOrder = 3;
        const cm = addTo(scene, new T.Mesh(colGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false })));
        cm.position.set(nx, 0.6, nz); cm.scale.set(1, 16, 1); cm.renderOrder = 4;
        const rm = addTo(scene, new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: tintH(col, '#FFFFFF', 0.45) })));
        rm.position.set(nx, 0.7, nz);
        const ar = addTo(ov, new T.Mesh(chevGeo, chevM)); ar.position.set((nx + tx) / 2, 13, (nz + tz) / 2); ar.rotation.y = Math.atan2(tx - nx, tz - nz); ar.renderOrder = 6;
        spr(iconTex(kind, col), nx, 21, nz, 8, 8);
      });
      const tags = f.atk.map((a) => [a[0] + ' +' + a[1] + '%', a[2], a[2] === 'iso' ? FXC.iso : TEAM[0][0]])
        .concat(f.tm.map((t) => [t[0] + (t[1] < 0 ? ' ' : ' +') + t[1] + ' 秒', t[2], t[1] < 0 ? TEAM[0][0] : TEAM[c.own][0]]))
        .concat(c.kind === 'toride' ? [['砦 +20%', 'tower', TEAM[c.own][0]]] : []);
      tags.forEach(([str, kind, col], i) => spr(tagTex(str, col, kind), x, 34 + i * 8.4, z, 60, 7.5));
    }
    // 孤立したマス（本陣とつながっていない）には盤面に「Help!」の札（12-13 先生）
    if (0) isoSet.forEach((key) => { const c = cells.get(key), [x, z] = W3(c.q, c.r), col = TEAM[c.own][0];
      const m = new T.Sprite(new T.SpriteMaterial({ map: ctex('help' + col, 160, 64, (g, w, h) => { g.fillStyle = 'rgba(2,5,14,.9)'; g.fillRect(4, 6, w - 8, h - 12); g.strokeStyle = col; g.lineWidth = 3; g.strokeRect(5.5, 7.5, w - 11, h - 15); g.font = '34px DotGothic16, sans-serif'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Help!', w / 2, h / 2 + 2); }), transparent: true, depthTest: false, depthWrite: false, fog: false }));
      m.position.set(x, 26, z); m.scale.set(19, 7.6, 1); ov.add(m); });
    function select(k, note = '') {
      clearFx();
      sel = k; selC = null; selHex.visible = false; moveSet.clear(); selRing.visible = !!k; mark([], 0);
      if (!k) { push(null); return; }
      const me = KOMA[0], b = { g: PIXI.pawn, c: '#C6CEDF', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], condK: '', condC: '#E8EEFF', can: false, href: 'I03_ikki_entry.dc.html', btnSub: '', sup: false, why: '', act: '', alt: false, altTxt: '', altSub: '', altHref: '' };
      if (k.me) push(Object.assign(b, { title: 'あなたのコマ', c: '#00E5FF', numK: '表', num: String(me.p), numSub: '%', condK: 'コマ', cond: (note || 'マスかボスに 1 回挑戦するごとに隣の自軍のマスへ 1 つ（あと ' + LEFT.move + '）· コマのマスは守り +10%'), act: LEFT.move ? 'move' : '', btn: 'コマを動かす', btnSub: 'あと ' + LEFT.move, why: LEFT.move ? '' : '動かせる数 0（マスかボスに挑戦すると増える）' }));
      else if (k.t === me.t) push(Object.assign(b, { title: k.name + ' の影', c: TEAM[k.t][0], numK: '表', num: String(k.p), numSub: '%', condK: '模擬戦', cond: '同じチーム · 勝っても負けても盤面は変わらない', can: true, btn: '模擬戦をする', btnSub: '模擬戦 残り ' + LEFT.spar }));
      else if (k.hit) push(Object.assign(b, { title: k.name + ' の影', c: '#6E7896', numK: '表', num: String(k.p), numSub: '%', condK: '一騎打ち', cond: TN[k.t] + ' の子', why: '今日はもう挑まれた（あす 5:00 から）' }));
      else {
        const cand = nbrs(k.q, k.r, (n) => n.own === k.t && !['hq', 'hq2', 'fort', 'boss', 'rock'].includes(n.kind));
        mark([[k.q, k.r], ...cand.map((n) => [n.q, n.r])], 3);
        const top = k.t === TOP_TEAM;
        push(Object.assign(b, { title: k.name + ' の影', c: TEAM[k.t][0], numK: '表', num: String(top ? k.p - 10 : k.p), numSub: '%', tags: top ? [tg('トップのチーム −10', 'buff', false, k.t)] : [],
          condK: '一騎打ち', cond: 'あなた 82% · 勝てば このマス＋隣の' + TN[k.t] + 'のマス 1 つ（黄の点線）', can: true, btn: '一騎打ちを申し込む', btnSub: '今日 1 回 · 問題なし' }));
      }
    }
    function selectCell(c) {
      sel = null; selRing.visible = false; moveSet.clear(); mark([], 0); selC = c;
      const [x, z] = W3(c.q, c.r); selHex.position.set(x, 0, z); selHex.visible = true;
      showFx(c);
      push(sheetOf(c));
    }
    function startMove() {
      const me = KOMA[0], ns = nbrs(me.q, me.r, (n) => n.own === me.t && n.kind !== 'hq' && n.kind !== 'hq2');
      moveSet = new Set(ns.map((n) => K(n.q, n.r))); mark(ns.map((n) => [n.q, n.r]), 2); clearFx();
      push({ title: 'コマを動かす', g: PIXI.pawn, c: '#3DF29A', numK: 'あと', num: String(LEFT.move), numSub: '', numC: '#3DF29A', tags: [], condK: '', cond: '隣の自軍のマス（緑の点線）をタップ · 本陣には置けない', condC: '#E8EEFF', can: false, act: 'cancel', btn: 'やめる', btnSub: 'コマはいまのマスのまま', href: '', sup: false, why: '', alt: false, altTxt: '', altSub: '', altHref: '' });
    }
    function moveMe(c) {
      const me = KOMA[0], [ax, az] = W3(me.q, me.r), [bx, bz] = W3(c.q, c.r); me.yaw = Math.atan2(bx - ax, bz - az); me.q = c.q; me.r = c.r; LEFT.move--;
      KOMA.forEach((k) => { const to = slotPos(k); if (!to.equals(k.to)) { k.anim = { from: k.cur.clone(), s: performance.now() }; k.to = to; } });
      select(me, '動かした · コマのマスは守り +10%');
    }
    function hexAt(x, z) {
      const r = z / 37.5, q = x / 43.30127 - r / 2, s = -q - r; let rq = Math.round(q), rr = Math.round(r); const rs = Math.round(s);
      const dq = Math.abs(rq - q), dr = Math.abs(rr - r), ds = Math.abs(rs - s);
      if (dq > dr && dq > ds) rq = -rr - rs; else if (dr > ds) rr = -rq - rs;
      return cells.get(K(rq, rr));
    }
    const RC = new T.Raycaster(), NDC = new T.Vector2(), SEA = new T.Plane(new T.Vector3(0, 1, 0), 0);
    function tapAt(e) { if ((performance.now() - ZS.s) / 1000 < ZDONE) { ZS.userCam = false; seqGo(ZEND); } }

    // ---------- 低い解像度で描いて、輪郭と色をそろえて拡大する
    let rt = null, PX = 1.5, QUANT = 1, LABEL = 0, CW = 1, CH = 1;   // 名前札は基本すべてなし（12-12 19:41 先生）
    const post = new T.ShaderMaterial({
      uniforms: { tC: { value: null }, tD: { value: null }, res: { value: new T.Vector2() }, nf: { value: new T.Vector2(10, 6000) }, pal: { value: PAL.map((h) => new T.Color(h)) }, q: { value: 1 }, ol: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D tC, tD; uniform vec2 res, nf; uniform vec3 pal[64]; uniform float q, ol;
      float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2. - 1.; return 2.*nf.x*nf.y / (nf.y + nf.x - z*(nf.y - nf.x)); }
      float bay(vec2 p){ int x = int(mod(p.x,4.)), y = int(mod(p.y,4.)); int i = x + y*4; float m[16];
        m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
        float v = 0.; for (int k = 0; k < 16; k++) if (k == i) v = m[k]; return v/16.; }
      void main(){ vec2 px = floor(vUv*res), uv = (px + .5)/res; vec3 c = texture2D(tC, uv).rgb;
        if (ol > .5) { float d0 = lin(uv), th = max(1.4, d0*.022); vec2 e = 1./res; float far = 0.;
          far = max(far, lin(uv+vec2(e.x,0.)) - d0); far = max(far, lin(uv-vec2(e.x,0.)) - d0); far = max(far, lin(uv+vec2(0.,e.y)) - d0); far = max(far, lin(uv-vec2(0.,e.y)) - d0);
          if (far > th && d0 < 3000.) c = mix(c, vec3(.008,.02,.059), .88); }
        if (q > .5) { c += (bay(px) - .47) * .016; float best = 1e9; vec3 bc = c;
          for (int i = 0; i < 64; i++) { vec3 d = c - pal[i]; float e = dot(d*d, vec3(.35,.5,.15)); if (e < best) { best = e; bc = pal[i]; } } c = bc; }
        gl_FragColor = vec4(c, 1.); }` });
    const pScene = new T.Scene(), pCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); pScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), post));
    function makeRT() {
      if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
      const dpr = renderer.getPixelRatio(), blk = PX === 1 ? 1 : Math.max(2, Math.round(PX * dpr)), w = Math.max(60, Math.round(CW * dpr / blk)), h = Math.max(60, Math.round(CH * dpr / blk));
      rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
      rt.depthTexture = new T.DepthTexture(w, h); rt.depthTexture.type = T.UnsignedIntType;
      post.uniforms.tC.value = rt.texture; post.uniforms.tD.value = rt.depthTexture; post.uniforms.res.value.set(w, h);
    }
    const cam = { tx: -14, tz: 8, az: 0, el: 50, d: 470 };
    function applyCam() { const e = cam.el * Math.PI / 180, a = cam.az * Math.PI / 180;
      camera.position.set(cam.tx + Math.sin(a) * Math.cos(e) * cam.d, Math.sin(e) * cam.d, cam.tz + Math.cos(a) * Math.cos(e) * cam.d); camera.lookAt(cam.tx, 0, cam.tz); }
    function resize() { const r = stage.getBoundingClientRect(); CW = Math.max(1, r.width); CH = Math.max(1, r.height); renderer.setSize(CW, CH, false); camera.aspect = CW / CH; camera.updateProjectionMatrix(); makeRT(); }
    function labels() {}
    let last = 0, t0 = performance.now(), alive = true, raf = 0;
    function frame(now) {
      if (!alive) return; raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < 33) return; last = now;
      const t = (now - t0) / 1000; U.uT.value = t;
      beams.forEach((m) => { m.rotation.y = t * 0.7; });
      seqTick(t, now);
      komaTick(t, now);
      applyCam(); camera.position.add(SHK);
      if (PX === 1 && !QUANT) { renderer.setRenderTarget(null); renderer.render(scene, camera); }
      else { renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); post.uniforms.q.value = QUANT; post.uniforms.ol.value = PX === 1 ? 0 : 1; renderer.render(pScene, pCam); }
      renderer.autoClear = false; renderer.render(ov, camera); renderer.autoClear = true;
      labels();
    }
    // ---------- ボス撃破の演出（M09）: 最後の一撃 → ボスが沈む → マスが持ち上がって裏返る → 着地で水柱・しぶき・波紋・六角の輪と火花 → BOSS DOWN!
    //   時間だけで決まる（t から毎回計算）＝止まっても飛ばしても最後の形に必ずそろう。§13-6 の裏返り＋決定 12-07「占領の演出は水柱としぶきと波紋」
    const ZT = OPT.team, ZC = TEAM[ZT], ZEND = 4.8, ZLAND = 3.0, ZDONE = 3.35;
    const [ZBX, ZBZ] = bossXZ;
    const zcl = (v) => Math.max(0, Math.min(1, v)), zseg = (t, a, b) => zcl((t - a) / (b - a)), zsm = (f) => f * f * (3 - 2 * f);
    const zIn = (f) => f * f * f, zOut = (f) => 1 - Math.pow(1 - f, 3);
    const ZS = { s: performance.now(), userCam: false, told: false, own: -2 };
    const SHK = new T.Vector3();
    // 持ち上がるマス（上 = 渦の海・下 = 自チームの色。CylinderGeometry の 6 角は盤面と同じ向き）
    const zTile = new T.Group(); zTile.visible = false; scene.add(zTile);
    const zTileM = new T.Mesh(new T.CylinderGeometry(23.4, 23.4, 3.4, 6, 1), [new T.MeshLambertMaterial({ color: '#16305E' }), new T.MeshLambertMaterial({ color: '#0A1530' }), new T.MeshLambertMaterial({ color: ZC[0] })]);
    zTileM.castShadow = true; zTile.add(zTileM);
    const zRim = (r0, r1, col, y, down) => { const g = new T.RingGeometry(r0, r1, 6, 1, Math.PI / 2).rotateX(down ? Math.PI / 2 : -Math.PI / 2); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: col })); m.position.y = y; zTile.add(m); return m; };
    zRim(19.6, 22.2, '#00E5FF', 1.75, false); zRim(8, 9.6, '#1E4A7A', 1.75, false);              // 上: 渦の縁
    zRim(18.4, 22.6, '#FFFFFF', -1.75, true); zRim(7.4, 12.6, ZC[1], -1.75, true);                // 下: 自チームの面と白い縁
    // 泡（沈むときに上がる）・しぶき・火花（どれも小さな四角）
    const zBox = new T.BoxGeometry(1, 1, 1), zMat = new T.MeshBasicMaterial({ color: '#FFFFFF' });
    const zInst = (n) => { const m = new T.InstancedMesh(zBox, zMat, n); m.frustumCulled = false; for (let i = 0; i < n; i++) m.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0)); scene.add(m); return m; };
    let zsd = 91; const zr = () => (zsd = (zsd * 16807) % 2147483647) / 2147483647;
    const BUB = Array.from({ length: 44 }, (_, i) => ({ s: 0.95 + i * 0.03 + zr() * 0.1, L: 0.8 + zr() * 0.5, a: zr() * 6.283, r: 4 + zr() * 20, sz: 1.2 + zr() * 1.6, w: zr() * 6 }));
    const zBub = zInst(BUB.length); BUB.forEach((b, i) => zBub.setColorAt(i, new T.Color(i % 3 ? '#7FE3F0' : '#EEF2FA')));
    const SPL = Array.from({ length: 84 }, (_, i) => { const a = zr() * 6.283, sp = 26 + zr() * 58; return { s: ZLAND + zr() * 0.12, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: 60 + zr() * 90, sz: 1.4 + zr() * 2.2, x: Math.cos(a) * (6 + zr() * 14), z: Math.sin(a) * (6 + zr() * 14) }; });
    const zSpl = zInst(SPL.length); SPL.forEach((p, i) => zSpl.setColorAt(i, new T.Color(['#FFFFFF', '#EEF2FA', '#7FE3F0', '#00E5FF', '#3FA7C9'][i % 5])));
    const SPK = Array.from({ length: 30 }, (_, i) => { const a = i / 30 * 6.283 + zr() * 0.2; return { s: ZLAND + 0.04 + zr() * 0.16, L: 0.55 + zr() * 0.35, a, up: 34 + zr() * 40, out: 26 + zr() * 30, col: i % 3 ? '#FFD84A' : (i % 2 ? '#FFFFFF' : ZC[0]) }; });
    const zSpk = SPK.map((p) => { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: p.col, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.renderOrder = 6; m.visible = false; scene.add(m); return m; });
    // 水柱（白い芯・水色の外側）と頂のしぶき
    const zCol = new T.Group(); zCol.position.set(ZBX, 0, ZBZ); zCol.visible = false; scene.add(zCol);
    const zIco = new T.IcosahedronGeometry(1, 0), zWh = new T.MeshBasicMaterial({ color: '#FFFFFF' }), zCy = new T.MeshBasicMaterial({ color: '#7FE3F0' }), zBl = new T.MeshBasicMaterial({ color: '#3FA7C9' });
    const FROTH = Array.from({ length: 16 }, (_, i) => { const m = new T.Mesh(zIco, i % 4 === 3 ? zBl : i % 2 ? zCy : zWh); zCol.add(m); return { m, h: i / 15, a: zr() * 6.283, o: 1 + zr() * 3, r: 7.5 - i * 0.28 + zr() * 2, ph: zr() * 6 }; });
    const zCrown = new T.Mesh(new T.IcosahedronGeometry(1, 0), zWh); zCol.add(zCrown);
    // 波紋（六角の輪が 3 つ）・着地の光・広がる自チームの輪
    const zRingG = (r, w) => new T.RingGeometry(r, r + w, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
    const zRings = [0, 0.2, 0.42].map((d, i) => { const m = new T.Mesh(zRingG(24, 2), new T.MeshBasicMaterial({ color: i ? '#EEF2FA' : '#7FE3F0' })); m.position.set(ZBX, 0.7, ZBZ); m.visible = false; m.userData.d = d; m.userData.r = -1; scene.add(m); return m; });
    const zTeamRing = new T.Mesh(zRingG(21, 3.2), new T.MeshBasicMaterial({ color: ZC[0], side: T.DoubleSide })); zTeamRing.position.set(ZBX, 1, ZBZ); zTeamRing.visible = false; scene.add(zTeamRing);
    const zFlick = (f, from) => f < from || Math.floor(f * 30) % 2 === 0;
    const zGlow = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: ZC[0], transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); zGlow.position.set(ZBX, 6, ZBZ); zGlow.renderOrder = 6; zGlow.visible = false; scene.add(zGlow);
    // 占領のしるし（着地のあと水から立つ）: 錨に決定（先生 12-14 00:03）
    const ZMON = OPT.mon === 'eye' ? 'eye' : 'anchor';
    const zMon = new T.Group(); zMon.position.set(ZBX, 0, ZBZ); zMon.scale.setScalar(1.6); zMon.visible = false; scene.add(zMon);
    const zMonIn = new T.Group(); zMon.add(zMonIn);
    let zOrb = null, zOrbGlow = null; const zMotes = [];
    if (ZMON === 'anchor') {
      // 錨: 鋼の柄と腕・自チームの色の横木と鎖。冠は水の中に半分沈める
      const b = new B(), ST = '#C6CEDF', SD = '#6E7896';
      b.add(box(2.8, 31, 2.8), ST, M4(0, -5, 0));
      b.add(box(1, 31, 3), SD, M4(1.4, -5, 0));
      b.add(new T.TorusGeometry(3.4, 1, 6, 12), ST, M4(0, 29.6, 0));
      b.add(box(17, 2.6, 2.6), ZC[0], M4(0, 21.4, 0));
      b.add(box(17, 0.8, 2.7), ZC[1], M4(0, 21.4, 0));
      [-1, 1].forEach((k) => b.add(new T.IcosahedronGeometry(1.7, 0), ZC[1], M4(k * 9, 22.7, 0)));
      b.add(new T.TorusGeometry(10.5, 1.6, 6, 16, Math.PI), ST, M4(0, 6, 0, 0, 0, Math.PI));
      [-1, 1].forEach((k) => { b.add(new T.ConeGeometry(3.2, 6.5, 4).translate(0, 3.25, 0), ST, M4(k * 10.5, 5, 0, Math.PI / 4, 0, -k * 0.55, 1, 1, 0.45)); });
      b.add(new T.IcosahedronGeometry(2.6, 0), SD, M4(0, -4.4, 0));
      // 鎖: 輪から水へ（向きを交互に）
      for (let i = 0; i < 9; i++) { const f = i / 8, x = 3.6 + f * 13 + Math.sin(f * 3) * 1.5, y = 27 - f * 27 - Math.sin(f * Math.PI) * 4;
        b.add(new T.TorusGeometry(1.5, 0.5, 4, 8).scale(1, 1.5, 1), i % 2 ? ZC[1] : ZC[0], M4(x, y, 0.4, i % 2 ? Math.PI / 2 : 0, 0, -0.9 + f * 0.6)); }
      const m = b.mesh(); zMonIn.add(m); zMonIn.rotation.set(0, -0.25, 0.1);
    } else {
      // ボスの目の宝玉: 六角の台（自チームの帯と爪）の上に浮かぶ
      const b = new B();
      b.add(cyl(10, 12.5, 6.5, 6), '#4A5373', M4(0, -3, 0));
      b.add(cyl(10.8, 10.8, 1.4, 6), '#6E7896', M4(0, 3.4, 0));
      b.add(cyl(10.4, 10.6, 1.6, 6), ZC[0], M4(0, 0.6, 0));
      for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + Math.PI / 6; b.add(box(1.6, 9, 1.6), ZC[1], M4(Math.cos(a) * 6.4, 4.4, Math.sin(a) * 6.4, -a + Math.PI / 2, 0, 0.38)); b.add(new T.IcosahedronGeometry(1.2, 0), '#FFD84A', M4(Math.cos(a) * 3.4, 12.6, Math.sin(a) * 3.4)); }
      zMonIn.add(b.mesh());
      zOrb = new T.Group(); zOrb.position.y = 17; zMonIn.add(zOrb);
      const ball = new T.Mesh(new T.IcosahedronGeometry(6.6, 1), new T.MeshLambertMaterial({ color: '#8E2238' })); ball.castShadow = true; zOrb.add(ball);
      const iris = new T.Mesh(new T.CircleGeometry(3.8, 10), new T.MeshBasicMaterial({ color: '#FFC15A' })); iris.position.z = 6.05; zOrb.add(iris);
      const pup = new T.Mesh(new T.PlaneGeometry(1.3, 5.6), new T.MeshBasicMaterial({ color: '#02050F' })); pup.position.z = 6.1; zOrb.add(pup);
      const hl = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: '#FFFFFF' })); hl.position.set(1.5, 1.6, 6.15); zOrb.add(hl);
      zOrbGlow = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: ZC[0], transparent: true, opacity: 0.7, blending: T.AdditiveBlending, depthWrite: false, fog: false })); zOrbGlow.position.y = 17; zOrbGlow.renderOrder = 5; zMonIn.add(zOrbGlow);
      for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.BoxGeometry(1.1, 1.1, 1.1), new T.MeshBasicMaterial({ color: i % 2 ? '#FFD84A' : ZC[0] })); zMonIn.add(m); zMotes.push(m); }
      zMonIn.rotation.y = -0.25;
    }
    cells.forEach((c) => { OWN_D[((c.r + 16) * 32 + (c.q + 16)) * 4 + 1] = 0; }); ownTex.needsUpdate = true;   // 挑めるマスの点線は出さない
    const zM4 = new T.Matrix4(), zQ = new T.Quaternion(), zV = new T.Vector3(), zSc = new T.Vector3();
    const zSet = (inst, i, x, y, z, s) => { zSc.set(s, s, s); zV.set(x, y, z); inst.setMatrixAt(i, zM4.compose(zV, zQ, zSc)); };
    const setOwn = (o) => { if (ZS.own === o) return; ZS.own = o; const c = cells.get(K(0, -3)); OWN_D[((c.r + 16) * 32 + (c.q + 16)) * 4] = o + 1; ownTex.needsUpdate = true; };
    function seqTick(t, now) {
      const s = Math.min(ZEND + 1, (now - ZS.s) / 1000);
      // ボス（M11 の形）: 最後の一撃でのたうつ → 渦に沈む → 渦が閉じる（時間は前の触腕と同じ）
      const th = 1 - zseg(s, 0.1, 1.1), sk = zIn(zseg(s, 0.9, 2.1));
      BC.tick(t, 0.033, { thrash: th, sink: sk, tilt: zseg(s, 1.0, 2.0) * 0.45, close: zsm(zseg(s, 1.0, 2.2)), hide: s >= 2.25 });
      // 光と揺れ（最後の一撃）
      const fl = Math.max(1 - zseg(s, 0, 0.22), 0.55 * (1 - zseg(s, 0.42, 0.62)) * (s > 0.42 ? 1 : 0), 0.35 * (1 - zseg(s, ZLAND, ZLAND + 0.2)) * (s > ZLAND ? 1 : 0));
      const fe = OPT.flash && OPT.flash(); if (fe) fe.style.opacity = fl.toFixed(3);
      const sh = Math.max(1 - zseg(s, 0, 0.7), 0.7 * (1 - zseg(s, ZLAND, ZLAND + 0.35)) * (s > ZLAND ? 1 : 0));
      SHK.set((Math.sin(now * 0.091) + Math.sin(now * 0.057)) * 2.2 * sh, Math.sin(now * 0.073) * 1.6 * sh, 0);
      // 泡
      BUB.forEach((b, i) => { const f = (s - b.s) / b.L; if (f <= 0 || f >= 1) { zSet(zBub, i, 0, -99, 0, 0); return; }
        zSet(zBub, i, ZBX + Math.cos(b.a) * b.r + Math.sin(f * 9 + b.w) * 1.5, f * 34, ZBZ + Math.sin(b.a) * b.r * 0.85, b.sz * (f < 0.15 ? f / 0.15 : 1 - (f - 0.7) / 0.3 * (f > 0.7 ? 1 : 0))); });
      zBub.instanceMatrix.needsUpdate = true;
      // マス: 持ち上がる → 裏返る → 落ちて着地（つぶれて戻る）→ 水に沈む
      const up = zOut(zseg(s, 2.1, 2.6)), fall = zIn(zseg(s, 2.72, ZLAND)), rot = zsm(zseg(s, 2.3, 2.85));
      zTile.visible = s >= 2.1 && s < 4.3;
      zTile.position.set(ZBX, -1.8 + up * 34 - fall * 32 - zsm(zseg(s, 3.6, 4.25)) * 6, ZBZ);
      zTile.rotation.set(rot * Math.PI, 0, Math.sin(rot * Math.PI) * 0.18);
      const sq = s > ZLAND ? Math.sin(zseg(s, ZLAND, ZLAND + 0.18) * Math.PI) : 0; zTile.scale.set(1 + sq * 0.12, 1 - sq * 0.45, 1 + sq * 0.12);
      setOwn(s >= ZLAND ? ZT : -1);
      // 水柱
      const cf = zseg(s, ZLAND, ZLAND + 1.05), ch = cf <= 0 || cf >= 1 ? 0 : (cf < 0.22 ? zOut(cf / 0.22) : 1 - zsm((cf - 0.22) / 0.78)) * 78;
      zCol.visible = ch > 0.5;
      FROTH.forEach((q) => { const sp = 1 + cf * 0.9; q.m.position.set(Math.cos(q.a + t * 4) * q.o * sp, q.h * ch, Math.sin(q.a + t * 4) * q.o * sp); q.m.scale.setScalar(Math.max(0.01, q.r * (0.75 + 0.25 * Math.sin(t * 9 + q.ph)) * (1 - q.h * 0.35) * Math.min(1, ch / 20))); q.m.rotation.set(t * 2 + q.ph, t * 3, 0); });
      zCrown.position.y = ch + 4; zCrown.scale.setScalar(Math.max(0.01, (cf < 0.22 ? cf / 0.22 : 1) * (1 - cf) * 11)); zCrown.rotation.y = t * 3;
      // しぶき
      SPL.forEach((p, i) => { const u = s - p.s; if (u <= 0) { zSet(zSpl, i, 0, -99, 0, 0); return; } const y = p.vy * u - 170 * u * u;
        if (y < -1) { zSet(zSpl, i, 0, -99, 0, 0); return; } zSet(zSpl, i, ZBX + p.x + p.vx * u, y, ZBZ + p.z + p.vz * u, p.sz); });
      zSpl.instanceMatrix.needsUpdate = true;
      // 波紋・自チームの輪・着地の光
      zRings.forEach((m) => { const f = zseg(s, ZLAND + m.userData.d, ZLAND + m.userData.d + 1.25); m.visible = f > 0 && f < 1 && zFlick(f, 0.7); if (!m.visible) return;
        const r = Math.round(24 + zOut(f) * 62); if (r !== m.userData.r) { m.geometry.dispose(); m.geometry = zRingG(r, 2.2 * (1 - f * 0.5)); m.userData.r = r; } });
      { const f = zseg(s, ZLAND + 0.02, ZLAND + 0.62); zTeamRing.visible = f > 0 && f < 1 && zFlick(f, 0.6); zTeamRing.scale.setScalar(1 + zOut(f) * 0.9); zTeamRing.position.y = 1 + f * 16; }
      { const f = zseg(s, ZLAND, ZLAND + 0.7); zGlow.visible = f > 0 && f < 1; const g = 30 + zOut(f) * 80; zGlow.scale.set(g, g, 1); zGlow.material.opacity = 0.9 * (1 - f); }
      SPK.forEach((p, i) => { const f = (s - p.s) / p.L, m = zSpk[i]; m.visible = f > 0 && f < 1; if (!m.visible) return; const e = zOut(f);
        m.position.set(ZBX + Math.cos(p.a) * (20 + p.out * e), 2 + p.up * e - 30 * f * f, ZBZ + Math.sin(p.a) * (18 + p.out * e)); const z2 = 4.5 * (1 - f) + 1; m.scale.set(z2, z2, 1); m.material.opacity = (Math.floor(f * 8) % 2 ? 0.5 : 1) * (1 - f * 0.6); });
      // 占領のしるし: 水から上がる（錨は勢いよく・宝玉は台が上がってから目が開く）
      { const f = zseg(s, 3.5, 3.95); zMon.visible = f > 0;
        if (ZMON === 'anchor') { zMonIn.position.y = 2.5 - 42 * (1 - zOut(f)) + Math.sin(f * Math.PI) * 3; }
        else { zMonIn.position.y = -16 * (1 - zOut(f)); const g = zseg(s, 3.8, 4.15), sc = Math.max(0.01, zOut(g) * (1 + Math.sin(g * Math.PI) * 0.25));
          zOrb.scale.setScalar(sc); zOrb.position.y = 17 + Math.sin(t * 1.6) * 1.2; zOrb.rotation.set(Math.sin(t * 0.9) * 0.12, Math.sin(t * 0.7) * 0.35, 0);
          const gs = (24 + Math.sin(t * 2.4) * 3) * sc; zOrbGlow.scale.set(gs, gs, 1); zOrbGlow.position.y = zOrb.position.y;
          zMotes.forEach((m, i) => { const a = t * 1.3 + i / zMotes.length * Math.PI * 2; m.position.set(Math.cos(a) * 10.5, zOrb.position.y + Math.sin(a * 2 + i) * 3, Math.sin(a) * 10.5); m.visible = g >= 1 && Math.floor(t * 6 + i) % 4 !== 0; m.rotation.set(t * 2, t * 3, 0); }); } }
      // カメラ（さわられたら手を離す）
      if (!ZS.userCam && s <= ZEND) {
        const a1 = zsm(zseg(s, 0, 2.2)), a2 = zsm(zseg(s, 2.2, 3.3)), a3 = zsm(zseg(s, 3.3, ZEND));
        cam.tx = ZBX + 6 * a3; cam.tz = ZBZ - 14 + 12 * a2 + 14 * a3; cam.az = -6 - 12 * a1 + 4 * a2 - 10 * a3; cam.el = 22 + 10 * a2 + 8 * a3; cam.d = 250 - 25 * a1 + 75 * a2 + 70 * a3;
      }
      if (!ZS.told && s >= ZDONE) { ZS.told = true; if (OPT.done) OPT.done(true); }
    }
    const seqGo = (at) => { ZS.s = performance.now() - at * 1000; ZS.told = at >= ZDONE; ZS.userCam = false; if (OPT.done) OPT.done(at >= ZDONE); };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) seqGo(ZEND);
    // ---------- 操作
    const clampCam = () => { cam.el = Math.max(22, Math.min(88, cam.el)); cam.d = Math.max(220, Math.min(1500, cam.d)); };
    let tw = null; const fly = (to) => { const from = { ...cam }, s = performance.now(); cancelAnimationFrame(tw);
      const step = (n) => { const f = Math.min(1, (n - s) / 320), e = 1 - Math.pow(1 - f, 3); for (const k in to) cam[k] = from[k] + (to[k] - from[k]) * e; clampCam(); if (f < 1) tw = requestAnimationFrame(step); }; tw = requestAnimationFrame(step); };
    // ドラッグ = 動かす（✥ で「回す」に切り替え）／2 本指 = つまんで拡大・ひねって回す・そろえて動かす／右ドラッグ・Shift = 回す（play_sea/world.js と同じ）
    const ptr = new Map(); let pinch = null, btn = 0, dragMode = 'pan';
    let down = null;
    renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());
    const pinchOf = () => { const [p1, p2] = [...ptr.values()]; return { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), ang: Math.atan2(p2[1] - p1[1], p2[0] - p1[0]), mx: (p1[0] + p2[0]) / 2, my: (p1[1] + p2[1]) / 2 }; };
    const panBy = (dx, dy) => { const a = cam.az * Math.PI / 180, k = cam.d / 900; cam.tx -= (Math.cos(a) * dx - Math.sin(a) * dy * 1.2) * k; cam.tz -= (-Math.sin(a) * dx - Math.cos(a) * dy * 1.2) * k; };
    renderer.domElement.addEventListener('pointerdown', (e) => { cancelAnimationFrame(tw); ZS.userCam = true; try { renderer.domElement.setPointerCapture(e.pointerId); } catch (er) { } ptr.set(e.pointerId, [e.clientX, e.clientY]); btn = e.button; down = ptr.size === 1 ? [e.clientX, e.clientY, performance.now()] : null; pinch = ptr.size === 2 ? pinchOf() : null; });
    renderer.domElement.addEventListener('pointermove', (e) => { if (!ptr.has(e.pointerId)) return; const [px, py] = ptr.get(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptr.size === 1) { const dx = e.clientX - px, dy = e.clientY - py;
        if (dragMode === 'rotate' || btn === 2 || e.shiftKey) { cam.az += dx * 0.35; cam.el += dy * 0.25; } else panBy(dx, dy); }
      else if (ptr.size === 2 && pinch) { const n = pinchOf(); if (n.d > 8 && pinch.d > 8) cam.d *= pinch.d / n.d;
        let da = n.ang - pinch.ang; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2; cam.az += da * 180 / Math.PI;
        panBy(n.mx - pinch.mx, n.my - pinch.my); pinch = n; }
      clampCam(); });
    const up = (e) => { if (down && e.type === 'pointerup' && ptr.size === 1 && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 500) tapAt(e); down = null; ptr.delete(e.pointerId); pinch = ptr.size === 2 ? pinchOf() : null; };
    renderer.domElement.addEventListener('pointerup', up); renderer.domElement.addEventListener('pointercancel', up);
    renderer.domElement.addEventListener('wheel', (e) => { e.preventDefault(); cam.d *= Math.exp(e.deltaY * 0.001); clampCam(); }, { passive: false });

    const setBd = (v) => { U.uBd.value = v; boomMesh.visible = v === 1; ropeMesh.visible = v === 2; }; setBd(4);
    const ro = new ResizeObserver(resize); ro.observe(stage);
    resize(); applyCam(); raf = requestAnimationFrame(frame);
    cam.tx = ZBX; cam.tz = ZBZ - 14; cam.az = -6; cam.el = 22; cam.d = 250;
    return {
      act: (a) => { if (a === 'move') startMove(); else if (a === 'cancel') select(KOMA[0]); else if (a === 'close') select(null); else if (a === 'me') { const me = KOMA[0]; fly({ tx: me.to.x, tz: me.to.z, d: Math.min(cam.d, 420) }); select(me); } },
      rl: () => fly({ az: cam.az - 60 }), rr: () => fly({ az: cam.az + 60 }), tl: () => fly({ el: cam.el > 70 ? 30 : cam.el > 40 ? 82 : 48 }), zi: () => fly({ d: cam.d * 0.78 }), zo: () => fly({ d: cam.d / 0.78 }),
      dg: () => { dragMode = dragMode === 'pan' ? 'rotate' : 'pan'; return dragMode; },
      replay: () => seqGo(0), skip: () => seqGo(ZEND), seek: (a) => seqGo(a),
      dispose: () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); try { renderer.dispose(); } catch (er) { } if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); }
    };
  }
  renderVals() {
    const st = this.state || {};
    if (!this._ref) this._ref = (el) => { this.stage = el; if (el) this.tryBoot(); };
    if (!this._fref) this._fref = (el) => { this.flashEl = el; };
    const tm = this.teamIx();
    const C = { 0: ['紅潮丸', '#FF5068', '#C8304A', '#8E2238'], 3: ['青嵐', '#4F8BFF', '#3460C0', '#24407A'], 4: ['翠波', '#3DF29A', '#22B070', '#1A7A52'] }[tm];
    return {
      stageRef: this._ref, flashRef: this._fref, loading: !st.ready, done: !!st.done,
      tName: C[0], tCol: C[1], tMid: C[2], tDark: C[3],
      replay: () => { if (this.api) this.api.replay(); }
    };
  }
}
      return Component;
    },
  },
  "M10_capture": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:#050B1E;color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div ref=\"{{stageRef}}\" role=\"img\" aria-label=\"盤面: 挑戦したマスが持ち上がって裏返り、自チームの色で着地して水柱が上がる。灯浮標が新しい守りの数だけ点く\" style=\"position:absolute;inset:0;touch-action:none\"></div>\n<sc-if value=\"{{loading}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#8A9AC8;pointer-events:none\">海を描いています…</div></sc-if>\n<div ref=\"{{flashRef}}\" aria-hidden=\"true\" style=\"position:absolute;inset:0;background:#FFFFFF;opacity:0;pointer-events:none\"></div>\n\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;width:390px;height:120px;background:linear-gradient(180deg,rgba(2,5,14,.85),rgba(2,5,14,0));pointer-events:none\"></div>\n<div style=\"position:absolute;left:16px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<h1 aria-label=\"RULE THE WAVES 紅白お年玉チャレンジ\" style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">RULE THE WAVES</span>\n<span style=\"display:flex;align-items:center;gap:6px;font-size:10px;line-height:1;color:#8A9AC8\"><span aria-hidden=\"true\" style=\"display:flex\"><span style=\"display:block;width:6px;height:6px;background:#FF5068\"></span><span style=\"display:block;width:6px;height:6px;background:#E8EEFF\"></span></span>紅白お年玉チャレンジ</span>\n</h1>\n<button type=\"button\" onClick=\"{{replay}}\" aria-label=\"もう一度（見本だけ）\" style=\"margin-left:auto;width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M11.6 5.2A5.4 5.4 0 1 0 13.2 9.6\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path><path d=\"M13.6 2.4v3.6H10\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n</div>\n\n<sc-if value=\"{{done}}\" hint-placeholder-val=\"{{ true }}\">\n<div class=\"sb2\" style=\"position:absolute;left:12px;right:12px;bottom:12px;border:1.5px solid rgba(0,229,255,.5);background:rgba(10,19,40,.94);box-shadow:0 0 20px rgba(0,229,255,.14);padding:12px;display:flex;flex-direction:column;gap:12px\">\n<a style=\"height:48px;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:15px\">結果へ</a>\n</div>\n</sc-if>\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\n@keyframes stamp{0%{transform:scale(2.6);opacity:0}30%{opacity:1}60%{transform:scale(.92)}100%{transform:none;opacity:1}}\n@keyframes rise{from{transform:translateY(12px);opacity:0}to{transform:none;opacity:1}}\n.st{display:inline-block;animation:stamp .42s steps(6) both}\n.sb{animation:rise .3s steps(3) .3s both}\n.sb2{animation:rise .3s steps(3) .1s both}\n@media (prefers-reduced-motion: reduce){.st,.sb,.sb2{animation:none}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  capKey() { return /^占領/.test(this.props.cap || '') ? 'neutral' : 'enemy'; }
  componentDidMount() { this.tryBoot(); }
  componentDidUpdate() { if (this.api && this.bootCap !== this.capKey()) { this.api.dispose(); this.api = null; this.tryBoot(); } }
  componentWillUnmount() { clearTimeout(this.wt); if (this.api) this.api.dispose(); this.api = null; }
  tryBoot() {
    clearTimeout(this.wt);
    if (this.api || !this.stage) return;
    if (typeof window.THREE === 'undefined') { this.wt = setTimeout(() => this.tryBoot(), 120); return; }
    const cap = this.capKey();
    this.bootCap = cap;
    try {
      this.api = this.bootSea(this.stage, { ex: 'cap', bossOpen: false, cap, team: 0, ui: () => {}, flash: () => this.flashEl, done: (v) => { if (!this.state || this.state.done !== v || !this.state.ready) this.setState({ done: v, ready: true }); } });
      if (!this.state || !this.state.ready) this.setState({ ready: true });
    } catch (err) { this.setState({ ready: true, err: String(err) }); }
  }
  bootSea(stage, OPT) {
    const THREE = window.THREE;
    const T = THREE;
    // ---------- 色（48 色。この中にない色は出さない）
    const TEAM = [ // 明るい・中・暗い・海（明）・海（暗）
     ['#FF5068','#C8304A','#8E2238','#45142E','#2A0C22'], ['#EAF0FF','#C6CEDF','#6E7896','#2E3552','#1C2238'], ['#FFD84A','#C9952E','#8A6A1C','#3A2E1A','#241C12'],
     ['#4F8BFF','#3460C0','#24407A','#142C66','#0C1C45'], ['#3DF29A','#22B070','#1A7A52','#0E3A3A','#0A2628'], ['#C77DFF','#7A44B0','#3A1F5C','#2A1648','#1A0E30']];
    const PAL = [...new Set(['#02050F','#050B1E','#0A1530','#0F1F45','#16305E','#1E4A7A','#2A6E9A','#3FA7C9','#7FE3F0','#00E5FF',
     '#3A0F2A','#6E1430','#B01E36','#E8364A','#FF5A3C','#FF8A3A','#FFC15A','#FFE9A8',
     '#4A5373','#98A2BC','#EEF2FA','#2A1A16','#4A2E22','#6E4630','#9A6A44','#FFFFFF', ...TEAM.flat()])];
    while (PAL.length < 64) PAL.push(PAL[0]);
    const W3 = (q, r) => [43.30127 * (q + r / 2), 37.5 * r];
    const R = 25, INR = 21.6506;

    // ---------- 見本の盤面（半径 4 の 61 マス）
    const cells = new Map(); const K = (q, r) => q + ',' + r;
    for (let q = -4; q <= 4; q++) for (let r = -4; r <= 4; r++) if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= 4) cells.set(K(q, r), { q, r, own: -1, kind: '', ch: 0, def: 0 });
    const own = (t, list) => list.forEach(([q, r]) => { const c = cells.get(K(q, r)); if (c) c.own = t; });
    own(0, [[-2,1],[-1,1],[-2,2],[-3,2],[-3,1],[-2,0],[-1,0],[0,0],[0,1],[-1,2],[-3,3],[-2,3],[-4,3],[-4,2]]);
    own(3, [[3,-1],[2,-1],[2,0],[3,0],[4,-1],[4,-2],[3,-2],[2,1],[1,1],[4,-3]]);
    own(4, [[-4,0],[-4,1],[-3,0],[-4,4]]);
    const kind = (q, r, k) => { cells.get(K(q, r)).kind = k; };
    kind(-2, 1, 'hq'); kind(0, 0, 'fort'); kind(-3, 3, 'toride'); kind(3, -1, 'hq2'); kind(2, 1, 'toride'); kind(0, -3, 'boss'); kind(2, 2, 'rock'); kind(-3, -1, 'rock'); kind(1, -4, 'rock');
    [[-1,-1],[0,-1],[1,0],[1,1]].forEach(([q, r]) => { cells.get(K(q, r)).ch = 1; });
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    cells.forEach((c) => { if (c.own >= 0) c.def = c.kind === 'hq' || c.kind === 'hq2' ? 1000 : c.kind === 'fort' ? 860 : Math.round(rnd() * 900); });
    const DIRS = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
    // 盤面の見本に「挑戦」の例を足す（M01）: ボスの例では渦の隣の海を自軍に。挑めるマス = 自軍の隣（中立・敵）
    if (OPT.bossOpen) DIRS.forEach(([dq, dr]) => { const n = cells.get(K(dq, -3 + dr)); if (n && !n.kind) { n.own = OPT.team; if (!n.def) n.def = Math.round(600 + rnd() * 300); } });
    if (OPT.ex === 'enemy') [[1, 0], [1, 2]].forEach(([q, r]) => { const n = cells.get(K(q, r)); n.own = 0; n.def = q === 1 && r === 0 ? 712 : 655; });   // 例: 青嵐のマス (1,1) を挟撃・魚鱗で攻める形
    cells.forEach((c) => { c.ch = 0; });
    cells.forEach((c) => { if (c.own === 0 || ['rock', 'boss', 'hq', 'hq2', 'fort'].includes(c.kind)) return; if (DIRS.some(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return n && n.own === 0; })) c.ch = 1; });
    if (OPT.cap === 'enemy') [[1, 0], [1, -1]].forEach(([q, r]) => { const n = cells.get(K(q, r)); n.own = 0; n.def = 640; });   // 例: 青嵐の (2,-1) を攻めた
    { const bc = cells.get(K(0, -3)); bc.ch = 0 && DIRS.every(([dq, dr]) => { const n = cells.get(K(dq, -3 + dr)); return !n || n.kind === 'rock' || n.own === 0; }) ? 1 : 0; }

    // ---------- 形を作る道具（色つき・平らな面）
    const M4 = (x, y, z, ry, rx, rz, s, sy, sz) => new T.Matrix4().compose(new T.Vector3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new T.Vector3(s == null ? 1 : s, sy == null ? (s == null ? 1 : s) : sy, sz == null ? (s == null ? 1 : s) : sz));
    class B {
      constructor() { this.p = []; this.c = []; }
      add(g, col, m) { const gg = g.index ? g.toNonIndexed() : g; if (m) gg.applyMatrix4(m); const a = gg.attributes.position.array, c = new T.Color(col); for (let i = 0; i < a.length; i += 3) { this.p.push(a[i], a[i + 1], a[i + 2]); this.c.push(c.r, c.g, c.b); } return this; }
      mesh() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, LAMB); m.castShadow = m.receiveShadow = true; return m; }
    }
    const box = (w, h, d) => new T.BoxGeometry(w, h, d).translate(0, h / 2, 0);
    const cyl = (rt, rb, h, seg) => new T.CylinderGeometry(rt, rb, h, seg || 6).translate(0, h / 2, 0);
    const cone = (r, h, seg) => new T.ConeGeometry(r, h, seg || 4).translate(0, h / 2, 0);
    const LAMB = new T.MeshLambertMaterial({ vertexColors: true });
    const glow = (col) => new T.MeshBasicMaterial({ color: col });

    // 天守（本陣の主塔。s = 大きさ）
    function keep(b, x, y, z, s, t) {
      const tc = TEAM[t];
      b.add(cyl(11 * s, 14.5 * s, 7 * s, 4), '#98A2BC', M4(x, y, z, Math.PI / 4));            // 石垣
      b.add(cyl(14.6 * s, 14.9 * s, 1.2 * s, 4), '#6E7896', M4(x, y, z, Math.PI / 4));
      let yy = y + 7 * s; const tiers = [[17, 8, 14], [12.5, 6.5, 10.5], [8.5, 5.5, 7]];
      tiers.forEach(([w, h, d], i) => {
        b.add(box(w * s, h * s, d * s), '#EEF2FA', M4(x, yy, z));
        for (let k = -1; k <= 1; k += 2) { b.add(box(1.6 * s, 2.2 * s, 0.4 * s), '#1C2238', M4(x + k * w * s * 0.24, yy + h * s * 0.45, z + d * s / 2)); b.add(box(0.4 * s, 2.2 * s, 1.6 * s), '#1C2238', M4(x + w * s / 2, yy + h * s * 0.45, z + k * d * s * 0.24)); }
        yy += h * s;
        const rw = Math.hypot(w + 5, d + 5) / 2 * s, rh = (i === 2 ? 6 : 4.2) * s;
        b.add(cyl(i === 2 ? 0.8 * s : rw * 0.45, rw, rh, 4), '#2E3552', M4(x, yy - 0.6 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
        b.add(cyl(rw * 1.02, rw * 1.02, 0.7 * s, 4), '#4A5373', M4(x, yy - 0.9 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
        if (i === 0) for (let k = -1; k <= 1; k += 2) b.add(box(2.6 * s, 5 * s, 0.4 * s), tc[0], M4(x + k * 4.5 * s, yy - 6.4 * s, z + d * s / 2 + 0.3 * s)); // 垂れ幕（チームの色はここだけ）
        if (i < 2) yy += 2.2 * s;
        else { b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x - 2.6 * s, yy + 4 * s, z)); b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x + 2.6 * s, yy + 4 * s, z)); }
      });
      return yy;
    }
    function flag(b, x, y, z, h, t) {
      b.add(cyl(0.45, 0.45, h, 5), '#C6CEDF', M4(x, y, z));
      b.add(box(7, 4.4, 0.5), TEAM[t][0], M4(x + 3.7, y + h - 4.8, z));
      b.add(box(7, 1.2, 0.55), TEAM[t][1], M4(x + 3.7, y + h - 4.8, z));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + h + 0.4, z));
    }
    // 本陣の船着き場（石の台・階段・係船柱）
    function dock(b, x, z, t) {
      b.add(cyl(21.8, 23, 4, 6), '#2E3552', M4(x, -3, z));             // 濡れた石
      b.add(cyl(20.6, 21.8, 5.5, 6), '#6E7896', M4(x, 1, z));
      b.add(new T.CircleGeometry(20.6, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 6.52, z));
      for (let k = 0; k < 3; k++) b.add(box(10, 1.8, 3), k % 2 ? '#6E7896' : '#4A5373', M4(x, 4.7 - k * 1.8, z + 19 + k * 2.6));
      for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i + 30) * Math.PI / 180; b.add(cyl(1.1, 1.3, 2.4, 6), '#1C2238', M4(x + Math.cos(a) * 16.5, 6.5, z + Math.sin(a) * 16.5)); }
      flag(b, x - 15.5, 6.5, z + 6, 20, t);
    }
    function lighthouse(b, x, z, t) {
      for (let i = 0; i < 5; i++) { const a = i * 1.3, rr = 9 + (i % 2) * 3; b.add(new T.DodecahedronGeometry(5 + (i % 3), 0), i % 2 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, 5.5, z + Math.sin(a) * rr, a, a * 0.7, 0, 1, 0.8, 1)); }
      b.add(cyl(9.5, 12, 9, 8), '#98A2BC', M4(x, 6.4, z));
      const tc = TEAM[t]; let y = 15.4;
      const seg = [[8, 7.2, 9, '#EEF2FA'], [7.2, 6.6, 3, tc[0]], [6.6, 5.8, 9, '#EEF2FA'], [5.8, 5.4, 3, '#C6CEDF']];
      seg.forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 8), col, M4(x, y, z)); y += h; });
      b.add(cyl(8, 8, 1.2, 8), '#1C2238', M4(x, y, z)); y += 1.2;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.add(box(0.5, 2.6, 0.5), '#1C2238', M4(x + Math.cos(a) * 7.6, y, z + Math.sin(a) * 7.6)); }
      b.add(cyl(4.6, 4.6, 0.8, 8), '#2E3552', M4(x, y + 6.2, z));
      b.add(cone(5.4, 4, 8), '#2E3552', M4(x, y + 7, z));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + 11.4, z));
      flag(b, x + 13, 9, z - 4, 18, t);
      return y;
    }
    function fort(b, x, z, t) {
      const tc = TEAM[t], rr = 17.5;
      for (let i = 0; i < 6; i++) {
        const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180;
        const x0 = Math.cos(a0) * rr, z0 = Math.sin(a0) * rr, x1 = Math.cos(a1) * rr, z1 = Math.sin(a1) * rr;
        const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, ry = -Math.atan2(z1 - z0, x1 - x0), len = Math.hypot(x1 - x0, z1 - z0);
        b.add(box(len, 4, 4.4), '#2E3552', M4(x + mx, -3, z + mz, ry));
        b.add(box(len, 10, 3.6), '#6E7896', M4(x + mx, 1, z + mz, ry));
        for (let k = 0; k < 4; k++) b.add(box(2.2, 2, 3.7), '#98A2BC', M4(x + mx + Math.cos(ry) * (k - 1.5) * len / 4.6, 11, z + mz - Math.sin(ry) * (k - 1.5) * len / 4.6, ry));
        if (i === 1 || i === 4) b.add(box(4.5, 6.5, 0.4), tc[0], M4(x + mx * 1.12, 3.2, z + mz * 1.12, ry));
        if (i === 0 || i === 2 || i === 3 || i === 5) b.add(cyl(0.9, 0.9, 4.5, 6), '#1C2238', M4(x + mx * 1.06, 8.2, z + mz * 1.06, ry, Math.PI / 2));
        b.add(cyl(4.6, 5.4, 14.5, 8), '#98A2BC', M4(x + x0, -2, z + z0));
        b.add(cyl(5.2, 5.2, 1.4, 8), '#6E7896', M4(x + x0, 12.5, z + z0));
        for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; b.add(box(1.8, 1.8, 1.8), '#C6CEDF', M4(x + x0 + Math.cos(a) * 4.4, 13.9, z + z0 + Math.sin(a) * 4.4, -a)); }
      }
      b.add(new T.CircleGeometry(16, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#4A5373', M4(x, 8.8, z));
      keep(b, x, 8.8, z, 0.5, t);
      flag(b, x + 2, 23, z, 12, t);
    }
    function toride(b, x, z, t) {
      const tc = TEAM[t];
      for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A2E22', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
      for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#9A6A44' : '#6E4630', M4(x + k * 3.3, 6, z));
      for (let i = 0; i < 6; i++) {
        if (i === 1) continue; const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13.2;
        for (let k = 0; k < 5; k++) { const f = (k + 0.5) / 5, px = Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, pz = Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f;
          b.add(cyl(0.9, 1, 4.6 + (k % 2), 5), '#6E4630', M4(x + px, 7.6, z + pz)); b.add(cone(0.95, 1.6, 5), '#9A6A44', M4(x + px, 12.2 + (k % 2), z + pz)); }
      }
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; b.add(box(1, 12, 1), '#4A2E22', M4(x - 2 + Math.cos(a) * 4, 7.6, z - 2 + Math.sin(a) * 4)); }
      b.add(box(9, 1.2, 9), '#9A6A44', M4(x - 2, 19.6, z - 2));
      for (let k = -1; k <= 1; k += 2) { b.add(box(9, 2.2, 0.6), '#6E4630', M4(x - 2, 20.8, z - 2 + k * 4.2)); b.add(box(0.6, 2.2, 9), '#6E4630', M4(x - 2 + k * 4.2, 20.8, z - 2)); }
      b.add(cyl(0.6, 7.6, 4.6, 4), '#4A2E22', M4(x - 2, 23, z - 2, Math.PI / 4));
      b.add(box(5, 3, 0.4), tc[0], M4(x - 2, 15.5, z + 2.8));
      flag(b, x + 7, 7.6, z + 6, 15, t);
    }
    // 2 点をつなぐ棒（柱・筋かい・クレーン）
    function beam(b, x0, y0, z0, x1, y1, z1, r, col, seg) {
      const d = new T.Vector3(x1 - x0, y1 - y0, z1 - z0), L = d.length();
      const g = new T.CylinderGeometry(r, r, L, seg || 4).translate(0, L / 2, 0);
      const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      b.add(g, col, new T.Matrix4().compose(new T.Vector3(x0, y0, z0), q, new T.Vector3(1, 1, 1)));
    }
    const GLOWS = []; // 灯（光る部分）: [x, y, z, 半径, 高さ]
    const BEAMS = []; // 回る光の帯: [x, y, z, 長さ]
    const gable = (w, h, d) => new T.CylinderGeometry(h, h, w, 3).rotateZ(Math.PI / 2).rotateX(Math.PI / 2 * 0).translate(0, h / 2, 0).scale(1, 1, d / (h * 1.732));
    // 本陣 = 港（石の岸壁・防波堤と小さな港の灯・倉庫・クレーン・停泊する船）
    function port(b, x, z, t, rot) {
      const ca = Math.cos(rot || 0), sa = Math.sin(rot || 0), tc = TEAM[t];
      const P = (lx, ly, lz, ry, rx, rz, s1, s2, s3) => M4(x + lx * ca + lz * sa, ly, z - lx * sa + lz * ca, (ry || 0) + (rot || 0), rx, rz, s1, s2, s3);
      const quay = (lx, lz, w, d) => { b.add(box(w + 0.8, 3.4, d + 0.8), '#2E3552', P(lx, -3, lz)); b.add(box(w, 6.6, d), '#6E7896', P(lx, -2.6, lz)); b.add(box(w - 0.6, 0.3, d - 0.6), '#98A2BC', P(lx, 4, lz)); };
      quay(0, -10.5, 38, 11);            // 奥の岸壁
      quay(-15.5, 3, 7, 18);             // 左の突堤
      quay(15.5, 0, 6, 13);              // 右の防波堤
      b.add(box(5, 5.6, 6), '#4A5373', P(14, -2.6, 9, -0.5)); b.add(box(4.6, 0.3, 5.6), '#98A2BC', P(14, 3, 9, -0.5));
      // 防波堤の先の港の灯（紅白）
      b.add(cyl(1.7, 2.1, 3, 8), '#EEF2FA', P(13.5, 3.3, 10)); b.add(cyl(1.6, 1.7, 2.2, 8), '#E8364A', P(13.5, 6.3, 10)); b.add(cyl(1.5, 1.6, 2, 8), '#EEF2FA', P(13.5, 8.5, 10));
      b.add(cone(2, 1.6, 8), '#2E3552', P(13.5, 12, 10));
      { const m = P(13.5, 0, 10); const v = new T.Vector3().setFromMatrixPosition(m); GLOWS.push([v.x, 11.2, v.z, 1.3, 1.6]); }
      // 階段（左の突堤の内側）
      for (let k = 0; k < 3; k++) b.add(box(2.4, 1.4, 5), k % 2 ? '#6E7896' : '#4A5373', P(-10.8 - k * 0.1 + k * 2.2 * 0, 2.6 - k * 1.4, 6 + 0));
      // 倉庫（白壁・切妻屋根・扉）
      b.add(box(15, 6.5, 7.5), '#C6CEDF', P(-5, 4, -11.5)); b.add(box(15.6, 0.8, 8.1), '#98A2BC', P(-5, 10.5, -11.5));
      b.add(new T.CylinderGeometry(4.6, 4.6, 16.4, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', P(-5, 13.1, -11.5, 0, 0, 0, 1, 0.75, 1));
      for (let k = -1; k <= 1; k++) b.add(box(2.6, 3.8, 0.4), '#2A1A16', P(-5 + k * 4.6, 4, -7.6));
      // クレーン（木の柱と腕・つり荷）
      b.add(box(3.4, 1.6, 3.4), '#4A2E22', P(9, 4, -10));
      { const a = P(9, 5.6, -10), c = P(9, 17, -10), e = P(6, 15, 2), v0 = new T.Vector3().setFromMatrixPosition(a), v1 = new T.Vector3().setFromMatrixPosition(c), v2 = new T.Vector3().setFromMatrixPosition(e);
        beam(b, v0.x, 5.6, v0.z, v1.x, 17, v1.z, 0.8, '#6E4630'); beam(b, v1.x, 16, v1.z, v2.x, 15, v2.z, 0.6, '#9A6A44'); beam(b, v2.x, 9, v2.z, v2.x, 15, v2.z, 0.15, '#1C2238');
        b.add(box(2.6, 2.2, 2.6), '#9A6A44', M4(v2.x, 6.8, v2.z)); }
      // 荷（木箱と樽）・係船柱
      [[-14, -7], [-12, -8.5], [-13.5, -9.5]].forEach(([lx, lz], i) => b.add(box(2.4, 2.4 - i * 0.4, 2.4), i % 2 ? '#6E4630' : '#9A6A44', P(lx, 4, lz, i * 0.4)));
      [[-12.5, -2], [-12.5, 6], [-12.5, 11], [12.8, -4], [12.8, 3], [6, -5.4], [-4, -5.4]].forEach(([lx, lz]) => b.add(cyl(0.8, 1, 1.8, 6), '#1C2238', P(lx, 4, lz)));
      // 停泊する船（帆にチームの帯）
      const sx = 1, sz = 3;
      b.add(box(6.4, 3.6, 14), '#4A2E22', P(sx, -2.2, sz)); b.add(box(6.8, 1, 14.4), '#6E4630', P(sx, 1.2, sz));
      b.add(new T.CylinderGeometry(0.2, 3.4, 6, 4).rotateY(Math.PI / 4).rotateX(Math.PI / 2), '#4A2E22', P(sx, 0.4, sz + 9.5, 0, 0, 0, 1, 0.55, 1));
      b.add(box(5.6, 0.3, 13.4), '#9A6A44', P(sx, 2, sz)); b.add(box(4, 2.6, 3.6), '#6E4630', P(sx, 2.2, sz - 4.6));
      b.add(cyl(0.35, 0.45, 15, 5), '#4A2E22', P(sx, 2, sz + 1));
      b.add(box(9, 6.6, 0.35), '#EEF2FA', P(sx, 6.2, sz + 1.3)); b.add(box(9.1, 1.5, 0.4), tc[0], P(sx, 9.2, sz + 1.3));
      b.add(box(2.6, 1.6, 0.3), tc[0], P(sx + 1.3, 15.6, sz + 1));
      b.add(box(3, 1.2, 6), '#6E4630', P(-8, -0.6, 11)); // 小舟
      // 本陣の大きな旗
      { const v = new T.Vector3().setFromMatrixPosition(P(-17, 0, -12)); flag(b, v.x, 4, v.z, 24, t); }
    }
    // 要塞 = 海から立つ大きな石の灯台（石の台座・胸壁・大砲・灯台守の家・回る光）
    function lightFort(b, x, z, t) {
      const tc = TEAM[t];
      b.add(cyl(17.5, 19, 4, 12), '#2E3552', M4(x, -3, z));
      b.add(cyl(16, 17.5, 8, 12), '#6E7896', M4(x, 1, z));
      b.add(new T.CircleGeometry(15.8, 12).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 9.02, z));
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; if (i % 2) b.add(box(2.6, 2.2, 1.6), '#98A2BC', M4(x + Math.cos(a) * 15.6, 9, z + Math.sin(a) * 15.6, -a + Math.PI / 2)); }
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 8; b.add(new T.CylinderGeometry(0.8, 1, 5, 6).rotateZ(Math.PI / 2), '#1C2238', M4(x + Math.cos(a) * 15.2, 10.2, z + Math.sin(a) * 15.2, -a)); }
      for (let k = 0; k < 2; k++) { const a = k ? 2.2 : 0.9; b.add(box(3.6, 5.4, 0.4), tc[0], M4(x + Math.cos(a) * 17.2, 2.6, z + Math.sin(a) * 17.2, -a + Math.PI / 2)); }
      // 灯台守の家
      b.add(box(8, 4.6, 6.4), '#C6CEDF', M4(x - 7.5, 9, z + 5)); b.add(new T.CylinderGeometry(3.6, 3.6, 8.6, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', M4(x - 7.5, 15.3, z + 5, 0, 0, 0, 1, 0.65, 1));
      b.add(box(1.8, 2.8, 0.3), '#2A1A16', M4(x - 7.5, 9, z + 8.3));
      // 塔（白と石の段・チームの帯）
      const tx = x + 2.5, tz = z - 2.5; let y = 9;
      [[7.4, 6.8, 10, '#EEF2FA'], [6.8, 6.5, 2.6, tc[0]], [6.5, 5.8, 10, '#EEF2FA'], [5.8, 5.6, 2, '#98A2BC']].forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 10), col, M4(tx, y, tz)); y += h; });
      for (let k = 0; k < 3; k++) b.add(box(1.3, 2, 0.4), '#1C2238', M4(tx, 12 + k * 7, tz + 7 - k * 0.6));
      b.add(cyl(7.2, 7.2, 1.2, 10), '#1C2238', M4(tx, y, tz)); y += 1.2;
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; b.add(box(0.45, 2.2, 0.45), '#1C2238', M4(tx + Math.cos(a) * 6.8, y, tz + Math.sin(a) * 6.8)); }
      GLOWS.push([tx, y + 2.6, tz, 3.8, 5.2]); BEAMS.push([tx, y + 2.6, tz, 90]);
      b.add(cyl(4.6, 4.6, 0.8, 10), '#2E3552', M4(tx, y + 5.2, tz)); b.add(cone(5, 3.8, 10), '#2E3552', M4(tx, y + 6, tz));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(tx, y + 10.2, tz));
      flag(b, x + 11, 9, z + 8, 12, t);
      return y + 11;
    }
    // 砦 = 杭の上の小さな灯台（板の台・低い柵・木組みの灯台）
    function lightToride(b, x, z, t) {   // 12-12 先生: 配色は基本グレーと自チームの色（コマと同じ）
      const tc = TEAM[t];
      for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A5373', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
      for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#98A2BC' : '#6E7896', M4(x + k * 3.3, 6, z));
      for (const i of [0, 3, 4]) { const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13;
        for (let k = 0; k < 4; k++) { const f = (k + 0.5) / 4; b.add(cyl(0.8, 0.9, 3.4, 5), '#6E7896', M4(x + Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, 7.6, z + Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f)); } }
      // 灯台の骨組み（4 本脚・筋かい）
      const cx = x - 1.5, cz = z - 1.5, H = 17, y0 = 7.6, R0 = 5.4, R1 = 2.4;
      const leg = (i, h) => { const a = Math.PI / 4 + i * Math.PI / 2, r = R0 + (R1 - R0) * h / H; return [cx + Math.cos(a) * r, y0 + h, cz + Math.sin(a) * r]; };
      for (let i = 0; i < 4; i++) { const [a0, b0, c0] = leg(i, 0), [a1, b1, c1] = leg(i, H); beam(b, a0, b0, c0, a1, b1, c1, 0.7, '#6E7896');
        const [p0, q0, r0] = leg(i, 1.5), [p1, q1, r1] = leg((i + 1) % 4, 9), [p2, q2, r2] = leg((i + 1) % 4, 1.5), [p3, q3, r3] = leg(i, 9);
        beam(b, p0, q0, r0, p1, q1, r1, 0.35, '#98A2BC'); beam(b, p2, q2, r2, p3, q3, r3, 0.35, '#98A2BC'); }
      b.add(box(6.6, 1, 6.6), '#C6CEDF', M4(cx, y0 + H, cz));
      b.add(box(5.8, 1.4, 0.4), tc[1], M4(cx, y0 + H - 1.4, cz + 3.4));
      GLOWS.push([cx, y0 + H + 2.2, cz, 1.9, 2.6, tc[0]]);   // 灯 = 自チームの色に光る
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; b.add(box(0.5, 2.8, 0.5), '#4A5373', M4(cx + Math.cos(a) * 2.6, y0 + H + 1, cz + Math.sin(a) * 2.6)); }
      b.add(cone(4.4, 2.8, 4), tc[1], M4(cx, y0 + H + 3.8, cz, Math.PI / 4));
      flag(b, x + 8, 7.6, z + 5, 14, t);
      return y0 + H + 7;
    }
    // 西洋の城（本陣の型。石の主塔・角の丸い塔 4 本と尖り屋根・門）
    function euroCastle(b, x, y, z, t) {
      const tc = TEAM[t];
      b.add(box(18, 9, 18), '#98A2BC', M4(x, y, z));
      for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const a = i * Math.PI / 2, f = (k - 1.5) * 4.2; b.add(box(2, 2, 1.6), '#C6CEDF', M4(x + Math.cos(a) * 8.6 - Math.sin(a) * f, y + 9, z + Math.sin(a) * 8.6 + Math.cos(a) * f, -a + Math.PI / 2)); }
      b.add(box(10, 14, 10), '#C6CEDF', M4(x - 1, y + 9, z - 1));
      for (let k = 0; k < 3; k++) { b.add(box(1.4, 2.4, 0.4), '#1C2238', M4(x - 4 + k * 3, y + 17, z + 4.1)); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; b.add(box(1.8, 1.8, 1.8), '#EEF2FA', M4(x - 1 + Math.cos(a) * 5, y + 23, z - 1 + Math.sin(a) * 5, -a)); }
      b.add(cone(5.8, 7, 8), '#2E3552', M4(x - 1, y + 24.8, z - 1));
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, px = x + Math.cos(a) * 11.5, pz = z + Math.sin(a) * 11.5;
        b.add(cyl(3.4, 3.8, 15, 8), '#C6CEDF', M4(px, y, pz)); b.add(cyl(4, 4, 1, 8), '#98A2BC', M4(px, y + 15, pz)); b.add(cone(4.4, 6.5, 8), '#2E3552', M4(px, y + 16, pz));
        b.add(box(0.9, 1.8, 0.3), '#1C2238', M4(px + Math.cos(a) * 3.6, y + 10, pz + Math.sin(a) * 3.6, -a + Math.PI / 2)); }
      b.add(box(5, 6.4, 0.6), '#2A1A16', M4(x, y, z + 9)); b.add(cyl(2.5, 2.5, 0.6, 8, ).rotateX(Math.PI / 2), '#2A1A16', M4(x, y + 6.4, z + 9.3));
      for (let k = -1; k <= 1; k += 2) b.add(box(2.6, 5.4, 0.4), tc[0], M4(x + k * 5.5, y + 2.5, z + 9.2));
      flag(b, x - 1, y + 31.8, z - 1, 8, t);
      return y + 40;
    }
    function rocks(b, x, z, seed) {
      sd = seed; for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, rr = i ? 5 + rnd() * 10 : 0, h = i ? 0.6 + rnd() * 0.8 : 1.6, s = i ? 3 + rnd() * 4 : 7.5;
        const g = new T.DodecahedronGeometry(s, 0); b.add(g, rnd() > 0.5 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, -1, z + Math.sin(a) * rr, rnd() * 6, rnd() * 0.6, rnd() * 0.6, 1, h * 1.4, 1)); }
    }

    // ---------- three.js の準備
    const renderer = new T.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(3, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.BasicShadowMap;
    stage.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', touchAction: 'none' });
    const scene = new T.Scene(); scene.background = new T.Color('#050B1E'); scene.fog = new T.Fog('#0A1530', 900, 2600);
    const camera = new T.PerspectiveCamera(30, 1, 10, 6000);
    const SUN = new T.Vector3(-0.42, 0.34, -0.84).normalize(); // 夜明けの方角（空の紅・光の道）
    const KEY = new T.Vector3(-0.5, 0.78, 0.38).normalize();
    scene.add(new T.HemisphereLight('#8EA4DA', '#241A3A', 0.62));
    const rim = new T.DirectionalLight('#FF6A4A', 0.55); rim.position.copy(SUN).multiplyScalar(400); scene.add(rim);
    const sun = new T.DirectionalLight('#FFE6D0', 0.72); sun.position.copy(KEY).multiplyScalar(400); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 10, far: 1200 }); sun.shadow.bias = -0.0015; scene.add(sun); scene.add(sun.target);

    // 空（紅の残光は太陽の向きに・横縞で切る）
    const sky = new T.Mesh(new T.SphereGeometry(4000, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
      uniforms: { sun: { value: SUN } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vD; uniform vec3 sun;
      void main(){ float h = vD.y; vec2 a = normalize(vD.xz), s = normalize(sun.xz); float az = max(dot(a,s),0.);
        vec3 c = mix(vec3(.04,.08,.19), vec3(.008,.02,.06), smoothstep(0.,.5,h));
        float g = pow(az, 18.) * exp(-max(h,0.)*16.); c = mix(c, vec3(.69,.12,.21), clamp(g*1.4,0.,1.)); c = mix(c, vec3(1.,.35,.24), clamp(g*g*1.3,0.,1.));
        float st = step(.5, fract(h*90.)); c = mix(c, vec3(.43,.08,.19), g*.5*st*step(.01,h));
        if (h < 0.) c = vec3(.02,.04,.12);
        gl_FragColor = vec4(c,1.); }` }));
    sky.renderOrder = -1; scene.add(sky);

    // ---------- 海（平らな水面。マス・持ち主・波・きらめき・泡・渦はここで描く）
    const OWN_D = new Uint8Array(32 * 32 * 4);
    const ownTex = (() => { const N = 32, d = OWN_D; cells.forEach((c) => { const i = ((c.r + 16) * N + (c.q + 16)) * 4; d[i] = c.own + 1; d[i + 1] = c.ch; d[i + 2] = c.kind === 'rock' ? 1 : 0; d[i + 3] = 255; });
      const t = new T.DataTexture(d, N, N, T.RGBAFormat); t.magFilter = t.minFilter = T.NearestFilter; t.needsUpdate = true; return t; })();
    const FOAM = []; const foamAt = (q, r, rad) => { const [x, z] = W3(q, r); FOAM.push(new T.Vector4(x, z, rad, 0)); };
    foamAt(-2, 1, 22.6); foamAt(3, -1, 22.6); foamAt(0, 0, 18.6); foamAt(2, 2, 13); foamAt(-3, -1, 13); foamAt(1, -4, 13);
    [[-3, 3], [2, 1]].forEach(([q, r]) => { const [x, z] = W3(q, r); for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; FOAM.push(new T.Vector4(x + Math.cos(a) * rr, z + Math.sin(a) * rr, 1.6, 1)); } });
    while (FOAM.length < 32) FOAM.push(new T.Vector4(0, 0, -99, 0));
    while (FOAM.length < 24) FOAM.push(new T.Vector4(0, 0, -99, 0));
    const bossXZ = W3(0, -3);
    const U = { uBd: { value: 2 }, uT: { value: 0 }, uOwn: { value: ownTex }, uSun: { value: SUN }, uFoam: { value: FOAM }, uBoss: { value: new T.Vector4(bossXZ[0], bossXZ[1], 23, 1) }, uHole: { value: new T.Vector4(0, 0, 0, 0) },
      uTeamA: { value: TEAM.map((t) => new T.Color(t[0])) }, uTeamM: { value: TEAM.map((t) => new T.Color(t[2])) }, uTeamS: { value: TEAM.map((t) => new T.Color(t[3])) }, uTeamD: { value: TEAM.map((t) => new T.Color(t[4])) } };
    const waterMat = new T.MeshLambertMaterial({ color: '#0A1530' });
    waterMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
    varying vec3 vW; uniform float uT; uniform sampler2D uOwn; uniform vec3 uSun; uniform vec4 uFoam[32]; uniform vec4 uBoss; uniform vec4 uHole; uniform float uBd; uniform vec3 uTeamA[6]; uniform vec3 uTeamM[6]; uniform vec3 uTeamS[6]; uniform vec3 uTeamD[6];
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
    vec2 hround(vec2 a){ vec3 c=vec3(a.x,-a.x-a.y,a.y), rc=floor(c+.5), d=abs(rc-c); if(d.x>d.y&&d.x>d.z) rc.x=-rc.y-rc.z; else if(d.y>d.z) rc.y=-rc.x-rc.z; else rc.z=-rc.x-rc.y; return vec2(rc.x,rc.z); }
    vec4 cellAt(vec2 h){ vec2 uv=(h+16.5)/32.; if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) return vec4(0.); return texture2D(uOwn, uv)*255.; }
    vec3 wCol; vec3 wGlint;`).replace('vec4 diffuseColor = vec4( diffuse, opacity );', `vec4 diffuseColor = vec4( diffuse, opacity );
    { vec2 p = vW.xz; float t = uT; if (length(p - uHole.xy) < uHole.z) discard;
      vec2 hf = vec2((0.57735*p.x - p.y/3.)/25., (2./3.*p.y)/25.); vec2 h = hround(hf);
      vec2 cc = vec2(43.30127*(h.x+h.y/2.), 37.5*h.y), l = p - cc;
      float a0 = l.x, a1 = dot(l, vec2(.5,.8660254)), a2 = dot(l, vec2(-.5,.8660254));
      float m = max(abs(a0), max(abs(a1), abs(a2))); float ed = 21.6506 - m;
      vec2 nd = abs(a0)>=m-1e-4 ? vec2(sign(a0),0.) : abs(a1)>=m-1e-4 ? vec2(0.,sign(a1)) : vec2(-sign(a2), sign(a2));
      vec4 me = cellAt(h), nb = cellAt(h + nd);
      float fw = max(fwidth(ed), .02);
      float inB = step(254., me.a);
      float dist = length(cameraPosition - vW);
      // 水の地色: ゆっくり動く濃淡を 3 段に（床に見せない）
      float sw = n2(p*.011 + vec2(t*.02, -t*.015)) * .6 + n2(p*.045 - vec2(t*.05, 0.)) * .4;
      int ow = int(me.r + .5) - 1;
      vec3 tA = vec3(0.), tM = vec3(0.), tS = vec3(0.), tD = vec3(0.);
      for (int i = 0; i < 6; i++) if (i == ow) { tA = uTeamA[i]; tM = uTeamM[i]; tS = uTeamS[i]; tD = uTeamD[i]; }
      vec3 c = sw < .42 ? vec3(.020,.043,.118) : sw < .7 ? vec3(.039,.082,.188) : vec3(.059,.122,.271);
      if (ow >= 0) c = sw < .64 ? tD : tS;
      if (inB < .5) c = sw < .62 ? vec3(.020,.043,.118) : vec3(.039,.082,.188);
      // 波頭: 1 ドットの細い横線が切れ切れに流れる
      float fz = max(fwidth(p.y), .05), ln = p.y / 8.;
      float lane = floor(ln), ly = (fract(ln) - .5) * 8.;
      float ph = h21(vec2(lane, 3.));
      float segx = fract(p.x / 46. + ph * 9. + t * (.035 + ph * .05) + sin(lane * .9 + t * .5) * .08);
      float wmask = (1. - step(fz * .9, abs(ly - sin(p.x*.05 + lane)*1.2))) * step(.74, segx) * step(.35, n2(vec2(p.x*.02 - t*.1, lane*1.3)));
      vec3 crest = ow >= 0 ? tM : (n2(vec2(lane, p.x*.01)) > .5 ? vec3(.118,.29,.478) : vec3(.165,.431,.604));
      c = mix(c, crest, wmask * (1. - step(1300., dist)));
      // マスの線: 1 ドット幅。持ち主の変わる辺はチームの色で太く
      int no = int(nb.r + .5) - 1;
      if (inB > .5) {
        float edgeL = 1. - step(fw*1.05, ed);
        vec3 lc = ow >= 0 ? (no == ow ? tS : tM) : vec3(.059,.122,.271);
        float fade = 1. - step(1500., dist);
        c = mix(c, lc, edgeL * fade);
        if (ow >= 0 && no != ow) {
          if (uBd < 1.5) c = mix(c, tA, (1. - step(fw*2.1, ed)) * fade);
          else if (uBd < 2.5) c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade);
          else if (uBd < 3.5) { float along = dot(l, vec2(-nd.y, nd.x)) + h.x*13. + h.y*29.;
            float fb = (1. - step(fw*1.7, ed)) * step(.38, n2(vec2(along*.32 - t*.9, ed*.4 + t*.3)));
            c = mix(c, tA, step(fw*1.7, ed) * (1. - step(fw*2.8, ed)) * fade);
            c = mix(c, vec3(.867,.957,1.), fb * fade); }
          else { float gl = 1. - smoothstep(0., 7., ed); c = mix(c, tM, step(.5, gl) * fade); c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade); }
        }
        // 挑めるマス: シアンの点線（流れる）
        if (me.g > .5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 - t*.35));
          float band = step(fw*2.2, ed) * (1. - step(fw*4.2, ed)); c = mix(c, vec3(0.,.898,1.), band * dsh); }
        // コマを動かせるマス（緑）・一騎打ちで取れるマス（黄）: 流れる点線
        if (me.b > 1.5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 + (me.b > 2.5 ? -t : t)*.5));
          float band = step(fw*2.2, ed) * (1. - step(fw*4.8, ed)); c = mix(c, me.b > 2.5 ? vec3(1.,.757,.353) : vec3(.239,.949,.604), band * dsh); }
      }
      // ボスの渦
      float bd = length(p - uBoss.xy);
      if (bd < uBoss.z + 6.) { float ang = atan(p.y - uBoss.y, p.x - uBoss.x);
        float sp = fract(ang/6.2832*3. + log(bd + 1.)*1.5 - t*.45);
        float inside = 1. - smoothstep(uBoss.z - 4., uBoss.z + 4., bd);
        c = mix(c, vec3(.008,.02,.059), inside * (1. - smoothstep(0., 16., bd)) * .9);
        c = mix(c, vec3(.118,.29,.478), inside * step(.82, sp) * smoothstep(3., 9., bd));
        c = mix(c, vec3(.867,.957,1.), inside * step(.94, sp) * smoothstep(12., 20., bd) * step(.4, n2(p*.3 + t)));
        c = mix(c, vec3(0.,.898,1.), step(abs(bd - uBoss.z - 2.), 1.2) * step(.5, fract(ang*3.8197 + t*.3)) * .9); }
      // 泡: 建物と岩のまわり（ちぎれた白い輪）
      float fo = 0.;
      for (int i = 0; i < 32; i++) { vec4 f = uFoam[i]; if (f.z < 0.) continue; float d = length(p - f.xy) - f.z;
        float wdt = f.w > .5 ? 1.4 : 2.2; float br = step(.5, n2(vec2(atan(p.y-f.y, p.x-f.x)*(f.w>.5?2.:7.), t*.8) + p*.06));
        fo = max(fo, (1. - step(wdt, d)) * step(-.6, d) * br);
        if (f.w < .5) { float rp = fract(t*.18 + float(i)*.37); fo = max(fo, step(abs(d - 4. - rp*10.), .7) * (1. - rp) * step(.55, n2(vec2(atan(p.y-f.y,p.x-f.x)*9., float(i))))); } }
      c = mix(c, vec3(.867,.957,1.), fo * .95);
      // 夜明けの光の道: カメラから太陽の向きにならぶ紅と橙の短い線
      vec2 vd = normalize(vW.xz - cameraPosition.xz); float al = dot(vd, normalize(uSun.xz));
      float col = smoothstep(.93, .995, al) * smoothstep(80., 420., dist);
      float dash = step(.62, fract(p.x*.06 + h21(vec2(floor(p.y/3.), 9.))*5. + t*.25)) * step(.5, h21(vec2(floor(p.y/3.), floor(t*1.5))));
      wGlint = col * dash * mix(vec3(.69,.12,.21), vec3(1.,.54,.23), smoothstep(.97,.995,al));
      // 小さなきらめき（ときどき点く白とシアンの 1 ドット）
      vec2 sg = floor(p / 7.); float sk = h21(sg); vec2 sl = (fract(p / 7.) - .5) * 7.; float on = step(.93, sk) * step(.7, fract(t*.5 + sk*13.)) * (1. - step(max(fwidth(p.x), fz) * .7, max(abs(sl.x), abs(sl.y))));
      wGlint += on * (1. - smoothstep(300., 1200., dist)) * (sk > .993 ? vec3(.9) : vec3(.3,.75,.85));
      wCol = c; }`).replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive;')
      .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', 'gl_FragColor = vec4( wCol * mix(.6, 1., getShadowMask()) + wGlint, 1. );');
    };
    waterMat.extensions = { derivatives: true };
    const water = new T.Mesh(new T.PlaneGeometry(9000, 9000, 1, 1).rotateX(-Math.PI / 2), waterMat); water.receiveShadow = true; scene.add(water);

    // ---------- 建物・岩・防材・灯浮標
    const tagPts = [];
    const tag = (name, x, y, z) => tagPts.push({ name, v: new T.Vector3(x, y, z) });
    {
      const b = new B();
      let [x, z] = W3(-2, 1); dock(b, x, z, 0); const ky = keep(b, x + 2, 6.5, z - 2, 1, 0); tag('本陣（天守）', x, ky + 10, z);
      [x, z] = W3(3, -1); dock(b, x, z, 3); const ey = euroCastle(b, x, 6.5, z, 3); tag('本陣（西洋の城）', x, ey + 2, z);
      [x, z] = W3(0, 0); const fy = lightFort(b, x, z, 0); tag('要塞（灯台）', x + 2.5, fy + 4, z - 2.5);
      [x, z] = W3(-3, 3); const ty = lightToride(b, x, z, 0); tag('砦（小さな灯台）', x - 1.5, ty + 3, z - 1.5);
      [x, z] = W3(2, 1); lightToride(b, x, z, 3);
      [x, z] = W3(2, 2); rocks(b, x, z, 11); tag('岩礁', x, 16, z);
      [x, z] = W3(-3, -1); rocks(b, x, z, 23);
      [x, z] = W3(1, -4); rocks(b, x, z, 5);
      scene.add(b.mesh());
    }
    // 境界線の形（切り替えで見せ分け）: 防材 = 丸太と浮き・ロープ = 浮きを細い綱でつなぐ
    const boomMesh = (() => { const b = new B();
      cells.forEach((c) => {
        if (c.own < 0 || c.kind) return;
        DIRS.forEach(([dq, dr], i) => {
          const n = cells.get(K(c.q + dq, c.r + dr)); if (!n || n.own === c.own || n.kind === 'rock' || n.kind === 'boss') return;
          const [cx, cz] = W3(c.q, c.r), [nx, nz] = W3(c.q + dq, c.r + dr), mx = (cx + nx) / 2, mz = (cz + nz) / 2;
          const dx = nx - cx, dz = nz - cz, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
          const ex = -uz, ez = ux, ry = Math.atan2(-ez, ex), off = 2.4;
          for (let k = -1; k <= 1; k++) { const px = mx - ux * off + ex * k * 7.3, pz = mz - uz * off + ez * k * 7.3;
            b.add(new T.CylinderGeometry(1.15, 1.15, 6.6, 6).rotateZ(Math.PI / 2), k ? '#6E4630' : '#9A6A44', M4(px, 0.35, pz, ry));
            b.add(new T.IcosahedronGeometry(1.1, 0), TEAM[c.own][1], M4(px + ex * 3.6, 0.9, pz + ez * 3.6)); }
          for (let k = -1; k <= 1; k += 2) b.add(cyl(0.9, 1.1, 5.5, 5), '#4A2E22', M4(mx - ux * off + ex * k * 11.6, -1.5, mz - uz * off + ez * k * 11.6));
        });
      });
      const m = b.mesh(); scene.add(m); return m; })();
    const ropeMesh = (() => { const b = new B();
      cells.forEach((c) => {
        if (c.own < 0 || c.kind === 'hq' || c.kind === 'hq2') return;
        DIRS.forEach(([dq, dr]) => {
          const n = cells.get(K(c.q + dq, c.r + dr)); if (!n || n.own === c.own) return;
          const [cx, cz] = W3(c.q, c.r), [nx, nz] = W3(c.q + dq, c.r + dr), mx = (cx + nx) / 2, mz = (cz + nz) / 2;
          const dx = nx - cx, dz = nz - cz, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len, ex = -uz, ez = ux, off = 2.2;
          beam(b, mx - ux * off - ex * 12, 0.7, mz - uz * off - ez * 12, mx - ux * off + ex * 12, 0.7, mz - uz * off + ez * 12, 0.22, '#C6CEDF', 4);
          for (let k = -2; k <= 2; k++) { const px = mx - ux * off + ex * k * 5.2, pz = mz - uz * off + ez * k * 5.2;
            b.add(cyl(1, 1.3, 1.6, 6), TEAM[c.own][k % 2 ? 1 : 0], M4(px, -0.3, pz)); b.add(cyl(0.2, 0.2, 1.4, 4), '#1C2238', M4(px, 1.3, pz)); }
        });
      });
      const m = b.mesh(); m.castShadow = false; scene.add(m); return m; })();
    tag('ボス（ダイオウイカ）', bossXZ[0], 34, bossXZ[1]);
    const BUOY = {};
    // 灯浮標（マスの角に 6 つ。守り 1000 で 6 つ点く）
    {
      const pts = []; cells.forEach((c) => { if (c.own < 0 || c.kind === 'hq' || c.kind === 'hq2' || c.kind === 'fort') return; const n = Math.round(Math.min(1000, c.def) / 1000 * 6), [x, z] = W3(c.q, c.r);
        for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i) * Math.PI / 180; pts.push([x + Math.cos(a) * 18.6, z + Math.sin(a) * 18.6, i < n, c.own]); } });
      const body = new T.InstancedMesh(new T.CylinderGeometry(1.3, 1.8, 3.6, 6).translate(0, 0.6, 0), new T.MeshLambertMaterial({ color: '#2E3552' }), pts.length);
      const lamp = new T.InstancedMesh(new T.BoxGeometry(1.7, 1.7, 1.7), new T.MeshBasicMaterial({ color: '#ffffff' }), pts.length);
      pts.forEach(([x, z, lit, t], i) => { body.setMatrixAt(i, M4(x, 0, z)); lamp.setMatrixAt(i, M4(x, 3.3, z, Math.PI / 4)); lamp.setColorAt(i, new T.Color(lit ? '#FFC15A' : '#16305E')); });
      body.castShadow = true; scene.add(body, lamp); BUOY.pts = pts; BUOY.body = body; BUOY.lamp = lamp;
    }
    // ボス: M11 と同じ形（12-14 先生）= Codex の渦を漏斗に貼って回す＋ボスのドット絵（Codex）を縁から厚くした立体。海は渦の所だけくり抜く（uHole）
    const BC = (() => {
      const g = new T.Group(); g.position.set(bossXZ[0], 0, bossXZ[1]); scene.add(g);
      const vtx = new T.Group(); g.add(vtx);
      const pts = []; for (let i = 0; i <= 14; i++) { const f = i / 14; pts.push(new T.Vector2(Math.max(0.6, 21.6 * (1 - f)), -16 * Math.pow(f, 1.7) + 0.05)); }
      const lg = new T.LatheGeometry(pts, 48); { const pa = lg.attributes.position, uv = lg.attributes.uv; for (let i = 0; i < pa.count; i++) uv.setXY(i, 0.5 + pa.getX(i) / 43.2, 0.5 - pa.getZ(i) / 43.2); uv.needsUpdate = true; }
      const funMat = new T.MeshBasicMaterial({ side: T.DoubleSide, alphaTest: 0.5, fog: false, color: '#050B1E' });
      const fun = new T.Mesh(lg, funMat); vtx.add(fun);
      const ring = new T.Mesh(new T.RingGeometry(21.9, 23.6, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.9 })); ring.position.y = 0.2; vtx.add(ring);
      const vox = new T.Group(); g.add(vox); let voxH = 40;
      const spray = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#FFFFFF' }), 22); spray.frustumCulled = false; g.add(spray);
      const SP = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * Math.PI * 2, ph: (i * 0.37) % 1, s: 0.8 + (i % 3) * 0.35 }));
      const load = (id, cb) => { const im = new Image(); im.onload = () => { try { cb(im); } catch (_) {} }; im.src = '' + id; };
      load('/tree/newyear/board/vortex64.png', (im) => { const tex = new T.Texture(im); tex.magFilter = tex.minFilter = T.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true; funMat.map = tex; funMat.color.set('#FFFFFF'); funMat.needsUpdate = true; });
      load('/tree/newyear/board/boss_squid.png', (im) => {   // ダイオウイカ（48×48・目は 2 つ 12-14）
        const W = 48, BS = 0.98, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, W, W);
        const d = x.getImageData(0, 0, W, W).data, on = (i, j) => i >= 0 && j >= 0 && i < W && j < W && d[(j * W + i) * 4 + 3] > 127;
        const dist = new Int8Array(W * W), q = [];
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j) && (!on(i - 1, j) || !on(i + 1, j) || !on(i, j - 1) || !on(i, j + 1))) { dist[j * W + i] = 1; q.push(i, j); }
        for (let k = 0; k < q.length; k += 2) { const i = q[k], j = q[k + 1], v = dist[j * W + i]; if (v >= 3) continue;
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const ii = i + a, jj = j + b; if (on(ii, jj) && !dist[jj * W + ii]) { dist[jj * W + ii] = v + 1; q.push(ii, jj); } }); }
        const vv = []; let minY = W, maxY = 0;
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j)) { const tt = Math.min(3, dist[j * W + i] || 3), o = (j * W + i) * 4; minY = Math.min(minY, j); maxY = Math.max(maxY, j);
          for (let z = -tt; z < tt; z++) vv.push([i, j, z, d[o], d[o + 1], d[o + 2]]); }
        const imh = new T.InstancedMesh(new T.BoxGeometry(BS, BS, BS), new T.MeshLambertMaterial(), vv.length); imh.castShadow = true; const col = new T.Color();
        vv.forEach(([i, j, z, r, gg, b], k) => { imh.setMatrixAt(k, M4((i - 23.5) * BS, (maxY - j) * BS, (z + 0.5) * BS)); col.setRGB(r / 255, gg / 255, b / 255); imh.setColorAt(k, col); });
        imh.instanceMatrix.needsUpdate = true; if (imh.instanceColor) imh.instanceColor.needsUpdate = true; vox.add(imh); voxH = (maxY - minY + 1) * BS; });
      U.uBoss.value.x = 1e5;   // 水面に描いていた渦は使わない
      return { tick(t, dt, o) { o = o || {};
        const vs = Math.max(0.001, 1 - (o.close || 0)), sk = o.sink || 0, on = !o.hide;
        g.visible = on; vtx.scale.set(vs, 1, vs); fun.rotation.y -= dt * 0.9; ring.material.opacity = 0.55 + 0.4 * (Math.floor(t * 2.5) % 2);
        vox.position.y = -voxH * 0.26 + Math.sin(t * 1.3) * 1.2 * (1 - sk) - 60 * sk;
        vox.rotation.y = Math.sin(t * 0.7) * 0.28 + Math.sin(t * 21) * 0.25 * (o.thrash || 0); vox.rotation.z = Math.sin(t * 1.1) * 0.03 + (o.tilt || 0);
        SP.forEach((p, i) => { const u = (t * 0.35 + p.ph) % 1, a = p.a - t * 1.6 - u * 3, rr = 22 * (1 - u * 0.85), y = -14 * Math.pow(u, 1.7) + 0.6 + Math.sin(u * Math.PI) * 2.5;
          spray.setMatrixAt(i, M4(Math.cos(a) * rr * vs, y, Math.sin(a) * rr * vs, a, 0, 0, p.s * (1 - u * 0.6))); });
        spray.instanceMatrix.needsUpdate = true;
        U.uHole.value.set(bossXZ[0], bossXZ[1], on ? 21.4 * vs : 0, 0); } };
    })();
    // 灯台の灯と回る光
    const beams = [];
    { const lm = new T.MeshBasicMaterial({ color: '#FFE9A8' });
      GLOWS.forEach(([x, y, z, r, h, col]) => { const g = new T.Mesh(new T.CylinderGeometry(r, r, h, 10), col ? new T.MeshBasicMaterial({ color: col }) : lm); g.position.set(x, y, z); scene.add(g); });
      const bm = new T.MeshBasicMaterial({ color: '#FFE9A8', transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide, fog: false });
      BEAMS.forEach(([x, y, z, L]) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, L, -6, -7, L, -6, 7, 0, 0, 0, -L, -6, 7, -L, -6, -7], 3));
        const m = new T.Mesh(g, bm); m.position.set(x, y, z); m.renderOrder = 4; scene.add(m); beams.push(m); }); }

    // ---------- 一騎打ちのコマ（影）— PVP_お正月 §7 の I01。形と色はポーンのモデル 6jAJWD6cnDR4zKN3ETb7z6（12-12 18:47 先生が決定）
    //   基本はグレー・襟の下の環と台の縁は自チームの色（光らない）・光るのは頭の宝石だけ（あなたはシアン）・今日挑まれた子は宝石を消して全体を灰に。コマは自軍のマスだけ（本陣は不可）
    const TN = { 0: '紅潮丸', 3: '青嵐', 4: '翠波' }, TOP_TEAM = 3;
    const KOMA = [
     { name: 'あなた', t: 0, q: -1, r: 0, p: 82, me: true }, { name: 'はると', t: 0, q: -2, r: 2, p: 76 }, { name: 'みお', t: 0, q: 0, r: 1, p: 88 }, { name: 'そら', t: 0, q: -3, r: 1, p: 72 },
     { name: 'かいと', t: 3, q: 2, r: 0, p: 90 }, { name: 'りこ', t: 3, q: 1, r: 1, p: 85 }, { name: 'そうた', t: 3, q: 3, r: -2, p: 80, hit: true }, { name: 'ゆうき', t: 3, q: 4, r: -1, p: 78 },
     { name: 'ゆい', t: 4, q: -3, r: 0, p: 76 }, { name: 'れん', t: 4, q: -4, r: 1, p: 88 }, { name: 'あおい', t: 4, q: -4, r: 4, p: 70 }, { name: 'けい', t: 4, q: -4, r: 0, p: 80 }];
    const LEFT = { duel: 1, spar: 3, move: 2 };
    let KOMA_ON = 1;
    const KOMA_HIT = new T.MeshBasicMaterial({ visible: false });
    const HALO_TEX = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
    const glowM = (col) => new T.MeshBasicMaterial({ color: col });
    function halo(ud, parent, col, s, x, y, z, op = 1) { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: op, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
      m.position.set(x, y, z); m.scale.set(s, s, 1); m.renderOrder = 5; m.userData.s = s; parent.add(m); ud.halos.push(m); }
    GLOWS.forEach(([x, y, z, r, h, col]) => { if (!col) return; const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: 0.8, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(14, 14, 1); m.renderOrder = 5; scene.add(m); });
    function kCols(k) { const tc = TEAM[k.t];
      if (k.hit) return { head: '#4A5373', body: '#4A5373', metal: '#6E7896', base: '#2E3552', band: '#4A5373', gem: '#2E3552', on: false };
      return { head: '#C6CEDF', body: '#98A2BC', metal: '#C6CEDF', base: '#6E7896', band: tc[1], gem: k.me ? '#00E5FF' : tc[0], on: true }; }
    // ポーン: 回転体の輪郭（半径, 高さ）。1 = マスの 1/50。モデルと同じ
    const PAWN = (() => { const V = (a) => a.map(([x, y]) => new T.Vector2(x, y)); return {
      base: V([[0, -1.2], [7.4, -1.2], [7.6, 0.2], [7.2, 1.2], [6.6, 1.6]]),
      skirt: V([[6.6, 1.6], [6.4, 2.6], [5, 3.4], [4.4, 4.4]]),
      body: V([[4.4, 4.4], [3.4, 6.4], [2.7, 9.5], [2.3, 12.4], [2.3, 13.2]]),
      collar: V([[2.3, 13.2], [4.3, 13.6], [4.6, 14.6], [3.7, 15.2], [2.2, 15.5], [0, 15.5]]) }; })();
    function pawn(body, c, ud) {
      const b = new B();   // 光らない部分（1 つの形にまとめる）
      b.add(new T.LatheGeometry(PAWN.base, 14), c.base);
      b.add(new T.LatheGeometry(PAWN.skirt, 14), c.metal);
      b.add(new T.LatheGeometry(PAWN.body, 14), c.body);
      b.add(new T.LatheGeometry(PAWN.collar, 14), c.metal);
      b.add(new T.IcosahedronGeometry(4.3, 1), c.head, M4(0, 19.6, 0));
      b.add(new T.TorusGeometry(7.45, 0.42, 4, 20).rotateX(Math.PI / 2), c.band, M4(0, 0.5, 0));    // 台の縁の線
      b.add(new T.TorusGeometry(2.75, 0.55, 4, 14).rotateX(Math.PI / 2), c.band, M4(0, 12.6, 0));   // 襟の下の環
      body.add(b.mesh());
      const gem = new T.Mesh(new T.OctahedronGeometry(1.5, 0), glowM(c.gem)); gem.position.y = 25.1; body.add(gem);   // 光る部分 = 頭の宝石だけ
      if (c.on) halo(ud, body, c.gem, 16, 0, 25.1, 0);
    }
    function komaMesh(k) {
      const g = new T.Group(), c = kCols(k), body = new T.Group(); body.rotation.order = 'YXZ'; g.add(body);
      const ud = { body, halos: [] }; g.userData = ud;
      pawn(body, c, ud);   // 足もとの輪と光の柱はなし（12-12 17:58 先生）
      const hm = new T.Mesh(new T.CylinderGeometry(9, 9, 34, 8).translate(0, 15, 0), KOMA_HIT); hm.userData.k = k; g.add(hm); k.hm = hm;
      return g;
    }
    const selRing = new T.Mesh(new T.RingGeometry(9.6, 11.2, 6).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#EEF2FA' })); selRing.visible = false; scene.add(selRing);
    // 選んだマス: 白い六角の縁＋浮かぶひし形（M01）
    const selHex = new T.Group(); selHex.visible = false; scene.add(selHex);
    selHex.add(new T.Mesh(new T.RingGeometry(19.6, 23.2, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2).translate(0, 0.9, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })));
    const selGem = new T.Mesh(new T.OctahedronGeometry(3.4, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })); selGem.scale.set(1, 1.5, 1); selHex.add(selGem);
    function slotPos(k) {
      const c = cells.get(K(k.q, k.r)), [x, z] = W3(k.q, k.r), same = KOMA.filter((o) => o.q === k.q && o.r === k.r), i = same.indexOf(k);
      const base = c.kind === 'fort' ? [-7, 9, -8] : c.kind === 'toride' ? [6, 7.6, -6] : [0, 0, 0], off = [[0, 0], [10, 5], [-10, 5], [0, -11]][i % 4];
      return new T.Vector3(x + base[0] + off[0], base[1], z + base[2] + off[1]);
    }
    KOMA.forEach((k, i) => { k.ph = i * 1.3; k.g = komaMesh(k); scene.add(k.g); k.to = slotPos(k); k.cur = k.to.clone(); k.yaw = Math.atan2(-k.to.x, -k.to.z);
      k.tag = { name: k.name, v: new T.Vector3(), cls: 'km' + (k.me ? ' me' : ''), sty: k.hit ? '#4A5373' : TEAM[k.t][0] }; tagPts.push(k.tag); });
    function remesh(k) { scene.remove(k.g); k.g = komaMesh(k); k.g.visible = !!KOMA_ON; scene.add(k.g); k.tag.sty = k.hit ? '#4A5373' : TEAM[k.t][0]; }
    function komaTick(t, now) {
      KOMA.forEach((k) => {
        let p = k.to;
        if (k.anim) { const f = Math.min(1, (now - k.anim.s) / 480), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
          p = k.anim.from.clone().lerp(k.to, e); p.y += Math.sin(Math.PI * f) * 14; if (f >= 1) k.anim = null; }
        k.cur.copy(p); k.g.position.copy(p);
        if (sel === k) k.g.position.y += 1.6 + Math.sin(t * 4) * 1.2;
        const ud = k.g.userData; if (k.yc === undefined) k.yc = k.yaw; let dy = k.yaw - k.yc; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); k.yc += dy * 0.15;
        ud.body.rotation.y = k.yc;
        ud.halos.forEach((h, i) => { const s = h.userData.s * (1 + 0.12 * Math.sin(t * 2.6 + k.ph + i)); h.scale.set(s, s, 1); });
        k.tag.v.set(p.x, p.y + 36, p.z);
      });
      if (sel) selRing.position.set(sel.cur.x, sel.cur.y + 0.4, sel.cur.z);
    }
    function mark(list, v) {
      cells.forEach((c) => { OWN_D[((c.r + 16) * 32 + (c.q + 16)) * 4 + 2] = c.kind === 'rock' ? 1 : 0; });
      list.forEach(([q, r]) => { OWN_D[((r + 16) * 32 + (q + 16)) * 4 + 2] = v; }); ownTex.needsUpdate = true;
    }

    const nbrs = (q, r, f) => DIRS.map(([dq, dr]) => cells.get(K(q + dq, r + dr))).filter((n) => n && f(n));
    let sel = null, selC = null, moveSet = new Set();
    const TG = { 0: 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z', 3: 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z', 4: 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z' };
    const PIXI = { gyorin: 'M3 0h1v1H3zM2 1h3v1H2zM1 2h2v1H1zM4 2h2v1H4zM3 3h1v1H3zM2 4h3v1H2zM1 5h2v1H1zM4 5h2v1H4z', tsuru: 'M0 1h1v1H0zM6 1h1v1H6zM1 2h1v1H1zM5 2h1v1H5zM2 3h3v1H2zM3 4h1v2H3z', hasami: 'M0 1h1v5H0zM1 2h1v3H1zM6 1h1v5H6zM5 2h1v3H5zM2 3h3v1H2z', iso: 'M1 1h2v1H1zM0 2h1v3H0zM1 5h2v1H1zM4 1h2v1H4zM6 2h1v3H6zM4 5h2v1H4z', shield: 'M0 0h7v4H0zM1 4h5v1H1zM2 5h3v1H2zM3 6h1v1H3z', tower: 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM6 0h1v1H6zM0 1h7v1H0zM1 2h5v5H1z', buff: 'M3 0h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM2 2h3v3H2zM3 5h1v2H3z', pawn: 'M3 0h1v1H3zM2 1h3v2H2zM3 3h1v2H3zM1 5h5v2H1z' };
    const EYE = 'M2 1h3v1H2zM1 2h1v1H1zM5 2h1v1H5zM0 3h1v1H0zM6 3h1v1H6zM1 4h1v1H1zM5 4h1v1H5zM2 5h3v1H2zM3 3h1v1H3zM1 6h1v1H1zM3 6h1v1H3zM5 6h1v1H5z';
    const LEFT_CH = 5;
    const isoSet = (() => { const out = new Set(); [[0, -2, 1], [3, 3, -1]].forEach(([t, hq, hr]) => { const seen = new Set([K(hq, hr)]), qu = [cells.get(K(hq, hr))];
      while (qu.length) { const c = qu.pop(); nbrs(c.q, c.r, (n) => n.own === t && !seen.has(K(n.q, n.r))).forEach((n) => { seen.add(K(n.q, n.r)); qu.push(n); }); }
      cells.forEach((c) => { if (c.own === t && !seen.has(K(c.q, c.r))) out.add(K(c.q, c.r)); }); }); return out; })();
    const fxOf = (c) => {
      const E = c.own, ns = DIRS.map(([dq, dr]) => cells.get(K(c.q + dq, c.r + dr)) || null), mine = (n) => n && n.own === 0 && n.kind !== 'boss';
      const myN = ns.filter(mine).length, tsuru = myN >= 4, hasami = !tsuru && [0, 1, 2].some((i) => mine(ns[i]) && mine(ns[i + 3])), iso = isoSet.has(K(c.q, c.r));
      const atk = [], tm = [];
      if (tsuru) atk.push(['鶴翼', 10, 'tsuru']); else if (hasami) atk.push(['挟撃', 10, 'hasami']);
      if (iso) atk.push(['孤立', 10, 'iso']);
      const dn = tsuru || iso ? 0 : ns.filter((n) => n && n.own === E).length;
      if (dn) tm.push(['守る側の支援', Math.min(10, dn * 2), 'shield']);
      // 光らせるマス（§13-5）: 鶴翼 = 隣の自軍すべて／挟撃 = 向かい合う 2 つ／魚鱗 = 隣とその後ろ／守る側の支援 = 隣の守るチームのマス
      const lit = [], seen = new Set(), add = (n, kind, to) => { if (n && !seen.has(n)) { seen.add(n); lit.push({ n, kind, to }); } };
      if (tsuru) ns.forEach((n) => { if (mine(n)) add(n, 'tsuru', c); });
      else if (hasami) [0, 1, 2].forEach((i) => { if (mine(ns[i]) && mine(ns[i + 3])) { add(ns[i], 'hasami', c); add(ns[i + 3], 'hasami', c); } });
      let gy = false;
      DIRS.forEach(([dq, dr], i) => { const n2 = cells.get(K(c.q + 2 * dq, c.r + 2 * dr)); if (mine(ns[i]) && mine(n2)) { gy = true; add(ns[i], 'gyorin', c); add(n2, 'gyorin', ns[i]); } });
      if (gy) tm.push(['魚鱗', -4, 'gyorin']);
      if (!iso && !tsuru) ns.forEach((n) => { if (n && n.own === E) add(n, 'shield', c); });
      const mult = 1 + Math.min(50, atk.reduce((s, a) => s + a[1], 0)) / 100;
      const def = c.kind === 'toride' ? Math.round(c.def * 1.2) : c.def;
      return { atk, tm, mult, def, need: Math.floor(def / mult * 10 + 1e-6) / 10 + 0.1, iso, lit };
    };
    const mc = TEAM[0][0];
    const tg = (t, i, good, team) => good ? { t, i: PIXI[i] || PIXI.buff, c: mc, bd: '#8E2238', bg: '#1E0E22' } : { t, i: PIXI[i] || PIXI.buff, c: team != null ? TEAM[team][0] : '#FFB4C0', bd: team != null ? TEAM[team][2] : '#6E1430', bg: '#0A1328' };
    const cost = '';
    function sheetOf(c) {
      const base = { g: 'M0 0h5v5H0z', c: '#3C6FA8', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], condK: '', cond: '', condC: '#E8EEFF', can: false, href: 'M02_brief.dc.html', btn: '', btnSub: '', sup: false, why: '', act: '', alt: false, altTxt: '', altSub: '', altHref: '' };
      const s = Object.assign({}, base);
      if (c.kind === 'rock') return Object.assign(s, { title: '岩礁', g: 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v3H0z', c: '#8A96BC', condK: '', cond: '島 · 隣の数に入らない', why: '通れない・挑戦できない' });
      if (c.kind === 'boss') {
        const all = DIRS.every(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return !n || n.kind === 'rock' || n.own === 0; });
        return Object.assign(s, { title: 'ダイオウイカ', g: EYE, c: '#B8F6FF', numK: 'ゲージ', num: '2,140', numSub: '/ 2,500', numC: '#FF7A8C',
          tags: [tg('占領で 占領した子の 1 日の挑戦 +1', 'buff', true)], condK: '状態', cond: all ? 'ABYSSからの使者 · 包囲中 · 撃破したチームが占領（5 マス分）' : 'ABYSSからの使者 · 隣 6 マスがすべて自軍のとき挑戦できる', condC: '#C8D2F0',
          can: all, href: 'M05_boss_entry.dc.html', btn: 'ボス戦', btnSub: '', why: all ? '' : 'まだ包囲していない' });
      }
      if (c.own < 0) return Object.assign(s, { title: '中立のマス', condK: '条件', cond: '正解 6 問以上（正答率 60%）· スコアがそのまま守りに', can: !!c.ch, btn: '占領', btnSub: cost, why: c.ch ? '' : 'まだ隣に自軍のマスがない' });
      const tn = TN[c.own] || '', t = TEAM[c.own][0];
      if (c.own === 0) {
        if (c.kind === 'hq') return Object.assign(s, { title: '紅潮丸 の本陣', g: TG[0], c: t, why: '奪えない · 隣のマスに挑戦できる' });
        if (c.kind === 'fort') return Object.assign(s, { title: '自軍のマス · 要塞', g: TG[0], c: t, numK: '守り', num: String(c.def), tags: [tg('要塞 · 取られない', 'tower', true)], condK: '', cond: '', why: '要塞は補強できない' });
        return Object.assign(s, { title: '自軍のマス' + (c.kind === 'toride' ? ' · 砦' : ''), g: TG[0], c: t, numK: '守り', num: String(c.kind === 'toride' ? Math.round(c.def * 1.2) : c.def), numSub: c.kind === 'toride' ? '（' + c.def + '）' : '',
          tags: (isoSet.has(K(c.q, c.r)) ? [tg('孤立', 'iso', false)] : []).concat(c.kind === 'toride' ? [tg('砦 守り +20%', 'tower', true)] : []),
          condK: '補強', cond: 'スコア ' + c.def + ' を超えれば守りを書き換え · 低ければそのまま', can: true, btn: '補強', btnSub: cost });
      }
      if (c.kind === 'hq' || c.kind === 'hq2') return Object.assign(s, { title: tn + ' の本陣', g: TG[c.own], c: t, why: '奪えない' });
      const f = fxOf(c), no = f.need > 1000;
      const tags = f.atk.map((a) => tg(a[0] + ' +' + a[1] + '%', a[2], true)).concat(f.tm.map((x) => x[1] < 0 ? tg(x[0] + ' ' + x[1] + ' 秒', x[2], true) : tg(x[0] + ' +' + x[1] + ' 秒', x[2], false, c.own)));
      if (c.kind === 'toride') tags.push(tg('砦 守り +20%', 'tower', false, c.own));
      return Object.assign(s, { title: tn + ' のマス', g: TG[c.own], c: t, numK: '守り', num: String(f.def), numSub: c.kind === 'toride' ? '（' + c.def + '）' : '', tags,
        condK: '条件', cond: '正解 6 問以上 · スコア ' + (no ? '満点でも届かない' : f.need.toFixed(1) + ' 以上') + (f.mult > 1 ? '（×' + f.mult.toFixed(2) + '）' : ''), condC: no ? '#FFB4C0' : '#E8EEFF',
        can: !!c.ch && !no, btn: '攻撃', btnSub: cost, sup: !!c.ch && !no, why: no ? '満点でも守りに届かない' : c.ch ? '' : '隣に自軍のマスがない' });
    }
    const push = (s) => OPT.ui(s ? Object.assign({ hasTags: s.tags.length > 0, no: !s.can && !s.act, cols: s.sup || s.alt ? 2 : 1 }, s) : null);
    // ---------- 陣形の効果の見せ方（§13-5）: 光るマス・白い 7×7 のドット絵の矢印・印・札（矢印と札はドットにせず上に重ねて描く）
    const ov = new T.Scene(); let fxObjs = [];
    const PIXR = { tsuru: ['X.....X', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], hasami: ['X.....X', 'XX...XX', 'XXX.XXX', 'XX...XX', 'X.....X'], gyorin: ['...X...', '..XXX..', '.XX.XX.', '...X...', '..XXX..', '.XX.XX.'],
      iso: ['.XX.XX.', 'X.....X', '.......', 'X.....X', '.XX.XX.'], shield: ['XXXXXXX', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], tower: ['X.X.X.X', 'XXXXXXX', '.XXXXX.', '.XXXXX.', '.XXXXX.', 'XXXXXXX'],
      mark: ['...X...', '..XXX..', '.XX.XX.', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], bolt: ['...XX..', '..XX...', '.XXXXX.', '...XX..', '..XX...', '.XX....'], dot: ['.......', '..XXX..', '..XXX..', '..XXX..'] };
    const TEXC = new Map();
    const ctex = (key, w, h, paint) => { let t = TEXC.get(key); if (t) return t; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); paint(x, w, h); t = new T.CanvasTexture(cv); t.minFilter = T.LinearFilter; t.generateMipmaps = false; TEXC.set(key, t); return t; };
    const pixDraw = (x, rows, ox, oy, px, col) => { x.fillStyle = col; rows.forEach((r, yy) => { for (let xx = 0; xx < r.length; xx++) if (r[xx] === 'X') x.fillRect(ox + xx * px, oy + yy * px, px, px); }); };
    const iconTex = (kind, col) => ctex('i' + kind + col, 64, 64, (x) => { x.fillStyle = 'rgba(2,5,14,.88)'; x.fillRect(4, 4, 56, 56); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(5.5, 5.5, 53, 53); const rows = PIXR[kind]; pixDraw(x, rows, 32 - 3.5 * 6, 32 - rows.length * 3, 6, col); });
    const tagTex = (str, col, kind) => ctex('t' + col + str, 512, 64, (x, w, h) => { x.font = '34px DotGothic16, "Hiragino Sans", sans-serif'; const tw = Math.min(w - 90, x.measureText(str).width), bw = tw + 76, x0 = (w - bw) / 2, rows = PIXR[kind] || PIXR.dot; x.fillStyle = 'rgba(2,5,14,.9)'; x.fillRect(x0, 6, bw, h - 12); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(x0 + 1.5, 7.5, bw - 3, h - 15); pixDraw(x, rows, x0 + 12, h / 2 - rows.length * 2.5, 5, col); x.fillStyle = col; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(str, x0 + 58, h / 2 + 2, w - 90); });
    const chevGeo = (() => { const rows = ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX', '..XXX..', '..XXX..', '..XXX..'], sz = 2.2, v = []; rows.forEach((r, yy) => { for (let xx = 0; xx < 7; xx++) if (r[xx] === 'X') { const x0 = (xx - 3.5) * sz, x1 = x0 + sz, z1 = (3.5 - yy) * sz, z0 = z1 - sz; v.push(x0, 0, z0, x1, 0, z0, x1, 0, z1, x0, 0, z0, x1, 0, z1, x0, 0, z1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); return g; })();
    const chevM = new T.MeshBasicMaterial({ color: '#FFFFFF', side: T.DoubleSide, depthTest: false, depthWrite: false, fog: false });
    const fillGeo = new T.CircleGeometry(21.2, 6, Math.PI / 2).rotateX(-Math.PI / 2), colGeo = new T.CylinderGeometry(22.6, 20.8, 1, 6, 1, true).translate(0, 0.5, 0), ringGeo = new T.RingGeometry(19.8, 22.4, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
    const FXC = { tsuru: '#FFD84A', hasami: '#FF9A3D', gyorin: '#FFFFFF', iso: '#B8C4E8' };
    const tintH = (a, b, f) => { const A = new T.Color(a), B2 = new T.Color(b); return '#' + A.lerp(B2, f).getHexString(); };
    function clearFx() { fxObjs.forEach((o) => { if (o.parent) o.parent.remove(o); if (o.material) o.material.dispose(); }); fxObjs = []; }
    function spr(tex, x, y, z, w, h) { const m = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(w, h, 1); ov.add(m); fxObjs.push(m); }
    function addTo(par, o) { par.add(o); fxObjs.push(o); return o; }
    function showFx(c) {
      clearFx();
      if (!(c.own > 0) || c.kind === 'hq' || c.kind === 'hq2' || c.kind === 'fort') return;
      const f = fxOf(c), [x, z] = W3(c.q, c.r);
      f.lit.forEach(({ n, kind, to }) => {
        const [nx, nz] = W3(n.q, n.r), [tx, tz] = W3(to.q, to.r), col = TEAM[n.own][0];
        const fm = addTo(scene, new T.Mesh(fillGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42, depthWrite: false })));
        fm.position.set(nx, 0.5, nz); fm.renderOrder = 3;
        const cm = addTo(scene, new T.Mesh(colGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false })));
        cm.position.set(nx, 0.6, nz); cm.scale.set(1, 16, 1); cm.renderOrder = 4;
        const rm = addTo(scene, new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: tintH(col, '#FFFFFF', 0.45) })));
        rm.position.set(nx, 0.7, nz);
        const ar = addTo(ov, new T.Mesh(chevGeo, chevM)); ar.position.set((nx + tx) / 2, 13, (nz + tz) / 2); ar.rotation.y = Math.atan2(tx - nx, tz - nz); ar.renderOrder = 6;
        spr(iconTex(kind, col), nx, 21, nz, 8, 8);
      });
      const tags = f.atk.map((a) => [a[0] + ' +' + a[1] + '%', a[2], a[2] === 'iso' ? FXC.iso : TEAM[0][0]])
        .concat(f.tm.map((t) => [t[0] + (t[1] < 0 ? ' ' : ' +') + t[1] + ' 秒', t[2], t[1] < 0 ? TEAM[0][0] : TEAM[c.own][0]]))
        .concat(c.kind === 'toride' ? [['砦 +20%', 'tower', TEAM[c.own][0]]] : []);
      tags.forEach(([str, kind, col], i) => spr(tagTex(str, col, kind), x, 34 + i * 8.4, z, 60, 7.5));
    }
    // 孤立したマス（本陣とつながっていない）には盤面に「Help!」の札（12-13 先生）
    if (0) isoSet.forEach((key) => { const c = cells.get(key), [x, z] = W3(c.q, c.r), col = TEAM[c.own][0];
      const m = new T.Sprite(new T.SpriteMaterial({ map: ctex('help' + col, 160, 64, (g, w, h) => { g.fillStyle = 'rgba(2,5,14,.9)'; g.fillRect(4, 6, w - 8, h - 12); g.strokeStyle = col; g.lineWidth = 3; g.strokeRect(5.5, 7.5, w - 11, h - 15); g.font = '34px DotGothic16, sans-serif'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Help!', w / 2, h / 2 + 2); }), transparent: true, depthTest: false, depthWrite: false, fog: false }));
      m.position.set(x, 26, z); m.scale.set(19, 7.6, 1); ov.add(m); });
    function select(k, note = '') {
      clearFx();
      sel = k; selC = null; selHex.visible = false; moveSet.clear(); selRing.visible = !!k; mark([], 0);
      if (!k) { push(null); return; }
      const me = KOMA[0], b = { g: PIXI.pawn, c: '#C6CEDF', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], condK: '', condC: '#E8EEFF', can: false, href: 'I03_ikki_entry.dc.html', btnSub: '', sup: false, why: '', act: '', alt: false, altTxt: '', altSub: '', altHref: '' };
      if (k.me) push(Object.assign(b, { title: 'あなたのコマ', c: '#00E5FF', numK: '表', num: String(me.p), numSub: '%', condK: 'コマ', cond: (note || 'マスかボスに 1 回挑戦するごとに隣の自軍のマスへ 1 つ（あと ' + LEFT.move + '）· コマのマスは守り +10%'), act: LEFT.move ? 'move' : '', btn: 'コマを動かす', btnSub: 'あと ' + LEFT.move, why: LEFT.move ? '' : '動かせる数 0（マスかボスに挑戦すると増える）' }));
      else if (k.t === me.t) push(Object.assign(b, { title: k.name + ' の影', c: TEAM[k.t][0], numK: '表', num: String(k.p), numSub: '%', condK: '模擬戦', cond: '同じチーム · 勝っても負けても盤面は変わらない', can: true, btn: '模擬戦をする', btnSub: '模擬戦 残り ' + LEFT.spar }));
      else if (k.hit) push(Object.assign(b, { title: k.name + ' の影', c: '#6E7896', numK: '表', num: String(k.p), numSub: '%', condK: '一騎打ち', cond: TN[k.t] + ' の子', why: '今日はもう挑まれた（あす 5:00 から）' }));
      else {
        const cand = nbrs(k.q, k.r, (n) => n.own === k.t && !['hq', 'hq2', 'fort', 'boss', 'rock'].includes(n.kind));
        mark([[k.q, k.r], ...cand.map((n) => [n.q, n.r])], 3);
        const top = k.t === TOP_TEAM;
        push(Object.assign(b, { title: k.name + ' の影', c: TEAM[k.t][0], numK: '表', num: String(top ? k.p - 10 : k.p), numSub: '%', tags: top ? [tg('トップのチーム −10', 'buff', false, k.t)] : [],
          condK: '一騎打ち', cond: 'あなた 82% · 勝てば このマス＋隣の' + TN[k.t] + 'のマス 1 つ（黄の点線）', can: true, btn: '一騎打ちを申し込む', btnSub: '今日 1 回 · 問題なし' }));
      }
    }
    function selectCell(c) {
      sel = null; selRing.visible = false; moveSet.clear(); mark([], 0); selC = c;
      const [x, z] = W3(c.q, c.r); selHex.position.set(x, 0, z); selHex.visible = true;
      showFx(c);
      push(sheetOf(c));
    }
    function startMove() {
      const me = KOMA[0], ns = nbrs(me.q, me.r, (n) => n.own === me.t && n.kind !== 'hq' && n.kind !== 'hq2');
      moveSet = new Set(ns.map((n) => K(n.q, n.r))); mark(ns.map((n) => [n.q, n.r]), 2); clearFx();
      push({ title: 'コマを動かす', g: PIXI.pawn, c: '#3DF29A', numK: 'あと', num: String(LEFT.move), numSub: '', numC: '#3DF29A', tags: [], condK: '', cond: '隣の自軍のマス（緑の点線）をタップ · 本陣には置けない', condC: '#E8EEFF', can: false, act: 'cancel', btn: 'やめる', btnSub: 'コマはいまのマスのまま', href: '', sup: false, why: '', alt: false, altTxt: '', altSub: '', altHref: '' });
    }
    function moveMe(c) {
      const me = KOMA[0], [ax, az] = W3(me.q, me.r), [bx, bz] = W3(c.q, c.r); me.yaw = Math.atan2(bx - ax, bz - az); me.q = c.q; me.r = c.r; LEFT.move--;
      KOMA.forEach((k) => { const to = slotPos(k); if (!to.equals(k.to)) { k.anim = { from: k.cur.clone(), s: performance.now() }; k.to = to; } });
      select(me, '動かした · コマのマスは守り +10%');
    }
    function hexAt(x, z) {
      const r = z / 37.5, q = x / 43.30127 - r / 2, s = -q - r; let rq = Math.round(q), rr = Math.round(r); const rs = Math.round(s);
      const dq = Math.abs(rq - q), dr = Math.abs(rr - r), ds = Math.abs(rs - s);
      if (dq > dr && dq > ds) rq = -rr - rs; else if (dr > ds) rr = -rq - rs;
      return cells.get(K(rq, rr));
    }
    const RC = new T.Raycaster(), NDC = new T.Vector2(), SEA = new T.Plane(new T.Vector3(0, 1, 0), 0);
    function tapAt(e) { if ((performance.now() - ZS.s) / 1000 < ZDONE) { ZS.userCam = false; seqGo(ZEND); } }

    // ---------- 低い解像度で描いて、輪郭と色をそろえて拡大する
    let rt = null, PX = 1.5, QUANT = 1, LABEL = 0, CW = 1, CH = 1;   // 名前札は基本すべてなし（12-12 19:41 先生）
    const post = new T.ShaderMaterial({
      uniforms: { tC: { value: null }, tD: { value: null }, res: { value: new T.Vector2() }, nf: { value: new T.Vector2(10, 6000) }, pal: { value: PAL.map((h) => new T.Color(h)) }, q: { value: 1 }, ol: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D tC, tD; uniform vec2 res, nf; uniform vec3 pal[64]; uniform float q, ol;
      float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2. - 1.; return 2.*nf.x*nf.y / (nf.y + nf.x - z*(nf.y - nf.x)); }
      float bay(vec2 p){ int x = int(mod(p.x,4.)), y = int(mod(p.y,4.)); int i = x + y*4; float m[16];
        m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
        float v = 0.; for (int k = 0; k < 16; k++) if (k == i) v = m[k]; return v/16.; }
      void main(){ vec2 px = floor(vUv*res), uv = (px + .5)/res; vec3 c = texture2D(tC, uv).rgb;
        if (ol > .5) { float d0 = lin(uv), th = max(1.4, d0*.022); vec2 e = 1./res; float far = 0.;
          far = max(far, lin(uv+vec2(e.x,0.)) - d0); far = max(far, lin(uv-vec2(e.x,0.)) - d0); far = max(far, lin(uv+vec2(0.,e.y)) - d0); far = max(far, lin(uv-vec2(0.,e.y)) - d0);
          if (far > th && d0 < 3000.) c = mix(c, vec3(.008,.02,.059), .88); }
        if (q > .5) { c += (bay(px) - .47) * .016; float best = 1e9; vec3 bc = c;
          for (int i = 0; i < 64; i++) { vec3 d = c - pal[i]; float e = dot(d*d, vec3(.35,.5,.15)); if (e < best) { best = e; bc = pal[i]; } } c = bc; }
        gl_FragColor = vec4(c, 1.); }` });
    const pScene = new T.Scene(), pCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); pScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), post));
    function makeRT() {
      if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
      const dpr = renderer.getPixelRatio(), blk = PX === 1 ? 1 : Math.max(2, Math.round(PX * dpr)), w = Math.max(60, Math.round(CW * dpr / blk)), h = Math.max(60, Math.round(CH * dpr / blk));
      rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
      rt.depthTexture = new T.DepthTexture(w, h); rt.depthTexture.type = T.UnsignedIntType;
      post.uniforms.tC.value = rt.texture; post.uniforms.tD.value = rt.depthTexture; post.uniforms.res.value.set(w, h);
    }
    const cam = { tx: -14, tz: 8, az: 0, el: 50, d: 470 };
    function applyCam() { const e = cam.el * Math.PI / 180, a = cam.az * Math.PI / 180;
      camera.position.set(cam.tx + Math.sin(a) * Math.cos(e) * cam.d, Math.sin(e) * cam.d, cam.tz + Math.cos(a) * Math.cos(e) * cam.d); camera.lookAt(cam.tx, 0, cam.tz); }
    function resize() { const r = stage.getBoundingClientRect(); CW = Math.max(1, r.width); CH = Math.max(1, r.height); renderer.setSize(CW, CH, false); camera.aspect = CW / CH; camera.updateProjectionMatrix(); makeRT(); }
    function labels() {}
    let last = 0, t0 = performance.now(), alive = true, raf = 0;
    function frame(now) {
      if (!alive) return; raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < 33) return; last = now;
      const t = (now - t0) / 1000; U.uT.value = t;
      beams.forEach((m) => { m.rotation.y = t * 0.7; });
      seqTick(t, now);
      komaTick(t, now);
      applyCam(); camera.position.add(SHK);
      if (PX === 1 && !QUANT) { renderer.setRenderTarget(null); renderer.render(scene, camera); }
      else { renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); post.uniforms.q.value = QUANT; post.uniforms.ol.value = PX === 1 ? 0 : 1; renderer.render(pScene, pCam); }
      renderer.autoClear = false; renderer.render(ov, camera); renderer.autoClear = true;
      labels();
    }
    // ---------- マスを占領したときの演出（M10）: 光る → 持ち上がって裏返る（元の色 → 自軍の色）→ 着地で水柱・しぶき・波紋・六角の輪と火花 → 灯浮標が新しい守りの数だけ点く
    //   §13-6＋先生 12-13 22:29「ふつうのマスも水柱」。時間だけで決まる（止まっても飛ばしても最後の形にそろう）
    const ZT = 0, ZC = TEAM[0], ZEND = 2.4, ZLAND = 0.95, ZDONE = 1.75;
    const ZQ = OPT.cap === 'neutral' ? [0, -1] : [2, -1], ZCELL = cells.get(K(ZQ[0], ZQ[1])), ZOLD = ZCELL.own, ZOLDDEF = ZCELL.def, ZNEWDEF = 742;
    const [ZBX, ZBZ] = W3(ZQ[0], ZQ[1]), ZAZ = OPT.cap === 'neutral' ? 112 : -8;   // 中立の例は手前の本陣・コマを避けて東から
    const zcl = (v) => Math.max(0, Math.min(1, v)), zseg = (t, a, b) => zcl((t - a) / (b - a)), zsm = (f) => f * f * (3 - 2 * f);
    const zIn = (f) => f * f * f, zOut = (f) => 1 - Math.pow(1 - f, 3);
    const ZS = { s: performance.now(), userCam: false, told: false, own: -2 };
    const SHK = new T.Vector3();
    let zsd = 53; const zr = () => (zsd = (zsd * 16807) % 2147483647) / 2147483647;
    cells.forEach((c) => { OWN_D[((c.r + 16) * 32 + (c.q + 16)) * 4 + 1] = 0; }); ownTex.needsUpdate = true;   // 挑めるマスの点線は出さない
    // 灯浮標: 元の盤面の 6 つは隠し、持ち上がるマスに乗せた古い 6 つ（裏返って消える）と、着地のあと立つ新しい 6 つに置き換える
    BUOY.pts.forEach(([x, z], i) => { if (Math.hypot(x - ZBX, z - ZBZ) < 20) { BUOY.body.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0)); BUOY.lamp.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0)); } });
    BUOY.body.instanceMatrix.needsUpdate = true; BUOY.lamp.instanceMatrix.needsUpdate = true;
    const zBodyG = new T.CylinderGeometry(1.3, 1.8, 3.6, 6).translate(0, 0.6, 0), zLampG = new T.BoxGeometry(1.7, 1.7, 1.7), zBodyM = new T.MeshLambertMaterial({ color: '#2E3552' });
    const zLit = new T.MeshBasicMaterial({ color: '#FFC15A' }), zDim = new T.MeshBasicMaterial({ color: '#16305E' });
    const zBuoy = (parent, i, lit, y, down) => { const g = new T.Group(), a = (-90 + 60 * i) * Math.PI / 180; g.position.set(Math.cos(a) * 18.6, y, Math.sin(a) * 18.6); if (down) g.rotation.x = Math.PI;
      const b = new T.Mesh(zBodyG, zBodyM); b.castShadow = true; g.add(b); const l = new T.Mesh(zLampG, lit ? zLit : zDim); l.position.y = 3.3; l.rotation.y = Math.PI / 4; g.add(l); parent.add(g); g.userData.l = l; return g; };
    // 持ち上がるマス（上 = 元の色・下 = 自チームの色）
    const zTile = new T.Group(); zTile.visible = false; scene.add(zTile);
    const zTop = ZOLD >= 0 ? TEAM[ZOLD][4] : '#0A1530', zTopRim = ZOLD >= 0 ? TEAM[ZOLD][0] : '#16305E';
    const zTileM = new T.Mesh(new T.CylinderGeometry(23.4, 23.4, 3.4, 6, 1), [new T.MeshLambertMaterial({ color: ZOLD >= 0 ? TEAM[ZOLD][3] : '#16305E' }), new T.MeshLambertMaterial({ color: zTop }), new T.MeshLambertMaterial({ color: ZC[0] })]);
    zTileM.castShadow = true; zTile.add(zTileM);
    const zRim = (r0, r1, col, y, down) => { const m = new T.Mesh(new T.RingGeometry(r0, r1, 6, 1, Math.PI / 2).rotateX(down ? Math.PI / 2 : -Math.PI / 2), new T.MeshBasicMaterial({ color: col })); m.position.y = y; zTile.add(m); return m; };
    zRim(21, 23.2, zTopRim, 1.75, false);
    zRim(18.4, 22.6, '#FFFFFF', -1.75, true); zRim(7.4, 12.6, ZC[1], -1.75, true);
    if (ZOLD >= 0) { const n = Math.round(Math.min(1000, ZOLDDEF) / 1000 * 6); for (let i = 0; i < 6; i++) zBuoy(zTile, i, i < n, 1.7, false); }
    const zNew = new T.Group(); zNew.position.set(ZBX, 0, ZBZ); zNew.visible = false; scene.add(zNew);
    const ZNEWN = Math.round(Math.min(1000, ZNEWDEF) / 1000 * 6), zNewB = Array.from({ length: 6 }, (_, i) => zBuoy(zNew, i, false, 0, false));
    // 選んだマスの縁（最初に光る）
    const zEdge = new T.Mesh(new T.RingGeometry(20.6, 23.6, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#FFFFFF' })); zEdge.position.set(ZBX, 0.9, ZBZ); scene.add(zEdge);
    // しぶき・火花
    const zBox = new T.BoxGeometry(1, 1, 1), zMat = new T.MeshBasicMaterial({ color: '#FFFFFF' });
    const SPL = Array.from({ length: 56 }, (_, i) => { const a = zr() * 6.283, sp = 22 + zr() * 46; return { s: ZLAND + zr() * 0.1, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: 50 + zr() * 70, sz: 1.3 + zr() * 1.9, x: Math.cos(a) * (6 + zr() * 12), z: Math.sin(a) * (6 + zr() * 12) }; });
    const zSpl = new T.InstancedMesh(zBox, zMat, SPL.length); zSpl.frustumCulled = false; scene.add(zSpl);
    SPL.forEach((p, i) => { zSpl.setColorAt(i, new T.Color(['#FFFFFF', '#EEF2FA', '#7FE3F0', '#00E5FF', '#3FA7C9'][i % 5])); zSpl.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0)); });
    const SPK = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 6.283 + zr() * 0.2; return { s: ZLAND + 0.03 + zr() * 0.14, L: 0.5 + zr() * 0.3, a, up: 26 + zr() * 30, out: 20 + zr() * 22, col: i % 3 ? '#FFD84A' : (i % 2 ? '#FFFFFF' : ZC[0]) }; });
    const zSpk = SPK.map((p) => { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: p.col, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.renderOrder = 6; m.visible = false; scene.add(m); return m; });
    // 水柱（M09 と同じ泡の粒の柱・低め）
    const zCol = new T.Group(); zCol.position.set(ZBX, 0, ZBZ); zCol.visible = false; scene.add(zCol);
    const zIco = new T.IcosahedronGeometry(1, 0), zWh = new T.MeshBasicMaterial({ color: '#FFFFFF' }), zCy = new T.MeshBasicMaterial({ color: '#7FE3F0' }), zBl = new T.MeshBasicMaterial({ color: '#3FA7C9' });
    const FROTH = Array.from({ length: 12 }, (_, i) => { const m = new T.Mesh(zIco, i % 4 === 3 ? zBl : i % 2 ? zCy : zWh); zCol.add(m); return { m, h: i / 11, a: zr() * 6.283, o: 1 + zr() * 2.4, r: 6 - i * 0.28 + zr() * 1.6, ph: zr() * 6 }; });
    const zCrown = new T.Mesh(zIco, zWh); zCol.add(zCrown);
    // 波紋・自チームの輪・着地の光
    const zRingG = (r, w) => new T.RingGeometry(r, r + w, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
    const zRings = [0, 0.2].map((d, i) => { const m = new T.Mesh(zRingG(24, 2), new T.MeshBasicMaterial({ color: i ? '#EEF2FA' : '#7FE3F0' })); m.position.set(ZBX, 0.7, ZBZ); m.visible = false; m.userData.d = d; m.userData.r = -1; scene.add(m); return m; });
    const zTeamRing = new T.Mesh(zRingG(21, 3.2), new T.MeshBasicMaterial({ color: ZC[0], side: T.DoubleSide })); zTeamRing.position.set(ZBX, 1, ZBZ); zTeamRing.visible = false; scene.add(zTeamRing);
    const zFlick = (f, from) => f < from || Math.floor(f * 30) % 2 === 0;
    const zGlow = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: ZC[0], transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); zGlow.position.set(ZBX, 5, ZBZ); zGlow.renderOrder = 6; zGlow.visible = false; scene.add(zGlow);
    const zM4 = new T.Matrix4(), zQt = new T.Quaternion(), zV = new T.Vector3(), zSc = new T.Vector3();
    const zSet = (inst, i, x, y, z, s) => { zSc.set(s, s, s); zV.set(x, y, z); inst.setMatrixAt(i, zM4.compose(zV, zQt, zSc)); };
    const setOwn = (o) => { if (ZS.own === o) return; ZS.own = o; OWN_D[((ZCELL.r + 16) * 32 + (ZCELL.q + 16)) * 4] = o + 1; ownTex.needsUpdate = true; };
    function seqTick(t, now) {
      const s = Math.min(ZEND + 1, (now - ZS.s) / 1000);
      BC.tick(t, 0.033);   // ボスのマス（M11 の形）
      // 縁が 2 回光る
      zEdge.visible = s < 0.36 && Math.floor(s / 0.09) % 2 === 0;
      // 持ち上がる → 裏返る → 落ちる → つぶれて戻る → 水に沈む
      const up = zOut(zseg(s, 0.3, 0.68)), fall = zIn(zseg(s, 0.74, ZLAND)), rot = zsm(zseg(s, 0.42, 0.84));
      zTile.visible = s >= 0.3 && s < 1.75;
      zTile.position.set(ZBX, -1.8 + up * 24 - fall * 22 - zsm(zseg(s, 1.3, 1.7)) * 6, ZBZ);
      zTile.rotation.set(rot * Math.PI, 0, Math.sin(rot * Math.PI) * 0.16);
      const sq = s > ZLAND ? Math.sin(zseg(s, ZLAND, ZLAND + 0.16) * Math.PI) : 0; zTile.scale.set(1 + sq * 0.1, 1 - sq * 0.4, 1 + sq * 0.1);
      setOwn(s >= ZLAND ? ZT : ZOLD);
      const fl = OPT.flash && OPT.flash(); if (fl) fl.style.opacity = (0.3 * (1 - zseg(s, ZLAND, ZLAND + 0.16)) * (s > ZLAND ? 1 : 0)).toFixed(3);
      const sh = 0.55 * (1 - zseg(s, ZLAND, ZLAND + 0.3)) * (s > ZLAND ? 1 : 0);
      SHK.set((Math.sin(now * 0.091) + Math.sin(now * 0.057)) * 1.6 * sh, Math.sin(now * 0.073) * 1.2 * sh, 0);
      // 水柱
      const cf = zseg(s, ZLAND, ZLAND + 0.85), ch = cf <= 0 || cf >= 1 ? 0 : (cf < 0.24 ? zOut(cf / 0.24) : 1 - zsm((cf - 0.24) / 0.76)) * 48;
      zCol.visible = ch > 0.5;
      FROTH.forEach((q) => { const sp = 1 + cf * 0.9; q.m.position.set(Math.cos(q.a + t * 4) * q.o * sp, q.h * ch, Math.sin(q.a + t * 4) * q.o * sp); q.m.scale.setScalar(Math.max(0.01, q.r * (0.75 + 0.25 * Math.sin(t * 9 + q.ph)) * (1 - q.h * 0.35) * Math.min(1, ch / 14))); q.m.rotation.set(t * 2 + q.ph, t * 3, 0); });
      zCrown.position.y = ch + 3; zCrown.scale.setScalar(Math.max(0.01, (cf < 0.24 ? cf / 0.24 : 1) * (1 - cf) * 8)); zCrown.rotation.y = t * 3;
      SPL.forEach((p, i) => { const u = s - p.s; if (u <= 0) { zSet(zSpl, i, 0, -99, 0, 0); return; } const y = p.vy * u - 170 * u * u;
        if (y < -1) { zSet(zSpl, i, 0, -99, 0, 0); return; } zSet(zSpl, i, ZBX + p.x + p.vx * u, y, ZBZ + p.z + p.vz * u, p.sz); });
      zSpl.instanceMatrix.needsUpdate = true;
      zRings.forEach((m) => { const f = zseg(s, ZLAND + m.userData.d, ZLAND + m.userData.d + 1.0); m.visible = f > 0 && f < 1 && zFlick(f, 0.7); if (!m.visible) return;
        const r = Math.round(24 + zOut(f) * 44); if (r !== m.userData.r) { m.geometry.dispose(); m.geometry = zRingG(r, 2 * (1 - f * 0.5)); m.userData.r = r; } });
      { const f = zseg(s, ZLAND + 0.02, ZLAND + 0.55); zTeamRing.visible = f > 0 && f < 1 && zFlick(f, 0.6); zTeamRing.scale.setScalar(1 + zOut(f) * 0.7); zTeamRing.position.y = 1 + f * 12; }
      { const f = zseg(s, ZLAND, ZLAND + 0.6); zGlow.visible = f > 0 && f < 1; const g = 26 + zOut(f) * 60; zGlow.scale.set(g, g, 1); zGlow.material.opacity = 0.85 * (1 - f); }
      SPK.forEach((p, i) => { const f = (s - p.s) / p.L, m = zSpk[i]; m.visible = f > 0 && f < 1; if (!m.visible) return; const e = zOut(f);
        m.position.set(ZBX + Math.cos(p.a) * (20 + p.out * e), 2 + p.up * e - 26 * f * f, ZBZ + Math.sin(p.a) * (18 + p.out * e)); const z2 = 4 * (1 - f) + 1; m.scale.set(z2, z2, 1); m.material.opacity = (Math.floor(f * 8) % 2 ? 0.5 : 1) * (1 - f * 0.6); });
      // 新しい灯浮標: 水から浮かび、守りの数だけ 1 つずつ点く
      zNew.visible = s >= ZLAND + 0.1;
      zNewB.forEach((g, i) => { const f = zseg(s, ZLAND + 0.1 + i * 0.03, ZLAND + 0.4 + i * 0.03); g.position.y = -5 + 5 * zOut(f) + Math.sin(f * Math.PI) * 1.4; g.userData.l.material = i < ZNEWN && s >= 1.25 + i * 0.08 ? zLit : zDim; });
      if (!ZS.userCam && s <= ZEND) { const a1 = zsm(zseg(s, 0, ZLAND)), a2 = zsm(zseg(s, ZLAND, ZEND));
        cam.tx = ZBX; cam.tz = ZBZ - 6 + 6 * a2; cam.az = ZAZ - 6 * a1 - 6 * a2; cam.el = 30 + 4 * a1 + 6 * a2; cam.d = 250 - 15 * a1 + 50 * a2; }
      if (!ZS.told && s >= ZDONE) { ZS.told = true; if (OPT.done) OPT.done(true); }
    }
    const seqGo = (at) => { ZS.s = performance.now() - at * 1000; ZS.told = at >= ZDONE; ZS.userCam = false; if (OPT.done) OPT.done(at >= ZDONE); };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) seqGo(ZEND);
    // ---------- 操作
    const clampCam = () => { cam.el = Math.max(22, Math.min(88, cam.el)); cam.d = Math.max(220, Math.min(1500, cam.d)); };
    let tw = null; const fly = (to) => { const from = { ...cam }, s = performance.now(); cancelAnimationFrame(tw);
      const step = (n) => { const f = Math.min(1, (n - s) / 320), e = 1 - Math.pow(1 - f, 3); for (const k in to) cam[k] = from[k] + (to[k] - from[k]) * e; clampCam(); if (f < 1) tw = requestAnimationFrame(step); }; tw = requestAnimationFrame(step); };
    // ドラッグ = 動かす（✥ で「回す」に切り替え）／2 本指 = つまんで拡大・ひねって回す・そろえて動かす／右ドラッグ・Shift = 回す（play_sea/world.js と同じ）
    const ptr = new Map(); let pinch = null, btn = 0, dragMode = 'pan';
    let down = null;
    renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());
    const pinchOf = () => { const [p1, p2] = [...ptr.values()]; return { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), ang: Math.atan2(p2[1] - p1[1], p2[0] - p1[0]), mx: (p1[0] + p2[0]) / 2, my: (p1[1] + p2[1]) / 2 }; };
    const panBy = (dx, dy) => { const a = cam.az * Math.PI / 180, k = cam.d / 900; cam.tx -= (Math.cos(a) * dx - Math.sin(a) * dy * 1.2) * k; cam.tz -= (-Math.sin(a) * dx - Math.cos(a) * dy * 1.2) * k; };
    renderer.domElement.addEventListener('pointerdown', (e) => { cancelAnimationFrame(tw); ZS.userCam = true; try { renderer.domElement.setPointerCapture(e.pointerId); } catch (er) { } ptr.set(e.pointerId, [e.clientX, e.clientY]); btn = e.button; down = ptr.size === 1 ? [e.clientX, e.clientY, performance.now()] : null; pinch = ptr.size === 2 ? pinchOf() : null; });
    renderer.domElement.addEventListener('pointermove', (e) => { if (!ptr.has(e.pointerId)) return; const [px, py] = ptr.get(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptr.size === 1) { const dx = e.clientX - px, dy = e.clientY - py;
        if (dragMode === 'rotate' || btn === 2 || e.shiftKey) { cam.az += dx * 0.35; cam.el += dy * 0.25; } else panBy(dx, dy); }
      else if (ptr.size === 2 && pinch) { const n = pinchOf(); if (n.d > 8 && pinch.d > 8) cam.d *= pinch.d / n.d;
        let da = n.ang - pinch.ang; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2; cam.az += da * 180 / Math.PI;
        panBy(n.mx - pinch.mx, n.my - pinch.my); pinch = n; }
      clampCam(); });
    const up = (e) => { if (down && e.type === 'pointerup' && ptr.size === 1 && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 500) tapAt(e); down = null; ptr.delete(e.pointerId); pinch = ptr.size === 2 ? pinchOf() : null; };
    renderer.domElement.addEventListener('pointerup', up); renderer.domElement.addEventListener('pointercancel', up);
    renderer.domElement.addEventListener('wheel', (e) => { e.preventDefault(); cam.d *= Math.exp(e.deltaY * 0.001); clampCam(); }, { passive: false });

    const setBd = (v) => { U.uBd.value = v; boomMesh.visible = v === 1; ropeMesh.visible = v === 2; }; setBd(4);
    const ro = new ResizeObserver(resize); ro.observe(stage);
    resize(); applyCam(); raf = requestAnimationFrame(frame);
    cam.tx = ZBX; cam.tz = ZBZ - 6; cam.az = ZAZ; cam.el = 30; cam.d = 250;
    return {
      act: (a) => { if (a === 'move') startMove(); else if (a === 'cancel') select(KOMA[0]); else if (a === 'close') select(null); else if (a === 'me') { const me = KOMA[0]; fly({ tx: me.to.x, tz: me.to.z, d: Math.min(cam.d, 420) }); select(me); } },
      rl: () => fly({ az: cam.az - 60 }), rr: () => fly({ az: cam.az + 60 }), tl: () => fly({ el: cam.el > 70 ? 30 : cam.el > 40 ? 82 : 48 }), zi: () => fly({ d: cam.d * 0.78 }), zo: () => fly({ d: cam.d / 0.78 }),
      dg: () => { dragMode = dragMode === 'pan' ? 'rotate' : 'pan'; return dragMode; },
      replay: () => seqGo(0), skip: () => seqGo(ZEND), seek: (a) => seqGo(a),
      dispose: () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); try { renderer.dispose(); } catch (er) { } if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); }
    };
  }
  renderVals() {
    const st = this.state || {};
    if (!this._ref) this._ref = (el) => { this.stage = el; if (el) this.tryBoot(); };
    if (!this._fref) this._fref = (el) => { this.flashEl = el; };
    return {
      stageRef: this._ref, flashRef: this._fref, loading: !st.ready, done: !!st.done,
      replay: () => { if (this.api) this.api.replay(); }
    };
  }
}
      return Component;
    },
  },
  "M11_boss_cell": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:#050B1E;color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div ref=\"{{stageRef}}\" role=\"img\" aria-label=\"{{aria}}\" style=\"position:absolute;inset:0;touch-action:none\"></div>\n<sc-if value=\"{{loading}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#8A9AC8;pointer-events:none\">海を描いています…</div></sc-if>\n\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;width:390px;height:120px;background:linear-gradient(180deg,rgba(2,5,14,.85),rgba(2,5,14,0));pointer-events:none\"></div>\n<div style=\"position:absolute;left:16px;right:16px;top:12px;height:44px;display:flex;align-items:center;gap:12px;pointer-events:none\">\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">BOSS CELL</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">ボスのマス · {{bossName}}</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:18px;height:18px;padding:0 8px;border:1px solid {{chipBd}};color:{{chipInk}}\">{{chipText}}</span>\n</div>\n\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;bottom:0;width:390px;height:140px;background:linear-gradient(0deg,rgba(2,5,14,.9),rgba(2,5,14,0));pointer-events:none\"></div>\n<div role=\"group\" aria-label=\"ボスのマスの状態\" style=\"position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:1.5px;padding:1.5px;background:rgba(0,229,255,.5);box-shadow:0 0 20px rgba(0,229,255,.14)\">\n<button type=\"button\" class=\"seg\" onClick=\"{{toBoss}}\" aria-pressed=\"{{bossPressed}}\" style=\"background:{{bossBg}};color:{{bossInk}}\">占領前</button>\n<button type=\"button\" class=\"seg\" onClick=\"{{toCap}}\" aria-pressed=\"{{capPressed}}\" style=\"background:{{capBg}};color:{{capInk}}\">占領後</button>\n</div>\n\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.seg{flex:1;height:48px;margin:0;border:0;cursor:pointer;font-family:'DotGothic16','Hiragino Sans',sans-serif;font-size:15px}",
    make: (DCLogic) => {
class Component extends DCLogic {
  bossIx() { const L = ['ダイオウイカ', 'チョウチンアンコウ', 'デメニギス', 'ミツクリザメ', 'フクロウナギ', 'ダイオウグソクムシ', 'リュウグウノツカイ']; const i = L.indexOf(this.props.boss || ''); return i < 0 ? 0 : i; }
  teamIx() { const L = ['紅潮丸', '白鯨', '金波', '青嵐', '翠波', '藤波']; const i = L.indexOf(this.props.team || ''); return i < 0 ? 0 : i; }
  view() { const s = this.state || {}; if (s.view) return s.view; return /^占領後/.test(this.props.state || '') ? 'cap' : 'boss'; }
  bootKey() { return this.bossIx() + '|' + this.teamIx(); }
  componentDidMount() { this.tryBoot(); }
  componentDidUpdate(prev) {
    if (prev && prev.state !== this.props.state && (this.state || {}).view) { this.setState({ view: null }); return; }
    if (this.api && this.bootedKey !== this.bootKey()) { this.api.dispose(); this.api = null; this.tryBoot(); return; }
    if (this.api) this.api.setView(this.view());
  }
  componentWillUnmount() { clearTimeout(this.wt); this.token = (this.token || 0) + 1; if (this.api) this.api.dispose(); this.api = null; }
  tryBoot() {
    clearTimeout(this.wt);
    if (this.api || !this.stage) return;
    if (typeof window.THREE === 'undefined') { this.wt = setTimeout(() => this.tryBoot(), 120); return; }
    const key = this.bootKey(), tok = (this.token = (this.token || 0) + 1);
    // ボス 7 体のドット絵（Codex・48×48）と渦（Codex・64×64）
    const BOSS = ['/tree/newyear/board/boss_squid.png', '/tree/newyear/board/boss_anglerfish.png', '/tree/newyear/board/boss_barreleye.png', '/tree/newyear/board/boss_goblin.png', '/tree/newyear/board/boss_gulper.png', '/tree/brand/ev/newyear/manual/4eaad9dde1b9b95f94db1944fa78bd71.png', '/tree/newyear/board/boss_oarfish.png'];
    const load = (id) => new Promise((ok, ng) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ng(new Error('絵を読めない ' + id)); im.src = '' + id; });
    Promise.all([load(BOSS[this.bossIx()]), load('/tree/newyear/board/vortex64.png')]).then(([boss, vortex]) => {
      if (tok !== this.token || this.api || !this.stage) return;
      try {
        this.bootedKey = key;
        this.api = this.bootCell(this.stage, { team: this.teamIx(), boss: this.bossIx(), view: this.view() }, { boss, vortex });
        if (!this.state || !this.state.ready) this.setState({ ready: true });
      } catch (err) { this.setState({ ready: true, err: String(err) }); }
    }).catch((err) => { if (tok === this.token) this.setState({ ready: true, err: String(err) }); });
  }
  bootCell(stage, OPT, IMG) {
    const T = window.THREE;
    // ---------- 色（M09 と同じ）
    const TEAM = [ // 明るい・中・暗い・海（明）・海（暗）
     ['#FF5068','#C8304A','#8E2238','#45142E','#2A0C22'], ['#EAF0FF','#C6CEDF','#6E7896','#2E3552','#1C2238'], ['#FFD84A','#C9952E','#8A6A1C','#3A2E1A','#241C12'],
     ['#4F8BFF','#3460C0','#24407A','#142C66','#0C1C45'], ['#3DF29A','#22B070','#1A7A52','#0E3A3A','#0A2628'], ['#C77DFF','#7A44B0','#3A1F5C','#2A1648','#1A0E30']];
    const ZC = TEAM[OPT.team];
    const INR = 21.6506;
    const M4 = (x, y, z, ry, rx, rz, s, sy, sz) => new T.Matrix4().compose(new T.Vector3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new T.Vector3(s == null ? 1 : s, sy == null ? (s == null ? 1 : s) : sy, sz == null ? (s == null ? 1 : s) : sz));
    const LAMB = new T.MeshLambertMaterial({ vertexColors: true });
    class B {
      constructor() { this.p = []; this.c = []; }
      add(g, col, m) { const gg = g.index ? g.toNonIndexed() : g; if (m) gg.applyMatrix4(m); const a = gg.attributes.position.array, c = new T.Color(col); for (let i = 0; i < a.length; i += 3) { this.p.push(a[i], a[i + 1], a[i + 2]); this.c.push(c.r, c.g, c.b); } return this; }
      mesh() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, LAMB); m.castShadow = m.receiveShadow = true; return m; }
    }
    const box = (w, h, d) => new T.BoxGeometry(w, h, d).translate(0, h / 2, 0);
    const cl = (v) => Math.max(0, Math.min(1, v)), seg = (t, a, b) => cl((t - a) / (b - a));
    const zIn = (f) => f * f * f, zOut = (f) => 1 - Math.pow(1 - f, 3);

    // ---------- three.js の準備（M09 と同じ光と空）
    const renderer = new T.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(3, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.BasicShadowMap;
    stage.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', touchAction: 'none' });
    const scene = new T.Scene(); scene.background = new T.Color('#050B1E'); scene.fog = new T.Fog('#0A1530', 500, 1800);
    const camera = new T.PerspectiveCamera(30, 1, 10, 6000);
    const SUN = new T.Vector3(-0.42, 0.34, -0.84).normalize();
    const KEY = new T.Vector3(-0.5, 0.78, 0.38).normalize();
    scene.add(new T.HemisphereLight('#8EA4DA', '#241A3A', 0.62));
    const rim = new T.DirectionalLight('#FF6A4A', 0.55); rim.position.copy(SUN).multiplyScalar(400); scene.add(rim);
    const sun = new T.DirectionalLight('#FFE6D0', 0.72); sun.position.copy(KEY).multiplyScalar(400); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -90, right: 90, top: 90, bottom: -90, near: 10, far: 1200 }); sun.shadow.bias = -0.0015; scene.add(sun); scene.add(sun.target);
    const sky = new T.Mesh(new T.SphereGeometry(4000, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
      uniforms: { sun: { value: SUN } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vD; uniform vec3 sun;
      void main(){ float h = vD.y; vec2 a = normalize(vD.xz), s = normalize(sun.xz); float az = max(dot(a,s),0.);
        vec3 c = mix(vec3(.04,.08,.19), vec3(.008,.02,.06), smoothstep(0.,.5,h));
        float g = pow(az, 18.) * exp(-max(h,0.)*16.); c = mix(c, vec3(.69,.12,.21), clamp(g*1.4,0.,1.)); c = mix(c, vec3(1.,.35,.24), clamp(g*g*1.3,0.,1.));
        float st = step(.5, fract(h*90.)); c = mix(c, vec3(.43,.08,.19), g*.5*st*step(.01,h));
        if (h < 0.) c = vec3(.02,.04,.12);
        gl_FragColor = vec4(c,1.); }` }));
    sky.renderOrder = -1; scene.add(sky);

    // ---------- 海（平らな水面・マスの線は 1 ドット・波頭は切れ切れの横線）
    const U = { uT: { value: 0 }, uHole: { value: 21.4 } };   // uHole = 渦の穴（海をくり抜いて漏斗を見せる）
    const sea = new T.Mesh(new T.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), new T.ShaderMaterial({ uniforms: U, fog: false,
      vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vW; uniform float uT; uniform float uHole;
      float hexd(vec2 p){ p = abs(p); return max(p.x, dot(p, vec2(.5,.8660254))); }
      void main(){ vec2 p = vW.xz; if (length(p) < uHole) discard;
        float r = p.y/37.5, q = p.x/43.30127 - r*.5, s = -q - r;
        float rq = floor(q+.5), rr = floor(r+.5), rs = floor(s+.5);
        float dq = abs(rq-q), dr = abs(rr-r), ds = abs(rs-s);
        if (dq > dr && dq > ds) rq = -rr-rs; else if (dr > ds) rr = -rq-rs;
        vec2 cen = vec2(43.30127*(rq + rr*.5), 37.5*rr); float hd = hexd(p - cen), dc = length(p);
        vec3 c = mix(vec3(.059,.122,.27), vec3(.02,.043,.118), smoothstep(60.,700.,dc));
        float w = step(.982, fract(p.y*.045 + sin(p.x*.03 + uT*.6)*.35 + uT*.05)) * step(.45, fract(p.x*.021 + uT*.08));
        c = mix(c, vec3(.118,.29,.478), w*.85*(1.-smoothstep(200.,800.,dc)));
        c = mix(c, vec3(.086,.188,.369), step(21.,hd)*(1.-smoothstep(160.,520.,dc)));
        gl_FragColor = vec4(c,1.); }` }));
    sea.receiveShadow = false; scene.add(sea);

    // ---------- 角の灯浮標 6 つ（だれも占領していない = シアン・占領 = チームの色）
    const lampMat = new T.MeshBasicMaterial({ color: '#00E5FF' });
    { const body = new T.MeshLambertMaterial({ color: '#2E3552' });
      for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i) * Math.PI / 180, x = Math.cos(a) * 21.2, z = Math.sin(a) * 21.2;
        const b = new T.Mesh(new T.CylinderGeometry(1.3, 1.8, 3.6, 6).translate(0, 0.6, 0), body); b.position.set(x, 0, z); b.castShadow = true; scene.add(b);
        const l = new T.Mesh(new T.BoxGeometry(1.7, 1.7, 1.7), lampMat); l.position.set(x, 3.3, z); l.rotation.y = Math.PI / 4; scene.add(l); } }

    // ---------- 占領前: 渦（Codex の渦を漏斗に貼る）＋ボス（Codex のドット絵を厚みのある立体に）
    const boss = new T.Group(); scene.add(boss);
    const vtx = new T.Group(); boss.add(vtx);
    { const tex = new T.Texture(IMG.vortex); tex.magFilter = tex.minFilter = T.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true;
      const pts = []; for (let i = 0; i <= 14; i++) { const f = i / 14; pts.push(new T.Vector2(Math.max(0.6, 21.6 * (1 - f)), -16 * Math.pow(f, 1.7) + 0.05)); }
      const g = new T.LatheGeometry(pts, 48); const pa = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < pa.count; i++) uv.setXY(i, 0.5 + pa.getX(i) / 43.2, 0.5 - pa.getZ(i) / 43.2);
      uv.needsUpdate = true;
      const fun = new T.Mesh(g, new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide, alphaTest: 0.5, fog: false })); vtx.add(fun); vtx.userData.fun = fun;
      const ring = new T.Mesh(new T.RingGeometry(21.9, 23.6, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.9 })); ring.position.y = 0.2; vtx.add(ring); vtx.userData.ring = ring; }
    // ボスの立体: 縁から 1 ドットごとに厚くなる（いちばん厚い所で 6 ドット）
    const voxBoss = new T.Group(); boss.add(voxBoss);
    const BS = OPT.boss === 0 ? 0.98 : 0.86;
    { const W = 48, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(IMG.boss, 0, 0, W, W);
      const d = x.getImageData(0, 0, W, W).data, on = (i, j) => i >= 0 && j >= 0 && i < W && j < W && d[(j * W + i) * 4 + 3] > 127;
      const dist = new Int8Array(W * W); const q = [];
      for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j)) { if (!on(i - 1, j) || !on(i + 1, j) || !on(i, j - 1) || !on(i, j + 1)) { dist[j * W + i] = 1; q.push(i, j); } }
      for (let k = 0; k < q.length; k += 2) { const i = q[k], j = q[k + 1], v = dist[j * W + i]; if (v >= 3) continue;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const ii = i + a, jj = j + b; if (on(ii, jj) && !dist[jj * W + ii]) { dist[jj * W + ii] = v + 1; q.push(ii, jj); } }); }
      const vox = []; let minY = W;
      for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j)) { const t = Math.min(3, dist[j * W + i] || 3), o = (j * W + i) * 4; minY = Math.min(minY, j);
        for (let z = -t; z < t; z++) vox.push([i, j, z, d[o], d[o + 1], d[o + 2]]); }
      let maxY = 0; vox.forEach((v) => { maxY = Math.max(maxY, v[1]); });
      const im = new T.InstancedMesh(new T.BoxGeometry(BS, BS, BS), new T.MeshLambertMaterial(), vox.length); im.castShadow = true;
      const col = new T.Color();
      vox.forEach(([i, j, z, r, g, b], k) => { im.setMatrixAt(k, M4((i - 23.5) * BS, (maxY - j) * BS, (z + 0.5) * BS)); col.setRGB(r / 255, g / 255, b / 255); im.setColorAt(k, col); });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      voxBoss.add(im); voxBoss.userData.h = (maxY - minY + 1) * BS; }
    const BOSS_Y = -voxBoss.userData.h * 0.26;   // 下の 4 分の 1 は渦の中
    // しぶき: 渦の縁を回りながら内へ吸い込まれる白い四角
    const spray = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#FFFFFF' }), 22); spray.frustumCulled = false; boss.add(spray);
    const SP = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * Math.PI * 2, ph: (i * 0.37) % 1, s: 0.8 + (i % 3) * 0.35 }));

    // ---------- 占領後: 自チームの色のマス＋錨（M09 の錨そのまま）＋広がる輪
    const cap = new T.Group(); cap.visible = false; scene.add(cap);
    const tile = new T.Group(); cap.add(tile);
    { const m = new T.Mesh(new T.CylinderGeometry(23.4, 23.4, 3.4, 6, 1), [new T.MeshLambertMaterial({ color: ZC[2] }), new T.MeshLambertMaterial({ color: ZC[0] }), new T.MeshLambertMaterial({ color: '#0A1530' })]);
      m.castShadow = m.receiveShadow = true; tile.add(m);
      const rimT = (r0, r1, c) => { const g = new T.RingGeometry(r0, r1, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2); const mm = new T.Mesh(g, new T.MeshBasicMaterial({ color: c })); mm.position.y = 1.75; tile.add(mm); };
      rimT(18.4, 22.6, '#FFFFFF'); rimT(7.4, 12.6, ZC[1]); }
    const mon = new T.Group(); mon.scale.setScalar(1.6); cap.add(mon);
    const monIn = new T.Group(); mon.add(monIn);
    { // 錨: 鋼の柄と腕・自チームの色の横木と鎖。冠は水の中に半分沈める（M09 と同じ形）
      const b = new B(), ST = '#C6CEDF', SD = '#6E7896';
      b.add(box(2.8, 31, 2.8), ST, M4(0, -5, 0));
      b.add(box(1, 31, 3), SD, M4(1.4, -5, 0));
      b.add(new T.TorusGeometry(3.4, 1, 6, 12), ST, M4(0, 29.6, 0));
      b.add(box(17, 2.6, 2.6), ZC[0], M4(0, 21.4, 0));
      b.add(box(17, 0.8, 2.7), ZC[1], M4(0, 21.4, 0));
      [-1, 1].forEach((k) => b.add(new T.IcosahedronGeometry(1.7, 0), ZC[1], M4(k * 9, 22.7, 0)));
      b.add(new T.TorusGeometry(10.5, 1.6, 6, 16, Math.PI), ST, M4(0, 6, 0, 0, 0, Math.PI));
      [-1, 1].forEach((k) => { b.add(new T.ConeGeometry(3.2, 6.5, 4).translate(0, 3.25, 0), ST, M4(k * 10.5, 5, 0, Math.PI / 4, 0, -k * 0.55, 1, 1, 0.45)); });
      b.add(new T.IcosahedronGeometry(2.6, 0), SD, M4(0, -4.4, 0));
      for (let i = 0; i < 9; i++) { const f = i / 8, x = 3.6 + f * 13 + Math.sin(f * 3) * 1.5, y = 27 - f * 27 - Math.sin(f * Math.PI) * 4;
        b.add(new T.TorusGeometry(1.5, 0.5, 4, 8).scale(1, 1.5, 1), i % 2 ? ZC[1] : ZC[0], M4(x, y, 0.4, i % 2 ? Math.PI / 2 : 0, 0, -0.9 + f * 0.6)); }
      monIn.add(b.mesh()); monIn.rotation.set(0, -0.25, 0.1); }
    const rings = [0, 1, 2].map((i) => { const m = new T.Mesh(new T.RingGeometry(23.4, 25.2, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: i ? '#EEF2FA' : ZC[0], transparent: true, opacity: 0, depthWrite: false })); m.position.y = 0.3; cap.add(m); return m; });

    // ---------- 低い解像度で描いて、輪郭をつけて拡大する（M09 と同じ・色の置き換えはしない）
    let rt = null, CW = 1, CH = 1; const PX = 1.5;
    const post = new T.ShaderMaterial({
      uniforms: { tC: { value: null }, tD: { value: null }, res: { value: new T.Vector2() }, nf: { value: new T.Vector2(10, 6000) } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D tC, tD; uniform vec2 res, nf;
      float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2. - 1.; return 2.*nf.x*nf.y / (nf.y + nf.x - z*(nf.y - nf.x)); }
      void main(){ vec2 px = floor(vUv*res), uv = (px + .5)/res; vec3 c = texture2D(tC, uv).rgb;
        float d0 = lin(uv), th = max(1.4, d0*.022); vec2 e = 1./res; float far = 0.;
        far = max(far, lin(uv+vec2(e.x,0.)) - d0); far = max(far, lin(uv-vec2(e.x,0.)) - d0); far = max(far, lin(uv+vec2(0.,e.y)) - d0); far = max(far, lin(uv-vec2(0.,e.y)) - d0);
        if (far > th && d0 < 3000.) c = mix(c, vec3(.008,.02,.059), .88);
        gl_FragColor = vec4(c, 1.); }` });
    const pScene = new T.Scene(), pCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); pScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), post));
    function makeRT() {
      if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
      const dpr = renderer.getPixelRatio(), blk = Math.max(2, Math.round(PX * dpr)), w = Math.max(60, Math.round(CW * dpr / blk)), h = Math.max(60, Math.round(CH * dpr / blk));
      rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
      rt.depthTexture = new T.DepthTexture(w, h); rt.depthTexture.type = T.UnsignedIntType;
      post.uniforms.tC.value = rt.texture; post.uniforms.tD.value = rt.depthTexture; post.uniforms.res.value.set(w, h);
    }

    // ---------- カメラ: ゆっくり回る・ドラッグで回す／傾ける
    const cam = { az: 28, el: 30, d: 215, ty: 13 }; let drag = null, idleAt = 0;
    function applyCam() { const e = cam.el * Math.PI / 180, a = cam.az * Math.PI / 180;
      camera.position.set(Math.sin(a) * Math.cos(e) * cam.d, cam.ty + Math.sin(e) * cam.d, Math.cos(a) * Math.cos(e) * cam.d); camera.lookAt(0, cam.ty, 0); }
    function resize() { const r = stage.getBoundingClientRect(); CW = Math.max(1, r.width); CH = Math.max(1, r.height); renderer.setSize(CW, CH, false); camera.aspect = CW / CH; camera.updateProjectionMatrix(); makeRT(); }
    const cvs = renderer.domElement;
    const onDown = (e) => { drag = { x: e.clientX, y: e.clientY, az: cam.az, el: cam.el }; try { cvs.setPointerCapture(e.pointerId); } catch (_) {} };
    const onMove = (e) => { if (!drag) return; cam.az = drag.az - (e.clientX - drag.x) * 0.45; cam.el = Math.max(12, Math.min(72, drag.el + (e.clientY - drag.y) * 0.3)); };
    const onUp = () => { drag = null; idleAt = performance.now(); };
    cvs.addEventListener('pointerdown', onDown); cvs.addEventListener('pointermove', onMove); cvs.addEventListener('pointerup', onUp); cvs.addEventListener('pointercancel', onUp);
    window.addEventListener('resize', resize);

    // ---------- 状態の切り替え（占領前 ⇄ 占領後）
    let view = OPT.view, from = OPT.view, trS = -10;
    const setLamps = (c) => lampMat.color.set(c);
    setLamps(view === 'cap' ? ZC[0] : '#00E5FF');

    let last = 0, t0 = performance.now(), alive = true, raf = 0, prevT = 0;
    function frame(now) {
      if (!alive) return; raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < 33) return; last = now;
      const t = (now - t0) / 1000, dt = Math.min(0.1, t - prevT); prevT = t; U.uT.value = t;
      if (!drag && now - idleAt > 2500) cam.az += dt * 7;
      const f = cl((t - trS) / 1.5);
      // 占領前の動き: 渦が回る・ボスが揺れる・しぶき
      vtx.userData.fun.rotation.y -= dt * 0.9;
      vtx.userData.ring.material.opacity = 0.55 + 0.4 * (Math.floor(t * 2.5) % 2);
      let bossY = BOSS_Y + Math.sin(t * 1.3) * 1.2, vs = 1, bossOn = true;
      let capOn = view === 'cap', tileS = 1, monY = 2.5 + Math.sin(t * 1.1) * 0.35;
      if (view === 'cap' && from === 'boss' && f < 1) {   // ボスが沈む → 渦が閉じる → マスが自チームの色に → 錨が勢いよく上がる
        const sink = zIn(seg(f, 0, 0.38)), close = seg(f, 0.2, 0.5), up = seg(f, 0.45, 0.62), rise = seg(f, 0.55, 0.95);
        bossY -= 60 * sink; vs = Math.max(0.001, 1 - close); bossOn = close < 1;
        capOn = up > 0; tileS = Math.max(0.001, zOut(up)); monY = 2.5 - 42 * (1 - zOut(rise)) + Math.sin(rise * Math.PI) * 3;
        setLamps(f > 0.5 ? ZC[0] : '#00E5FF');
      } else if (view === 'boss' && from === 'cap' && f < 1) {   // 戻すとき: 渦が開いてボスが上がる
        const open = zOut(seg(f, 0, 0.35)), rise = zOut(seg(f, 0.2, 0.85));
        capOn = false; vs = Math.max(0.001, open); bossY = BOSS_Y - 60 * (1 - rise) + Math.sin(t * 1.3) * 1.2;
        setLamps('#00E5FF');
      } else if (view === 'cap') { bossOn = false; }
      boss.visible = bossOn; vtx.scale.set(vs, 1, vs); U.uHole.value = bossOn ? 21.4 * vs : 0;
      voxBoss.position.y = bossY; voxBoss.rotation.y = Math.sin(t * 0.7) * 0.28; voxBoss.rotation.z = Math.sin(t * 1.1) * 0.03;
      SP.forEach((p, i) => { const u = (t * 0.35 + p.ph) % 1, a = p.a - t * 1.6 - u * 3, rr = 22 * (1 - u * 0.85), y = -14 * Math.pow(u, 1.7) + 0.6 + Math.sin(u * Math.PI) * 2.5;
        spray.setMatrixAt(i, M4(Math.cos(a) * rr * vs, y, Math.sin(a) * rr * vs, a, 0, 0, p.s * (1 - u * 0.6))); });
      spray.instanceMatrix.needsUpdate = true;
      // 占領後の動き: 錨が小さく揺れる・自チームの色の輪が広がる
      cap.visible = capOn; tile.scale.set(tileS, 1, tileS);
      monIn.position.y = monY; monIn.rotation.z = 0.1 + Math.sin(t * 0.8) * 0.025;
      rings.forEach((m, i) => { const u = ((t * 0.45) + i / 3) % 1; m.scale.set(1 + u * 0.7, 1, 1 + u * 0.7); m.material.opacity = (1 - u) * (i ? 0.35 : 0.8) * (capOn ? 1 : 0); });
      applyCam();
      renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(pScene, pCam);
    }
    resize(); applyCam(); raf = requestAnimationFrame(frame);
    return {
      setView(v) { if (v === view) return; from = view; view = v; trS = (performance.now() - t0) / 1000; },
      dispose() { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', resize);
        cvs.removeEventListener('pointerdown', onDown); cvs.removeEventListener('pointermove', onMove); cvs.removeEventListener('pointerup', onUp); cvs.removeEventListener('pointercancel', onUp);
        if (rt) { rt.depthTexture.dispose(); rt.dispose(); } renderer.dispose(); if (cvs.parentNode) cvs.parentNode.removeChild(cvs); }
    };
  }
  renderVals() {
    const st = this.state || {};
    if (!this._ref) this._ref = (el) => { this.stage = el; if (el) this.tryBoot(); };
    const NAMES = ['ダイオウイカ', 'チョウチンアンコウ', 'デメニギス', 'ミツクリザメ', 'フクロウナギ', 'ダイオウグソクムシ', 'リュウグウノツカイ'];
    const TEAMS = [['紅潮丸', '#FF5068'], ['白鯨', '#EAF0FF'], ['金波', '#FFD84A'], ['青嵐', '#4F8BFF'], ['翠波', '#3DF29A'], ['藤波', '#C77DFF']];
    const v = this.view(), capV = v === 'cap', bn = NAMES[this.bossIx()], tm = TEAMS[this.teamIx()];
    const on = { bg: '#00E5FF', ink: '#031B24' }, off = { bg: '#0A1328', ink: '#E8EEFF' };
    return {
      stageRef: this._ref, loading: !st.ready, bossName: bn,
      aria: capV ? '占領したボスのマス: ' + tm[0] + 'の色のマスに錨が立つ' : 'ボスのマス: 渦の中から' + bn + 'が現れている',
      chipText: capV ? tm[0] + ' が占領' : 'だれも占領していない', chipBd: capV ? tm[1] : 'rgba(0,229,255,.6)', chipInk: capV ? tm[1] : '#9FF4FF',
      bossPressed: capV ? 'false' : 'true', capPressed: capV ? 'true' : 'false',
      bossBg: capV ? off.bg : on.bg, bossInk: capV ? off.ink : on.ink, capBg: capV ? on.bg : off.bg, capInk: capV ? on.ink : off.ink,
      toBoss: () => this.setState({ view: 'boss' }), toCap: () => this.setState({ view: 'cap' })
    };
  }
}
      return Component;
    },
  },
  "M12_items": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0B2A4C 0%,#06142C 40%,#040B1A 100%);color:#EAF6FF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n<div aria-hidden=\"true\" style=\"position:absolute;left:-40px;right:-40px;top:-40px;height:260px;background:radial-gradient(ellipse 60% 70% at 50% 0%,rgba(159,230,242,.16),rgba(0,0,0,0) 70%)\"></div>\n<div style=\"position:absolute;left:14px;right:16px;top:14px;display:flex;align-items:center;gap:10px\">\n<a class=\"px2\" aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;padding:2px;box-sizing:border-box;background:#3D74B8;display:block\"><span class=\"px2\" style=\"width:100%;height:100%;background:#071630;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M4 0h1v1H4zM3 1h1v1H3zM2 2h1v3H2zM1 3h1v1H1zM3 5h1v1H3zM4 6h1v1H4z\" fill=\"#EAF6FF\"></path></svg></span></a>\n<h1 style=\"margin:0;flex:1;min-width:0;height:16px;display:flex;align-items:center;gap:8px;white-space:nowrap;font-weight:400\"><span class=\"arc\" style=\"font-size:9px;line-height:16px;color:#EAF6FF\">ITEMS</span><span style=\"font-size:13px;line-height:16px;color:#9FC3DA\">· アイテム</span></h1>\n<span class=\"arc\" style=\"flex:none;font-size:9px;color:#FFD86B\">{{total}}</span>\n</div>\n\n<sc-if value=\"{{empty}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;left:14px;right:16px;top:86px;height:200px;box-sizing:border-box;border:1.5px dashed #2A3A66;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#9FC3DA;font-size:13px\">\n<svg viewBox=\"0 0 24 24\" width=\"48\" height=\"48\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" style=\"opacity:.5\"><sc-for list=\"{{bagP}}\" as=\"p\" hint-placeholder-count=\"7\"><path fill=\"{{p.f}}\" d=\"{{p.d}}\"></path></sc-for></svg>\n<span>アイテムはまだありません</span>\n<span style=\"font-size:11px\">補給拠点を占領する・航海記で選ぶと手に入ります</span>\n</div></sc-if>\n\n<sc-if value=\"{{has}}\" hint-placeholder-val=\"{{ true }}\"><div role=\"list\" aria-label=\"持っているアイテム\" style=\"position:absolute;left:14px;right:16px;top:70px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px\">\n<sc-for list=\"{{tiles}}\" as=\"t\" hint-placeholder-count=\"9\"><div role=\"listitem\" style=\"filter:{{t.glow}}\"><button type=\"button\" onClick=\"{{t.go}}\" aria-pressed=\"{{t.on}}\" aria-label=\"{{t.aria}}\" class=\"px2\" style=\"width:100%;height:84px;border:0;margin:0;padding:2px;background:{{t.bd}};cursor:pointer;display:block\"><span class=\"px2\" style=\"height:100%;box-sizing:border-box;background:{{t.bg}};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;position:relative\">\n<svg viewBox=\"0 0 24 24\" width=\"40\" height=\"40\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" style=\"display:block\"><sc-for list=\"{{t.p}}\" as=\"p\" hint-placeholder-count=\"7\"><path fill=\"{{p.f}}\" d=\"{{p.d}}\"></path></sc-for></svg>\n<span style=\"font-size:12px;line-height:1;color:#EAF6FF\">{{t.name}}</span>\n<span class=\"arc\" style=\"position:absolute;right:7px;top:7px;font-size:8px;color:#FFD86B\">{{t.n}}</span>\n</span></button></div></sc-for>\n</div></sc-if>\n\n<sc-if value=\"{{has}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"position:absolute;left:0;right:0;bottom:0\">\n<div class=\"pxtop\" style=\"padding:2px 2px 0;background:#3D74B8\">\n<div class=\"pxtop\" style=\"padding:16px 16px 24px;background:#06142C;display:flex;flex-direction:column;gap:12px\">\n<div style=\"display:flex;align-items:center;gap:12px\">\n<svg viewBox=\"0 0 24 24\" width=\"40\" height=\"40\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" style=\"display:block;flex:none\"><sc-for list=\"{{s.p}}\" as=\"p\" hint-placeholder-count=\"7\"><path fill=\"{{p.f}}\" d=\"{{p.d}}\"></path></sc-for></svg>\n<div style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:6px\">\n<div style=\"display:flex;align-items:baseline;gap:8px\"><h2 style=\"margin:0;font-size:16px;line-height:1.2;font-weight:400\">{{s.name}}</h2><span class=\"arc\" style=\"font-size:8px;color:#FFD86B\">{{s.n}}</span></div>\n</div>\n</div>\n<p style=\"margin:0;font-size:12px;line-height:1.6;color:#C8D2F0\">{{s.eff}}</p>\n\n<sc-if value=\"{{s.isTeam}}\" hint-placeholder-val=\"{{ false }}\"><div role=\"radiogroup\" aria-label=\"狙うチーム\" style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px\"><sc-for list=\"{{teams}}\" as=\"m\" hint-placeholder-count=\"4\"><button type=\"button\" role=\"radio\" aria-checked=\"{{m.on}}\" onClick=\"{{m.go}}\" class=\"px2\" style=\"height:44px;border:0;margin:0;padding:2px;background:{{m.bd}};cursor:pointer\"><span class=\"px2\" style=\"height:100%;box-sizing:border-box;padding:0 10px;background:{{m.bg}};display:flex;align-items:center;gap:8px;font-size:13px;color:#EAF6FF\"><span style=\"width:10px;height:10px;flex:none;background:{{m.c}}\"></span>{{m.name}}<span style=\"margin-left:auto;font-size:11px;color:#9FC3DA\">{{m.sub}}</span></span></button></sc-for></div></sc-if>\n\n<sc-if value=\"{{s.isMember}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"display:flex;flex-direction:column;gap:6px\">\n<div role=\"radiogroup\" aria-label=\"チーム\" style=\"display:flex;flex-wrap:wrap;gap:6px\"><sc-for list=\"{{teams}}\" as=\"m\" hint-placeholder-count=\"4\"><button type=\"button\" role=\"radio\" aria-checked=\"{{m.on}}\" onClick=\"{{m.go}}\" disabled=\"{{m.off}}\" class=\"px2\" style=\"height:36px;border:0;margin:0;padding:2px;background:{{m.bd}};cursor:pointer;opacity:{{m.op}}\"><span class=\"px2\" style=\"height:100%;box-sizing:border-box;padding:0 10px;background:{{m.bg}};display:flex;align-items:center;gap:6px;font-size:12px;color:#EAF6FF\"><span style=\"width:8px;height:8px;flex:none;background:{{m.c}}\"></span>{{m.name}}</span></button></sc-for></div>\n<div role=\"radiogroup\" aria-label=\"移す人\" style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px\"><sc-for list=\"{{people}}\" as=\"m\" hint-placeholder-count=\"5\"><button type=\"button\" role=\"radio\" aria-checked=\"{{m.on}}\" onClick=\"{{m.go}}\" class=\"px2\" style=\"height:40px;border:0;margin:0;padding:2px;background:{{m.bd}};cursor:pointer\"><span class=\"px2\" style=\"height:100%;box-sizing:border-box;padding:0 6px;background:{{m.bg}};display:flex;align-items:center;justify-content:center;font-size:12px;color:#EAF6FF;white-space:nowrap;overflow:hidden\">{{m.name}}</span></button></sc-for></div>\n</div></sc-if>\n\n<sc-if value=\"{{s.isDone}}\" hint-placeholder-val=\"{{ false }}\"><div role=\"status\" class=\"px2\" style=\"min-height:44px;box-sizing:border-box;padding:10px 12px;background:rgba(255,216,107,.12);border-left:0;display:flex;align-items:center;gap:8px;font-size:13px;color:#FFD86B\">{{s.done}}</div></sc-if>\n\n<sc-if value=\"{{s.isBrief}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"height:52px;box-sizing:border-box;border:1.5px dashed #2A3A66;color:#9FC3DA;display:flex;align-items:center;justify-content:center;font-size:13px\">攻撃を始める前の BRIEFING で付けます</div></sc-if>\n<sc-if value=\"{{s.isLink}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"filter:drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))\"><a class=\"px2\" style=\"width:100%;height:52px;background:#55BDCE;color:#02101E;font-size:15px;text-decoration:none;display:flex;align-items:center;justify-content:center\">マスを選ぶ</a></span></sc-if>\n<sc-if value=\"{{s.isBtn}}\" hint-placeholder-val=\"{{ true }}\"><span style=\"filter:{{s.btnSh}}\"><button type=\"button\" onClick=\"{{s.use}}\" disabled=\"{{s.dis}}\" class=\"px2\" style=\"width:100%;height:52px;border:0;margin:0;background:{{s.btnBg}};color:{{s.btnInk}};font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center\">{{s.btn}}</button></span></sc-if>\n</div>\n</div>\n</div></sc-if>\n</div>",
    css: "body{margin:0}\n.px2{clip-path:polygon(4px 0,calc(100% - 4px) 0,calc(100% - 4px) 2px,calc(100% - 2px) 2px,calc(100% - 2px) 4px,100% 4px,100% calc(100% - 4px),calc(100% - 2px) calc(100% - 4px),calc(100% - 2px) calc(100% - 2px),calc(100% - 4px) calc(100% - 2px),calc(100% - 4px) 100%,4px 100%,4px calc(100% - 2px),2px calc(100% - 2px),2px calc(100% - 4px),0 calc(100% - 4px),0 4px,2px 4px,2px 2px,4px 2px)}\n.pxtop{clip-path:polygon(12px 0,calc(100% - 12px) 0,calc(100% - 12px) 4px,calc(100% - 8px) 4px,calc(100% - 8px) 8px,calc(100% - 4px) 8px,calc(100% - 4px) 12px,100% 12px,100% 100%,0 100%,0 12px,4px 12px,4px 8px,8px 8px,8px 4px,12px 4px)}\n.arc{font-family:'Press Start 2P',monospace}\n.box{padding:2px;background:#3D74B8}\n.box>div{position:relative;background:rgba(3,10,28,.92);overflow:hidden}\nbutton{font:inherit}\nbutton:focus-visible,a:focus-visible{outline:2px solid #FFD86B;outline-offset:2px}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    const SP = {"torpedo": [{"f": "#02050E", "d": "M5 8h3v1H5zM9 9h10v1H9zM20 10h1v1H20zM21 11h1v1H21zM9 12h1v1H9zM21 12h1v1H21zM6 13h2v1H6zM5 14h1v1H5zM9 14h10v1H9zM5 15h3v1H5z"}, {"f": "#65C4D2", "d": "M2 9h1v1H2zM2 10h1v1H2zM4 10h1v1H4zM12 10h4v1H12zM3 12h1v1H3zM4 13h1v1H4zM2 14h1v1H2z"}, {"f": "#0F1D41", "d": "M5 9h1v1H5zM8 9h1v1H8zM6 10h2v1H6zM20 12h1v1H20zM8 13h8v1H8zM19 13h2v1H19zM8 14h1v1H8z"}, {"f": "#364463", "d": "M6 9h2v1H6zM19 10h1v1H19zM7 11h2v1H7zM11 11h1v1H11zM5 12h2v1H5zM8 12h1v1H8zM6 14h2v1H6z"}, {"f": "#2D3D63", "d": "M8 10h1v1H8zM5 11h2v1H5zM9 11h2v1H9zM12 11h4v1H12zM19 11h2v1H19zM10 12h6v1H10zM19 12h1v1H19z"}, {"f": "#946E89", "d": "M9 10h3v1H9zM16 10h3v1H16zM7 12h1v1H7z"}, {"f": "#833340", "d": "M16 11h3v1H16zM16 12h3v1H16zM16 13h3v1H16z"}], "scout": [{"f": "#02050E", "d": "M17 4h2v1H17zM17 5h2v1H17zM14 6h1v1H14zM16 6h1v1H16zM19 6h1v1H19zM13 7h1v1H13zM16 7h1v1H16zM21 7h1v1H21zM12 8h1v1H12zM16 8h1v1H16zM20 8h2v1H20zM15 9h1v1H15zM20 9h2v1H20zM10 10h1v1H10zM17 10h1v1H17zM21 10h1v1H21zM9 11h1v1H9zM16 11h1v1H16zM8 12h1v1H8zM12 12h1v1H12zM18 12h2v1H18zM6 13h2v1H6zM11 13h1v1H11zM16 13h1v1H16zM5 14h1v1H5zM12 14h3v1H12zM4 15h1v1H4zM6 15h1v1H6zM11 15h1v1H11zM7 16h1v1H7zM9 16h1v1H9zM2 17h1v1H2zM6 17h2v1H6zM2 18h1v1H2zM4 18h3v1H4zM3 19h3v1H3z"}, {"f": "#481E34", "d": "M15 5h1v1H15zM20 5h1v1H20zM10 9h1v1H10zM10 11h1v1H10zM15 11h1v1H15zM14 12h4v1H14zM14 13h2v1H14zM9 14h3v1H9zM8 15h3v1H8zM2 16h1v1H2zM6 16h1v1H6zM8 17h2v1H8z"}, {"f": "#F3C76E", "d": "M16 5h1v1H16zM19 5h1v1H19zM20 6h1v1H20zM13 8h1v1H13zM15 8h1v1H15zM12 9h1v1H12zM16 9h1v1H16zM11 10h1v1H11zM16 10h1v1H16zM20 10h1v1H20zM11 11h1v1H11zM18 11h2v1H18zM11 12h1v1H11zM8 13h1v1H8zM12 13h1v1H12zM7 14h1v1H7zM5 15h1v1H5zM7 15h1v1H7zM4 16h1v1H4zM8 16h1v1H8zM3 17h1v1H3zM3 18h1v1H3z"}, {"f": "#F9E6A7", "d": "M15 6h1v1H15zM14 7h2v1H14zM17 7h1v1H17zM14 8h1v1H14zM11 9h1v1H11zM13 9h1v1H13zM9 12h1v1H9zM6 14h1v1H6zM3 16h1v1H3z"}, {"f": "#60CDB7", "d": "M17 6h2v1H17zM18 7h2v1H18zM17 8h3v1H17zM17 9h3v1H17zM18 10h2v1H18z"}, {"f": "#955B2E", "d": "M20 7h1v1H20zM12 10h1v1H12zM12 11h1v1H12zM17 11h1v1H17zM13 13h1v1H13zM5 16h1v1H5z"}, {"f": "#713B2B", "d": "M14 9h1v1H14zM13 10h3v1H13zM13 11h2v1H13zM20 11h1v1H20zM10 12h1v1H10zM13 12h1v1H13zM9 13h2v1H9zM8 14h1v1H8zM4 17h2v1H4z"}], "mine": [{"f": "#02050E", "d": "M11 2h2v1H11zM10 4h1v1H10zM5 5h1v1H5zM18 5h1v1H18zM9 6h1v1H9zM14 6h2v1H14zM19 6h1v1H19zM5 7h1v1H5zM6 8h1v1H6zM17 8h1v1H17zM5 9h1v1H5zM18 9h1v1H18zM5 10h1v1H5zM3 11h2v1H3zM7 11h2v1H7zM15 11h2v1H15zM19 11h2v1H19zM2 12h1v1H2zM9 12h1v1H9zM21 12h1v1H21zM3 13h2v1H3zM7 13h2v1H7zM15 13h2v1H15zM19 13h2v1H19zM5 14h1v1H5zM5 15h1v1H5zM18 15h1v1H18zM6 16h1v1H6zM17 16h1v1H17zM7 17h1v1H7zM16 17h1v1H16zM9 18h1v1H9zM14 18h2v1H14zM5 19h1v1H5zM18 19h1v1H18zM11 21h2v1H11z"}, {"f": "#98A3BA", "d": "M11 3h1v1H11zM10 5h2v1H10zM6 6h1v1H6zM17 6h1v1H17zM8 7h3v1H8zM8 8h3v1H8zM8 9h2v1H8zM7 12h1v1H7z"}, {"f": "#382E56", "d": "M12 3h1v1H12zM11 4h1v1H11zM14 5h1v1H14zM7 7h1v1H7zM16 8h1v1H16zM14 9h1v1H14zM5 12h1v1H5zM5 13h1v1H5zM12 13h1v1H12zM11 14h1v1H11zM11 19h1v1H11z"}, {"f": "#152147", "d": "M12 4h2v1H12zM8 6h1v1H8zM16 7h1v1H16zM16 9h2v1H16zM16 10h3v1H16zM17 11h2v1H17zM17 12h1v1H17zM19 12h1v1H19zM14 13h1v1H14zM18 13h1v1H18zM8 14h2v1H8zM10 15h3v1H10zM7 16h6v1H7zM5 17h1v1H5zM8 17h3v1H8zM4 18h1v1H4zM17 18h1v1H17zM12 19h1v1H12z"}, {"f": "#586587", "d": "M12 5h1v1H12zM5 6h1v1H5zM10 6h3v1H10zM18 6h1v1H18zM11 7h3v1H11zM7 8h1v1H7zM11 8h3v1H11zM6 9h2v1H6zM10 9h4v1H10zM6 10h7v1H6zM6 11h1v1H6zM9 11h2v1H9zM3 12h1v1H3zM15 12h2v1H15zM6 17h1v1H6zM11 17h1v1H11zM18 17h1v1H18zM5 18h1v1H5zM11 20h1v1H11z"}, {"f": "#3B466A", "d": "M13 5h1v1H13zM13 6h1v1H13zM6 7h1v1H6zM14 7h2v1H14zM17 7h1v1H17zM14 8h2v1H14zM15 9h1v1H15zM13 10h3v1H13zM5 11h1v1H5zM11 11h4v1H11zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h4v1H10zM20 12h1v1H20zM6 13h1v1H6zM10 13h2v1H10zM13 13h1v1H13zM6 14h2v1H6zM10 14h1v1H10zM12 14h1v1H12zM6 15h4v1H6zM12 17h1v1H12zM17 17h1v1H17zM11 18h2v1H11zM18 18h1v1H18zM12 20h1v1H12z"}, {"f": "#0F1F44", "d": "M4 6h1v1H4zM18 7h1v1H18zM14 12h1v1H14zM18 12h1v1H18zM9 13h1v1H9zM17 13h1v1H17zM13 14h6v1H13zM13 15h5v1H13zM13 16h4v1H13zM13 17h3v1H13zM6 18h1v1H6zM8 18h1v1H8zM10 18h1v1H10zM13 18h1v1H13zM19 18h1v1H19z"}], "fortress": [{"f": "#F6F2E3", "d": "M7 3h1v1H7zM6 7h1v1H6zM8 7h1v1H8zM10 7h4v1H10zM15 7h1v1H15zM17 7h2v1H17zM7 9h3v1H7zM14 9h3v1H14zM8 10h1v1H8zM15 10h1v1H15zM4 11h4v1H4zM17 11h3v1H17z"}, {"f": "#02050E", "d": "M8 3h1v1H8zM15 3h1v1H15zM9 4h6v1H9zM6 6h1v1H6zM6 8h12v1H6zM6 9h1v1H6zM10 9h4v1H10zM17 9h1v1H17zM3 10h1v1H3zM6 10h1v1H6zM11 10h2v1H11zM16 10h2v1H16zM20 10h1v1H20zM3 11h1v1H3zM9 11h1v1H9zM14 11h1v1H14zM20 11h1v1H20zM9 12h2v1H9zM13 12h2v1H13zM11 13h2v1H11zM3 15h1v1H3zM9 15h6v1H9zM20 15h1v1H20zM3 16h1v1H3zM2 19h1v1H2zM21 19h1v1H21zM2 20h7v1H2zM15 20h7v1H15z"}, {"f": "#B9AF94", "d": "M16 3h1v1H16zM7 4h2v1H7zM15 4h2v1H15zM14 7h1v1H14zM9 10h2v1H9zM13 10h2v1H13zM10 11h1v1H10zM13 11h1v1H13zM4 12h1v1H4zM4 13h1v1H4zM10 13h1v1H10zM13 13h1v1H13zM4 14h1v1H4zM3 17h1v1H3zM9 19h1v1H9zM14 19h1v1H14z"}, {"f": "#798199", "d": "M7 5h1v1H7zM9 5h1v1H9zM8 12h1v1H8zM12 12h1v1H12zM15 12h1v1H15zM5 13h2v1H5zM17 13h2v1H17zM5 14h1v1H5zM8 14h3v1H8zM16 14h2v1H16zM6 16h1v1H6zM8 16h1v1H8zM15 16h3v1H15zM19 16h1v1H19zM4 17h1v1H4zM8 17h1v1H8zM15 17h1v1H15zM17 17h1v1H17zM19 17h2v1H19zM5 19h2v1H5zM8 19h1v1H8zM15 19h4v1H15zM20 19h1v1H20z"}, {"f": "#494E67", "d": "M8 5h1v1H8zM10 5h7v1H10zM5 6h1v1H5zM7 6h2v1H7zM11 6h3v1H11zM16 6h1v1H16zM18 6h2v1H18zM5 7h1v1H5zM4 10h2v1H4zM7 10h1v1H7zM18 10h2v1H18zM8 11h1v1H8zM12 11h1v1H12zM15 11h1v1H15zM3 12h1v1H3zM7 12h1v1H7zM11 12h1v1H11zM17 12h1v1H17zM19 12h1v1H19zM7 13h1v1H7zM9 13h1v1H9zM14 13h1v1H14zM7 14h1v1H7zM13 14h1v1H13zM7 15h1v1H7zM7 16h1v1H7zM11 16h2v1H11zM5 17h1v1H5zM18 17h1v1H18zM12 18h1v1H12zM4 19h1v1H4zM7 19h1v1H7zM11 19h2v1H11zM19 19h1v1H19z"}, {"f": "#6B7696", "d": "M9 6h1v1H9zM14 6h2v1H14zM5 12h2v1H5zM16 12h1v1H16zM18 12h1v1H18zM8 13h1v1H8zM15 13h2v1H15zM19 13h1v1H19zM6 14h1v1H6zM14 14h2v1H14zM18 14h2v1H18zM4 15h3v1H4zM8 15h1v1H8zM15 15h5v1H15zM4 16h1v1H4zM6 17h2v1H6zM16 17h1v1H16zM3 19h1v1H3z"}, {"f": "#302141", "d": "M10 6h1v1H10zM17 6h1v1H17zM7 7h1v1H7zM9 7h1v1H9zM16 7h1v1H16zM11 11h1v1H11zM16 11h1v1H16zM11 14h2v1H11zM5 16h1v1H5zM9 16h2v1H9zM13 16h2v1H13zM18 16h1v1H18zM20 16h1v1H20zM9 17h6v1H9zM2 18h10v1H2zM13 18h8v1H13zM10 19h1v1H10zM13 19h1v1H13zM9 20h6v1H9z"}], "reinforce": [{"f": "#02050E", "d": "M7 4h4v1H7zM12 5h1v1H12zM4 6h1v1H4zM3 7h1v1H3zM13 7h1v1H13zM3 8h1v1H3zM13 8h1v1H13zM18 8h1v1H18zM3 9h1v1H3zM11 9h1v1H11zM19 9h1v1H19zM2 10h1v1H2zM2 11h3v1H2zM6 11h5v1H6zM20 11h1v1H20zM10 12h1v1H10zM20 12h1v1H20zM5 13h1v1H5zM6 14h3v1H6zM21 14h1v1H21zM9 15h3v1H9zM13 15h6v1H13zM20 15h2v1H20zM10 16h2v1H10zM13 16h6v1H13zM12 17h1v1H12zM17 17h1v1H17zM13 18h1v1H13zM17 18h1v1H17z"}, {"f": "#26214B", "d": "M4 5h1v1H4zM11 5h1v1H11zM11 6h2v1H11zM12 7h1v1H12zM11 8h2v1H11zM18 9h1v1H18zM10 10h1v1H10zM18 10h2v1H18zM19 11h1v1H19zM19 12h1v1H19zM9 13h1v1H9zM19 13h3v1H19zM19 15h1v1H19zM19 16h1v1H19zM14 18h3v1H14z"}, {"f": "#8D98B0", "d": "M5 5h1v1H5zM7 5h1v1H7zM5 7h1v1H5zM14 8h3v1H14zM12 9h1v1H12zM14 9h1v1H14zM3 10h1v1H3zM5 10h4v1H5zM12 11h1v1H12zM9 14h2v1H9zM12 14h2v1H12z"}, {"f": "#E6D38E", "d": "M6 5h1v1H6zM5 6h1v1H5zM8 6h1v1H8zM7 7h3v1H7zM8 8h1v1H8zM13 9h1v1H13zM4 10h1v1H4zM12 10h1v1H12zM16 10h1v1H16zM15 11h3v1H15zM16 12h1v1H16zM11 14h1v1H11z"}, {"f": "#2D3B5E", "d": "M8 5h1v1H8zM10 5h1v1H10zM6 6h2v1H6zM6 7h1v1H6zM10 7h1v1H10zM7 8h1v1H7zM15 9h1v1H15zM13 10h3v1H13zM13 11h2v1H13zM13 12h3v1H13zM17 12h1v1H17zM13 13h1v1H13zM16 13h1v1H16zM20 14h1v1H20z"}, {"f": "#27375D", "d": "M9 5h1v1H9zM9 6h2v1H9zM11 7h1v1H11zM6 8h1v1H6zM9 8h2v1H9zM17 8h1v1H17zM6 9h5v1H6zM16 9h2v1H16zM17 10h1v1H17zM18 11h1v1H18zM18 12h1v1H18zM14 13h2v1H14zM17 13h2v1H17z"}, {"f": "#615D70", "d": "M4 7h1v1H4zM4 8h2v1H4zM4 9h2v1H4zM9 10h1v1H9zM11 10h1v1H11zM5 11h1v1H5zM11 11h1v1H11zM5 12h1v1H5zM11 12h2v1H11zM6 13h1v1H6zM10 13h3v1H10zM14 14h6v1H14zM12 15h1v1H12zM12 16h1v1H12zM13 17h1v1H13zM18 17h1v1H18zM18 18h1v1H18z"}], "resortie": [{"f": "#02050E", "d": "M9 2h1v1H9zM14 2h1v1H14zM4 5h1v1H4zM15 5h1v1H15zM3 6h1v1H3zM11 6h1v1H11zM13 6h1v1H13zM15 6h2v1H15zM18 7h1v1H18zM2 8h1v1H2zM11 8h1v1H11zM21 8h1v1H21zM2 9h1v1H2zM4 9h1v1H4zM11 9h1v1H11zM13 9h2v1H13zM19 9h1v1H19zM21 9h1v1H21zM8 10h1v1H8zM9 11h1v1H9zM16 11h1v1H16zM7 12h1v1H7zM9 12h1v1H9zM2 13h1v1H2zM4 13h2v1H4zM18 13h2v1H18zM21 13h1v1H21zM2 14h1v1H2zM17 14h1v1H17zM21 14h1v1H21zM6 15h1v1H6zM18 15h1v1H18zM8 16h1v1H8zM19 17h1v1H19zM6 18h1v1H6zM9 18h2v1H9zM14 18h1v1H14zM18 18h1v1H18zM5 19h1v1H5zM14 20h1v1H14z"}, {"f": "#00F5FB", "d": "M10 2h4v1H10zM7 3h1v1H7zM11 3h1v1H11zM14 3h1v1H14zM16 3h1v1H16zM6 4h1v1H6zM17 4h1v1H17zM18 5h1v1H18zM5 6h1v1H5zM4 7h1v1H4zM20 7h1v1H20zM3 8h2v1H3zM19 8h1v1H19zM20 10h1v1H20zM3 11h1v1H3zM19 14h1v1H19zM4 15h2v1H4zM4 16h1v1H4zM7 16h1v1H7zM15 16h2v1H15zM4 17h1v1H4zM7 17h1v1H7zM17 17h1v1H17zM4 18h1v1H4zM15 18h1v1H15zM17 18h1v1H17zM4 19h1v1H4zM8 19h1v1H8zM13 19h2v1H13zM16 19h1v1H16zM11 20h2v1H11z"}, {"f": "#562F63", "d": "M6 3h1v1H6zM5 4h1v1H5zM9 4h1v1H9zM14 4h1v1H14zM5 7h1v1H5zM12 8h2v1H12zM15 10h2v1H15zM15 11h1v1H15zM8 12h1v1H8zM18 12h1v1H18zM16 13h2v1H16zM6 14h11v1H6zM7 15h1v1H7zM11 15h1v1H11zM16 15h1v1H16zM20 16h1v1H20zM17 19h1v1H17zM9 20h1v1H9zM15 20h1v1H15z"}, {"f": "#02F6FD", "d": "M8 3h3v1H8zM12 3h2v1H12zM15 3h1v1H15zM18 3h1v1H18zM7 4h1v1H7zM16 4h1v1H16zM18 4h1v1H18zM5 5h2v1H5zM16 5h2v1H16zM4 6h1v1H4zM17 6h2v1H17zM3 7h1v1H3zM20 8h1v1H20zM3 9h1v1H3zM20 9h1v1H20zM2 10h2v1H2zM21 10h1v1H21zM2 11h1v1H2zM20 11h2v1H20zM2 12h2v1H2zM20 12h2v1H20zM3 13h1v1H3zM20 13h1v1H20zM3 14h1v1H3zM20 14h1v1H20zM19 15h2v1H19zM5 16h2v1H5zM18 16h2v1H18zM5 17h2v1H5zM18 17h1v1H18zM5 18h1v1H5zM7 18h2v1H7zM16 18h1v1H16zM9 19h4v1H9zM15 19h1v1H15zM10 20h1v1H10zM13 20h1v1H13z"}, {"f": "#3D729C", "d": "M8 4h1v1H8zM15 4h1v1H15zM12 6h1v1H12zM12 7h1v1H12zM10 10h1v1H10zM12 10h3v1H12zM8 11h1v1H8zM12 11h3v1H12zM10 12h1v1H10zM14 13h2v1H14zM9 16h6v1H9zM17 16h1v1H17zM8 17h9v1H8zM11 18h3v1H11zM7 19h1v1H7z"}, {"f": "#76B6CB", "d": "M10 9h1v1H10zM12 9h1v1H12zM11 10h1v1H11zM10 11h2v1H10zM11 12h7v1H11zM6 13h8v1H6zM8 15h3v1H8zM12 15h4v1H12zM17 15h1v1H17z"}], "subvert": [{"f": "#A0524E", "d": "M14 3h1v1H14zM17 5h1v1H17zM2 6h2v1H2zM5 9h1v1H5zM10 9h3v1H10zM7 10h1v1H7zM9 10h5v1H9zM9 11h6v1H9zM9 12h5v1H9zM15 12h1v1H15zM8 13h6v1H8zM18 13h1v1H18zM5 16h1v1H5zM16 17h1v1H16zM3 18h1v1H3zM13 19h1v1H13zM15 19h1v1H15z"}, {"f": "#02050E", "d": "M16 3h3v1H16zM11 4h3v1H11zM18 4h1v1H18zM6 5h3v1H6zM16 6h1v1H16zM2 7h1v1H2zM19 7h1v1H19zM2 8h1v1H2zM4 8h1v1H4zM15 8h1v1H15zM19 8h1v1H19zM2 9h1v1H2zM9 9h1v1H9zM13 9h1v1H13zM19 9h1v1H19zM2 10h1v1H2zM19 10h1v1H19zM2 11h1v1H2zM17 12h1v1H17zM16 13h1v1H16zM19 13h1v1H19zM21 13h1v1H21zM7 14h1v1H7zM16 14h1v1H16zM18 14h2v1H18zM21 14h1v1H21zM3 15h1v1H3zM6 15h1v1H6zM16 15h1v1H16zM21 15h1v1H21zM3 16h1v1H3zM13 16h3v1H13zM17 16h4v1H17zM3 17h1v1H3zM10 17h3v1H10zM14 17h1v1H14zM4 18h4v1H4zM13 18h1v1H13zM15 18h1v1H15zM17 18h1v1H17zM16 19h1v1H16zM14 20h2v1H14z"}, {"f": "#FDFBE3", "d": "M14 4h3v1H14zM10 5h2v1H10zM4 6h3v1H4zM3 7h1v1H3zM5 8h1v1H5zM8 10h1v1H8zM18 10h1v1H18zM17 11h2v1H17zM14 12h1v1H14zM16 12h1v1H16zM18 12h1v1H18zM7 13h1v1H7zM20 14h1v1H20zM5 17h2v1H5z"}, {"f": "#FDF8DC", "d": "M17 4h1v1H17zM12 5h2v1H12zM15 5h1v1H15zM7 6h1v1H7zM9 6h3v1H9zM13 6h1v1H13zM5 7h1v1H5zM8 7h1v1H8zM11 7h1v1H11zM15 7h1v1H15zM17 7h1v1H17zM8 8h1v1H8zM16 8h1v1H16zM4 9h1v1H4zM14 9h1v1H14zM17 9h1v1H17zM4 10h1v1H4zM15 10h2v1H15zM5 11h2v1H5zM4 12h2v1H4zM4 13h2v1H4zM14 13h2v1H14zM9 14h1v1H9zM13 14h1v1H13zM7 15h1v1H7zM9 15h3v1H9zM7 16h3v1H7z"}, {"f": "#FDF9DC", "d": "M9 5h1v1H9zM14 5h1v1H14zM16 5h1v1H16zM8 6h1v1H8zM12 6h1v1H12zM14 6h2v1H14zM4 7h1v1H4zM6 7h2v1H6zM9 7h2v1H9zM12 7h3v1H12zM6 8h2v1H6zM9 8h6v1H9zM17 8h2v1H17zM3 9h1v1H3zM7 9h2v1H7zM16 9h1v1H16zM18 9h1v1H18zM3 10h1v1H3zM5 10h2v1H5zM17 10h1v1H17zM4 11h1v1H4zM7 11h1v1H7zM15 11h2v1H15zM6 12h2v1H6zM6 13h1v1H6zM5 14h2v1H5zM8 14h1v1H8zM14 14h2v1H14zM5 15h1v1H5zM8 15h1v1H8zM12 15h3v1H12z"}, {"f": "#F8EBBD", "d": "M18 5h1v1H18zM17 6h2v1H17zM18 7h1v1H18zM6 9h1v1H6zM8 12h1v1H8zM19 12h1v1H19zM4 14h1v1H4zM6 16h1v1H6zM4 17h1v1H4zM7 17h2v1H7z"}, {"f": "#EAD394", "d": "M16 7h1v1H16zM3 8h1v1H3zM15 9h1v1H15zM14 10h1v1H14zM3 11h1v1H3zM8 11h1v1H8zM19 11h1v1H19zM3 12h1v1H3zM20 12h1v1H20zM3 13h1v1H3zM17 13h1v1H17zM20 13h1v1H20zM3 14h1v1H3zM10 14h3v1H10zM17 14h1v1H17zM4 15h1v1H4zM15 15h1v1H15zM17 15h4v1H17zM4 16h1v1H4zM10 16h3v1H10zM16 16h1v1H16zM9 17h1v1H9zM15 17h1v1H15zM14 18h1v1H14zM16 18h1v1H16zM14 19h1v1H14z"}], "bombard": [{"f": "#02050E", "d": "M19 4h1v1H19zM18 5h1v1H18zM16 6h1v1H16zM19 6h1v1H19zM13 7h1v1H13zM17 7h1v1H17zM21 7h1v1H21zM10 8h1v1H10zM15 8h2v1H15zM6 9h1v1H6zM9 9h1v1H9zM15 9h2v1H15zM19 9h3v1H19zM3 10h2v1H3zM6 10h1v1H6zM16 10h1v1H16zM19 10h1v1H19zM15 11h1v1H15zM21 11h1v1H21zM9 12h1v1H9zM12 12h2v1H12zM5 13h7v1H5zM11 14h1v1H11zM13 14h1v1H13zM4 15h1v1H4zM13 15h1v1H13zM3 16h12v1H3zM15 17h1v1H15zM2 18h14v1H2z"}, {"f": "#E4D594", "d": "M19 5h2v1H19zM18 6h1v1H18zM13 8h2v1H13zM19 8h3v1H19zM8 9h1v1H8zM10 9h1v1H10zM5 10h1v1H5zM19 11h2v1H19zM20 12h1v1H20z"}, {"f": "#1A0C3F", "d": "M15 6h1v1H15zM7 8h3v1H7zM17 8h1v1H17zM5 9h1v1H5zM17 10h1v1H17zM9 11h1v1H9zM14 11h1v1H14zM16 11h3v1H16zM21 12h1v1H21zM12 13h1v1H12zM6 15h1v1H6zM9 15h1v1H9zM11 15h1v1H11zM7 17h1v1H7z"}, {"f": "#989FA9", "d": "M14 7h2v1H14zM17 9h1v1H17zM7 10h1v1H7zM15 10h1v1H15zM3 11h2v1H3zM6 11h1v1H6zM3 12h1v1H3zM6 12h1v1H6zM3 13h1v1H3zM5 14h1v1H5zM5 15h1v1H5z"}, {"f": "#384666", "d": "M16 7h1v1H16zM11 8h2v1H11zM7 9h1v1H7zM13 9h2v1H13zM10 10h1v1H10zM12 10h2v1H12zM10 11h1v1H10zM5 12h1v1H5zM19 12h1v1H19zM4 13h1v1H4zM4 14h1v1H4zM8 14h1v1H8zM10 14h1v1H10zM10 15h1v1H10zM2 17h1v1H2zM12 17h1v1H12z"}, {"f": "#4F5D7F", "d": "M11 9h2v1H11zM8 10h1v1H8zM11 10h1v1H11zM5 11h1v1H5zM7 11h2v1H7zM4 12h1v1H4zM7 12h2v1H7zM6 14h2v1H6zM9 14h1v1H9zM7 15h2v1H7zM3 17h4v1H3zM8 17h3v1H8z"}, {"f": "#15274C", "d": "M9 10h1v1H9zM14 10h1v1H14zM11 11h3v1H11zM10 12h2v1H10zM3 14h1v1H3zM12 14h1v1H12zM12 15h1v1H12zM11 17h1v1H11zM13 17h2v1H13z"}], "toride": [{"f": "#522929", "d": "M14 3h1v1H14zM13 12h3v1H13zM9 13h1v1H9zM6 14h1v1H6zM8 14h1v1H8zM19 14h1v1H19zM6 15h1v1H6zM8 15h1v1H8zM10 15h1v1H10zM17 15h1v1H17zM19 15h1v1H19zM6 16h1v1H6zM8 16h1v1H8zM17 16h1v1H17zM19 16h1v1H19zM6 17h1v1H6zM8 17h2v1H8zM13 17h2v1H13zM17 17h1v1H17zM19 17h1v1H19zM12 18h2v1H12zM19 18h1v1H19zM6 19h1v1H6zM8 19h1v1H8zM12 19h2v1H12zM17 19h1v1H17zM19 19h1v1H19zM6 20h1v1H6zM8 20h1v1H8zM12 20h2v1H12zM17 20h1v1H17zM19 20h1v1H19z"}, {"f": "#F6D66F", "d": "M14 4h1v1H14zM14 5h1v1H14zM14 6h1v1H14zM14 7h1v1H14zM11 8h1v1H11zM9 9h1v1H9zM3 12h1v1H3zM5 12h1v1H5zM20 12h1v1H20zM3 13h1v1H3zM5 13h2v1H5zM8 13h1v1H8zM12 13h1v1H12zM18 13h3v1H18zM10 14h1v1H10zM12 14h1v1H12zM14 14h1v1H14zM16 14h2v1H16zM3 18h1v1H3zM5 18h4v1H5z"}, {"f": "#FBF6CE", "d": "M15 4h2v1H15zM15 5h4v1H15zM16 6h3v1H16zM18 12h1v1H18zM7 13h1v1H7zM14 13h1v1H14zM16 13h1v1H16zM9 14h1v1H9zM9 16h6v1H9z"}, {"f": "#02050E", "d": "M17 4h1v1H17zM19 5h1v1H19zM15 6h1v1H15zM19 6h1v1H19zM11 7h3v1H11zM10 8h1v1H10zM15 8h1v1H15zM8 9h1v1H8zM16 9h1v1H16zM11 10h1v1H11zM13 10h1v1H13zM15 10h1v1H15zM3 11h1v1H3zM5 11h1v1H5zM9 11h1v1H9zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM18 11h1v1H18zM4 12h1v1H4zM6 12h7v1H6zM16 12h1v1H16zM19 12h1v1H19zM2 13h1v1H2zM4 13h1v1H4zM17 13h1v1H17zM21 13h1v1H21zM2 14h1v1H2zM4 14h1v1H4zM11 14h1v1H11zM13 14h1v1H13zM15 14h1v1H15zM21 14h1v1H21zM2 15h1v1H2zM4 15h1v1H4zM11 15h1v1H11zM13 15h1v1H13zM15 15h1v1H15zM21 15h1v1H21zM2 16h1v1H2zM4 16h1v1H4zM15 16h1v1H15zM21 16h1v1H21zM2 17h1v1H2zM4 17h1v1H4zM10 17h3v1H10zM15 17h1v1H15zM21 17h1v1H21zM2 18h1v1H2zM10 18h1v1H10zM15 18h1v1H15zM21 18h1v1H21zM2 19h1v1H2zM4 19h1v1H4zM10 19h1v1H10zM15 19h1v1H15zM21 19h1v1H21zM2 20h1v1H2zM4 20h1v1H4zM10 20h1v1H10zM15 20h1v1H15zM21 20h1v1H21z"}, {"f": "#BC7B3F", "d": "M12 8h1v1H12zM10 9h4v1H10zM12 11h1v1H12zM10 13h1v1H10zM4 18h1v1H4zM9 18h1v1H9zM14 18h1v1H14zM9 19h1v1H9zM14 19h1v1H14zM9 20h1v1H9zM14 20h1v1H14z"}, {"f": "#8C5132", "d": "M13 8h2v1H13zM15 9h1v1H15zM14 10h1v1H14zM11 18h1v1H11zM17 18h1v1H17zM11 19h1v1H11zM11 20h1v1H11z"}, {"f": "#A55F35", "d": "M14 9h1v1H14zM10 10h1v1H10zM12 10h1v1H12zM10 11h1v1H10zM14 11h1v1H14zM3 14h1v1H3zM5 14h1v1H5zM7 14h1v1H7zM18 14h1v1H18zM20 14h1v1H20zM3 15h1v1H3zM5 15h1v1H5zM7 15h1v1H7zM9 15h1v1H9zM12 15h1v1H12zM14 15h1v1H14zM16 15h1v1H16zM18 15h1v1H18zM20 15h1v1H20zM3 16h1v1H3zM5 16h1v1H5zM7 16h1v1H7zM16 16h1v1H16zM18 16h1v1H18zM20 16h1v1H20zM3 17h1v1H3zM5 17h1v1H5zM7 17h1v1H7zM16 17h1v1H16zM18 17h1v1H18zM20 17h1v1H20zM16 18h1v1H16zM18 18h1v1H18zM20 18h1v1H20zM3 19h1v1H3zM5 19h1v1H5zM7 19h1v1H7zM16 19h1v1H16zM18 19h1v1H18zM20 19h1v1H20zM3 20h1v1H3zM5 20h1v1H5zM7 20h1v1H7zM16 20h1v1H16zM18 20h1v1H18zM20 20h1v1H20z"}], "allout": [{"f": "#02050E", "d": "M10 2h4v1H10zM7 3h1v1H7zM10 3h4v1H10zM16 3h1v1H16zM5 4h1v1H5zM7 4h1v1H7zM18 4h1v1H18zM4 5h1v1H4zM3 6h1v1H3zM20 7h1v1H20zM2 8h1v1H2zM21 9h1v1H21zM4 10h1v1H4zM21 10h1v1H21zM8 11h2v1H8zM11 11h1v1H11zM21 11h1v1H21zM6 12h2v1H6zM11 12h2v1H11zM21 12h1v1H21zM7 13h2v1H7zM11 13h1v1H11zM18 13h3v1H18zM8 14h1v1H8zM11 14h5v1H11zM7 15h1v1H7zM9 15h2v1H9zM9 16h1v1H9zM11 16h1v1H11zM13 16h1v1H13zM6 17h1v1H6zM8 17h1v1H8zM10 17h1v1H10zM13 17h1v1H13zM15 17h1v1H15zM5 18h1v1H5zM17 18h1v1H17zM7 19h1v1H7zM14 19h1v1H14zM18 19h1v1H18zM5 20h2v1H5zM16 20h2v1H16zM12 21h3v1H12z"}, {"f": "#EABB6E", "d": "M8 3h2v1H8zM14 3h2v1H14zM6 4h1v1H6zM17 4h1v1H17zM5 5h1v1H5zM18 5h1v1H18zM4 6h2v1H4zM19 6h1v1H19zM3 7h1v1H3zM6 7h1v1H6zM12 8h1v1H12zM20 8h1v1H20zM7 9h1v1H7zM20 9h1v1H20zM12 10h1v1H12zM20 10h1v1H20zM16 11h1v1H16zM20 11h1v1H20zM19 12h2v1H19zM9 13h2v1H9zM13 13h5v1H13zM9 14h2v1H9zM8 15h1v1H8zM7 16h1v1H7zM6 19h1v1H6z"}, {"f": "#FCF9E9", "d": "M8 4h3v1H8zM15 4h1v1H15zM10 5h1v1H10zM10 6h1v1H10zM16 6h1v1H16zM4 7h1v1H4zM10 8h1v1H10zM19 8h1v1H19zM9 9h1v1H9zM9 10h1v1H9zM7 11h1v1H7zM13 12h1v1H13zM6 18h1v1H6zM5 19h1v1H5z"}, {"f": "#DA312C", "d": "M11 4h3v1H11zM7 5h1v1H7zM11 5h2v1H11zM17 5h1v1H17zM6 6h2v1H6zM11 6h2v1H11zM17 6h2v1H17zM7 7h1v1H7zM11 7h1v1H11zM15 7h4v1H15zM7 8h2v1H7zM11 8h1v1H11zM15 8h2v1H15zM3 9h1v1H3zM8 9h1v1H8zM10 9h2v1H10zM13 9h3v1H13zM6 10h1v1H6zM8 10h1v1H8zM10 10h1v1H10zM13 10h2v1H13zM6 11h1v1H6zM12 11h1v1H12zM18 11h2v1H18zM14 12h1v1H14zM16 12h1v1H16zM10 16h1v1H10zM11 17h1v1H11zM14 17h1v1H14zM13 18h1v1H13zM16 18h1v1H16zM13 19h1v1H13zM17 19h1v1H17zM14 20h1v1H14z"}, {"f": "#FEFEFD", "d": "M14 4h1v1H14zM8 5h2v1H8zM14 5h3v1H14zM8 6h2v1H8zM13 6h3v1H13zM5 7h1v1H5zM9 7h2v1H9zM13 7h2v1H13zM4 8h3v1H4zM9 8h1v1H9zM13 8h1v1H13zM18 8h1v1H18zM5 9h2v1H5zM12 9h1v1H12zM17 9h3v1H17zM7 10h1v1H7zM15 10h5v1H15zM13 11h3v1H13z"}, {"f": "#A52F32", "d": "M16 4h1v1H16zM6 5h1v1H6zM19 5h1v1H19zM19 7h1v1H19zM3 8h1v1H3zM5 11h1v1H5zM10 11h1v1H10zM8 12h2v1H8zM17 12h2v1H17zM12 13h1v1H12zM8 16h1v1H8zM7 17h1v1H7zM12 17h1v1H12zM16 17h1v1H16zM7 18h1v1H7zM15 18h1v1H15zM15 19h1v1H15z"}, {"f": "#E03D36", "d": "M13 5h1v1H13zM8 7h1v1H8zM12 7h1v1H12zM14 8h1v1H14zM17 8h1v1H17zM4 9h1v1H4zM16 9h1v1H16zM5 10h1v1H5zM11 10h1v1H11zM17 11h1v1H17zM10 12h1v1H10zM15 12h1v1H15zM11 15h1v1H11zM12 16h1v1H12zM12 18h1v1H12zM12 19h1v1H12zM16 19h1v1H16zM12 20h2v1H12z"}], "capture": [{"f": "#02050E", "d": "M12 3h2v1H12zM12 4h3v1H12zM12 5h1v1H12zM16 5h1v1H16zM11 6h1v1H11zM14 6h1v1H14zM17 6h1v1H17zM4 7h2v1H4zM10 7h1v1H10zM12 7h2v1H12zM3 8h1v1H3zM7 8h1v1H7zM16 8h1v1H16zM18 8h1v1H18zM6 9h1v1H6zM11 9h1v1H11zM18 9h1v1H18zM2 10h1v1H2zM5 10h2v1H5zM8 10h1v1H8zM10 10h1v1H10zM12 10h1v1H12zM18 10h1v1H18zM2 11h1v1H2zM5 11h1v1H5zM10 11h1v1H10zM12 11h2v1H12zM16 11h1v1H16zM6 12h1v1H6zM9 12h1v1H9zM12 12h1v1H12zM15 12h1v1H15zM17 12h1v1H17zM4 13h1v1H4zM11 13h1v1H11zM17 13h3v1H17zM5 14h1v1H5zM12 14h1v1H12zM21 14h1v1H21zM10 15h3v1H10zM15 15h5v1H15zM21 15h1v1H21zM7 16h1v1H7zM13 16h1v1H13zM5 17h1v1H5zM12 17h1v1H12zM14 17h1v1H14zM16 17h3v1H16zM21 17h1v1H21zM14 18h1v1H14zM20 18h1v1H20zM13 19h1v1H13zM15 20h3v1H15z"}, {"f": "#F1E0BE", "d": "M11 4h1v1H11zM6 7h1v1H6zM11 7h1v1H11zM9 10h1v1H9zM4 11h1v1H4zM8 11h1v1H8zM7 12h1v1H7zM6 14h1v1H6zM10 14h1v1H10zM5 15h1v1H5zM5 16h1v1H5z"}, {"f": "#98E1EB", "d": "M11 5h1v1H11zM7 7h1v1H7zM4 8h1v1H4zM4 10h1v1H4zM4 12h1v1H4zM13 12h1v1H13zM7 13h1v1H7zM13 13h1v1H13zM9 14h1v1H9zM13 14h1v1H13z"}, {"f": "#ECB56C", "d": "M13 5h1v1H13zM16 6h1v1H16zM17 7h1v1H17zM17 9h1v1H17zM17 11h1v1H17zM16 12h1v1H16zM15 14h2v1H15zM20 14h1v1H20zM20 15h1v1H20zM15 16h1v1H15zM19 16h2v1H19zM13 17h1v1H13zM15 17h1v1H15zM19 17h2v1H19zM13 18h1v1H13zM16 18h3v1H16zM15 19h1v1H15zM17 19h1v1H17zM19 19h1v1H19z"}, {"f": "#6C595B", "d": "M14 5h2v1H14zM12 6h2v1H12zM6 8h1v1H6zM11 8h1v1H11zM17 8h1v1H17zM3 9h1v1H3zM10 9h1v1H10zM17 10h1v1H17zM8 12h1v1H8zM15 13h2v1H15zM7 14h1v1H7zM11 14h1v1H11zM17 14h3v1H17zM6 15h4v1H6zM13 15h1v1H13zM14 16h1v1H14zM18 16h1v1H18zM21 16h1v1H21zM11 17h1v1H11zM15 18h1v1H15zM19 18h1v1H19zM16 19h1v1H16zM18 19h1v1H18z"}, {"f": "#3F223F", "d": "M15 6h1v1H15zM16 7h1v1H16zM10 8h1v1H10zM12 8h1v1H12zM2 9h1v1H2zM4 9h2v1H4zM9 9h1v1H9zM3 10h1v1H3zM7 11h1v1H7zM9 11h1v1H9zM8 13h1v1H8zM6 16h1v1H6zM11 16h1v1H11zM16 16h2v1H16zM11 18h1v1H11zM21 18h1v1H21zM14 19h1v1H14zM20 19h1v1H20zM18 20h1v1H18z"}, {"f": "#A4A1A0", "d": "M5 8h1v1H5zM5 12h1v1H5zM5 13h2v1H5zM12 13h1v1H12zM8 14h1v1H8zM12 16h1v1H12z"}]};
    const IT = [["torpedo", "魚雷", "cell", "自軍のマスの隣にある敵のマスを 1 つ選び、そのマスの守備スコアを 30% 下げます。挑戦回数は使いません。要塞化したマスには使えません。", ""], ["scout", "偵察", "now", "使った時から次の 5:00 まで、盤面の霧がすべて晴れます。チームの全員の盤面に効きます。", ""], ["mine", "機雷", "cell", "自軍のマスを 1 つ選んで置きます。次にそのマスに挑戦した敵は攻撃スコアが 20% 下がります。機雷はそこで消えます。ほかのチームには見えません。マスを取られたときも消えます。", ""], ["fortress", "要塞化", "cell", "自軍のマスを 1 つ選びます。48 時間、そのマスは攻撃でも包囲でも取られません。ボスによる守備スコアの削りは受けます。本陣とボスのマスには使えません。", ""], ["reinforce", "増援", "now", "その日の挑戦回数が 1 回増えます。次の 5:00 までに使わなかった分は消えます。", ""], ["resortie", "再出撃", "cell", "一度挑戦したマスを 1 つ選び、もう 1 回挑戦できます。ボスのマスには使えません。", ""], ["subvert", "調略", "member", "4 人以上いる敵チームから 1 人を選び、自分のチームへ移します。それまでに取ったマスと貢献は元のチームに残ります。同じ人が移るのは 1 回まで、同じチームから移るのも 1 回までです。", ""], ["bombard", "艦砲射撃", "cell", "盤面のどこでも 1 マスを選びます。そのマスと隣の 6 マスが中立に戻ります。自軍のマスも中立になり、要塞化も解けます。本陣とボスのマスは変わりません。", ""], ["toride", "砦化", "cell", "自軍のマスを 1 つ選びます。24 時間、そのマスの守備スコアが 20% 上がり、隣の自軍のマスの守備スコアも 5% 上がります（5% は重なりません）。マスを取られると終わります。", ""], ["allout", "総攻撃", "brief", "攻撃を始める前の画面（BRIEFING）で付けます。その 1 回の攻撃スコアが 20% 上がり、倍率の上限 1.5 倍を超えて最大 1.7 倍になります。ボスには使えません。1 回の挑戦に 1 つまでです。", ""], ["capture", "拿捕", "team", "敵チームを 1 つ選び、そのチームの子が持つアイテムから 1 つをランダムに奪います。奪われた子には知らせが届きます。相手が何も持っていないときは、拿捕は使われずに残ります。拿捕は奪えません。", ""]];
    // 見本の持ち物（数）
    const HOLD = { torpedo: 2, scout: 1, mine: 1, fortress: 1, reinforce: 1, resortie: 1, subvert: 1, bombard: 1, toride: 1, allout: 2, capture: 1 };
    const empty = this.props.hold === 'まだ持っていない';
    const used = st.used || {};
    const held = IT.filter((x) => (HOLD[x[0]] || 0) - (used[x[0]] || 0) > 0 || st.sel === x[0]);
    const sel = (held.find((x) => x[0] === st.sel) || held[0] || IT[0]);
    const cnt = (id) => Math.max(0, (HOLD[id] || 0) - (used[id] || 0));
    const tiles = held.map((x) => {
      const on = x[0] === sel[0];
      return { name: x[1], n: '×' + cnt(x[0]), p: SP[x[0]], on: on ? 'true' : 'false', aria: x[1] + ' ' + cnt(x[0]) + ' こ',
        bd: on ? '#FFD86B' : '#3D74B8', bg: on ? '#1A2A44' : 'rgba(3,10,28,.92)', glow: on ? 'drop-shadow(0 0 10px rgba(255,216,107,.45))' : 'none',
        go: () => this.setState({ sel: x[0], team: null, who: null, done: null }) };
    });
    const TEAMS = [['青嵐', '#4F8BFF', 4], ['翠波', '#3DF29A', 4], ['金波', '#FFD84A', 5], ['白鯨', '#EAF0FF', 3], ['夕凪', '#C77DFF', 2]];
    const PEOPLE = { '青嵐': ['しおかぜ', 'カモメ', 'ほたて', 'うみねこ'], '金波': ['こんぶ', 'イワシ', 'まぐろ丸', 'ふぐ', 'あおさ'], '翠波': ['すずき', 'ウニ', 'しじみ', 'タコ'] };
    const isTeam = sel[2] === 'team', isMember = sel[2] === 'member';
    const teams = TEAMS.map(([name, c, k]) => {
      const off = isMember && k < 4, on = st.team === name;
      return { name, c, sub: '', on: on ? 'true' : 'false', off, op: off ? '.4' : '1',
        bd: on ? '#FFD86B' : '#3D74B8', bg: on ? '#1A2A44' : '#071630', go: () => !off && this.setState({ team: name, who: null }) };
    });
    const people = (PEOPLE[st.team] || []).map((name) => { const on = st.who === name; return { name, on: on ? 'true' : 'false', bd: on ? '#FFD86B' : '#3D74B8', bg: on ? '#1A2A44' : '#071630', go: () => this.setState({ who: name }) }; });
    const done = st.done;
    const ready = sel[2] === 'now' || (isTeam && st.team) || (isMember && st.who);
    const use = () => {
      if (!ready || done) return;
      const msg = sel[0] === 'scout' ? '霧が晴れました。次の 5:00 まで盤面のすべてが見えます。'
        : sel[0] === 'reinforce' ? '今日の挑戦回数が 1 回増えました（残り 6 回）。'
        : isTeam ? (st.team === '白鯨' ? '白鯨 は何も持っていませんでした。拿捕は使われずに残ります。' : st.team + ' の子から 魚雷 を 1 つ奪いました。')
        : st.who + ' が 紅潮丸 に移りました。';
      const keep = isTeam && st.team === '白鯨';
      this.setState({ done: msg, used: keep ? used : Object.assign({}, used, { [sel[0]]: (used[sel[0]] || 0) + 1 }) });
    };
    const s = {
      name: sel[1], n: '×' + cnt(sel[0]), tag: sel[4], eff: sel[3], p: SP[sel[0]],
      isTeam: isTeam && !done, isMember: isMember && !done, isDone: !!done, done: done || '',
      isBrief: sel[2] === 'brief', isLink: sel[2] === 'cell',
      isBtn: sel[2] === 'now' || isTeam || isMember, use, dis: !(ready && !done),
      btn: done ? '使った' : isMember ? (st.who ? st.who + ' を移す' : '人を選ぶ') : isTeam ? (st.team ? st.team + ' から奪う' : 'チームを選ぶ') : '使う',
      btnBg: ready && !done ? '#55BDCE' : '#1A2A44', btnInk: ready && !done ? '#02101E' : '#6F86A8',
      btnSh: ready && !done ? 'drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))' : 'none'
    };
    const total = held.reduce((a, x) => a + cnt(x[0]), 0);
    return { empty, has: !empty, tiles, s, teams, people, total: empty ? '0' : String(total), bagP: SP.torpedo };
  }
}
      return Component;
    },
  },
  "M13_item_target": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:#050B1E;color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div ref=\"{{stageRef}}\" role=\"region\" aria-label=\"立体の盤面（ドラッグで動かす・2 本指で回す・マスをタップ）\" style=\"position:absolute;inset:0;touch-action:none\"></div>\n<sc-if value=\"{{loading}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#8A9AC8;pointer-events:none\">海を描いています…</div></sc-if>\n\n<div aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;width:390px;height:120px;background:linear-gradient(180deg,rgba(2,5,14,.85),rgba(2,5,14,0));pointer-events:none\"></div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<a aria-label=\"アイテムへ戻る\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M10 3L5 8l5 5\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></a>\n<h1 aria-label=\"RULE THE WAVES 紅白お年玉チャレンジ\" style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">RULE THE WAVES</span>\n<span style=\"display:flex;align-items:center;gap:6px;font-size:10px;line-height:1;color:#8A9AC8\"><span aria-hidden=\"true\" style=\"display:flex\"><span style=\"display:block;width:6px;height:6px;background:#FF5068\"></span><span style=\"display:block;width:6px;height:6px;background:#E8EEFF\"></span></span>紅白お年玉チャレンジ</span>\n</h1>\n<div style=\"margin-left:auto;display:flex;flex-direction:column;align-items:flex-end;gap:7px\">\n<span class=\"px\" style=\"font-size:8px;line-height:1;letter-spacing:.08em;color:#8A9AC8\">DAY <span style=\"color:#E8EEFF\">03</span>/12</span>\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">回数の更新まで 14:08</span>\n</div>\n</div>\n\n<div style=\"position:absolute;right:12px;top:66px;display:flex;flex-direction:column;gap:1px;background:rgba(0,229,255,.22);border:1.5px solid rgba(0,229,255,.5);box-shadow:0 0 20px rgba(0,229,255,.14)\">\n<button type=\"button\" onClick=\"{{dg}}\" aria-pressed=\"{{dgOn}}\" aria-label=\"{{dgLabel}}\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:{{dgBg}};display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"{{dgIcon}}\" fill=\"none\" stroke=\"{{dgInk}}\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{rl}}\" aria-label=\"左に回す\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4.4 5.2A5.4 5.4 0 1 1 2.8 9.6\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path><path d=\"M2.4 2.4v3.6H6\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{rr}}\" aria-label=\"右に回す\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M11.6 5.2A5.4 5.4 0 1 0 13.2 9.6\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path><path d=\"M13.6 2.4v3.6H10\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{tl}}\" aria-label=\"傾き（斜め・真上・低く）\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M8 2.5l5.5 5.5L8 13.5L2.5 8z\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{zi}}\" aria-label=\"近づく\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 8h10M8 3v10\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n<button type=\"button\" onClick=\"{{zo}}\" aria-label=\"離れる\" style=\"width:44px;height:44px;border:0;margin:0;padding:0;background:#0A1328;display:flex;align-items:center;justify-content:center;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 8h10\" stroke=\"#E8EEFF\" stroke-width=\"1.4\"></path></svg></button>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px;border:1.5px solid rgba(0,229,255,.5);background:rgba(10,19,40,.94);box-shadow:0 0 20px rgba(0,229,255,.14);padding:12px;display:flex;flex-direction:column;gap:10px\">\n<div style=\"display:flex;align-items:center;gap:10px\">\n<svg viewBox=\"0 0 24 24\" width=\"36\" height=\"36\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" style=\"display:block;flex:none\"><sc-for list=\"{{sp}}\" as=\"p\" hint-placeholder-count=\"7\"><path fill=\"{{p.f}}\" d=\"{{p.d}}\"></path></sc-for></svg>\n<h2 style=\"margin:0;font-size:15px;line-height:1.25;font-weight:400\">{{it.name}}</h2>\n<span class=\"px\" style=\"font-size:8px;color:#FFD86B\">{{it.n}}</span>\n</div>\n<p style=\"margin:0;font-size:12px;line-height:1.6;color:#C8D2F0\">{{it.how}}</p>\n<sc-if value=\"{{it.hasPick}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"display:flex;flex-direction:column;gap:6px;padding-top:9px;border-top:1px solid #15254D\">\n<div style=\"display:flex;align-items:baseline;gap:10px\"><span style=\"width:64px;flex:none;font-size:11px;color:#8A9AC8\">選んだマス</span><span style=\"font-size:13px;line-height:1.45\">{{it.pickV}}</span></div>\n<sc-if value=\"{{it.hasPrev}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"display:flex;align-items:baseline;gap:10px\"><span style=\"width:64px;flex:none;font-size:11px;color:#8A9AC8\">使うと</span><span style=\"font-size:13px;line-height:1.45;color:#FFD86B\">{{it.prevV}}</span></div></sc-if>\n</div></sc-if>\n<sc-if value=\"{{it.noPick}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"height:30px;display:flex;align-items:center;gap:8px;padding-top:9px;border-top:1px solid #15254D;font-size:12px;color:#00E5FF\">光る点線のマスをタップして選んでください</div></sc-if>\n<sc-if value=\"{{it.isDone}}\" hint-placeholder-val=\"{{ false }}\"><div role=\"status\" style=\"padding:10px 12px;background:rgba(255,216,107,.12);border:1px solid rgba(255,216,107,.4);font-size:13px;line-height:1.5;color:#FFD86B\">{{it.done}}</div></sc-if>\n<div style=\"display:grid;grid-template-columns:{{it.cols}};gap:8px\">\n<sc-if value=\"{{it.showUse}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{use}}\" disabled=\"{{it.dis}}\" style=\"height:48px;border:0;margin:0;padding:0;background:{{it.btnBg}};color:{{it.btnInk}};box-shadow:{{it.btnSh}};font:inherit;font-size:15px;cursor:pointer\">使う</button></sc-if>\n<sc-if value=\"{{it.showGo}}\" hint-placeholder-val=\"{{ false }}\"><a style=\"height:48px;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:15px\">このマスに挑戦</a></sc-if>\n<sc-if value=\"{{it.showCancel}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{icancel}}\" style=\"height:48px;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);margin:0;padding:0;background:transparent;color:#E8EEFF;font:inherit;font-size:15px;cursor:pointer\">{{it.cancelTxt}}</button></sc-if>\n<sc-if value=\"{{it.showBack}}\" hint-placeholder-val=\"{{ false }}\"><a style=\"height:48px;box-sizing:border-box;border:1.5px solid #00E5FF;color:#E8EEFF;text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:15px\">盤面へ</a></sc-if>\n</div>\n</div>\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}",
    make: (DCLogic) => {
class Component extends DCLogic {
  exKey() { return { '魚雷': 'torpedo', '機雷': 'mine', '要塞化': 'fortress', '砦化': 'toride', '艦砲射撃': 'bombard', '再出撃': 'resortie' }[this.props.item || '魚雷'] || 'torpedo'; }
  componentDidMount() { this.tryBoot(); }
  componentDidUpdate() { if (this.api && this.bootEx !== this.exKey()) { this.api.dispose(); this.api = null; this.tryBoot(); } }
  componentWillUnmount() { clearTimeout(this.wt); if (this.api) this.api.dispose(); this.api = null; }
  tryBoot() {
    clearTimeout(this.wt);
    if (this.api || !this.stage) return;
    if (typeof window.THREE === 'undefined') { this.wt = setTimeout(() => this.tryBoot(), 120); return; }
    const ex = this.exKey();
    this.bootEx = ex;
    try {
      this.api = this.bootSea(this.stage, { ex, item: ex, bossOpen: false, ui: (s) => this.setState({ sh: s, ready: true }) });
      if (!this.state || !this.state.ready) this.setState({ ready: true });
    } catch (err) { this.setState({ ready: true, err: String(err) }); }
  }
  bootSea(stage, OPT) {
    const THREE = window.THREE;
    const T = THREE;
    // ---------- 色（48 色。この中にない色は出さない）
    const TEAM = [ // 明るい・中・暗い・海（明）・海（暗）
     ['#FF5068','#C8304A','#8E2238','#45142E','#2A0C22'], ['#EAF0FF','#C6CEDF','#6E7896','#2E3552','#1C2238'], ['#FFD84A','#C9952E','#8A6A1C','#3A2E1A','#241C12'],
     ['#4F8BFF','#3460C0','#24407A','#142C66','#0C1C45'], ['#3DF29A','#22B070','#1A7A52','#0E3A3A','#0A2628'], ['#C77DFF','#7A44B0','#3A1F5C','#2A1648','#1A0E30']];
    const PAL = [...new Set(['#02050F','#050B1E','#0A1530','#0F1F45','#16305E','#1E4A7A','#2A6E9A','#3FA7C9','#7FE3F0','#00E5FF',
     '#3A0F2A','#6E1430','#B01E36','#E8364A','#FF5A3C','#FF8A3A','#FFC15A','#FFE9A8',
     '#4A5373','#98A2BC','#EEF2FA','#2A1A16','#4A2E22','#6E4630','#9A6A44','#FFFFFF', ...TEAM.flat()])];
    while (PAL.length < 64) PAL.push(PAL[0]);
    const W3 = (q, r) => [43.30127 * (q + r / 2), 37.5 * r];
    const R = 25, INR = 21.6506;

    // ---------- 見本の盤面（半径 4 の 61 マス）
    const cells = new Map(); const K = (q, r) => q + ',' + r;
    for (let q = -4; q <= 4; q++) for (let r = -4; r <= 4; r++) if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= 4) cells.set(K(q, r), { q, r, own: -1, kind: '', ch: 0, def: 0 });
    const own = (t, list) => list.forEach(([q, r]) => { const c = cells.get(K(q, r)); if (c) c.own = t; });
    own(0, [[-2,1],[-1,1],[-2,2],[-3,2],[-3,1],[-2,0],[-1,0],[0,0],[0,1],[-1,2],[-3,3],[-2,3],[-4,3],[-4,2]]);
    own(3, [[3,-1],[2,-1],[2,0],[3,0],[4,-1],[4,-2],[3,-2],[2,1],[1,1],[4,-3]]);
    own(4, [[-4,0],[-4,1],[-3,0],[-4,4]]);
    const kind = (q, r, k) => { cells.get(K(q, r)).kind = k; };
    kind(-2, 1, 'hq'); kind(0, 0, 'fort'); kind(-3, 3, 'toride'); kind(3, -1, 'hq2'); kind(2, 1, 'toride'); kind(0, -3, 'boss'); kind(2, 2, 'rock'); kind(-3, -1, 'rock'); kind(1, -4, 'rock');
    [[-1,-1],[0,-1],[1,0],[1,1]].forEach(([q, r]) => { cells.get(K(q, r)).ch = 1; });
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    cells.forEach((c) => { if (c.own >= 0) c.def = c.kind === 'hq' || c.kind === 'hq2' ? 1000 : c.kind === 'fort' ? 860 : Math.round(rnd() * 900); });
    const DIRS = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
    // 盤面の見本に「挑戦」の例を足す（M01）: ボスの例では渦の隣の海を自軍に。挑めるマス = 自軍の隣（中立・敵）
    if (OPT.bossOpen) DIRS.forEach(([dq, dr]) => { const n = cells.get(K(dq, -3 + dr)); if (n && !n.kind) { n.own = 0; if (!n.def) n.def = Math.round(600 + rnd() * 300); } });
    if (OPT.ex === 'enemy') [[1, 0], [1, 2]].forEach(([q, r]) => { const n = cells.get(K(q, r)); n.own = 0; n.def = q === 1 && r === 0 ? 712 : 655; });   // 例: 青嵐のマス (1,1) を挟撃・魚鱗で攻める形
    cells.forEach((c) => { c.ch = 0; });
    cells.forEach((c) => { if (c.own === 0 || ['rock', 'boss', 'hq', 'hq2', 'fort'].includes(c.kind)) return; if (DIRS.some(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return n && n.own === 0; })) c.ch = 1; });
    { const bc = cells.get(K(0, -3)); bc.ch = DIRS.every(([dq, dr]) => { const n = cells.get(K(dq, -3 + dr)); return !n || n.kind === 'rock' || n.own === 0; }) ? 1 : 0; }
    // アイテムで選べるマス（M13）: 光る点線は本番の挑めるマスと同じ描き方
    if (OPT.item) { const IT = OPT.item, adj0 = (c) => DIRS.some(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return n && n.own === 0; });
      const TRIED = new Set(['1,1', '1,0', '-1,-1']);
      cells.forEach((c) => { const fixed = ['hq', 'hq2', 'boss', 'rock'].includes(c.kind);
        const ok = IT === 'torpedo' ? c.own > 0 && !fixed && c.kind !== 'fort' && adj0(c)
          : IT === 'mine' ? c.own === 0 && !fixed
          : IT === 'fortress' ? c.own === 0 && !fixed && c.kind !== 'fort'
          : IT === 'toride' ? c.own === 0 && !fixed && c.kind !== 'fort' && c.kind !== 'toride'
          : IT === 'bombard' ? !fixed
          : TRIED.has(K(c.q, c.r)) && !fixed && c.own !== 0 && adj0(c);
        c.ch = ok ? 1 : 0; }); }

    // ---------- 形を作る道具（色つき・平らな面）
    const M4 = (x, y, z, ry, rx, rz, s, sy, sz) => new T.Matrix4().compose(new T.Vector3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new T.Vector3(s == null ? 1 : s, sy == null ? (s == null ? 1 : s) : sy, sz == null ? (s == null ? 1 : s) : sz));
    class B {
      constructor() { this.p = []; this.c = []; }
      add(g, col, m) { const gg = g.index ? g.toNonIndexed() : g; if (m) gg.applyMatrix4(m); const a = gg.attributes.position.array, c = new T.Color(col); for (let i = 0; i < a.length; i += 3) { this.p.push(a[i], a[i + 1], a[i + 2]); this.c.push(c.r, c.g, c.b); } return this; }
      mesh() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, LAMB); m.castShadow = m.receiveShadow = true; return m; }
    }
    const box = (w, h, d) => new T.BoxGeometry(w, h, d).translate(0, h / 2, 0);
    const cyl = (rt, rb, h, seg) => new T.CylinderGeometry(rt, rb, h, seg || 6).translate(0, h / 2, 0);
    const cone = (r, h, seg) => new T.ConeGeometry(r, h, seg || 4).translate(0, h / 2, 0);
    const LAMB = new T.MeshLambertMaterial({ vertexColors: true });
    const glow = (col) => new T.MeshBasicMaterial({ color: col });

    // 天守（本陣の主塔。s = 大きさ）
    function keep(b, x, y, z, s, t) {
      const tc = TEAM[t];
      b.add(cyl(11 * s, 14.5 * s, 7 * s, 4), '#98A2BC', M4(x, y, z, Math.PI / 4));            // 石垣
      b.add(cyl(14.6 * s, 14.9 * s, 1.2 * s, 4), '#6E7896', M4(x, y, z, Math.PI / 4));
      let yy = y + 7 * s; const tiers = [[17, 8, 14], [12.5, 6.5, 10.5], [8.5, 5.5, 7]];
      tiers.forEach(([w, h, d], i) => {
        b.add(box(w * s, h * s, d * s), '#EEF2FA', M4(x, yy, z));
        for (let k = -1; k <= 1; k += 2) { b.add(box(1.6 * s, 2.2 * s, 0.4 * s), '#1C2238', M4(x + k * w * s * 0.24, yy + h * s * 0.45, z + d * s / 2)); b.add(box(0.4 * s, 2.2 * s, 1.6 * s), '#1C2238', M4(x + w * s / 2, yy + h * s * 0.45, z + k * d * s * 0.24)); }
        yy += h * s;
        const rw = Math.hypot(w + 5, d + 5) / 2 * s, rh = (i === 2 ? 6 : 4.2) * s;
        b.add(cyl(i === 2 ? 0.8 * s : rw * 0.45, rw, rh, 4), '#2E3552', M4(x, yy - 0.6 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
        b.add(cyl(rw * 1.02, rw * 1.02, 0.7 * s, 4), '#4A5373', M4(x, yy - 0.9 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
        if (i === 0) for (let k = -1; k <= 1; k += 2) b.add(box(2.6 * s, 5 * s, 0.4 * s), tc[0], M4(x + k * 4.5 * s, yy - 6.4 * s, z + d * s / 2 + 0.3 * s)); // 垂れ幕（チームの色はここだけ）
        if (i < 2) yy += 2.2 * s;
        else { b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x - 2.6 * s, yy + 4 * s, z)); b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x + 2.6 * s, yy + 4 * s, z)); }
      });
      return yy;
    }
    function flag(b, x, y, z, h, t) {
      b.add(cyl(0.45, 0.45, h, 5), '#C6CEDF', M4(x, y, z));
      b.add(box(7, 4.4, 0.5), TEAM[t][0], M4(x + 3.7, y + h - 4.8, z));
      b.add(box(7, 1.2, 0.55), TEAM[t][1], M4(x + 3.7, y + h - 4.8, z));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + h + 0.4, z));
    }
    // 本陣の船着き場（石の台・階段・係船柱）
    function dock(b, x, z, t) {
      b.add(cyl(21.8, 23, 4, 6), '#2E3552', M4(x, -3, z));             // 濡れた石
      b.add(cyl(20.6, 21.8, 5.5, 6), '#6E7896', M4(x, 1, z));
      b.add(new T.CircleGeometry(20.6, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 6.52, z));
      for (let k = 0; k < 3; k++) b.add(box(10, 1.8, 3), k % 2 ? '#6E7896' : '#4A5373', M4(x, 4.7 - k * 1.8, z + 19 + k * 2.6));
      for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i + 30) * Math.PI / 180; b.add(cyl(1.1, 1.3, 2.4, 6), '#1C2238', M4(x + Math.cos(a) * 16.5, 6.5, z + Math.sin(a) * 16.5)); }
      flag(b, x - 15.5, 6.5, z + 6, 20, t);
    }
    function lighthouse(b, x, z, t) {
      for (let i = 0; i < 5; i++) { const a = i * 1.3, rr = 9 + (i % 2) * 3; b.add(new T.DodecahedronGeometry(5 + (i % 3), 0), i % 2 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, 5.5, z + Math.sin(a) * rr, a, a * 0.7, 0, 1, 0.8, 1)); }
      b.add(cyl(9.5, 12, 9, 8), '#98A2BC', M4(x, 6.4, z));
      const tc = TEAM[t]; let y = 15.4;
      const seg = [[8, 7.2, 9, '#EEF2FA'], [7.2, 6.6, 3, tc[0]], [6.6, 5.8, 9, '#EEF2FA'], [5.8, 5.4, 3, '#C6CEDF']];
      seg.forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 8), col, M4(x, y, z)); y += h; });
      b.add(cyl(8, 8, 1.2, 8), '#1C2238', M4(x, y, z)); y += 1.2;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.add(box(0.5, 2.6, 0.5), '#1C2238', M4(x + Math.cos(a) * 7.6, y, z + Math.sin(a) * 7.6)); }
      b.add(cyl(4.6, 4.6, 0.8, 8), '#2E3552', M4(x, y + 6.2, z));
      b.add(cone(5.4, 4, 8), '#2E3552', M4(x, y + 7, z));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + 11.4, z));
      flag(b, x + 13, 9, z - 4, 18, t);
      return y;
    }
    function fort(b, x, z, t) {
      const tc = TEAM[t], rr = 17.5;
      for (let i = 0; i < 6; i++) {
        const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180;
        const x0 = Math.cos(a0) * rr, z0 = Math.sin(a0) * rr, x1 = Math.cos(a1) * rr, z1 = Math.sin(a1) * rr;
        const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, ry = -Math.atan2(z1 - z0, x1 - x0), len = Math.hypot(x1 - x0, z1 - z0);
        b.add(box(len, 4, 4.4), '#2E3552', M4(x + mx, -3, z + mz, ry));
        b.add(box(len, 10, 3.6), '#6E7896', M4(x + mx, 1, z + mz, ry));
        for (let k = 0; k < 4; k++) b.add(box(2.2, 2, 3.7), '#98A2BC', M4(x + mx + Math.cos(ry) * (k - 1.5) * len / 4.6, 11, z + mz - Math.sin(ry) * (k - 1.5) * len / 4.6, ry));
        if (i === 1 || i === 4) b.add(box(4.5, 6.5, 0.4), tc[0], M4(x + mx * 1.12, 3.2, z + mz * 1.12, ry));
        if (i === 0 || i === 2 || i === 3 || i === 5) b.add(cyl(0.9, 0.9, 4.5, 6), '#1C2238', M4(x + mx * 1.06, 8.2, z + mz * 1.06, ry, Math.PI / 2));
        b.add(cyl(4.6, 5.4, 14.5, 8), '#98A2BC', M4(x + x0, -2, z + z0));
        b.add(cyl(5.2, 5.2, 1.4, 8), '#6E7896', M4(x + x0, 12.5, z + z0));
        for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; b.add(box(1.8, 1.8, 1.8), '#C6CEDF', M4(x + x0 + Math.cos(a) * 4.4, 13.9, z + z0 + Math.sin(a) * 4.4, -a)); }
      }
      b.add(new T.CircleGeometry(16, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#4A5373', M4(x, 8.8, z));
      keep(b, x, 8.8, z, 0.5, t);
      flag(b, x + 2, 23, z, 12, t);
    }
    function toride(b, x, z, t) {
      const tc = TEAM[t];
      for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A2E22', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
      for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#9A6A44' : '#6E4630', M4(x + k * 3.3, 6, z));
      for (let i = 0; i < 6; i++) {
        if (i === 1) continue; const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13.2;
        for (let k = 0; k < 5; k++) { const f = (k + 0.5) / 5, px = Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, pz = Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f;
          b.add(cyl(0.9, 1, 4.6 + (k % 2), 5), '#6E4630', M4(x + px, 7.6, z + pz)); b.add(cone(0.95, 1.6, 5), '#9A6A44', M4(x + px, 12.2 + (k % 2), z + pz)); }
      }
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; b.add(box(1, 12, 1), '#4A2E22', M4(x - 2 + Math.cos(a) * 4, 7.6, z - 2 + Math.sin(a) * 4)); }
      b.add(box(9, 1.2, 9), '#9A6A44', M4(x - 2, 19.6, z - 2));
      for (let k = -1; k <= 1; k += 2) { b.add(box(9, 2.2, 0.6), '#6E4630', M4(x - 2, 20.8, z - 2 + k * 4.2)); b.add(box(0.6, 2.2, 9), '#6E4630', M4(x - 2 + k * 4.2, 20.8, z - 2)); }
      b.add(cyl(0.6, 7.6, 4.6, 4), '#4A2E22', M4(x - 2, 23, z - 2, Math.PI / 4));
      b.add(box(5, 3, 0.4), tc[0], M4(x - 2, 15.5, z + 2.8));
      flag(b, x + 7, 7.6, z + 6, 15, t);
    }
    // 2 点をつなぐ棒（柱・筋かい・クレーン）
    function beam(b, x0, y0, z0, x1, y1, z1, r, col, seg) {
      const d = new T.Vector3(x1 - x0, y1 - y0, z1 - z0), L = d.length();
      const g = new T.CylinderGeometry(r, r, L, seg || 4).translate(0, L / 2, 0);
      const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      b.add(g, col, new T.Matrix4().compose(new T.Vector3(x0, y0, z0), q, new T.Vector3(1, 1, 1)));
    }
    const GLOWS = []; // 灯（光る部分）: [x, y, z, 半径, 高さ]
    const BEAMS = []; // 回る光の帯: [x, y, z, 長さ]
    const gable = (w, h, d) => new T.CylinderGeometry(h, h, w, 3).rotateZ(Math.PI / 2).rotateX(Math.PI / 2 * 0).translate(0, h / 2, 0).scale(1, 1, d / (h * 1.732));
    // 本陣 = 港（石の岸壁・防波堤と小さな港の灯・倉庫・クレーン・停泊する船）
    function port(b, x, z, t, rot) {
      const ca = Math.cos(rot || 0), sa = Math.sin(rot || 0), tc = TEAM[t];
      const P = (lx, ly, lz, ry, rx, rz, s1, s2, s3) => M4(x + lx * ca + lz * sa, ly, z - lx * sa + lz * ca, (ry || 0) + (rot || 0), rx, rz, s1, s2, s3);
      const quay = (lx, lz, w, d) => { b.add(box(w + 0.8, 3.4, d + 0.8), '#2E3552', P(lx, -3, lz)); b.add(box(w, 6.6, d), '#6E7896', P(lx, -2.6, lz)); b.add(box(w - 0.6, 0.3, d - 0.6), '#98A2BC', P(lx, 4, lz)); };
      quay(0, -10.5, 38, 11);            // 奥の岸壁
      quay(-15.5, 3, 7, 18);             // 左の突堤
      quay(15.5, 0, 6, 13);              // 右の防波堤
      b.add(box(5, 5.6, 6), '#4A5373', P(14, -2.6, 9, -0.5)); b.add(box(4.6, 0.3, 5.6), '#98A2BC', P(14, 3, 9, -0.5));
      // 防波堤の先の港の灯（紅白）
      b.add(cyl(1.7, 2.1, 3, 8), '#EEF2FA', P(13.5, 3.3, 10)); b.add(cyl(1.6, 1.7, 2.2, 8), '#E8364A', P(13.5, 6.3, 10)); b.add(cyl(1.5, 1.6, 2, 8), '#EEF2FA', P(13.5, 8.5, 10));
      b.add(cone(2, 1.6, 8), '#2E3552', P(13.5, 12, 10));
      { const m = P(13.5, 0, 10); const v = new T.Vector3().setFromMatrixPosition(m); GLOWS.push([v.x, 11.2, v.z, 1.3, 1.6]); }
      // 階段（左の突堤の内側）
      for (let k = 0; k < 3; k++) b.add(box(2.4, 1.4, 5), k % 2 ? '#6E7896' : '#4A5373', P(-10.8 - k * 0.1 + k * 2.2 * 0, 2.6 - k * 1.4, 6 + 0));
      // 倉庫（白壁・切妻屋根・扉）
      b.add(box(15, 6.5, 7.5), '#C6CEDF', P(-5, 4, -11.5)); b.add(box(15.6, 0.8, 8.1), '#98A2BC', P(-5, 10.5, -11.5));
      b.add(new T.CylinderGeometry(4.6, 4.6, 16.4, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', P(-5, 13.1, -11.5, 0, 0, 0, 1, 0.75, 1));
      for (let k = -1; k <= 1; k++) b.add(box(2.6, 3.8, 0.4), '#2A1A16', P(-5 + k * 4.6, 4, -7.6));
      // クレーン（木の柱と腕・つり荷）
      b.add(box(3.4, 1.6, 3.4), '#4A2E22', P(9, 4, -10));
      { const a = P(9, 5.6, -10), c = P(9, 17, -10), e = P(6, 15, 2), v0 = new T.Vector3().setFromMatrixPosition(a), v1 = new T.Vector3().setFromMatrixPosition(c), v2 = new T.Vector3().setFromMatrixPosition(e);
        beam(b, v0.x, 5.6, v0.z, v1.x, 17, v1.z, 0.8, '#6E4630'); beam(b, v1.x, 16, v1.z, v2.x, 15, v2.z, 0.6, '#9A6A44'); beam(b, v2.x, 9, v2.z, v2.x, 15, v2.z, 0.15, '#1C2238');
        b.add(box(2.6, 2.2, 2.6), '#9A6A44', M4(v2.x, 6.8, v2.z)); }
      // 荷（木箱と樽）・係船柱
      [[-14, -7], [-12, -8.5], [-13.5, -9.5]].forEach(([lx, lz], i) => b.add(box(2.4, 2.4 - i * 0.4, 2.4), i % 2 ? '#6E4630' : '#9A6A44', P(lx, 4, lz, i * 0.4)));
      [[-12.5, -2], [-12.5, 6], [-12.5, 11], [12.8, -4], [12.8, 3], [6, -5.4], [-4, -5.4]].forEach(([lx, lz]) => b.add(cyl(0.8, 1, 1.8, 6), '#1C2238', P(lx, 4, lz)));
      // 停泊する船（帆にチームの帯）
      const sx = 1, sz = 3;
      b.add(box(6.4, 3.6, 14), '#4A2E22', P(sx, -2.2, sz)); b.add(box(6.8, 1, 14.4), '#6E4630', P(sx, 1.2, sz));
      b.add(new T.CylinderGeometry(0.2, 3.4, 6, 4).rotateY(Math.PI / 4).rotateX(Math.PI / 2), '#4A2E22', P(sx, 0.4, sz + 9.5, 0, 0, 0, 1, 0.55, 1));
      b.add(box(5.6, 0.3, 13.4), '#9A6A44', P(sx, 2, sz)); b.add(box(4, 2.6, 3.6), '#6E4630', P(sx, 2.2, sz - 4.6));
      b.add(cyl(0.35, 0.45, 15, 5), '#4A2E22', P(sx, 2, sz + 1));
      b.add(box(9, 6.6, 0.35), '#EEF2FA', P(sx, 6.2, sz + 1.3)); b.add(box(9.1, 1.5, 0.4), tc[0], P(sx, 9.2, sz + 1.3));
      b.add(box(2.6, 1.6, 0.3), tc[0], P(sx + 1.3, 15.6, sz + 1));
      b.add(box(3, 1.2, 6), '#6E4630', P(-8, -0.6, 11)); // 小舟
      // 本陣の大きな旗
      { const v = new T.Vector3().setFromMatrixPosition(P(-17, 0, -12)); flag(b, v.x, 4, v.z, 24, t); }
    }
    // 要塞 = 海から立つ大きな石の灯台（石の台座・胸壁・大砲・灯台守の家・回る光）
    function lightFort(b, x, z, t) {
      const tc = TEAM[t];
      b.add(cyl(17.5, 19, 4, 12), '#2E3552', M4(x, -3, z));
      b.add(cyl(16, 17.5, 8, 12), '#6E7896', M4(x, 1, z));
      b.add(new T.CircleGeometry(15.8, 12).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 9.02, z));
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; if (i % 2) b.add(box(2.6, 2.2, 1.6), '#98A2BC', M4(x + Math.cos(a) * 15.6, 9, z + Math.sin(a) * 15.6, -a + Math.PI / 2)); }
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 8; b.add(new T.CylinderGeometry(0.8, 1, 5, 6).rotateZ(Math.PI / 2), '#1C2238', M4(x + Math.cos(a) * 15.2, 10.2, z + Math.sin(a) * 15.2, -a)); }
      for (let k = 0; k < 2; k++) { const a = k ? 2.2 : 0.9; b.add(box(3.6, 5.4, 0.4), tc[0], M4(x + Math.cos(a) * 17.2, 2.6, z + Math.sin(a) * 17.2, -a + Math.PI / 2)); }
      // 灯台守の家
      b.add(box(8, 4.6, 6.4), '#C6CEDF', M4(x - 7.5, 9, z + 5)); b.add(new T.CylinderGeometry(3.6, 3.6, 8.6, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', M4(x - 7.5, 15.3, z + 5, 0, 0, 0, 1, 0.65, 1));
      b.add(box(1.8, 2.8, 0.3), '#2A1A16', M4(x - 7.5, 9, z + 8.3));
      // 塔（白と石の段・チームの帯）
      const tx = x + 2.5, tz = z - 2.5; let y = 9;
      [[7.4, 6.8, 10, '#EEF2FA'], [6.8, 6.5, 2.6, tc[0]], [6.5, 5.8, 10, '#EEF2FA'], [5.8, 5.6, 2, '#98A2BC']].forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 10), col, M4(tx, y, tz)); y += h; });
      for (let k = 0; k < 3; k++) b.add(box(1.3, 2, 0.4), '#1C2238', M4(tx, 12 + k * 7, tz + 7 - k * 0.6));
      b.add(cyl(7.2, 7.2, 1.2, 10), '#1C2238', M4(tx, y, tz)); y += 1.2;
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; b.add(box(0.45, 2.2, 0.45), '#1C2238', M4(tx + Math.cos(a) * 6.8, y, tz + Math.sin(a) * 6.8)); }
      GLOWS.push([tx, y + 2.6, tz, 3.8, 5.2]); BEAMS.push([tx, y + 2.6, tz, 90]);
      b.add(cyl(4.6, 4.6, 0.8, 10), '#2E3552', M4(tx, y + 5.2, tz)); b.add(cone(5, 3.8, 10), '#2E3552', M4(tx, y + 6, tz));
      b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(tx, y + 10.2, tz));
      flag(b, x + 11, 9, z + 8, 12, t);
      return y + 11;
    }
    // 砦 = 杭の上の小さな灯台（板の台・低い柵・木組みの灯台）
    function lightToride(b, x, z, t) {   // 12-12 先生: 配色は基本グレーと自チームの色（コマと同じ）
      const tc = TEAM[t];
      for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A5373', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
      for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#98A2BC' : '#6E7896', M4(x + k * 3.3, 6, z));
      for (const i of [0, 3, 4]) { const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13;
        for (let k = 0; k < 4; k++) { const f = (k + 0.5) / 4; b.add(cyl(0.8, 0.9, 3.4, 5), '#6E7896', M4(x + Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, 7.6, z + Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f)); } }
      // 灯台の骨組み（4 本脚・筋かい）
      const cx = x - 1.5, cz = z - 1.5, H = 17, y0 = 7.6, R0 = 5.4, R1 = 2.4;
      const leg = (i, h) => { const a = Math.PI / 4 + i * Math.PI / 2, r = R0 + (R1 - R0) * h / H; return [cx + Math.cos(a) * r, y0 + h, cz + Math.sin(a) * r]; };
      for (let i = 0; i < 4; i++) { const [a0, b0, c0] = leg(i, 0), [a1, b1, c1] = leg(i, H); beam(b, a0, b0, c0, a1, b1, c1, 0.7, '#6E7896');
        const [p0, q0, r0] = leg(i, 1.5), [p1, q1, r1] = leg((i + 1) % 4, 9), [p2, q2, r2] = leg((i + 1) % 4, 1.5), [p3, q3, r3] = leg(i, 9);
        beam(b, p0, q0, r0, p1, q1, r1, 0.35, '#98A2BC'); beam(b, p2, q2, r2, p3, q3, r3, 0.35, '#98A2BC'); }
      b.add(box(6.6, 1, 6.6), '#C6CEDF', M4(cx, y0 + H, cz));
      b.add(box(5.8, 1.4, 0.4), tc[1], M4(cx, y0 + H - 1.4, cz + 3.4));
      GLOWS.push([cx, y0 + H + 2.2, cz, 1.9, 2.6, tc[0]]);   // 灯 = 自チームの色に光る
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; b.add(box(0.5, 2.8, 0.5), '#4A5373', M4(cx + Math.cos(a) * 2.6, y0 + H + 1, cz + Math.sin(a) * 2.6)); }
      b.add(cone(4.4, 2.8, 4), tc[1], M4(cx, y0 + H + 3.8, cz, Math.PI / 4));
      flag(b, x + 8, 7.6, z + 5, 14, t);
      return y0 + H + 7;
    }
    // 西洋の城（本陣の型。石の主塔・角の丸い塔 4 本と尖り屋根・門）
    function euroCastle(b, x, y, z, t) {
      const tc = TEAM[t];
      b.add(box(18, 9, 18), '#98A2BC', M4(x, y, z));
      for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const a = i * Math.PI / 2, f = (k - 1.5) * 4.2; b.add(box(2, 2, 1.6), '#C6CEDF', M4(x + Math.cos(a) * 8.6 - Math.sin(a) * f, y + 9, z + Math.sin(a) * 8.6 + Math.cos(a) * f, -a + Math.PI / 2)); }
      b.add(box(10, 14, 10), '#C6CEDF', M4(x - 1, y + 9, z - 1));
      for (let k = 0; k < 3; k++) { b.add(box(1.4, 2.4, 0.4), '#1C2238', M4(x - 4 + k * 3, y + 17, z + 4.1)); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; b.add(box(1.8, 1.8, 1.8), '#EEF2FA', M4(x - 1 + Math.cos(a) * 5, y + 23, z - 1 + Math.sin(a) * 5, -a)); }
      b.add(cone(5.8, 7, 8), '#2E3552', M4(x - 1, y + 24.8, z - 1));
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, px = x + Math.cos(a) * 11.5, pz = z + Math.sin(a) * 11.5;
        b.add(cyl(3.4, 3.8, 15, 8), '#C6CEDF', M4(px, y, pz)); b.add(cyl(4, 4, 1, 8), '#98A2BC', M4(px, y + 15, pz)); b.add(cone(4.4, 6.5, 8), '#2E3552', M4(px, y + 16, pz));
        b.add(box(0.9, 1.8, 0.3), '#1C2238', M4(px + Math.cos(a) * 3.6, y + 10, pz + Math.sin(a) * 3.6, -a + Math.PI / 2)); }
      b.add(box(5, 6.4, 0.6), '#2A1A16', M4(x, y, z + 9)); b.add(cyl(2.5, 2.5, 0.6, 8, ).rotateX(Math.PI / 2), '#2A1A16', M4(x, y + 6.4, z + 9.3));
      for (let k = -1; k <= 1; k += 2) b.add(box(2.6, 5.4, 0.4), tc[0], M4(x + k * 5.5, y + 2.5, z + 9.2));
      flag(b, x - 1, y + 31.8, z - 1, 8, t);
      return y + 40;
    }
    function rocks(b, x, z, seed) {
      sd = seed; for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, rr = i ? 5 + rnd() * 10 : 0, h = i ? 0.6 + rnd() * 0.8 : 1.6, s = i ? 3 + rnd() * 4 : 7.5;
        const g = new T.DodecahedronGeometry(s, 0); b.add(g, rnd() > 0.5 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, -1, z + Math.sin(a) * rr, rnd() * 6, rnd() * 0.6, rnd() * 0.6, 1, h * 1.4, 1)); }
    }

    // ---------- three.js の準備
    const renderer = new T.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(3, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.BasicShadowMap;
    stage.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', touchAction: 'none' });
    const scene = new T.Scene(); scene.background = new T.Color('#050B1E'); scene.fog = new T.Fog('#0A1530', 900, 2600);
    const camera = new T.PerspectiveCamera(30, 1, 10, 6000);
    const SUN = new T.Vector3(-0.42, 0.34, -0.84).normalize(); // 夜明けの方角（空の紅・光の道）
    const KEY = new T.Vector3(-0.5, 0.78, 0.38).normalize();
    scene.add(new T.HemisphereLight('#8EA4DA', '#241A3A', 0.62));
    const rim = new T.DirectionalLight('#FF6A4A', 0.55); rim.position.copy(SUN).multiplyScalar(400); scene.add(rim);
    const sun = new T.DirectionalLight('#FFE6D0', 0.72); sun.position.copy(KEY).multiplyScalar(400); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 10, far: 1200 }); sun.shadow.bias = -0.0015; scene.add(sun); scene.add(sun.target);

    // 空（紅の残光は太陽の向きに・横縞で切る）
    const sky = new T.Mesh(new T.SphereGeometry(4000, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
      uniforms: { sun: { value: SUN } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vD; uniform vec3 sun;
      void main(){ float h = vD.y; vec2 a = normalize(vD.xz), s = normalize(sun.xz); float az = max(dot(a,s),0.);
        vec3 c = mix(vec3(.04,.08,.19), vec3(.008,.02,.06), smoothstep(0.,.5,h));
        float g = pow(az, 18.) * exp(-max(h,0.)*16.); c = mix(c, vec3(.69,.12,.21), clamp(g*1.4,0.,1.)); c = mix(c, vec3(1.,.35,.24), clamp(g*g*1.3,0.,1.));
        float st = step(.5, fract(h*90.)); c = mix(c, vec3(.43,.08,.19), g*.5*st*step(.01,h));
        if (h < 0.) c = vec3(.02,.04,.12);
        gl_FragColor = vec4(c,1.); }` }));
    sky.renderOrder = -1; scene.add(sky);

    // ---------- 海（平らな水面。マス・持ち主・波・きらめき・泡・渦はここで描く）
    const OWN_D = new Uint8Array(32 * 32 * 4);
    const ownTex = (() => { const N = 32, d = OWN_D; cells.forEach((c) => { const i = ((c.r + 16) * N + (c.q + 16)) * 4; d[i] = c.own + 1; d[i + 1] = c.ch; d[i + 2] = c.kind === 'rock' ? 1 : 0; d[i + 3] = 255; });
      const t = new T.DataTexture(d, N, N, T.RGBAFormat); t.magFilter = t.minFilter = T.NearestFilter; t.needsUpdate = true; return t; })();
    const FOAM = []; const foamAt = (q, r, rad) => { const [x, z] = W3(q, r); FOAM.push(new T.Vector4(x, z, rad, 0)); };
    foamAt(-2, 1, 22.6); foamAt(3, -1, 22.6); foamAt(0, 0, 18.6); foamAt(2, 2, 13); foamAt(-3, -1, 13); foamAt(1, -4, 13);
    [[-3, 3], [2, 1]].forEach(([q, r]) => { const [x, z] = W3(q, r); for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; FOAM.push(new T.Vector4(x + Math.cos(a) * rr, z + Math.sin(a) * rr, 1.6, 1)); } });
    while (FOAM.length < 32) FOAM.push(new T.Vector4(0, 0, -99, 0));
    while (FOAM.length < 24) FOAM.push(new T.Vector4(0, 0, -99, 0));
    const bossXZ = W3(0, -3);
    const U = { uBd: { value: 2 }, uT: { value: 0 }, uOwn: { value: ownTex }, uSun: { value: SUN }, uFoam: { value: FOAM }, uBoss: { value: new T.Vector4(bossXZ[0], bossXZ[1], 23, 1) }, uHole: { value: new T.Vector4(0, 0, 0, 0) },
      uTeamA: { value: TEAM.map((t) => new T.Color(t[0])) }, uTeamM: { value: TEAM.map((t) => new T.Color(t[2])) }, uTeamS: { value: TEAM.map((t) => new T.Color(t[3])) }, uTeamD: { value: TEAM.map((t) => new T.Color(t[4])) } };
    const waterMat = new T.MeshLambertMaterial({ color: '#0A1530' });
    waterMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
    varying vec3 vW; uniform float uT; uniform sampler2D uOwn; uniform vec3 uSun; uniform vec4 uFoam[32]; uniform vec4 uBoss; uniform vec4 uHole; uniform float uBd; uniform vec3 uTeamA[6]; uniform vec3 uTeamM[6]; uniform vec3 uTeamS[6]; uniform vec3 uTeamD[6];
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
    vec2 hround(vec2 a){ vec3 c=vec3(a.x,-a.x-a.y,a.y), rc=floor(c+.5), d=abs(rc-c); if(d.x>d.y&&d.x>d.z) rc.x=-rc.y-rc.z; else if(d.y>d.z) rc.y=-rc.x-rc.z; else rc.z=-rc.x-rc.y; return vec2(rc.x,rc.z); }
    vec4 cellAt(vec2 h){ vec2 uv=(h+16.5)/32.; if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) return vec4(0.); return texture2D(uOwn, uv)*255.; }
    vec3 wCol; vec3 wGlint;`).replace('vec4 diffuseColor = vec4( diffuse, opacity );', `vec4 diffuseColor = vec4( diffuse, opacity );
    { vec2 p = vW.xz; float t = uT; if (length(p - uHole.xy) < uHole.z) discard;
      vec2 hf = vec2((0.57735*p.x - p.y/3.)/25., (2./3.*p.y)/25.); vec2 h = hround(hf);
      vec2 cc = vec2(43.30127*(h.x+h.y/2.), 37.5*h.y), l = p - cc;
      float a0 = l.x, a1 = dot(l, vec2(.5,.8660254)), a2 = dot(l, vec2(-.5,.8660254));
      float m = max(abs(a0), max(abs(a1), abs(a2))); float ed = 21.6506 - m;
      vec2 nd = abs(a0)>=m-1e-4 ? vec2(sign(a0),0.) : abs(a1)>=m-1e-4 ? vec2(0.,sign(a1)) : vec2(-sign(a2), sign(a2));
      vec4 me = cellAt(h), nb = cellAt(h + nd);
      float fw = max(fwidth(ed), .02);
      float inB = step(254., me.a);
      float dist = length(cameraPosition - vW);
      // 水の地色: ゆっくり動く濃淡を 3 段に（床に見せない）
      float sw = n2(p*.011 + vec2(t*.02, -t*.015)) * .6 + n2(p*.045 - vec2(t*.05, 0.)) * .4;
      int ow = int(me.r + .5) - 1;
      vec3 tA = vec3(0.), tM = vec3(0.), tS = vec3(0.), tD = vec3(0.);
      for (int i = 0; i < 6; i++) if (i == ow) { tA = uTeamA[i]; tM = uTeamM[i]; tS = uTeamS[i]; tD = uTeamD[i]; }
      vec3 c = sw < .42 ? vec3(.020,.043,.118) : sw < .7 ? vec3(.039,.082,.188) : vec3(.059,.122,.271);
      if (ow >= 0) c = sw < .64 ? tD : tS;
      if (inB < .5) c = sw < .62 ? vec3(.020,.043,.118) : vec3(.039,.082,.188);
      // 波頭: 1 ドットの細い横線が切れ切れに流れる
      float fz = max(fwidth(p.y), .05), ln = p.y / 8.;
      float lane = floor(ln), ly = (fract(ln) - .5) * 8.;
      float ph = h21(vec2(lane, 3.));
      float segx = fract(p.x / 46. + ph * 9. + t * (.035 + ph * .05) + sin(lane * .9 + t * .5) * .08);
      float wmask = (1. - step(fz * .9, abs(ly - sin(p.x*.05 + lane)*1.2))) * step(.74, segx) * step(.35, n2(vec2(p.x*.02 - t*.1, lane*1.3)));
      vec3 crest = ow >= 0 ? tM : (n2(vec2(lane, p.x*.01)) > .5 ? vec3(.118,.29,.478) : vec3(.165,.431,.604));
      c = mix(c, crest, wmask * (1. - step(1300., dist)));
      // マスの線: 1 ドット幅。持ち主の変わる辺はチームの色で太く
      int no = int(nb.r + .5) - 1;
      if (inB > .5) {
        float edgeL = 1. - step(fw*1.05, ed);
        vec3 lc = ow >= 0 ? (no == ow ? tS : tM) : vec3(.059,.122,.271);
        float fade = 1. - step(1500., dist);
        c = mix(c, lc, edgeL * fade);
        if (ow >= 0 && no != ow) {
          if (uBd < 1.5) c = mix(c, tA, (1. - step(fw*2.1, ed)) * fade);
          else if (uBd < 2.5) c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade);
          else if (uBd < 3.5) { float along = dot(l, vec2(-nd.y, nd.x)) + h.x*13. + h.y*29.;
            float fb = (1. - step(fw*1.7, ed)) * step(.38, n2(vec2(along*.32 - t*.9, ed*.4 + t*.3)));
            c = mix(c, tA, step(fw*1.7, ed) * (1. - step(fw*2.8, ed)) * fade);
            c = mix(c, vec3(.867,.957,1.), fb * fade); }
          else { float gl = 1. - smoothstep(0., 7., ed); c = mix(c, tM, step(.5, gl) * fade); c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade); }
        }
        // 挑めるマス: シアンの点線（流れる）
        if (me.g > .5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 - t*.35));
          float band = step(fw*2.2, ed) * (1. - step(fw*4.2, ed)); c = mix(c, vec3(0.,.898,1.), band * dsh); }
        // コマを動かせるマス（緑）・一騎打ちで取れるマス（黄）: 流れる点線
        if (me.b > 1.5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 + (me.b > 2.5 ? -t : t)*.5));
          float band = step(fw*2.2, ed) * (1. - step(fw*4.8, ed)); c = mix(c, me.b > 2.5 ? vec3(1.,.757,.353) : vec3(.239,.949,.604), band * dsh); }
      }
      // ボスの渦
      float bd = length(p - uBoss.xy);
      if (bd < uBoss.z + 6.) { float ang = atan(p.y - uBoss.y, p.x - uBoss.x);
        float sp = fract(ang/6.2832*3. + log(bd + 1.)*1.5 - t*.45);
        float inside = 1. - smoothstep(uBoss.z - 4., uBoss.z + 4., bd);
        c = mix(c, vec3(.008,.02,.059), inside * (1. - smoothstep(0., 16., bd)) * .9);
        c = mix(c, vec3(.118,.29,.478), inside * step(.82, sp) * smoothstep(3., 9., bd));
        c = mix(c, vec3(.867,.957,1.), inside * step(.94, sp) * smoothstep(12., 20., bd) * step(.4, n2(p*.3 + t)));
        c = mix(c, vec3(0.,.898,1.), step(abs(bd - uBoss.z - 2.), 1.2) * step(.5, fract(ang*3.8197 + t*.3)) * .9); }
      // 泡: 建物と岩のまわり（ちぎれた白い輪）
      float fo = 0.;
      for (int i = 0; i < 32; i++) { vec4 f = uFoam[i]; if (f.z < 0.) continue; float d = length(p - f.xy) - f.z;
        float wdt = f.w > .5 ? 1.4 : 2.2; float br = step(.5, n2(vec2(atan(p.y-f.y, p.x-f.x)*(f.w>.5?2.:7.), t*.8) + p*.06));
        fo = max(fo, (1. - step(wdt, d)) * step(-.6, d) * br);
        if (f.w < .5) { float rp = fract(t*.18 + float(i)*.37); fo = max(fo, step(abs(d - 4. - rp*10.), .7) * (1. - rp) * step(.55, n2(vec2(atan(p.y-f.y,p.x-f.x)*9., float(i))))); } }
      c = mix(c, vec3(.867,.957,1.), fo * .95);
      // 夜明けの光の道: カメラから太陽の向きにならぶ紅と橙の短い線
      vec2 vd = normalize(vW.xz - cameraPosition.xz); float al = dot(vd, normalize(uSun.xz));
      float col = smoothstep(.93, .995, al) * smoothstep(80., 420., dist);
      float dash = step(.62, fract(p.x*.06 + h21(vec2(floor(p.y/3.), 9.))*5. + t*.25)) * step(.5, h21(vec2(floor(p.y/3.), floor(t*1.5))));
      wGlint = col * dash * mix(vec3(.69,.12,.21), vec3(1.,.54,.23), smoothstep(.97,.995,al));
      // 小さなきらめき（ときどき点く白とシアンの 1 ドット）
      vec2 sg = floor(p / 7.); float sk = h21(sg); vec2 sl = (fract(p / 7.) - .5) * 7.; float on = step(.93, sk) * step(.7, fract(t*.5 + sk*13.)) * (1. - step(max(fwidth(p.x), fz) * .7, max(abs(sl.x), abs(sl.y))));
      wGlint += on * (1. - smoothstep(300., 1200., dist)) * (sk > .993 ? vec3(.9) : vec3(.3,.75,.85));
      wCol = c; }`).replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive;')
      .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', 'gl_FragColor = vec4( wCol * mix(.6, 1., getShadowMask()) + wGlint, 1. );');
    };
    waterMat.extensions = { derivatives: true };
    const water = new T.Mesh(new T.PlaneGeometry(9000, 9000, 1, 1).rotateX(-Math.PI / 2), waterMat); water.receiveShadow = true; scene.add(water);

    // ---------- 建物・岩・防材・灯浮標
    const tagPts = [];
    const tag = (name, x, y, z) => tagPts.push({ name, v: new T.Vector3(x, y, z) });
    {
      const b = new B();
      let [x, z] = W3(-2, 1); dock(b, x, z, 0); const ky = keep(b, x + 2, 6.5, z - 2, 1, 0); tag('本陣（天守）', x, ky + 10, z);
      [x, z] = W3(3, -1); dock(b, x, z, 3); const ey = euroCastle(b, x, 6.5, z, 3); tag('本陣（西洋の城）', x, ey + 2, z);
      [x, z] = W3(0, 0); const fy = lightFort(b, x, z, 0); tag('要塞（灯台）', x + 2.5, fy + 4, z - 2.5);
      [x, z] = W3(-3, 3); const ty = lightToride(b, x, z, 0); tag('砦（小さな灯台）', x - 1.5, ty + 3, z - 1.5);
      [x, z] = W3(2, 1); lightToride(b, x, z, 3);
      [x, z] = W3(2, 2); rocks(b, x, z, 11); tag('岩礁', x, 16, z);
      [x, z] = W3(-3, -1); rocks(b, x, z, 23);
      [x, z] = W3(1, -4); rocks(b, x, z, 5);
      scene.add(b.mesh());
    }
    // 境界線の形（切り替えで見せ分け）: 防材 = 丸太と浮き・ロープ = 浮きを細い綱でつなぐ
    const boomMesh = (() => { const b = new B();
      cells.forEach((c) => {
        if (c.own < 0 || c.kind) return;
        DIRS.forEach(([dq, dr], i) => {
          const n = cells.get(K(c.q + dq, c.r + dr)); if (!n || n.own === c.own || n.kind === 'rock' || n.kind === 'boss') return;
          const [cx, cz] = W3(c.q, c.r), [nx, nz] = W3(c.q + dq, c.r + dr), mx = (cx + nx) / 2, mz = (cz + nz) / 2;
          const dx = nx - cx, dz = nz - cz, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
          const ex = -uz, ez = ux, ry = Math.atan2(-ez, ex), off = 2.4;
          for (let k = -1; k <= 1; k++) { const px = mx - ux * off + ex * k * 7.3, pz = mz - uz * off + ez * k * 7.3;
            b.add(new T.CylinderGeometry(1.15, 1.15, 6.6, 6).rotateZ(Math.PI / 2), k ? '#6E4630' : '#9A6A44', M4(px, 0.35, pz, ry));
            b.add(new T.IcosahedronGeometry(1.1, 0), TEAM[c.own][1], M4(px + ex * 3.6, 0.9, pz + ez * 3.6)); }
          for (let k = -1; k <= 1; k += 2) b.add(cyl(0.9, 1.1, 5.5, 5), '#4A2E22', M4(mx - ux * off + ex * k * 11.6, -1.5, mz - uz * off + ez * k * 11.6));
        });
      });
      const m = b.mesh(); scene.add(m); return m; })();
    const ropeMesh = (() => { const b = new B();
      cells.forEach((c) => {
        if (c.own < 0 || c.kind === 'hq' || c.kind === 'hq2') return;
        DIRS.forEach(([dq, dr]) => {
          const n = cells.get(K(c.q + dq, c.r + dr)); if (!n || n.own === c.own) return;
          const [cx, cz] = W3(c.q, c.r), [nx, nz] = W3(c.q + dq, c.r + dr), mx = (cx + nx) / 2, mz = (cz + nz) / 2;
          const dx = nx - cx, dz = nz - cz, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len, ex = -uz, ez = ux, off = 2.2;
          beam(b, mx - ux * off - ex * 12, 0.7, mz - uz * off - ez * 12, mx - ux * off + ex * 12, 0.7, mz - uz * off + ez * 12, 0.22, '#C6CEDF', 4);
          for (let k = -2; k <= 2; k++) { const px = mx - ux * off + ex * k * 5.2, pz = mz - uz * off + ez * k * 5.2;
            b.add(cyl(1, 1.3, 1.6, 6), TEAM[c.own][k % 2 ? 1 : 0], M4(px, -0.3, pz)); b.add(cyl(0.2, 0.2, 1.4, 4), '#1C2238', M4(px, 1.3, pz)); }
        });
      });
      const m = b.mesh(); m.castShadow = false; scene.add(m); return m; })();
    tag('ボス（ダイオウイカ）', bossXZ[0], 34, bossXZ[1]);
    // 灯浮標（マスの角に 6 つ。守り 1000 で 6 つ点く）
    {
      const pts = []; cells.forEach((c) => { if (c.own < 0 || c.kind === 'hq' || c.kind === 'hq2' || c.kind === 'fort') return; const n = Math.round(Math.min(1000, c.def) / 1000 * 6), [x, z] = W3(c.q, c.r);
        for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i) * Math.PI / 180; pts.push([x + Math.cos(a) * 18.6, z + Math.sin(a) * 18.6, i < n, c.own]); } });
      const body = new T.InstancedMesh(new T.CylinderGeometry(1.3, 1.8, 3.6, 6).translate(0, 0.6, 0), new T.MeshLambertMaterial({ color: '#2E3552' }), pts.length);
      const lamp = new T.InstancedMesh(new T.BoxGeometry(1.7, 1.7, 1.7), new T.MeshBasicMaterial({ color: '#ffffff' }), pts.length);
      pts.forEach(([x, z, lit, t], i) => { body.setMatrixAt(i, M4(x, 0, z)); lamp.setMatrixAt(i, M4(x, 3.3, z, Math.PI / 4)); lamp.setColorAt(i, new T.Color(lit ? '#FFC15A' : '#16305E')); });
      body.castShadow = true; scene.add(body, lamp);
    }
    // ボス: M11 と同じ形（12-14 先生）= Codex の渦を漏斗に貼って回す＋ボスのドット絵（Codex）を縁から厚くした立体。海は渦の所だけくり抜く（uHole）
    const BC = (() => {
      const g = new T.Group(); g.position.set(bossXZ[0], 0, bossXZ[1]); scene.add(g);
      const vtx = new T.Group(); g.add(vtx);
      const pts = []; for (let i = 0; i <= 14; i++) { const f = i / 14; pts.push(new T.Vector2(Math.max(0.6, 21.6 * (1 - f)), -16 * Math.pow(f, 1.7) + 0.05)); }
      const lg = new T.LatheGeometry(pts, 48); { const pa = lg.attributes.position, uv = lg.attributes.uv; for (let i = 0; i < pa.count; i++) uv.setXY(i, 0.5 + pa.getX(i) / 43.2, 0.5 - pa.getZ(i) / 43.2); uv.needsUpdate = true; }
      const funMat = new T.MeshBasicMaterial({ side: T.DoubleSide, alphaTest: 0.5, fog: false, color: '#050B1E' });
      const fun = new T.Mesh(lg, funMat); vtx.add(fun);
      const ring = new T.Mesh(new T.RingGeometry(21.9, 23.6, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.9 })); ring.position.y = 0.2; vtx.add(ring);
      const vox = new T.Group(); g.add(vox); let voxH = 40;
      const spray = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#FFFFFF' }), 22); spray.frustumCulled = false; g.add(spray);
      const SP = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * Math.PI * 2, ph: (i * 0.37) % 1, s: 0.8 + (i % 3) * 0.35 }));
      const load = (id, cb) => { const im = new Image(); im.onload = () => { try { cb(im); } catch (_) {} }; im.src = '' + id; };
      load('/tree/newyear/board/vortex64.png', (im) => { const tex = new T.Texture(im); tex.magFilter = tex.minFilter = T.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true; funMat.map = tex; funMat.color.set('#FFFFFF'); funMat.needsUpdate = true; });
      load('/tree/newyear/board/boss_squid.png', (im) => {   // ダイオウイカ（48×48・目は 2 つ 12-14）
        const W = 48, BS = 0.98, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, W, W);
        const d = x.getImageData(0, 0, W, W).data, on = (i, j) => i >= 0 && j >= 0 && i < W && j < W && d[(j * W + i) * 4 + 3] > 127;
        const dist = new Int8Array(W * W), q = [];
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j) && (!on(i - 1, j) || !on(i + 1, j) || !on(i, j - 1) || !on(i, j + 1))) { dist[j * W + i] = 1; q.push(i, j); }
        for (let k = 0; k < q.length; k += 2) { const i = q[k], j = q[k + 1], v = dist[j * W + i]; if (v >= 3) continue;
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const ii = i + a, jj = j + b; if (on(ii, jj) && !dist[jj * W + ii]) { dist[jj * W + ii] = v + 1; q.push(ii, jj); } }); }
        const vv = []; let minY = W, maxY = 0;
        for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j)) { const tt = Math.min(3, dist[j * W + i] || 3), o = (j * W + i) * 4; minY = Math.min(minY, j); maxY = Math.max(maxY, j);
          for (let z = -tt; z < tt; z++) vv.push([i, j, z, d[o], d[o + 1], d[o + 2]]); }
        const imh = new T.InstancedMesh(new T.BoxGeometry(BS, BS, BS), new T.MeshLambertMaterial(), vv.length); imh.castShadow = true; const col = new T.Color();
        vv.forEach(([i, j, z, r, gg, b], k) => { imh.setMatrixAt(k, M4((i - 23.5) * BS, (maxY - j) * BS, (z + 0.5) * BS)); col.setRGB(r / 255, gg / 255, b / 255); imh.setColorAt(k, col); });
        imh.instanceMatrix.needsUpdate = true; if (imh.instanceColor) imh.instanceColor.needsUpdate = true; vox.add(imh); voxH = (maxY - minY + 1) * BS; });
      U.uBoss.value.x = 1e5;   // 水面に描いていた渦は使わない
      return { tick(t, dt, o) { o = o || {};
        const vs = Math.max(0.001, 1 - (o.close || 0)), sk = o.sink || 0, on = !o.hide;
        g.visible = on; vtx.scale.set(vs, 1, vs); fun.rotation.y -= dt * 0.9; ring.material.opacity = 0.55 + 0.4 * (Math.floor(t * 2.5) % 2);
        vox.position.y = -voxH * 0.26 + Math.sin(t * 1.3) * 1.2 * (1 - sk) - 60 * sk;
        vox.rotation.y = Math.sin(t * 0.7) * 0.28 + Math.sin(t * 21) * 0.25 * (o.thrash || 0); vox.rotation.z = Math.sin(t * 1.1) * 0.03 + (o.tilt || 0);
        SP.forEach((p, i) => { const u = (t * 0.35 + p.ph) % 1, a = p.a - t * 1.6 - u * 3, rr = 22 * (1 - u * 0.85), y = -14 * Math.pow(u, 1.7) + 0.6 + Math.sin(u * Math.PI) * 2.5;
          spray.setMatrixAt(i, M4(Math.cos(a) * rr * vs, y, Math.sin(a) * rr * vs, a, 0, 0, p.s * (1 - u * 0.6))); });
        spray.instanceMatrix.needsUpdate = true;
        U.uHole.value.set(bossXZ[0], bossXZ[1], on ? 21.4 * vs : 0, 0); } };
    })();
    // 灯台の灯と回る光
    const beams = [];
    { const lm = new T.MeshBasicMaterial({ color: '#FFE9A8' });
      GLOWS.forEach(([x, y, z, r, h, col]) => { const g = new T.Mesh(new T.CylinderGeometry(r, r, h, 10), col ? new T.MeshBasicMaterial({ color: col }) : lm); g.position.set(x, y, z); scene.add(g); });
      const bm = new T.MeshBasicMaterial({ color: '#FFE9A8', transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide, fog: false });
      BEAMS.forEach(([x, y, z, L]) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, L, -6, -7, L, -6, 7, 0, 0, 0, -L, -6, 7, -L, -6, -7], 3));
        const m = new T.Mesh(g, bm); m.position.set(x, y, z); m.renderOrder = 4; scene.add(m); beams.push(m); }); }

    // ---------- 一騎打ちのコマ（影）— PVP_お正月 §7 の I01。形と色はポーンのモデル 6jAJWD6cnDR4zKN3ETb7z6（12-12 18:47 先生が決定）
    //   基本はグレー・襟の下の環と台の縁は自チームの色（光らない）・光るのは頭の宝石だけ（あなたはシアン）・今日挑まれた子は宝石を消して全体を灰に。コマは自軍のマスだけ（本陣は不可）
    const TN = { 0: '紅潮丸', 3: '青嵐', 4: '翠波' }, TOP_TEAM = 3;
    const KOMA = [
     { name: 'あなた', t: 0, q: -1, r: 0, p: 82, me: true }, { name: 'はると', t: 0, q: -2, r: 2, p: 76 }, { name: 'みお', t: 0, q: 0, r: 1, p: 88 }, { name: 'そら', t: 0, q: -3, r: 1, p: 72 },
     { name: 'かいと', t: 3, q: 2, r: 0, p: 90 }, { name: 'りこ', t: 3, q: 1, r: 1, p: 85 }, { name: 'そうた', t: 3, q: 3, r: -2, p: 80, hit: true }, { name: 'ゆうき', t: 3, q: 4, r: -1, p: 78 },
     { name: 'ゆい', t: 4, q: -3, r: 0, p: 76 }, { name: 'れん', t: 4, q: -4, r: 1, p: 88 }, { name: 'あおい', t: 4, q: -4, r: 4, p: 70 }, { name: 'けい', t: 4, q: -4, r: 0, p: 80 }];
    const LEFT = { duel: 1, spar: 3, move: 2 };
    let KOMA_ON = 1;
    const KOMA_HIT = new T.MeshBasicMaterial({ visible: false });
    const HALO_TEX = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
    const glowM = (col) => new T.MeshBasicMaterial({ color: col });
    function halo(ud, parent, col, s, x, y, z, op = 1) { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: op, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
      m.position.set(x, y, z); m.scale.set(s, s, 1); m.renderOrder = 5; m.userData.s = s; parent.add(m); ud.halos.push(m); }
    GLOWS.forEach(([x, y, z, r, h, col]) => { if (!col) return; const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: 0.8, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(14, 14, 1); m.renderOrder = 5; scene.add(m); });
    function kCols(k) { const tc = TEAM[k.t];
      if (k.hit) return { head: '#4A5373', body: '#4A5373', metal: '#6E7896', base: '#2E3552', band: '#4A5373', gem: '#2E3552', on: false };
      return { head: '#C6CEDF', body: '#98A2BC', metal: '#C6CEDF', base: '#6E7896', band: tc[1], gem: k.me ? '#00E5FF' : tc[0], on: true }; }
    // ポーン: 回転体の輪郭（半径, 高さ）。1 = マスの 1/50。モデルと同じ
    const PAWN = (() => { const V = (a) => a.map(([x, y]) => new T.Vector2(x, y)); return {
      base: V([[0, -1.2], [7.4, -1.2], [7.6, 0.2], [7.2, 1.2], [6.6, 1.6]]),
      skirt: V([[6.6, 1.6], [6.4, 2.6], [5, 3.4], [4.4, 4.4]]),
      body: V([[4.4, 4.4], [3.4, 6.4], [2.7, 9.5], [2.3, 12.4], [2.3, 13.2]]),
      collar: V([[2.3, 13.2], [4.3, 13.6], [4.6, 14.6], [3.7, 15.2], [2.2, 15.5], [0, 15.5]]) }; })();
    function pawn(body, c, ud) {
      const b = new B();   // 光らない部分（1 つの形にまとめる）
      b.add(new T.LatheGeometry(PAWN.base, 14), c.base);
      b.add(new T.LatheGeometry(PAWN.skirt, 14), c.metal);
      b.add(new T.LatheGeometry(PAWN.body, 14), c.body);
      b.add(new T.LatheGeometry(PAWN.collar, 14), c.metal);
      b.add(new T.IcosahedronGeometry(4.3, 1), c.head, M4(0, 19.6, 0));
      b.add(new T.TorusGeometry(7.45, 0.42, 4, 20).rotateX(Math.PI / 2), c.band, M4(0, 0.5, 0));    // 台の縁の線
      b.add(new T.TorusGeometry(2.75, 0.55, 4, 14).rotateX(Math.PI / 2), c.band, M4(0, 12.6, 0));   // 襟の下の環
      body.add(b.mesh());
      const gem = new T.Mesh(new T.OctahedronGeometry(1.5, 0), glowM(c.gem)); gem.position.y = 25.1; body.add(gem);   // 光る部分 = 頭の宝石だけ
      if (c.on) halo(ud, body, c.gem, 16, 0, 25.1, 0);
    }
    function komaMesh(k) {
      const g = new T.Group(), c = kCols(k), body = new T.Group(); body.rotation.order = 'YXZ'; g.add(body);
      const ud = { body, halos: [] }; g.userData = ud;
      pawn(body, c, ud);   // 足もとの輪と光の柱はなし（12-12 17:58 先生）
      const hm = new T.Mesh(new T.CylinderGeometry(9, 9, 34, 8).translate(0, 15, 0), KOMA_HIT); hm.userData.k = k; g.add(hm); k.hm = hm;
      return g;
    }
    const selRing = new T.Mesh(new T.RingGeometry(9.6, 11.2, 6).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#EEF2FA' })); selRing.visible = false; scene.add(selRing);
    // 選んだマス: 白い六角の縁＋浮かぶひし形（M01）
    const selHex = new T.Group(); selHex.visible = false; scene.add(selHex);
    selHex.add(new T.Mesh(new T.RingGeometry(19.6, 23.2, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2).translate(0, 0.9, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })));
    const selGem = new T.Mesh(new T.OctahedronGeometry(3.4, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })); selGem.scale.set(1, 1.5, 1); selHex.add(selGem);
    function slotPos(k) {
      const c = cells.get(K(k.q, k.r)), [x, z] = W3(k.q, k.r), same = KOMA.filter((o) => o.q === k.q && o.r === k.r), i = same.indexOf(k);
      const base = c.kind === 'fort' ? [-7, 9, -8] : c.kind === 'toride' ? [6, 7.6, -6] : [0, 0, 0], off = [[0, 0], [10, 5], [-10, 5], [0, -11]][i % 4];
      return new T.Vector3(x + base[0] + off[0], base[1], z + base[2] + off[1]);
    }
    KOMA.forEach((k, i) => { k.ph = i * 1.3; k.g = komaMesh(k); scene.add(k.g); k.to = slotPos(k); k.cur = k.to.clone(); k.yaw = Math.atan2(-k.to.x, -k.to.z);
      k.tag = { name: k.name, v: new T.Vector3(), cls: 'km' + (k.me ? ' me' : ''), sty: k.hit ? '#4A5373' : TEAM[k.t][0] }; tagPts.push(k.tag); });
    function remesh(k) { scene.remove(k.g); k.g = komaMesh(k); k.g.visible = !!KOMA_ON; scene.add(k.g); k.tag.sty = k.hit ? '#4A5373' : TEAM[k.t][0]; }
    function komaTick(t, now) {
      KOMA.forEach((k) => {
        let p = k.to;
        if (k.anim) { const f = Math.min(1, (now - k.anim.s) / 480), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
          p = k.anim.from.clone().lerp(k.to, e); p.y += Math.sin(Math.PI * f) * 14; if (f >= 1) k.anim = null; }
        k.cur.copy(p); k.g.position.copy(p);
        if (sel === k) k.g.position.y += 1.6 + Math.sin(t * 4) * 1.2;
        const ud = k.g.userData; if (k.yc === undefined) k.yc = k.yaw; let dy = k.yaw - k.yc; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); k.yc += dy * 0.15;
        ud.body.rotation.y = k.yc;
        ud.halos.forEach((h, i) => { const s = h.userData.s * (1 + 0.12 * Math.sin(t * 2.6 + k.ph + i)); h.scale.set(s, s, 1); });
        k.tag.v.set(p.x, p.y + 36, p.z);
      });
      if (sel) selRing.position.set(sel.cur.x, sel.cur.y + 0.4, sel.cur.z);
    }
    function mark(list, v) {
      cells.forEach((c) => { OWN_D[((c.r + 16) * 32 + (c.q + 16)) * 4 + 2] = c.kind === 'rock' ? 1 : 0; });
      list.forEach(([q, r]) => { OWN_D[((r + 16) * 32 + (q + 16)) * 4 + 2] = v; }); ownTex.needsUpdate = true;
    }

    const nbrs = (q, r, f) => DIRS.map(([dq, dr]) => cells.get(K(q + dq, r + dr))).filter((n) => n && f(n));
    let sel = null, selC = null, moveSet = new Set();
    const TG = { 0: 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z', 3: 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z', 4: 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z' };
    const PIXI = { gyorin: 'M3 0h1v1H3zM2 1h3v1H2zM1 2h2v1H1zM4 2h2v1H4zM3 3h1v1H3zM2 4h3v1H2zM1 5h2v1H1zM4 5h2v1H4z', tsuru: 'M0 1h1v1H0zM6 1h1v1H6zM1 2h1v1H1zM5 2h1v1H5zM2 3h3v1H2zM3 4h1v2H3z', hasami: 'M0 1h1v5H0zM1 2h1v3H1zM6 1h1v5H6zM5 2h1v3H5zM2 3h3v1H2z', iso: 'M1 1h2v1H1zM0 2h1v3H0zM1 5h2v1H1zM4 1h2v1H4zM6 2h1v3H6zM4 5h2v1H4z', shield: 'M0 0h7v4H0zM1 4h5v1H1zM2 5h3v1H2zM3 6h1v1H3z', tower: 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM6 0h1v1H6zM0 1h7v1H0zM1 2h5v5H1z', buff: 'M3 0h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM2 2h3v3H2zM3 5h1v2H3z', pawn: 'M3 0h1v1H3zM2 1h3v2H2zM3 3h1v2H3zM1 5h5v2H1z' };
    const EYE = 'M2 1h3v1H2zM1 2h1v1H1zM5 2h1v1H5zM0 3h1v1H0zM6 3h1v1H6zM1 4h1v1H1zM5 4h1v1H5zM2 5h3v1H2zM3 3h1v1H3zM1 6h1v1H1zM3 6h1v1H3zM5 6h1v1H5z';
    const LEFT_CH = 5;
    const isoSet = (() => { const out = new Set(); [[0, -2, 1], [3, 3, -1]].forEach(([t, hq, hr]) => { const seen = new Set([K(hq, hr)]), qu = [cells.get(K(hq, hr))];
      while (qu.length) { const c = qu.pop(); nbrs(c.q, c.r, (n) => n.own === t && !seen.has(K(n.q, n.r))).forEach((n) => { seen.add(K(n.q, n.r)); qu.push(n); }); }
      cells.forEach((c) => { if (c.own === t && !seen.has(K(c.q, c.r))) out.add(K(c.q, c.r)); }); }); return out; })();
    const fxOf = (c) => {
      const E = c.own, ns = DIRS.map(([dq, dr]) => cells.get(K(c.q + dq, c.r + dr)) || null), mine = (n) => n && n.own === 0 && n.kind !== 'boss';
      const myN = ns.filter(mine).length, tsuru = myN >= 4, hasami = !tsuru && [0, 1, 2].some((i) => mine(ns[i]) && mine(ns[i + 3])), iso = isoSet.has(K(c.q, c.r));
      const atk = [], tm = [];
      if (tsuru) atk.push(['鶴翼', 10, 'tsuru']); else if (hasami) atk.push(['挟撃', 10, 'hasami']);
      if (iso) atk.push(['孤立', 10, 'iso']);
      const dn = tsuru || iso ? 0 : ns.filter((n) => n && n.own === E).length;
      if (dn) tm.push(['守る側の支援', Math.min(10, dn * 2), 'shield']);
      // 光らせるマス（§13-5）: 鶴翼 = 隣の自軍すべて／挟撃 = 向かい合う 2 つ／魚鱗 = 隣とその後ろ／守る側の支援 = 隣の守るチームのマス
      const lit = [], seen = new Set(), add = (n, kind, to) => { if (n && !seen.has(n)) { seen.add(n); lit.push({ n, kind, to }); } };
      if (tsuru) ns.forEach((n) => { if (mine(n)) add(n, 'tsuru', c); });
      else if (hasami) [0, 1, 2].forEach((i) => { if (mine(ns[i]) && mine(ns[i + 3])) { add(ns[i], 'hasami', c); add(ns[i + 3], 'hasami', c); } });
      let gy = false;
      DIRS.forEach(([dq, dr], i) => { const n2 = cells.get(K(c.q + 2 * dq, c.r + 2 * dr)); if (mine(ns[i]) && mine(n2)) { gy = true; add(ns[i], 'gyorin', c); add(n2, 'gyorin', ns[i]); } });
      if (gy) tm.push(['魚鱗', -4, 'gyorin']);
      if (!iso && !tsuru) ns.forEach((n) => { if (n && n.own === E) add(n, 'shield', c); });
      const mult = 1 + Math.min(50, atk.reduce((s, a) => s + a[1], 0)) / 100;
      const def = c.kind === 'toride' ? Math.round(c.def * 1.2) : c.def;
      return { atk, tm, mult, def, need: Math.floor(def / mult * 10 + 1e-6) / 10 + 0.1, iso, lit };
    };
    const mc = TEAM[0][0];
    const tg = (t, i, good, team) => good ? { t, i: PIXI[i] || PIXI.buff, c: mc, bd: '#8E2238', bg: '#1E0E22' } : { t, i: PIXI[i] || PIXI.buff, c: team != null ? TEAM[team][0] : '#FFB4C0', bd: team != null ? TEAM[team][2] : '#6E1430', bg: '#0A1328' };
    const cost = '';
    function sheetOf(c) {
      const base = { g: 'M0 0h5v5H0z', c: '#3C6FA8', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], condK: '', cond: '', condC: '#E8EEFF', can: false, href: 'M02_brief.dc.html', btn: '', btnSub: '', sup: false, why: '', act: '', alt: false, altTxt: '', altSub: '', altHref: '' };
      const s = Object.assign({}, base);
      if (c.kind === 'rock') return Object.assign(s, { title: '岩礁', g: 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v3H0z', c: '#8A96BC', condK: '', cond: '島 · 隣の数に入らない', why: '通れない・挑戦できない' });
      if (c.kind === 'boss') {
        const all = DIRS.every(([dq, dr]) => { const n = cells.get(K(c.q + dq, c.r + dr)); return !n || n.kind === 'rock' || n.own === 0; });
        return Object.assign(s, { title: 'ダイオウイカ', g: EYE, c: '#B8F6FF', numK: 'ゲージ', num: '2,140', numSub: '/ 2,500', numC: '#FF7A8C',
          tags: [tg('占領で 占領した子の 1 日の挑戦 +1', 'buff', true)], condK: '状態', cond: all ? 'ABYSSからの使者 · 包囲中 · 撃破したチームが占領（5 マス分）' : 'ABYSSからの使者 · 隣 6 マスがすべて自軍のとき挑戦できる', condC: '#C8D2F0',
          can: all, href: 'M05_boss_entry.dc.html', btn: 'ボス戦', btnSub: '', why: all ? '' : 'まだ包囲していない' });
      }
      if (c.own < 0) return Object.assign(s, { title: '中立のマス', condK: '条件', cond: '正解 6 問以上（正答率 60%）· スコアがそのまま守りに', can: !!c.ch, btn: '占領', btnSub: cost, why: c.ch ? '' : 'まだ隣に自軍のマスがない' });
      const tn = TN[c.own] || '', t = TEAM[c.own][0];
      if (c.own === 0) {
        if (c.kind === 'hq') return Object.assign(s, { title: '紅潮丸 の本陣', g: TG[0], c: t, why: '奪えない · 隣のマスに挑戦できる' });
        if (c.kind === 'fort') return Object.assign(s, { title: '自軍のマス · 要塞', g: TG[0], c: t, numK: '守り', num: String(c.def), tags: [tg('要塞 · 取られない', 'tower', true)], condK: '', cond: '', why: '要塞は補強できない' });
        return Object.assign(s, { title: '自軍のマス' + (c.kind === 'toride' ? ' · 砦' : ''), g: TG[0], c: t, numK: '守り', num: String(c.kind === 'toride' ? Math.round(c.def * 1.2) : c.def), numSub: c.kind === 'toride' ? '（' + c.def + '）' : '',
          tags: (isoSet.has(K(c.q, c.r)) ? [tg('孤立', 'iso', false)] : []).concat(c.kind === 'toride' ? [tg('砦 守り +20%', 'tower', true)] : []),
          condK: '補強', cond: 'スコア ' + c.def + ' を超えれば守りを書き換え · 低ければそのまま', can: true, btn: '補強', btnSub: cost });
      }
      if (c.kind === 'hq' || c.kind === 'hq2') return Object.assign(s, { title: tn + ' の本陣', g: TG[c.own], c: t, why: '奪えない' });
      const f = fxOf(c), no = f.need > 1000;
      const tags = f.atk.map((a) => tg(a[0] + ' +' + a[1] + '%', a[2], true)).concat(f.tm.map((x) => x[1] < 0 ? tg(x[0] + ' ' + x[1] + ' 秒', x[2], true) : tg(x[0] + ' +' + x[1] + ' 秒', x[2], false, c.own)));
      if (c.kind === 'toride') tags.push(tg('砦 守り +20%', 'tower', false, c.own));
      return Object.assign(s, { title: tn + ' のマス', g: TG[c.own], c: t, numK: '守り', num: String(f.def), numSub: c.kind === 'toride' ? '（' + c.def + '）' : '', tags,
        condK: '条件', cond: '正解 6 問以上 · スコア ' + (no ? '満点でも届かない' : f.need.toFixed(1) + ' 以上') + (f.mult > 1 ? '（×' + f.mult.toFixed(2) + '）' : ''), condC: no ? '#FFB4C0' : '#E8EEFF',
        can: !!c.ch && !no, btn: '攻撃', btnSub: cost, sup: !!c.ch && !no, why: no ? '満点でも守りに届かない' : c.ch ? '' : '隣に自軍のマスがない' });
    }
    const push = (s) => OPT.ui(s ? Object.assign({ hasTags: s.tags.length > 0, no: !s.can && !s.act, cols: s.sup || s.alt ? 2 : 1 }, s) : null);
    // ---------- 陣形の効果の見せ方（§13-5）: 光るマス・白い 7×7 のドット絵の矢印・印・札（矢印と札はドットにせず上に重ねて描く）
    const ov = new T.Scene(); let fxObjs = [];
    const PIXR = { tsuru: ['X.....X', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], hasami: ['X.....X', 'XX...XX', 'XXX.XXX', 'XX...XX', 'X.....X'], gyorin: ['...X...', '..XXX..', '.XX.XX.', '...X...', '..XXX..', '.XX.XX.'],
      iso: ['.XX.XX.', 'X.....X', '.......', 'X.....X', '.XX.XX.'], shield: ['XXXXXXX', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], tower: ['X.X.X.X', 'XXXXXXX', '.XXXXX.', '.XXXXX.', '.XXXXX.', 'XXXXXXX'],
      mark: ['...X...', '..XXX..', '.XX.XX.', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], bolt: ['...XX..', '..XX...', '.XXXXX.', '...XX..', '..XX...', '.XX....'], dot: ['.......', '..XXX..', '..XXX..', '..XXX..'] };
    const TEXC = new Map();
    const ctex = (key, w, h, paint) => { let t = TEXC.get(key); if (t) return t; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); paint(x, w, h); t = new T.CanvasTexture(cv); t.minFilter = T.LinearFilter; t.generateMipmaps = false; TEXC.set(key, t); return t; };
    const pixDraw = (x, rows, ox, oy, px, col) => { x.fillStyle = col; rows.forEach((r, yy) => { for (let xx = 0; xx < r.length; xx++) if (r[xx] === 'X') x.fillRect(ox + xx * px, oy + yy * px, px, px); }); };
    const iconTex = (kind, col) => ctex('i' + kind + col, 64, 64, (x) => { x.fillStyle = 'rgba(2,5,14,.88)'; x.fillRect(4, 4, 56, 56); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(5.5, 5.5, 53, 53); const rows = PIXR[kind]; pixDraw(x, rows, 32 - 3.5 * 6, 32 - rows.length * 3, 6, col); });
    const tagTex = (str, col, kind) => ctex('t' + col + str, 512, 64, (x, w, h) => { x.font = '34px DotGothic16, "Hiragino Sans", sans-serif'; const tw = Math.min(w - 90, x.measureText(str).width), bw = tw + 76, x0 = (w - bw) / 2, rows = PIXR[kind] || PIXR.dot; x.fillStyle = 'rgba(2,5,14,.9)'; x.fillRect(x0, 6, bw, h - 12); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(x0 + 1.5, 7.5, bw - 3, h - 15); pixDraw(x, rows, x0 + 12, h / 2 - rows.length * 2.5, 5, col); x.fillStyle = col; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(str, x0 + 58, h / 2 + 2, w - 90); });
    const chevGeo = (() => { const rows = ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX', '..XXX..', '..XXX..', '..XXX..'], sz = 2.2, v = []; rows.forEach((r, yy) => { for (let xx = 0; xx < 7; xx++) if (r[xx] === 'X') { const x0 = (xx - 3.5) * sz, x1 = x0 + sz, z1 = (3.5 - yy) * sz, z0 = z1 - sz; v.push(x0, 0, z0, x1, 0, z0, x1, 0, z1, x0, 0, z0, x1, 0, z1, x0, 0, z1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); return g; })();
    const chevM = new T.MeshBasicMaterial({ color: '#FFFFFF', side: T.DoubleSide, depthTest: false, depthWrite: false, fog: false });
    const fillGeo = new T.CircleGeometry(21.2, 6, Math.PI / 2).rotateX(-Math.PI / 2), colGeo = new T.CylinderGeometry(22.6, 20.8, 1, 6, 1, true).translate(0, 0.5, 0), ringGeo = new T.RingGeometry(19.8, 22.4, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
    const FXC = { tsuru: '#FFD84A', hasami: '#FF9A3D', gyorin: '#FFFFFF', iso: '#B8C4E8' };
    const tintH = (a, b, f) => { const A = new T.Color(a), B2 = new T.Color(b); return '#' + A.lerp(B2, f).getHexString(); };
    function clearFx() { fxObjs.forEach((o) => { if (o.parent) o.parent.remove(o); if (o.material) o.material.dispose(); }); fxObjs = []; }
    function spr(tex, x, y, z, w, h) { const m = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(w, h, 1); ov.add(m); fxObjs.push(m); }
    function addTo(par, o) { par.add(o); fxObjs.push(o); return o; }
    function showFx(c) {
      clearFx();
      if (!(c.own > 0) || c.kind === 'hq' || c.kind === 'hq2' || c.kind === 'fort') return;
      const f = fxOf(c), [x, z] = W3(c.q, c.r);
      f.lit.forEach(({ n, kind, to }) => {
        const [nx, nz] = W3(n.q, n.r), [tx, tz] = W3(to.q, to.r), col = TEAM[n.own][0];
        const fm = addTo(scene, new T.Mesh(fillGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42, depthWrite: false })));
        fm.position.set(nx, 0.5, nz); fm.renderOrder = 3;
        const cm = addTo(scene, new T.Mesh(colGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false })));
        cm.position.set(nx, 0.6, nz); cm.scale.set(1, 16, 1); cm.renderOrder = 4;
        const rm = addTo(scene, new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: tintH(col, '#FFFFFF', 0.45) })));
        rm.position.set(nx, 0.7, nz);
        const ar = addTo(ov, new T.Mesh(chevGeo, chevM)); ar.position.set((nx + tx) / 2, 13, (nz + tz) / 2); ar.rotation.y = Math.atan2(tx - nx, tz - nz); ar.renderOrder = 6;
        spr(iconTex(kind, col), nx, 21, nz, 8, 8);
      });
      const tags = f.atk.map((a) => [a[0] + ' +' + a[1] + '%', a[2], a[2] === 'iso' ? FXC.iso : TEAM[0][0]])
        .concat(f.tm.map((t) => [t[0] + (t[1] < 0 ? ' ' : ' +') + t[1] + ' 秒', t[2], t[1] < 0 ? TEAM[0][0] : TEAM[c.own][0]]))
        .concat(c.kind === 'toride' ? [['砦 +20%', 'tower', TEAM[c.own][0]]] : []);
      tags.forEach(([str, kind, col], i) => spr(tagTex(str, col, kind), x, 34 + i * 8.4, z, 60, 7.5));
    }
    // 孤立したマス（本陣とつながっていない）には盤面に「Help!」の札（12-13 先生）
    isoSet.forEach((key) => { const c = cells.get(key), [x, z] = W3(c.q, c.r), col = TEAM[c.own][0];
      const m = new T.Sprite(new T.SpriteMaterial({ map: ctex('help' + col, 160, 64, (g, w, h) => { g.fillStyle = 'rgba(2,5,14,.9)'; g.fillRect(4, 6, w - 8, h - 12); g.strokeStyle = col; g.lineWidth = 3; g.strokeRect(5.5, 7.5, w - 11, h - 15); g.font = '34px DotGothic16, sans-serif'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Help!', w / 2, h / 2 + 2); }), transparent: true, depthTest: false, depthWrite: false, fog: false }));
      m.position.set(x, 26, z); m.scale.set(19, 7.6, 1); ov.add(m); });
    function select(k, note = '') {
      clearFx();
      sel = k; selC = null; selHex.visible = false; moveSet.clear(); selRing.visible = !!k; mark([], 0);
      if (!k) { push(null); return; }
      const me = KOMA[0], b = { g: PIXI.pawn, c: '#C6CEDF', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], condK: '', condC: '#E8EEFF', can: false, href: 'I03_ikki_entry.dc.html', btnSub: '', sup: false, why: '', act: '', alt: false, altTxt: '', altSub: '', altHref: '' };
      if (k.me) push(Object.assign(b, { title: 'あなたのコマ', c: '#00E5FF', numK: '表', num: String(me.p), numSub: '%', condK: 'コマ', cond: (note || 'マスかボスに 1 回挑戦するごとに隣の自軍のマスへ 1 つ（あと ' + LEFT.move + '）· コマのマスは守り +10%'), act: LEFT.move ? 'move' : '', btn: 'コマを動かす', btnSub: 'あと ' + LEFT.move, why: LEFT.move ? '' : '動かせる数 0（マスかボスに挑戦すると増える）' }));
      else if (k.t === me.t) push(Object.assign(b, { title: k.name + ' の影', c: TEAM[k.t][0], numK: '表', num: String(k.p), numSub: '%', condK: '模擬戦', cond: '同じチーム · 勝っても負けても盤面は変わらない', can: true, btn: '模擬戦をする', btnSub: '模擬戦 残り ' + LEFT.spar }));
      else if (k.hit) push(Object.assign(b, { title: k.name + ' の影', c: '#6E7896', numK: '表', num: String(k.p), numSub: '%', condK: '一騎打ち', cond: TN[k.t] + ' の子', why: '今日はもう挑まれた（あす 5:00 から）' }));
      else {
        const cand = nbrs(k.q, k.r, (n) => n.own === k.t && !['hq', 'hq2', 'fort', 'boss', 'rock'].includes(n.kind));
        mark([[k.q, k.r], ...cand.map((n) => [n.q, n.r])], 3);
        const top = k.t === TOP_TEAM;
        push(Object.assign(b, { title: k.name + ' の影', c: TEAM[k.t][0], numK: '表', num: String(top ? k.p - 10 : k.p), numSub: '%', tags: top ? [tg('トップのチーム −10', 'buff', false, k.t)] : [],
          condK: '一騎打ち', cond: 'あなた 82% · 勝てば このマス＋隣の' + TN[k.t] + 'のマス 1 つ（黄の点線）', can: true, btn: '一騎打ちを申し込む', btnSub: '今日 1 回 · 問題なし' }));
      }
    }
    function selectCell(c) {
      sel = null; selRing.visible = false; moveSet.clear(); mark([], 0); selC = c;
      const [x, z] = W3(c.q, c.r); selHex.position.set(x, 0, z); selHex.visible = true;
      showFx(c);
      push(sheetOf(c));
    }
    function startMove() {
      const me = KOMA[0], ns = nbrs(me.q, me.r, (n) => n.own === me.t && n.kind !== 'hq' && n.kind !== 'hq2');
      moveSet = new Set(ns.map((n) => K(n.q, n.r))); mark(ns.map((n) => [n.q, n.r]), 2); clearFx();
      push({ title: 'コマを動かす', g: PIXI.pawn, c: '#3DF29A', numK: 'あと', num: String(LEFT.move), numSub: '', numC: '#3DF29A', tags: [], condK: '', cond: '隣の自軍のマス（緑の点線）をタップ · 本陣には置けない', condC: '#E8EEFF', can: false, act: 'cancel', btn: 'やめる', btnSub: 'コマはいまのマスのまま', href: '', sup: false, why: '', alt: false, altTxt: '', altSub: '', altHref: '' });
    }
    function moveMe(c) {
      const me = KOMA[0], [ax, az] = W3(me.q, me.r), [bx, bz] = W3(c.q, c.r); me.yaw = Math.atan2(bx - ax, bz - az); me.q = c.q; me.r = c.r; LEFT.move--;
      KOMA.forEach((k) => { const to = slotPos(k); if (!to.equals(k.to)) { k.anim = { from: k.cur.clone(), s: performance.now() }; k.to = to; } });
      select(me, '動かした · コマのマスは守り +10%');
    }
    function hexAt(x, z) {
      const r = z / 37.5, q = x / 43.30127 - r / 2, s = -q - r; let rq = Math.round(q), rr = Math.round(r); const rs = Math.round(s);
      const dq = Math.abs(rq - q), dr = Math.abs(rr - r), ds = Math.abs(rs - s);
      if (dq > dr && dq > ds) rq = -rr - rs; else if (dr > ds) rr = -rq - rs;
      return cells.get(K(rq, rr));
    }
    const RC = new T.Raycaster(), NDC = new T.Vector2(), SEA = new T.Plane(new T.Vector3(0, 1, 0), 0);
    function tapAt(e) {
      const rr = renderer.domElement.getBoundingClientRect(); NDC.set((e.clientX - rr.left) / rr.width * 2 - 1, -((e.clientY - rr.top) / rr.height) * 2 + 1);
      applyCam(); camera.updateMatrixWorld(); RC.setFromCamera(NDC, camera);
      const pt = new T.Vector3(), c = RC.ray.intersectPlane(SEA, pt) ? hexAt(pt.x, pt.z) : null;
      if (OPT.item) { if (!iDone && c && c.ch) iPickCell(c); return; }
      if (moveSet.size && c && moveSet.has(K(c.q, c.r))) { moveMe(c); return; }
      const hit = RC.intersectObjects(KOMA.map((k) => k.hm), false)[0];
      if (hit) { select(hit.object.userData.k); return; }
      if (!c) { select(null); return; }
      if (selC === c) { select(null); return; }
      selectCell(c);
    }

    // ---------- 低い解像度で描いて、輪郭と色をそろえて拡大する
    let rt = null, PX = 1.5, QUANT = 1, LABEL = 0, CW = 1, CH = 1;   // 名前札は基本すべてなし（12-12 19:41 先生）
    const post = new T.ShaderMaterial({
      uniforms: { tC: { value: null }, tD: { value: null }, res: { value: new T.Vector2() }, nf: { value: new T.Vector2(10, 6000) }, pal: { value: PAL.map((h) => new T.Color(h)) }, q: { value: 1 }, ol: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D tC, tD; uniform vec2 res, nf; uniform vec3 pal[64]; uniform float q, ol;
      float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2. - 1.; return 2.*nf.x*nf.y / (nf.y + nf.x - z*(nf.y - nf.x)); }
      float bay(vec2 p){ int x = int(mod(p.x,4.)), y = int(mod(p.y,4.)); int i = x + y*4; float m[16];
        m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
        float v = 0.; for (int k = 0; k < 16; k++) if (k == i) v = m[k]; return v/16.; }
      void main(){ vec2 px = floor(vUv*res), uv = (px + .5)/res; vec3 c = texture2D(tC, uv).rgb;
        if (ol > .5) { float d0 = lin(uv), th = max(1.4, d0*.022); vec2 e = 1./res; float far = 0.;
          far = max(far, lin(uv+vec2(e.x,0.)) - d0); far = max(far, lin(uv-vec2(e.x,0.)) - d0); far = max(far, lin(uv+vec2(0.,e.y)) - d0); far = max(far, lin(uv-vec2(0.,e.y)) - d0);
          if (far > th && d0 < 3000.) c = mix(c, vec3(.008,.02,.059), .88); }
        if (q > .5) { c += (bay(px) - .47) * .016; float best = 1e9; vec3 bc = c;
          for (int i = 0; i < 64; i++) { vec3 d = c - pal[i]; float e = dot(d*d, vec3(.35,.5,.15)); if (e < best) { best = e; bc = pal[i]; } } c = bc; }
        gl_FragColor = vec4(c, 1.); }` });
    const pScene = new T.Scene(), pCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); pScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), post));
    function makeRT() {
      if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
      const dpr = renderer.getPixelRatio(), blk = PX === 1 ? 1 : Math.max(2, Math.round(PX * dpr)), w = Math.max(60, Math.round(CW * dpr / blk)), h = Math.max(60, Math.round(CH * dpr / blk));
      rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
      rt.depthTexture = new T.DepthTexture(w, h); rt.depthTexture.type = T.UnsignedIntType;
      post.uniforms.tC.value = rt.texture; post.uniforms.tD.value = rt.depthTexture; post.uniforms.res.value.set(w, h);
    }
    const cam = { tx: -14, tz: 8, az: 0, el: 50, d: 470 };
    function applyCam() { const e = cam.el * Math.PI / 180, a = cam.az * Math.PI / 180;
      camera.position.set(cam.tx + Math.sin(a) * Math.cos(e) * cam.d, Math.sin(e) * cam.d, cam.tz + Math.cos(a) * Math.cos(e) * cam.d); camera.lookAt(cam.tx, 0, cam.tz); }
    function resize() { const r = stage.getBoundingClientRect(); CW = Math.max(1, r.width); CH = Math.max(1, r.height); renderer.setSize(CW, CH, false); camera.aspect = CW / CH; camera.updateProjectionMatrix(); makeRT(); }
    function labels() {}
    let last = 0, t0 = performance.now(), alive = true, raf = 0;
    function frame(now) {
      if (!alive) return; raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < 33) return; last = now;
      const t = (now - t0) / 1000; U.uT.value = t;
      BC.tick(t, 0.033);
      beams.forEach((m) => { m.rotation.y = t * 0.7; });
      komaTick(t, now);
      if (selHex.visible) selGem.position.y = 17 + Math.sin(t * 3) * 1.6;
      applyCam();
      if (PX === 1 && !QUANT) { renderer.setRenderTarget(null); renderer.render(scene, camera); }
      else { renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); post.uniforms.q.value = QUANT; post.uniforms.ol.value = PX === 1 ? 0 : 1; renderer.render(pScene, pCam); }
      renderer.autoClear = false; renderer.render(ov, camera); renderer.autoClear = true;
      labels();
    }
    // ---------- 操作
    const clampCam = () => { cam.el = Math.max(22, Math.min(88, cam.el)); cam.d = Math.max(220, Math.min(1500, cam.d)); };
    let tw = null; const fly = (to) => { const from = { ...cam }, s = performance.now(); cancelAnimationFrame(tw);
      const step = (n) => { const f = Math.min(1, (n - s) / 320), e = 1 - Math.pow(1 - f, 3); for (const k in to) cam[k] = from[k] + (to[k] - from[k]) * e; clampCam(); if (f < 1) tw = requestAnimationFrame(step); }; tw = requestAnimationFrame(step); };
    // ドラッグ = 動かす（✥ で「回す」に切り替え）／2 本指 = つまんで拡大・ひねって回す・そろえて動かす／右ドラッグ・Shift = 回す（play_sea/world.js と同じ）
    const ptr = new Map(); let pinch = null, btn = 0, dragMode = 'pan';
    let down = null;
    renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());
    const pinchOf = () => { const [p1, p2] = [...ptr.values()]; return { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), ang: Math.atan2(p2[1] - p1[1], p2[0] - p1[0]), mx: (p1[0] + p2[0]) / 2, my: (p1[1] + p2[1]) / 2 }; };
    const panBy = (dx, dy) => { const a = cam.az * Math.PI / 180, k = cam.d / 900; cam.tx -= (Math.cos(a) * dx - Math.sin(a) * dy * 1.2) * k; cam.tz -= (-Math.sin(a) * dx - Math.cos(a) * dy * 1.2) * k; };
    renderer.domElement.addEventListener('pointerdown', (e) => { cancelAnimationFrame(tw); try { renderer.domElement.setPointerCapture(e.pointerId); } catch (er) { } ptr.set(e.pointerId, [e.clientX, e.clientY]); btn = e.button; down = ptr.size === 1 ? [e.clientX, e.clientY, performance.now()] : null; pinch = ptr.size === 2 ? pinchOf() : null; });
    renderer.domElement.addEventListener('pointermove', (e) => { if (!ptr.has(e.pointerId)) return; const [px, py] = ptr.get(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptr.size === 1) { const dx = e.clientX - px, dy = e.clientY - py;
        if (dragMode === 'rotate' || btn === 2 || e.shiftKey) { cam.az += dx * 0.35; cam.el += dy * 0.25; } else panBy(dx, dy); }
      else if (ptr.size === 2 && pinch) { const n = pinchOf(); if (n.d > 8 && pinch.d > 8) cam.d *= pinch.d / n.d;
        let da = n.ang - pinch.ang; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2; cam.az += da * 180 / Math.PI;
        panBy(n.mx - pinch.mx, n.my - pinch.my); pinch = n; }
      clampCam(); });
    const up = (e) => { if (down && e.type === 'pointerup' && ptr.size === 1 && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 500) tapAt(e); down = null; ptr.delete(e.pointerId); pinch = ptr.size === 2 ? pinchOf() : null; };
    renderer.domElement.addEventListener('pointerup', up); renderer.domElement.addEventListener('pointercancel', up);
    renderer.domElement.addEventListener('wheel', (e) => { e.preventDefault(); cam.d *= Math.exp(e.deltaY * 0.001); clampCam(); }, { passive: false });

    const setBd = (v) => { U.uBd.value = v; boomMesh.visible = v === 1; ropeMesh.visible = v === 2; }; setBd(4);
    const ro = new ResizeObserver(resize); ro.observe(stage);
    resize(); applyCam(); raf = requestAnimationFrame(frame);
    // ---------- アイテムを使う（M13）
    const INAME = {"torpedo": "魚雷", "mine": "機雷", "fortress": "要塞化", "toride": "砦化", "bombard": "艦砲射撃", "resortie": "再出撃"}[OPT.item], HOW = {"torpedo": "自軍のマスの隣にある敵のマスを 1 つ選び、そのマスの守備スコアを 30% 下げます。挑戦回数は使いません。要塞化したマスには使えません。", "mine": "自軍のマスを 1 つ選んで置きます。次にそのマスに挑戦した敵は攻撃スコアが 20% 下がります。機雷はそこで消えます。ほかのチームには見えません。マスを取られたときも消えます。", "fortress": "自軍のマスを 1 つ選びます。48 時間、そのマスは攻撃でも包囲でも取られません。ボスによる守備スコアの削りは受けます。本陣とボスのマスには使えません。", "toride": "自軍のマスを 1 つ選びます。24 時間、そのマスの守備スコアが 20% 上がり、隣の自軍のマスの守備スコアも 5% 上がります（5% は重なりません）。マスを取られると終わります。", "bombard": "盤面のどこでも 1 マスを選びます。そのマスと隣の 6 マスが中立に戻ります。自軍のマスも中立になり、要塞化も解けます。本陣とボスのマスは変わりません。", "resortie": "一度挑戦したマスを 1 つ選び、もう 1 回挑戦できます。ボスのマスには使えません。"};
    let iPick = null, iDone = false, iDoneTxt = '', iHold = OPT.item === 'torpedo' ? 2 : 1;
    const r1 = (v) => Math.round(v * 10) / 10;
    const cname = (c) => (c.own < 0 ? '中立のマス' : (TN[c.own] || '') + ' のマス' + (c.own === 0 ? '（自軍）' : '')) + (c.own >= 0 && !['hq', 'hq2'].includes(c.kind) ? ' · 守備スコア ' + c.def : '');
    const rangeOf = (c) => [c, ...nbrs(c.q, c.r, () => true)].filter((n) => !['hq', 'hq2', 'boss', 'rock'].includes(n.kind));
    const setG = (c, v) => { OWN_D[((c.r + 16) * 32 + (c.q + 16)) * 4 + 1] = v; };
    function iSheet() {
      const IT = OPT.item, c = iPick;
      let prev = '';
      if (c && IT === 'torpedo') prev = '守備スコア ' + c.def + ' → ' + r1(c.def * 0.7);
      else if (c && IT === 'mine') prev = '次にこのマスに挑戦した敵の攻撃スコアが 20% 下がります';
      else if (c && IT === 'fortress') prev = '12/29 9:20 まで取られません';
      else if (c && IT === 'toride') prev = '守備スコア ' + c.def + ' → ' + Math.round(c.def * 1.2) + '（12/28 9:20 まで）';
      else if (c && IT === 'bombard') { const rg = rangeOf(c), me = rg.filter((n) => n.own === 0).length, foe = rg.filter((n) => n.own > 0).length; prev = '敵 ' + foe + ' マス・自軍 ' + me + ' マス・中立 ' + (rg.length - me - foe) + ' マスが中立になります'; }
      const ready = !!c && !iDone, re = IT === 'resortie';
      OPT.ui({ name: INAME, n: '×' + iHold, how: HOW[IT], hasPick: !!c && !iDone, noPick: !c && !iDone, pickV: c ? cname(c) : '', hasPrev: !!prev, prevV: prev,
        isDone: iDone, done: iDoneTxt, showUse: !re && !iDone, showGo: re && !!c, showCancel: !iDone, showBack: iDone, cancelTxt: c ? '選び直す' : 'やめる',
        cols: re && !c && !iDone ? 'minmax(0,1fr)' : iDone ? 'minmax(0,1fr)' : 'minmax(0,1fr) minmax(0,1fr)', dis: !ready,
        btnBg: ready ? '#00E5FF' : '#16305E', btnInk: ready ? '#031B24' : '#8A9AC8', btnSh: ready ? '0 0 12px rgba(0,229,255,.5)' : 'none' });
    }
    function iPickCell(c) {
      iPick = c; const [x, z] = W3(c.q, c.r); selHex.position.set(x, 0, z); selHex.visible = true;
      mark(OPT.item === 'bombard' ? rangeOf(c).map((n) => [n.q, n.r]) : [], 3);
      iSheet();
    }
    function iCancel() { iPick = null; selHex.visible = false; mark([], 0); iSheet(); }
    function iUse() {
      const c = iPick, IT = OPT.item; if (!c || iDone) return;
      if (IT === 'torpedo') { const b = c.def; c.def = r1(b * 0.7); iDoneTxt = cname(c).split(' · ')[0] + ' の守備スコアを ' + b + ' から ' + c.def + ' に下げました。'; }
      else if (IT === 'mine') iDoneTxt = '機雷を置きました。ほかのチームには見えません。';
      else if (IT === 'fortress') iDoneTxt = '要塞化しました。12/29 9:20 まで取られません。';
      else if (IT === 'toride') iDoneTxt = '砦化しました。12/28 9:20 まで守備スコアが 20% 上がります。';
      else if (IT === 'bombard') { rangeOf(c).forEach((n) => { n.own = -1; n.def = 0; OWN_D[((n.r + 16) * 32 + (n.q + 16)) * 4] = 0; }); iDoneTxt = '7 マスが中立に戻りました。'; mark([], 0); }
      iDone = true; iHold--; cells.forEach((n) => { n.ch = 0; setG(n, 0); }); ownTex.needsUpdate = true;
      iSheet();
    }
    if (OPT.item) { iSheet();
      // カメラ: 使えるマスの真ん中へ（シートに隠れないよう少し手前）
      const el = [...cells.values()].filter((c) => c.ch); if (el.length && OPT.item !== 'bombard') { let sx = 0, sz = 0; el.forEach((c) => { const [x, z] = W3(c.q, c.r); sx += x; sz += z; }); cam.tx = sx / el.length; cam.tz = sz / el.length + 40; }
      cam.d = OPT.item === 'bombard' ? 640 : 520; }
    // 例のマスを選んでおく（Tweaks）
    { const pick = OPT.ex === 'boss' ? cells.get(K(0, -3)) : null;
      let c = pick;
      if (!c) { const list = [...cells.values()];
        if (OPT.ex === 'enemy') c = cells.get(K(1, 1));
        else if (false) { const e = list.filter((x) => x.ch && x.own > 0 && !x.kind).map((x) => ({ x, n: (() => { const f = fxOf(x); return f.atk.length * 2 + f.tm.length; })() })).sort((a, b) => b.n - a.n || a.x.q - b.x.q)[0]; c = e ? e.x : null; }
        else if (OPT.ex === 'neutral') c = list.filter((x) => x.ch && x.own < 0 && !x.kind).sort((a, b) => a.r - b.r || a.q - b.q)[0];
        else if (OPT.ex === 'own') c = cells.get(K(-1, 2)); }
      if (c) { selectCell(c); const [x, z] = W3(c.q, c.r); cam.tx = x * 0.6 - 14 * 0.4; cam.tz = z * 0.6 + 8 * 0.4 + 30; } }
    return {
      act: (a) => { if (a === 'use') { iUse(); return; } if (a === 'icancel') { iCancel(); return; } if (a === 'move') startMove(); else if (a === 'cancel') select(KOMA[0]); else if (a === 'close') select(null); else if (a === 'me') { const me = KOMA[0]; fly({ tx: me.to.x, tz: me.to.z, d: Math.min(cam.d, 420) }); select(me); } },
      rl: () => fly({ az: cam.az - 60 }), rr: () => fly({ az: cam.az + 60 }), tl: () => fly({ el: cam.el > 70 ? 30 : cam.el > 40 ? 82 : 48 }), zi: () => fly({ d: cam.d * 0.78 }), zo: () => fly({ d: cam.d / 0.78 }),
      dg: () => { dragMode = dragMode === 'pan' ? 'rotate' : 'pan'; return dragMode; },
      dispose: () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); try { renderer.dispose(); } catch (er) { } if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); }
    };
  }
  renderVals() {
    const st = this.state || {};
    if (!this._ref) this._ref = (el) => { this.stage = el; if (el) this.tryBoot(); };
    const raw = st.sh || null;
    const sh = raw ? Object.assign({ hasCond: !!raw.cond, isAct: !!raw.act, hasSub: !!raw.btnSub }, raw) : { tags: [], hasTags: false, hasSub: false, hasCond: false, can: false, isAct: false, no: false, sup: false, cols: 1 };
    const on = st.drag === 'rotate';
    const call = (f) => () => { if (this.api) this.api[f](); };
    const SP = {"torpedo": [{"f": "#02050E", "d": "M5 8h3v1H5zM9 9h10v1H9zM20 10h1v1H20zM21 11h1v1H21zM9 12h1v1H9zM21 12h1v1H21zM6 13h2v1H6zM5 14h1v1H5zM9 14h10v1H9zM5 15h3v1H5z"}, {"f": "#65C4D2", "d": "M2 9h1v1H2zM2 10h1v1H2zM4 10h1v1H4zM12 10h4v1H12zM3 12h1v1H3zM4 13h1v1H4zM2 14h1v1H2z"}, {"f": "#0F1D41", "d": "M5 9h1v1H5zM8 9h1v1H8zM6 10h2v1H6zM20 12h1v1H20zM8 13h8v1H8zM19 13h2v1H19zM8 14h1v1H8z"}, {"f": "#364463", "d": "M6 9h2v1H6zM19 10h1v1H19zM7 11h2v1H7zM11 11h1v1H11zM5 12h2v1H5zM8 12h1v1H8zM6 14h2v1H6z"}, {"f": "#2D3D63", "d": "M8 10h1v1H8zM5 11h2v1H5zM9 11h2v1H9zM12 11h4v1H12zM19 11h2v1H19zM10 12h6v1H10zM19 12h1v1H19z"}, {"f": "#946E89", "d": "M9 10h3v1H9zM16 10h3v1H16zM7 12h1v1H7z"}, {"f": "#833340", "d": "M16 11h3v1H16zM16 12h3v1H16zM16 13h3v1H16z"}], "mine": [{"f": "#02050E", "d": "M11 2h2v1H11zM10 4h1v1H10zM5 5h1v1H5zM18 5h1v1H18zM9 6h1v1H9zM14 6h2v1H14zM19 6h1v1H19zM5 7h1v1H5zM6 8h1v1H6zM17 8h1v1H17zM5 9h1v1H5zM18 9h1v1H18zM5 10h1v1H5zM3 11h2v1H3zM7 11h2v1H7zM15 11h2v1H15zM19 11h2v1H19zM2 12h1v1H2zM9 12h1v1H9zM21 12h1v1H21zM3 13h2v1H3zM7 13h2v1H7zM15 13h2v1H15zM19 13h2v1H19zM5 14h1v1H5zM5 15h1v1H5zM18 15h1v1H18zM6 16h1v1H6zM17 16h1v1H17zM7 17h1v1H7zM16 17h1v1H16zM9 18h1v1H9zM14 18h2v1H14zM5 19h1v1H5zM18 19h1v1H18zM11 21h2v1H11z"}, {"f": "#98A3BA", "d": "M11 3h1v1H11zM10 5h2v1H10zM6 6h1v1H6zM17 6h1v1H17zM8 7h3v1H8zM8 8h3v1H8zM8 9h2v1H8zM7 12h1v1H7z"}, {"f": "#382E56", "d": "M12 3h1v1H12zM11 4h1v1H11zM14 5h1v1H14zM7 7h1v1H7zM16 8h1v1H16zM14 9h1v1H14zM5 12h1v1H5zM5 13h1v1H5zM12 13h1v1H12zM11 14h1v1H11zM11 19h1v1H11z"}, {"f": "#152147", "d": "M12 4h2v1H12zM8 6h1v1H8zM16 7h1v1H16zM16 9h2v1H16zM16 10h3v1H16zM17 11h2v1H17zM17 12h1v1H17zM19 12h1v1H19zM14 13h1v1H14zM18 13h1v1H18zM8 14h2v1H8zM10 15h3v1H10zM7 16h6v1H7zM5 17h1v1H5zM8 17h3v1H8zM4 18h1v1H4zM17 18h1v1H17zM12 19h1v1H12z"}, {"f": "#586587", "d": "M12 5h1v1H12zM5 6h1v1H5zM10 6h3v1H10zM18 6h1v1H18zM11 7h3v1H11zM7 8h1v1H7zM11 8h3v1H11zM6 9h2v1H6zM10 9h4v1H10zM6 10h7v1H6zM6 11h1v1H6zM9 11h2v1H9zM3 12h1v1H3zM15 12h2v1H15zM6 17h1v1H6zM11 17h1v1H11zM18 17h1v1H18zM5 18h1v1H5zM11 20h1v1H11z"}, {"f": "#3B466A", "d": "M13 5h1v1H13zM13 6h1v1H13zM6 7h1v1H6zM14 7h2v1H14zM17 7h1v1H17zM14 8h2v1H14zM15 9h1v1H15zM13 10h3v1H13zM5 11h1v1H5zM11 11h4v1H11zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h4v1H10zM20 12h1v1H20zM6 13h1v1H6zM10 13h2v1H10zM13 13h1v1H13zM6 14h2v1H6zM10 14h1v1H10zM12 14h1v1H12zM6 15h4v1H6zM12 17h1v1H12zM17 17h1v1H17zM11 18h2v1H11zM18 18h1v1H18zM12 20h1v1H12z"}, {"f": "#0F1F44", "d": "M4 6h1v1H4zM18 7h1v1H18zM14 12h1v1H14zM18 12h1v1H18zM9 13h1v1H9zM17 13h1v1H17zM13 14h6v1H13zM13 15h5v1H13zM13 16h4v1H13zM13 17h3v1H13zM6 18h1v1H6zM8 18h1v1H8zM10 18h1v1H10zM13 18h1v1H13zM19 18h1v1H19z"}], "fortress": [{"f": "#F6F2E3", "d": "M7 3h1v1H7zM6 7h1v1H6zM8 7h1v1H8zM10 7h4v1H10zM15 7h1v1H15zM17 7h2v1H17zM7 9h3v1H7zM14 9h3v1H14zM8 10h1v1H8zM15 10h1v1H15zM4 11h4v1H4zM17 11h3v1H17z"}, {"f": "#02050E", "d": "M8 3h1v1H8zM15 3h1v1H15zM9 4h6v1H9zM6 6h1v1H6zM6 8h12v1H6zM6 9h1v1H6zM10 9h4v1H10zM17 9h1v1H17zM3 10h1v1H3zM6 10h1v1H6zM11 10h2v1H11zM16 10h2v1H16zM20 10h1v1H20zM3 11h1v1H3zM9 11h1v1H9zM14 11h1v1H14zM20 11h1v1H20zM9 12h2v1H9zM13 12h2v1H13zM11 13h2v1H11zM3 15h1v1H3zM9 15h6v1H9zM20 15h1v1H20zM3 16h1v1H3zM2 19h1v1H2zM21 19h1v1H21zM2 20h7v1H2zM15 20h7v1H15z"}, {"f": "#B9AF94", "d": "M16 3h1v1H16zM7 4h2v1H7zM15 4h2v1H15zM14 7h1v1H14zM9 10h2v1H9zM13 10h2v1H13zM10 11h1v1H10zM13 11h1v1H13zM4 12h1v1H4zM4 13h1v1H4zM10 13h1v1H10zM13 13h1v1H13zM4 14h1v1H4zM3 17h1v1H3zM9 19h1v1H9zM14 19h1v1H14z"}, {"f": "#798199", "d": "M7 5h1v1H7zM9 5h1v1H9zM8 12h1v1H8zM12 12h1v1H12zM15 12h1v1H15zM5 13h2v1H5zM17 13h2v1H17zM5 14h1v1H5zM8 14h3v1H8zM16 14h2v1H16zM6 16h1v1H6zM8 16h1v1H8zM15 16h3v1H15zM19 16h1v1H19zM4 17h1v1H4zM8 17h1v1H8zM15 17h1v1H15zM17 17h1v1H17zM19 17h2v1H19zM5 19h2v1H5zM8 19h1v1H8zM15 19h4v1H15zM20 19h1v1H20z"}, {"f": "#494E67", "d": "M8 5h1v1H8zM10 5h7v1H10zM5 6h1v1H5zM7 6h2v1H7zM11 6h3v1H11zM16 6h1v1H16zM18 6h2v1H18zM5 7h1v1H5zM4 10h2v1H4zM7 10h1v1H7zM18 10h2v1H18zM8 11h1v1H8zM12 11h1v1H12zM15 11h1v1H15zM3 12h1v1H3zM7 12h1v1H7zM11 12h1v1H11zM17 12h1v1H17zM19 12h1v1H19zM7 13h1v1H7zM9 13h1v1H9zM14 13h1v1H14zM7 14h1v1H7zM13 14h1v1H13zM7 15h1v1H7zM7 16h1v1H7zM11 16h2v1H11zM5 17h1v1H5zM18 17h1v1H18zM12 18h1v1H12zM4 19h1v1H4zM7 19h1v1H7zM11 19h2v1H11zM19 19h1v1H19z"}, {"f": "#6B7696", "d": "M9 6h1v1H9zM14 6h2v1H14zM5 12h2v1H5zM16 12h1v1H16zM18 12h1v1H18zM8 13h1v1H8zM15 13h2v1H15zM19 13h1v1H19zM6 14h1v1H6zM14 14h2v1H14zM18 14h2v1H18zM4 15h3v1H4zM8 15h1v1H8zM15 15h5v1H15zM4 16h1v1H4zM6 17h2v1H6zM16 17h1v1H16zM3 19h1v1H3z"}, {"f": "#302141", "d": "M10 6h1v1H10zM17 6h1v1H17zM7 7h1v1H7zM9 7h1v1H9zM16 7h1v1H16zM11 11h1v1H11zM16 11h1v1H16zM11 14h2v1H11zM5 16h1v1H5zM9 16h2v1H9zM13 16h2v1H13zM18 16h1v1H18zM20 16h1v1H20zM9 17h6v1H9zM2 18h10v1H2zM13 18h8v1H13zM10 19h1v1H10zM13 19h1v1H13zM9 20h6v1H9z"}], "toride": [{"f": "#522929", "d": "M14 3h1v1H14zM13 12h3v1H13zM9 13h1v1H9zM6 14h1v1H6zM8 14h1v1H8zM19 14h1v1H19zM6 15h1v1H6zM8 15h1v1H8zM10 15h1v1H10zM17 15h1v1H17zM19 15h1v1H19zM6 16h1v1H6zM8 16h1v1H8zM17 16h1v1H17zM19 16h1v1H19zM6 17h1v1H6zM8 17h2v1H8zM13 17h2v1H13zM17 17h1v1H17zM19 17h1v1H19zM12 18h2v1H12zM19 18h1v1H19zM6 19h1v1H6zM8 19h1v1H8zM12 19h2v1H12zM17 19h1v1H17zM19 19h1v1H19zM6 20h1v1H6zM8 20h1v1H8zM12 20h2v1H12zM17 20h1v1H17zM19 20h1v1H19z"}, {"f": "#F6D66F", "d": "M14 4h1v1H14zM14 5h1v1H14zM14 6h1v1H14zM14 7h1v1H14zM11 8h1v1H11zM9 9h1v1H9zM3 12h1v1H3zM5 12h1v1H5zM20 12h1v1H20zM3 13h1v1H3zM5 13h2v1H5zM8 13h1v1H8zM12 13h1v1H12zM18 13h3v1H18zM10 14h1v1H10zM12 14h1v1H12zM14 14h1v1H14zM16 14h2v1H16zM3 18h1v1H3zM5 18h4v1H5z"}, {"f": "#FBF6CE", "d": "M15 4h2v1H15zM15 5h4v1H15zM16 6h3v1H16zM18 12h1v1H18zM7 13h1v1H7zM14 13h1v1H14zM16 13h1v1H16zM9 14h1v1H9zM9 16h6v1H9z"}, {"f": "#02050E", "d": "M17 4h1v1H17zM19 5h1v1H19zM15 6h1v1H15zM19 6h1v1H19zM11 7h3v1H11zM10 8h1v1H10zM15 8h1v1H15zM8 9h1v1H8zM16 9h1v1H16zM11 10h1v1H11zM13 10h1v1H13zM15 10h1v1H15zM3 11h1v1H3zM5 11h1v1H5zM9 11h1v1H9zM11 11h1v1H11zM13 11h1v1H13zM15 11h1v1H15zM18 11h1v1H18zM4 12h1v1H4zM6 12h7v1H6zM16 12h1v1H16zM19 12h1v1H19zM2 13h1v1H2zM4 13h1v1H4zM17 13h1v1H17zM21 13h1v1H21zM2 14h1v1H2zM4 14h1v1H4zM11 14h1v1H11zM13 14h1v1H13zM15 14h1v1H15zM21 14h1v1H21zM2 15h1v1H2zM4 15h1v1H4zM11 15h1v1H11zM13 15h1v1H13zM15 15h1v1H15zM21 15h1v1H21zM2 16h1v1H2zM4 16h1v1H4zM15 16h1v1H15zM21 16h1v1H21zM2 17h1v1H2zM4 17h1v1H4zM10 17h3v1H10zM15 17h1v1H15zM21 17h1v1H21zM2 18h1v1H2zM10 18h1v1H10zM15 18h1v1H15zM21 18h1v1H21zM2 19h1v1H2zM4 19h1v1H4zM10 19h1v1H10zM15 19h1v1H15zM21 19h1v1H21zM2 20h1v1H2zM4 20h1v1H4zM10 20h1v1H10zM15 20h1v1H15zM21 20h1v1H21z"}, {"f": "#BC7B3F", "d": "M12 8h1v1H12zM10 9h4v1H10zM12 11h1v1H12zM10 13h1v1H10zM4 18h1v1H4zM9 18h1v1H9zM14 18h1v1H14zM9 19h1v1H9zM14 19h1v1H14zM9 20h1v1H9zM14 20h1v1H14z"}, {"f": "#8C5132", "d": "M13 8h2v1H13zM15 9h1v1H15zM14 10h1v1H14zM11 18h1v1H11zM17 18h1v1H17zM11 19h1v1H11zM11 20h1v1H11z"}, {"f": "#A55F35", "d": "M14 9h1v1H14zM10 10h1v1H10zM12 10h1v1H12zM10 11h1v1H10zM14 11h1v1H14zM3 14h1v1H3zM5 14h1v1H5zM7 14h1v1H7zM18 14h1v1H18zM20 14h1v1H20zM3 15h1v1H3zM5 15h1v1H5zM7 15h1v1H7zM9 15h1v1H9zM12 15h1v1H12zM14 15h1v1H14zM16 15h1v1H16zM18 15h1v1H18zM20 15h1v1H20zM3 16h1v1H3zM5 16h1v1H5zM7 16h1v1H7zM16 16h1v1H16zM18 16h1v1H18zM20 16h1v1H20zM3 17h1v1H3zM5 17h1v1H5zM7 17h1v1H7zM16 17h1v1H16zM18 17h1v1H18zM20 17h1v1H20zM16 18h1v1H16zM18 18h1v1H18zM20 18h1v1H20zM3 19h1v1H3zM5 19h1v1H5zM7 19h1v1H7zM16 19h1v1H16zM18 19h1v1H18zM20 19h1v1H20zM3 20h1v1H3zM5 20h1v1H5zM7 20h1v1H7zM16 20h1v1H16zM18 20h1v1H18zM20 20h1v1H20z"}], "bombard": [{"f": "#02050E", "d": "M19 4h1v1H19zM18 5h1v1H18zM16 6h1v1H16zM19 6h1v1H19zM13 7h1v1H13zM17 7h1v1H17zM21 7h1v1H21zM10 8h1v1H10zM15 8h2v1H15zM6 9h1v1H6zM9 9h1v1H9zM15 9h2v1H15zM19 9h3v1H19zM3 10h2v1H3zM6 10h1v1H6zM16 10h1v1H16zM19 10h1v1H19zM15 11h1v1H15zM21 11h1v1H21zM9 12h1v1H9zM12 12h2v1H12zM5 13h7v1H5zM11 14h1v1H11zM13 14h1v1H13zM4 15h1v1H4zM13 15h1v1H13zM3 16h12v1H3zM15 17h1v1H15zM2 18h14v1H2z"}, {"f": "#E4D594", "d": "M19 5h2v1H19zM18 6h1v1H18zM13 8h2v1H13zM19 8h3v1H19zM8 9h1v1H8zM10 9h1v1H10zM5 10h1v1H5zM19 11h2v1H19zM20 12h1v1H20z"}, {"f": "#1A0C3F", "d": "M15 6h1v1H15zM7 8h3v1H7zM17 8h1v1H17zM5 9h1v1H5zM17 10h1v1H17zM9 11h1v1H9zM14 11h1v1H14zM16 11h3v1H16zM21 12h1v1H21zM12 13h1v1H12zM6 15h1v1H6zM9 15h1v1H9zM11 15h1v1H11zM7 17h1v1H7z"}, {"f": "#989FA9", "d": "M14 7h2v1H14zM17 9h1v1H17zM7 10h1v1H7zM15 10h1v1H15zM3 11h2v1H3zM6 11h1v1H6zM3 12h1v1H3zM6 12h1v1H6zM3 13h1v1H3zM5 14h1v1H5zM5 15h1v1H5z"}, {"f": "#384666", "d": "M16 7h1v1H16zM11 8h2v1H11zM7 9h1v1H7zM13 9h2v1H13zM10 10h1v1H10zM12 10h2v1H12zM10 11h1v1H10zM5 12h1v1H5zM19 12h1v1H19zM4 13h1v1H4zM4 14h1v1H4zM8 14h1v1H8zM10 14h1v1H10zM10 15h1v1H10zM2 17h1v1H2zM12 17h1v1H12z"}, {"f": "#4F5D7F", "d": "M11 9h2v1H11zM8 10h1v1H8zM11 10h1v1H11zM5 11h1v1H5zM7 11h2v1H7zM4 12h1v1H4zM7 12h2v1H7zM6 14h2v1H6zM9 14h1v1H9zM7 15h2v1H7zM3 17h4v1H3zM8 17h3v1H8z"}, {"f": "#15274C", "d": "M9 10h1v1H9zM14 10h1v1H14zM11 11h3v1H11zM10 12h2v1H10zM3 14h1v1H3zM12 14h1v1H12zM12 15h1v1H12zM11 17h1v1H11zM13 17h2v1H13z"}], "resortie": [{"f": "#02050E", "d": "M9 2h1v1H9zM14 2h1v1H14zM4 5h1v1H4zM15 5h1v1H15zM3 6h1v1H3zM11 6h1v1H11zM13 6h1v1H13zM15 6h2v1H15zM18 7h1v1H18zM2 8h1v1H2zM11 8h1v1H11zM21 8h1v1H21zM2 9h1v1H2zM4 9h1v1H4zM11 9h1v1H11zM13 9h2v1H13zM19 9h1v1H19zM21 9h1v1H21zM8 10h1v1H8zM9 11h1v1H9zM16 11h1v1H16zM7 12h1v1H7zM9 12h1v1H9zM2 13h1v1H2zM4 13h2v1H4zM18 13h2v1H18zM21 13h1v1H21zM2 14h1v1H2zM17 14h1v1H17zM21 14h1v1H21zM6 15h1v1H6zM18 15h1v1H18zM8 16h1v1H8zM19 17h1v1H19zM6 18h1v1H6zM9 18h2v1H9zM14 18h1v1H14zM18 18h1v1H18zM5 19h1v1H5zM14 20h1v1H14z"}, {"f": "#00F5FB", "d": "M10 2h4v1H10zM7 3h1v1H7zM11 3h1v1H11zM14 3h1v1H14zM16 3h1v1H16zM6 4h1v1H6zM17 4h1v1H17zM18 5h1v1H18zM5 6h1v1H5zM4 7h1v1H4zM20 7h1v1H20zM3 8h2v1H3zM19 8h1v1H19zM20 10h1v1H20zM3 11h1v1H3zM19 14h1v1H19zM4 15h2v1H4zM4 16h1v1H4zM7 16h1v1H7zM15 16h2v1H15zM4 17h1v1H4zM7 17h1v1H7zM17 17h1v1H17zM4 18h1v1H4zM15 18h1v1H15zM17 18h1v1H17zM4 19h1v1H4zM8 19h1v1H8zM13 19h2v1H13zM16 19h1v1H16zM11 20h2v1H11z"}, {"f": "#562F63", "d": "M6 3h1v1H6zM5 4h1v1H5zM9 4h1v1H9zM14 4h1v1H14zM5 7h1v1H5zM12 8h2v1H12zM15 10h2v1H15zM15 11h1v1H15zM8 12h1v1H8zM18 12h1v1H18zM16 13h2v1H16zM6 14h11v1H6zM7 15h1v1H7zM11 15h1v1H11zM16 15h1v1H16zM20 16h1v1H20zM17 19h1v1H17zM9 20h1v1H9zM15 20h1v1H15z"}, {"f": "#02F6FD", "d": "M8 3h3v1H8zM12 3h2v1H12zM15 3h1v1H15zM18 3h1v1H18zM7 4h1v1H7zM16 4h1v1H16zM18 4h1v1H18zM5 5h2v1H5zM16 5h2v1H16zM4 6h1v1H4zM17 6h2v1H17zM3 7h1v1H3zM20 8h1v1H20zM3 9h1v1H3zM20 9h1v1H20zM2 10h2v1H2zM21 10h1v1H21zM2 11h1v1H2zM20 11h2v1H20zM2 12h2v1H2zM20 12h2v1H20zM3 13h1v1H3zM20 13h1v1H20zM3 14h1v1H3zM20 14h1v1H20zM19 15h2v1H19zM5 16h2v1H5zM18 16h2v1H18zM5 17h2v1H5zM18 17h1v1H18zM5 18h1v1H5zM7 18h2v1H7zM16 18h1v1H16zM9 19h4v1H9zM15 19h1v1H15zM10 20h1v1H10zM13 20h1v1H13z"}, {"f": "#3D729C", "d": "M8 4h1v1H8zM15 4h1v1H15zM12 6h1v1H12zM12 7h1v1H12zM10 10h1v1H10zM12 10h3v1H12zM8 11h1v1H8zM12 11h3v1H12zM10 12h1v1H10zM14 13h2v1H14zM9 16h6v1H9zM17 16h1v1H17zM8 17h9v1H8zM11 18h3v1H11zM7 19h1v1H7z"}, {"f": "#76B6CB", "d": "M10 9h1v1H10zM12 9h1v1H12zM11 10h1v1H11zM10 11h2v1H10zM11 12h7v1H11zM6 13h8v1H6zM8 15h3v1H8zM12 15h4v1H12zM17 15h1v1H17z"}]};
    const it = st.sh || { name: '', n: '', how: '', cols: 'minmax(0,1fr)' };
    return {
      it, sp: SP[this.exKey()] || [], use: () => { if (this.api) this.api.act('use'); }, icancel: () => { if (this.api) this.api.act('icancel'); },
      stageRef: this._ref, loading: !st.ready,
      sheet: !!raw, noSheet: !raw, sh,
      close: () => { if (this.api) this.api.act('close'); },
      doAct: () => { if (this.api && raw) this.api.act(raw.act); },
      goMe: () => { if (this.api) this.api.act('me'); },
      rl: call('rl'), rr: call('rr'), tl: call('tl'), zi: call('zi'), zo: call('zo'),
      dg: () => { if (this.api) this.setState({ drag: this.api.dg() }); },
      dgOn: on ? 'true' : 'false', dgLabel: on ? 'ドラッグで回す（いま）' : 'ドラッグで動かす（いま）', dgBg: on ? '#00E5FF' : '#0A1328', dgInk: on ? '#031B24' : '#E8EEFF',
      dgIcon: on ? 'M11.6 5.2A5.4 5.4 0 1 0 13.2 9.6M13.6 2.4v3.6H10' : 'M8 1.5v13M1.5 8h13M8 1.5l-2 2M8 1.5l2 2M8 14.5l-2-2M8 14.5l2-2M1.5 8l2-2M1.5 8l2 2M14.5 8l-2-2M14.5 8l-2 2',
      pips: Array.from({ length: 6 }, (_, i) => (i < 5 ? { bg: '#00E5FF', bd: '#00E5FF', sh: '0 0 8px rgba(0,229,255,.6)' } : { bg: 'transparent', bd: '#2A3A66', sh: 'none' }))
    };
  }
}
      return Component;
    },
  },
  "N01_entry_invite": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<button type=\"button\" aria-label=\"閉じる\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center;margin:0;padding:0;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></button>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">ENTRY</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">チームで申請</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:1.3;color:#8A9AC8;text-align:right\">締め切り 12/24 0:00<br>あと 1 日 14:08</span>\n<a class=\"btn\" aria-label=\"説明書\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(255,216,107,.6);background:#0A1328;box-shadow:0 0 16px rgba(255,216,107,.16);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#FFE79A\">\n<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M1.5 3.5h5l1.5 1.2 1.5-1.2h5v9h-5L8 13.7 6.5 12.5h-5z M8 4.7v9\" fill=\"none\" stroke=\"#FFE79A\" stroke-width=\"1.3\" stroke-linejoin=\"miter\"></path></svg>\n<span style=\"font-size:9px;line-height:1\">説明書</span>\n</a>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:70px;box-sizing:border-box;border:1.5px solid #FF5068;background:#0A1328;box-shadow:0 0 22px rgba(255,80,104,.22);padding:18px 16px;display:flex;flex-direction:column;gap:14px\">\n<div style=\"display:flex;align-items:center;gap:10px\">\n<svg viewBox=\"0 0 5 5\" width=\"20\" height=\"20\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z\" fill=\"#FF5068\"></path></svg>\n<div style=\"display:flex;flex-direction:column;gap:6px\">\n<span style=\"font-size:20px;line-height:1\">紅潮丸</span>\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">本陣の色 紅</span>\n</div>\n<span style=\"margin-left:auto;font-size:11px;line-height:18px;height:18px;padding:0 7px;border:1px solid #FFD84A;color:#FFE79A\">名前は先生の確認待ち</span>\n</div>\n<div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px\">\n<div style=\"height:40px;box-sizing:border-box;border:1px solid #15254D;background:#050B1C;padding:0 10px;display:flex;align-items:center;gap:8px\"><span style=\"font-size:14px;line-height:1\">たまき</span><span style=\"font-size:10px;line-height:1;color:#8A9AC8\">代表</span></div>\n<div style=\"height:40px;box-sizing:border-box;border:1px solid #15254D;background:#050B1C;padding:0 10px;display:flex;align-items:center;gap:8px\"><span style=\"font-size:14px;line-height:1\">みお</span></div>\n<div style=\"height:40px;box-sizing:border-box;border:1px solid #15254D;background:#050B1C;padding:0 10px;display:flex;align-items:center;gap:8px\"><span style=\"font-size:14px;line-height:1\">そうた</span></div>\n<div style=\"height:40px;box-sizing:border-box;border:1px dashed #2A3A66;padding:0 10px;display:flex;align-items:center\"><span style=\"font-size:14px;line-height:1;color:#5A6A96\">空き</span></div>\n<div style=\"height:40px;box-sizing:border-box;border:1px dashed #2A3A66;padding:0 10px;display:flex;align-items:center\"><span style=\"font-size:14px;line-height:1;color:#5A6A96\">空き</span></div>\n<div style=\"height:40px;box-sizing:border-box;border:1px dashed #2A3A66;padding:0 10px;display:flex;align-items:center\"><span style=\"font-size:14px;line-height:1;color:#5A6A96\">空き</span></div>\n</div>\n<span style=\"font-size:11px;line-height:1.5;color:#8A9AC8\">空き 3 人は 12/24 0:00 に「参加する」を押した子から入る。12:00 からドラフト</span>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px;display:flex;flex-direction:column;gap:8px\">\n<span style=\"font-size:10px;line-height:1.4;color:#8A9AC8\">空きがあるあいだ、代表がメンバーを足せる（12/24 0:00 まで）· 取り下げはできない</span>\n<span style=\"font-size:10px;line-height:1.4;color:#8A9AC8\">チームの子はだれでも、LINE で友達を誘える（12/24 0:00 まで）</span>\n<a class=\"btn\" style=\"width:100%;height:48px;box-sizing:border-box;margin:0;background:#06C755;color:#FFFFFF;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px\">\n<svg viewBox=\"0 0 16 16\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M2 3h12v8H8l-3 2.5V11H2z\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"miter\"></path></svg>\nLINE で友達を誘う</a>\n<button type=\"button\" style=\"width:100%;height:48px;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);margin:0;background:#0A1328;color:#E8EEFF;font:inherit;font-size:14px;cursor:pointer\">メンバーを足す</button>\n</div>\n\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\na.btn{text-decoration:none}\na.btn:hover{color:inherit}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    return {};
  }
}
      return Component;
    },
  },
  "N02_invite": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<a class=\"btn\" aria-label=\"もどる\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M10 3L5 8l5 5\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></a>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">INVITE</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">友達を誘う</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:1.3;color:#8A9AC8;text-align:right\">締め切り 12/24 0:00<br>あと 1 日 14:08</span>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:66px;height:56px;box-sizing:border-box;border:1.5px solid #FF5068;background:#0A1328;box-shadow:0 0 22px rgba(255,80,104,.2);padding:0 14px;display:flex;align-items:center;gap:10px\">\n<svg viewBox=\"0 0 5 5\" width=\"18\" height=\"18\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z\" fill=\"#FF5068\"></path></svg>\n<div style=\"display:flex;flex-direction:column;gap:6px;min-width:0\">\n<span style=\"font-size:18px;line-height:1\">紅潮丸</span>\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">代表 たまき · {{members}} 人</span>\n</div>\n<div aria-hidden=\"true\" style=\"margin-left:auto;display:flex;gap:4px\">\n<sc-for list=\"{{seats}}\" as=\"st\" hint-placeholder-count=\"6\"><span style=\"width:12px;height:12px;box-sizing:border-box;border:1px {{st.line}} {{st.bd}};background:{{st.bg}}\"></span></sc-for>\n</div>\n<span class=\"rj\" style=\"font-size:16px;font-weight:700;line-height:1;color:{{roomInk}};white-space:nowrap\">{{roomText}}</span>\n</div>\n\n<p style=\"position:absolute;left:12px;right:12px;top:132px;margin:0;font-size:12px;line-height:1.6;color:#B8C4E8\">選んだ友達の LINE にチームへの招待状が届く。友達が「このチームに入る」を押すと、紅潮丸 に入る。</p>\n\n<div style=\"position:absolute;left:12px;right:12px;top:196px;height:32px;display:flex;align-items:center;gap:6px\">\n<span style=\"height:28px;box-sizing:border-box;padding:0 10px;background:rgba(232,238,255,.06);display:flex;align-items:center;gap:6px\"><span style=\"font-size:11px;color:#8A9AC8\">誘った</span><span class=\"rj\" style=\"font-size:16px;font-weight:700\">{{sentN}}</span><span style=\"font-size:11px\">人</span></span>\n<span style=\"height:28px;box-sizing:border-box;padding:0 10px;background:rgba(61,242,154,.08);display:flex;align-items:center;gap:6px\"><span style=\"font-size:11px;color:#8A9AC8\">入った</span><span class=\"rj\" style=\"font-size:16px;font-weight:700;color:#3DF29A\">1</span><span style=\"font-size:11px\">人</span></span>\n<span style=\"margin-left:auto;font-size:11px;color:#8A9AC8\">今日 <span class=\"rj\" style=\"font-size:14px;font-weight:700;color:#E8EEFF\">{{today}}</span> / 5</span>\n</div>\n\n<sc-if value=\"{{open}}\" hint-placeholder-val=\"{{ true }}\">\n<label for=\"q\" style=\"position:absolute;left:-9999px\">ニックネームでさがす</label>\n<input id=\"q\" type=\"search\" value=\"{{q}}\" onInput=\"{{setQ}}\" placeholder=\"ニックネームでさがす\" style=\"position:absolute;left:12px;right:12px;top:240px;width:366px;height:40px;box-sizing:border-box;border:1.5px solid #2A3A66;background:#050B1C;color:#E8EEFF;font:inherit;font-size:15px;padding:0 12px;margin:0;outline-color:#00E5FF\">\n<div role=\"listbox\" aria-label=\"誘う友達\" style=\"position:absolute;left:12px;right:12px;top:290px;bottom:150px;overflow-y:auto;display:flex;flex-direction:column;gap:6px\">\n<sc-for list=\"{{people}}\" as=\"p\" hint-placeholder-count=\"7\">\n<button type=\"button\" role=\"option\" aria-selected=\"{{p.on}}\" disabled=\"{{p.done}}\" onClick=\"{{p.pick}}\" class=\"person\" style=\"border:1px solid {{p.bd}};background:{{p.bg}};opacity:{{p.op}}\">\n<span aria-hidden=\"true\" style=\"width:28px;height:28px;flex:none;background:{{p.c}};color:#031B24;display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1\">{{p.first}}</span>\n<span style=\"width:30px;flex:none;font-size:11px;line-height:1;color:#8A9AC8\">{{p.g}}</span>\n<span style=\"flex:1;min-width:0;font-size:16px;line-height:1;white-space:nowrap\">{{p.n}}</span>\n<sc-if value=\"{{p.auto}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"flex:none;font-size:10px;line-height:16px;height:16px;padding:0 6px;border:1px solid #2A3A66;color:#8A9AC8\">おまかせで待っている</span></sc-if>\n<sc-if value=\"{{p.done}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"flex:none;font-size:11px;line-height:1;color:#8A9AC8\">送った</span></sc-if>\n<sc-if value=\"{{p.can}}\" hint-placeholder-val=\"{{ true }}\"><span aria-hidden=\"true\" style=\"flex:none;width:20px;height:20px;box-sizing:border-box;border:1.5px solid {{p.ck}};background:{{p.ckBg}};display:flex;align-items:center;justify-content:center\"><sc-if value=\"{{p.on}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\"><path d=\"M3 8.5l3.2 3L13 4.5\" fill=\"none\" stroke=\"#031B24\" stroke-width=\"2.2\"></path></svg></sc-if></span></sc-if>\n</button>\n</sc-for>\n</div>\n\n<sc-if value=\"{{hasLast}}\" hint-placeholder-val=\"{{ false }}\">\n<div class=\"sent\" role=\"status\" style=\"position:absolute;left:12px;right:12px;bottom:96px;height:40px;box-sizing:border-box;border:1.5px solid #3DF29A;background:#06231A;padding:0 12px;display:flex;align-items:center;gap:8px\">\n<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M3 8.5l3.2 3L13 4.5\" fill=\"none\" stroke=\"#3DF29A\" stroke-width=\"2\"></path></svg>\n<span style=\"font-size:13px;line-height:1\">{{last}} さんに送りました</span>\n</div>\n</sc-if>\n<span style=\"position:absolute;left:12px;right:12px;bottom:68px;font-size:10px;line-height:1.4;color:#8A9AC8\">同じ友達には 1 回 · 1 日 5 通まで · 一覧はまだチームに入っていない高3・既卒</span>\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px\">\n<sc-if value=\"{{canSend}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" onClick=\"{{send}}\" style=\"width:100%;height:48px;border:0;margin:0;background:#06C755;color:#FFFFFF;font:inherit;font-size:15px;cursor:pointer\">LINE で送る（{{pick}} さん）</button></sc-if>\n<sc-if value=\"{{cannot}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"height:48px;box-sizing:border-box;border:1.5px solid #2A3A66;color:#5A6A96;display:flex;align-items:center;justify-content:center;font-size:13px\">{{waitText}}</div></sc-if>\n</div>\n</sc-if>\n\n<sc-if value=\"{{full}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"position:absolute;left:12px;right:12px;top:240px;box-sizing:border-box;border:1.5px solid #2A3A66;background:#0A1328;padding:18px 16px;display:flex;flex-direction:column;gap:10px\">\n<span style=\"font-size:17px;line-height:1.3\">6 人そろったので、もう誘えない</span>\n<span style=\"font-size:12px;line-height:1.6;color:#B8C4E8\">送ってあった誘いのカードを開いても、紅潮丸 には入れない。12/24 12:00 からドラフト。</span>\n</div>\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px\"><a class=\"btn\" style=\"width:100%;height:48px;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;color:#E8EEFF;font-size:14px;display:flex;align-items:center;justify-content:center\">もどる</a></div>\n</sc-if>\n\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\ninput::placeholder{color:#4A5A86}\na.btn{text-decoration:none}\na.btn:hover{color:inherit}\n.person{width:100%;height:46px;box-sizing:border-box;margin:0;padding:0 10px 0 8px;display:flex;align-items:center;gap:10px;text-align:left;font-family:inherit;color:#E8EEFF;cursor:pointer}\n.person:disabled{cursor:default}\n@keyframes sentIn{from{transform:translateY(12px);opacity:0}to{transform:none;opacity:1}}\n.sent{animation:sentIn .35s ease-out both}\n@media (prefers-reduced-motion:reduce){.sent{animation:none}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const s = this.state || {};
    const full = (this.props.room ?? '空き 3 人') === '6 人そろった';
    const members = full ? 6 : 3;
    const PEOPLE = [['りこ', '高3'], ['ゆうと', '高3'], ['けんと', '既卒'], ['さき', '高3'], ['あおい', '高3'], ['こはる', '既卒'], ['れん', '高3'], ['ひなた', '高3']];
    const AUTO = { 'さき': 1, 'こはる': 1 };
    const C = ['#FF7AB8', '#4FC3FF', '#2DF4C6', '#FFD84A', '#D08BFF'];
    const sent = s.sent || { 'けんと': 1 };
    const pick = s.pick !== undefined ? s.pick : ((this.props.pick ?? 'なし') === 'りこ' ? 'りこ' : null);
    const today = s.today ?? 1;
    const q = String(s.q || '').trim();
    const people = PEOPLE.map(([n, g], i) => ({ n, g, i })).filter((p) => !q || p.n.includes(q) || p.g.includes(q)).map(({ n, g, i }) => {
      const on = pick === n, done = !!sent[n];
      return {
        n, g, first: [...n][0], c: C[i % C.length], on, done, can: !done, auto: !!AUTO[n],
        bd: on ? '#00E5FF' : '#15254D', bg: on ? '#0C1B3A' : 'rgba(10,19,40,.7)', op: done ? '.5' : '1',
        ck: on ? '#00E5FF' : '#2A3A66', ckBg: on ? '#00E5FF' : 'transparent',
        pick: () => { if (!done) this.setState({ pick: on ? null : n }); }
      };
    });
    const seats = [0, 1, 2, 3, 4, 5].map((k) => k < members
      ? { line: 'solid', bd: '#FF5068', bg: '#FF5068' }
      : { line: 'dashed', bd: '#3A4C7E', bg: 'transparent' });
    const limit = today >= 5;
    const canSend = !!pick && !limit;
    return {
      members: String(members), seats, roomText: full ? '6 / 6' : '空き ' + (6 - members), roomInk: full ? '#8A9AC8' : '#FFE79A',
      sentN: String(Object.keys(sent).length + 1), today: String(today),
      open: !full, full, q: s.q || '', setQ: (e) => this.setState({ q: e && e.target ? e.target.value : '' }),
      people, pick, canSend, cannot: !canSend,
      waitText: limit ? '今日はもう送れない（また明日）' : '誘う友達を選ぶ',
      hasLast: !!s.last, last: s.last || '',
      send: () => this.setState({ sent: Object.assign({}, sent, { [pick]: 1 }), today: today + 1, pick: null, last: pick })
    };
  }
}
      return Component;
    },
  },
  "N03_line_card": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:#8DA3C4;color:#1B2433;font-family:'Hiragino Sans','Noto Sans JP',sans-serif\">\n\n<div style=\"position:absolute;left:0;right:0;top:0;height:52px;background:#26324A;color:#FFFFFF;display:flex;align-items:center;gap:10px;padding:0 14px;box-sizing:border-box\">\n<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M10 3L5 8l5 5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.6\"></path></svg>\n<span style=\"font-size:16px;line-height:1;font-weight:600\">GV Science</span>\n<span style=\"margin-left:auto;font-size:11px;line-height:1;color:#B9C6DD\">公式ライン（見本）</span>\n</div>\n\n<div style=\"position:absolute;left:0;right:0;top:66px;display:flex;justify-content:center\"><span style=\"font-size:11px;line-height:20px;height:20px;padding:0 10px;border-radius:10px;background:rgba(27,36,51,.28);color:#FFFFFF\">12/22（火）</span></div>\n\n<div style=\"position:absolute;left:12px;top:100px;display:flex;gap:8px;align-items:flex-start\">\n<span aria-hidden=\"true\" style=\"width:36px;height:36px;flex:none;border-radius:50%;background:#0A1636;color:#00E5FF;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700\">GV</span>\n<div style=\"display:flex;flex-direction:column;gap:4px\">\n<span style=\"font-size:11px;line-height:1;color:#26324A\">GV Science</span>\n<div style=\"display:flex;align-items:flex-end;gap:6px\">\n<div style=\"width:264px;border-radius:14px;overflow:hidden;background:#0A1328;box-shadow:0 1px 2px rgba(0,0,0,.18)\">\n<div aria-hidden=\"true\" style=\"position:relative;width:264px;height:95px;overflow:hidden;background:#081631\">\n<div style=\"position:absolute;left:0;top:-30px;width:366px;height:196px;transform:scale(.7213);transform-origin:0 0\">\n<img class=\"pix\" src=\"/tree/newyear/p00/p00_bg_team.png\" alt=\"\" style=\"position:absolute;left:0;top:0;width:366px;height:196px\">\n<div style=\"position:absolute;left:150px;top:38px;width:152px;height:112px;overflow:hidden\"><img class=\"pix\" src=\"/tree/newyear/p00/p00_ship4.png\" alt=\"\" style=\"position:absolute;left:0;top:0;width:608px;height:112px;max-width:none\"></div>\n</div>\n<span class=\"px\" style=\"position:absolute;left:12px;top:12px;font-size:9px;line-height:1;letter-spacing:.12em;color:#FFFFFF;text-shadow:0 1px 0 #02050E,0 0 4px #02050E\">RULE THE WAVES</span>\n</div>\n<div style=\"padding:14px;display:flex;flex-direction:column;gap:10px;font-family:'DotGothic16','Hiragino Sans',sans-serif;color:#E8EEFF\">\n<span style=\"font-size:11px;line-height:1.3;color:#9FB0D8\">高3 たまき さんからの誘い</span>\n<span style=\"font-size:17px;line-height:1.45\">チーム <span style=\"color:#FF7A8C\">紅潮丸</span> に<br>入らない？</span>\n<span style=\"font-size:11px;line-height:1.5;color:#9FB0D8\">空き 3 人 · 締め切り 12/24 0:00<br>12/25 0:00 開戦 · 六角形の海の陣取り</span>\n<span style=\"height:44px;border-radius:4px;background:#00E5FF;color:#031B24;display:flex;align-items:center;justify-content:center;font-size:15px;margin-top:2px\">チームを見る</span>\n<span style=\"font-size:10px;line-height:1.4;color:#6F82AE;text-align:center\">高3・既卒の GV Science の生徒だけが入れます</span>\n</div>\n</div>\n<span style=\"font-size:10px;line-height:1;color:#26324A\">10:42</span>\n</div>\n</div>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:84px;box-sizing:border-box;border-radius:10px;background:rgba(255,255,255,.92);padding:12px 14px;display:flex;flex-direction:column;gap:6px\">\n<span style=\"font-size:11px;line-height:1;color:#5A6A86\">トーク一覧と通知に出る 1 行（altText）</span>\n<span style=\"font-size:14px;line-height:1.4;color:#1B2433\">高3 たまき さんから 紅潮丸 への誘い</span>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:16px;display:flex;flex-direction:column;gap:4px;font-size:11px;line-height:1.5;color:#1B2433\">\n<span>絵・「チームを見る」を押すと、ANCHOR TREE が開いて N04 が出る</span>\n</div>\n\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.pix{image-rendering:pixelated;image-rendering:crisp-edges;display:block}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    return {};
  }
}
      return Component;
    },
  },
  "N04_invited": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<button type=\"button\" aria-label=\"閉じる\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center;margin:0;padding:0;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></button>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">INVITE</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">{{headSub}}</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:1.3;color:#8A9AC8;text-align:right\">{{headRight1}}<br>{{headRight2}}</span>\n<a class=\"btn\" aria-label=\"説明書\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(255,216,107,.6);background:#0A1328;box-shadow:0 0 16px rgba(255,216,107,.16);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#FFE79A\">\n<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M1.5 3.5h5l1.5 1.2 1.5-1.2h5v9h-5L8 13.7 6.5 12.5h-5z M8 4.7v9\" fill=\"none\" stroke=\"#FFE79A\" stroke-width=\"1.3\"></path></svg>\n<span style=\"font-size:9px;line-height:1\">説明書</span>\n</a>\n</div>\n\n<div class=\"{{cardCls}}\" style=\"position:absolute;left:12px;right:12px;top:70px;box-sizing:border-box;border:1.5px solid {{cardBd}};background:#0A1328;box-shadow:0 0 22px {{cardGlow}};padding:18px 16px;display:flex;flex-direction:column;gap:14px\">\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">{{eyebrow}}</span>\n<div style=\"display:flex;align-items:center;gap:10px\">\n<svg viewBox=\"0 0 5 5\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z\" fill=\"#FF5068\"></path></svg>\n<div style=\"display:flex;flex-direction:column;gap:6px\">\n<span style=\"font-size:24px;line-height:1\">紅潮丸</span>\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">本陣の色 紅</span>\n</div>\n<span class=\"rj\" style=\"margin-left:auto;font-size:20px;font-weight:700;line-height:1;color:{{roomInk}}\">{{roomText}}</span>\n</div>\n<div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px\">\n<sc-for list=\"{{seats}}\" as=\"m\" hint-placeholder-count=\"6\"><div style=\"height:40px;box-sizing:border-box;border:1px {{m.line}} {{m.bd}};background:{{m.bg}};padding:0 10px;display:flex;align-items:center;gap:8px\"><span style=\"font-size:14px;line-height:1;color:{{m.ink}}\">{{m.name}}</span><span style=\"font-size:10px;line-height:1;color:{{m.tagInk}}\">{{m.tag}}</span></div></sc-for>\n</div>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:376px;display:flex;flex-direction:column;gap:10px\">\n<sc-for list=\"{{lines}}\" as=\"l\" hint-placeholder-count=\"3\">\n<div style=\"display:flex;gap:8px;font-size:12px;line-height:1.6;color:#B8C4E8\"><span aria-hidden=\"true\" style=\"flex:none;width:6px;height:6px;margin-top:7px;background:{{l.dot}}\"></span><span>{{l.t}}</span></div>\n</sc-for>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px;display:flex;flex-direction:column;gap:8px\">\n<sc-if value=\"{{canJoin}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{join}}\" style=\"width:100%;height:48px;border:0;margin:0;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);font:inherit;font-size:15px;cursor:pointer\">紅潮丸 に入る</button></sc-if>\n<sc-if value=\"{{showAuto}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"btn\" style=\"width:100%;height:48px;box-sizing:border-box;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);font-size:15px;display:flex;align-items:center;justify-content:center\">参加する（チームはおまかせ）</a></sc-if>\n<sc-if value=\"{{showOther}}\" hint-placeholder-val=\"{{ true }}\"><a class=\"btn\" style=\"width:100%;height:48px;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;color:#E8EEFF;font-size:14px;display:flex;align-items:center;justify-content:center\">ほかの入り方を見る</a></sc-if>\n<sc-if value=\"{{showClose}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" style=\"width:100%;height:48px;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);margin:0;background:#0A1328;color:#E8EEFF;font:inherit;font-size:14px;cursor:pointer\">{{closeText}}</button></sc-if>\n</div>\n\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\na.btn{text-decoration:none}\na.btn:hover{color:inherit}\n@keyframes joinIn{from{transform:scale(.96)}to{transform:none}}\n.joined{animation:joinIn .3s ease-out both}\n@media (prefers-reduced-motion:reduce){.joined{animation:none}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const s = this.state || {};
    const mode = this.props.state ?? '入れる';
    const joined = mode === '入れる' && !!s.joined;
    const full = mode === '6 人そろった';
    const names = full ? ['たまき', 'みお', 'そうた', 'けんと', 'さき', 'あおい'] : joined ? ['たまき', 'みお', 'そうた', 'りこ'] : ['たまき', 'みお', 'そうた'];
    const seats = [0, 1, 2, 3, 4, 5].map((i) => i < names.length
      ? { name: names[i], tag: i === 0 ? '代表' : names[i] === 'りこ' ? 'あなた' : '', tagInk: names[i] === 'りこ' ? '#9FF4FF' : '#8A9AC8', line: 'solid', bd: names[i] === 'りこ' ? '#00E5FF' : '#15254D', bg: '#050B1C', ink: '#E8EEFF' }
      : { name: '空き', tag: '', tagInk: '#8A9AC8', line: 'dashed', bd: '#2A3A66', bg: 'transparent', ink: '#5A6A96' });
    const room = 6 - names.length;
    const dim = mode === 'もうほかのチーム' || mode === '締め切りのあと' || full;
    const L = {
      '入れる': [
        { t: '「紅潮丸 に入る」を押すと、すぐ紅潮丸のメンバーになる。', dot: '#00E5FF' },
        { t: '入ったあとは、チームを抜けられない。', dot: '#FF5068' },
        { t: '入るとチームの飾りがランキングのアイコンに付く。12/24 12:00 からドラフト、12/25 0:00 に開戦。', dot: '#FFD84A' }
      ],
      joined: [
        { t: '紅潮丸 に入った。チームの飾りがアイコンに付いた。', dot: '#3DF29A' },
        { t: '12/24 12:00 からドラフト、12/25 0:00 に開戦。遊び方は右上の説明書で読める。', dot: '#FFD84A' }
      ],
      '6 人そろった': [
        { t: '紅潮丸は 6 人そろったので、この誘いからは入れない。', dot: '#FF5068' },
        { t: '「参加する」を押すと 12/24 0:00 にランダムなチームへ入る。', dot: '#00E5FF' }
      ],
      'もうほかのチーム': [
        { t: 'あなたはもう 碧波隊 に入っているので、この誘いからは入れない。', dot: '#FF5068' },
        { t: 'チームを移ることはできない。', dot: '#8A9AC8' }
      ],
      '締め切りのあと': [
        { t: '申請は 12/24 0:00 で締め切ったので、この誘いからは入れない。', dot: '#FF5068' },
        { t: '「参加する」を押すとランダムなチームに入る。', dot: '#00E5FF' }
      ]
    };
    const lines = joined ? L.joined : L[mode];
    return {
      headSub: joined ? 'チームに入った' : '誘われました',
      headRight1: mode === '締め切りのあと' ? '開戦 12/25 0:00' : '締め切り 12/24 0:00',
      headRight2: mode === '締め切りのあと' ? 'あと 23:14' : 'あと 1 日 14:08',
      eyebrow: joined ? 'あなたのチーム' : '高3 たまき さんからの誘い',
      cardCls: joined ? 'joined' : '',
      cardBd: dim ? '#2A3A66' : '#FF5068', cardGlow: dim ? 'rgba(0,0,0,0)' : 'rgba(255,80,104,.22)',
      roomText: room > 0 ? '空き ' + room : '6 / 6', roomInk: room > 0 ? '#FFE79A' : '#8A9AC8',
      seats, lines,
      canJoin: mode === '入れる' && !joined,
      join: () => this.setState({ joined: true }),
      showAuto: full || mode === '締め切りのあと',
      showOther: mode === '入れる' && !joined,
      showClose: joined || mode === 'もうほかのチーム',
      closeText: joined ? 'ツリーにもどる' : 'とじる'
    };
  }
}
      return Component;
    },
  },
  "P00_choose": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<button type=\"button\" aria-label=\"閉じる\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center;margin:0;padding:0;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></button>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">ENTRY</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">参加のしかた</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:1.3;color:#8A9AC8;text-align:right\">締め切り 12/24 0:00<br>あと 1 日 14:08</span>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:66px;display:flex;flex-direction:column;gap:12px\">\n\n<button type=\"button\" class=\"pick\" onClick=\"{{pickTeam}}\" aria-pressed=\"{{teamPressed}}\" style=\"height:326px;border:1.5px solid {{teamBd}};background:{{teamBg}};box-shadow:{{teamGlow}}\">\n<span class=\"scene\" style=\"display:block\">\n<img class=\"bgimg\" src=\"/tree/newyear/p00/p00_bg_team.png\" alt=\"\">\n<span class=\"ship\" role=\"img\" aria-label=\"紅白の帆の船\"><img src=\"/tree/newyear/p00/p00_ship4.png\" alt=\"\"></span>\n</span>\n<span aria-hidden=\"true\" style=\"position:absolute;right:10px;top:10px;width:26px;height:26px;box-sizing:border-box;border:1.5px solid {{teamChkBd}};background:{{teamChkBg}};display:flex;align-items:center;justify-content:center\"><sc-if value=\"{{teamOn}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><path d=\"M3 8.5l3.2 3L13 4.5\" fill=\"none\" stroke=\"#031B24\" stroke-width=\"2.2\"></path></svg></sc-if></span>\n<span style=\"display:flex;flex-direction:column;gap:8px;padding:14px 16px 0\">\n<span style=\"font-size:20px;line-height:1\">チームで申請</span>\n<span style=\"font-size:12px;line-height:1.4;color:#8A9AC8\">代表になって 1〜6 人で</span>\n</span>\n<span aria-hidden=\"true\" style=\"display:flex;align-items:center;gap:6px;padding:14px 16px 0\">\n<span style=\"width:28px;height:28px;box-sizing:border-box;background:#FF5068;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 5 4\" width=\"15\" height=\"12\"><path shape-rendering=\"crispEdges\" d=\"M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM0 1h5v3H0z\" fill=\"#FFE79A\"></path></svg></span>\n<span style=\"width:28px;height:28px;box-sizing:border-box;border:1px dashed #3A4C7E\"></span>\n<span style=\"width:28px;height:28px;box-sizing:border-box;border:1px dashed #3A4C7E\"></span>\n<span style=\"width:28px;height:28px;box-sizing:border-box;border:1px dashed #3A4C7E\"></span>\n<span style=\"width:28px;height:28px;box-sizing:border-box;border:1px dashed #3A4C7E\"></span>\n<span style=\"width:28px;height:28px;box-sizing:border-box;border:1px dashed #3A4C7E\"></span>\n<span class=\"rj\" style=\"margin-left:auto;font-size:18px;font-weight:700;line-height:1;color:#B8C4E8\">1–6</span>\n</span>\n</button>\n\n<button type=\"button\" class=\"pick\" onClick=\"{{pickAuto}}\" aria-pressed=\"{{autoPressed}}\" style=\"height:326px;border:1.5px solid {{autoBd}};background:{{autoBg}};box-shadow:{{autoGlow}}\">\n<span class=\"scene\" style=\"display:block\">\n<img class=\"bgimg\" src=\"/tree/newyear/p00/p00_bg_auto.png\" alt=\"\">\n<sc-for list=\"{{teams}}\" as=\"t\" hint-placeholder-count=\"6\"><span class=\"far\" aria-hidden=\"true\" style=\"left:{{t.x}};top:{{t.y}}\"><img src=\"{{t.far}}\" alt=\"\" style=\"animation-delay:{{t.delay}}\"></span></sc-for>\n<span class=\"fish\" role=\"img\" aria-label=\"バスピス\" style=\"left:22px;top:50px\"><img src=\"/tree/brand/ev/newyear/manual/5b5533915972de31d3df6987d2a5e35c.png\" alt=\"\"></span>\n</span>\n<span aria-hidden=\"true\" style=\"position:absolute;right:10px;top:10px;width:26px;height:26px;box-sizing:border-box;border:1.5px solid {{autoChkBd}};background:{{autoChkBg}};display:flex;align-items:center;justify-content:center\"><sc-if value=\"{{autoOn}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><path d=\"M3 8.5l3.2 3L13 4.5\" fill=\"none\" stroke=\"#031B24\" stroke-width=\"2.2\"></path></svg></sc-if></span>\n<span style=\"display:flex;flex-direction:column;gap:8px;padding:14px 16px 0\">\n<span style=\"font-size:20px;line-height:1\">おまかせで参加</span>\n<span style=\"font-size:12px;line-height:1.4;color:#8A9AC8\">チームはおまかせ</span>\n</span>\n<span aria-hidden=\"true\" style=\"display:flex;align-items:center;gap:6px;padding:14px 16px 0\">\n<span style=\"width:28px;height:28px;box-sizing:border-box;border:1px solid #3A4C7E;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 7 7\" width=\"14\" height=\"14\"><path shape-rendering=\"crispEdges\" d=\"M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2zM3 2h1v2H3zM4 3h1v1H4z\" fill=\"#B8C4E8\"></path></svg></span>\n<span class=\"rj\" style=\"font-size:18px;font-weight:700;line-height:1;color:#B8C4E8\">12/24 0:00</span>\n</span>\n</button>\n\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px\">\n<sc-if value=\"{{teamOn}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"go\" style=\"width:100%;height:48px;background:#00E5FF;box-shadow:0 0 12px rgba(0,229,255,.5);font-size:15px;display:flex;align-items:center;justify-content:center\">チームで申請へ</a></sc-if>\n<sc-if value=\"{{autoOn}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"go\" style=\"width:100%;height:48px;background:#00E5FF;box-shadow:0 0 12px rgba(0,229,255,.5);font-size:15px;display:flex;align-items:center;justify-content:center\">おまかせで参加へ</a></sc-if>\n<sc-if value=\"{{noneOn}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"height:48px;box-sizing:border-box;border:1.5px solid #2A3A66;color:#5A6A96;display:flex;align-items:center;justify-content:center;font-size:13px\">どちらかを選ぶ</div></sc-if>\n</div>\n\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\n.pick{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;width:100%;margin:0;padding:0;box-sizing:border-box;text-align:left;cursor:pointer;color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif;position:relative}\n.scene{position:relative;height:196px;overflow:hidden;border-bottom:1px solid #15254D;background:#081631}\n.bgimg{position:absolute;left:0;top:0;width:100%;height:196px;image-rendering:pixelated}\n.fish{position:absolute;width:152px;height:140px;overflow:hidden;image-rendering:pixelated}\n.fish img{position:absolute;left:0;top:0;width:1216px;height:140px;max-width:none;image-rendering:pixelated;animation:idle8 1.28s steps(8,end) infinite}\n@keyframes idle8{from{transform:translateX(0)}to{transform:translateX(-1216px)}}\n.ship{position:absolute;left:56px;top:38px;width:152px;height:112px;overflow:hidden}\n.ship img{position:absolute;left:0;top:0;width:608px;height:112px;max-width:none;image-rendering:pixelated;animation:ship4 2.4s steps(4,end) infinite}\n@keyframes ship4{from{transform:translateX(0)}to{transform:translateX(-608px)}}\n.far{position:absolute;width:36px;height:26px;overflow:hidden}\n.far img{position:absolute;left:0;top:0;width:144px;height:26px;max-width:none;image-rendering:pixelated;animation:far4 1.6s steps(4,end) infinite}\n@keyframes far4{from{transform:translateX(0)}to{transform:translateX(-144px)}}\na.go{color:#031B24;text-decoration:none}\na.go:hover{color:#031B24}\n@media (prefers-reduced-motion:reduce){.fish img,.ship img,.far img{animation:none !important}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const s = this.state || {}, pick = s.pick || '';
    // 遠くの船（Codex・4 コマ）: 紅 白 金 青 翠 藤
    const FAR = ['/tree/newyear/p00/p00_far_beni.png', '/tree/newyear/p00/p00_far_haku.png', '/tree/newyear/p00/p00_far_kin.png', '/tree/newyear/p00/p00_far_ao.png', '/tree/newyear/p00/p00_far_waka.png', '/tree/newyear/p00/p00_far_fuji.png'];
    const T = [
      ['#FF5068', 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z'],
      ['#EAF0FF', 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v1H0zM1 3h3v1H1zM2 4h1v1H2z'],
      ['#FFD84A', 'M2 0h1v1H2zM0 1h5v1H0zM1 2h3v1H1zM1 3h1v1H1zM3 3h1v1H3zM0 4h1v1H0zM4 4h1v1H4z'],
      ['#4F8BFF', 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z'],
      ['#3DF29A', 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z'],
      ['#C77DFF', 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM1 2h3v1H1zM0 4h5v1H0z']
    ];
    // 灯りが左から順に光る・船の列は右の端の外へ続く（チームの数は決めない）
    const teams = T.map(([c, g], i) => ({ c, g, dim: c + '55', far: '' + FAR[i], x: (196 + i * 30) + 'px', y: (119 + (i % 2 ? 3 : 0)) + 'px', delay: (i * 0.27 - 1.6).toFixed(2) + 's' }));
    const look = (on) => ({
      bd: on ? '#00E5FF' : 'rgba(0,229,255,.32)', bg: on ? '#0C1B3A' : '#0A1328',
      glow: on ? '0 0 24px rgba(0,229,255,.32)' : '0 0 14px rgba(0,229,255,.08)',
      cbd: on ? '#00E5FF' : '#2A3A66', cbg: on ? '#00E5FF' : 'transparent'
    });
    const A = look(pick === 'team'), B = look(pick === 'auto');
    return {
      teams,
      teamOn: pick === 'team', autoOn: pick === 'auto', noneOn: !pick,
      teamPressed: pick === 'team' ? 'true' : 'false', autoPressed: pick === 'auto' ? 'true' : 'false',
      teamBd: A.bd, teamBg: A.bg, teamGlow: A.glow, teamChkBd: A.cbd, teamChkBg: A.cbg,
      autoBd: B.bd, autoBg: B.bg, autoGlow: B.glow, autoChkBd: B.cbd, autoChkBg: B.cbg,
      pickTeam: () => this.setState({ pick: 'team' }),
      pickAuto: () => this.setState({ pick: 'auto' })
    };
  }
}
      return Component;
    },
  },
  "P01_apply": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<button type=\"button\" aria-label=\"閉じる\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center;margin:0;padding:0;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></button>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">ENTRY</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">チームで申請</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:1.3;color:#8A9AC8;text-align:right\">締め切り 12/24 0:00<br>あと 1 日 14:08</span>\n</div>\n\n<sc-if value=\"{{form}}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"position:absolute;left:12px;right:12px;top:70px;display:flex;flex-direction:column;gap:8px\">\n<label for=\"tname\" style=\"display:flex;justify-content:space-between;font-size:12px;line-height:1;color:#8A9AC8\"><span>チーム名</span><span>{{nameLen}} / 12</span></label>\n<input id=\"tname\" type=\"text\" maxlength=\"12\" value=\"{{name}}\" onInput=\"{{setName}}\" placeholder=\"好きな名前（先生が確認）\" style=\"height:44px;box-sizing:border-box;border:1.5px solid #2A3A66;background:#050B1C;color:#E8EEFF;font:inherit;font-size:16px;padding:0 12px;margin:0;outline-color:#00E5FF\">\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:156px;display:flex;flex-direction:column;gap:6px\">\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8;margin-bottom:2px\">メンバー · 1〜6 人まで</span>\n<div style=\"height:46px;box-sizing:border-box;border:1px solid #15254D;background:rgba(10,19,40,.7);padding:0 12px;display:flex;align-items:center;gap:10px\">\n<span class=\"px\" style=\"font-size:8px;width:12px;color:#8A9AC8\">1</span>\n<span style=\"font-size:16px;line-height:1\">たまき</span>\n<span style=\"font-size:10px;line-height:16px;height:16px;padding:0 6px;border:1px solid #00E5FF;color:#9FF4FF\">代表 · あなた</span>\n<svg viewBox=\"0 0 16 16\" width=\"18\" height=\"18\" role=\"img\" aria-label=\"OK\" style=\"margin-left:auto\"><path d=\"M3 8.5l3.2 3L13 4.5\" fill=\"none\" stroke=\"#3DF29A\" stroke-width=\"2\"></path></svg>\n</div>\n<sc-for list=\"{{rows}}\" as=\"r\" hint-placeholder-count=\"5\">\n<div style=\"height:46px;box-sizing:border-box;border:1px solid {{r.bd}};background:rgba(10,19,40,.7);padding:0 8px 0 12px;display:flex;align-items:center;gap:10px\">\n<span class=\"px\" style=\"font-size:8px;width:12px;flex:none;color:#8A9AC8\">{{r.no}}</span>\n<sc-if value=\"{{r.locked}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"flex:1;min-width:0;font-size:16px;line-height:1\">{{r.value}}</span></sc-if>\n<sc-if value=\"{{r.open}}\" hint-placeholder-val=\"{{ true }}\"><input type=\"text\" value=\"{{r.value}}\" onInput=\"{{r.set}}\" aria-label=\"{{r.aria}}\" placeholder=\"{{r.ph}}\" style=\"flex:1;min-width:0;height:36px;box-sizing:border-box;border:0;border-bottom:1px solid #2A3A66;background:transparent;color:#E8EEFF;font:inherit;font-size:16px;padding:0 4px;margin:0;outline-color:#00E5FF\"></sc-if>\n<span style=\"flex:none;font-size:11px;line-height:1;color:{{r.ink}};white-space:nowrap;min-width:18px;text-align:right\">{{r.st}}</span>\n</div>\n</sc-for>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:504px;display:flex;flex-direction:column;gap:6px;font-size:11px;line-height:1.5;color:#8A9AC8\">\n<span>おまかせの子は 12/24 0:00 にランダムなチームへ入る</span>\n<span>本陣の場所と色は申請したときに決まる · 申請したら取り下げはできない</span>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px\">\n<sc-if value=\"{{ready}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{send}}\" style=\"width:100%;height:48px;border:0;margin:0;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);font:inherit;font-size:15px;cursor:pointer\">{{sendText}}</button></sc-if>\n<sc-if value=\"{{notReady}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"height:48px;box-sizing:border-box;border:1.5px solid #2A3A66;color:#5A6A96;display:flex;align-items:center;justify-content:center;font-size:13px\">{{waitText}}</div></sc-if>\n</div>\n</sc-if>\n\n<sc-if value=\"{{sent}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"position:absolute;left:12px;right:12px;top:70px;box-sizing:border-box;border:1.5px solid #FF5068;background:#0A1328;box-shadow:0 0 22px rgba(255,80,104,.22);padding:18px 16px;display:flex;flex-direction:column;gap:14px\">\n<div style=\"display:flex;align-items:center;gap:10px\">\n<svg viewBox=\"0 0 5 5\" width=\"20\" height=\"20\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z\" fill=\"#FF5068\"></path></svg>\n<div style=\"display:flex;flex-direction:column;gap:6px\">\n<span style=\"font-size:20px;line-height:1\">{{name}}</span>\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">本陣の色 紅</span>\n</div>\n<span style=\"margin-left:auto;font-size:11px;line-height:18px;height:18px;padding:0 7px;border:1px solid #FFD84A;color:#FFE79A\">名前は先生の確認待ち</span>\n</div>\n<div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px\">\n<sc-for list=\"{{members}}\" as=\"m\" hint-placeholder-count=\"6\"><div style=\"height:40px;box-sizing:border-box;border:1px {{m.line}} {{m.bd}};background:{{m.bg}};padding:0 10px;display:flex;align-items:center;gap:8px\"><span style=\"font-size:14px;line-height:1;color:{{m.ink}}\">{{m.name}}</span><span style=\"font-size:10px;line-height:1;color:#8A9AC8\">{{m.tag}}</span></div></sc-for>\n</div>\n<span style=\"font-size:11px;line-height:1.5;color:#8A9AC8\">{{sentNote}}</span>\n</div>\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px;display:flex;flex-direction:column;gap:8px\">\n<span style=\"font-size:10px;line-height:1.4;color:#8A9AC8\">空きがあるあいだ、代表がメンバーを足せる（12/24 0:00 まで）· 取り下げはできない</span>\n<sc-if value=\"{{hasRoom}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{more}}\" style=\"width:100%;height:48px;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);margin:0;background:#0A1328;color:#E8EEFF;font:inherit;font-size:14px;cursor:pointer\">メンバーを足す</button></sc-if>\n</div>\n</sc-if>\n\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\ninput::placeholder{color:#4A5A86}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const s = this.state || {};
    // 見本の名簿（ニックネーム → 申請に入れられるか）
    const R = { 'みお': 'ok', 'そうた': 'ok', 'りこ': 'ok', 'けんと': 'ok', 'さき': 'ok', 'ゆうと': 'ok', 'はると': 'taken', 'ゆい': 'grade', 'たまき': 'self' };
    const ST = { ok: ['✓', '#3DF29A'], none: ['見つからない', '#FF8A9C'], taken: ['ほかのチーム', '#FFB86B'], grade: ['高3・既卒のみ', '#FFB86B'], dup: ['重複', '#FF8A9C'], self: ['代表と同じ', '#FF8A9C'] };
    const mem = [0, 1, 2, 3, 4].map((i) => s['m' + i] ?? ((this.props.demo ?? '入力の途中') === '申請できる' ? ['みお', 'そうた', '', '', ''] : ['みお', 'はると', '', '', ''])[i]);
    const name = s.name ?? '紅潮丸';
    const lockedN = s.lockedN || 0;   // 申請済みの人数（代表を除く）。足すときは前の子は変えられない
    const stOf = (v, i) => {
      const t = String(v || '').trim();
      if (!t) return '';
      if (mem.some((x, j) => j !== i && String(x || '').trim() === t)) return 'dup';
      return R[t] || 'none';
    };
    const sts = mem.map(stOf);
    const rows = mem.map((v, i) => {
      const k = sts[i], st = ST[k] || ['', '#8A9AC8'], locked = i < lockedN;
      return {
        no: String(i + 2), value: v, st: locked ? '' : st[0], ink: st[1], bd: !locked && k && k !== 'ok' ? 'rgba(255,80,104,.6)' : '#15254D',
        locked, open: !locked, ph: i === 0 ? 'ニックネーム' : 'ニックネーム（なくてもよい）',
        aria: (i + 2) + ' 人目のニックネーム',
        set: (e) => this.setState({ ['m' + i]: e && e.target ? e.target.value : '' })
      };
    });
    const filled = sts.filter((k) => k).length, bad = sts.filter((k) => k && k !== 'ok').length;
    const ok = !!name.trim() && bad === 0 && (lockedN === 0 || filled > lockedN);
    const sent = !!s.sent;
    const names = ['たまき'].concat(mem.filter((m) => String(m || '').trim()));
    const members = [0, 1, 2, 3, 4, 5].map((i) => i < names.length
      ? { name: names[i], tag: i === 0 ? '代表' : '', line: 'solid', bd: '#15254D', bg: '#050B1C', ink: '#E8EEFF' }
      : { name: '空き', tag: '', line: 'dashed', bd: '#2A3A66', bg: 'transparent', ink: '#5A6A96' });
    const room = 6 - names.length;
    return {
      form: !sent, sent, name, nameLen: String([...name].length),
      setName: (e) => { if (!lockedN) this.setState({ name: e && e.target ? e.target.value : '' }); },
      rows, ready: ok, notReady: !ok,
      sendText: lockedN ? 'メンバーを足す' : '申請する（' + (filled + 1) + ' 人）',
      waitText: !name.trim() ? 'チーム名を入れる' : bad ? '× の名前を直す' : '足す子を入れる',
      send: () => this.setState({ sent: true, lockedN: filled }),
      more: () => this.setState({ sent: false }),
      members, hasRoom: room > 0,
      sentNote: (names.length - 1 > 0 ? (names.length - 1) + ' 人にお知らせを送りました。' : '') + (room > 0 ? '空き ' + room + ' 人は 12/24 0:00 に「参加する」を押した子から入る。' : '6 人そろった。') + '12:00 からドラフト'
    };
  }
}
      return Component;
    },
  },
  "P02_join": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<button type=\"button\" aria-label=\"閉じる\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center;margin:0;padding:0;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></button>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">JOIN</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">参加</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:1.3;color:#8A9AC8;text-align:right\">開始 12/25 0:00</span>\n</div>\n\n<sc-if value=\"{{askJoin}}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"position:absolute;left:12px;right:12px;top:64px;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);padding:16px;display:flex;flex-direction:column;gap:10px\">\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">{{askEyebrow}}</span>\n<span style=\"font-size:22px;line-height:1\">{{askTitle}}</span>\n<span style=\"font-size:12px;line-height:1.5;color:#B8C4E8\">{{askNote}}</span>\n</div>\n</sc-if>\n\n<sc-if value=\"{{showCard}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"position:absolute;left:12px;right:12px;top:64px;box-sizing:border-box;border:1.5px solid {{c.c}};background:#0A1328;box-shadow:0 0 22px {{c.glow}};padding:16px;display:flex;flex-direction:column;gap:12px\">\n<span style=\"font-size:11px;line-height:1;color:#8A9AC8\">{{cardEyebrow}}</span>\n<div style=\"display:flex;align-items:center;gap:10px\">\n<svg viewBox=\"0 0 5 5\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{c.g}}\" fill=\"{{c.c}}\"></path></svg>\n<span style=\"font-size:24px;line-height:1\">{{c.name}}</span>\n</div>\n<div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:#15254D;border:1px solid #15254D\">\n<div style=\"background:#050B1C;padding:8px 10px;display:flex;flex-direction:column;gap:5px\"><span style=\"font-size:10px;line-height:1;color:#8A9AC8\">人数</span><span class=\"rj\" style=\"font-size:20px;font-weight:700;line-height:1\">{{c.n}}</span></div>\n<div style=\"background:#050B1C;padding:8px 10px;display:flex;flex-direction:column;gap:5px\"><span style=\"font-size:10px;line-height:1;color:#8A9AC8\">{{c.midLabel}}</span><span style=\"font-size:14px;line-height:20px\">{{c.mid}}</span></div>\n<div style=\"background:#050B1C;padding:8px 10px;display:flex;flex-direction:column;gap:5px\"><span style=\"font-size:10px;line-height:1;color:#8A9AC8\">コマ</span><span style=\"font-size:14px;line-height:20px\">本陣から</span></div>\n</div>\n<span style=\"font-size:11px;line-height:1.5;color:#8A9AC8\">{{cardNote}}</span>\n</div>\n</sc-if>\n\n<div style=\"position:absolute;left:12px;right:12px;top:{{tableTop}};display:flex;flex-direction:column;gap:6px\">\n<div style=\"display:flex;font-size:11px;line-height:1;color:#8A9AC8;padding:0 12px\"><span style=\"flex:1\">チーム</span><span style=\"width:56px;text-align:right\">人数</span><span style=\"width:80px;text-align:right\">{{col3}}</span></div>\n<sc-for list=\"{{teams}}\" as=\"t\" hint-placeholder-count=\"6\">\n<div style=\"height:44px;position:relative;box-sizing:border-box;border:1px solid {{t.bd}};background:{{t.bg}};padding:0 12px 0 16px;display:flex;align-items:center;gap:8px\">\n<span aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;bottom:0;width:4px;background:{{t.c}}\"></span>\n<svg viewBox=\"0 0 5 5\" width=\"10\" height=\"10\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"{{t.g}}\" fill=\"{{t.c}}\"></path></svg>\n<span style=\"flex:1;min-width:0;font-size:14px;line-height:1;white-space:nowrap\">{{t.name}}<span style=\"font-size:10px;color:#9FF4FF;margin-left:6px\">{{t.mine}}</span></span>\n<span class=\"rj\" style=\"width:56px;text-align:right;font-size:18px;font-weight:700;line-height:1\">{{t.n}}</span>\n<span style=\"width:80px;text-align:right;font-size:12px;line-height:1;color:{{t.c3ink}}\">{{t.c3}}</span>\n</div>\n</sc-for>\n<span style=\"font-size:10px;line-height:1.5;color:#8A9AC8;padding:4px 2px 0\">{{tableNote}}</span>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px\">\n<sc-if value=\"{{askJoin}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{join}}\" style=\"width:100%;height:48px;border:0;margin:0;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);font:inherit;font-size:15px;cursor:pointer\">参加する（チームはおまかせ）</button></sc-if>\n<sc-if value=\"{{showCard}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" style=\"width:100%;height:48px;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);margin:0;background:#0A1328;color:#E8EEFF;font:inherit;font-size:14px;cursor:pointer\">{{doneBtn}}</button></sc-if>\n</div>\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const s = this.state || {}, after = (this.props.mode ?? '').startsWith('締め切り');
    const T = {
      beni: { name: '紅潮丸', c: '#FF5068', g: 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z' },
      haku: { name: '白鯨', c: '#EAF0FF', g: 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v1H0zM1 3h3v1H1zM2 4h1v1H2z' },
      kin: { name: '金波', c: '#FFD84A', g: 'M2 0h1v1H2zM0 1h5v1H0zM1 2h3v1H1zM1 3h1v1H1zM3 3h1v1H3zM0 4h1v1H0zM4 4h1v1H4z' },
      ao: { name: '青嵐', c: '#4F8BFF', g: 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z' },
      waka: { name: '若潮', c: '#3DF29A', g: 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z' },
      fuji: { name: '藤波', c: '#C77DFF', g: 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM1 2h3v1H1zM0 4h5v1H0z' }
    };
    const joined = !!s.joined;
    // 受付中: 申請した人数（6 人に足りない分は 12/24 0:00 に「参加する」を押した子から補充）
    // 締め切りのあと: 補充済み（押した子が多ければ 6 人を超える）→ いま押すと人数のいちばん少ないチームへ
    let list = after
      ? [['beni', 7], ['haku', 6], ['kin', 6], ['ao', 7], ['waka', 7], ['fuji', 6]]
      : [['beni', 4], ['haku', 6], ['kin', 2], ['ao', 5], ['waka', 3], ['fuji', 6]];
    const mine = after && joined ? 'haku' : null;
    if (mine) list = list.map(([k, n]) => [k, k === mine ? n + 1 : n]);
    const teams = list.map(([k, n]) => {
      const t = T[k], me = k === mine, room = 6 - n;
      return {
        name: t.name, c: t.c, g: t.g, n: String(n), mine: me ? 'あなた' : '',
        c3: after ? (me ? '入った' : '') : room > 0 ? 'あと ' + room + ' 人' : 'そろった', c3ink: after ? '#9FF4FF' : room > 0 ? '#FFE79A' : '#5A6A96',
        bd: me ? '#00E5FF' : '#15254D', bg: me ? '#0C1B3A' : '#0A1328'
      };
    });
    const short = list.reduce((a, [, n]) => a + Math.max(0, 6 - n), 0);
    const showCard = joined, my = T[mine || 'haku'];
    return {
      askJoin: !joined, showCard,
      askEyebrow: after ? 'チームの申請は締め切り' : 'チームを作らずに参加',
      askTitle: 'おまかせで参加',
      askNote: after ? '1 人で参加できる · ランダムなチームに入る（6 人を超えても入る）' : '12/24 0:00 にランダムなチームへ入る · いま足りないのは ' + short + ' 人 · 多ければ 6 人を超えて入る',
      c: after
        ? { name: my.name, c: my.c, g: my.g, glow: 'rgba(234,240,255,.18)', n: '7 人', midLabel: 'チーム', mid: 'ランダム', eyebrow: '' }
        : { name: '補充の候補', c: '#00E5FF', g: 'M2 0h1v5H2zM0 2h5v1H0z', glow: 'rgba(0,229,255,.2)', n: '—', midLabel: '決まる時刻', mid: '12/24 0:00', eyebrow: '' },
      cardEyebrow: after ? 'チームに入りました' : '参加を受け付けました',
      cardNote: after ? 'ドラフトのあとならチームのバフも使える · チームはあとから変えられない' : '0:00 に入ったチームをお知らせ · 12:00 からのドラフトはチームの子と一緒に',
      tableTop: showCard ? '300px' : '204px',
      col3: after ? '' : '空き',
      teams,
      tableNote: after ? '1 日の回数は人数によって決める（相談中）' : '申請は 1〜6 人 · 空きは代表があとから足せる · 残りは「参加する」の子から',
      doneBtn: after ? 'チームの子を見る' : '閉じる',
      join: () => this.setState({ joined: true })
    };
  }
}
      return Component;
    },
  },
  "P03_draft": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<button type=\"button\" aria-label=\"閉じる\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center;margin:0;padding:0;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></button>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">DRAFT</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">チームのバフ</span>\n</h1>\n<span style=\"margin-left:auto;font-size:11px;line-height:1.3;color:#8A9AC8;text-align:right\">12/24 12:00〜24:00<br>いま 13:05</span>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:64px;height:64px;box-sizing:border-box;border:1.5px solid {{band.bd}};background:#0A1328;box-shadow:0 0 22px {{band.glow}};padding:0 14px;display:flex;align-items:center;gap:12px\">\n<div style=\"display:flex;flex-direction:column;gap:7px;min-width:0\">\n<span style=\"font-size:17px;line-height:1\">{{band.title}}</span>\n<span style=\"font-size:11px;line-height:1.2;color:#8A9AC8\">{{band.sub}}</span>\n</div>\n<div style=\"margin-left:auto;display:flex;flex-direction:column;align-items:flex-end;gap:5px\">\n<span style=\"font-size:10px;line-height:1;color:#8A9AC8\">{{band.clockLabel}}</span>\n<span class=\"rj\" style=\"font-size:24px;font-weight:700;line-height:1;color:{{band.clockInk}}\">{{band.clock}}</span>\n</div>\n</div>\n\n<ol aria-label=\"ドラフトの順番（戦力の低い順）\" style=\"position:absolute;left:12px;right:12px;top:140px;margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px\">\n<sc-for list=\"{{order}}\" as=\"o\" hint-placeholder-count=\"6\">\n<li style=\"height:36px;position:relative;box-sizing:border-box;border:1px solid {{o.bd}};background:{{o.bg}};padding:0 10px 0 14px;display:flex;align-items:center;gap:8px\">\n<span aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;bottom:0;width:3px;background:{{o.c}}\"></span>\n<span class=\"px\" style=\"font-size:8px;width:10px;flex:none;color:#8A9AC8\">{{o.no}}</span>\n<svg viewBox=\"0 0 5 5\" width=\"10\" height=\"10\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"{{o.g}}\" fill=\"{{o.c}}\"></path></svg>\n<span style=\"font-size:13px;line-height:1;white-space:nowrap\">{{o.name}}</span>\n<span style=\"font-size:10px;line-height:1;color:#8A9AC8\">Lv{{o.lv}}</span>\n<span style=\"margin-left:auto;font-size:12px;line-height:1;color:{{o.stInk}};white-space:nowrap\">{{o.st}}</span>\n</li>\n</sc-for>\n</ol>\n\n<div style=\"position:absolute;left:12px;right:12px;top:392px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px\">\n<sc-for list=\"{{buffs}}\" as=\"b\" hint-placeholder-count=\"6\">\n<button type=\"button\" aria-pressed=\"{{b.on}}\" aria-disabled=\"{{b.dis}}\" onClick=\"{{b.pick}}\" style=\"height:56px;box-sizing:border-box;border:1.5px solid {{b.bd}};background:{{b.bg}};box-shadow:{{b.sh}};margin:0;padding:10px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:7px;color:#E8EEFF;font:inherit;text-align:left;cursor:pointer;opacity:{{b.op}}\">\n<span style=\"display:flex;align-items:center;gap:6px;width:100%\"><span style=\"font-size:17px;line-height:1\">{{b.name}}</span><span style=\"font-size:10px;line-height:1;color:#8A9AC8\">Lv{{b.lv}}</span></span>\n<span style=\"margin-top:auto;display:flex;align-items:center;gap:5px;font-size:10px;line-height:1;color:#8A9AC8;min-height:10px\"><sc-if value=\"{{b.taken}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 5 5\" width=\"9\" height=\"9\" aria-hidden=\"true\"><path shape-rendering=\"crispEdges\" d=\"{{b.tg}}\" fill=\"{{b.tc}}\"></path></svg></sc-if>{{b.by}}</span>\n</button>\n</sc-for>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;top:584px;box-sizing:border-box;border:1px solid #1C2C58;background:#081127;padding:10px 14px;display:flex;flex-direction:column;gap:6px\" aria-live=\"polite\">\n<span style=\"font-size:15px;line-height:1.2\">{{look.name}} <span style=\"font-size:10px;color:#8A9AC8\">Lv{{look.lv}}</span></span>\n<span style=\"font-size:12px;line-height:1.5;color:#C8D2F0\">{{look.text}}</span>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px;display:flex;flex-direction:column;gap:6px\">\n<span style=\"font-size:10px;line-height:1.4;color:#8A9AC8\">{{foot}}</span>\n<sc-if value=\"{{canGo}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" onClick=\"{{decide}}\" style=\"width:100%;height:48px;border:0;margin:0;background:#00E5FF;color:#031B24;box-shadow:0 0 12px rgba(0,229,255,.5);font:inherit;font-size:15px;cursor:pointer\">{{ctaText}}</button></sc-if>\n<sc-if value=\"{{noGo}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"height:48px;box-sizing:border-box;border:1.5px solid #2A3A66;color:#5A6A96;display:flex;align-items:center;justify-content:center;font-size:13px\">{{waitText}}</div></sc-if>\n</div>\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const s = this.state || {}, lead = (this.props.role ?? '代表') === '代表';
    const T = {
      fuji: { name: '藤波', c: '#C77DFF', g: 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM1 2h3v1H1zM0 4h5v1H0z' },
      waka: { name: '若潮', c: '#3DF29A', g: 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z' },
      beni: { name: '紅潮丸', c: '#FF5068', g: 'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z' },
      haku: { name: '白鯨', c: '#EAF0FF', g: 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v1H0zM1 3h3v1H1zM2 4h1v1H2z' },
      kin: { name: '金波', c: '#FFD84A', g: 'M2 0h1v1H2zM0 1h5v1H0zM1 2h3v1H1zM1 3h1v1H1zM3 3h1v1H3zM0 4h1v1H0zM4 4h1v1H4z' },
      ao: { name: '青嵐', c: '#4F8BFF', g: 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z' }
    };
    // 効果の説明は説明書の書き方（12-18 先生）。数字は Proxy newyear_play.js・newyear_item.js と同じ
    const DATES = ['12/29 と 1/2 の朝（2 回）', '12/28・12/31・1/3 の朝（3 回）', '12/27・12/29・12/31・1/2・1/4 の朝（5 回）'];
    const B = [
      { id: 'speed', name: '速攻', text: (n) => '自分のチームの子が敵のマスや中立のマスに挑戦するとき 1 問ごとの解答時間を ' + n + ' 秒短く数えます。速く答えたことになるので、タイムの点が上がります。自軍のマスの補強とボス戦には効きません。' },
      { id: 'wall', name: '鉄壁', text: (n) => '敵が自分のチームのマスに挑戦するとき守る側の支援が強くなります。狙われたマスの隣にある自分のチームのマス（本陣も数えます）1 つにつき、挑戦する子の解答時間が 1 問ごとに ' + (2 + n) + ' 秒長く数えられます（ふつうは 2 秒）。合計の上限は 10 秒のままです。狙われたマスが孤立しているときと、鶴翼の形で挑戦されたときは効果がありません。' },
      { id: 'link', name: '連携', text: (n) => '味方が付けた支援マークの効果が強くなります。支援マークは次の 1 回の挑戦の攻撃スコアをふつう 20% 上げますが、これが ' + (20 + 5 * n) + '% になります（支援の正答率が 60% より低いときは、その割合で小さくなります）。攻撃スコアの倍率の上限 1.5 倍は変わりません。' },
      { id: 'flank', name: '包囲術', text: (n) => '挟撃か鶴翼の形で敵のマスに挑戦したとき攻撃スコアはふつう 10% 上がりますが、これが ' + (10 + 5 * n) + '% になります。挟撃と鶴翼の効果は重なりません。攻撃スコアの倍率の上限 1.5 倍は変わりません。' },
      { id: 'pioneer', name: '開拓', text: (n) => '中立のマスを取るのに要る正答率が、ふつうの 60% から ' + [55, 50, 45][n - 1] + '% に下がります。敵のマスに挑戦するときの正答率 60% は変わりません。' },
      { id: 'logi', name: '兵站', text: (n) => [4, 3, 2][n - 1] + ' 日に 1 回、朝 5:00 に、自分のチームのだれか 1 人（ランダム）にアイテムが 1 つ届きます。届くのは ' + DATES[n - 1] + 'です。中身は劣勢のチームへの配布と同じ割合で決まります。' }
    ];
    const done = !!s.done, mine = s.pick !== undefined ? s.pick : ((this.props.pick ?? 'なし') === '速攻' ? 'speed' : null);
    // 戦力の低い順（見本）。藤波は 12:31・若潮は 12:48 に選んだ → 紅潮丸の番は 12:48 から 2 時間（時間切れは残りからランダム）
    const ORD = [
      { k: 'fuji', lv: 3, buff: 'logi' },
      { k: 'waka', lv: 3, buff: 'link' },
      { k: 'beni', lv: 2, me: true },
      { k: 'haku', lv: 2 },
      { k: 'kin', lv: 1 },
      { k: 'ao', lv: 1 }
    ];
    const myBuff = done ? mine : null;
    const takenBy = {};
    ORD.forEach((o) => { const b = o.me ? myBuff : o.buff; if (b) takenBy[b] = o.k; });
    const order = ORD.map((o, i) => {
      const t = T[o.k], b = o.me ? myBuff : o.buff, cur = (o.me && !done) || (o.k === 'haku' && done);
      const st = b ? B.find((x) => x.id === b).name + (o.auto ? '（自動）' : '') : cur ? '選択中' : '待ち';
      return { no: String(i + 1), name: t.name + (o.me ? '（あなた）' : ''), c: t.c, g: t.g, lv: String(o.lv), st, stInk: b ? '#E8EEFF' : cur ? '#00E5FF' : '#5A6A96', bd: o.me ? '#00E5FF' : '#15254D', bg: o.me ? '#0C1B3A' : '#0A1328' };
    });
    const myLv = 2, canPickNow = lead && !done;
    const buffs = B.map((b) => {
      const by = takenBy[b.id], taken = !!by && !(done && b.id === mine), on = (done ? myBuff : mine) === b.id;
      const dis = taken || !canPickNow;
      return {
        name: b.name, lv: String(myLv), taken, tg: taken ? T[by].g : '', tc: taken ? T[by].c : '#8A9AC8', by: taken ? T[by].name : on && done ? '紅潮丸' : '',
        on: on ? 'true' : 'false', dis: dis ? 'true' : 'false', op: taken ? '0.45' : '1',
        bd: on ? '#00E5FF' : '#15254D', bg: on ? '#0C1B3A' : '#0A1328', sh: on ? '0 0 14px rgba(0,229,255,.35)' : 'none',
        pick: () => { if (dis) { this.setState({ look: b.id }); return; } this.setState({ pick: on ? null : b.id, look: b.id }); }
      };
    });
    const chosen = B.find((b) => b.id === mine);
    // 説明の枠 = 最後に押したカード（取られたカードも押せば説明が出る）・押す前は選べる最初のカード
    const lk = B.find((b) => b.id === (s.look || mine)) || B.find((b) => !takenBy[b.id]) || B[0];
    const look = { name: lk.name, lv: String(myLv), text: lk.text(myLv) };
    const band = done
      ? { title: chosen.name + ' Lv2 に決まった', sub: '次は 白鯨 の番 · 全員に見える', clockLabel: '決めた時刻', clock: '13:05', clockInk: '#E8EEFF', bd: '#3DF29A', glow: 'rgba(61,242,154,.18)' }
      : { title: 'あなたのチームの番', sub: lead ? 'あなたは代表 · 13:48 まで代表だけ' : '代表のたまきが選んでいる · 13:48 からあなたも', clockLabel: '残り', clock: '1:43:10', clockInk: '#00E5FF', bd: '#00E5FF', glow: 'rgba(0,229,255,.2)' };
    return {
      band, order, buffs, look, myLv: String(myLv),
      canGo: canPickNow && !!mine, noGo: !(canPickNow && !!mine),
      ctaText: chosen ? chosen.name + ' Lv2 に決める' : '',
      waitText: done ? '決定済み' : !lead ? '13:48 から選べる' : 'バフを 1 つ選ぶ',
      foot: '戦力の低いチームから 1 チーム 2 時間 · 前のチームが決めたらすぐ次 · 時間切れは残りからランダム · 同じバフは選べない',
      decide: () => this.setState({ done: true })
    };
  }
}
      return Component;
    },
  },
  "U00_manual": {
    tpl: "<div style=\"width:390px;height:844px;position:relative;overflow:hidden;background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF;font-family:'DotGothic16','Hiragino Sans',sans-serif\">\n\n<div style=\"position:absolute;left:12px;right:12px;top:10px;height:44px;display:flex;align-items:center;gap:12px\">\n<button type=\"button\" aria-label=\"閉じる\" onClick=\"{{ $close }}\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;box-shadow:0 0 20px rgba(0,229,255,.14);display:flex;align-items:center;justify-content:center;margin:0;padding:0;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"#E8EEFF\" stroke-width=\"1.6\"></path></svg></button>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:7px;font-weight:400\">\n<span class=\"px\" style=\"font-size:10px;line-height:1;letter-spacing:.14em;color:#E8EEFF\">HOW TO PLAY</span>\n<span style=\"font-size:12px;line-height:1;color:#8A9AC8\">遊び方</span>\n</h1>\n<span style=\"margin-left:auto;display:flex;align-items:baseline;gap:4px;color:#8A9AC8\"><span class=\"rj\" style=\"font-size:22px;font-weight:700;line-height:1;color:#FFE79A\">{{cno}}</span><span class=\"rj\" style=\"font-size:14px;font-weight:600;line-height:1\">/ 12</span></span>\n</div>\n\n<div style=\"position:absolute;left:58px;top:64px;width:273px;height:591px;overflow:hidden;background:#02050E;outline:1.5px solid rgba(0,229,255,.5);box-shadow:0 0 24px rgba(0,229,255,.16)\">\n<div style=\"position:absolute;left:0;top:0;width:390px;height:844px;transform:scale(.7);transform-origin:0 0\">\n<div aria-hidden=\"true\" style=\"position:absolute;inset:0;pointer-events:none\">\n<sc-if value=\"{{sc.v0}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"P00_choose\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v1}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"P01_apply\" demo=\"申請できる\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v2}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"P02_join\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v3}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"N01_entry_invite\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v4}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"N02_invite\" pick=\"なし\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v5}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"N02_invite\" pick=\"りこ\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v6}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"N03_line_card\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v7}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"N04_invited\" state=\"入れる\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v8}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"P03_draft\" pick=\"なし\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v9}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"P03_draft\" pick=\"速攻\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v10}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M01_cell_sheet\" ex=\"なにも選ばない\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v11}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M01_cell_sheet\" ex=\"敵のマス（攻撃）\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v12}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M02_brief\" kind=\"占領（中立のマス）\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v13}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M02_brief\" kind=\"攻撃（敵のマス）\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v14}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M10_capture\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v15}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M12_items\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v16}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M13_item_target\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v17}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"I02_ikki_list\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v18}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"I04_ikki_battle\" still=\"{{ true }}\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v19}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"I06_ikki_win\" res=\"勝ち\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v20}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M11_boss_cell\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v21}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M05_boss_entry\" st=\"挑める\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v22}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"K03c_boss_thumb\" still=\"{{ true }}\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v23}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M08_boss_play\" scene=\"攻撃（共テの単問）\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v24}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M09_boss_down\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v25}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:2120px\"><dc-import name=\"Y04_kokaiki_shukko\" hint-size=\"390px,2120px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v26}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:1060px\"><dc-import name=\"Y05_kokaiki_yokuasa\" hint-size=\"390px,1060px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v27}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:844px\"><dc-import name=\"M07_parts\" hint-size=\"390px,844px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v28}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:1944px\"><dc-import name=\"Y06_kokaiki_osame\" hint-size=\"390px,1944px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v29}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-0px;width:390px;height:1800px\"><dc-import name=\"J4_ny_result\" who=\"優勝チーム・6 日以上（お年玉）\" hint-size=\"390px,1800px\"></dc-import></div></div></sc-if>\n<sc-if value=\"{{sc.v30}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\"><div style=\"position:absolute;left:0;top:-956px;width:390px;height:1800px\"><dc-import name=\"J4_ny_result\" who=\"優勝チーム・6 日以上（お年玉）\" hint-size=\"390px,1800px\"></dc-import></div></div></sc-if>\n\n<sc-if value=\"{{sc.FLOW}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\" style=\"background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF\">\n<div style=\"position:absolute;left:16px;top:28px;display:flex;flex-direction:column;gap:10px\"><span class=\"px\" style=\"font-size:10px;letter-spacing:.14em;color:#00E5FF\">SCHEDULE</span><span style=\"font-size:24px;line-height:1\">イベントの流れ</span></div>\n<span aria-hidden=\"true\" style=\"position:absolute;left:28px;top:124px;width:2px;height:660px;background:#15254D\"></span>\n<sc-for list=\"{{flow}}\" as=\"f\" hint-placeholder-count=\"8\"><div class=\"row\" style=\"top:{{f.top}}\">\n<span aria-hidden=\"true\" style=\"position:absolute;left:11px;top:13px;width:10px;height:10px;background:{{f.c}};box-shadow:0 0 8px {{f.c}}\"></span>\n<span style=\"display:flex;align-items:baseline;gap:10px\"><span class=\"rj\" style=\"font-size:16px;font-weight:700;line-height:1;color:{{f.c}};white-space:nowrap\">{{f.d}}</span><span style=\"font-size:15px;line-height:1\">{{f.t}}</span></span>\n<span style=\"font-size:11px;line-height:1.45;color:#B8C4E8\">{{f.x}}</span>\n</div></sc-for>\n</div></sc-if>\n\n<sc-if value=\"{{sc.FORM}}\" hint-placeholder-val=\"{{ false }}\"><div class=\"scr\" style=\"background:linear-gradient(180deg,#0A1636 0%,#050B1C 45%,#02050E 100%);color:#E8EEFF\">\n<div style=\"position:absolute;left:16px;right:16px;top:28px;display:flex;flex-direction:column;gap:10px\"><span class=\"px\" style=\"font-size:10px;letter-spacing:.14em;color:#00E5FF\">FORMATION</span><span style=\"font-size:34px;line-height:1\">{{fm.name}}</span><span style=\"font-size:18px;line-height:1.3;color:#FFE79A\">{{fm.eff}}</span></div>\n<sc-for list=\"{{fm.cells}}\" as=\"h\" hint-placeholder-count=\"19\"><div class=\"hex\" style=\"left:{{h.l}};top:{{h.t}};background:{{h.bd}};filter:{{h.glow}}\"><span style=\"background:{{h.bg}}\">{{h.txt}}</span></div></sc-for>\n<div style=\"position:absolute;left:16px;right:16px;top:600px;display:flex;gap:14px;font-size:12px;line-height:1;color:#B8C4E8\">\n<span style=\"display:flex;align-items:center;gap:6px\"><span style=\"width:12px;height:12px;background:#FF5068\"></span>自軍</span>\n<span style=\"display:flex;align-items:center;gap:6px\"><span style=\"width:12px;height:12px;background:#1F5FA8;box-shadow:inset 0 0 0 1.5px #4FC3FF\"></span>敵</span>\n<span style=\"display:flex;align-items:center;gap:6px\"><span style=\"width:12px;height:12px;background:#1F5FA8;box-shadow:inset 0 0 0 2px #FFFFFF\"></span>狙うマス</span>\n<span style=\"display:flex;align-items:center;gap:6px\"><span style=\"width:12px;height:12px;background:#0A1328;box-shadow:inset 0 0 0 1px #2A3A66\"></span>中立</span>\n</div>\n<p style=\"position:absolute;left:16px;right:16px;top:640px;margin:0;font-size:15px;line-height:1.6;color:#E8EEFF\">{{fm.note}}</p>\n</div></sc-if>\n</div>\n\n<div class=\"spot\" style=\"left:{{sp.l}};top:{{sp.t}};width:{{sp.w}};height:{{sp.h}};opacity:{{sp.o}}\"></div>\n<div class=\"tap\" aria-hidden=\"true\" style=\"left:{{tp.l}};top:{{tp.t}};opacity:{{tp.o}}\"><span class=\"ring\"></span><span class=\"dot\"></span></div>\n</div>\n</div>\n\n<div role=\"region\" aria-label=\"字幕\" aria-live=\"polite\" style=\"position:absolute;left:12px;right:12px;top:664px;height:98px;box-sizing:border-box;border:1.5px solid #2A3A66;background:rgba(5,11,28,.92);padding:10px 12px;display:flex;flex-direction:column;gap:7px\">\n<div aria-hidden=\"true\" style=\"display:flex;gap:3px\"><sc-for list=\"{{segs}}\" as=\"g\" hint-placeholder-count=\"5\"><span class=\"seg\" style=\"flex:1;display:block;height:3px;background:#2A3A66;overflow:hidden\"><span class=\"{{g.cls}}\" style=\"display:block;height:3px;background:#00E5FF;transform-origin:0 50%;transform:scaleX({{g.x}});animation-name:{{g.an}};animation-duration:{{g.dur}}\"></span></span></sc-for></div>\n<div style=\"display:flex;align-items:center;gap:8px\"><span class=\"rj\" style=\"font-size:13px;font-weight:700;line-height:1;color:#00E5FF\">{{cno}}</span><span style=\"font-size:12px;line-height:1;color:#8A9AC8\">{{ctitle}}</span><span class=\"rj\" style=\"margin-left:auto;font-size:13px;font-weight:600;line-height:1;color:#8A9AC8\">{{sno}} / {{sn}}</span></div>\n<p style=\"margin:0;font-size:14px;line-height:1.5;color:#FFFFFF\">{{cap}}</p>\n</div>\n\n<div style=\"position:absolute;left:12px;right:12px;bottom:12px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px\">\n<button type=\"button\" class=\"ctl\" onClick=\"{{prev}}\" disabled=\"{{prevDis}}\" aria-label=\"まえへ\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M3 3v10M13 3L6 8l7 5z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.4\"></path></svg>まえ</button>\n<button type=\"button\" class=\"ctl\" onClick=\"{{toggle}}\" aria-label=\"{{playLabel}}\" style=\"border-color:#00E5FF;box-shadow:0 0 12px rgba(0,229,255,.35)\"><sc-if value=\"{{playing}}\" hint-placeholder-val=\"{{ true }}\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M4 3h3v10H4zM9 3h3v10H9z\" fill=\"currentColor\"></path></svg></sc-if><sc-if value=\"{{paused}}\" hint-placeholder-val=\"{{ false }}\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M4 2l10 6-10 6z\" fill=\"currentColor\"></path></svg></sc-if>{{playLabel}}</button>\n<button type=\"button\" class=\"ctl\" onClick=\"{{next}}\" disabled=\"{{nextDis}}\" aria-label=\"つぎへ\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M13 3v10M3 3l7 5-7 5z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.4\"></path></svg>つぎ</button>\n<button type=\"button\" class=\"ctl\" onClick=\"{{openToc}}\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M2 4h12M2 8h12M2 12h12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"></path></svg>もくじ</button>\n<sc-if value=\"{{canApply}}\" hint-placeholder-val=\"{{ true }}\"><button type=\"button\" class=\"ctl\" onClick=\"{{goApply}}\" style=\"border-color:#00E5FF;background:#00E5FF;color:#02050E\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M3 2v13M3 3h10l-3 3 3 3H3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"></path></svg>申請</button></sc-if><sc-if value=\"{{noApply}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" class=\"ctl\" onClick=\"{{openRules}}\" style=\"border-color:rgba(255,216,107,.6);color:#FFE79A\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M1.5 3.5h5l1.5 1.2 1.5-1.2h5v9h-5L8 13.7 6.5 12.5h-5z M8 4.7v9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"></path></svg>きまり</button></sc-if>\n</div>\n\n<sc-if value=\"{{showToc}}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"dialog\" aria-label=\"もくじ\" style=\"position:absolute;left:0;right:0;top:60px;bottom:0;background:rgba(2,5,14,.97);padding:8px 12px 12px;box-sizing:border-box;display:flex;flex-direction:column;gap:6px\">\n<div style=\"display:flex;align-items:center;height:40px\"><span class=\"px\" style=\"font-size:9px;letter-spacing:.14em;color:#00E5FF\">CHAPTERS</span><span style=\"margin-left:10px;font-size:15px\">もくじ</span><button type=\"button\" onClick=\"{{closeAll}}\" aria-label=\"もくじを閉じる\" style=\"margin-left:auto;width:44px;height:40px;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;color:#E8EEFF;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"></path></svg></button></div>\n<sc-for list=\"{{toc}}\" as=\"c\" hint-placeholder-count=\"12\"><button type=\"button\" onClick=\"{{c.go}}\" style=\"height:52px;box-sizing:border-box;margin:0;padding:0 12px;border:1px solid {{c.bd}};background:{{c.bg}};color:#E8EEFF;font-family:inherit;display:flex;align-items:center;gap:12px;text-align:left;cursor:pointer\"><span class=\"rj\" style=\"width:22px;font-size:18px;font-weight:700;line-height:1;color:#00E5FF\">{{c.no}}</span><span style=\"flex:1;font-size:15px;line-height:1\">{{c.title}}</span><span style=\"font-size:11px;line-height:1;color:#8A9AC8\">{{c.len}}</span></button></sc-for>\n</div>\n</sc-if>\n\n<sc-if value=\"{{showRules}}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"dialog\" aria-label=\"きまり\" style=\"position:absolute;left:0;right:0;top:60px;bottom:0;background:rgba(2,5,14,.97);padding:8px 12px 12px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px\">\n<div style=\"display:flex;align-items:center;height:40px;flex:none\"><span class=\"px\" style=\"font-size:9px;letter-spacing:.14em;color:#FFD86B\">RULES</span><span style=\"margin-left:10px;font-size:15px;color:#FFE79A\">{{ctitle}} のきまり</span><button type=\"button\" onClick=\"{{closeAll}}\" aria-label=\"きまりを閉じる\" style=\"margin-left:auto;width:44px;height:40px;border:1.5px solid rgba(255,216,107,.6);background:#0A1328;color:#FFE79A;cursor:pointer\"><svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"></path></svg></button></div>\n<ul style=\"flex:1;min-height:0;overflow-y:auto;margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px\">\n<sc-for list=\"{{rules}}\" as=\"r\" hint-placeholder-count=\"5\"><li style=\"display:flex;gap:8px;font-size:13px;line-height:1.65\"><span aria-hidden=\"true\" style=\"flex:none;width:6px;height:6px;margin-top:8px;background:#FF5068\"></span><span>{{r.t}}</span></li></sc-for>\n</ul>\n</div>\n</sc-if>\n\n</div>",
    css: "body{margin:0}\n.px{font-family:'Press Start 2P',monospace}\n.rj{font-family:'Rajdhani','DotGothic16',sans-serif}\n.scr{position:absolute;left:0;top:0;width:390px;height:844px;overflow:hidden;animation:scrIn .4s ease-out both}\n@keyframes scrIn{from{transform:translateX(24px);opacity:0}to{transform:none;opacity:1}}\n.spot{position:absolute;box-sizing:border-box;border:3px solid #FFD86B;border-radius:6px;box-shadow:0 0 0 2000px rgba(2,5,14,.58),0 0 22px rgba(255,216,107,.8);pointer-events:none;transition:left .45s ease,top .45s ease,width .45s ease,height .45s ease,opacity .3s}\n.tap{position:absolute;width:40px;height:40px;pointer-events:none;transition:left .5s ease,top .5s ease,opacity .3s}\n.tap .dot{position:absolute;left:10px;top:10px;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 0 0 3px #00E5FF,0 0 14px rgba(0,229,255,.9)}\n.tap .ring{position:absolute;left:0;top:0;width:40px;height:40px;box-sizing:border-box;border-radius:50%;border:3px solid #00E5FF;animation:ring 1.3s ease-out .5s infinite}\n@keyframes ring{from{transform:scale(.4);opacity:1}to{transform:scale(1.8);opacity:0}}\n.seg>span.run{animation-timing-function:linear;animation-fill-mode:both}\n@keyframes segA{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n@keyframes segB{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n.ctl{height:48px;box-sizing:border-box;margin:0;border:1.5px solid rgba(0,229,255,.5);background:#0A1328;color:#E8EEFF;font-family:inherit;font-size:11px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer}\n.ctl:disabled{border-color:#2A3A66;color:#5A6A96;cursor:default}\n.hex{position:absolute;width:80px;height:69.3px;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%);transition:background-color .4s}\n.hex>span{position:absolute;inset:3px;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%);display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;color:#FFFFFF;transition:background-color .4s}\n.row{position:absolute;left:12px;right:12px;height:76px;box-sizing:border-box;border:1px solid #15254D;background:rgba(10,19,40,.7);padding:10px 12px 0 30px;display:flex;flex-direction:column;gap:5px}\n@media (prefers-reduced-motion:reduce){.scr,.tap .ring,.seg>span.run{animation:none}.spot,.tap,.hex,.hex>span{transition:none}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  data() {
    if (!this._d) this._d = {
      STEPS: [{"c": 1, "k": 0, "n": 7, "s": "FLOW", "v": "FLOW", "p": {}, "spot": [12, 120, 366, 76], "tap": null, "t": "12/22 0:00 から申請。チームを作るかおまかせで参加する", "dur": 5046}, {"c": 1, "k": 1, "n": 7, "s": "FLOW", "v": "FLOW", "p": {}, "spot": [12, 204, 366, 76], "tap": null, "t": "12/24 0:00 に締め切り。おまかせの子がランダムなチームに入る", "dur": 5406}, {"c": 1, "k": 2, "n": 7, "s": "FLOW", "v": "FLOW", "p": {}, "spot": [12, 288, 366, 76], "tap": null, "t": "12/24 12:00〜24:00 にドラフトでチームのバフを選ぶ", "dur": 4842}, {"c": 1, "k": 3, "n": 7, "s": "FLOW", "v": "FLOW", "p": {}, "spot": [12, 372, 366, 76], "tap": null, "t": "12/25 0:00 に開戦", "dur": 3400}, {"c": 1, "k": 4, "n": 7, "s": "FLOW", "v": "FLOW", "p": {}, "spot": [12, 456, 366, 76], "tap": null, "t": "毎朝 5:00 に 1 日が切りかわる。挑戦回数がもどり海が広がる", "dur": 5274}, {"c": 1, "k": 5, "n": 7, "s": "FLOW", "v": "FLOW", "p": {}, "spot": [12, 540, 366, 76], "tap": null, "t": "12/29 には近くの海にボスが 6 体あらわれる", "dur": 4314}, {"c": 1, "k": 6, "n": 7, "s": "FLOW", "v": "FLOW", "p": {}, "spot": [12, 624, 366, 160], "tap": null, "t": "元日は初日の出。1/5 5:00 に終わって結果が出る", "dur": 4554}, {"c": 2, "k": 0, "n": 6, "s": "P00", "v": "v0", "p": {}, "spot": [12, 66, 366, 326], "tap": [195, 250], "t": "チームを作るなら「チームで申請」。あなたが代表になる", "dur": 4920}, {"c": 2, "k": 1, "n": 6, "s": "P01", "v": "v1", "p": {"demo": "申請できる"}, "spot": [12, 66, 366, 80], "tap": [195, 122], "t": "チーム名を決める", "dur": 3400}, {"c": 2, "k": 2, "n": 6, "s": "P01", "v": "v1", "p": {"demo": "申請できる"}, "spot": [12, 152, 366, 336], "tap": [195, 226], "t": "仲間のニックネームを入れる。自分を入れて 6 人まで", "dur": 4758}, {"c": 2, "k": 3, "n": 6, "s": "P01", "v": "v1", "p": {"demo": "申請できる"}, "spot": [12, 784, 366, 48], "tap": [195, 808], "t": "申請する。申請したあとは取り下げられない", "dur": 4200}, {"c": 2, "k": 4, "n": 6, "s": "P00", "v": "v0", "p": {}, "spot": [12, 404, 366, 326], "tap": [195, 560], "t": "チームはどこでもいいなら「おまかせで参加」", "dur": 4320}, {"c": 2, "k": 5, "n": 6, "s": "P02", "v": "v2", "p": {}, "spot": [12, 60, 366, 260], "tap": null, "t": "おまかせの子は 12/24 0:00 にランダムなチームへ入る", "dur": 4872}, {"c": 3, "k": 0, "n": 5, "s": "N01", "v": "v3", "p": {}, "spot": [12, 728, 366, 48], "tap": [195, 752], "t": "チームの子ならだれでも LINE で友達を誘える", "dur": 4356}, {"c": 3, "k": 1, "n": 5, "s": "N02", "v": "v4", "p": {"pick": "なし"}, "spot": [12, 286, 366, 160], "tap": [195, 313], "t": "まだチームに入っていない友達を選ぶ", "dur": 3840}, {"c": 3, "k": 2, "n": 5, "s": "N02", "v": "v5", "p": {"pick": "りこ"}, "spot": [12, 784, 366, 48], "tap": [195, 808], "t": "LINE で送る。同じ友達には 1 回・1 日 5 通まで", "dur": 4578}, {"c": 3, "k": 3, "n": 5, "s": "N03", "v": "v6", "p": {}, "spot": [52, 114, 282, 430], "tap": null, "t": "友達の LINE に招待状が届く", "dur": 3400}, {"c": 3, "k": 4, "n": 5, "s": "N04", "v": "v7", "p": {"state": "入れる"}, "spot": [12, 728, 366, 48], "tap": [195, 752], "t": "友達が「入る」を押せば仲間になる。12/24 0:00 まで", "dur": 4806}, {"c": 4, "k": 0, "n": 3, "s": "P03", "v": "v8", "p": {"pick": "なし"}, "spot": [12, 64, 366, 64], "tap": null, "t": "12/24 12:00 からチームの順番にバフを選ぶ。1 チーム 2 時間", "dur": 5322}, {"c": 4, "k": 1, "n": 3, "s": "P03", "v": "v8", "p": {"pick": "なし"}, "spot": [12, 388, 366, 190], "tap": [100, 420], "t": "6 つのバフから 1 つ選ぶ。ほかのチームが取ったバフは選べない", "dur": 5370}, {"c": 4, "k": 2, "n": 3, "s": "P03", "v": "v9", "p": {"pick": "速攻"}, "spot": [12, 784, 366, 48], "tap": [195, 808], "t": "「決める」を押す。最初の 1 時間は代表だけが選べる", "dur": 4758}, {"c": 5, "k": 0, "n": 4, "s": "M01", "v": "v10", "p": {"ex": "なにも選ばない"}, "spot": [12, 8, 366, 48], "tap": null, "t": "上に今日が何日目かと回数の更新までの時間", "dur": 4200}, {"c": 5, "k": 1, "n": 4, "s": "M01", "v": "v11", "p": {"ex": "敵のマス（攻撃）"}, "spot": [12, 616, 366, 220], "tap": [108, 724], "t": "マスを押すと守備スコアと挑戦ボタンが出る", "dur": 4200}, {"c": 5, "k": 2, "n": 4, "s": "M01", "v": "v10", "p": {"ex": "なにも選ばない"}, "spot": [12, 772, 366, 64], "tap": null, "t": "1 日の挑戦回数は決まっている。毎朝 5:00 にもとにもどる", "dur": 4632}, {"c": 5, "k": 3, "n": 4, "s": "M01", "v": "v10", "p": {"ex": "なにも選ばない"}, "spot": [16, 130, 358, 440], "tap": null, "t": "見えるのは自軍のマスから 2 マス先まで", "dur": 4038}, {"c": 6, "k": 0, "n": 5, "s": "M02", "v": "v12", "p": {"kind": "占領（中立のマス）"}, "spot": [0, 60, 390, 300], "tap": null, "t": "挑戦の前に狙うマスとまわりを確かめる", "dur": 3960}, {"c": 6, "k": 1, "n": 5, "s": "M02", "v": "v12", "p": {"kind": "占領（中立のマス）"}, "spot": [10, 244, 370, 110], "tap": null, "t": "中立のマスは 10 問中 6 問以上正解で占領できる", "dur": 4542}, {"c": 6, "k": 2, "n": 5, "s": "M02", "v": "v13", "p": {"kind": "攻撃（敵のマス）"}, "spot": [10, 244, 370, 144], "tap": null, "t": "敵のマスは 6 問以上正解して守備スコアより高い点で奪うことができる", "dur": 5718}, {"c": 6, "k": 3, "n": 5, "s": "M02", "v": "v13", "p": {"kind": "攻撃（敵のマス）"}, "spot": [0, 752, 390, 92], "tap": [195, 800], "t": "共テ型 10 問。正解 50 点＋速さ 最大 50 点", "dur": 4338}, {"c": 6, "k": 4, "n": 5, "s": "M10", "v": "v14", "p": {}, "spot": null, "tap": null, "t": "占領するとマスが自分のチームの色に変わる", "dur": 4200}, {"c": 7, "k": 0, "n": 7, "s": "FORM", "v": "FORM", "p": {"f": "shien"}, "spot": null, "tap": null, "t": "狙うマスの隣に守るチームのマスがあると 1 つにつき 1 問の解答時間が 2 秒長く数えられる", "dur": 6953}, {"c": 7, "k": 1, "n": 7, "s": "FORM", "v": "FORM", "p": {"f": "kyogeki"}, "spot": null, "tap": null, "t": "狙うマスを両側から自軍ではさむと攻撃スコア +10%", "dur": 4650}, {"c": 7, "k": 2, "n": 7, "s": "FORM", "v": "FORM", "p": {"f": "kakuyoku"}, "spot": null, "tap": null, "t": "隣の 4 つ以上を自軍にすると敵の支援が消えて攻撃スコア +10%", "dur": 5328}, {"c": 7, "k": 3, "n": 7, "s": "FORM", "v": "FORM", "p": {"f": "gyorin"}, "spot": null, "tap": null, "t": "狙うマスに向かって自軍のマスが 2 つ一直線に並ぶと解答時間 −4 秒", "dur": 5676}, {"c": 7, "k": 4, "n": 7, "s": "FORM", "v": "FORM", "p": {"f": "houi"}, "spot": null, "tap": null, "t": "敵のマスを自軍で囲むと 2 回目の朝 5:00 に占領できる", "dur": 4914}, {"c": 7, "k": 5, "n": 7, "s": "FORM", "v": "FORM", "p": {"f": "mikata"}, "spot": null, "tap": null, "t": "仲間が先に支援で 6 問以上正解すると次の挑戦の攻撃スコアが ×1.2", "dur": 5622}, {"c": 7, "k": 6, "n": 7, "s": "FORM", "v": "FORM", "p": {"f": "matome"}, "spot": null, "tap": null, "t": "攻撃スコアの上昇は足し算。合わせて ×1.5 まで", "dur": 4530}, {"c": 8, "k": 0, "n": 5, "s": "M01", "v": "v10", "p": {"ex": "なにも選ばない"}, "spot": [266, 762, 104, 60], "tap": [317, 792], "t": "アイテムは盤面の下の「アイテム」から開く", "dur": 4200}, {"c": 8, "k": 1, "n": 5, "s": "M12", "v": "v15", "p": {}, "spot": [14, 66, 362, 370], "tap": [71, 112], "t": "補給拠点を占領したり航海記で選んだりするとアイテムがもらえる", "dur": 5400}, {"c": 8, "k": 2, "n": 5, "s": "M12", "v": "v15", "p": {}, "spot": [0, 560, 390, 284], "tap": null, "t": "押すと効果と使い方が出る", "dur": 3400}, {"c": 8, "k": 3, "n": 5, "s": "M13", "v": "v16", "p": {}, "spot": [16, 130, 358, 440], "tap": [230, 330], "t": "マスを選ぶアイテムは盤面でマスを選んで使う", "dur": 4320}, {"c": 8, "k": 4, "n": 5, "s": "M12", "v": "v15", "p": {}, "spot": null, "tap": null, "t": "アイテムは自分だけのもの。譲れずほかのチームにも見えない", "dur": 5160}, {"c": 9, "k": 0, "n": 5, "s": "M01", "v": "v10", "p": {"ex": "なにも選ばない"}, "spot": [12, 646, 366, 190], "tap": [68, 730], "t": "相手のチームのコマを押すか下の「一騎打ち」から申し込む", "dur": 5040}, {"c": 9, "k": 1, "n": 5, "s": "I02", "v": "v17", "p": {}, "spot": [12, 60, 366, 52], "tap": [290, 86], "t": "一騎打ちはほかのチームメンバーと 1 日 1 回。模擬戦は仲間と 1 日 3 回", "dur": 5952}, {"c": 9, "k": 2, "n": 5, "s": "I04", "v": "v18", "p": {"still": true}, "spot": [172, 490, 196, 298], "tap": [316, 556], "t": "2 つの枠にスキルか防御を入れる", "dur": 3612}, {"c": 9, "k": 3, "n": 5, "s": "I04", "v": "v18", "p": {"still": true}, "spot": [274, 644, 108, 108], "tap": [328, 698], "t": "ENGAGE を押すとスキルが動きコインが回る。選択時間は 60 秒", "dur": 5286}, {"c": 9, "k": 4, "n": 5, "s": "I06", "v": "v19", "p": {"res": "勝ち"}, "spot": [0, 60, 390, 690], "tap": null, "t": "勝つと相手のマスを 2 つまで取れる", "dur": 3798}, {"c": 10, "k": 0, "n": 6, "s": "M11", "v": "v20", "p": {}, "spot": null, "tap": null, "t": "ボスのまわり 6 マスを全て自軍にすると挑戦可能", "dur": 4518}, {"c": 10, "k": 1, "n": 6, "s": "M05", "v": "v21", "p": {"st": "挑める"}, "spot": [0, 0, 390, 330], "tap": null, "t": "1 人 1 日 1 回。ボスの残り HP はチームで引き継ぐ", "dur": 4752}, {"c": 10, "k": 2, "n": 6, "s": "K03c", "v": "v22", "p": {"still": true}, "spot": [172, 490, 196, 298], "tap": [316, 556], "t": "行動の枠でスキルを選ぶ", "dur": 3400}, {"c": 10, "k": 3, "n": 6, "s": "K03c", "v": "v22", "p": {"still": true}, "spot": [274, 644, 108, 108], "tap": [328, 698], "t": "ENGAGE を押すと問題が出る", "dur": 3400}, {"c": 10, "k": 4, "n": 6, "s": "M08", "v": "v23", "p": {"scene": "攻撃（共テの単問）"}, "spot": [0, 130, 390, 620], "tap": null, "t": "コイン 1 枚 = 1 問。正解するとコインが表になってスキルが発動する", "dur": 5688}, {"c": 10, "k": 5, "n": 6, "s": "M09", "v": "v24", "p": {}, "spot": null, "tap": null, "t": "まわり 6 マスが自軍のままゲージを 0 にすると占領できる。ボスのバフが付く", "dur": 6156}, {"c": 11, "k": 0, "n": 5, "s": "Y04", "v": "v25", "p": {}, "spot": null, "tap": null, "t": "12/25 の朝から始まるあなただけの物語。毎日の選択があなただけの航海記を作る", "dur": 6276}, {"c": 11, "k": 1, "n": 5, "s": "Y05", "v": "v26", "p": {}, "spot": [8, 84, 374, 490], "tap": null, "t": "選んだ道でパーツやアイテムがもらえる", "dur": 3960}, {"c": 11, "k": 2, "n": 5, "s": "M07", "v": "v27", "p": {}, "spot": [14, 62, 362, 240], "tap": null, "t": "パーツを着けるとボス戦と一騎打ちのスキルが増える", "dur": 4680}, {"c": 11, "k": 3, "n": 5, "s": "M07", "v": "v27", "p": {}, "spot": [0, 302, 390, 450], "tap": [195, 400], "t": "同じシリーズを 3 つ着けるとボーナス・5 つで姿が変わる", "dur": 5010}, {"c": 11, "k": 4, "n": 5, "s": "Y06", "v": "v28", "p": {}, "spot": [8, 140, 374, 340], "tap": null, "t": "最終日にあなたの迎える結末と、合格祈願のお守りがもらえる", "dur": 5160}, {"c": 12, "k": 0, "n": 4, "s": "J4", "v": "v29", "p": {"who": "優勝チーム・6 日以上（お年玉）"}, "spot": [8, 60, 374, 166], "tap": null, "t": "1/5 5:00 に終わり。マスの数と挑戦回数で順位が決まる", "dur": 4914}, {"c": 12, "k": 1, "n": 4, "s": "J4", "v": "v29", "p": {"who": "優勝チーム・6 日以上（お年玉）"}, "spot": [8, 228, 374, 436], "tap": null, "t": "12/25 から 1/5 までの盤面をふり返る", "dur": 3965}, {"c": 12, "k": 2, "n": 4, "s": "J4", "v": "v30", "p": {"who": "優勝チーム・6 日以上（お年玉）"}, "spot": [8, 60, 374, 365], "tap": null, "t": "マス・一騎打ち・ボスで活躍した人が MVP", "dur": 4104}, {"c": 12, "k": 3, "n": 4, "s": "J4", "v": "v30", "p": {"who": "優勝チーム・6 日以上（お年玉）"}, "spot": [8, 436, 374, 294], "tap": null, "t": "優勝チームで 6 日以上参加した人にお年玉チケット", "dur": 4638}],
      CH: [{"no": 1, "title": "イベントの流れ", "rules": [{"t": "盤面と挑戦回数は毎朝 5:00 に切りかわる。12/25 0:00〜5:00 が短い 1 日目で全部で 12 日。"}, {"t": "参加した日 = マスかボスに 1 回でも挑戦した日。12/25 0:00〜12/26 5:00 を 1 日と数えて全部で 11 日。チケットはこの日数で決まる（12 章）。"}], "first": 0}, {"no": 2, "title": "チームを組む", "rules": [{"t": "1 チームは 6 人まで。申請したあとは取り下げられない。"}, {"t": "代表は 12/24 0:00 までチームの空きにメンバーを足せる。"}, {"t": "チームの子はだれでも LINE で友達を誘える（3 章）。"}, {"t": "おまかせの子が多いときはランダムなチームに 7 人目として入ることがある。"}, {"t": "申請していない高3と既卒の子は締め切りのあとに GVH3連合か GV既卒連合に入る。"}, {"t": "チーム名は先生が確認する。チームに入るとチームの飾りがランキングのアイコンに付く。"}, {"t": "始まったあとはチームを抜けられない。"}], "first": 7}, {"no": 3, "title": "友達を誘う", "rules": [{"t": "友達がカードを開いて「このチームに入る」を押すとすぐあなたのチームに入る。代表の確認はいらない。"}, {"t": "同じ友達に送れるのは 1 回。1 人が 1 日に送れるのは 5 通まで。"}, {"t": "チームが 6 人になるともう誘えない。送ってあったカードを開いても入れない。"}, {"t": "「おまかせで参加」を押して待っている子も誘いから入れる。"}], "first": 13}, {"no": 4, "title": "ドラフト", "rules": [{"t": "1 チームの持ち時間は 2 時間。最初の 1 時間は代表だけが選べる。そのあとはチームのだれでも選べる。連合は代表がいないので始めからだれでも選べる。"}, {"t": "2 時間のうちに選ばなかったら残っているバフからランダムに決まる。"}, {"t": "選んだバフはイベントの終わりまで効果がある。ボスを占領したときのバフと一緒に使える。"}, {"t": "番が来るとチームの全員にお知らせが出る。"}], "first": 18}, {"no": 5, "title": "盤面の見かた", "rules": [{"t": "盤面の外側に各チームの本陣がある。本陣は取られない。"}, {"t": "始めは 73 マス。毎朝 5:00 に外側へ 12〜24 マス広がる。新しいマスは中立（どのチームのものでもない）。"}, {"t": "見えるのは自軍のマスから 2 マス先まで。"}, {"t": "マスの角の灯はそのマスの守備スコアを表す。"}, {"t": "マスを押すと下に名前・守備スコア・挑戦ボタンが出る。"}], "first": 21}, {"no": 6, "title": "マスに挑戦", "rules": [{"t": "1 問正解で 50 点。さらに速さで 0〜50 点が足される（正解した問題だけ）。1 回 1000 点満点。"}, {"t": "中立のマス: ふつうは正答率 60% 以上で占領できる（ドラフトのバフ「開拓」で下がる）。そのときのスコアがそのマスの守備スコアになる。"}, {"t": "敵のマス: 6 問以上正解して攻撃スコア（倍率つき）が守備スコアより高ければ奪うことができる。同じ点のときは守る側が勝つ。"}, {"t": "自軍のマス（補強）: まだそのマスに挑戦していない子が守備スコアより高い点を出すと守備スコアが書き換わる。低いときは変わらない。"}, {"t": "挑戦回数は 1 チームで 1 日 36 回をチームの人数で分ける（6 人なら 1 人 6 回・4 人なら 1 人 9 回）。GV既卒連合と GVH3連合は 1 人 1 日 6 回。アイテムの増援やダイオウイカの占領で増える。同じマスには 1 人 1 回まで。ただし自軍のマスを取られたときとアイテムの再出撃を使ったときはもう一度挑戦できる。"}, {"t": "科目は自分の科目からランダムに決まる。開き直しても同じ問題が出る。"}, {"t": "途中で画面を離れるとそこで挑戦は終わる（アリーナと同じ）。"}], "first": 25}, {"no": 7, "title": "陣形と味方の支援", "rules": [{"t": "支援: 狙われたマスの隣にある守る側のマス 1 つにつき挑戦する子の解答時間が 1 問 2 秒長く数えられる（10 秒まで・ボスのバフで強くなることがある）。速さの点が下がる。"}, {"t": "孤立: 本陣とつながっていないマスは支援を受けられない。そこに挑戦すると攻撃スコア +10%。盤面に「Help!」の札が出る。"}, {"t": "挟撃: 狙うマスの向かい合う 2 辺を自軍ではさむと攻撃スコア +10%。"}, {"t": "鶴翼: 狙うマスの隣 6 つのうち 4 つ以上が自軍なら守る側の支援の効果が消えて攻撃スコア +10%。このとき挟撃の効果はない。"}, {"t": "魚鱗: 狙うマスに向かって自軍のマスがまっすぐ 2 つ並ぶと解答時間が 1 問 4 秒短く数えられる。速さの点が上がる。"}, {"t": "包囲: 敵のマスの隣が岩礁と盤面の端をのぞいて全部同じチームのとき。毎朝 5:00 に 2 回続けて包囲されていたら 2 回目の朝にそのチームのものになる（守備スコアは元の半分）。要塞化したマスには効果がない。"}, {"t": "味方の支援: 自分の挑戦 1 回で敵のマスの 10 問を解く。正答率 60% 以上（6 問以上正解）ならそのマスに支援マークが付く（自分のチームにだけ見える）。次に味方がそのマスに挑戦するとき攻撃スコア ×1.2。正答率が 40% より上で 60% より下なら効果は小さい（5 問正解で ×1.1）。40% 以下は失敗で回数だけ使う。マークは次の挑戦か次の 5:00 で消える。"}, {"t": "攻撃スコアの上昇は足し算で合わせて ×1.5 まで（アイテムの総攻撃だけはさらに +20%）。挟撃と鶴翼の効果は重ならない。"}, {"t": "味方の支援で取ったマスの守備スコアは 1.2 倍しない。"}], "first": 30}, {"no": 8, "title": "アイテム", "rules": [{"t": "手に入れ方: 補給拠点（金色の柱のマス）を最初に占領する／航海記で選ぶ／12/29 5:00 から毎朝スコアが下の 2 チームに配られる（3 チーム以上のとき）／ドラフトのバフ「兵站」やボスのバフでもらえる。"}, {"t": "アイテムはほかの子に譲れない。ほかのチームからは見えない。"}, {"t": "イベントが終わるまで使える。"}, {"t": "アイテムごとの効果と使えないマスはこの画面の説明に書いてある。"}], "first": 37}, {"no": 9, "title": "一騎打ちと模擬戦", "rules": [{"t": "自分のコマ（旗）は挑戦 1 回ごとに隣の自軍の海へ 1 マス動かせる。相手の旗を押すと一騎打ちを申し込める。"}, {"t": "一騎打ちはほかのチームメンバーと 1 日 1 回。申し込まれるのも 1 日 1 回まで。本陣にいるコマには申し込めない。"}, {"t": "勝つと相手のコマのいるマスと隣の相手のマスを最大 2 つ取れる。取ったマスの守備スコアは 100 下がる（0 より下にはならない）。"}, {"t": "要塞化・砦化したマスと本陣・ボスは一騎打ちでは取れない。"}, {"t": "選択時間は 60 秒。時間内に行動を選ばないと負けになる。降参も負け。"}, {"t": "相手の行動は自動で決まる（相手の子がその場で操作するわけではない）。"}, {"t": "いちばん上の順位のチームの子は一騎打ちで表面確率が 10 下がる。"}, {"t": "模擬戦は同じチームの子と 1 日 3 回。勝っても負けても盤面は変わらない。"}], "first": 42}, {"no": 10, "title": "ボス戦", "rules": [{"t": "ボスのまわり 6 マスを全て自軍にすると挑戦可能（本陣も数える）。自分のチームが占領しているボスには挑戦できない。"}, {"t": "1 人 1 日 1 回（7 体のどれか 1 体）。マスへの挑戦とは別に数える。始めた時点で今日の 1 回を使う。"}, {"t": "攻撃の問題は共テ型の 1 問ずつ。ボスの攻撃を防ぐ問題は ABYSS の小問 1 つ（科目が理科基礎のときは共テ型）。正解と解説は出ない。"}, {"t": "1 回の戦闘は最大 8 ラウンド。1 ラウンドの行動は基本 2 回（スキルの効果で 3 回目ができることもある）。選択時間は 60 秒。"}, {"t": "ゲージを 0 にしたときにまわり 6 マスが自軍ならボスのマスを占領してボスのバフがチームに付く。そのあと全チームのゲージは満タンに戻る。包囲が解けると占領も解ける。"}, {"t": "中央のダイオウイカは開戦から・近くの 6 体は 12/29 5:00 から挑戦できる。"}, {"t": "同じボスに同時に挑戦できるのは 1 人。ほかの子は順番を待つ。画面を離れて 5 秒たつと戦闘は終わる。削った分は残る。"}], "first": 47}, {"no": 11, "title": "パーツと航海記", "rules": [{"t": "パーツ 1 つにスキルかパッシブスキルが 1 つ付いている。スキルは戦闘で選んで使う。パッシブスキルは着けているだけで効果がある。"}, {"t": "パーツの効果があるのはボス戦と一騎打ち。マスへの挑戦には効果がない。"}, {"t": "航海記は 12/25 に始まる。12/26 から毎朝 5:00 に次の場面が届く（1 人 1 日 1 場面）。"}, {"t": "航海記の選択肢でパーツ・アイテム・守備スコアなどがもらえる。★レアのパーツは試練に成功したときだけ手に入る。"}, {"t": "最終日にあなたの迎える結末と、合格祈願のお守りがもらえる。"}], "first": 53}, {"no": 12, "title": "勝ち負けとごほうび", "rules": [{"t": "チームのスコア = 終わったときのマスの数 × 100 ＋ 期間中の全員のマスへの挑戦回数 × 5。ボスのマスは 5 マス分に数える。"}, {"t": "順位は毎朝 5:00 に出る（中間発表）。同じ点のときは最終日の朝のマスの数・それも同じなら期間中のスコアの合計で決める。"}, {"t": "お年玉チケット: 優勝チームで 6 日以上参加した人。"}, {"t": "チケットを使える日は 1/7。"}, {"t": "MVP スコア = 占領・奪取したマス 1 つ 10 点 ＋ 一騎打ちの勝ち 1 回 50 点 ＋ ボスを削った量（航跡に残した量も入れる）÷ ボスの最大の体力 × 500 点（とどめを刺すと +50 点）。全体の MVP と優勝チームの MVP が選ばれる。"}], "first": 58}],
      FLOW: [{"d": "12/22（火）0:00", "t": "申請の受付が始まる", "x": "チームで申請するかおまかせで参加する。", "c": "#00E5FF", "top": "120px"}, {"d": "12/24（木）0:00", "t": "申請の締め切り", "x": "おまかせの子がランダムなチームに入る。", "c": "#00E5FF", "top": "204px"}, {"d": "12/24（木）12:00〜24:00", "t": "ドラフト", "x": "チームごとにイベントの終わりまで効果のあるバフを 1 つ選ぶ。", "c": "#FFD84A", "top": "288px"}, {"d": "12/25（金）0:00", "t": "開戦", "x": "マスへの挑戦・一騎打ち・ボス・航海記が始まる。", "c": "#FF5068", "top": "372px"}, {"d": "毎朝 5:00", "t": "1 日の区切り", "x": "挑戦回数がもとに戻り海が外側へ広がる。12/26 からは航海記の次の場面が届く。", "c": "#E8EEFF", "top": "456px"}, {"d": "12/29（火）5:00", "t": "近くのボス 6 体", "x": "本陣の近くの海に 6 体のボスが現れる。スコアが下の 2 チームへのアイテムの配布が始まる（3 チーム以上のとき）。", "c": "#FF5068", "top": "540px"}, {"d": "1/1（金）", "t": "元日", "x": "1/1 0:00 のあと最初に開くと初日の出が見られる。", "c": "#FFD84A", "top": "624px"}, {"d": "1/5（火）5:00", "t": "終わり", "x": "盤面の移り変わりと最終順位・MVP・チケットが出る。結果は 1/8 0:00 まで見られる。", "c": "#FFD84A", "top": "708px"}],
      FORMS: {"shien": {"name": "支援", "eff": "守る側 · 解答時間 +2 秒／マス", "note": "狙われたマスの隣に守るチームのマスがあるほど挑戦する子の解答時間が長く数えられる（10 秒まで）", "cells": [{"l": "35.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "310.7px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "380.0px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "206.8px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "276.1px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "+2秒", "glow": "none"}, {"l": "155.0px", "t": "345.4px", "bg": "#1F5FA8", "bd": "#FFFFFF", "txt": "狙う", "glow": "drop-shadow(0 0 10px rgba(255,255,255,.7))"}, {"l": "155.0px", "t": "414.6px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "+2秒", "glow": "none"}, {"l": "155.0px", "t": "483.9px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "310.7px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "+2秒", "glow": "none"}, {"l": "215.0px", "t": "380.0px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}]}, "kyogeki": {"name": "挟撃", "eff": "攻撃スコア +10%", "note": "狙うマスの向かい合う 2 辺を自軍ではさむ", "cells": [{"l": "35.0px", "t": "276.1px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "310.7px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "はさむ", "glow": "none"}, {"l": "95.0px", "t": "380.0px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "206.8px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "276.1px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "345.4px", "bg": "#1F5FA8", "bd": "#FFFFFF", "txt": "狙う", "glow": "drop-shadow(0 0 10px rgba(255,255,255,.7))"}, {"l": "155.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "483.9px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "310.7px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "380.0px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "はさむ", "glow": "none"}, {"l": "215.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}]}, "kakuyoku": {"name": "鶴翼", "eff": "支援を消して攻撃スコア +10%", "note": "狙うマスの隣 6 つのうち 4 つ以上が自軍。このとき挟撃の効果はない", "cells": [{"l": "35.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "310.7px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "380.0px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "206.8px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "276.1px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "×", "glow": "none"}, {"l": "155.0px", "t": "345.4px", "bg": "#1F5FA8", "bd": "#FFFFFF", "txt": "狙う", "glow": "drop-shadow(0 0 10px rgba(255,255,255,.7))"}, {"l": "155.0px", "t": "414.6px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "483.9px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "310.7px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "×", "glow": "none"}, {"l": "215.0px", "t": "380.0px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}]}, "gyorin": {"name": "魚鱗", "eff": "解答時間 −4 秒／問", "note": "狙うマスに向かって自軍のマスがまっすぐ 2 つ並ぶ", "cells": [{"l": "35.0px", "t": "276.1px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "2", "glow": "none"}, {"l": "35.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "310.7px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "1", "glow": "none"}, {"l": "95.0px", "t": "380.0px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "206.8px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "345.4px", "bg": "#1F5FA8", "bd": "#FFFFFF", "txt": "狙う", "glow": "drop-shadow(0 0 10px rgba(255,255,255,.7))"}, {"l": "155.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "483.9px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "310.7px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "380.0px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}]}, "houi": {"name": "包囲", "eff": "2 回目の朝 5:00 に占領", "note": "敵のマスのまわりが岩礁と盤面の端をのぞいて全部同じチーム。守備スコアは元の半分。要塞化したマスには効果がない", "cells": [{"l": "35.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "310.7px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "380.0px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "206.8px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "276.1px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "345.4px", "bg": "#1F5FA8", "bd": "#FFFFFF", "txt": "狙う", "glow": "drop-shadow(0 0 10px rgba(255,255,255,.7))"}, {"l": "155.0px", "t": "414.6px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "483.9px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "310.7px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "380.0px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}]}, "mikata": {"name": "味方の支援", "eff": "次の挑戦の攻撃スコア ×1.2", "note": "仲間が自分の挑戦 1 回でそのマスの 10 問を解き 6 問以上正解すると支援マークが付く（自分のチームにだけ見える）。マークは次の挑戦か次の 5:00 で消える", "cells": [{"l": "35.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "310.7px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "380.0px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "206.8px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "276.1px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "345.4px", "bg": "#1F5FA8", "bd": "#FFFFFF", "txt": "◎", "glow": "drop-shadow(0 0 10px rgba(255,255,255,.7))"}, {"l": "155.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "483.9px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "310.7px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "380.0px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}]}, "matome": {"name": "重なり", "eff": "足し算で ×1.5 まで", "note": "攻撃スコアの上昇は足し算で合わせて ×1.5 まで（総攻撃だけさらに +20%）", "cells": [{"l": "35.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "35.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "310.7px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "はさむ", "glow": "none"}, {"l": "95.0px", "t": "380.0px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "95.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "206.8px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "276.1px", "bg": "#1F5FA8", "bd": "#4FC3FF", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "345.4px", "bg": "#1F5FA8", "bd": "#FFFFFF", "txt": "◎", "glow": "drop-shadow(0 0 10px rgba(255,255,255,.7))"}, {"l": "155.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "155.0px", "t": "483.9px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "241.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "310.7px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "215.0px", "t": "380.0px", "bg": "#FF5068", "bd": "#FF9AA8", "txt": "はさむ", "glow": "none"}, {"l": "215.0px", "t": "449.3px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "276.1px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "345.4px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}, {"l": "275.0px", "t": "414.6px", "bg": "#0A1328", "bd": "#2A3A66", "txt": "", "glow": "none"}]}},
      SCREENS: ["v0", "v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8", "v9", "v10", "v11", "v12", "v13", "v14", "v15", "v16", "v17", "v18", "v19", "v20", "v21", "v22", "v23", "v24", "v25", "v26", "v27", "v28", "v29", "v30", "FLOW", "FORM"]
    };
    return this._d;
  }
  reduced() {
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  isPlaying() {
    const s = this.state || {};
    if (s.play !== undefined) return s.play;
    return (this.props.autoplay ?? true) && !this.reduced();
  }
  arm() {
    clearTimeout(this._t);
    const s = this.state || {}, D = this.data();
    const i = s.i || 0;
    if (!this.isPlaying() || s.end || s.toc || s.rules) return;
    // 最後の場面も字幕の時間だけ見せてから「もう一度」にする
    this._t = setTimeout(() => this.setState(i >= D.STEPS.length - 1 ? { end: true, play: false } : { i: i + 1 }), D.STEPS[i].dur);
  }
  componentDidMount() { this.arm(); }
  componentDidUpdate(pp, ps) {
    const a = ps || {}, b = this.state || {};
    if (a.i !== b.i || a.play !== b.play || a.toc !== b.toc || a.rules !== b.rules || a.end !== b.end) this.arm();
  }
  componentWillUnmount() { clearTimeout(this._t); }
  renderVals() {
    const D = this.data(), s = this.state || {};
    const i = Math.max(0, Math.min(D.STEPS.length - 1, s.i || 0));
    const st = D.STEPS[i], ch = D.CH[st.c - 1];
    const last = i === D.STEPS.length - 1, playing = this.isPlaying() && !s.end;
    const moving = playing && !s.toc && !s.rules && !this.reduced();
    const sc = {};
    D.SCREENS.forEach((k) => { sc[k] = st.v === k; });
    const sp = st.spot
      ? { l: st.spot[0] + 'px', t: st.spot[1] + 'px', w: st.spot[2] + 'px', h: st.spot[3] + 'px', o: '1' }
      : { l: '195px', t: '422px', w: '0px', h: '0px', o: '0' };
    const tp = st.tap ? { l: (st.tap[0] - 20) + 'px', t: (st.tap[1] - 20) + 'px', o: '1' } : { l: '175px', t: '402px', o: '0' };
    const segs = [];
    for (let k = 0; k < st.n; k++) {
      const run = k === st.k && moving;
      // 場面ごとに名前を替えて、同じ枠でも伸びる線を始めから動かし直す
      segs.push({ cls: run ? 'run' : 'idle', an: run ? (i % 2 ? 'segA' : 'segB') : 'none', x: k <= st.k ? '1' : '0', dur: st.dur + 'ms' });
    }
    const go = (k) => () => this.setState({ i: k, toc: false, rules: false, end: false });
    return {
      cno: String(st.c).padStart(2, '0'), ctitle: ch.title, sno: String(st.k + 1), sn: String(st.n), cap: st.t,
      st, sc, sp, tp, segs, flow: D.FLOW, fm: D.FORMS[(st.p && st.p.f) || 'shien'],
      playing, paused: !playing, playLabel: s.end ? 'もう一度' : (playing ? 'とめる' : 'さいせい'),
      toggle: () => (s.end ? this.setState({ i: 0, play: true, end: false }) : this.setState({ play: !playing })),
      prev: () => this.setState({ i: Math.max(0, i - 1), end: false }), next: () => this.setState({ i: Math.min(D.STEPS.length - 1, i + 1), end: false }),
      prevDis: i === 0, nextDis: last,
      canApply: !!this.props.apply, noApply: !this.props.apply, goApply: this.props.$apply || (() => {}),
      showToc: !!s.toc, showRules: !!s.rules, rules: ch.rules,
      openToc: () => this.setState({ toc: true, rules: false }), openRules: () => this.setState({ rules: true, toc: false }),
      closeAll: () => this.setState({ toc: false, rules: false }),
      toc: D.CH.map((c) => ({ no: String(c.no), title: c.title, len: D.STEPS.filter((x) => x.c === c.no).length + ' 場面',
        bd: c.no === st.c ? '#00E5FF' : '#15254D', bg: c.no === st.c ? '#0C1B3A' : 'rgba(10,19,40,.7)', go: go(c.first) }))
    };
  }
}
      return Component;
    },
  },
  "Y04_kokaiki_shukko": {
    tpl: "<div class=\"ui\" style=\"width:390px;min-height:2120px;background:#F3ECDC;color:#1F1B16;padding-bottom:28px;box-sizing:border-box\">\n\n<div style=\"height:62px;padding:9px 12px 0;box-sizing:border-box;display:flex;align-items:center;gap:12px\">\n<a aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1px solid #CDBFA4;background:#FBF7EE;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M10 3L5 8l5 5\" fill=\"none\" stroke=\"#1F1B16\" stroke-width=\"1.6\"></path></svg></a>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:4px;font-weight:500\">\n<span style=\"font-size:11px;line-height:1;letter-spacing:.12em;color:#6A604F\">RULE THE WAVES · 航海記</span>\n<span class=\"mc\" style=\"font-size:19px;line-height:1.1;font-weight:800\">出航の朝</span>\n</h1>\n<span style=\"margin-left:auto;font-size:12px;line-height:1.4;color:#6A604F;text-align:right\">12/25（金）<br>次の場面 あす 5:00</span>\n</div>\n\n<div style=\"margin:8px 16px 0;display:grid;grid-template-columns:repeat(11,minmax(0,1fr));align-items:start\">\n<sc-for list=\"{{days}}\" as=\"d\" hint-placeholder-count=\"11\">\n<div style=\"display:flex;flex-direction:column;align-items:center;gap:4px\">\n<span style=\"width:14px;height:14px;box-sizing:border-box;border-radius:50%;border:1.5px solid {{d.bd}};background:{{d.bg}}\"></span>\n<span style=\"font-size:10px;line-height:1;color:{{d.fg}};font-weight:{{d.fw}}\">{{d.d}}</span>\n<span style=\"font-size:9px;line-height:1;color:#A8231B;height:9px;font-weight:700\">{{d.mark}}</span>\n</div>\n</sc-for>\n</div>\n\n<div style=\"margin:14px 3px 0\">\n<img src=\"/tree/brand/ev/newyear/manual/287382e39a55c8ef28ff0609608cd59d.png\" alt=\"朝の港。桟橋の老人と、沖に沈んでいく三つめの灯\" style=\"display:block;width:384px;height:256px;image-rendering:pixelated\">\n</div>\n\n<div style=\"padding:22px 24px 0;display:flex;flex-direction:column;gap:6px\">\n<p style=\"margin:0;font-size:12px;line-height:1;letter-spacing:.1em;color:#A8231B;font-weight:700\">十二月二十五日</p>\n<h2 class=\"mc\" style=\"margin:0;font-size:28px;line-height:1.3;font-weight:800\">出航の朝</h2>\n</div>\n\n<div class=\"mc prose\" style=\"margin:14px 24px 0;font-size:16px;line-height:32px;letter-spacing:.02em;font-weight:500;background:repeating-linear-gradient(180deg,rgba(0,0,0,0) 0 25px,#D9CCB2 25px 26px,rgba(0,0,0,0) 26px 32px)\">\n<p style=\"text-indent:1em\">六時半に港に着くと、桟橋の端で釣りをしていた老人が、沖の海に浮かぶ三つの灯を指で数えていた。大晦日に宝船が港へ来ることを知らせる灯だった。三つとも見えれば、あとは船を待つだけだった。</p>\n<p>「三つめが出た。今年も来るな」と老人は言った。</p>\n<p style=\"text-indent:1em\">でも三つめの灯は、わたしたちが見ている前で、古いエレベーターが一階ずつ降りていくみたいに海の中へ沈んでいった。桟橋につないだわたしの船で、水桶のサカバンバスピスが一度だけ水をはねた。この古代魚には、まだ名前を付けていなかった。</p>\n</div>\n\n<div style=\"margin:20px 16px 0;padding:14px;background:#FBF7EE;border:1.5px solid #D8CDB6;display:flex;flex-direction:column;gap:10px\">\n<div style=\"display:flex;align-items:center;gap:12px\">\n<span class=\"fish\" role=\"img\" aria-label=\"水桶のサカバンバスピス\"><img src=\"/tree/brand/ev/newyear/manual/5b5533915972de31d3df6987d2a5e35c.png\" alt=\"\"></span>\n<label for=\"fishname\" style=\"display:flex;flex-direction:column;gap:4px\"><span class=\"mc\" style=\"font-size:17px;font-weight:800\">この魚の名前</span><span style=\"font-size:12px;line-height:1.5;color:#5E564B\">全角 8 字まで · 必須</span></label>\n</div>\n<div style=\"display:flex;align-items:center;gap:8px\">\n<input id=\"fishname\" type=\"text\" maxlength=\"8\" value=\"{{name}}\" onChange=\"{{setName}}\" placeholder=\"名前を入れる\" required=\"\" aria-required=\"true\" aria-invalid=\"{{nameBad}}\" aria-describedby=\"fishname-err\" style=\"flex:1;min-width:0;height:46px;box-sizing:border-box;padding:0 12px;border:1.5px solid {{nameBd}};background:#FFFDF7;color:#1F1B16;font-family:'Shippori Mincho',serif;font-size:18px;font-weight:700\">\n<span style=\"width:44px;font-size:12px;color:#5E564B;text-align:right\">{{count}}/8</span>\n</div>\n<sc-if value=\"{{noName}}\" hint-placeholder-val=\"{{ false }}\"><p id=\"fishname-err\" style=\"margin:0;font-size:12px;line-height:1.5;color:#A8231B;font-weight:700\">名前を入れてください</p></sc-if>\n\n</div>\n\n<div class=\"mc prose\" style=\"margin:16px 24px 0;font-size:16px;line-height:32px;letter-spacing:.02em;font-weight:500;background:repeating-linear-gradient(180deg,rgba(0,0,0,0) 0 25px,#D9CCB2 25px 26px,rgba(0,0,0,0) 26px 32px)\">\n<p style=\"text-indent:1em\">名前を呼ぶと、<b style=\"color:#A8231B\">{{shown}}</b>はもう一度水をはねた。老人はさおを置き、わたしの船の帆柱を指さした。紅と白と金の旗が一本ずつ、巻いた状態で掛けてあった。揚げられるのはそのうちの一本だけだった。</p>\n</div>\n\n<div style=\"margin:30px 16px 0;display:flex;align-items:center;gap:12px\">\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n<span class=\"mc\" style=\"font-size:17px;font-weight:800;letter-spacing:.2em\">旗を揚げる</span>\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n</div>\n\n\n<div style=\"margin:12px 16px 0;padding:10px 12px;border:1px solid #D8CDB6;background:#FBF7EE;display:flex;align-items:center;gap:8px;font-size:12px;color:#5E564B\"><span>チームメイトの旗</span><span style=\"display:flex;gap:6px;margin-left:auto;align-items:center\"><span style=\"padding:3px 7px;background:#A8231B;color:#FFF8EC;font-weight:700\">紅 2</span><span style=\"padding:3px 7px;background:#FFFFFF;border:1px solid #CDBFA4;color:#1F1B16;font-weight:700\">白 1</span><span style=\"padding:3px 7px;background:#C9962E;color:#1F1B16;font-weight:700\">金 0</span><span style=\"padding:3px 7px;border:1px dashed #9C8F78\">まだ 2</span></span></div>\n\n<div style=\"margin:10px 16px 0;display:flex;flex-direction:column;gap:10px\">\n<sc-for list=\"{{flags}}\" as=\"f\" hint-placeholder-count=\"3\">\n<button type=\"button\" class=\"card\" onClick=\"{{f.pick}}\" aria-pressed=\"{{f.pressed}}\" disabled=\"{{f.off}}\" style=\"border:1.5px solid {{f.bd}};background:{{f.bg}};opacity:{{f.op}}\">\n<svg viewBox=\"0 0 12 14\" width=\"34\" height=\"40\" aria-hidden=\"true\" style=\"flex:none\"><path shape-rendering=\"crispEdges\" d=\"M1 0h1v14H1z\" fill=\"#5E564B\"></path><path shape-rendering=\"crispEdges\" d=\"M2 1h8v1H2zM2 2h9v4H2zM2 6h8v1H2z\" fill=\"{{f.c}}\" stroke=\"#1F1B16\" stroke-width=\".3\"></path></svg>\n<span style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:7px\">\n<span class=\"mc\" style=\"font-size:19px;line-height:1.3;font-weight:800\">{{f.label}}</span>\n<sc-if value=\"{{f.hasTrial}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size:13px;line-height:1.5\"><b style=\"color:#A8231B\">試練</b>　{{f.trial}}</span></sc-if>\n<span style=\"display:flex;flex-wrap:wrap;align-items:center;gap:6px\">\n<sc-if value=\"{{f.hasTrial}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"display:inline-flex;align-items:center;gap:6px\"><span style=\"width:34px;height:34px;flex:none;box-sizing:border-box;border-radius:50%;border:1.5px solid #1F1B16;background:#1B2A48;overflow:hidden;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" style=\"display:block;flex:none\"><path fill=\"#02050E\" d=\"M11 2h2v1H11zM10 4h1v1H10zM5 5h1v1H5zM18 5h1v1H18zM9 6h1v1H9zM14 6h2v1H14zM19 6h1v1H19zM5 7h1v1H5zM6 8h1v1H6zM17 8h1v1H17zM5 9h1v1H5zM18 9h1v1H18zM5 10h1v1H5zM3 11h2v1H3zM7 11h2v1H7zM15 11h2v1H15zM19 11h2v1H19zM2 12h1v1H2zM9 12h1v1H9zM21 12h1v1H21zM3 13h2v1H3zM7 13h2v1H7zM15 13h2v1H15zM19 13h2v1H19zM5 14h1v1H5zM5 15h1v1H5zM18 15h1v1H18zM6 16h1v1H6zM17 16h1v1H17zM7 17h1v1H7zM16 17h1v1H16zM9 18h1v1H9zM14 18h2v1H14zM5 19h1v1H5zM18 19h1v1H18zM11 21h2v1H11z\"></path><path fill=\"#98A3BA\" d=\"M11 3h1v1H11zM10 5h2v1H10zM6 6h1v1H6zM17 6h1v1H17zM8 7h3v1H8zM8 8h3v1H8zM8 9h2v1H8zM7 12h1v1H7z\"></path><path fill=\"#382E56\" d=\"M12 3h1v1H12zM11 4h1v1H11zM14 5h1v1H14zM7 7h1v1H7zM16 8h1v1H16zM14 9h1v1H14zM5 12h1v1H5zM5 13h1v1H5zM12 13h1v1H12zM11 14h1v1H11zM11 19h1v1H11z\"></path><path fill=\"#152147\" d=\"M12 4h2v1H12zM8 6h1v1H8zM16 7h1v1H16zM16 9h2v1H16zM16 10h3v1H16zM17 11h2v1H17zM17 12h1v1H17zM19 12h1v1H19zM14 13h1v1H14zM18 13h1v1H18zM8 14h2v1H8zM10 15h3v1H10zM7 16h6v1H7zM5 17h1v1H5zM8 17h3v1H8zM4 18h1v1H4zM17 18h1v1H17zM12 19h1v1H12z\"></path><path fill=\"#586587\" d=\"M12 5h1v1H12zM5 6h1v1H5zM10 6h3v1H10zM18 6h1v1H18zM11 7h3v1H11zM7 8h1v1H7zM11 8h3v1H11zM6 9h2v1H6zM10 9h4v1H10zM6 10h7v1H6zM6 11h1v1H6zM9 11h2v1H9zM3 12h1v1H3zM15 12h2v1H15zM6 17h1v1H6zM11 17h1v1H11zM18 17h1v1H18zM5 18h1v1H5zM11 20h1v1H11z\"></path><path fill=\"#3B466A\" d=\"M13 5h1v1H13zM13 6h1v1H13zM6 7h1v1H6zM14 7h2v1H14zM17 7h1v1H17zM14 8h2v1H14zM15 9h1v1H15zM13 10h3v1H13zM5 11h1v1H5zM11 11h4v1H11zM4 12h1v1H4zM6 12h1v1H6zM8 12h1v1H8zM10 12h4v1H10zM20 12h1v1H20zM6 13h1v1H6zM10 13h2v1H10zM13 13h1v1H13zM6 14h2v1H6zM10 14h1v1H10zM12 14h1v1H12zM6 15h4v1H6zM12 17h1v1H12zM17 17h1v1H17zM11 18h2v1H11zM18 18h1v1H18zM12 20h1v1H12z\"></path><path fill=\"#0F1F44\" d=\"M4 6h1v1H4zM18 7h1v1H18zM14 12h1v1H14zM18 12h1v1H18zM9 13h1v1H9zM17 13h1v1H17zM13 14h6v1H13zM13 15h5v1H13zM13 16h4v1H13zM13 17h3v1H13zM6 18h1v1H6zM8 18h1v1H8zM10 18h1v1H10zM13 18h1v1H13zM19 18h1v1H19z\"></path></svg></span><span style=\"font-size:12px;font-weight:700\">{{f.reward}}</span></span></sc-if><sc-if value=\"{{f.noTrial}}\" hint-placeholder-val=\"{{ true }}\"><span style=\"font-size:12px;line-height:1.3;padding:5px 8px;border:1px solid {{f.rbd}};background:{{f.rbg}};color:{{f.rfg}};font-weight:700\">{{f.reward}}</span></sc-if>\n</span>\n</span>\n</button>\n</sc-for>\n</div>\n\n<div style=\"margin:18px 16px 0\">\n<sc-if value=\"{{needName}}\" hint-placeholder-val=\"{{ false }}\"><a style=\"height:52px;box-sizing:border-box;border:1.5px dashed #A8231B;color:#A8231B;text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700\">先に魚の名前を付ける</a></sc-if>\n<sc-if value=\"{{noPick}}\" hint-placeholder-val=\"{{ true }}\"><div style=\"height:52px;box-sizing:border-box;border:1.5px dashed #B9AB90;color:#6A604F;display:flex;align-items:center;justify-content:center;font-size:14px\">どれを選ぶ？</div></sc-if>\n<sc-if value=\"{{canGo}}\" hint-placeholder-val=\"{{ false }}\"><button type=\"button\" onClick=\"{{go}}\" class=\"mc\" style=\"width:100%;height:52px;margin:0;border:0;background:#A8231B;color:#FFF8EC;font-size:18px;font-weight:800;letter-spacing:.1em;cursor:pointer\">{{goLabel}}</button></sc-if>\n<sc-if value=\"{{isConfirm}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"border:1.5px solid #A8231B;background:#FBF7EE;padding:16px;display:flex;flex-direction:column;gap:12px\">\n<p class=\"mc\" style=\"margin:0;font-size:18px;font-weight:800;line-height:1.4\">{{chosen.label}}で出航する？</p>\n<p style=\"margin:0;font-size:13px;line-height:1.5;color:#5E564B\">航路は 1/4 まで変わらない · 魚の名前もこのまま</p>\n<div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px\">\n<button type=\"button\" onClick=\"{{cancel}}\" class=\"ui\" style=\"height:48px;margin:0;border:1.5px solid #B9AB90;background:transparent;color:#1F1B16;font-size:15px;cursor:pointer\">やめる</button>\n<button type=\"button\" onClick=\"{{decide}}\" class=\"mc\" style=\"height:48px;margin:0;border:0;background:#A8231B;color:#FFF8EC;font-size:17px;font-weight:800;cursor:pointer\">出航する</button>\n</div>\n</div>\n</sc-if>\n<sc-if value=\"{{isDone}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"border:1.5px solid #A8231B;background:#FBF7EE;padding:18px 16px 16px;display:flex;flex-direction:column;gap:10px;position:relative\">\n<span class=\"mc\" aria-hidden=\"true\" style=\"position:absolute;right:14px;top:-16px;width:52px;height:52px;box-sizing:border-box;border:2.5px solid #A8231B;border-radius:50%;color:#A8231B;background:#FBF7EE;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;transform:rotate(-12deg)\">発</span>\n<p style=\"margin:0;font-size:12px;color:#5E564B\">揚げた旗</p>\n<p class=\"mc\" style=\"margin:0;font-size:20px;font-weight:800\">{{chosen.label}}</p>\n<p class=\"mc\" style=\"margin:0;font-size:15px;line-height:30px;font-weight:500;background:repeating-linear-gradient(180deg,rgba(0,0,0,0) 0 23px,#D9CCB2 23px 24px,rgba(0,0,0,0) 24px 30px)\">{{chosen.after}}</p>\n<p style=\"margin:0;font-size:13px;color:#5E564B;border-top:1px solid #DDD2BC;padding-top:10px\">次の場面　12/26（土）5:00</p>\n</div>\n</sc-if>\n</div>\n\n<div style=\"margin:16px 16px 0;display:flex;justify-content:center\">\n<button type=\"button\" onClick=\"{{reset}}\" class=\"ui\" style=\"min-height:44px;margin:0;padding:0 12px;border:0;background:transparent;color:#6A604F;font-size:12px;text-decoration:underline;cursor:pointer\">見本を最初に戻す</button>\n</div>\n\n</div>",
    css: "body{margin:0}\na{color:#A8231B}a:hover{color:#1F1B16}\n.mc{font-family:'Shippori Mincho',serif}\n.ui{font-family:'Zen Kaku Gothic New','Hiragino Sans',sans-serif}\n.card{display:flex;align-items:flex-start;gap:12px;width:100%;margin:0;padding:14px 14px 14px 12px;box-sizing:border-box;text-align:left;cursor:pointer;color:#1F1B16;font-family:'Zen Kaku Gothic New','Hiragino Sans',sans-serif}\n.card:disabled{cursor:default}\n.prose p{margin:0}\n.fish{position:relative;width:76px;height:70px;overflow:hidden;flex:none;image-rendering:pixelated}\n.fish img{position:absolute;left:0;top:0;width:608px;height:70px;max-width:none;image-rendering:pixelated;animation:idle8 1.28s steps(8,end) infinite}\n@keyframes idle8{from{transform:translateX(0)}to{transform:translateX(-608px)}}\n@media (prefers-reduced-motion:reduce){.fish img{animation:none}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const s = this.state || {};
    const name = s.name !== undefined ? s.name : 'ひれなし';
    const pick = s.pick !== undefined ? s.pick : null;
    const done = !!s.done, conf = !!s.conf && !done && !!(s.name !== undefined ? s.name : 'ひれなし').trim();
    const F = [
      { label: '紅の旗', c: '#A8231B', hint: '攻めの海へ · 艦砲射撃を狙える航路', trial: '', reward: '今日　最初の攻撃 攻撃スコア +0.10', after: '紅の旗が上がった。沖の黒い雲のほうから風が来た' },
      { label: '白の旗', c: '#FFFFFF', hint: '守りの海へ · 要塞化を狙える航路', trial: '', reward: '今日　補強に成功したマス 守備スコア +10%', after: '白い旗を揚げると、沖の霧が港の入り口まで寄ってきた' },
      { label: '金の旗', c: '#C9962E', hint: '切り札の海へ · 要塞化と艦砲射撃に出会う回数が多い', trial: '今日 2 回挑戦', reward: '機雷', after: '金の旗を揚げると、切り札の知らせを持った人が桟橋を走ってきた' }
    ];
    const flags = F.map((f, i) => {
      const on = pick === i, tool = !!f.trial;
      return Object.assign({}, f, {
        hasTrial: tool, noTrial: !tool, pressed: on ? 'true' : 'false', off: done,
        bd: on ? '#A8231B' : '#D8CDB6', bg: on ? '#FFFBF2' : '#FBF7EE', op: done && !on ? '.42' : '1',
        rbd: tool ? '#1F1B16' : '#CDBFA4', rbg: tool ? '#1F1B16' : '#EFE6D2', rfg: tool ? '#FBF7EE' : '#1F1B16',
        pick: () => { if (!done) this.setState({ pick: i }); }
      });
    });
    const chosen = pick === null ? F[0] : F[pick];
    const D = ['25', '26', '27', '28', '29', '30', '31', '1', '2', '3', '4'];
    const MK = { 4: '???', 6: '???', 7: '???', 8: '???', 10: '???' };
    const days = D.map((d, i) => Object.assign({ d, mark: MK[i] || '' }, i === 0 ? { bd: '#A8231B', bg: '#F3ECDC', fg: '#A8231B', fw: '700' } : { bd: '#B9AB90', bg: 'transparent', fg: '#6A604F', fw: '500' }));
    return {
      name, count: name.length, shown: name.trim() ? name.trim() : '［名前］', noName: !name.trim(), nameBad: name.trim() ? 'false' : 'true', nameBd: name.trim() ? '#1F1B16' : '#A8231B',
      setName: (e) => this.setState({ name: String(e.target.value || '').slice(0, 8) }),
      flags, chosen, days,
      noPick: !done && !conf && pick === null && !!name.trim(), needName: !done && !conf && !name.trim(), canGo: !done && !conf && pick !== null && !!name.trim(), isConfirm: conf, isDone: done,
      goLabel: chosen.label + 'を揚げる',
      go: () => this.setState({ conf: true }),
      cancel: () => this.setState({ conf: false }),
      decide: () => { if (name.trim()) this.setState({ conf: false, done: true }); else this.setState({ conf: false }); },
      reset: () => this.setState({ pick: null, done: false, conf: false, name: 'ひれなし' })
    };
  }
}
      return Component;
    },
  },
  "Y05_kokaiki_yokuasa": {
    tpl: "<div class=\"ui\" style=\"width:390px;min-height:1060px;background:#F3ECDC;color:#1F1B16;padding-bottom:64px;box-sizing:border-box\">\n\n<div style=\"height:62px;padding:9px 12px 0;box-sizing:border-box;display:flex;align-items:center;gap:12px\">\n<a aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1px solid #CDBFA4;background:#FBF7EE;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M10 3L5 8l5 5\" fill=\"none\" stroke=\"#1F1B16\" stroke-width=\"1.6\"></path></svg></a>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:4px;font-weight:500\">\n<span style=\"font-size:11px;line-height:1;letter-spacing:.12em;color:#6A604F\">RULE THE WAVES · 航海記</span>\n<span class=\"mc\" style=\"font-size:19px;line-height:1.1;font-weight:800\">紅の航路　三日目</span>\n</h1>\n<span style=\"margin-left:auto;font-size:12px;line-height:1.4;color:#6A604F;text-align:right\">12/27（日）<br>5:00</span>\n</div>\n\n<div style=\"margin:24px 16px 0;display:flex;align-items:center;gap:12px\">\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n<span class=\"mc\" style=\"font-size:17px;font-weight:800;letter-spacing:.2em\">きのうの航海</span>\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n</div>\n\n<div style=\"margin:14px 16px 0;padding:18px 16px;background:#FBF7EE;border:1.5px solid #D8CDB6;display:flex;flex-direction:column;gap:14px\">\n<div style=\"display:flex;flex-direction:column;gap:4px\">\n<p style=\"margin:0;font-size:12px;letter-spacing:.1em;color:#A8231B;font-weight:700\">十二月二十六日　黒い雲</p>\n<h2 class=\"mc\" style=\"margin:0;font-size:24px;line-height:1.3;font-weight:800\">嵐を突っ切る</h2>\n</div>\n\n<div style=\"display:flex;align-items:center;gap:12px\">\n<div style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:8px\">\n<p style=\"margin:0;font-size:13px;line-height:1.5\"><b style=\"color:#A8231B\">試練</b>　次の挑戦で 7 問以上</p>\n<div style=\"display:flex;gap:3px;align-items:center\" aria-label=\"{{meterLabel}}\">\n<sc-for list=\"{{meter}}\" as=\"m\" hint-placeholder-count=\"10\"><span style=\"width:18px;height:16px;box-sizing:border-box;border:1px solid {{m.bd}};background:{{m.bg}}\"></span><sc-if value=\"{{m.line}}\" hint-placeholder-val=\"{{ false }}\"><span style=\"width:2px;height:24px;background:#A8231B\"></span></sc-if></sc-for>\n</div>\n<p style=\"margin:0;font-size:13px;font-weight:700\">正解 {{ok}} / 10</p>\n</div>\n<sc-if value=\"{{win}}\" hint-placeholder-val=\"{{ true }}\"><span class=\"stamp\" role=\"img\" aria-label=\"合格\" style=\"flex:none;display:block\"><svg viewBox=\"0 0 80 80\" width=\"84\" height=\"84\" aria-hidden=\"true\" style=\"display:block\"><path d=\"M40.0 11.0 A8 8 0 0 1 54.5 14.9 A8 8 0 0 1 65.1 25.5 A8 8 0 0 1 69.0 40.0 A8 8 0 0 1 65.1 54.5 A8 8 0 0 1 54.5 65.1 A8 8 0 0 1 40.0 69.0 A8 8 0 0 1 25.5 65.1 A8 8 0 0 1 14.9 54.5 A8 8 0 0 1 11.0 40.0 A8 8 0 0 1 14.9 25.5 A8 8 0 0 1 25.5 14.9 A8 8 0 0 1 40.0 11.0 Z\" fill=\"none\" stroke=\"#A8231B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"></path><path d=\"M31.1 23.8 L32.5 23.0 L33.9 22.4 L35.3 21.9 L36.9 21.5 L38.4 21.2 L40.0 21.1 L41.5 21.1 L43.1 21.2 L44.7 21.5 L46.2 21.8 L47.7 22.3 L49.2 23.0 L50.6 23.7 L51.9 24.6 L53.2 25.6 L54.4 26.7 L55.5 27.9 L56.5 29.2 L57.4 30.6 L58.2 32.0 L58.9 33.5 L59.4 35.1 L59.8 36.7 L60.1 38.4 L60.2 40.0 L60.2 41.7 L60.1 43.4 L59.8 45.1 L59.4 46.7 L58.8 48.3 L58.1 49.9 L57.3 51.4 L56.4 52.8 L55.3 54.2 L54.1 55.5 L52.8 56.6 L51.4 57.7 L50.0 58.6 L48.4 59.5 L46.8 60.2 L45.1 60.7 L43.4 61.1 L41.6 61.4 L39.9 61.6 L38.1 61.5 L36.3 61.4 L34.5 61.1 L32.8 60.6 L31.1 60.0 L29.4 59.2 L27.8 58.4 L26.3 57.3 L24.8 56.2 L23.5 54.9 L22.3 53.6 L21.1 52.1 L20.2 50.5 L19.3 48.9 L18.6 47.1 L18.0 45.3 L17.5 43.5 L17.3 41.6 L17.1 39.8 L17.2 37.9 L17.3 36.0 L17.7 34.1 L18.2 32.2 L18.8 30.4 L19.6 28.7 L20.6 27.0 L21.7 25.4 L22.9 23.9\" fill=\"none\" stroke=\"#A8231B\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><text x=\"40\" y=\"45.5\" text-anchor=\"middle\" font-family=\"Shippori Mincho, serif\" font-weight=\"800\" font-size=\"15\" fill=\"#A8231B\">合格</text></svg></span></sc-if><sc-if value=\"{{lose}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"mc stamp\" role=\"img\" aria-label=\"届かず\" style=\"width:74px;height:74px;flex:none;box-sizing:border-box;border:3px solid {{stampC}};border-radius:50%;color:{{stampC}};display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800\">{{stamp}}</span></sc-if>\n</div>\n\n<p class=\"mc\" style=\"margin:0;font-size:16px;line-height:32px;font-weight:500;background:repeating-linear-gradient(180deg,rgba(0,0,0,0) 0 25px,#D9CCB2 25px 26px,rgba(0,0,0,0) 26px 32px)\">{{after}}</p>\n\n<div style=\"border-top:1px solid #DDD2BC;padding-top:12px;display:flex;flex-direction:column;gap:8px\">\n<p style=\"margin:0;font-size:12px;color:#5E564B\">手に入れたもの</p>\n<sc-if value=\"{{win}}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display:flex;flex-direction:column;gap:8px\">\n<div style=\"display:flex;align-items:center;gap:12px;padding:10px 12px;background:#F3ECDC;border:1px solid #CDBFA4\">\n<span style=\"width:48px;height:48px;flex:none;box-sizing:border-box;border-radius:50%;border:1.5px solid #1F1B16;background:#1B2A48;overflow:hidden;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 24 24\" width=\"36\" height=\"36\" shape-rendering=\"crispEdges\" aria-hidden=\"true\" style=\"display:block;flex:none\"><path fill=\"#02050E\" d=\"M5 8h3v1H5zM9 9h10v1H9zM20 10h1v1H20zM21 11h1v1H21zM9 12h1v1H9zM21 12h1v1H21zM6 13h2v1H6zM5 14h1v1H5zM9 14h10v1H9zM5 15h3v1H5z\"></path><path fill=\"#65C4D2\" d=\"M2 9h1v1H2zM2 10h1v1H2zM4 10h1v1H4zM12 10h4v1H12zM3 12h1v1H3zM4 13h1v1H4zM2 14h1v1H2z\"></path><path fill=\"#0F1D41\" d=\"M5 9h1v1H5zM8 9h1v1H8zM6 10h2v1H6zM20 12h1v1H20zM8 13h8v1H8zM19 13h2v1H19zM8 14h1v1H8z\"></path><path fill=\"#364463\" d=\"M6 9h2v1H6zM19 10h1v1H19zM7 11h2v1H7zM11 11h1v1H11zM5 12h2v1H5zM8 12h1v1H8zM6 14h2v1H6z\"></path><path fill=\"#2D3D63\" d=\"M8 10h1v1H8zM5 11h2v1H5zM9 11h2v1H9zM12 11h4v1H12zM19 11h2v1H19zM10 12h6v1H10zM19 12h1v1H19z\"></path><path fill=\"#946E89\" d=\"M9 10h3v1H9zM16 10h3v1H16zM7 12h1v1H7z\"></path><path fill=\"#833340\" d=\"M16 11h3v1H16zM16 12h3v1H16zM16 13h3v1H16z\"></path></svg></span>\n<span style=\"display:flex;flex-direction:column;gap:3px\"><b class=\"mc\" style=\"font-size:16px\">魚雷</b><span style=\"font-size:12px;color:#5E564B\">明日の朝から使える</span></span>\n</div>\n<div style=\"display:flex;align-items:center;gap:12px;padding:10px 12px;background:#E4F0E6;border:1px solid #1E5631\">\n<span class=\"wear\" role=\"img\" aria-label=\"割れた鉄兜を着けたバスピス\"><span class=\"run\"><img src=\"/tree/brand/ev/newyear/manual/5b5533915972de31d3df6987d2a5e35c.png\" alt=\"\"><img src=\"/tree/brand/ev/newyear/manual/03b6d24ce468c2ea0c12f0fa1b3a1fe3.png\" alt=\"\"></span></span>\n<span style=\"flex:1;min-width:0;display:flex;flex-direction:column;gap:3px\"><b class=\"mc\" style=\"font-size:16px;color:#1E5631\">パーツ　割れた鉄兜</b><span style=\"font-size:12px;color:#1E5631\">頭の枠 · ボス戦のスキルが 1 つ増える</span></span>\n<a style=\"min-height:44px;padding:0 8px;display:flex;align-items:center;font-size:13px;font-weight:700;color:#1E5631\">着ける</a>\n</div>\n</div>\n</sc-if>\n<sc-if value=\"{{lose}}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin:0;font-size:14px;line-height:1.6;color:#5E564B\">なし · 航路は先へ続いている</p></sc-if>\n</div>\n</div>\n\n<div style=\"margin:30px 16px 0;display:flex;align-items:center;gap:12px\">\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n<span class=\"mc\" style=\"font-size:17px;font-weight:800;letter-spacing:.2em\">今日の場面</span>\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n</div>\n\n<a style=\"display:block;margin:14px 3px 0;text-decoration:none;color:#1F1B16\">\n<img src=\"{{nextImg}}\" alt=\"{{nextAlt}}\" style=\"display:block;width:384px;height:256px;image-rendering:pixelated\">\n<span style=\"display:flex;align-items:center;gap:12px;padding:14px 13px 0\">\n<span style=\"display:flex;flex-direction:column;gap:6px\"><span style=\"font-size:12px;letter-spacing:.1em;color:#A8231B;font-weight:700\">十二月二十七日</span><span class=\"mc\" style=\"font-size:24px;font-weight:800;line-height:1.2\">{{nextTitle}}</span></span>\n<span class=\"mc\" style=\"margin-left:auto;height:48px;padding:0 22px;background:#A8231B;color:#FFF8EC;display:flex;align-items:center;font-size:17px;font-weight:800;letter-spacing:.1em\">読む</span>\n</span>\n</a>\n\n</div>",
    css: "body{margin:0}\na{color:#A8231B}a:hover{color:#1F1B16}\n.mc{font-family:'Shippori Mincho',serif}\n.wear{width:64px;height:64px;flex:none;box-sizing:border-box;border-radius:50%;border:1.5px solid #1F1B16;background:#1B2A48;overflow:hidden;position:relative;display:block}.wear .run{position:absolute;left:-7px;top:-11px;width:608px;height:70px;animation:wear8 1.28s steps(8,end) infinite}.wear img{position:absolute;left:0;top:0;width:608px;height:70px;max-width:none;image-rendering:pixelated}@keyframes wear8{from{transform:translateX(0)}to{transform:translateX(-608px)}}@media (prefers-reduced-motion:reduce){.wear .run{animation:none}}\n.ui{font-family:'Zen Kaku Gothic New','Hiragino Sans',sans-serif}\n@keyframes stamp{0%{transform:scale(2.2) rotate(-8deg);opacity:0}40%{opacity:1}70%{transform:scale(.94) rotate(-8deg)}100%{transform:rotate(-8deg);opacity:1}}\n.stamp{transform:rotate(-8deg);animation:stamp .5s steps(5) .3s backwards}\n@media (prefers-reduced-motion:reduce){.stamp{animation:none}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const win = (this.props.result ?? '越えた') === '越えた';
    const ok = win ? 8 : 5;
    const meter = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
      line: n === 6,
      bd: n < ok ? '#1F1B16' : '#B9AB90',
      bg: n < ok ? (win ? '#1F1B16' : '#8A7F6C') : '#F3ECDC'
    }));
    return {
      win, lose: !win, ok, meter,
      meterLabel: '10 問のうち正解 ' + ok + '（7 問以上で越える）',
      stamp: '届かず', stampC: win ? '#A8231B' : '#5E564B',
      after: win ? '横波を二度かぶって雲の下へ抜けた。波が甲板に運んできた割れた鉄兜を拾った。' : '波に押し戻され、近くに見えた島の裏の入り江へ逃げた。',
      nextImg: win ? '/tree/brand/ev/newyear/manual/6c7b65c90ecd4fe2c9a4da11e1726c33.png' : '/tree/brand/ev/newyear/manual/d3e1a83b9e9415470b66387a15acc79c.png',
      nextAlt: win ? '静まった海と、海の底で青く光るかけら' : '嵐のあとの入り江と、打ち上げられた綱',
      nextTitle: win ? '雲のあとの海' : '島の裏の入り江'
    };
  }
}
      return Component;
    },
  },
  "Y06_kokaiki_osame": {
    tpl: "<div class=\"ui\" style=\"width:390px;min-height:1944px;background:#F3ECDC;color:#1F1B16;padding-bottom:28px;box-sizing:border-box\">\n\n<div style=\"height:62px;padding:9px 12px 0;box-sizing:border-box;display:flex;align-items:center;gap:12px\">\n<a aria-label=\"盤面へ戻る\" style=\"width:44px;height:44px;flex:none;box-sizing:border-box;border:1px solid #CDBFA4;background:#FBF7EE;display:flex;align-items:center;justify-content:center\"><svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M10 3L5 8l5 5\" fill=\"none\" stroke=\"#1F1B16\" stroke-width=\"1.6\"></path></svg></a>\n<h1 style=\"margin:0;display:flex;flex-direction:column;gap:4px;font-weight:500\">\n<span style=\"font-size:11px;line-height:1;letter-spacing:.12em;color:#6A604F\">RULE THE WAVES · 航海記</span>\n<span class=\"mc\" style=\"font-size:19px;line-height:1.1;font-weight:800\">紅の航路　航海納め</span>\n</h1>\n<span style=\"margin-left:auto;font-size:12px;line-height:1.4;color:#6A604F;text-align:right\">1/4（月）<br>十一日目</span>\n</div>\n\n<div style=\"margin:24px 16px 0;display:flex;align-items:center;gap:12px\">\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n<span class=\"mc\" style=\"font-size:17px;font-weight:800;letter-spacing:.4em\">結末</span>\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n</div>\n<p style=\"margin:8px 16px 0;font-size:12px;line-height:1.5;color:#6A604F;text-align:center\">引き綱の朝 ― 自分の船で引く</p>\n\n<div style=\"margin:22px 0 0;display:flex;flex-direction:column;align-items:center;gap:12px\">\n<img src=\"/tree/newyear/story/om/R01.png\" alt=\"引き綱の先頭のお守り\" style=\"width:132px;height:252px;image-rendering:pixelated\">\n<p style=\"margin:6px 0 0;font-size:12px;color:#5E564B\">称号</p>\n<h2 class=\"mc\" style=\"margin:-4px 0 0;font-size:32px;line-height:1.2;font-weight:800\">引き綱の先頭</h2>\n\n</div>\n\n<div style=\"margin:24px 16px 0;padding:22px 22px 24px;background:#FFFDF8;border:1.5px solid #D8CDB6\"><div class=\"mc\" style=\"font-size:17px;line-height:34px;letter-spacing:.05em;font-weight:500;color:#1F1B16;background:repeating-linear-gradient(180deg,rgba(0,0,0,0) 0 27px,#D9CCB2 27px 28px,rgba(0,0,0,0) 28px 34px)\">\n<p style=\"margin:0;text-indent:1em\">留め具をかみ合わせ、綱を船尾の太い柱に巻きつけた。帆を張ると船は一度うしろへ引かれ、それから少しずつ前へ出た。綱を伝って、錨が海底を離れる振動が手に響いた。</p>\n<p style=\"margin:0;text-indent:1em\">宝船が浮くと、船べりのよろい姿の男が槍を甲板に置いた。男も綱を引きはじめると、わたしの手にかかる力は半分ほどになった。鷹は帆柱を離れ、二隻の上で輪を描いた。</p>\n<p style=\"margin:0;text-indent:1em\">港の灯が見えるまで、男は一度も手を休めなかった。入港は四日遅れた。</p>\n<p style=\"margin:0;text-indent:1em\">桟橋の端には、沈んだ三つめの灯と同じ形の灯がともっていた。</p>\n</div></div>\n\n<div style=\"margin:30px 16px 0;display:flex;align-items:center;gap:12px\">\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n<span class=\"mc\" style=\"font-size:17px;font-weight:800;letter-spacing:.2em\">たどった航路</span>\n<span style=\"flex:1;height:1px;background:#CDBFA4\"></span>\n</div>\n\n<ol style=\"margin:16px 16px 0;padding:0;list-style:none\">\n<sc-for list=\"{{path}}\" as=\"p\" hint-placeholder-count=\"11\">\n<li style=\"display:grid;grid-template-columns:40px 18px minmax(0,1fr);column-gap:8px;align-items:start;min-height:40px\">\n<span style=\"font-size:12px;line-height:20px;color:#5E564B;text-align:right\">{{p.date}}</span>\n<span style=\"position:relative;height:100%;display:flex;justify-content:center\"><span style=\"position:absolute;top:0;bottom:0;width:0;border-left:1.5px {{p.ls}} #CDBFA4\"></span><span style=\"position:relative;width:12px;height:12px;margin-top:4px;box-sizing:border-box;border-radius:50%;background:{{p.dot}};border:1.5px solid #A8231B\"></span></span>\n<span style=\"display:flex;flex-direction:column;gap:2px;padding-bottom:10px\"><span class=\"mc\" style=\"font-size:16px;line-height:20px;font-weight:700\">{{p.title}}</span><span style=\"font-size:12px;line-height:1.4;color:#5E564B\">→ {{p.pick}}</span></span>\n</li>\n</sc-for>\n</ol>\n\n<p style=\"margin:16px 16px 0;padding:12px 14px;border:1px solid #D8CDB6;background:#FBF7EE;font-size:13px;line-height:1.6;color:#1F1B16\">称号とおまもりはアイコンの装飾に使えるよ</p>\n\n<div style=\"margin:16px 16px 0\">\n<a class=\"mc\" style=\"height:52px;background:#A8231B;color:#FFF8EC;text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;letter-spacing:.12em\">盤面へ</a>\n</div>\n\n</div>",
    css: "body{margin:0}\na{color:#A8231B}a:hover{color:#1F1B16}\n.mc{font-family:'Shippori Mincho',serif}\n.ui{font-family:'Zen Kaku Gothic New','Hiragino Sans',sans-serif}\n@keyframes rise{from{transform:translateY(18px) rotate(-4deg);opacity:0}to{transform:rotate(-4deg);opacity:1}}",
    make: (DCLogic) => {
class Component extends DCLogic {
  renderVals() {
    const P = [
      ['12/25', '出航の朝', '紅の旗'], ['12/26', '黒い雲', '嵐を突っ切る'], ['12/27', '雲のあとの海', '潜って確かめる'],
      ['12/28', '綱をはさんで', '一騎打ちを受ける'], ['12/29', '剣を手にした朝', 'サメの前で剣を振る'], ['12/30', '牙の海峡', '一気に抜ける'],
      ['12/31', '深い海の大晦日', '深海の灯を探す'], ['1/1', '暗い海の元日', '明るい海へ出る'], ['1/2', '初日のあとの夢', '夢の鷹を追う'],
      ['1/3', '鷹の輪の下', '鷹についていく'], ['1/4', '引き綱の朝', '自分の船で引く']
    ];
    return { path: P.map(([date, title, pick], i) => ({ date, title, pick, dot: i === P.length - 1 ? '#A8231B' : '#F3ECDC', ls: i === P.length - 1 ? 'none' : 'solid' })) };
  }
}
      return Component;
    },
  },
};
