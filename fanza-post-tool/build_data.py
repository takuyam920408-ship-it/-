"""FANZA の投稿候補を DMM アフィリエイト API から集めて candidates.json に書き出す。

スマホ用の投稿ページ（index.html）は外部の API を直接呼べないので、
このスクリプトで候補を作り、ページと一緒に公開する。

    python3 build_data.py            # candidates.json を書き出す

認証情報は環境変数 DMM_API_ID / DMM_AFFILIATE_ID から読む。
標準ライブラリだけで動く（定期実行のセッションでもそのまま使えるように）。
"""
from __future__ import annotations

import json
import math
import os
import re
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

API = "https://api.dmm.com/affiliate/v3/ItemList"
OUT = Path(__file__).resolve().parent / "candidates.json"
JST = timezone(timedelta(hours=9))
USER_AGENT = "Mozilla/5.0 (compatible; affi-post-maker/1.0)"

# (次元, 表示名, service, floor)
CATEGORIES = [
    ("2d", "同人", "doujin", "digital_doujin"),
    ("2d", "コミック", "ebook", "comic"),
    ("2d", "アニメ", "digital", "anime"),
    ("3d", "ビデオ", "digital", "videoa"),
    ("3d", "素人", "digital", "videoc"),
]
PAGES = 2          # 1ページ100件。人気順で上位200件ずつ見る
MAX_SAMPLES = 6
MAX_GENRES = 10

# 投稿しない作品。ジャンル名にこの語を含むものは外す。
# 未成年に見えるもの・合意のないもの・違法行為を連想させるもの・男性向けでないもの。
NG_GENRES = [
    "ロリ", "少女", "学園", "制服", "女子校生", "学生", "セーラー", "ブレザー",
    "スクール水着", "体操着", "ランドセル", "園児", "つるぺた", "ミニ系", "妹", "近親",
    "レイプ", "無理やり", "強制", "凌辱", "陵辱", "鬼畜", "監禁", "拘束", "調教",
    "催眠", "睡眠", "時間停止", "痴漢", "盗撮", "のぞき", "輪姦", "奴隷", "獣姦",
    "異種姦", "スカトロ", "脱糞", "嘔吐", "リョナ", "拷問", "女性向け", "ボーイズラブ",
    "ティーンズラブ", "男性受け", "ショタ", "辱め", "寝取られ", "NTR", "常識改変",
    "小柄", "貧乳", "微乳", "ちっぱい", "ツインテール", "教師", "幼なじみ", "同級生", "援交",
    "美少女", "童顔", "委員長",
]
NG_TITLE = [
    "JK", "J〇", "J●", "女子校", "女子高", "生徒", "教室", "学園", "制服", "催眠",
    "レイプ", "痴漢", "盗撮", "犯され", "寝取", "妹", "常識改変", "洗脳",
    "少女", "ロリ", "メスガキ", "催●", "催〇", "催○", "性指導", "レ●プ", "レ〇プ", "痴●", "盗●",
    "レ○プ", "犯●", "犯〇", "犯○", "輪●", "輪〇", "輪○", "泥●", "泥酔", "奴●", "奴〇", "強●", "強〇",
    "監禁", "媚薬", "ストーカー", "復讐", "言いなり", "いいなり", "させられ", "ブルマ", "部員", "部活",
    "陸上部", "附属", "女子大生",
    "学生", "受験", "水泳部", "●リ", "〇リ", "○リ", "受胎",
    # 未成年・学校を連想させる語（はっきり書かれていなくても、連想させるものは外す）
    "幼馴染", "幼なじみ", "幼い", "思春期", "同級生", "クラス", "委員長", "合宿", "教師", "先生",
    "援交", "パパ活", "小柄", "童顔", "ちっぱい", "貧乳", "ツインテ", "保育", "18歳", "19歳",
    "十代", "あどけな", "初々し", "発育", "成長した", "美少女", "ランドセル",
]


def _num(value) -> int | None:
    digits = re.sub(r"\D", "", str(value or ""))
    return int(digits) if digits else None


def _names(info: dict, key: str) -> list[str]:
    node = info.get(key) or []
    if isinstance(node, dict):
        node = [node]
    return [n["name"] for n in node if isinstance(n, dict) and n.get("name")]


