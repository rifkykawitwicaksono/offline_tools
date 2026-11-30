(()=> {
'use strict';
const $=id=>document.getElementById(id);
if($('promptVaultControls'))return;
const STORAGE_KEY='aiHumanStudio.promptVault.v1';
const LIMIT=100;
const anchor=$('promptPresetControls')||$('moodboardControls')||$('poseLibraryControls')||$('storyboardControls')||$('multiAngleControls')||$('identityLockControls')||$('characterDetails')||$('generate')?.parentElement;
if(!anchor)return;
let activeTab='history';
let records={history:[],projects:[]};
let storageAvailable=true;
try{
 const raw=localStorage.getItem(STORAGE_KEY);
 if(raw){const parsed=JSON.parse(raw);records.history=Array.isArray(parsed.history)?parsed.history:[];records.projects=Array.isArray(parsed.projects)?parsed.projects:[];}
}catch(e){storageAvailable=false;}
const panel=document.createElement('section');
panel.className='panel';
panel.id='promptVaultControls';
panel.style.marginTop='18px';
panel.innerHTML='<h3>03 — Riwayat & Proyek Tersimpan</h3><p class="hint">Riwayat dibuat otomatis saat Generate Prompt ditekan. Simpan hasil penting sebagai proyek agar mudah ditemukan kembali.</p>';
const saveRow=document.createElement('div');saveRow.className='grid';
const nameWrap=document.createElement('div');nameWrap.className='field';const nameLabel=document.createElement('label');nameLabel.htmlFor='vaultProjectName';nameLabel.textContent='Nama proyek';const nameInput=document.createElement('input');nameInput.id='vaultProjectName';nameInput.placeholder='Contoh: Portrait konsep A';nameWrap.append(nameLabel,nameInput);
const saveWrap=document.createElement('div');saveWrap.className='field';const saveLabel=document.createElement('label');saveLabel.textContent='Simpan prompt saat ini';const saveButton=document.createElement('button');saveButton.type='button';saveButton.className='action primary';saveButton.textContent='Simpan sebagai Proyek';saveWrap.append(saveLabel,saveButton);saveRow.append(nameWrap,saveWrap);panel.append(saveRow);
const tools=document.createElement('div');tools.className='actions';const historyTab=document.createElement('button');historyTab.type='button';historyTab.className='action primary';historyTab.textContent='Riwayat';const projectTab=document.createElement('button');projectTab.type='button';projectTab.className='action secondary';projectTab.textContent='Proyek Tersimpan';tools.append(historyTab,projectTab);panel.append(tools);
const search=document.createElement('input');search.type='search';search.id='vaultSearch';search.placeholder='Cari nama atau isi prompt…';search.style.marginTop='12px';panel.append(search);
const list=document.createElement('div');list.id='vaultList';list.style.display='grid';list.style.gap='10px';list.style.marginTop='12px';panel.append(list);
const status=document.createElement('div');status.className='status';status.id='vaultStatus';status.setAttribute('aria-live','polite');panel.append(status);
const privacy=document.createElement('div');privacy.className='hint';privacy.textContent='Penyimpanan menggunakan browser ini (localStorage). Data tidak otomatis tersinkron ke perangkat lain. Menghapus data situs/browser dapat menghapus penyimpanan ini.';panel.append(privacy);
anchor.insertAdjacentElement('afterend',panel);
function persist(){
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify(records));storageAvailable=true;return true;}
 catch(e){storageAvailable=false;status.textContent='Penyimpanan browser penuh atau tidak tersedia. Hapus beberapa item atau ekspor prompt secara manual.';return false;}
}
function snapshot(){
 return {image:$('imagePrompt')?.value||'',video:$('videoPrompt')?.value||'',negative:$('negativePrompt')?.value||'',kind:document.querySelector('.mode button.active')?.dataset.kind||'image'};
}
function hasPrompt(p){return !!(p.image.trim()||p.video.trim()||p.negative.trim());}
function makeId(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);}
function saveHistory(){
 const prompt=snapshot();if(!hasPrompt(prompt))return;
 const latest=records.history[0];
 if(latest&&latest.image===prompt.image&&latest.video===prompt.video&&latest.negative===prompt.negative)return;
 records.history.unshift({id:makeId(),name:'Prompt '+new Date().toLocaleString('id-ID'),createdAt:new Date().toISOString(),...prompt});
 records.history=records.history.slice(0,LIMIT);persist();
 if(activeTab==='history')render();
}
function addText(parent,tag,cls,value){const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=value;parent.append(el);return el;}
function render(){
 list.replaceChildren();
 const source=records[activeTab]||[];
 const q=search.value.trim().toLowerCase();
 const filtered=source.filter(item=>(item.name+' '+item.image+' '+item.video+' '+item.negative).toLowerCase().includes(q));
 if(!filtered.length){addText(list,'div','hint',source.length?'Tidak ada hasil yang cocok dengan pencarian.':activeTab==='history'?'Belum ada riwayat. Tekan Generate Prompt untuk mulai membuat riwayat.':'Belum ada proyek tersimpan. Buat prompt lalu simpan sebagai proyek.');return;}
 filtered.forEach(item=>{
  const card=document.createElement('article');card.style.cssText='border:1px solid var(--line);border-radius:14px;background:#100e1d;padding:13px';
  const head=document.createElement('div');head.style.cssText='display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap';
  const title=document.createElement('strong');title.textContent=item.name||'Tanpa nama';head.append(title);
  addText(head,'span','mini',new Date(item.createdAt).toLocaleString('id-ID'));card.append(head);
  const preview=[item.image,item.video,item.negative].filter(Boolean).join(' ').replace(/\s+/g,' ').slice(0,230);
  addText(card,'p','hint',preview+(preview.length>=230?'…':''));
  const actions=document.createElement('div');actions.className='actions';
  const open=document.createElement('button');open.type='button';open.className='action primary';open.textContent='Buka / Pulihkan';
  open.addEventListener('click',()=>{if($('imagePrompt'))$('imagePrompt').value=item.image||'';if($('videoPrompt'))$('videoPrompt').value=item.video||'';if($('negativePrompt'))$('negativePrompt').value=item.negative||'';const mode=document.querySelector('.mode button[data-kind="'+(item.kind||'image')+'"]');if(mode)mode.click();if($('status'))$('status').textContent='Prompt dipulihkan. Kamu bisa mengeditnya atau menyalinnya.';status.textContent='Prompt berhasil dipulihkan ke generator.';window.scrollTo({top:0,behavior:'smooth'});});
  actions.append(open);
  if(activeTab==='history'){
   const save=document.createElement('button');save.type='button';save.className='action secondary';save.textContent='Jadikan Proyek';
   save.addEventListener('click',()=>{const name=window.prompt('Nama proyek:',item.name||'Proyek baru');if(name===null)return;const clean=name.trim();if(!clean){status.textContent='Nama proyek tidak boleh kosong.';return;}records.projects.unshift({...item,id:makeId(),name:clean,createdAt:new Date().toISOString()});records.projects=records.projects.slice(0,LIMIT);persist();activeTab='projects';updateTabs();render();status.textContent='Riwayat berhasil disimpan sebagai proyek.';});
   actions.append(save);
  }
  const del=document.createElement('button');del.type='button';del.className='action secondary';del.textContent='Hapus';del.addEventListener('click',()=>{records[activeTab]=records[activeTab].filter(x=>x.id!==item.id);persist();render();status.textContent='Item dihapus dari '+(activeTab==='history'?'riwayat.':'proyek tersimpan.');});
  actions.append(del);card.append(actions);list.append(card);
 });
}
function updateTabs(){
 historyTab.className='action '+(activeTab==='history'?'primary':'secondary');
 projectTab.className='action '+(activeTab==='projects'?'primary':'secondary');
}
historyTab.addEventListener('click',()=>{activeTab='history';updateTabs();render();});
projectTab.addEventListener('click',()=>{activeTab='projects';updateTabs();render();});
search.addEventListener('input',render);
saveButton.addEventListener('click',()=>{
 const prompt=snapshot();if(!hasPrompt(prompt)){status.textContent='Belum ada prompt untuk disimpan. Tekan Generate Prompt terlebih dahulu.';return;}
 const name=nameInput.value.trim();if(!name){status.textContent='Isi nama proyek terlebih dahulu.';nameInput.focus();return;}
 records.projects.unshift({id:makeId(),name,createdAt:new Date().toISOString(),...prompt});
 records.projects=records.projects.slice(0,LIMIT);
 if(persist()){nameInput.value='';activeTab='projects';updateTabs();render();status.textContent='Proyek berhasil disimpan di browser ini.';}
});
const generate=$('generate');
if(generate)generate.addEventListener('click',()=>{setTimeout(saveHistory,0);});
const random=$('random');
if(random)random.addEventListener('click',()=>{setTimeout(saveHistory,0);});
updateTabs();render();
if(!storageAvailable)status.textContent='Browser tidak mengizinkan akses penyimpanan lokal. Riwayat dan proyek mungkin tidak tersimpan setelah halaman ditutup.';
})();