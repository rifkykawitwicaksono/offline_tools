(()=> {
const $=id=>document.getElementById(id);
const fields=[
{id:'identityPriority',label:'Prioritas identitas',options:['Maximum identity consistency','High identity consistency','Balanced identity and creative variation','Flexible identity with recognizable features']},
{id:'faceLock',label:'Kunci karakter wajah',options:['Preserve exact facial structure, eye spacing, nose, lips, jawline, and distinctive features','Preserve overall face shape and key recognizable facial traits','Allow subtle expression changes while preserving facial identity']},
{id:'hairLock',label:'Konsistensi rambut',options:['Keep hairstyle, hairline, length, texture, and color exactly consistent','Allow natural movement only; do not change haircut or hair color','Preserve hair color and length while allowing minor styling changes']},
{id:'outfitLock',label:'Konsistensi pakaian',options:['Keep the exact same outfit, colors, materials, and accessories','Preserve outfit design and color; allow natural fabric movement','Allow outfit variation only when explicitly requested']},
{id:'proportionLock',label:'Konsistensi proporsi',options:['Preserve the same body proportions, height impression, and distinctive silhouette','Maintain realistic and consistent anatomy across every view','Allow natural pose changes without altering body proportions']},
{id:'referenceStrength',label:'Kepatuhan foto referensi',options:['Strict reference adherence; do not redesign the character','Strong reference adherence with minor natural refinement','Use reference as guidance while preserving recognizable identity']},
{id:'sequenceLock',label:'Konsistensi antar gambar/video',options:['Maintain identical identity and styling across every frame and scene','Maintain identity while allowing scene-appropriate pose and expression changes','Maintain key identity traits across a coherent visual sequence']}
];
const anchor=$('creativeDirectionControls')||$('negativePromptControls')||$('realismQualityControls')||$('backgroundDetailControls')||$('lightingColorDetails')||$('cameraCompositionDetails')||$('emotionDetails')||$('videoDetails')||$('sceneDetails')||$('characterDetails');
if(!anchor||$('identityLockControls'))return;
const panel=document.createElement('div');panel.className='grid';panel.id='identityLockControls';panel.style.marginTop='14px';panel.style.gridColumn='1 / -1';
const heading=document.createElement('div');heading.className='field full';heading.innerHTML='<label style="font-size:13px;color:#67e8f9">CHARACTER IDENTITY LOCK</label><div class="hint">Atur ciri karakter yang harus tetap sama pada beberapa gambar dan seluruh frame video.</div>';panel.append(heading);
fields.forEach(f=>{const w=document.createElement('div');w.className='field';const l=document.createElement('label');l.htmlFor=f.id;l.textContent=f.label;const s=document.createElement('select');s.id=f.id;f.options.forEach(v=>{const o=document.createElement('option');o.textContent=v;s.append(o)});w.append(l,s);panel.append(w)});
const notes=document.createElement('div');notes.className='field full';const label=document.createElement('label');label.htmlFor='identityReferenceNotes';label.textContent='Catatan identitas / ciri khas karakter (opsional)';const input=document.createElement('textarea');input.id='identityReferenceNotes';input.rows=3;input.placeholder='Contoh: tahi lalat kecil di pipi kiri, alis tebal alami, rambut hitam sebahu, anting perak berbentuk lingkaran.';notes.append(label,input);panel.append(notes);
const toggle=document.createElement('div');toggle.className='field full';const check=document.createElement('label');check.style.display='flex';check.style.alignItems='center';check.style.gap='9px';check.style.cursor='pointer';const cb=document.createElement('input');cb.type='checkbox';cb.id='identityLockEnabled';cb.checked=true;cb.style.width='auto';const txt=document.createElement('span');txt.textContent='Aktifkan Character Identity Lock';check.append(cb,txt);toggle.append(check);panel.append(toggle);
anchor.insertAdjacentElement('afterend',panel);
const previous=window.makePrompts;
if(typeof previous==='function'&&!window.__identityLockWrapped){
window.makePrompts=function(){
previous();
if(!$('identityLockEnabled')?.checked)return;
const details=fields.map(f=>f.label+': '+$(f.id).value).join('; ');
const notes=$('identityReferenceNotes')?.value.trim();
const base='CHARACTER IDENTITY LOCK: '+details+'. Treat the supplied reference image as the canonical identity source. Preserve recognizable facial geometry, distinctive facial traits, hairstyle, hair color, outfit design, accessories, and realistic body proportions. Do not unintentionally redesign, beautify into a different person, age-shift, or alter identity. Changes in pose, expression, camera angle, and lighting must not change who the character is.';
const extra=notes?' Distinctive identity notes: '+notes+'. Preserve these exact identifying details.':'';
if($('imagePrompt'))$('imagePrompt').value+='\n'+base+extra;
if($('videoPrompt'))$('videoPrompt').value+='\n'+base+extra+' Maintain identity continuously from the first frame to the last frame; prevent face morphing, hairstyle drift, outfit changes, and proportion shifts during motion.';
};
window.__identityLockWrapped=true;
}
const random=$('random');
if(random)random.addEventListener('click',()=>{fields.forEach(f=>{$(f.id).selectedIndex=Math.floor(Math.random()*$(f.id).options.length)});},true);
})();