def fetch(service: str, floor: str, offset: int, cid: str = "") -> list[dict]:
    api_id = re.sub(r"[（）()\s]", "", os.environ.get("DMM_API_ID", ""))
    affiliate_id = os.environ.get("DMM_AFFILIATE_ID", "").strip()
    if not api_id or not affiliate_id:
        sys.exit("環境変数 DMM_API_ID と DMM_AFFILIATE_ID を設定してください。")
    params = {
        "api_id": api_id, "affiliate_id": affiliate_id, "site": "FANZA",
        "service": service, "floor": floor, "hits": 100, "offset": offset,
        "sort": "rank", "cid": cid, "output": "json",
    }
    query = urllib.parse.urlencode({k: v for k, v in params.items() if v != ""})
    with urllib.request.urlopen(f"{API}?{query}", timeout=30) as resp:
        data = json.load(resp)
    result = data.get("result") or {}
    if result.get("status") not in (200, "200"):
        raise RuntimeError(f"{service}/{floor}: {result.get('message')}")
    items = result.get("items") or []
    return items if isinstance(items, list) else [items]


# 「先輩」「後輩」は学校の話にも職場の話にも出る。職場だと分かるタグがないときだけ外す
SENIORITY = ("先輩", "後輩")
WORKPLACE = ("OL", "オフィス", "職場", "上司", "同僚", "社員", "人妻", "主婦", "熟女", "スーツ")


def ng_reason(title: str, genres: list[str]) -> str:
    for g in genres:
        for word in NG_GENRES:
            if word in g:
                return f"ジャンル「{g}」"
    for word in NG_TITLE:
        if word in title:
            return f"タイトルに「{word}」"
    text = title + " ".join(genres)
    if any(w in text for w in SENIORITY) and not any(w in text for w in WORKPLACE):
        return "先輩・後輩もので職場だと分からない"
    return ""


def parse(raw: dict, dim: str, label: str, now: datetime) -> dict:
    info = raw.get("iteminfo") or {}
    prices = raw.get("prices") or {}
    price, list_price = _num(prices.get("price")), _num(prices.get("list_price"))
    campaign = (raw.get("campaign") or [None])[0] or {}
    discount = 0
    if price and list_price and price < list_price:
        discount = round((1 - price / list_price) * 100)
    review = raw.get("review") or {}
    samples_node = raw.get("sampleImageURL") or {}
    samples = (samples_node.get("sample_l") or samples_node.get("sample_s") or {}).get("image") or []
    if dim == "2d":
        credit = (_names(info, "author") or _names(info, "maker") or _names(info, "manufacture"))
    else:
        credit = _names(info, "actress")  # 3次元は出演者だけ。メーカー名を人の名前として扱わない
    return {
        "id": raw.get("content_id", ""),
        "dim": dim,
        "cat": label,
        "title": raw.get("title", ""),
        "credit": credit[:3],
        "maker": (_names(info, "maker") or _names(info, "manufacture") or [""])[0],
        "date": (raw.get("date") or "")[:10],
        "genres": _names(info, "genre")[:MAX_GENRES],
        "price": price,
        "list_price": list_price,
        "price_from": str(prices.get("price", "")).endswith("~"),
        "discount": discount,
        "campaign": campaign.get("title", ""),
        "campaign_end": (campaign.get("date_end") or "")[:16],
        "rating": float(review.get("average") or 0),
        "reviews": int(review.get("count") or 0),
        "url": raw.get("URL", ""),
        "aff": raw.get("affiliateURL", ""),
        "samples": [u for u in samples if isinstance(u, str)][:MAX_SAMPLES],
    }


def score(item: dict, now: datetime) -> float:
    """並べ替えの目安。レビューの厚み×平均点を軸に、セールと新しさを足す。"""
    s = math.log1p(item["reviews"]) * item["rating"] * 4
    s += item["discount"] * 0.5
    if item["campaign_end"]:
        try:
            end = datetime.strptime(item["campaign_end"], "%Y-%m-%d %H:%M").replace(tzinfo=JST)
            if end - now <= timedelta(days=2):
                s += 8  # 終わりかけのセールは今出す価値が高い
        except ValueError:
            pass
    try:
        released = datetime.strptime(item["date"], "%Y-%m-%d").replace(tzinfo=JST)
        if timedelta(0) <= now - released <= timedelta(days=30):
            s += 6
    except ValueError:
        pass
    return round(s, 1)


SHORTS = Path(__file__).resolve().parent / "shorts.json"
# ショートで紹介した作品の、service コードからカテゴリ名へ
SHORT_LABELS = {"ebook": "コミック", "doujin": "同人", "digital": "アニメ"}


