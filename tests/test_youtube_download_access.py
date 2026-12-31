"""Download sessions stay private, recoverable and independent of channel OAuth."""
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).parents[1] / 'app'))
from youtube_download_access import YouTubeDownloadAccess, DownloadAccessError, install_routes, version_key


VIDEO = 'https://youtu.be/abcdefghijk'


def cookies(value='private-session', expiry=4102444800):
    return ('# Netscape HTTP Cookie File\n.youtube.com\tTRUE\t/\tTRUE\t'+str(expiry)+'\tSID\t'+value+'\n').encode()


class DownloadAccessTests(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory(); self.addCleanup(self.folder.cleanup)
        self.access = YouTubeDownloadAccess(self.folder.name)

    def module(self, callback):
        calls = []
        class Downloader:
            def __init__(self, options): self.options = options; calls.append(options)
            def __enter__(self): return self
            def __exit__(self, *args): pass
            def extract_info(self, url, download): return callback(self.options, url, download)
        return SimpleNamespace(YoutubeDL=Downloader), calls

    def test_export_accepts_bom_crlf_and_httponly_filters_unrelated_domains(self):
        raw = b'\xef\xbb\xbf' + cookies().replace(b'.youtube.com',b'#HttpOnly_.youtube.com').replace(b'\n',b'\r\n')
        raw += b'.example.com\tTRUE\t/\tTRUE\t4102444800\tSID\tother-private-session\r\n'
        self.access.save(raw)
        content = self.access.cookies_path.read_bytes()
        self.assertIn(b'#HttpOnly_.youtube.com',content); self.assertNotIn(b'other-private-session',content)
        self.assertNotIn(b'\r',content); self.assertEqual(self.access.cookies_path.stat().st_mode & 0o777,0o600)
        self.assertNotIn('private-session',json.dumps(self.access.status()))

    def test_invalid_upload_preserves_working_session(self):
        self.access.save(cookies())
        for raw in (b'{"refresh_token":"wrong-format"}', b'x'*524289, cookies().replace(b'TRUE',b'invalid',1), cookies().replace(b'.youtube.com',b'.youtube.com.attacker.example'), cookies().replace(b'\tSID\t',b'\tbad name\t'), b'\xff'):
            with self.assertRaises(DownloadAccessError): self.access.save(raw)
            self.assertEqual(self.access.cookies_path.read_bytes(),cookies())

    def test_cookie_expiration_and_session_cookies_are_distinguished(self):
        self.assertEqual(self.access.status()['session_state'],'anonymous')
        self.access.cookies_path.write_bytes(cookies(expiry=1)); self.assertEqual(self.access.status()['session_state'],'expired')
        self.access.save(cookies(expiry=0)); self.assertEqual(self.access.status()['session_state'],'saved')

    def test_public_challenge_uses_private_jar_and_saves_successful_rotation(self):
        self.access.save(cookies())
        def extract(options,url,download):
            if 'cookiefile' not in options:
                raise RuntimeError('Sign in to confirm you’re not a bot.')
            jar = Path(options['cookiefile']); self.assertNotEqual(jar,self.access.cookies_path)
            self.assertEqual(jar.read_bytes(),cookies()); self.assertEqual(jar.stat().st_mode & 0o777,0o600)
            jar.write_bytes(cookies('rotated'))
            self.assertEqual(url,'https://youtu.be/abcdefghijk'); self.assertFalse(download)
            return {'title':'Video'}
        module,calls = self.module(extract)
        self.assertEqual(self.access.extract_info(module,'https://youtu.be/abcdefghijk',{'skip_download':True})['title'],'Video')
        self.assertEqual(self.access.cookies_path.read_bytes(),cookies('rotated'))
        self.assertEqual(len(calls),2)
        self.assertNotIn('cookiefile',calls[0])
        self.assertFalse(Path(calls[1]['cookiefile']).exists())
        self.assertTrue(self.access.status()['last_check']['used_cookies'])
        self.assertTrue(self.access.status()['last_check']['session_updated'])
        self.assertNotIn('rotated',json.dumps(self.access.status()))
        def reuse(options,*_):
            self.assertEqual(Path(options['cookiefile']).read_bytes(),cookies('rotated'))
            return {'title':'Next'}
        module,calls=self.module(reuse)
        self.access.extract_info(module,VIDEO,{})
        self.assertEqual(len(calls),1)

    def test_renewal_while_old_extraction_finishes_keeps_new_cookies_untested(self):
        self.access.save(cookies())
        def extract(options,url,download):
            if 'cookiefile' not in options: raise RuntimeError('login required')
            self.access.save(cookies('renewed-session'))
            Path(options['cookiefile']).write_bytes(cookies('old-rotated'))
            return {'title':'Video'}
        module,_ = self.module(extract); self.access.extract_info(module,VIDEO,{})
        self.assertEqual(self.access.cookies_path.read_bytes(),cookies('renewed-session'))
        self.assertIsNone(self.access.status()['last_check'])

    def test_expired_login_attempt_can_fall_back_to_public_video_once(self):
        self.access.save(cookies())
        self.access.last_check={'used_cookies':True}
        def extract(options,url,download):
            if options.get('cookiefile'): raise RuntimeError('The provided YouTube account cookies are no longer valid')
            return {'title':'Public video'}
        module,calls = self.module(extract)
        self.assertEqual(self.access.extract_info(module,VIDEO,{})['title'],'Public video')
        self.assertEqual(len(calls),2); self.assertNotIn('cookiefile',calls[1])
        self.assertTrue(self.access.cookies_path.exists()); self.assertFalse(self.access.status()['last_check']['used_cookies'])

    def test_failed_login_is_bounded_and_returns_action_without_signed_url(self):
        self.access.save(cookies())
        def extract(*args): raise RuntimeError('Sign in to confirm you are not a bot https://private.example/?signature=secret')
        module,calls = self.module(extract)
        with self.assertRaises(DownloadAccessError) as caught: self.access.extract_info(module,VIDEO,{})
        self.assertEqual(len(calls),2); self.assertEqual(caught.exception.recovery,'renew_cookies')
        self.assertNotIn('signature',str(caught.exception)); self.assertNotIn('private.example',json.dumps(self.access.status()))

    def test_cancellation_passes_through_without_anonymous_retry(self):
        self.access.save(cookies())
        def extract(*args): raise InterruptedError('User canceled')
        module,calls = self.module(extract)
        with self.assertRaises(InterruptedError): self.access.extract_info(module,VIDEO,{})
        self.assertEqual(len(calls),1)

    def test_public_videos_do_not_use_a_saved_account_unnecessarily(self):
        self.access.save(cookies())
        module,calls=self.module(lambda *_:{'title':'Public'})
        self.access.extract_info(module,VIDEO,{})
        self.assertEqual(calls,[{}])
        self.assertFalse(self.access.status()['last_check']['used_cookies'])

    def test_no_credentials_attached_to_untrusted_host_or_unexpected_protocol(self):
        self.access.save(cookies())
        self.access.last_check={'used_cookies':True}
        for addr in ('https://youtube.com.bad.example/watch?v=test','file:///tmp/input','https://youtu.be@bad.example/'):
            module,calls=self.module(lambda *_:{'title':'Test'})
            self.access.extract_info(module,addr,{})
            self.assertEqual(calls,[{}])

    def test_failed_or_guest_session_never_overwrites_authorization(self):
        for new,fail in ((cookies('rotated'),True),(b'invalid',False),(cookies(expiry=2),False),
                         (cookies().replace(b'SID',b'PREF'),False)):
            self.access.save(cookies())
            def extract(options,*_):
                if 'cookiefile' not in options: raise RuntimeError('login required')
                Path(options['cookiefile']).write_bytes(new)
                if fail: raise RuntimeError('login required')
                return {'title':'Test'}
            module,_=self.module(extract)
            if fail:
                with self.assertRaises(DownloadAccessError): self.access.extract_info(module,VIDEO,{})
            else: self.access.extract_info(module,VIDEO,{})
            self.assertEqual(self.access.cookies_path.read_bytes(),cookies())

    def test_clear_during_extraction_cannot_be_reversed_by_jar_writeback(self):
        self.access.save(cookies())
        def extract(options,*_):
            if 'cookiefile' not in options: raise RuntimeError('login required')
            self.access.clear()
            Path(options['cookiefile']).write_bytes(cookies('rotated'))
            return {'title':'Test'}
        module,_=self.module(extract)
        self.access.extract_info(module,VIDEO,{})
        self.assertFalse(self.access.cookies_path.exists())
        self.assertIsNone(self.access.status()['last_check'])

    def test_mobile_formats_and_inactive_export_do_not_lose_last_session(self):
        row=cookies().split(b'\n')[1].replace(b'4102444800',b'').replace(b'TRUE',b'true')
        self.access.save(row)
        self.assertEqual(self.access.cookies_path.read_bytes(),cookies(expiry=0))
        entry=dict(domain='.youtube.com',name='SID',value='new',path='/',secure=True,expirationDate=4102444800.98)
        for data in ([entry], {'cookies':[entry]}):
            self.access.save(json.dumps(data).encode())
            self.assertEqual(self.access.cookies_path.read_bytes(),cookies('new'))
        for raw in (cookies(expiry=1),cookies().replace(b'SID',b'PREF'),cookies().replace(b'youtube',b'google'),
                    b'{"refresh_token":"wrong"}',json.dumps([dict(entry,value='x\nmalformed')]).encode()):
            with self.assertRaises(DownloadAccessError): self.access.save(raw)
            self.assertEqual(self.access.cookies_path.read_bytes(),cookies('new'))

    def test_expired_cookies_are_not_sent_to_youtube(self):
        self.access.cookies_path.write_bytes(cookies(expiry=1))
        module,calls = self.module(lambda *args:{'title':'Public'})
        self.access.extract_info(module,VIDEO,{})
        self.assertNotIn('cookiefile',calls[0]); self.assertEqual(len(calls),1)

    def test_removing_download_session_does_not_touch_channel_authorization(self):
        token = Path(self.folder.name)/'token.json'; token.write_text('{"refresh_token":"channel-refresh"}')
        self.access.save(cookies()); self.access.clear()
        self.assertTrue(token.exists()); self.assertFalse(self.access.cookies_path.exists())

    def test_engine_date_comparison_does_not_let_old_persistent_engine_win(self):
        self.assertGreater(version_key('2026.10.08'),version_key('2026.09.01.123456.dev0'))
        self.assertGreater(version_key('2026.10.09.123456.dev0'),version_key('2026.10.08'))
        self.assertGreater(version_key('2026.10.08'),version_key('2026.10.08.123456.dev0'))


class DownloadRoutesTests(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory(); self.addCleanup(self.folder.cleanup)
        self.access = YouTubeDownloadAccess(self.folder.name)
        self.patch = patch('youtube_download_access.DOWNLOAD_ACCESS',self.access)
        self.patch.start(); self.addCleanup(self.patch.stop)
        self.user = {'username':'owner','role':'admin'}
        self.probe = Mock(return_value={'title':'Song'})
        app = FastAPI()
        def require_admin(user):
            if user['role'] != 'admin': raise HTTPException(403,'Somente administrador.')
        install_routes(app,lambda:self.user,require_admin,self.probe)
        self.client = TestClient(app)

    def test_mobile_file_upload_and_clear_do_not_expose_session_content(self):
        response = self.client.post('/api/youtube-tools/cookies',files={'cookies_file':('cookies.txt',cookies(),'text/plain')})
        self.assertEqual(response.status_code,200); self.assertNotIn('private-session',response.text)
        self.assertEqual(self.client.get('/api/youtube-tools/access').json()['session_state'],'saved')
        self.assertEqual(self.client.delete('/api/youtube-tools/cookies').json()['session_state'],'anonymous')

    def test_import_diagnostic_is_private_and_valid_json_can_be_saved_after_a_400(self):
        url='/api/youtube-tools/cookies'
        response=self.client.post(url,files={'cookies_file':('bad.json',b'{"client_secret":"sensitive"}')})
        self.assertEqual(response.status_code,400)
        self.assertNotIn('sensitive',response.text)
        data=json.dumps([dict(domain='.youtube.com',name='LOGIN_INFO',value='private',session=True)])
        response=self.client.post(url,files={'cookies_file':('session.json',data,'application/json')})
        self.assertEqual(response.status_code,200)
        self.assertNotIn('private',response.text)

    def test_non_admin_cannot_read_change_test_or_clear_shared_download_session(self):
        self.user['role'] = 'user'
        self.assertEqual(self.client.get('/api/youtube-tools/access').status_code,403)
        self.assertEqual(self.client.post('/api/youtube-tools/cookies',files={'cookies_file':('cookies.txt',cookies())}).status_code,403)
        self.assertEqual(self.client.delete('/api/youtube-tools/cookies').status_code,403)
        self.assertEqual(self.client.post('/api/youtube-tools/test',json={'url':'https://youtu.be/abcdefghijk'}).status_code,403)
        self.probe.assert_not_called()

    def test_link_test_requires_youtube_address_and_reports_actual_probe(self):
        for url in ('http://127.0.0.1:7860/api/admin', 'https://youtube.com.attacker.example/watch?v=x', 'https://user:secret@www.youtube.com/watch?v=x','file:///data/users.json'):
            self.assertEqual(self.client.post('/api/youtube-tools/test',json={'url':url}).status_code,400)
        self.probe.assert_not_called()
        response = self.client.post('/api/youtube-tools/test',json={'url':'https://youtu.be/abcdefghijk'})
        self.assertEqual(response.json()['title'],'Song'); self.probe.assert_called_once()

    def test_login_and_extractor_failures_return_recovery_action(self):
        self.probe.side_effect = DownloadAccessError('Renove a sessão.','renew_cookies')
        response = self.client.post('/api/youtube-tools/test',json={'url':'https://youtu.be/abcdefghijk'})
        self.assertEqual(response.status_code,400); self.assertEqual(response.headers['X-YouTube-Recovery'],'renew_cookies')
