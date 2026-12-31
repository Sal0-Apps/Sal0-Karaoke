"""Public access first, with an optional private, renewable YouTube session."""
import json
import os
import re
import tempfile
import threading
import time
from pathlib import Path
from urllib.parse import urlparse

MAX_COOKIES = 512 * 1024
YOUTUBE_HOSTS = {'youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtu.be', 'www.youtu.be'}
AUTH_NAMES = {'SID', 'HSID', 'SSID', 'APISID', 'SAPISID', 'LOGIN_INFO',
              '__Secure-1PSID', '__Secure-3PSID', '__Secure-1PAPISID', '__Secure-3PAPISID'}


def _json_cookie_rows(text):
    try:
        data = json.loads(text)
        if isinstance(data, dict):
            data = data.get('cookies')
        if not isinstance(data, list):
            raise ValueError
        for item in data:
            if not isinstance(item, dict):
                raise ValueError
            domain, name, value = item['domain'], item['name'], item['value']
            path = item.get('path') or '/'
            if any(not isinstance(v, str) or re.search(r'[\x00-\x1f]', v) for v in (domain, name, value, path)):
                raise ValueError
            if any(type(item.get(key, False)) is not bool for key in ('secure','httpOnly','hostOnly','session')):
                raise ValueError
            subdomains = not item.get('hostOnly', not domain.startswith('.'))
            domain = ('.' if subdomains else '') + domain.lstrip('.')
            if item.get('httpOnly'):
                domain = '#HttpOnly_' + domain
            expiry = item.get('expirationDate', item.get('expires')) or 0
            expiry = 0 if item.get('session') else max(0, int(float(expiry)))
            yield '\t'.join((domain, str(subdomains).upper(), path, str(item.get('secure', False)).upper(),
                             str(expiry), name, value))
    except (ValueError, KeyError, TypeError, OverflowError, RecursionError):
        raise DownloadAccessError('Escolha uma exportação de cookies do YouTube. A credencial do canal não serve para downloads.', 'renew_cookies') from None


def _active_auth(records):
    now = time.time()
    return {name for name, expiry in records if name in AUTH_NAMES and (not expiry or expiry > now)}


class DownloadAccessError(RuntimeError):
    def __init__(self, message, recovery='update_engine'):
        super().__init__(message)
        self.recovery = recovery


def download_error(error):
    text = str(error).casefold()
    if any(value in text for value in ('cookies are no longer valid', 'cookies have expired', 'expired cookies')):
        return DownloadAccessError('A sessão de downloads expirou. Renove os cookies em Ajustes → Downloads do YouTube.', 'renew_cookies')
    if 'not a bot' in text or 'confirm you’re human' in text or 'confirm you are human' in text:
        return DownloadAccessError('O YouTube exigiu uma confirmação de login para o download. Confira a sessão em Ajustes → Downloads do YouTube ou envie o arquivo original. A conexão do canal é independente.', 'renew_cookies')
    if any(value in text for value in ('sign in', 'login required', 'confirm your age', 'http error 401')):
        return DownloadAccessError('O YouTube pediu uma sessão válida. Confira o acesso em Ajustes → Downloads do YouTube e teste o link.', 'renew_cookies')
    if any(value in text for value in ('private video', 'members-only', 'not available in your country', 'video unavailable', 'has been removed')):
        return DownloadAccessError('Esse vídeo está privado, indisponível ou restrito. Confira o acesso no YouTube ou escolha outro link.', 'check_video')
    if any(value in text for value in ('http error 403', 'signature', 'nsig', 'po token', 'challenge', 'requested format')):
        return DownloadAccessError('O YouTube recusou o acesso ao vídeo. Atualize o mecanismo no app e teste o link; se pedir login, renove a sessão de downloads.', 'update_engine')
    return DownloadAccessError('Não foi possível acessar o YouTube agora. Teste o link em Ajustes → Downloads do YouTube para verificar a conexão.', 'test_link')


def package_version(path):
    try:
        text = Path(path).read_text()
        match = re.search(r"^__version__\s*=\s*['\"]([^'\"]+)", text, re.MULTILINE)
        return match.group(1) if match else ''
    except OSError:
        return ''


def version_key(value):
    numbers = [int(number) for number in re.findall(r'\d+', value)]
    return tuple((numbers + [0, 0, 0])[:3]) + (0 if 'dev' in value or 'rc' in value else 1, tuple(numbers[3:]))