def add_shorts(items: dict[str, dict], now: datetime) -> int:
    """ショートで紹介済みの作品を、YouTube のタイトル（切り口）つきで候補に入れる。

    X の投稿はショートの概要欄から飛んでくる人が読むので、訴求文は
    ショートと同じ切り口にそろえる。人気順の上位に入っていない作品も取りにいく。
    """
    if not SHORTS.exists():
        return 0
    added = 0
    for entry in json.loads(SHORTS.read_text(encoding="utf-8")):
        cid, yt = entry.get("cid", ""), entry.get("yt", "")
        if not cid or not yt:
            continue
        if cid in items:
            items[cid]["yt"] = yt
            added += 1
            continue
        try:
            raws = fetch("", "", 1, cid)
        except Exception as exc:
            print(f"紹介済み {cid} を取得できませんでした: {exc}")
            continue
        if not raws:
            print(f"紹介済み {cid} が見つかりませんでした（販売終了の可能性）")
            continue
        raw = raws[0]
        item = parse(raw, "2d", SHORT_LABELS.get(raw.get("service_code", ""), "コミック"), now)
        reason = ng_reason(item["title"], item["genres"])
        if reason:
            print(f"紹介済み {cid} は除外条件（{reason}）に当たるので入れません")
            continue
        item["yt"] = yt
        item["score"] = score(item, now)
        items[cid] = item
        added += 1
    return added


SHORT_CACHE = Path(__file__).resolve().parent / "shortlinks.json"
SHORTEN_API = "https://xgd.io/V1/shorten"
SHORTEN_PER_RUN = 150   # 1回の実行で新しく短縮する上限（API の回数制限に配慮）


def shorten_all(items: list[dict]) -> int:
    """アフィリンクを x.gd で短縮して item["short"] に入れる。

    環境変数 XGD_API_KEY があるときだけ動く。短縮済みのリンクは
    shortlinks.json に残し、同じ作品は次回から API を呼ばずに使い回す。
    """
    cache: dict[str, str] = {}
    if SHORT_CACHE.exists():
        cache = json.loads(SHORT_CACHE.read_text(encoding="utf-8"))
    key = os.environ.get("XGD_API_KEY", "").strip()
    made = 0
    for item in items:  # 点数の高い順に並んでいるので、上位から短縮する
        cached = cache.get(item["aff"])
        if cached:
            item["short"] = cached
            continue
        if not key or made >= SHORTEN_PER_RUN:
            continue
        query = urllib.parse.urlencode({"url": item["aff"], "key": key})
        # Python 標準の User-Agent だと x.gd に 403 で弾かれるので、名乗りを付ける
        req = urllib.request.Request(f"{SHORTEN_API}?{query}", headers={"User-Agent": USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = json.load(resp)
        except Exception as exc:  # 回数制限（429）などで止まったら、残りは次回に回す
            print(f"短縮を中断しました: {exc}")
            break
        short = data.get("shorturl", "")
        if data.get("status") in (200, "200") and short.startswith("https://"):
            cache[item["aff"]] = item["short"] = short
            made += 1
        else:
            print(f"短縮できませんでした: {data.get('message')}")
            break
    SHORT_CACHE.write_text(json.dumps(cache, ensure_ascii=False, indent=0), encoding="utf-8")
    return made


def main() -> None:
    now = datetime.now(JST)
    items: dict[str, dict] = {}
    dropped: dict[str, int] = {}
    for dim, label, service, floor in CATEGORIES:
        for page in range(PAGES):
            for raw in fetch(service, floor, 1 + page * 100):
                item = parse(raw, dim, label, now)
                if not item["id"] or not item["aff"]:
                    continue
                reason = ng_reason(item["title"], item["genres"])
                if reason:
                    dropped[label] = dropped.get(label, 0) + 1
                    continue
                item["score"] = score(item, now)
                items.setdefault(item["id"], item)
    shorts = add_shorts(items, now)
    ordered = sorted(items.values(), key=lambda x: -x["score"])
    made = shorten_all(ordered)
    OUT.write_text(json.dumps({
        "generated_at": now.strftime("%Y-%m-%d %H:%M"),
        "dropped": dropped,
        "items": ordered,
    }, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    counts = {}
    for it in ordered:
        counts[it["cat"]] = counts.get(it["cat"], 0) + 1
    short_links = sum(1 for it in ordered if it.get("short"))
    print(f"{OUT.name}: {len(ordered)}件 {counts} / 除外 {dropped} / ショート紹介済み {shorts}件"
          f" / 短縮リンク {short_links}件（今回 {made}件）")


if __name__ == "__main__":
    main()
