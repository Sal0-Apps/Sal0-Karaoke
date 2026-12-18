const fs=require('fs'),assert=require('assert'),{chromium}=require('playwright');
const HTML=require('./load_html.cjs')();
for(const match of HTML.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) new Function(match[1]);
(async()=>{
const browser=await chromium.launch({headless:true});const page=await browser.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
let connected=false,failImport=true,failPlaylists=false,saved=null,srtDone=false,srtRendering=false,canChoosePlaylist=true;
let htmlPlaylists=0,htmlStatus=false,holdStatus=false,heldStatus=null,statusRequests=0,notifyHeldStatus;
await page.route('**/*',async route=>{
 const request=route.request(),u=new URL(request.url());if(u.hostname==='i.ytimg.com')return route.fulfill({contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGMQkFD/DwAB2gFPHkSsgQAAAABJRU5ErkJggg==','base64')});if(u.hostname!=='karaoke.test')return route.abort();
 if(u.pathname==='/')return route.fulfill({contentType:'text/html',body:HTML});
 let data={},status=200;
 if(u.pathname==='/api/auth_status')data={status:'authenticated',username:'owner',role:'admin'};
 if(u.pathname==='/api/status')data=srtRendering ? {status:'processing',step:'Rendering subtitle video',progress:97,stage_progress:50,stage_detail:'Criando MP4 com o áudio original e as legendas',owned_by_current_user:true,owner_username:'owner',original_filename:'song.mp3'} : srtDone ? {status:'done',progress:100,result_available_to_current_user:true,owned_by_current_user:true,owner_username:'owner',original_filename:'song.mp3',result_kind:'subtitle_video',original_subtitle_filename:'original.srt',subtitle_filename:'original.srt'} : {status:'idle',progress:0,result_available_to_current_user:false};
 if(u.pathname==='/api/youtube/search')data={results:[{title:'Artist - Song',uploader:'Channel',duration:180,url:'https://www.youtube.com/watch?v=abcdefghijk'}]};
 if(u.pathname==='/api/youtube/metadata')data={title:'Outro título dos metadados'};
 if(u.pathname==='/api/easy-mode')data={enabled:true,whisper_model:'medium',background_mode:'random_library',random_backgrounds:[],lyrics_mode:'auto'};
 if(u.pathname==='/api/youtube/publication-options')data={enabled:connected,can_publish:!!saved?.playlist_id,can_choose_playlist:canChoosePlaylist,playlists:[{id:'PL-one',title:'Playlist Alice'},{id:'PL-two',title:'Playlist Bob'}],default_publish:connected && !!saved?.playlist_id,playlist_id:saved?.playlist_id || '',privacy:'unlisted',channel_title:'Canal teste'};
 if(u.pathname==='/api/users')data=[{username:'owner',role:'admin'},{username:'alice',role:'user'},{username:'bob',role:'user'}];
 if(u.pathname==='/api/admin/results')data={results:[{kind:'video',filename:'karaoke.mp4',owner:'owner',owner_key:'__admin__',youtube_eligible:true},{kind:'video',filename:'srt-result.mp4',owner:'owner',owner_key:'__admin__',youtube_eligible:false},{kind:'video',filename:'unknown.mp4',owner:'owner',owner_key:'__admin__'}]};
 if(u.pathname==='/api/library')data={audio:[],backgrounds:[],history:[],videos:[],photos:[]};
 if(u.pathname==='/api/queue')data={jobs:[]};
 if(u.pathname==='/api/admin/youtube/status'){
  statusRequests++;
  if(htmlStatus)return route.fulfill({status:503,contentType:'text/html',body:'<h1>private proxy page</h1>'});
  data={configured:true,web_configured:false,connected,channel_id:'channel-one',channel_title:'Canal teste',jobs:[],settings:{privacy:'private',playlist_id:'',title_template:'{title} | Karaokê',users_can_publish:true,user_assignments:{alice:{enabled:true,playlist_id:'PL-one',default_publish:false}}}};
  if(holdStatus){heldStatus=()=>route.fulfill({contentType:'application/json',body:JSON.stringify(data)});notifyHeldStatus();return;}
 }
 if(u.pathname==='/api/admin/youtube/import-authorization'){
  await new Promise(r=>setTimeout(r,350));
  if(failImport){status=400;data={detail:'Ative a YouTube Data API v3 no mesmo projeto Google da credencial.'}}
  else{connected=true;data={channel_title:'Canal teste'}}
 }
 if(u.pathname==='/api/admin/youtube/playlists'){
  if(htmlPlaylists>0){htmlPlaylists--;return route.fulfill({status:503,contentType:'text/html',body:'<h1>private proxy page</h1>'});}
  if(failPlaylists){status=400;data={detail:'YouTube: quotaExceeded (HTTP 403).'}}
  else data={playlists:[{id:'PL-one',title:'Playlist Alice'},{id:'PL-two',title:'Playlist Bob'}]};
 }
 if(u.pathname==='/api/admin/youtube/settings'){saved=request.postDataJSON();data={status:'saved'};}
 return route.fulfill({status,contentType:'application/json',body:JSON.stringify(data)});
});
await page.goto('http://karaoke.test');await page.locator('#tabBtnSettings').click();
await page.locator('#youtubePublisherSection > summary').click();
await page.locator('#ytConnectionHeading').click();
await page.locator('#ytUsersHeading').click();
await page.waitForFunction(()=>document.querySelectorAll('#ytPublishVideo option').length===2);
assert((await page.locator('#ytPublishVideo').textContent()).includes('karaoke.mp4'));
assert(!(await page.locator('#ytPublishVideo').textContent()).includes('srt-result.mp4'));
assert(!(await page.locator('#ytPublishVideo').textContent()).includes('unknown.mp4'));
await page.locator('.yt-user-row').first().waitFor();
assert.equal(await page.locator('.yt-user-row').count(),2);
assert(await page.locator('#yt-user-playlist-0').isDisabled());
await page.locator('#ytDesktopFallback').evaluate(el => el.open = true);
await page.locator('#ytDesktopAuthorization').setInputFiles({name:'youtube-autorizacao.json',mimeType:'application/json',buffer:Buffer.from('{}')});
await page.locator('#ytDesktopImport').click();
assert(await page.locator('#ytDesktopImport').isDisabled());
await page.waitForFunction(()=>document.getElementById('ytConnectionMessage').dataset.kind==='error');
assert((await page.locator('#ytConnectionMessage').textContent()).includes('Ative a YouTube Data API'));
assert(await page.locator('#ytConnectionMessage').isVisible());
failImport=false;
await page.locator('#ytDesktopImport').click();
await page.waitForFunction(()=>document.getElementById('ytPublishChannel').textContent.includes('Canal conectado'));
await page.waitForFunction(()=>document.querySelectorAll('#yt-user-playlist-0 option').length===3);
assert(await page.locator('#ytPublishChannel').isVisible());
assert.equal(await page.locator('#yt-user-playlist-0').inputValue(),'PL-one');
await page.evaluate(()=>loadYoutubePublicationOptions());
assert(await page.locator('#easyYoutubePublish').isDisabled());
assert(!(await page.locator('#easyYoutubePublish').isChecked()));
assert((await page.locator('#easyYoutubePublicationNote').textContent()).includes('bloqueada'));
const bob=page.locator('.yt-user-row[data-username="bob"]');
await bob.locator('[data-field="playlist"]').selectOption('PL-two');
await page.locator('#youtubePublisherSection .yt-defaults').filter({has:page.locator('#ytDefaultPrivacy')}).locator('summary').click();
assert(await page.locator('#ytDefaultPrivacy').isDisabled());
assert.equal(await page.locator('#ytDefaultPrivacy').inputValue(),'unlisted');
await page.locator('#ytDefaultPlaylist').selectOption('PL-two');
await page.locator('#ytPublishTemplate').fill('{title} · Cantar');
htmlPlaylists=1;await page.locator('#ytPlaylistsRefresh').click();
await page.waitForFunction(()=>!document.getElementById('ytPlaylistsRefresh').disabled);
assert.equal(await page.locator('#ytDefaultPlaylist').inputValue(),'PL-two');
assert.equal(await bob.locator('[data-field="playlist"]').inputValue(),'PL-two');
assert.equal(await page.locator('#ytPublishTemplate').inputValue(),'{title} · Cantar');
assert.equal(await page.locator('#ytPlaylistStatus').getAttribute('data-kind'),'info');
const beforeStatus=statusRequests;holdStatus=true;const statusArrived=new Promise(resolve=>{notifyHeldStatus=resolve;});
await page.evaluate(()=>{window.pendingYoutubeStatus=Promise.all(Array.from({length:6},()=>loadYoutubePublisher(false)));});
await page.waitForFunction(()=>youtubePublisherRequest!==null);
await statusArrived;await page.waitForTimeout(100);
assert.equal(statusRequests,beforeStatus+1,'Status polls overlap');
holdStatus=false;await heldStatus();await page.evaluate(()=>window.pendingYoutubeStatus);
await page.locator('#ytPublishSave').click();
await page.waitForFunction(()=>document.getElementById('ytUsersMessage').dataset.kind==='success');
assert.equal(saved.default_publish,true);assert.equal(saved.playlist_id,'PL-two');
await page.waitForFunction(()=>document.getElementById('easyYoutubePublish').checked && document.getElementById('easyYoutubePlaylist').value==='PL-two');
assert(await page.locator('#fullYoutubePublish').isChecked());
assert.equal(await page.locator('#fullYoutubePlaylist').inputValue(),'PL-two');
assert.equal(saved.privacy,'unlisted');assert.equal(saved.user_assignments.bob.playlist_id,'PL-two');
assert.equal(saved.user_assignments.bob.enabled,true);assert.equal(saved.user_assignments.bob.default_publish,true);
for(const width of [360,390,768,1440]){
 await page.setViewportSize({width,height:1000});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow at '+width);
 const boxes=await page.evaluate(()=>({panel:document.getElementById('youtubePublisherSection').getBoundingClientRect().width,grid:document.querySelector('.settings-grid').getBoundingClientRect().width}));
 assert(Math.abs(boxes.panel-boxes.grid)<2);
 await page.screenshot({path:'youtube-admin-'+width+'.png',fullPage:false});
}
failPlaylists=true;await page.locator('#ytPlaylistsRefresh').click();
await page.waitForFunction(()=>document.getElementById('ytPlaylistStatus').dataset.kind==='error');
assert.equal(await page.locator('.yt-user-row').count(),2);
assert((await page.locator('#ytPublishChannel').textContent()).includes('Canal conectado'));
assert(await page.locator('#ytPublishSave').isDisabled());
assert.equal(await bob.locator('[data-field="playlist"]').inputValue(),'PL-two');
failPlaylists=false;await page.locator('#ytPlaylistsRefresh').click();
await page.waitForFunction(()=>document.getElementById('ytPlaylistStatus').dataset.kind==='info'&&!document.getElementById('ytPlaylistsRefresh').disabled);
assert(!(await page.locator('#ytPublishSave').isDisabled()));
htmlStatus=true;await page.locator('#ytPlaylistsRefresh').click();
await page.waitForFunction(()=>document.getElementById('ytPublishChannel').textContent.includes('HTTP 503'));
assert(!(await page.locator('#ytPlaylistsRefresh').isDisabled()));
assert(!(await page.locator('#ytPublishChannel').textContent()).includes('private proxy page'));
htmlStatus=false;await page.locator('#ytPlaylistsRefresh').click();
await page.waitForFunction(()=>document.getElementById('ytPublishChannel').dataset.kind==='success'&&!document.getElementById('ytPlaylistsRefresh').disabled);
assert.equal(await page.locator('#ytDefaultPlaylist').inputValue(),'PL-two');
await page.locator('#tabBtnCreate').click();
await page.locator('#btnCreatorEasy').click();
assert.equal(await page.locator('#easyYoutubePlaylist').isDisabled(),false);
assert.equal(await page.locator('#easyYoutubePlaylist').inputValue(),'PL-two');
assert.equal(await page.locator('#easyYoutubeExtras').isChecked(),false);
assert.equal(await page.locator('#easyYoutubePlaylist option[value=""]').count(),0);
assert(await page.locator('#easyModeForm #lyricsCard + #easyMoreOptions').count() === 1);
assert(await page.locator('#easyMoreOptions #easyYoutubePublication').isHidden());
assert(await page.locator('#btnToggleLyrics').isVisible());
await page.locator('#btnToggleLyrics').click();
assert(await page.locator('#lyricsContent').isVisible());
assert(await page.locator('#easyYoutubePublication').isHidden());
await page.locator('#btnToggleLyrics').click();
await page.locator('#easyMoreOptions > summary').click();
await page.locator('#easyYoutubePublication summary').click();
await page.locator('#easyYoutubeTitle').fill('Meu título para a publicação');
await page.locator('#easyYoutubePlaylist').selectOption('PL-one');
await page.locator('#easyMoreOptions > summary').click();
assert(await page.locator('#easyYoutubeTitle').isHidden());
await page.locator('#easyMoreOptions > summary').click();
assert.equal(await page.locator('#easyYoutubeTitle').inputValue(), 'Meu título para a publicação');
assert(await page.evaluate(() => [...document.querySelectorAll('details > summary')].every(header => {
 const arrow = getComputedStyle(header, '::after');
 const glyph = header.querySelector('.sal0-icon');
 return glyph && arrow.content === '""' && getComputedStyle(glyph).color === arrow.borderBottomColor;
})), 'Disclosures use one themed leading icon and a matching chevron');
await page.evaluate(()=>loadYoutubePublicationOptions());
assert.equal(await page.locator('#easyYoutubePlaylist').inputValue(),'PL-one');
assert.equal(await page.locator('#ytDefaultPlaylist').inputValue(),'PL-two');
await page.locator('#btnCreatorAdvanced').click();
assert.equal(await page.locator('#fullYoutubePlaylist').isDisabled(),false);
await page.locator('#fullYoutubePlaylist').selectOption('PL-one');
assert.equal(await page.locator('#ytDefaultPlaylist').inputValue(),'PL-two');
canChoosePlaylist=false;
await page.evaluate(()=>loadYoutubePublicationOptions());
assert.equal(await page.locator('#easyYoutubePlaylist').isDisabled(),true);
assert.equal(await page.locator('#fullYoutubePlaylist').isDisabled(),true);
assert.equal(await page.locator('#easyYoutubePlaylist').inputValue(),'PL-two');
assert.equal(await page.locator('#fullYoutubePlaylist').inputValue(),'PL-two');

await page.locator('#btnCreatorSubtitle').click();
await page.locator('#subtitleYoutubeUrlSearch').fill('Artist Song');
const result=page.locator('#subtitleYoutubeUrlSearch').locator('xpath=ancestor::div[contains(@class,"youtube-search-panel")]').locator('.youtube-search-result');
await result.waitFor();assert.equal(await result.locator('img').getAttribute('src'),'https://i.ytimg.com/vi/abcdefghijk/mqdefault.jpg');
await result.click();assert.equal(await page.locator('#subtitleYoutubeUrl').inputValue(),'https://www.youtube.com/watch?v=abcdefghijk');
assert.equal(await page.locator('#subtitleYoutubeUrl').getAttribute('data-youtube-title'), 'Artist - Song');
assert.equal(await page.evaluate(() => youtubeSubmissionTitle(document.getElementById('subtitleYoutubeUrl').value)), 'Artist - Song');
srtRendering=true;
await page.waitForFunction(()=>document.getElementById('stageProgressText').textContent.includes('50% da etapa atual'));
assert.equal(await page.locator('#progressPercent').innerText(),'97%');
srtRendering=false;srtDone=true;
await page.waitForFunction(()=>document.getElementById('downloadResultTitle').textContent==='Vídeo e legendas prontos!');
assert(await page.locator('#btnDownloadResult').isVisible());assert(await page.locator('#btnDownloadOriginalSubtitles').isVisible());
assert(await page.locator('#resultVideoPreview').isVisible());
assert.equal(errors.length,0,JSON.stringify(errors));
console.log('Connection error and success visible; user playlists persist; playlist failure isolated; mobile/desktop passed.');
await browser.close();
})().catch(error=>{console.error(error);process.exit(1)});
