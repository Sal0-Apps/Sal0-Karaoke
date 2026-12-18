const fs = require('fs'), assert = require('assert'), {chromium} = require('playwright');
const HTML = require('./load_html.cjs')();
for (const match of HTML.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) new Function(match[1]);
(async () => {
 const browser = await chromium.launch({headless:true});
 try {
  const page = await browser.newPage({viewport:{width:390,height:900},isMobile:true,hasTouch:true});
  const errors=[], requests=[], submissions=[], confirmations=[];
  let archivedVisible=false;
  let acceptClear=false, failClear=false, holdNextQueue=false, releaseHeldQueue, notifyHeldQueue;
  const heldQueueReady=new Promise(resolve=>notifyHeldQueue=resolve);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('dialog',d=>{
   if(d.type()==='confirm'&&d.message().startsWith('Apagar o cache')){confirmations.push(d.message());return acceptClear?d.accept():d.dismiss();}
   errors.push(d.message());d.dismiss();
  });
  await page.addInitScript(()=>localStorage.setItem('karaoke_token','test-session'));
  const seg = [{start:10,end:13,text:'Letra A',words:[{word:'Letra ',start:10.2,end:10.5},{word:'A',start:11.7,end:12.5}]}];
  const options = {whisper_model:'medium',font_size:41,text_color:'#123456',text_position:'top',subtitle_mode:'line',background_mode:'image',background_filename:'Fundo A.png',audio_filename:'Canção A.mp4',lyrics_mode:'manual',lyrics_text:'Guia A',lyrics_selected:true,enable_correction:true,keep_backing_vocals:false,backing_vocals_volume:37,youtube_publish:true,youtube_title:'Título anterior',transcription_preset:'continuous',youtube_extra_playlists:false,words_per_line:4,max_chars_line:22,show_instrumental:false,transcribe_source:'vocals',show_next_line_preview:true,keep_first_line_visible:true,save_to_library:false,only_remove_vocals:false,break_on_punctuation:false,lyrics_timing:'acoustic'};
  const jobs = [{id:'A',title:'Canção A',status:'done',can_reprocess:true,has_segments:true}, {id:'B',title:'Canção B',status:'error',can_reprocess:true,has_segments:true}, {id:'S',title:'Vídeo para legendar',status:'done',can_reprocess:true,has_segments:true,subtitle_only:true}, {id:'C',title:'Canção C',status:'processing',can_reprocess:false,has_segments:false}];
  jobs.forEach(job=>job.owner_username='owner');
  let saved = structuredClone(seg);
  let serverStatus={status:'processing',step:'Transcribing vocals',progress:60,can_cancel:true,process_summary:{title:'Canção C',mode:'Modo Detalhado'}};
  const publicationOptions = {enabled:true,can_publish:true,default_publish:false,can_choose_playlist:true,playlist_id:'PL-profile',privacy:'unlisted',channel_title:'Canal',playlists:[{id:'PL-profile',title:'Do perfil'},{id:'PL-extra1',title:'Extras 1'},{id:'PL-extra2',title:'Extras 2'}],additional_playlists:[{id:'PL-profile',title:'Do perfil'},{id:'PL-extra1',title:'Extras 1'},{id:'PL-extra2',title:'Extras 2'}]};
  let releaseStatus, releaseConfig, releasePreview, releaseSegments;
  const statusGate=new Promise(resolve=>releaseStatus=resolve), configGate=new Promise(resolve=>releaseConfig=resolve), previewGate=new Promise(resolve=>releasePreview=resolve), segmentsGate=new Promise(resolve=>releaseSegments=resolve);
  await page.route('**/*', async route=>{
   const req=route.request(),u=new URL(req.url());
   if(u.hostname!=='karaoke.test') return route.abort();
   if(u.pathname==='/') return route.fulfill({contentType:'text/html',body:HTML});
   if(u.pathname==='/app-icon-v8.png') return route.fulfill({contentType:'image/png',body:fs.readFileSync('app/templates/app-icon-v8.png')});
   const fulfill=d=>route.fulfill({contentType:'application/json',body:JSON.stringify(d)});
   requests.push({path:u.pathname,method:req.method(),body:req.postData(),query:u.search});
   if(u.pathname==='/api/auth_status')return fulfill({status:'authenticated',username:'owner',role:'admin'});
   if(u.pathname==='/api/status'){await statusGate;return fulfill(serverStatus);}
   if(u.pathname==='/api/queue'){
    assert.equal(u.searchParams.get('include_completed'),'true');
    if(holdNextQueue){holdNextQueue=false;const snapshot=structuredClone(jobs);releaseHeldQueue=()=>fulfill({jobs:snapshot,paused:false});notifyHeldQueue();return;}
    return fulfill({jobs,paused:false});
   }
   if(u.pathname==='/api/queue/A' && req.method()==='DELETE'){
    jobs.splice(jobs.findIndex(job=>job.id==='A'),1);
    return fulfill({status:'removed'});
   }
   if(u.pathname==='/api/queue-cache'){
    if(req.method()!=='DELETE')throw new Error('The separate queue panel should not be fetched.');
    if(failClear)return route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({detail:'Falha de limpeza; tente novamente.'})});
    const removed=jobs.filter(job=>job.owner_username==='owner').length;
    jobs.splice(0,jobs.length,...jobs.filter(job=>job.owner_username!=='owner'));
    return fulfill({status:'cleared',removed,message:'Cache da sua fila apagado. Os resultados da Biblioteca foram preservados.'});
   }
   if(u.pathname.match(/^\/api\/queue-cache\/[ABS]$/)){
    assert.equal(u.searchParams.get('include_segments'),'false');
    const id=u.pathname.split('/').at(-1),job=jobs.find(j=>j.id===id)||{id,title:'Canção arquivada',can_reprocess:true,status:'done'};
    return fulfill({...job,options:id==='S'?{...options,subtitle_only:true,translation_language:'original',subtitle_settings:{font_size:24,text_color:'#FFFFFF',box_color:'#000000',box_opacity:65,text_position:'bottom',video_subtitle_source:'original',background_color:'#101827'}}:options,publication:id==='A'?{video_id:'oldVideo001',url:'https://youtu.be/oldVideo001'}:null});
   }
   if(u.pathname==='/api/library/history/Finished.mp4/project')return fulfill({job_id:'A'});
   if(u.pathname==='/api/queue-cache/A/segments'){
    if(req.method()==='GET'){await segmentsGate;return fulfill({title:'Canção A',can_reprocess:true,segments:saved});}
    saved=JSON.parse(req.postData()).segments;return fulfill({status:'saved',segments:saved});
   }
   if(u.pathname==='/api/queue-cache/A/reprocess')return fulfill({status:'queued',job_id:'revision-A',position:1});
   if(u.pathname==='/api/process'){submissions.push(req.postData());return fulfill({status:'queued',job_id:'new-'+submissions.length,position:1});}
   if(u.pathname==='/api/cache_info'){if(u.searchParams.get('job_id'))await previewGate;return fulfill({has_cache:!!u.searchParams.get('job_id'),bg_is_video:false});}
   if(u.pathname==='/api/youtube/publication-options'){await configGate;return fulfill(publicationOptions);}
   if(u.pathname==='/api/youtube/additional-playlists')return fulfill({playlists:publicationOptions.playlists});
   if(u.pathname==='/api/easy-mode'){await configGate;return fulfill({enabled:true,whisper_model:'tiny',font_size:50,background_mode:'random_library',lyrics_mode:'auto',keep_backing_vocals:true});}
   if(u.pathname==='/api/profiles'){await configGate;return fulfill({'Karaokê equilibrado':{whisper_model:'tiny',font_size:50,background_mode:'color',lyrics_mode:'auto'}});}
   if(u.pathname==='/api/subtitle-mode')return fulfill({font_size:24,text_color:'#FFFFFF',box_color:'#000000',box_opacity:65,text_position:'bottom',video_subtitle_source:'translated',background_color:'#101827'});
   if(u.pathname==='/api/library')return fulfill({videos:[],photos:[],history:archivedVisible?['Finished.mp4']:[],audio:[],backgrounds:[]});
   return fulfill({});
  });
  await page.goto('http://karaoke.test');
  await page.waitForFunction(()=>currentUser && document.querySelectorAll('#processingQueueList .queue-item').length===4);
  assert.equal(await page.locator('#queueCacheCard').count(),0);
  assert.equal(await page.evaluate(()=>queueStatusLabel({status:'cancelled',cancel_requested:true})),'Cancelado');
  assert(await page.locator('#queueCard').isVisible());
  const rowIds=()=>page.locator('#processingQueueList .queue-item').evaluateAll(rows=>rows.map(row=>row.dataset.cacheId));
  assert.deepEqual(await rowIds(),['C','A','B','S']);
  assert(await page.locator('#btnClearQueueCache').isDisabled());
  // The queue must arrive while status/profile/configuration requests are still blocked.
  releaseStatus();
  assert.equal(await page.locator('#easyYoutubeExtras').isChecked(),false);
  assert.equal(await page.locator('[data-cache-id="C"] button').first().isDisabled(),true);
  await page.locator('[data-cache-id="A"]').locator('[data-queue-action=edit]').click();
  await page.getByText('Carregando as legendas desta execução…',{exact:true}).waitFor();
  assert(await page.locator('#btnContinueProcess').isDisabled());
  releaseSegments();
  await page.locator('#correctionCard textarea').first().fill('Letra corrigida A');
  assert.equal(requests.filter(r=>r.path==='/api/queue-cache/A/segments'&&r.method==='GET').length,1);
  assert.equal(requests.filter(r=>r.path==='/api/queue-cache/A').length,0);
  await page.evaluate(async()=>{await fetchStatus();await fetchProcessingQueue();});
  assert.equal(await page.locator('#correctionCard textarea').first().inputValue(),'Letra corrigida A');
  assert.equal(await page.locator('#processCard').isVisible(),false);
  await page.locator('#cachedEditorSave').click();
  await page.waitForFunction(()=>document.getElementById('correctionValidationMessage').textContent==='Alterações salvas nesta execução.');
  assert.equal(saved[0].text,'Letra corrigida A');
  assert(requests.some(r=>r.path==='/api/cache_info' && r.query.includes('job_id=A')));
  await page.locator('#btnContinueProcess').click();
  await page.waitForFunction(()=>!window.cacheEditorActive);
  assert(!requests.some(r=>r.method==='POST' && ['/api/continue_process','/api/skip_edit','/api/cancel'].includes(r.path)));
  await page.locator('[data-cache-id="A"]').locator('[data-queue-action=quick]').click();
  await page.locator('#easyModeForm').waitFor({state:'visible'});
  assert.equal(await page.locator('#easyKeepBackingVocals').inputValue(),'false');
  assert.equal(await page.locator('#easyBackingVolume').inputValue(),'37');
  assert.equal(await page.locator('#lyricsText').inputValue(),'Guia A');
  assert.equal(await page.locator('#lyricsText').isDisabled(),false);
  assert.equal(await page.locator('#easyBackgroundType').inputValue(),'default');
  assert((await page.locator('#easyDefaultBackgroundOption').textContent()).includes('Fundo A.png'));
  assert((await page.locator('#easySelectedMusic').textContent()).includes('Canção A'));
  await page.locator('#btnToggleLyrics').click();
  await page.locator('#lyricsText').fill('Guia corrigida no rápido');
  releaseConfig();
  await page.waitForFunction(()=>easyModeConfig?.font_size===50&&allProfiles['Karaokê equilibrado']&&document.getElementById('easyYoutubePlaylist').value==='PL-profile');
  assert((await page.locator('#easySummaryFont').textContent()).includes('41'));
  assert.equal(await page.locator('#easyYoutubePublish').isChecked(),true);
  assert.equal(await page.locator('#lyricsText').inputValue(),'Guia corrigida no rápido');
  assert.equal(await page.locator('#easyYoutubeTitle').inputValue(),'Título anterior');
  assert((await page.locator('#easyDefaultBackgroundOption').textContent()).includes('Fundo A.png'));
  releasePreview();
  await page.waitForTimeout(50);
  assert.equal(await page.locator('#previewBgImage').getAttribute('src'),null);
  assert.equal(await page.locator('#cachedReplaceYoutube').isChecked(),true);
  assert.equal(await page.locator('#easyYoutubePlaylist').isDisabled(),false);
  assert.equal(await page.locator('#easyYoutubePlaylist').inputValue(),'PL-profile');
  assert.equal(await page.locator('#easyYoutubeExtras').isChecked(),false);
  assert(await page.locator('#easyYoutubePublication').isHidden());
  await page.locator('#easyMoreOptions > summary').click();
  await page.locator('#easyYoutubeExtras').check();
  await page.locator('#easyYoutubeExtraList').getByLabel('Extras 1').check();
  await page.locator('#easyYoutubeExtraList').getByLabel('Extras 2').check();
  await page.locator('#easySubmitBtn').click();
  await page.waitForFunction(()=>!window.cachedRevisionId);
  const value=(body,name)=>body.startsWith('--') ? body.match(new RegExp('name="'+name+'"\\r?\\n\\r?\\n([^\\r\\n]*)'))?.[1]
   : new URLSearchParams(body).get(name);
  assert.equal(value(submissions[0],'cache_job_id'),'A');assert.equal(value(submissions[0],'easy_mode'),'true');
  assert.equal(value(submissions[0],'youtube_replace_previous'),'true');
  assert.equal(value(submissions[0],'font_size'),'41');assert.equal(value(submissions[0],'text_color'),'#123456');
  assert.equal(value(submissions[0],'background_mode'),'image');assert.equal(value(submissions[0],'save_to_library'),'false');
  assert.equal(value(submissions[0],'words_per_line'),'4');assert.equal(value(submissions[0],'lyrics_text'),'Guia corrigida no rápido');
  assert.deepEqual(JSON.parse(value(submissions[0],'youtube_additional_playlists')),['PL-extra1','PL-extra2']);
  assert.equal(await page.locator('#easyYoutubeExtras').isChecked(),false);
  await page.locator('[data-cache-id="A"]').locator('[data-queue-action=detail]').click();
  await page.locator('#karaokêForm').waitFor({state:'visible'});
  assert.equal(await page.locator('[name="font_size"]').inputValue(),'41');
  for(const [name,expected] of Object.entries({whisper_model:'medium',text_color:'#123456',text_position:'top',subtitle_mode:'line',background_mode:'image',transcription_preset:'continuous',words_per_line:'4',max_chars_line:'22',show_instrumental:'false',transcribe_source:'vocals',show_next_line_preview:'true',keep_first_line_visible:'true',save_to_library:'false',enable_correction:'true',keep_backing_vocals:'false',backing_vocals_volume:'37',break_on_punctuation:'false'}))assert.equal(await page.locator(`[name="${name}"]`).inputValue(),expected,name);
  assert.equal(await page.locator('#lyricsText').inputValue(),'Guia A');
  assert((await page.locator('#bgTextName').textContent()).includes('Fundo A.png'));
  await page.locator('#lyricsText').fill('Guia corrigida no detalhado');
  await page.locator('#fullYoutubePlaylist').selectOption('PL-extra1');
  assert.equal(await page.locator('#fullYoutubeExtraList input[value="PL-extra1"]').count(),0);
  assert.equal(await page.locator('#fullYoutubeExtras').isChecked(),false);
  if(!await page.locator('#advancedContent').isVisible())await page.locator('#btnToggleAdvanced').click();
  await page.locator('[name="font_size"]').fill('48');
  await page.locator('#btnSubmit').click();
  await page.waitForFunction(()=>!window.cachedRevisionId);
  assert.equal(value(submissions[1],'cache_job_id'),'A');assert.equal(value(submissions[1],'font_size'),'48');
  assert.equal(value(submissions[1],'youtube_extra_playlists'),'false');
  assert.equal(value(submissions[1],'youtube_playlist_id'),'PL-extra1');
  assert.deepEqual(JSON.parse(value(submissions[1],'youtube_additional_playlists')),[]);
  assert.equal(publicationOptions.playlist_id,'PL-profile');
  assert.equal(value(submissions[1],'lyrics_text'),'Guia corrigida no detalhado');
  await page.locator('[data-cache-id="S"]').locator('[data-queue-action=detail]').click();
  await page.waitForFunction(()=>window.cachedRevisionId==='S'&&!document.getElementById('cachedSubtitleStyle').hidden);
  assert.equal(await page.locator('#subtitleSaveLibrary').inputValue(),'false');
  await page.locator('[data-subtitle-field="font_size"]').fill('44');
  await page.locator('#subtitleSubmitBtn').click();
  await page.waitForFunction(()=>!window.cachedRevisionId);
  assert.equal(value(submissions[2],'subtitle_only'),'true');assert.equal(JSON.parse(value(submissions[2],'subtitle_settings_json')).font_size,44);
  assert.equal(await page.locator('[data-cache-id="S"] [data-queue-action=quick]').count(),0);
  serverStatus={status:'done',progress:100,can_cancel:false};
  jobs.forEach(j=>{j.status='done';j.can_reprocess=true;j.has_segments=true;});
  await page.evaluate(async()=>{await fetchStatus();await fetchProcessingQueue();});
  assert(await page.locator('#queueCard').isVisible());
  assert.equal(await page.locator('#processingQueueList .queue-item').count(),4);
  assert.equal(await page.locator('#queueCountBadge').textContent(),'4 itens');
  assert.equal(await page.locator('#btnClearQueueCache').isDisabled(),false);
  const rowBefore=await page.locator('[data-cache-id="A"]').elementHandle();
  await page.evaluate(async()=>{await fetchProcessingQueue();});
  assert(await rowBefore.evaluate(e=>e.isConnected));
  await page.locator('[data-cache-id="A"] [data-queue-action=edit]').focus();
  await page.evaluate(async()=>{await fetchProcessingQueue();});
  assert.equal(await page.locator('[data-cache-id="A"] [data-queue-action=edit]').evaluate(e=>e===document.activeElement),true);
  for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:900});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`Overflow at ${width}`);
   await page.screenshot({path:`queue-cache-${width}.png`,fullPage:true});
  }
  await page.evaluate(()=>setTheme('light'));
  await page.waitForTimeout(350);
  await page.locator('#queueCard').screenshot({path:'queue-cache-light.png'});
  // Redo goes above finished rows and keeps the actual pending order.
  jobs.push({id:'Q1',title:'Próximo pendente',status:'queued',position:1,owner_username:'owner'},
      {id:'RETRY',title:'Refazendo Canção A',status:'queued',position:2,owner_username:'owner'});
  await page.evaluate(()=>fetchProcessingQueue());
  assert.deepEqual(await rowIds(),['Q1','RETRY','A','B','S','C']);
  assert(await page.locator('#btnClearQueueCache').isDisabled());
  assert(await page.locator('[data-cache-id="Q1"] button[title="Mover para cima"]').isDisabled());
  assert(await page.locator('[data-cache-id="RETRY"] button[title="Mover para baixo"]').isDisabled());
  jobs.find(job=>job.id==='Q1').status='done';jobs.find(job=>job.id==='RETRY').position=1;
  await page.evaluate(()=>fetchProcessingQueue());
  assert.deepEqual(await rowIds(),['RETRY','A','B','S','C','Q1']);
  jobs.find(job=>job.id==='RETRY').status='done';
  jobs.push({id:'BOB',title:'Outra conta em processamento',status:'processing',owner_username:'bob'});
  serverStatus={status:'processing',progress:30,can_cancel:false,process_summary:{title:'Outra conta em processamento'}};
  await page.evaluate(async()=>{await fetchStatus();await fetchProcessingQueue();});
  assert.deepEqual(await rowIds(),['BOB','A','B','S','C','Q1','RETRY']);
  assert.equal(await page.locator('#btnClearQueueCache').isDisabled(),false);
  await page.locator('#queueCard').screenshot({path:'queue-clear-ready.png'});
  await page.locator('#btnClearQueueCache').click();
  assert.equal(requests.filter(r=>r.path==='/api/queue-cache'&&r.method==='DELETE').length,0);
  assert(confirmations[0].includes('6 itens'));
  acceptClear=true;failClear=true;
  await page.locator('#btnClearQueueCache').click();
  await page.getByText('Falha de limpeza; tente novamente.',{exact:true}).waitFor();
  assert.equal(await page.locator('#btnClearQueueCache').isDisabled(),false);
  assert.equal((await rowIds()).length,7);
  failClear=false;
  await page.evaluate(()=>clearTimeout(processingQueuePollTimer));
  holdNextQueue=true;
  const staleFetch=page.evaluate(()=>fetchProcessingQueue());
  await heldQueueReady;
  await page.locator('#btnClearQueueCache').click();
  await page.waitForFunction(()=>document.getElementById('creationFeedback').textContent.includes('Cache da sua fila apagado.'));
  assert.deepEqual(await rowIds(),['BOB']);
  assert(await page.locator('#queueCacheControls').isHidden());
  await releaseHeldQueue();await staleFetch;
  assert.deepEqual(await rowIds(),['BOB'],'A stale poll restored cleared cache items');
  jobs.splice(0,jobs.length,{id:'NEXT',title:'Próxima fila',status:'queued',can_reprocess:true,has_segments:false});
  serverStatus={status:'processing',progress:1,step:'Preparing queued job',can_cancel:true};
  await page.evaluate(async()=>{await fetchStatus();await fetchProcessingQueue();});
  assert.equal(await page.locator('#processingQueueList .queue-item').count(),1);
  assert.equal(await page.locator('[data-cache-id="A"]').count(),0);
  assert(await page.locator('[data-cache-id="NEXT"]').isVisible());
  // Results reopen the saved source even after their queue row has rotated out.
  serverStatus={status:'idle',progress:0};
  archivedVisible=true;
  await page.evaluate(()=>fetchStatus());
  await page.locator('#tabBtnLibrary').click();
  await page.locator('#libHistoryList').getByRole('button',{name:'Editar',exact:true}).click();
  await page.waitForFunction(()=>window.cachedRevisionId==='A');
  assert(await page.locator('#createTabContent').isVisible());
  assert.equal(await page.locator('#lyricsText').inputValue(),'Guia A');
  assert(requests.some(r=>r.path==='/api/library/history/Finished.mp4/project'));
  // The three disclosure panels persist independently across polling and reloads.
  serverStatus={status:'done',progress:100,original_filename:'Finished.mp4',result_available_to_current_user:true};
  jobs.splice(0,jobs.length,...['A','B'].map(id=>({id,title:id,status:'done',owner_username:'owner',can_reprocess:true,has_segments:true})));
  await page.setViewportSize({width:390,height:900});
  await page.reload();
  const panels=['queueCard','downloadBox','libraryResults'];
  for(const id of panels){
   if(id==='libraryResults')await page.locator('#tabBtnLibrary').click();
   const panel=page.locator('#'+id);
   await panel.locator('summary').first().click();
   await page.waitForFunction(id=>localStorage.getItem('sal0.karaoke.panel.owner.'+id)==='closed',id);
  }
  await page.reload();
  await page.waitForFunction(()=>currentUser && latestQueueJobs.length===2 && latestServerStatus?.status==='done');
  assert.deepEqual(await page.evaluate(ids=>ids.map(id=>document.getElementById(id).open),panels),[false,false,false]);
  await page.locator('#queueCard > summary').click();
  await page.locator('[data-cache-id="A"] [data-queue-action="remove"]').click();
  await page.locator('[data-cache-id="A"]').waitFor({state:'detached'});
  assert.deepEqual(await rowIds(),['B']);
  assert.deepEqual(await page.evaluate(ids=>ids.map(id=>document.getElementById(id).open),panels),[true,false,false]);
  await page.locator('#tabBtnLibrary').click();
  await page.locator('#libraryResults > summary').click();

  // Use the same archived project, now with a timeline much larger than the screen.
  saved=Array.from({length:1600},(_,i)=>({start:1+i*3,end:3+i*3,text:i===1300?'Canção distante':'Linha '+(i+1),words:[]}));
  await page.locator('#libHistoryList').getByRole('button',{name:'Legendas',exact:true}).click();
  await page.locator('#correctionRows textarea').first().waitFor();
  const active=page.locator('#correctionRows .active');
  const editor=page.locator('#correctionList');
  await active.locator('[data-line="before"]').click();
  await active.locator('textarea').fill('Abertura');
  await active.locator('[data-line="after"]').click();
  await active.locator('textarea').fill('Linha temporária');
  await active.locator('[data-line="delete"]').click();
  await page.locator('#correctionSearch').fill('cancao distante');
  await page.locator('#correctionSearch').press('Enter');
  assert.equal(await active.locator('textarea').inputValue(),'Canção distante');
  assert(await editor.locator('.correction-segment').count()<=13);
  await active.locator('textarea').fill('Canção revisada');
  await editor.evaluate(list=>{list.scrollTop=list.scrollHeight;});
  await page.locator('[data-segment-index="1600"]').waitFor({state:'attached'});
  await editor.evaluate(list=>{list.scrollTop=0;});
  await page.locator('[data-segment-index="0"]').waitFor({state:'attached'});
  assert.equal(await page.locator('[data-segment-index="0"] textarea').inputValue(),'Abertura');
  // Simulate the original video clock without depending on a particular codec.
  await page.evaluate(()=>{
   const video=document.getElementById('previewBgVideo');
   correctionPlayer=video;
   Object.defineProperties(video,{readyState:{value:4},duration:{value:5000},currentTime:{value:3903.5,writable:true}});
   video.dispatchEvent(new Event('seeked'));
  });
  assert.equal(await active.locator('textarea').inputValue(),'Canção revisada');
  assert.equal(await page.locator('#previewSubtitleText').textContent(),'');
  await page.locator('#btnAddSegment').click();
  assert.equal(await active.locator('[data-field="start"]').inputValue(),'65:03.50');
  await active.locator('textarea').fill('No tempo do vídeo');
  await page.locator('#cachedEditorSave').click();
  await page.waitForFunction(()=>document.getElementById('correctionValidationMessage').textContent==='Alterações salvas nesta execução.');
  assert.equal(saved.length,1602);
  assert.equal(saved[1301].text,'Canção revisada');
  assert.equal(saved[1301].source_index,1300);
  assert.equal(saved[1302].text,'No tempo do vídeo');
  assert.equal(saved[1302].source_index,-1);
  assert.equal(saved[1302].end,3904);
  assert.equal(saved[1303].source_index,1301);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.deepEqual(errors,[]);
  console.log('Single queue list, finished-item retention, compact actions, stable focus, batch rotation and all revision flows passed.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
