(()=> {
const $=id=>document.getElementById(id);
if($('storyboardControls'))return;
const anchor=$('multiAngleControls')||$('identityLockControls')||$('creativeDirectionControls')||$('characterDetails');
if(!anchor)return;
const panel=document.createElement('div');panel.className='grid';panel.id='storyboardControls';panel.style.marginTop='14px';panel.style.gridColumn='1 / -1';
const heading=document.createElement('div');heading.className='field full';heading.innerHTML='<label style="font-size:13px;color:#67e8f9">STORYBOARD GENERATOR</label><div class="hint">Susun rangkaian adegan berurutan untuk video AI. Setiap scene memiliki aksi, framing, gerakan kamera, dan kesinambungan karakter.</div>';panel.append(heading);
function addSelect(id,labelText,items){const w=document.createElement('div');w.className='field';const l=document.createElement('label');l.htmlFor=id;l.textContent=labelText;const s=document.createElement('select');s.id=id;items.forEach(v=>{const o=document.createElement('option');o.textContent=v;s.append(o)});w.append(l,s);panel.append(w);return s}
const count=addSelect('storySceneCount','Jumlah scene',['3 scene','4 scene','5 scene','6 scene']);
const style=addSelect('storyFlow','Alur cerita',['Lifestyle cinematic','Fashion editorial','Perjalanan singkat','Perkenalan karakter','Mood dan emosi','Behind-the-scenes candid']);
const pace=addSelect('storyPacing','Tempo video',['Lambat dan sinematik','Natural dan seimbang','Dinamis dan energik']);
const duration=addSelect('storyDuration','Durasi tiap scene',['2 detik','3 detik','4 detik','5 detik']);
const action=document.createElement('div');action.className='field full';const l=document.createElement('label');l.htmlFor='storyCustomAction';l.textContent='Arahan cerita tambahan (opsional)';const input=document.createElement('textarea');input.id='storyCustomAction';input.rows=2;input.placeholder='Contoh: karakter berjalan dari lorong menuju area terbuka lalu berhenti dan tersenyum.';action.append(l,input);panel.append(action);
const buttons=document.createElement('div');buttons.className='actions field full';const generate=document.createElement('button');generate.type='button';generate.className='action primary';generate.textContent='✦ Buat Storyboard';const copy=document.createElement('button');copy.type='button';copy.className='action secondary';copy.textContent='Copy Storyboard';buttons.append(generate,copy);panel.append(buttons);
const outWrap=document.createElement('div');outWrap.className='field full';const ol=document.createElement('label');ol.htmlFor='storyboardOutput';ol.textContent='HASIL STORYBOARD';const out=document.createElement('textarea');out.id='storyboardOutput';out.className='output';out.rows=22;out.readOnly=true;out.placeholder='Storyboard akan muncul di sini.';outWrap.append(ol,out);panel.append(outWrap);
anchor.insertAdjacentElement('afterend',panel);
const flows={
'Lifestyle cinematic':['Establish the environment and introduce the character naturally.','The character begins a simple natural movement through the environment.','Show a closer emotional moment with a subtle expression change.','End with a composed memorable frame and a natural pause.','Add a brief environmental detail shot that supports the atmosphere.','Finish with a wider view that visually resolves the sequence.'],
'Fashion editorial':['Open with a confident full-body editorial pose.','Move into a medium shot highlighting the outfit silhouette.','Show a close-up portrait with controlled expression and gaze.','Capture a subtle pose transition and natural fabric movement.','Show a three-quarter angle with refined composition.','Finish with a strong editorial hero frame.'],
'Perjalanan singkat':['Establish the starting location and the character.','The character looks around and notices the surroundings.','The character starts walking toward the next location.','Show a detail of the environment during the journey.','The character reaches the destination and pauses.','End with a wide cinematic view of the destination.'],
'Perkenalan karakter':['Introduce the character in a clear front-facing frame.','Reveal a three-quarter view and natural expression.','Show a full-body view and complete outfit.','Capture a side profile and a subtle head turn.','Show a close-up with a friendly confident expression.','Finish with a relaxed signature pose.'],
'Mood dan emosi':['Begin with a calm neutral expression.','Gradually introduce a subtle emotional shift.','Capture a thoughtful close-up and natural gaze.','Show a gentle movement that reinforces the mood.','Allow the expression to settle into a clear emotion.','End on a quiet memorable portrait.'],
'Behind-the-scenes candid':['Start with a natural candid moment before the main action.','Show the character preparing or adjusting an item.','Capture a spontaneous movement in the environment.','Move closer to a genuine expression or reaction.','Show a brief interaction with the surroundings.','End with a relaxed candid moment.']
};
function build(){
const base=($('imagePrompt')?.value||'').trim();
if(!base){$('status').textContent='Buat prompt utama terlebih dahulu.';return}
const n=parseInt(count.value,10)||3, seconds=parseInt(duration.value,10)||3, chosen=flows[style.value]||flows['Lifestyle cinematic'];
const teen=$('character')?.value==='teen';
const identity=$('identityLockEnabled')?.checked!==false?'Preserve exactly the same character identity, facial features, hairstyle, outfit, accessories, and body proportions in every scene.':'Keep the same recognizable character and styling throughout the sequence.';
const safe=teen?' Keep the teen character age-appropriate, respectful, and non-suggestive in every scene.':'';
const speed=pace.value==='Lambat dan sinematik'?'slow deliberate movement, smooth controlled camera motion':pace.value==='Dinamis dan energik'?'energetic but physically realistic movement, smooth purposeful camera motion':'natural balanced movement, stable smooth camera motion';
const custom=$('storyCustomAction').value.trim();
out.value=Array.from({length:n},(_,i)=>{
const sceneAction=chosen[i%chosen.length];
const framing=i===0?'wide establishing shot':i===n-1?'final composed hero shot':i%3===1?'medium shot':i%3===2?'close-up or detail shot':'three-quarter shot';
const camera=i===0?'slow cinematic push-in':i===n-1?'gentle pull-back or stable final hold':i%2===0?'subtle lateral tracking':'smooth controlled pan';
return 'SCENE '+(i+1)+' — '+seconds+' SECONDS\nBASE CHARACTER AND VISUAL STYLE:\n'+base+'\nSCENE ACTION:\n'+(custom?custom+' ':'')+sceneAction+'\nSHOT AND CAMERA:\n'+framing+'; '+camera+'; '+speed+'.\nCONTINUITY:\n'+identity+' Maintain consistent location logic, lighting direction, color grading, wardrobe, and screen direction. Use a natural transition from the previous scene; no abrupt identity, outfit, or environment changes.'+safe+'\n';
}).join('\n');
$('status').textContent='Storyboard '+n+' scene berhasil dibuat. Total durasi sekitar '+(n*seconds)+' detik.';
}
generate.addEventListener('click',build);
copy.addEventListener('click',async()=>{if(!out.value.trim()){build();if(!out.value.trim())return}try{await navigator.clipboard.writeText(out.value);$('status').textContent='Storyboard berhasil disalin.'}catch(e){$('status').textContent='Clipboard tidak tersedia. Pilih teks lalu salin manual.'}});
})();