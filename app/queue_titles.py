"""Name queued YouTube links without transferring audio or video."""
from concurrent.futures import ThreadPoolExecutor, TimeoutError
import json
import logging
from pathlib import Path
import re

import requests

from reprocess_cache import youtube_identity


logger = logging.getLogger(__name__)
_lookups = ThreadPoolExecutor(max_workers=2, thread_name_prefix="queue-title")
_PLACEHOLDERS = {"vídeo do youtube", "video do youtube", "youtube video", "vídeo sem título",
                 "vídeo do youtube selecionado", "vídeo", "video"}


def known_title(value):
    title = " ".join(str(value or "").split())[:200]
    if title.casefold() in _PLACEHOLDERS or re.fullmatch(r"YouTube · [\w-]{11}", title):
        return ""
    return title


def _lookup(video_id, probe):
    # Only send a canonical public watch URL. Discard playlists and tracking parameters.
    url = f"https://www.youtube.com/watch?v={video_id}"
    try:
        response = requests.get("https://www.youtube.com/oembed", params={"format": "json", "url": url},
                                timeout=(2, 3), allow_redirects=False)
        if response.status_code == 200:
            title = known_title(response.json().get("title"))
            if title:
                return title
    except (requests.RequestException, ValueError, AttributeError):
        pass
    # Some videos cannot be embedded. The app's existing authenticated probe
    # requests metadata only, with the same access rules as the download tools.
    try:
        return known_title((probe(url) or {}).get("title"))
    except Exception as error:
        logger.info("Título do YouTube indisponível (%s).", type(error).__name__)
        return ""


def prepare(url, supplied, probe, wait=.55):
    """Use a known name immediately and cap how long a new receipt can wait."""
    title = known_title(supplied)
    if title:
        return title, None
    video_id = youtube_identity(url.strip())
    if not re.fullmatch(r"[a-zA-Z0-9_-]{11}", video_id):
        return "YouTube", None
    pending = _lookups.submit(_lookup, video_id, probe)
    label = f"YouTube · {video_id}"
    try:
        return pending.result(timeout=wait) or label, None
    except TimeoutError:
        return label, pending


def update_cache(pipeline, title):
    """Called only for a waiting job, before its worker owns the metadata."""
    path = Path(pipeline["cache_dir"]) / "cache_meta.json"
    try:
        meta = json.loads(path.read_text(encoding="utf-8"))
        if youtube_identity(meta.get("youtube_url")) != youtube_identity(pipeline["youtube_url"]):
            return
        meta["original_filename"] = title
        meta["audio_filename"] = title + meta.get("input_ext", ".mp4")
        temporary = path.with_suffix(".title.tmp")
        temporary.write_text(json.dumps(meta, ensure_ascii=False, indent=4), encoding="utf-8")
        temporary.replace(path)
    except (OSError, ValueError, TypeError, AttributeError) as error:
        logger.warning("Não foi possível gravar o título no cache (%s).", type(error).__name__)
