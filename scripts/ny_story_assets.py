"""お正月の航海記（束 H）の LIFF 用の素材を public/tree/newyear/story/ に書き出す。手で直さない（元を直してこれを回す）。
使い方（PIL の入った python）: python3 scripts/ny_story_assets.py [ANCHOR_TREE_logo のフォルダ]
- text.json: 本文（題・本文・vary・名付けのあと・選択肢の文・after・試練の文（翌朝の画面用）・結末）。筋（行き先・試練・効き目）は Proxy（src/ny_story.js）が持つ。選択肢の並び（k）は元のまま
- ill/<場面>.webp: 挿絵 384×256（ボード ⑧ と画素で照合した元の絵・ill_map.json）
- om/<結末>.png: お守り 88×168（omamori/large）
- wear/<名>.png: パーツを着けたバスピスのシート 608×70（M07・board_wg_1219 と同じ絵）"""
import json, os, sys, shutil
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
L = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '../../../大学リサーチ+app/ANCHOR_TREE_logo')
ST = os.path.join(L, '_newyear_tools/story')
OUT = os.path.join(here, '../public/tree/newyear/story')
for d in ('ill', 'om', 'wear'):
    shutil.rmtree(os.path.join(OUT, d), ignore_errors=True)
    os.makedirs(os.path.join(OUT, d))

# 本文
nodes, ends = {}, {}
for R in 'RWG':
    r = json.load(open(os.path.join(ST, f'fable_1217/route_{R}.json'), encoding='utf-8'))
    for e in r['endings']:
        ends[e['id']] = {'n': e['name'], 't': e['title'], 'x': e['text']}
    for n in r['nodes']:
        if n['id'] in nodes: continue
        cs = []
        for c in n['choices']:
            h = c['hint']
            # 試練の選択肢はヒントを出さない（試練の行が出る）・「この道へ: なし」は「手に入るものなし」のチップ
            if 'trial' in c or h.startswith('この道へ:'): h = ''
            x = {'l': c['label'], 'h': h}
            if c.get('after'): x['a'] = c['after']
            if c.get('ok'): x['oa'], x['na'], x['tr'] = c['ok']['after'], c['ng']['after'], c['trial']
            if c.get('flag_trial'): x['ft'] = [c['flag_trial']['req'], c['flag_trial']['trial']]
            if c.get('flag_part'): x['fa'], x['fr'] = c['flag_part']['after'], c['flag_part']['req']
            cs.append(x)
        o = {'d': n['day'], 't': n['title'], 'x': n['text'], 'c': cs}
        if n.get('vary'): o['v'] = [[v['req'], v['text']] for v in n['vary']]
        if n.get('naming'): o['nm'] = n['naming']['after']
        nodes[n['id']] = o
json.dump({'n': nodes, 'e': ends}, open(os.path.join(OUT, 'text.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)

# 挿絵（ill_map.json: 場面 → kokaiki_1217 からの相対パス。':2' = 192 の絵を 2 倍・'board:' = ボードの 768 を半分）
K = os.path.join(L, 'png_nb/newyear/codex/kokaiki_1217')
ill = json.load(open(os.path.join(ST, 'ill_map.json'), encoding='utf-8'))
assert set(ill) == set(nodes), set(nodes) ^ set(ill)
for i, p in ill.items():
    if p.startswith('board:'): im = Image.open(os.path.join(ST, p[6:])).convert('RGB').resize((384, 256), Image.NEAREST)
    elif p.endswith(':2'): im = Image.open(os.path.join(K, p[:-2])).convert('RGB').resize((384, 256), Image.NEAREST)
    else: im = Image.open(os.path.join(K, p)).convert('RGB')
    assert im.size == (384, 256), (i, im.size)
    im.save(os.path.join(OUT, 'ill', f'{i}.webp'), 'WEBP', quality=92, method=6)

# お守り
for e in ends:
    shutil.copy(os.path.join(L, 'png_nb/newyear/omamori/large', e[2:] + '.png'), os.path.join(OUT, 'om', e[2:] + '.png'))

# 着けた姿（名前は nyStory.tsx の NY_WEAR と同じ）
M = os.path.join(L, 'png_nb/newyear/parts/series/_tools/m07_1213')
W = {'base': 'idle_base.png', 'raikumo': 'idle_raikumo.png', 'fuji': 'idle_fuji.png', 'hachi': 'idle_s_M_hatsuhi.png', 'sora': 'idle_eye_sorayomi.png',
     'kakera': 'idle_item_kaminari2.png', 'hobashira': 'idle_item_hobashira3.png', 'rashin': 'idle_s_M_compass.png', 'musubi': 'idle_ring_doku.png'}
for k, f in W.items(): shutil.copy(os.path.join(M, f), os.path.join(OUT, 'wear', k + '.png'))
for k, f in {'hozuna': 'wear_hozuna.png', 'kaigara': 'idle_ring_hado.png', 'plank': 'idle_s_Bg_plank.png'}.items():
    shutil.copy(os.path.join(ST, 'board_wg_1219', f), os.path.join(OUT, 'wear', k + '.png'))
im = Image.open(os.path.join(M, 'idle_s_M_kabuto_x3.png'))
im.resize((im.width // 3, im.height // 3), Image.NEAREST).save(os.path.join(OUT, 'wear', 'kabuto.png'))
for f in os.listdir(os.path.join(OUT, 'wear')): assert Image.open(os.path.join(OUT, 'wear', f)).size == (608, 70), f

print(len(nodes), 'nodes', len(ends), 'ends', sum(os.path.getsize(os.path.join(OUT, 'ill', f)) for f in os.listdir(os.path.join(OUT, 'ill'))) // 1024, 'KB ill')
