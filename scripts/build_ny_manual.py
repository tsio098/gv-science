#!/usr/bin/env python3
"""
お正月の説明書ムービー（ボード U00 と、U00 が読み込む画面）を LIFF に入れる（2026-12-20 先生「ボードの動く画面をそのまま」）。

ボードの .dc.html をそのまま読み、テンプレート・<helmet> の CSS・ロジックのクラスを
src/screens/tree/event/newyear/manual/boards.gen.ts に書き出す（eval を使わずに済むよう、クラスはそのままコードとして入れる）。
絵（/_blob/<id>）は public の同じ絵（sha256 が同じ）を指すか、public/tree/brand/ev/newyear/manual/ にコピーする。
three.js（ボードの <script src>）は LIFF の npm の three（同じ 0.128.0・sha256 一致）を window.THREE に置いて使う。

  python3 scripts/build_ny_manual.py <ボードの .dc.html の置き場> <blob_map.json（blob の id → 手元の絵のパス）>

ボードを直したら、.dc.html を取り直してもう一度実行する。字が増えたら scripts/build-trophy-fonts.py も。
"""
import hashlib
import json
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'src', 'screens', 'tree', 'event', 'newyear', 'manual', 'boards.gen.ts')
PUB = os.path.join(ROOT, 'public')
IMG_DIR = os.path.join(PUB, 'tree', 'brand', 'ev', 'newyear', 'manual')
IMG_URL = '/tree/brand/ev/newyear/manual/'
THREE_BLOB = '01c0eaa08a79ff78c23e47c0993d51ef'
ENTRY = 'U00_manual'


