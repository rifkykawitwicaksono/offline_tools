(()=> {
'use strict';
const $=id=>document.getElementById(id);
if($('promptBackupControls'))return;
const STORAGE_KEY='aiHumanStudio.promptVault.v1';
const LIMIT=100;
const anchor=$('promptVaultControls')||$('promptPresetControls')||$('moodboardControls');
if(!anchor)return;
const panel=document.createElement('section');
panel.className='panel';
panel.id='promptBackupControls';
panel.style.marginTop='18px';
panel.innerHTML='<h3>04 — Backup & Pemulihan Data</h3><p class="hint">Unduh riwayat dan proyek tersimpan sebagai file JSON. File backup dapat dipindahkan dan diimpor di browser atau komputer lain.</p>';
const actions=document.createElement('div');actions.className='actions';
const exportButton=document.createElement('button');exportButton.type='button';exportButton.className='action primary';exportButton.textContent='Unduh Backup JSON';
actions.append(exportButton);
const importLabel=document.createElement('label');importLabel.className='action secondary';importLabel.textContent='Pilih File Backup';
const fileInput=document.createElement('input');fileInput.type='file';fileInput.accept='.json,application/json';fileInput.style.display='none';importLabel.append(fileInput);actions.append(importLabel);
panel.append(actions);
const options=document.createElement('div');options.className='field';options.style.marginTop='12px';
const optionLabel=document.createElement('label');optionLabel.textContent='Cara mengimpor data';
const strategy=document.createElement('select');
strategy.innerHTML='<option value="merge">Gabungkan dengan data sekarang (disarankan)</option><option value="replace">Ganti seluruh data lokal dengan isi backup</option>';
options.append(optionLabel,strategy);panel.append(options);
const status=document.createElement('div');status.className='status';status.id='promptBackupStatus';status.setAttribute('aria-live','polite');status.style.marginTop='10px';panel.append(status);
const note=document.createElement('p');note.className='hint';note.textContent='Backup berisi maksimal 100 riwayat dan 100 proyek. Simpan file JSON di tempat aman. Jangan bagikan file ini jika prompt di dalamnya bersifat pribadi.';panel.append(note);
anchor.insertAdjacentElement('afterend',panel);
function readRecords(){
 const raw=localStorage.getItem(STORAGE_KEY);
 if(!raw)return {history:[],projects:[]};
 const parsed=JSON.parse(raw);
 return {history:Array.isArray(parsed.history)?parsed.history:[],projects:Array.isArray(parsed.projects)?parsed.projects:[]};
}
function say(message){status.textContent=message;}
function makeBackup(){
 const records=readRecords();
 return {app:'AI HUMAN STUDIO',schemaVersion:1,exportedAt:new Date().toISOString(),history:records.history.slice(0,LIMIT),projects:records.projects.slice(0,LIMIT)};
}
function count(data){return 'Riwayat: '+data.history.length+' · Proyek: '+data.projects.length;}
exportButton.addEventListener('click',()=>{
 try{
  const data=makeBackup();
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');
  link.href=url;link.download='ai-human-studio-backup-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.append(link);link.click();link.remove();URL.revokeObjectURL(url);
  say('Backup berhasil disiapkan. '+count(data)+'. Simpan file JSON tersebut.');
 }catch(error){say('Backup gagal dibuat. Pastikan penyimpanan browser masih dapat dibaca.');}
});
function validateItem(item){
 if(!item||typeof item!=='object'||Array.isArray(item))return false;
 if(typeof item.id!=='string'||!item.id||item.id.length>160)return false;
 if(typeof item.name!=='string'||item.name.length>200)return false;
 if(typeof item.createdAt!=='string'||item.createdAt.length>80)return false;
 for(const key of ['image','video','negative']){
  if(item[key]!==undefined&&(typeof item[key]!=='string'||item[key].length>100000))return false;
 }
 if(item.kind!==undefined&&typeof item.kind!=='string')return false;
 return true;
}
function validateBackup(data){
 if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('Struktur file bukan objek backup yang valid.');
 if(data.app!=='AI HUMAN STUDIO'||data.schemaVersion!==1)throw new Error('File bukan backup AI HUMAN STUDIO versi 1.');
 if(!Array.isArray(data.history)||!Array.isArray(data.projects))throw new Error('Bagian riwayat atau proyek tidak ditemukan.');
 if(data.history.length>LIMIT||data.projects.length>LIMIT)throw new Error('Backup melebihi batas 100 item per kategori.');
 if(!data.history.every(validateItem)||!data.projects.every(validateItem))throw new Error('Ada item backup dengan format atau ukuran data yang tidak valid.');
 return {history:data.history,projects:data.projects};
}
function mergeItems(current,incoming){
 const map=new Map();
 [...current,...incoming].forEach(item=>map.set(item.id,item));
 return [...map.values()].sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||''))).slice(0,LIMIT);
}
fileInput.addEventListener('change',async()=>{
 const file=fileInput.files&&fileInput.files[0];
 if(!file)return;
 try{
  if(file.size>10*1024*1024)throw new Error('Ukuran file terlalu besar. Maksimal 10 MB.');
  const parsed=JSON.parse(await file.text());
  const incoming=validateBackup(parsed);
  const current=readRecords();
  let next;
  if(strategy.value==='replace'){
   if(!window.confirm('Ganti seluruh riwayat dan proyek yang tersimpan di browser ini? Data lokal saat ini akan ditimpa.')){say('Impor dibatalkan. Data lokal tidak berubah.');return;}
   next={history:incoming.history.slice(),projects:incoming.projects.slice()};
  }else{
   next={history:mergeItems(current.history,incoming.history),projects:mergeItems(current.projects,incoming.projects)};
  }
  localStorage.setItem(STORAGE_KEY,JSON.stringify(next));
  say('Impor berhasil. '+count(next)+(strategy.value==='merge'?' (data digabungkan).':' (data lokal diganti).')+' Muat ulang halaman untuk memperbarui daftar.');
 }catch(error){say('Impor gagal: '+(error&&error.message?error.message:'file tidak dapat dibaca')+'. Data lokal tidak diubah.');}
 finally{fileInput.value='';}
});
})();