class YouTubeDownloadAccess:
    def __init__(self, root='/data/output/youtube_access'):
        self.root = Path(root)
        self.lock = threading.RLock()
        self.last_check = None
        self._generation = 0

    @property
    def cookies_path(self):
        return self.root / 'cookies.txt'

    @staticmethod
    def parse(raw):
        if len(raw) > MAX_COOKIES:
            raise DownloadAccessError('O arquivo de cookies deve ter até 512 KB.', 'renew_cookies')
        try:
            text = raw.decode('utf-8-sig').replace('\r\n', '\n').replace('\r', '\n')
        except UnicodeDecodeError:
            raise DownloadAccessError('Use um arquivo de cookies em UTF-8, no formato Netscape ou JSON.', 'renew_cookies')
        text = text.strip(' \n')
        lines = _json_cookie_rows(text) if text.startswith(('[', '{')) else text.splitlines()
        result, records = ['# Netscape HTTP Cookie File'], []
        for line in lines:
            line = line.strip(' ')
            if not line or (line.startswith('#') and not line.startswith('#HttpOnly_')):
                continue
            # Several mobile exporters omit the header or leave session expiry blank.
            parts = line.split('\t') if '\t' in line else line.split(None, 6)
            if len(parts) != 7:
                raise DownloadAccessError('Use cookies.txt em formato Netscape com 7 colunas separadas por tabulação ou uma lista JSON de cookies.', 'renew_cookies')
            prefix = '#HttpOnly_' if parts[0].startswith('#HttpOnly_') else ''
            domain = parts[0].removeprefix('#HttpOnly_').lstrip('.').casefold()
            if not (domain == 'youtube.com' or domain.endswith('.youtube.com') or
                    domain == 'google.com' or domain.endswith('.google.com')):
                continue
            parts[1], parts[3] = parts[1].upper(), parts[3].upper()
            if parts[4] in {'', '-1'}:
                parts[4] = '0'
            if (not re.fullmatch(r'[a-z0-9.-]+', domain) or parts[1] not in {'TRUE', 'FALSE'} or
                    parts[3] not in {'TRUE', 'FALSE'} or not parts[2].startswith('/') or
                    not re.fullmatch(r'[0-9]{1,12}(?:\.[0-9]+)?', parts[4]) or '\x00' in line):
                raise DownloadAccessError('O formato dos cookies não é válido. Exporte novamente pelo navegador.', 'renew_cookies')
            if not re.fullmatch(r"[!#$%&'*+.^`|~0-9A-Za-z_-]+", parts[5]):
                raise DownloadAccessError('O arquivo contém um nome de cookie inválido.', 'renew_cookies')
            if not parts[6]:
                continue
            parts[0] = prefix + ('.' if parts[1] == 'TRUE' else '') + domain
            parts[4] = parts[4].split('.')[0]
            result.append('\t'.join(parts))
            if domain == 'youtube.com' or domain.endswith('.youtube.com'):
                records.append((parts[5], int(parts[4])))
        if not records:
            raise DownloadAccessError('O arquivo não contém cookies do YouTube. Exporte apenas o site youtube.com.', 'renew_cookies')
        content = ('\n'.join(result) + '\n').encode()
        if len(content) > MAX_COOKIES:
            raise DownloadAccessError('O arquivo de cookies deve ter até 512 KB.', 'renew_cookies')
        return content, records

    def _write(self, content):
        self.root.mkdir(parents=True, exist_ok=True, mode=0o700)
        fd, name = tempfile.mkstemp(prefix='cookies-', dir=self.root)
        try:
            with os.fdopen(fd, 'wb') as file:
                file.write(content)
            os.replace(name, self.cookies_path)
        finally:
            if os.path.exists(name):
                os.unlink(name)
        self._generation += 1

    def save(self, raw):
        content, records = self.parse(raw)
        if not _active_auth(records):
            raise DownloadAccessError('Não há uma sessão ativa do YouTube nesse arquivo. Exporte o site após entrar na conta. A sessão anterior foi preservada.', 'renew_cookies')
        with self.lock:
            self._write(content)
            self.last_check = None
            return self.status()

    def clear(self):
        with self.lock:
            self.cookies_path.unlink(missing_ok=True)
            self._generation += 1
            self.last_check = None

    def _snapshot(self):
        try:
            if not self.cookies_path.is_file():
                return 'anonymous', None, set()
            raw = self.cookies_path.read_bytes()
            _, records = self.parse(raw)
            active = _active_auth(records)
            if active:
                return 'saved', raw, active
            return ('expired' if any(n in AUTH_NAMES for n, _ in records) else 'invalid'), None, set()
        except (OSError, DownloadAccessError):
            return 'invalid', None, set()

    def status(self):
        with self.lock:
            state, _, _ = self._snapshot()
            return dict(cookies_saved=state != 'anonymous', session_state=state,
                        last_check=dict(self.last_check) if self.last_check else None)

    def _accept_rotation(self, jar, previous, active):
        # Only keep a complete update from an authenticated, successful request.
        # Never promote a guest jar or resurrect a removed / replaced session.
        try:
            if not jar.is_file() or jar.stat().st_size > MAX_COOKIES:
                return False
            content, records = self.parse(jar.read_bytes())
            if content == previous or not active.issubset(_active_auth(records)):
                return False
            if self.cookies_path.read_bytes() != previous:
                return False
            self._write(content)
            return True
        except (OSError, DownloadAccessError):
            return False

    def extract_info(self, module, url, options):
        parsed = urlparse(url)
        youtube = (parsed.scheme in {'http', 'https'} and parsed.hostname in YOUTUBE_HOSTS
                   and not parsed.username and not parsed.password)
        with self.lock:
            _, raw, active = self._snapshot()
            generation = self._generation
            prefer_saved = bool(self.last_check and self.last_check.get('used_cookies'))
        # Try public videos without credentials. When this server needed a login
        # on the last request, reuse the working session on its next video.
        search = url.startswith('ytsearch6:') and options.get('extract_flat') and options.get('skip_download')
        attempts = [prefer_saved, not prefer_saved] if raw and (youtube or search) else [False]
        for attempt, authenticated in enumerate(attempts):
            try:
                with tempfile.TemporaryDirectory(prefix='sal0-youtube-access-') as folder:
                    selected = dict(options)
                    selected.pop('cookiefile', None)
                    if authenticated:
                        jar = Path(folder) / 'cookies.txt'
                        jar.write_bytes(raw)
                        os.chmod(jar, 0o600)
                        selected['cookiefile'] = str(jar)
                    with module.YoutubeDL(selected) as downloader:
                        info = downloader.extract_info(url, download=not selected.get('skip_download', False))
                    with self.lock:
                        if youtube and generation == self._generation:
                            rotated = bool(authenticated and info and self._accept_rotation(jar, raw, active))
                            self.last_check = {'status': 'ok', 'checked_at': time.time(),
                                'used_cookies': authenticated, 'session_updated': rotated,
                                'message': 'Sessão atualizada automaticamente.' if rotated else
                                    'Acesso com a sessão salva.' if authenticated else 'Acesso público sem login.'}
                return info
            except OSError:
                raise
            except Exception as failure:
                error = download_error(failure)
                retry = (error.recovery in {'renew_cookies', 'update_engine'} or
                         (not authenticated and any(k in str(failure).casefold() for k in ('private video', 'members-only'))))
                with self.lock:
                    if generation != self._generation:
                        raise error from None
                    if attempt + 1 < len(attempts) and retry:
                        continue
                    if youtube:
                        self.last_check = {'status':'error', 'checked_at':time.time(),
                            'message':str(error), 'recovery':error.recovery}
                raise error from None


