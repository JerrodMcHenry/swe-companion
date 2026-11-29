#!/usr/bin/env python3
"""Usage: python3 -I ytmeta.py <video-or-playlist URL or 11-char id> ...
Prints verified metadata from YouTube's public watch/playlist page: title, channel, duration,
upload date, description opening, chapter lines (timestamps in the description) and playlist size."""
import sys, re, json, urllib.request
UA = {"User-Agent": "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/124 Safari/537.36", "Accept-Language": "en-US,en"}
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25).read().decode("utf8", "ignore")
def field(s, k):
    m = re.search(r'"%s":"((?:[^"\\]|\\.)*)"' % k, s)
    return json.loads('"%s"' % m.group(1)) if m else None
for a in sys.argv[1:]:
    try:
        if "list=" in a and "watch" not in a:
            pid = re.search(r"list=([\w-]+)", a).group(1)
            s = get("https://www.youtube.com/playlist?list=" + pid)
            t = re.search(r"<title>(.*?) - YouTube</title>", s)
            n = re.search(r'"numVideosText":\{"runs":\[\{"text":"([\d,]+)"', s) or re.search(r'"text":"([\d,]+) videos?"', s)
            ch = re.search(r'"ownerText":\{"runs":\[\{"text":"([^"]+)"', s) or re.search(r'"channelName":"([^"]+)"', s)
            ids = list(dict.fromkeys(re.findall(r'"videoId":"([\w-]{11})"', s)))
            print(json.dumps({"url": a, "type": "playlist", "title": t and t.group(1), "channel": ch and ch.group(1),
                              "videos": n and n.group(1), "first_ids": ids[:5]}, ensure_ascii=False))
            continue
        vid = re.search(r"(?:v=|youtu\.be/|^)([\w-]{11})", a).group(1)
        s = get("https://www.youtube.com/watch?v=" + vid)
        d = field(s, "shortDescription") or ""
        secs = re.search(r'"lengthSeconds":"(\d+)"', s)
        L = int(secs.group(1)) if secs else None
        chapters = [l for l in d.split("\n") if re.match(r"^\s*\(?\d{1,2}:\d{2}(:\d{2})?", l)][:25]
        print(json.dumps({"url": "https://www.youtube.com/watch?v=" + vid, "title": field(s, "title"),
            "channel": field(s, "ownerChannelName"), "duration": L and ("%d:%02d:%02d" % (L//3600, L%3600//60, L%60)),
            "uploaded": (field(s, "uploadDate") or "")[:10], "playable": '"playabilityStatus":{"status":"OK"' in s,
            "captions": "captionTracks" in s, "description": d[:500], "chapters": chapters}, ensure_ascii=False))
    except Exception as e:
        print(json.dumps({"url": a, "error": str(e)}))
