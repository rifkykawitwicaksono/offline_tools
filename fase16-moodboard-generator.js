(()=> {
const $=id=>document.getElementById(id);
if($('moodboardControls'))return;
const anchor=$('poseLibraryControls')||$('storyboardControls')||$('multiAngleControls')||$('identityLockControls')||$('characterDetails');
if(!anchor)return;
const panel=document.createElement('div');panel.className='grid';panel.id='moodboardControls';panel.style.marginTop='14px';panel.style.gridColumn='1 / -1';
const heading=document.createElement('div');heading.className='field full';
heading.innerHTML='<label style="font-size:13px;color:#67e8f9">MOODBOARD GENERATOR</label><div class="hint">Bangun satu arahan visual terpadu dari konsep, palet warna, pencahayaan, material, atmosfer, dan detail artistik. Hasil dapat diterapkan ke prompt utama.</div>';
panel.append(heading);
function field(id,title,items){const wrap=document.createElement('div');wrap.className='field';const label=document.createElement('label');label.htmlFor=id;label.textContent=title;const select=document.createElement('select');select.id=id;items.forEach(item=>{const opt=document.createElement('option');opt.textContent=item;select.append(opt)});wrap.append(label,select);panel.append(wrap);return select}
const preset=field('moodPreset','Konsep moodboard',[
'Editorial fashion — modern luxury','Soft lifestyle — warm and natural','Cinematic urban — dramatic city','Minimalist studio — clean and refined','Dreamy romantic — pastel atmosphere','Summer escape — fresh tropical','Retro film — nostalgic analog','Futuristic neon — cyber atmosphere','Nature-inspired — organic calm','Korean cafe — soft everyday aesthetic'
]);
const palette=field('moodPalette','Palet warna',[
'Warm ivory, beige, caramel, and soft brown','Monochrome black, white, and charcoal','Dusty rose, cream, and muted mauve','Sage green, olive, and warm neutral','Navy, slate blue, and cool grey','Lavender, lilac, and soft silver','Terracotta, sand, and burnt orange','Emerald, deep teal, and muted gold','Pastel blue, blush pink, and ivory','Electric purple, cyan, and midnight black'
]);
const lighting=field('moodLighting','Karakter pencahayaan',[
'Soft diffused daylight with gentle shadows','Golden hour glow with warm directional light','Overcast daylight with low-contrast softness','Studio key light with controlled fill and rim light','Low-key cinematic lighting with deep shadows','Neon practical lights with subtle color spill','Backlit atmosphere with delicate rim highlights','Bright high-key lighting with clean whites'
]);
const material=field('moodMaterial','Material dan tekstur',[
'Matte cotton, fine knit, brushed fabric, and natural wood','Satin, polished metal, glass, and smooth stone','Denim, leather accents, concrete, and brushed steel','Linen, ceramic, rattan, and organic surfaces','Velvet, soft wool, glossy details, and marble','Translucent glass, chrome, acrylic, and technical fabric','Paper grain, analog film texture, and aged surfaces','Water reflections, tropical leaves, and woven textures'
]);
const atmosphere=field('moodAtmosphere','Atmosfer lingkungan',[
'Quiet, intimate, and understated','Bright, optimistic, and refreshing','Dramatic, mysterious, and cinematic','Elegant, premium, and composed','Playful, youthful, and spontaneous','Dreamlike, soft, and ethereal','Energetic, modern, and urban','Calm, organic, and grounded'
]);
const composition=field('moodComposition','Arah komposisi',[
'Balanced editorial layout with generous negative space','Layered depth with foreground framing','Clean centered composition with clear subject hierarchy','Asymmetrical composition with visual movement','Environmental portrait with contextual details','Close intimate framing with subtle background blur'
]);
const customWrap=document.createElement('div');customWrap.className='field full';const customLabel=document.createElement('label');customLabel.htmlFor='moodCustom';customLabel.textContent='Catatan moodboard tambahan (opsional)';const custom=document.createElement('textarea');custom.id='moodCustom';custom.rows=2;custom.placeholder='Contoh: gunakan bunga putih sebagai aksen, suasana setelah hujan, refleksi cahaya di lantai.';customWrap.append(customLabel,custom);panel.append(customWrap);
const buttons=document.createElement('div');buttons.className='actions field full';
const generate=document.createElement('button');generate.type='button';generate.className='action primary';generate.textContent='✦ Buat Moodboard';
const apply=document.createElement('button');apply.type='button';apply.className='action secondary';apply.textContent='Terapkan ke Prompt';
const random=document.createElement('button');random.type='button';random.className='action secondary';random.textContent='Acak Moodboard';
buttons.append(generate,apply,random);panel.append(buttons);
const outputWrap=document.createElement('div');outputWrap.className='field full';const outputLabel=document.createElement('label');outputLabel.htmlFor='moodboardOutput';outputLabel.textContent='HASIL ARAHAN MOODBOARD';const output=document.createElement('textarea');output.id='moodboardOutput';output.className='output';output.rows=10;output.readOnly=true;output.placeholder='Arahan moodboard akan tampil di sini.';outputWrap.append(outputLabel,output);panel.append(outputWrap);
const copy=document.createElement('button');copy.type='button';copy.className='action secondary';copy.textContent='Copy Moodboard';const copyWrap=document.createElement('div');copyWrap.className='field full';copyWrap.append(copy);panel.append(copyWrap);
anchor.insertAdjacentElement('afterend',panel);
function build(){
const teen=$('character')?.value==='teen';
const data=[
'VISUAL MOODBOARD — '+preset.value,
'CREATIVE CONCEPT: '+preset.value+'.',
'COLOR PALETTE: '+palette.value+'.',
'LIGHTING DIRECTION: '+lighting.value+'.',
'MATERIALS AND TEXTURES: '+material.value+'.',
'ENVIRONMENTAL ATMOSPHERE: '+atmosphere.value+'.',
'COMPOSITIONAL DIRECTION: '+composition.value+'.',
'ART DIRECTION: Maintain a coherent visual hierarchy, intentional color relationships, consistent lighting logic, believable material response, and a unified photographic finish. Keep the character as the clear focal point while environmental details support the concept.',
teen?'SUBJECT GUIDANCE: Keep styling, posing, and presentation age-appropriate, respectful, and non-suggestive.':'SUBJECT GUIDANCE: Keep styling tasteful, editorial, and non-explicit.',
custom.value.trim()?'ADDITIONAL NOTES: '+custom.value.trim()+'.': ''
].filter(Boolean);
output.value=data.join('\n');
$('status').textContent='Moodboard berhasil disusun.';
return output.value;
}
function replaceManagedBlock(text,marker,block){
const lines=text.split('\n');
const start=lines.findIndex(line=>line.trim()===marker+' START');
const end=lines.findIndex((line,index)=>index>start&&line.trim()===marker+' END');
if(start>=0&&end>start)lines.splice(start,end-start+1);
const clean=lines.join('\n').trim();
return (clean?clean+'\n\n':'')+marker+' START\n'+block+'\n'+marker+' END';
}
generate.addEventListener('click',build);
apply.addEventListener('click',()=>{
const block=build();
const marker='[AI HUMAN STUDIO MOODBOARD]';
if($('imagePrompt'))$('imagePrompt').value=replaceManagedBlock($('imagePrompt').value,marker,block);
if($('videoPrompt'))$('videoPrompt').value=replaceManagedBlock($('videoPrompt').value,marker,block);
$('status').textContent='Moodboard diterapkan. Jika diterapkan ulang, bagian moodboard lama akan diganti, bukan digandakan.';
});
random.addEventListener('click',()=>{
[preset,palette,lighting,material,atmosphere,composition].forEach(select=>select.selectedIndex=Math.floor(Math.random()*select.options.length));
build();
});
copy.addEventListener('click',async()=>{
if(!output.value.trim())build();
try{await navigator.clipboard.writeText(output.value);$('status').textContent='Arahan moodboard berhasil disalin.'}
catch(e){$('status').textContent='Clipboard tidak tersedia. Pilih teks lalu salin manual.'}
});
build();
})();