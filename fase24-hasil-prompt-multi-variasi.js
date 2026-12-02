(()=> {
'use strict';
if(window.__multiPromptResultsLoaded)return;
window.__multiPromptResultsLoaded=true;
const $=id=>document.getElementById(id);
const panel=document.createElement('section');
panel.id='multiPromptResults';
panel.className='panel';
panel.style.marginTop='18px';
panel.innerHTML='<h3>VARIASI HASIL PROMPT</h3><p class="hint">Buat beberapa prompt berbeda dari pilihan yang sudah kamu atur. Setiap variasi mengubah kombinasi pakaian, pose, ekspresi, lokasi, rambut, pencahayaan, dan kamera; identitas/kategori karakter tetap.</p>';
const controls=document.createElement('div');controls.className='grid';
const field=document.createElement('div');field.className='field';
const label=document.createElement('label');label.htmlFor='promptVariantCount';label.textContent='Jumlah prompt yang dibuat';
const count=document.createElement('select');count.id='promptVariantCount';
[['1 prompt',1],['3 prompt',3],['5 prompt',5],['10 prompt',10],['20 prompt',20]].forEach(([t,v])=>{const o=document.createElement('option');o.textContent=t;o.value=v;if(v===5)o.selected=true;count.append(o)});
field.append(label,count);controls.append(field);
const buttons=document.createElement('div');buttons.className='actions field';
const generate=document.createElement('button');generate.type='button';generate.className='action primary';generate.textContent='✦ Buat Banyak Prompt';
const copyAll=document.createElement('button');copyAll.type='button';copyAll.className='action secondary';copyAll.textContent='Salin Semua Variasi';
buttons.append(generate,copyAll);controls.append(buttons);panel.append(controls);
const status=document.createElement('div');status.className='status';status.id='multiPromptStatus';panel.append(status);
const results=document.createElement('div');results.id='multiPromptCards';results.style.display='grid';results.style.gap='14px';results.style.marginTop='14px';panel.append(results);
const mainPanel=[...document.querySelectorAll('.layout .panel')].find(p=>p.querySelector('#imagePrompt'));
if(mainPanel){const statusNode=$('status');(statusNode?.parentElement||mainPanel).append(panel);}
else document.querySelector('.wrap')?.append(panel);
const variationIds=['outfit','color','hair','expression','pose','location','lighting','camera','look','poseLibBody','poseLibHands','poseLibGaze','poseLibExpression','poseLibMood','moodPreset','moodPalette','moodLighting','moodMaterial','moodAtmosphere','moodComposition'];
function snapshot(){const state={};variationIds.forEach(id=>{const el=$(id);if(el&&el.tagName==='SELECT')state[id]=el.selectedIndex;});return state;}
function restore(state){Object.entries(state).forEach(([id,index])=>{const el=$(id);if(el&&el.options.length)el.selectedIndex=Math.min(index,el.options.length-1);});}
function setVariant(state,n){
 const primes=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
 variationIds.forEach((id,k)=>{
  const el=$(id);if(!el||el.tagName!=='SELECT'||el.options.length<2)return;
  const original=state[id]??el.selectedIndex;
  const shift=(n*primes[k%primes.length]+k*3)%el.options.length;
  el.selectedIndex=(original+shift)%el.options.length;
 });
}
function create(){
 if(typeof window.makePrompts!=='function'){status.textContent='Generator utama belum siap. Muat ulang halaman lalu coba lagi.';return;}
 const original=snapshot(),total=Number(count.value)||5,items=[];
 try{
  for(let i=0;i<total;i++){
   setVariant(original,i);
   window.makePrompts();
   items.push({image:$('imagePrompt')?.value||'',video:$('videoPrompt')?.value||'',negative:$('negativePrompt')?.value||''});
  }
 }catch(error){status.textContent='Terjadi kendala saat membuat variasi. Coba muat ulang halaman.';restore(original);window.makePrompts();return;}
 restore(original);window.makePrompts();
 results.innerHTML='';
 items.forEach((item,index)=>{
  const card=document.createElement('article');card.className='panel';card.style.padding='14px';
  const title=document.createElement('h4');title.textContent='PROMPT '+String(index+1).padStart(2,'0');title.style.margin='0 0 10px';
  card.append(title);
  const addOutput=(name,value)=>{
   if(!value.trim())return;
   const l=document.createElement('label');l.textContent=name;
   const area=document.createElement('textarea');area.className='output';area.rows=name==='PROMPT GAMBAR'?7:5;area.readOnly=true;area.value=value;
   card.append(l,area);
   const copy=document.createElement('button');copy.type='button';copy.className='action secondary';copy.textContent='Salin '+name.toLowerCase();
   copy.addEventListener('click',()=>copyText(value,'Prompt '+(index+1)+' berhasil disalin.'));
   card.append(copy);
  };
  addOutput('PROMPT GAMBAR',item.image);addOutput('PROMPT VIDEO',item.video);addOutput('NEGATIVE PROMPT',item.negative);
  results.append(card);
 });
 status.textContent='Berhasil membuat '+items.length+' variasi prompt berbeda. Pilihan formulir dikembalikan ke pengaturan awal.';
 panel.dataset.promptResults=JSON.stringify(items);
}
async function copyText(value,message){try{await navigator.clipboard.writeText(value);status.textContent=message;}catch(e){status.textContent='Clipboard tidak tersedia. Pilih teks pada hasil lalu tekan Ctrl+C.';}}
generate.addEventListener('click',create);
copyAll.addEventListener('click',()=>{
 const items=JSON.parse(panel.dataset.promptResults||'[]');
 if(!items.length){status.textContent='Buat variasi prompt terlebih dahulu.';return;}
 const text=items.map((x,i)=>'========== PROMPT '+(i+1)+' ==========\nPROMPT GAMBAR\n'+x.image+'\n\nPROMPT VIDEO\n'+x.video+'\n\nNEGATIVE PROMPT\n'+x.negative).join('\n\n');
 copyText(text,'Semua variasi prompt berhasil disalin.');
});
})();