def sha(p):
    with open(p, 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()


def part(src, a, b):
    i, j = src.find(a), src.find(b)
    assert i >= 0 and j > i, (a, b)
    return src[i + len(a):j]


def load(board_dir, name):
    with open(os.path.join(board_dir, name + '.dc.html'), encoding='utf-8') as f:
        s = f.read()
    xdc = part(s, '<x-dc>', '</x-dc>')
    helmet = part(xdc, '<helmet>', '</helmet>') if '<helmet>' in xdc else ''
    tpl = xdc.replace('<helmet>' + helmet + '</helmet>', '') if helmet else xdc
    css = '\n'.join(re.findall(r'<style>(.*?)</style>', helmet, re.S))
    m = re.search(r'<script type="text/x-dc" data-dc-script[^>]*>(.*?)</script>', s, re.S)
    assert m, name
    logic = m.group(1).strip()
    assert 'class Component extends DCLogic' in logic, name
    return {'tpl': tpl.strip(), 'css': css.strip(), 'logic': logic}


def main():
    board_dir, map_path = sys.argv[1], sys.argv[2]
    with open(map_path) as f:
        blob_map = json.load(f)

    # U00 から dc-import をたどって要る画面だけ
    boards, todo = {}, [ENTRY]
    while todo:
        n = todo.pop()
        if n in boards:
            continue
        boards[n] = load(board_dir, n)
        todo += re.findall(r'<dc-import name="([^"]+)"', boards[n]['tpl'])

    # public の絵の sha256 → URL
    pub = {}
    for dp, _, fs in os.walk(PUB):
        for fn in fs:
            if fn.lower().endswith(('.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg')):
                p = os.path.join(dp, fn)
                pub.setdefault(sha(p), '/' + os.path.relpath(p, PUB).replace(os.sep, '/'))

    os.makedirs(IMG_DIR, exist_ok=True)
    urls = {}

    def url_of(bid):
        if bid in urls:
            return urls[bid]
        src = blob_map[bid]
        if not os.path.isabs(src):
            src = os.path.join(ROOT, src)
        h = sha(src)
        if h in pub and not pub[h].startswith(IMG_URL):
            u = pub[h]
        else:
            ext = os.path.splitext(src)[1].lower() or '.png'
            dst = os.path.join(IMG_DIR, bid + ext)
            if not os.path.exists(dst) or sha(dst) != h:
                shutil.copyfile(src, dst)
            u = IMG_URL + bid + ext
        urls[bid] = u
        return u

    def fix_blobs(text):
        text = re.sub(r'/_blob/([0-9a-f]{32})', lambda m: url_of(m.group(1)), text)
        # コードの中で '/_blob/' + id と組む絵（ボス・遠くの船など）: id の文字列を URL にし、前の '/_blob/' を外す
        text = re.sub(r"(['\"])([0-9a-f]{32})\1",
                      lambda m: m.group(1) + url_of(m.group(2)) + m.group(1) if m.group(2) in blob_map else m.group(0), text)
        text = text.replace("'/_blob/' + ", "'' + ")
        assert '/_blob/' not in text, re.findall(r'.{40}/_blob/.{40}', text)[:3]
        return text

    # 生徒向けの言葉づかい（挑む→挑戦・攻め→攻撃スコア・効き目→効果・2026-12-20 先生）。ボードの中の画面の文にも同じ表を当てる
    with open(os.path.join(HERE, 'ny_wording.json'), encoding='utf-8') as f:
        wording = json.load(f)
    for n, b in boards.items():
        assert THREE_BLOB not in b['tpl'] + b['css'] + b['logic'], n
        for k in ('tpl', 'logic'):
            for a, z in wording:
                b[k] = b[k].replace(a, z)
        for k in ('tpl', 'css', 'logic'):
            b[k] = fix_blobs(b[k])
        # 他のボードへのリンクはムービーの中では使わない（押せない・飛ばない）
        b['tpl'] = re.sub(r'(<a\b[^>]*?)\shref="[^"]*"', r'\1', b['tpl'])

    # 閉じるボタン（ボードでは飾り）を LIFF の「閉じる」につなぐ
    u = boards[ENTRY]
    old = '<button type="button" aria-label="閉じる" '
    assert u['tpl'].count(old) == 1
    u['tpl'] = u['tpl'].replace(old, '<button type="button" aria-label="閉じる" onClick="{{ $close }}" ')

    # 大文字を含む属性名（onClick・viewBox など）。テンプレートを HTML として読むと小文字になるので戻す表
    case = {}
    for b in boards.values():
        for a in re.findall(r'\s([A-Za-z][\w:-]*[A-Z][\w:-]*)=', b['tpl']):
            case[a.lower()] = a

    # 使われていない絵は消す（前の版の残り）
    used = {os.path.basename(v) for v in urls.values() if v.startswith(IMG_URL)}
    for fn in os.listdir(IMG_DIR):
        if fn not in used:
            os.remove(os.path.join(IMG_DIR, fn))

    lines = [
        '// @ts-nocheck',
        '/* 自動生成（scripts/build_ny_manual.py）・手で直さない。ボード（お正月 U00 の説明書ムービーと、その中の画面）のテンプレート・CSS・ロジック */',
        '/* eslint-disable */',
        f'export const ENTRY = {json.dumps(ENTRY)};',
        f'export const ATTR_CASE: Record<string, string> = {json.dumps(case, ensure_ascii=False)};',
        'export const BOARDS: Record<string, any> = {',
    ]
    for n in sorted(boards):
        b = boards[n]
        lines.append(f'  {json.dumps(n)}: {{')
        lines.append(f'    tpl: {json.dumps(b["tpl"], ensure_ascii=False)},')
        lines.append(f'    css: {json.dumps(b["css"], ensure_ascii=False)},')
        lines.append('    make: (DCLogic) => {')
        lines.append(b['logic'])
        lines.append('      return Component;')
        lines.append('    },')
        lines.append('  },')
    lines.append('};')
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')
    copied = sum(1 for v in urls.values() if v.startswith(IMG_URL))
    print(f'{len(boards)} 画面・絵 {len(urls)} 枚（public の同じ絵 {len(urls) - copied}・コピー {copied}）→ {os.path.relpath(OUT, ROOT)}')


if __name__ == '__main__':
    main()