DOWNLOAD_ACCESS = YouTubeDownloadAccess()


def extract_youtube_info(module, url, options):
    return DOWNLOAD_ACCESS.extract_info(module, url, options)


def install_routes(app, get_current_user, require_admin, probe):
    from fastapi import Depends, File, UploadFile, HTTPException

    def admin(user=Depends(get_current_user)):
        require_admin(user)
        return user

    @app.get('/api/youtube-tools/access')
    def status(user=Depends(admin)):
        return DOWNLOAD_ACCESS.status()

    @app.post('/api/youtube-tools/cookies')
    def save_cookies(cookies_file: UploadFile = File(...), user=Depends(admin)):
        try:
            return DOWNLOAD_ACCESS.save(cookies_file.file.read(MAX_COOKIES + 1))
        except DownloadAccessError as error:
            raise HTTPException(400, str(error))
        except OSError:
            raise HTTPException(500, 'Não foi possível salvar a sessão. Confira o espaço e a permissão de escrita do volume de dados.') from None

    @app.delete('/api/youtube-tools/cookies')
    def clear_cookies(user=Depends(admin)):
        DOWNLOAD_ACCESS.clear()
        return DOWNLOAD_ACCESS.status()

    @app.post('/api/youtube-tools/test')
    def test_link(options: dict, user=Depends(admin)):
        url = str(options.get('url', '')).strip()
        parsed = urlparse(url)
        if len(url) > 2048 or parsed.scheme not in {'http', 'https'} or parsed.username or parsed.password or parsed.hostname not in YOUTUBE_HOSTS:
            raise HTTPException(400, 'Cole um link válido de vídeo do YouTube.')
        try:
            info = probe(url)
            return {'status': 'ok', 'title': str((info or {}).get('title') or 'Vídeo disponível'),
                'message': 'O link foi consultado. Você pode tentar a criação ou o download novamente.',
                'access': DOWNLOAD_ACCESS.status()}
        except DownloadAccessError as error:
            raise HTTPException(400, str(error), headers={'X-YouTube-Recovery': error.recovery})
