(()=>{
const $=id=>document.getElementById(id);
const fields=[
{id:'videoAction',label:'Aksi utama video',options:['Berjalan perlahan ke arah kamera','Berjalan melewati kamera secara natural','Menoleh perlahan lalu tersenyum','Melambaikan tangan dengan ramah','Merapikan rambut secara natural','Mengubah arah pandangan ke pemandangan','Mengangkat cangkir lalu meminumnya','Berpose lalu berganti posisi secara halus','Tertawa kecil dalam momen candid','Berputar perlahan memperlihatkan outfit']},
{id:'videoMotion',label:'Intensitas gerakan',options:['Sangat halus dan minimal','Lembut dan natural','Sedang, tetap realistis','Dinamis tetapi terkendali']},
{id:'videoDuration',label:'Durasi klip',options:['4 detik','5 detik','6 detik','8 detik','10 detik']},
{id:'videoCamera',label:'Perilaku kamera',options:['Kamera stabil, subjek bergerak','Slow push-in mendekati subjek','Tracking mengikuti langkah subjek','Orbit perlahan mengitari subjek','Pan horizontal yang lembut','Tilt kamera perlahan dari bawah ke atas','Handheld halus seperti dokumenter','Kamera diam dengan komposisi sinematik']},
{id:'videoEnding',label:'Akhir klip',options:['Berakhir pada pose natural','Berhenti dengan senyum lembut','Pandangan kembali ke kamera','Gerakan berakhir perlahan tanpa perubahan pose','Akhir seamless untuk loop']}
];
const anchor=$('sceneDetails');if(!anchor)return;
const panel=document.createElement('div');panel.className='grid';panel.id='videoDetails';panel.style.marginTop='14px';panel.style.gridColumn='1 / -1';
const heading=document.createElement('div');heading.className='field full';heading.innerHTML='<label style="font-size:13px;color:#67e8f9">PENGATURAN KHUSUS VIDEO</label><div class="hint">Atur aksi, intensitas, durasi, kamera, dan penutup klip.</div>';panel.append(heading);
fields.forEach(f=>{const w=document.createElement('div');w.className='field';const l=document.createElement('label');l.htmlFor=f.id;l.textContent=f.label;const s=document.createElement('select');s.id=f.id;f.options.forEach(v=>{const o=document.createElement('option');o.textContent=v;s.append(o)});w.append(l,s);panel.append(w)});
anchor.insertAdjacentElement('afterend',panel);
function visibility(){const active=document.querySelector('.mode button.active');const mode=active?active.dataset.kind:'image';panel.style.display=(mode==='video'||mode==='both')?'grid':'none';}
document.querySelectorAll('.mode button').forEach(b=>b.addEventListener('click',visibility));visibility();
const previous=window.makePrompts;if(typeof previous==='function'&&!window.__videoPromptWrapped){window.makePrompts=function(){previous();const character=$('character')?.value;const teen=character==='teen';const lines=fields.map(f=>f.label+': '+$(f.id).value);const instruction=teen?'Keep the teen character fully age-appropriate. Use friendly, everyday movement only; no sensual posing or adult themes.':'Keep the adult character identity, face, hairstyle, outfit, anatomy, and environment consistent throughout the clip.';if($('videoPrompt'))$('videoPrompt').value+='\\n\\nVIDEO DIRECTION: '+lines.join('; ')+'. '+instruction+' Maintain temporal consistency, realistic body mechanics, stable facial features, coherent hands, natural motion blur, and no flicker, morphing, duplicated limbs, or abrupt cuts.';};window.__videoPromptWrapped=true;}
const random=$('random');if(random)random.addEventListener('click',()=>{fields.forEach(f=>{$(f.id).selectedIndex=Math.floor(Math.random()*$(f.id).options.length)});},true);
})();