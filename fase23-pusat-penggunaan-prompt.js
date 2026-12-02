(()=> {
'use strict';
if(window.__pusatPenggunaanPromptLoaded)return;
window.__pusatPenggunaanPromptLoaded=true;
const $=id=>document.getElementById(id);
const platforms={
 chatgpt:{name:'ChatGPT (Gambar)',kind:'image',guide:'Buka ChatGPT, pilih fitur pembuatan gambar, lalu tempel prompt final. Sertakan foto referensi di pesan yang sama bila ingin mempertahankan referensi visual. Jelaskan bagian mana yang harus dipertahankan atau diubah.',negative:'Gabungkan bagian yang perlu dihindari ke instruksi utama dengan kalimat “Hindari hal berikut”.'},
 gemini:{name:'Gemini (Gambar)',kind:'image',guide:'Buka Gemini dan gunakan fitur pembuatan gambar yang tersedia pada akunmu. Tempel prompt final. Jika memakai gambar referensi, unggah gambar tersebut lalu jelaskan hubungan gambar referensi dengan hasil yang diminta.',negative:'Letakkan larangan penting sebagai instruksi jelas di akhir prompt utama.'},
 midjourney:{name:'Midjourney',kind:'image',guide:'Tempel deskripsi visual utama ke kolom prompt Midjourney. Pertahankan frasa inti dan ringkas instruksi yang terlalu panjang. Atur rasio gambar melalui parameter rasio yang didukung versi Midjourney yang kamu pakai.',negative:'Negative prompt diubah menjadi parameter --no. Pisahkan beberapa objek/karakter yang tidak diinginkan dengan koma.'},
 leonardo:{name:'Leonardo AI',kind:'image',guide:'Pilih generator gambar di Leonardo, tempel prompt utama, lalu masukkan negative prompt ke kolom Negative Prompt jika tersedia. Sesuaikan model, rasio, dan ukuran gambar di pengaturan generator.',negative:'Gunakan kolom Negative Prompt terpisah jika tersedia.'},
 flux:{name:'FLUX',kind:'image',guide:'Tempel prompt utama ke antarmuka FLUX yang kamu gunakan. FLUX umumnya bekerja baik dengan deskripsi natural yang jelas dan terstruktur. Atur rasio serta langkah/model sesuai layanan penyedia.',negative:'Dukungan negative prompt berbeda antarimplementasi FLUX. Jika tidak ada kolom khusus, ubah larangan terpenting menjadi instruksi positif dan jelas.'},
 stable:{name:'Stable Diffusion',kind:'image',guide:'Tempel prompt utama ke kolom Positive Prompt dan negative prompt ke kolom Negative Prompt. Pilih checkpoint/model, rasio, sampler, dan resolusi sesuai perangkat serta model yang digunakan.',negative:'Masukkan negative prompt secara terpisah. Jangan menempelkan label “NEGATIVE PROMPT” ke kolom positive.'},
 kling:{name:'Kling AI (Video)',kind:'video',guide:'Unggah gambar awal bila memakai image-to-video. Tempel prompt video sebagai arahan gerak, aksi, kamera, dan kesinambungan. Gunakan durasi serta rasio yang tersedia pada akunmu.',negative:'Jika tersedia kolom negative prompt, masukkan bagian negative prompt video. Jika tidak, tambahkan larangan inti pada akhir prompt gerak.'},
 runway:{name:'Runway (Video)',kind:'video',guide:'Pilih mode image-to-video atau text-to-video. Untuk image-to-video, unggah gambar hasil generator sebagai frame awal. Tempel prompt video dan jelaskan gerakan kamera serta gerakan subjek secara spesifik.',negative:'Gunakan kolom pengecualian/negative prompt bila tersedia; jika tidak, tulis batasan gerak secara langsung di prompt.'},
 veo:{name:'Google Veo (Video)',kind:'video',guide:'Gunakan prompt video sebagai deskripsi adegan, aksi, gerakan kamera, pencahayaan, dan kesinambungan. Jika memakai gambar atau frame referensi, lampirkan sesuai fitur yang tersedia pada layanan Veo yang kamu gunakan.',negative:'Masukkan larangan penting dalam instruksi adegan; kolom negative prompt dapat berbeda menurut antarmuka.'}
};
const section=document.createElement('section');
section.className='panel';
section.id='promptUsageCenter';
section.style.marginTop='18px';
section.innerHTML='<h3>06 — Pusat Penggunaan Hasil Prompt</h3><p class="hint">Pilih layanan AI. Pusat ini mengambil hasil dari generator dan modul yang sudah kamu isi, lalu menyiapkan format salin beserta panduan penggunaannya.</p>';
const grid=document.createElement('div');grid.className='grid';
function field(label,id,html){const w=document.createElement('div');w.className='field';const l=document.createElement('label');l.htmlFor=id;l.textContent=label;const el=document.createElement('select');el.id=id;el.innerHTML=html;w.append(l,el);return w;}
const platform=field('Platform AI','usagePlatform',Object.entries(platforms).map(([k,v])=>'<option value="'+k+'">'+v.name+'</option>').join(''));
const format=field('Format yang ingin disalin','usageFormat','<option value="main">Prompt utama saja</option><option value="withNegative">Prompt utama + negative prompt</option><option value="all">Paket lengkap dari modul terisi</option>');
grid.append(platform,format);section.append(grid);
const guide=document.createElement('div');guide.className='notice';guide.id='usageGuide';guide.style.marginTop='14px';section.append(guide);
const negativeGuide=document.createElement('p');negativeGuide.className='hint';negativeGuide.id='usageNegativeGuide';section.append(negativeGuide);
const outputLabel=document.createElement('label');outputLabel.htmlFor='usageOutput';outputLabel.textContent='HASIL SIAP SALIN';outputLabel.style.marginTop='16px';
const output=document.createElement('textarea');output.id='usageOutput';output.className='output';output.rows=12;output.spellcheck=false;output.placeholder='Klik “Susun hasil untuk platform” setelah membuat prompt.';
section.append(outputLabel,output);
const actions=document.createElement('div');actions.className='actions';
const build=document.createElement('button');build.type='button';build.className='action primary';build.textContent='Susun hasil untuk platform';
const copy=document.createElement('button');copy.type='button';copy.className='action secondary';copy.textContent='Salin hasil';
const status=document.createElement('div');status.className='status';status.id='usageStatus';status.setAttribute('aria-live','polite');
actions.append(build,copy);section.append(actions,status);
const steps=document.createElement('div');steps.style.marginTop='16px';steps.innerHTML='<h4 style="margin:0 0 8px">Urutan penggunaan yang disarankan</h4><ol class="hint" style="padding-left:20px;line-height:1.8"><li>Atur semua pilihan pada modul generator yang kamu perlukan.</li><li>Klik <b>Buat Prompt</b> agar pilihan terbaru masuk ke hasil.</li><li>Pilih platform AI di pusat penggunaan ini, lalu klik <b>Susun hasil untuk platform</b>.</li><li>Salin hasil dan tempel ke layanan AI. Untuk video dari gambar, buat gambar terlebih dahulu lalu unggah sebagai referensi video.</li><li>Jika hasil belum sesuai, ubah beberapa pilihan penting saja, buat ulang prompt, lalu susun kembali.</li></ol>';
section.append(steps);
const footer=document.querySelector('.footer');
if(footer)footer.parentElement.insertBefore(section,footer);else document.querySelector('.wrap')?.append(section);
function value(id){const el=$(id);return el&&typeof el.value==='string'?el.value.trim():'';}
function extras(){
 const known=['multiAngleOutput','storyboardOutput','poseLibraryOutput','moodboardOutput'];
 return known.map(id=>({id,text:value(id)})).filter(x=>x.text);
}
function buildText(){
 const key=platform.value;const cfg=platforms[key];const mode=format.value;
 const image=value('imagePrompt'),video=value('videoPrompt'),negative=value('negativePrompt');
 const isVideo=cfg.kind==='video';
 const main=isVideo?(video||image):(image||video);
 if(!main){status.textContent='Buat prompt terlebih dahulu pada bagian generator.';return '';}
 let result='PLATFORM: '+cfg.name+'\n\n';
 result+=(isVideo?'PROMPT VIDEO\n':'PROMPT GAMBAR\n')+main;
 if(mode==='withNegative'||mode==='all'){
  if(negative){result+='\n\nNEGATIVE PROMPT / HAL YANG DIHINDARI\n'+negative;}
  else if(mode==='withNegative'){result+='\n\nBelum ada negative prompt. Isi bagian Negative Prompt jika diperlukan.';}
 }
 if(mode==='all'){
  const other=extras();
  if(other.length){result+='\n\nMATERI TAMBAHAN DARI MODUL\n'+other.map(x=>x.id.replace('Output','').replace(/([A-Z])/g,' $1').toUpperCase()+'\n'+x.text).join('\n\n');}
 }
 result+='\n\nPANDUAN PLATFORM\n'+cfg.guide;
 result+='\n\nCATATAN NEGATIVE PROMPT\n'+cfg.negative;
 return result;
}
function refreshGuide(){const cfg=platforms[platform.value];guide.textContent=cfg.guide;negativeGuide.textContent='Penanganan negative prompt: '+cfg.negative;}
platform.addEventListener('change',refreshGuide);format.addEventListener('change',()=>{status.textContent='Format berubah. Susun ulang hasil agar sesuai pilihan.';});
build.addEventListener('click',()=>{output.value=buildText();if(output.value)status.textContent='Paket prompt sudah disusun. Periksa hasil sebelum disalin.';});
copy.addEventListener('click',async()=>{if(!output.value.trim()){status.textContent='Susun hasil terlebih dahulu.';return;}try{await navigator.clipboard.writeText(output.value);status.textContent='Hasil berhasil disalin.';}catch(e){output.focus();output.select();status.textContent='Clipboard tidak tersedia. Teks sudah dipilih; tekan Ctrl+C untuk menyalin.';}});
refreshGuide();
})();