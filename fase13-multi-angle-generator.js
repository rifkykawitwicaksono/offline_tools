(()=> {
const $=id=>document.getElementById(id);
if($('multiAngleControls'))return;
const anchor=$('identityLockControls')||$('creativeDirectionControls')||$('negativePromptControls')||$('characterDetails');
if(!anchor)return;
const panel=document.createElement('div');panel.className='grid';panel.id='multiAngleControls';panel.style.marginTop='14px';panel.style.gridColumn='1 / -1';
const heading=document.createElement('div');heading.className='field full';heading.innerHTML='<label style="font-size:13px;color:#67e8f9">MULTI-ANGLE GENERATOR</label><div class="hint">Buat satu set prompt dari berbagai sudut kamera dengan karakter dan gaya visual yang tetap konsisten.</div>';panel.append(heading);
const field=document.createElement('div');field.className='field full';
const label=document.createElement('label');label.textContent='Jumlah dan jenis sudut';
const select=document.createElement('select');select.id='multiAngleSet';
[['6 sudut lengkap','all'],['4 sudut utama','four'],['Potret wajah','portrait'],['Tampilan seluruh tubuh','body']].forEach(([t,v])=>{const o=document.createElement('option');o.textContent=t;o.value=v;select.append(o)});
field.append(label,select);panel.append(field);
const actions=document.createElement('div');actions.className='actions field full';
const generate=document.createElement('button');generate.type='button';generate.className='action primary';generate.textContent='✦ Generate Multi-Angle';
const copy=document.createElement('button');copy.type='button';copy.className='action secondary';copy.textContent='Copy Semua Sudut';actions.append(generate,copy);panel.append(actions);
const resultField=document.createElement('div');resultField.className='field full';const resultLabel=document.createElement('label');resultLabel.htmlFor='multiAngleOutput';resultLabel.textContent='HASIL MULTI-ANGLE PROMPT';const output=document.createElement('textarea');output.id='multiAngleOutput';output.className='output';output.rows=18;output.readOnly=true;output.placeholder='Klik Generate Multi-Angle untuk membuat prompt dari beberapa sudut.';resultField.append(resultLabel,output);panel.append(resultField);
anchor.insertAdjacentElement('afterend',panel);
const angles={
front:['FRONT VIEW','Straight-on front-facing camera at eye level, centered composition. Show the character facing directly toward the camera.'],
threequarter:['THREE-QUARTER VIEW','Three-quarter angle from the front, approximately 45 degrees. Keep both eyes naturally visible and preserve facial geometry.'],
profile:['SIDE PROFILE','Clean 90-degree side profile view. Preserve the exact nose bridge, forehead, lips, chin, jawline, and hairstyle silhouette.'],
back:['BACK VIEW','Rear view from behind, showing the back of the head, hairstyle, outfit construction, and silhouette. Do not invent new outfit details.'],
closeup:['CLOSE-UP PORTRAIT','Tight head-and-shoulders portrait, eye-level camera, clear facial details, natural skin texture, recognizable identity.'],
fullbody:['FULL BODY VIEW','Full-length head-to-toe view, natural standing posture, realistic body proportions, complete outfit and footwear visible.']
};
const sets={all:['front','threequarter','profile','back','closeup','fullbody'],four:['front','threequarter','profile','fullbody'],portrait:['front','threequarter','profile'],body:['front','threequarter','back','fullbody']};
function generateSet(){
const base=($('imagePrompt')?.value||'').trim();
if(!base){$('status').textContent='Buat prompt utama terlebih dahulu.';return}
const teen=$('character')?.value==='teen';
const lock=$('identityLockEnabled')?.checked!==false;
const chosen=sets[select.value]||sets.all;
const consistency=lock?'Strictly preserve the same reference identity, facial structure, hairstyle, hair color, outfit, accessories, and body proportions in every angle.':'Keep the same recognizable character, styling, and realistic anatomy across all angles.';
const safety=teen?' The subject is a teen; keep styling age-appropriate, respectful, and non-suggestive.':'';
output.value=chosen.map((key,i)=>{const [name,description]=angles[key];return '=== '+(i+1)+'. '+name+' ===\n'+base+'\nCamera angle and framing: '+description+'\nMulti-view consistency: '+consistency+' Treat every view as the same person photographed in one consistent photo session. Do not change identity, age, facial features, hair, clothing, or proportions between views.'+safety+'\n'}).join('\n');
$('status').textContent='Berhasil membuat '+chosen.length+' variasi sudut kamera.';
}
generate.addEventListener('click',generateSet);
copy.addEventListener('click',async()=>{if(!output.value.trim()){generateSet();if(!output.value.trim())return}try{await navigator.clipboard.writeText(output.value);$('status').textContent='Semua prompt multi-angle berhasil disalin.'}catch(e){$('status').textContent='Clipboard tidak tersedia. Pilih teks lalu salin manual.'}});
})();