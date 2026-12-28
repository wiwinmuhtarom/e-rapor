'use strict';
// Dashboard
(()=>{const s=document.createElement('style');s.textContent="\n#app header{position:sticky;top:0;z-index:8}\n#app header>.bar{max-width:none;height:74px;padding:0 24px 0 18px;flex-wrap:nowrap;justify-content:flex-start}\n#app header .pengguna{margin-left:auto;flex-wrap:nowrap}\n#panahMenu{display:grid;place-items:center;width:40px;height:40px;flex:none;margin-right:5px;padding:0;border:1px solid #ffffff42;background:#214962;border-radius:11px;color:#a7f8df}\n#panahMenu:hover{background:#31617c}\n#panahMenu svg{width:23px;height:23px;transition:transform .18s}\n#panahMenu[aria-expanded=false] svg{transform:rotate(180deg)}\n#app #menuSamping{position:fixed;z-index:7;top:74px;bottom:0;left:0;width:232px;display:block;overflow:auto;overscroll-behavior:contain;margin:0;padding:17px 13px 28px;background:#fff;border:0;border-right:1px solid #dbe6eb}\n#app #menuSamping[hidden],#app #tiraiMenu[hidden]{display:none}\n#menuSamping strong{display:block;padding:16px 13px 7px;margin-top:12px;border-top:1px solid #e4edf1;font-size:11px;letter-spacing:1.45px;color:#597284}\n#menuSamping strong:first-child{border:none;padding-top:2px;margin-top:0}\n#app #menuSamping button{width:100%;text-align:left;border:none;border-radius:9px;padding:10px 12px;line-height:1.45;gap:12px;color:#355269;background:none;margin:2px 0;min-height:41px}\n#app #menuSamping .ikon{width:18px;height:18px;color:#58798d}\n#app #menuSamping button:hover{background:#f0f6f8}\n#app #menuSamping .active{color:#006255;background:#def5ee;box-shadow:inset 3px 0 #008875}\n#app #menuSamping .active .ikon{color:#007561}\n#app #menuSamping .active:after{content:\"\";width:6px;height:6px;border-top:2px solid;border-right:2px solid;transform:rotate(45deg);margin-left:auto}\n#app #menuSamping:not([hidden])~#ruangRapor{margin-left:232px}\n#ruangRapor>.wrap{max-width:1400px;padding:21px 25px 38px}\n#ruangRapor .wrap>.bar{margin-bottom:21px}\n#ruangRapor .wrap>.bar .row{min-width:0;max-width:100%}\n#ruangRapor main{min-width:0;scroll-margin-top:90px}\n#ruangRapor main:focus{outline:none}\n#tiraiMenu{position:fixed;top:74px;bottom:0;left:0;right:0;z-index:6;background:#09253e66}\n@media(max-width:1150px){\n#ruangRapor .tile{padding:13px}\n#ruangRapor .tile strong{font-size:12px}\n}\n@media(max-width:960px){\n#app #menuSamping:not([hidden])~#ruangRapor{margin-left:0}\n#app #menuSamping{width:min(268px,86vw);box-shadow:5px 10px 25px #0a223e22}\n#app #menuSamping button{min-height:44px}\n#ruangRapor>.wrap{padding:16px}\n}\n@media(max-width:700px){\n#app header>.bar{height:64px;padding:0 11px;gap:7px}\n#app #menuSamping,#tiraiMenu{top:64px}\n#app header .pengguna{width:auto;margin-top:0}\n#app header .pengguna>div,#app header .lencana{display:none}\n#app header .brand{font-size:16px}\n#app header .kop small{font-size:9px;letter-spacing:.8px}\n#app header .logout{margin:0;padding:10px 9px;font-size:12px;gap:5px}\n#ruangRapor>.wrap{padding:14px 11px}\n#panahMenu{margin-right:3px}\n}\n@media(max-height:900px){\n#menuSamping strong{padding:9px 13px 4px;margin-top:6px}\n#app #menuSamping{padding:12px 12px 16px}\n#app #menuSamping button{margin:0;min-height:42px}\n}\n@media(prefers-reduced-motion:reduce){#panahMenu svg{transition:none}}\n";document.head.appendChild(s)})();

'use strict';
let menuLebar=true;
function pasangMenu(daftar){
 const panel=document.querySelector('#app nav');
 if(!panel)return;
 const atas=document.querySelector('#app header');
 const ruang=document.createElement('div'),tirai=document.createElement('div'),tombol=document.createElement('button');
 tombol.id='panahMenu';tombol.type='button';tombol.setAttribute('aria-controls','menuSamping');
 tombol.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5v14M13 6l-6 6 6 6M8 12h12"/></svg>';
 atas.firstElementChild.prepend(tombol);
 panel.id='menuSamping';tirai.id='tiraiMenu';ruang.id='ruangRapor';
 atas.after(panel,tirai,ruang);
 while(ruang.nextElementSibling)ruang.append(ruang.nextElementSibling);
 const utama=$('main');utama.tabIndex=-1;
 const item=[...panel.children],jenis={home:'Utama',tahun:'Administrasi',nilai:'Penilaian',catatan:'Penilaian',cetak:'Dokumen'};
 let bagian='';
 item.forEach((b,i)=>{
   const label=jenis[daftar[i]];
   if(label&&label!==bagian){
     const judul=document.createElement('strong');judul.textContent=label;bagian=label;b.before(judul);
   }
   b.addEventListener('click',()=>{
     if(panel.isConnected)return;
     window.scrollTo(0,0);
     $('main')?.focus({preventScroll:true});
   });
 });
 const kecil=()=>window.matchMedia('(max-width:960px)').matches;
 function tampil(buka){
   panel.hidden=!buka;tirai.hidden=!buka||!kecil();
   ruang.toggleAttribute('inert',!tirai.hidden);
   tombol.setAttribute('aria-expanded',String(buka));
   tombol.title=buka?'Sembunyikan menu':'Tampilkan menu';
   tombol.setAttribute('aria-label',tombol.title);
   if(buka){
     const aktif=panel.querySelector('.active');
     if(aktif&&aktif.offsetTop+aktif.offsetHeight>panel.clientHeight)panel.scrollTop=aktif.offsetTop-panel.clientHeight/2;
   }
 }
 tombol.onclick=()=>{
   const buka=panel.hidden;
   if(!kecil())menuLebar=buka;
   tampil(buka);
   if(buka&&kecil())panel.querySelector('.active')?.focus({preventScroll:true});
 };
 tirai.onclick=()=>{tampil(false);tombol.focus()};
 let sempit=kecil();
 tombol.aturMenu=()=>{if(kecil()!==sempit){sempit=kecil();tampil(!sempit&&menuLebar)}};
 tampil(!kecil()&&menuLebar);
}
if(typeof window!=='undefined'&&window.matchMedia){
 const sesuaikanMenu=()=>document.querySelector('#panahMenu')?.aturMenu();
 window.matchMedia('(max-width:960px)').addListener(sesuaikanMenu);
 window.addEventListener('resize',sesuaikanMenu);
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.querySelector('#tiraiMenu:not([hidden])')&&$('popup').hidden)$('tiraiMenu').click();
});


'use strict';
title.leger='Cetak leger';
bentuk.leger='M3 4h18v16H3z M3 9h18 M3 14h18 M9 9v11 M15 9v11';
function rpc(q) {
  return new Promise((ok,no)=>google.script.run.withSuccessHandler(ok).withFailureHandler(no).layanan({...q,token}));
}
function aman(){return !dirty||confirm('Perubahan belum disimpan. Tinggalkan halaman ini?')}
async function muat(q={},ok=''){
  if(loading||!token||!pulih28.periksa(q))return;
  loading=true;
  document.body.classList.add('busy');pesan('Memproses…',0);
  try{
    const data=await rpc(Object.assign({op:'get',cid:D.cid,sem:D.sem,...(D.admin?{lihatTP:D.lihatTP||'',revTP:D.revTP||''}:{})},q));
    if(data.masukUlang)return bersihkan('Password berhasil diganti. Silakan masuk kembali.');
    if(q.op==='cetak'){
      pesan('');
      if(data.jenis==='leger')await tampilLeger(data,q);
      else if(q.jenis==='sampulEdit')bukaEditorSampul(data);
      else await tampilCetak(data);
      return;
    }
    if(['tambahTP','editTP','aktifTP'].includes(q.op)){slot='';sid=''}
    D=data;dirty=false;pulih28.bersih();tutup();gambar();pesan(ok);
  }catch(e){
    const err=e.message||String(e);
    if(/Sesi berakhir|dinonaktifkan|Akun Google berubah/.test(err))return bersihkan(err);
    if(/input nilai ditutup|Semester terkunci/.test(err)){
      try{D=await rpc({op:'get',cid:D.cid,sem:D.sem});dirty=false;tutup();tab='home';gambar()}catch(e){return bersihkan('Masuk kembali untuk memperbarui akses.')}
    }
    pesan(err,8500);
  }finally{loading=false;document.body.classList.remove('busy');pulih28.rekam()}
}
function pilih(q){
 if(!aman()){if($('Semester'))$('Semester').value=D.sem;if($('Kelas'))$('Kelas').value=D.cid;if($('Tahun pelajaran'))$('Tahun pelajaran').value=D.lihatTP||kelas()?.[1]||'';return}
 slot='';sid='';if(!['leger','kelas','periode','lulus','tahun'].includes(tab)||q.op==='reset')tab='home';return muat(q);
}
function tahunKerja(y){
 if(!D.admin||loading)return;
 const opsi=D.kelas.filter(k=>k[1]===y),c=opsi.find(k=>k[2]===kelas()?.[2])||opsi[0];
 return pilih({op:'get',cid:c?.[0]||'',tahunKerja:y,tinjau:true});
}
function daftarPilihanKelas(c){
 const th=D.admin&&daftarKalender().length?pilihan('Tahun pelajaran',daftarKalender().map(t=>[t.nama,'TP '+t.nama+(t.nama===D.tahunAktif?' · Aktif':'')]),D.lihatTP||c?.[1],'tahunKerja(this.value)'):'';
 if(!c)return th;
 return th+pilihan('Kelas',D.kelas.filter(k=>!D.admin||k[1]===c[1]).map(k=>[k[0],k[2]+(D.admin?'':'   /   '+k[1])]),D.cid,"pilih({op:'get',cid:this.value})");
}
function ke(t){if(!aman())return;dirty=false;tab=t;gambar()}
function menu(){
 const input=buka();
 return ['home',...(D.admin?['tahun','periode','akun','kelas','siswa',...(D.sem==='2'&&kelas()?['lulus']:[]),'mapel','kop']:[]),
   ...(input&&(D.admin||D.mapel.some(m=>m[4]===D.me[0]))?['nilai']:[]),...(D.wali?(input?['catatan','cetak','leger']:['cetak','leger']):[])];
}
function statusSaatIni(){
 if(!kelas())return '';
 if(D.final)return 'Arsip kelas';
 if(D.periode&&!D.periode.buka[+D.sem-1])return 'Semester ditutup';
 if(kelas()[8+Number(D.sem)]!=='BUKA')return 'Kelas terkunci';
 return buka()?'Input terbuka':'Hanya cetak';
}
function gambar(){
  if(typeof queueMicrotask==='function')queueMicrotask(()=>pulih28.rekam());
  lepasDrafKop();
  const nav=menu(), c=kelas();
  if(!nav.includes(tab))tab='home';
  const mengajar=D.mapel.some(m=>m[4]===D.me[0]);
  const peran=D.admin?'Administrator':D.wali?(mengajar?'Wali kelas dan guru mapel':'Wali kelas'):mengajar?'Guru mapel':'Akun guru';
  const identitas='<div class="row pengguna"><div class="avatar">'+esc(D.me[1].slice(0,1))+'</div><div><b>'+
    esc(D.me[1])+'</b><small>'+esc(peran)+'</small></div><button class="logout" onclick="keluarApp()">'+ikon('keluar')+' Keluar</button></div>';
  $('app').innerHTML='<header><div class="bar">'+merek()+identitas+'</div></header>'+
    (D.demo?'<div class="demo"><b>MODE UJI</b> &nbsp; Gunakan data rekaan saja. Data akademik bersifat sementara.</div>':'')+
 '<div class="wrap"><div class="bar"><div class="row">'+(c?daftarPilihanKelas(c)+pilihan('Semester',[['1','1 · Ganjil'],['2','2 · Genap']].filter(x=>!D.opsi||D.opsi.includes(x[0])),D.sem,'pilih({op:\'get\',sem:this.value})')+badge(statusSaatIni(),!buka()):daftarPilihanKelas(c)+badge(D.admin?'Belum ada kelas':'Tidak ada periode tersedia',true))+'</div><div class="row">'+btn('Muat ulang','pulih28.ulang()',true)+(D.demo&&D.admin?btn('Atur ulang simulasi',"if(confirm('Kembalikan data uji ke kondisi awal?'))pilih({op:'reset'})",true):'')+'</div></div>'+

    '<nav aria-label="Menu utama">'+nav.map(t=>'<button '+(tab===t?'class="active" aria-current="page"':'')+
    ' onclick="ke(\''+t+'\')">'+ikon(t)+title[t]+'</button>').join('')+'</nav><main id="main"></main></div>';
  pasangMenu(nav);
 if(!c&&!['tahun','kelas','akun','kop','periode'].includes(tab)){$('main').innerHTML=(D.admin&&D.adminRev==='awal'?'<div class="kabar bar"><span>Ubah password awal sebelum membuat akun guru.</span>'+btn('Ganti password','formAdmin()',true)+'</div>':'')+'<article><h2>Selamat datang</h2>'+(D.admin?(D.lihatTP?'Belum ada kelas untuk '+esc(D.lihatTP)+'.':'Tambahkan tahun pelajaran atau buat kelas untuk memulai.')+'<hr>'+btn('Tahun Pelajaran',"ke('tahun')",true)+' '+btn('Tambah kelas',"ke(\'kelas\')"):'Belum ada kelas yang dapat diakses. Semester atau input nilai mungkin ditutup. Hubungi admin untuk memeriksa penugasan.')+'</article>';return}
 const grupo23=['akun','siswa'].includes(tab)?'berkas':['cetak','leger'].includes(tab)?'cetak':'';
 if(grupo23&&!siap23(grupo23)){
   const area=$('main'),pilihanTab=tab;
   area.innerHTML='<article role="status">Menyiapkan '+esc(title[tab].toLowerCase())+'…</article>';
   muatModul23(grupo23).then(()=>{if(D&&area===$('main')&&tab===pilihanTab)gambar()}).catch(()=>{
     if(area===$('main'))area.innerHTML='<article>Modul belum termuat. '+btn('Coba lagi','gambar()',true)+'</article>';
   });
   return;
 }
 $('main').innerHTML=({home,tahun:tahunView,periode:periodeView,kop:kopView,akun:akunView,kelas:kelasView,lulus:lulusanView,mapel:mapelView,siswa:siswaView,nilai:nilaiView,catatan:catView,cetak:()=>cetakView(),leger:()=>legerView()})[tab]();
}

function keNilai(i){slot=D.mapel[i][1];ke('nilai')}
function home(){
  const c=kelas(), a=aktif(), total=a.length*D.mapel.length;
  const ids=new Set(a.map(s=>s[0]));
  const penuh=D.nilai.filter(n=>ids.has(n[3])&&n[4]!==''&&n[5]!=='');
  const pct=total?Math.floor(100*penuh.length/total):0;
  const stat=[['siswa','Siswa aktif',a.length],['mapel','Mata pelajaran',D.mapel.length],
    ['cek','Nilai lengkap',penuh.length+' / '+total],['catatan','Belum lengkap',total-penuh.length]];
  const pintas=!buka()?['cetak','leger',...(D.admin?['periode']:[])]:D.admin?['mapel','cetak','leger']:D.wali?['catatan','cetak','leger']:menu().filter(t=>t==='nilai');
  const banyak=new Map();for(const v of penuh)banyak.set(v[2],(banyak.get(v[2])||0)+1);
  const rincian=D.mapel.map((m,i)=>{
    const n=banyak.get(m[1])||0, persen=a.length?Math.floor(n*100/a.length):0;
    return ['<b>'+esc(m[2])+'</b>',...(D.admin?[esc(nama(m[4]))]:[]),esc(m[3]),n+' / '+a.length,
      '<div class="row"><div class="track"><div style="width:'+persen+'%"></div></div>'+persen+'%</div>',
      buka()&&(D.admin||m[4]===D.me[0]) ? btn('Isi nilai','keNilai('+i+')',true) : badge(persen===100?'Lengkap':'Belum lengkap',persen<100)];
  });
  return (D.admin&&D.adminRev==='awal'?'<div class="kabar bar"><span>Password awal Administrator masih digunakan.</span>'+btn('Ganti password','formAdmin()',true)+'</div>':'')+
    (!buka()?'<div class="kabar">Pengisian nilai dan catatan ditutup. Rapor dan leger tetap dapat dicetak.</div>':'')+
    '<section class="hero bar"><div><div class="label">TAHUN AJARAN '+esc(c[1])+' &nbsp; / &nbsp; '+(D.sem==='1'?'GANJIL':'GENAP')+'</div>'+
    '<h1>Selamat datang, '+esc(D.me[1])+'</h1><p>Kelas '+esc(c[2])+' &nbsp; · &nbsp; '+esc(c[3])+'</p><div class="row">'+
    pintas.map(t=>btn(({periode:'Atur semester',mapel:'Atur mapel',nilai:'Buka input nilai',catatan:'Tulis catatan',cetak:'Buka cetak',leger:'Buka leger'})[t],"ke('"+t+"')")).join('')+
    '</div></div><div class="kemajuan"><div class="lingkar" style="--p:'+pct+'%"><b>'+pct+'%</b></div>Kelengkapan nilai</div></section>'+
    '<div class="stats">'+stat.map(([i,n,v])=>'<div class="tile"><div class="row">'+ikon(i)+'<strong>'+n+'</strong></div><b>'+v+'</b></div>').join('')+'</div>'+
    '<article><div class="bar"><h2>Progres per mata pelajaran</h2>'+badge(D.mapel.length+' mapel')+'</div>'+
    '<p class="muted">Nilai lengkap jika pengetahuan dan keterampilan sudah terisi.</p>'+
    (rincian.length?table(['Mata pelajaran',...(D.admin?['Guru pengampu']:[]),'KKM','Lengkap','Progres',''],rincian):
    '<div class="empty">Belum ada penugasan untuk semester ini. Coba periksa semester lain.</div>')+'</article>';
}

document.addEventListener('input',e=>{if(['nilai','mapel','catatan'].includes(tab)&&e.target.closest('main')&&!['Mata pelajaran','Siswa'].includes(e.target.id))dirty=true});
window.addEventListener('beforeunload',e=>{pulih28.rekam();if((dirty||!$('popup').hidden)&&pulih28.waspada()){e.preventDefault();e.returnValue=''}});

// Formulir
(()=>{const s=document.createElement('style');s.textContent="\n.terbit17{border-top:1px solid #d8e3e9;padding-top:16px;margin-top:16px}\n.terbit17 h3{color:#143c56;margin:0 0 8px}\n.terbit17>div,.kontrol17{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,172px),1fr));gap:8px 14px}\n.periode .terbit17 label{font-size:13px;margin:0}\n.terbit17 p{margin:9px 0 0;padding:8px 10px;border-radius:7px;background:#eff8f5;color:#126453;overflow-wrap:anywhere;font-size:13px}\n.periode article,.periode label{min-width:0}\n.tujuan17{border-radius:8px;background:#f2f6f8;padding:14px}\n.tujuan17 div{margin-top:10px}.tujuan17 small{margin-top:7px}\n.daftar17 .scroll{max-height:36vh}.daftar17 th{position:sticky;top:0}\n@media(max-width:875px){.grid.periode{grid-template-columns:1fr}}\n.simpanBawah{border-top:1px solid #dfe9ec;padding-top:16px}\n.simpanBawah button{min-height:44px}\n@media(max-width:600px){.simpanBawah button{width:100%}}\n";document.head.appendChild(s)})();

'use strict';
const kepala=(t,b,ket)=>'<div class="bar"><h1>'+t+'</h1>'+b+'</div><p class="muted">'+ket+'</p>';
function akunView(){
 const baris=D.akun.map((r,i)=>{
   const a=isi(D.loginGuru||[],r[0]);
   return [esc(r[1])+'<small>'+esc(r[2])+'</small>',a?.[1]?esc(a[1]):badge('Belum diatur',true),
     r[3]==='WALI'?'Wali kelas':'Guru mapel',badge(r[4],r[4]!=='AKTIF'),btn('Edit akun',"bukaForm('akun',"+i+")",true)];
 });
 return kepala('Akun guru',aksiGuru(),'Buat username dan password setiap guru. Untuk akun hasil impor, pilih Edit akun. '+(D.demo?'Gunakan email rekaan berakhiran @example.invalid.':'Guru masuk dengan username dan password dari admin. Isi email sebagai identitas guru.'))+
   '<article><div class="bar"><div><b>Administrator</b><small>'+(D.adminRev==='awal'?'Password awal masih berlaku. Ganti sebelum penggunaan resmi.':'Untuk mengganti password admin, masukkan password saat ini.')+'</small></div>'+
   btn('Ganti password admin','formAdmin()',true)+'</div></article><article><div class="bar" style="margin-bottom:14px">'+badge(D.akun.length+' akun')+
   btn('Unduh templat guru',"unduhGuru('templat')",true)+'</div>'+table(['Nama dan email','Username','Peran','Status',''],baris)+'</article>';
}
function duaSandi(wajib){
 return '<label>Password baru'+input('passBaru','','password','maxlength="128" autocomplete="new-password" placeholder="'+(wajib?'Minimal 10 karakter':'Kosongkan jika tetap')+'"')+'</label>'+
  '<label>Ulangi password baru'+input('passUlang','','password','maxlength="128" autocomplete="new-password"')+'</label>';
}
function formAdmin(){
 popup('Ganti password admin','<label class="wide">Password Administrator saat ini'+input('passLama','','password','autocomplete="current-password"')+'</label>'+duaSandi(true)+
 '<small class="wide">Minimal 10 karakter. Setelah disimpan, masuk kembali dengan password baru.</small>','simpanAdmin()');
}
async function buatAkses(nama,rev,awal=false){
 const p=$('passBaru').value,ulangi=$('passUlang').value;
 if(!/^[a-z0-9][a-z0-9._-]{2,39}$/i.test(nama))throw Error('Username harus 3–40 karakter, tanpa spasi. Gunakan huruf, angka, titik, minus atau garis bawah.');
 if(p!==ulangi)throw Error('Kedua password baru belum sama.');
 if(!p&&rev&&!awal)return {nama,rev};
 if(p.trim().length<10||p.length>128||p.toLowerCase()===nama.toLowerCase()||p.toLowerCase()==='administrator')throw Error('Gunakan password minimal 10 karakter yang berbeda dari username dan password awal.');
 const salt=hexLogin(window.crypto.getRandomValues(new Uint8Array(16)));
 return {nama,rev,salt,hash:await kunciLogin(p,salt)};
}
let prosesAkun=false;
async function kirimAkses(aksi){
 if(loading||prosesAkun||!D.admin)return;
 const tombol=$('popup').querySelector('.actions button:last-child');
 prosesAkun=true;tombol.disabled=true;
 try{
   const q=await aksi();
   if(!tombol.isConnected)return;
   await muat(q,'Akun berhasil disimpan.');
 }catch(e){pesan(e.message||'Periksa akun.')}
 finally{prosesAkun=false;tombol.disabled=false}
}
function simpanAdmin(){
 return kirimAkses(async()=>{
   const p=$('passLama').value;
   if(!p||p===$('passBaru').value)throw Error('Isi password saat ini dan buat password baru yang berbeda.');
   const akses=await buatAkses('Administrator',D.adminRev,true);
   return {op:'sandiAdmin',akses,lama:await buktiLogin('Administrator',p)};
 });
}
function kotakTerbit(p,c,i,k){
 const x=p.terbit?.[i]?.[k]||{},id=k+i;
 return '<section class="terbit17"><h3>'+(k==='rapor'?'Rapor dan leger':'Biodata rapor')+'</h3><div>'+
   '<label>Tempat cetak'+input('lok'+id,x.tempat||'','text','maxlength="50" placeholder="'+esc(c[6]||'Kota atau desa')+'" oninput="dirty=true;lihatTerbit()"')+'</label>'+
   '<label>Tanggal cetak'+input('tgl'+id,x.tanggal||'','date','min="1000-01-01" max="9999-12-31" oninput="dirty=true;lihatTerbit()"')+'</label></div>'+
   '<p id="contoh'+id+'">'+esc(contohTerbit(c,i,x))+'</p></section>';
}
function contohTerbit(c,i,x){
 const t=x.tanggal?new Date(x.tanggal+'T00:00:00Z').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):c[7+i];
 return [x.tempat||c[6],t].filter(Boolean).join(', ')||'Tempat dan tanggal belum diisi';
}
function ambilTerbit(){
 return [0,1].map(i=>{
   const s={};
   for(const k of ['rapor','biodata']){
     const lokasi=$('lok'+k+i),tgl=$('tgl'+k+i);
     s[k]={tempat:(lokasi?.value||'').trim(),tanggal:tgl?.value||''};
   }
   return s;
 });
}
function untukPeriode(){
 return kelas()||(D.admin&&D.lihatTP?['',D.lihatTP,'','','','','','','']:null);
}
function lihatTerbit(){
 ambilTerbit().forEach((s,i)=>{for(const k of ['rapor','biodata'])$('contoh'+k+i).textContent=contohTerbit(untukPeriode(),i,s[k])});
}
function periodeView(){
 const c=untukPeriode();if(!c)return '<article>Tambahkan tahun pelajaran terlebih dahulu.</article>';
 const p=D.periode||{buka:[true,true],input:[true,true]},jml=D.kelas.filter(k=>k[1]===c[1]).length;
 return kepala('Semester dan cetak',badge(c[1]+' · '+jml+' kelas'),'Berlaku untuk semua kelas pada tahun pelajaran terpilih. Kosongkan isian untuk memakai data bawaan tiap kelas. '+(c[0]?'Contoh di bawah mengikuti kelas '+esc(c[2])+'.':'Pengaturan ini akan digunakan saat kelas ditambahkan.'))+
 '<div class="grid periode">'+['Ganjil','Genap'].map((s,i)=>
 '<article><div class="bar"><div><small>SEMESTER '+(i+1)+'</small><h2>'+s+'</h2></div><div id="ringkas'+i+'">'+statusPeriode(p.buka[i],p.input[i])+'</div></div>'+
 '<div class="kontrol17"><label>Akses semester '+s.toLowerCase()+pilihan('akses'+i,[['1','Buka semester'],['0','Tutup semester']],+p.buka[i],'ubahPeriode('+i+')')+'</label>'+
 '<label>Input nilai '+s.toLowerCase()+pilihan('input'+i,[['1','Buka input nilai'],['0','Tutup input nilai']],+p.input[i],'ubahPeriode('+i+')').replace('<select ',p.buka[i]?'<select ':'<select disabled ')+'</label></div>'+
 kotakTerbit(p,c,i,'rapor')+kotakTerbit(p,c,i,'biodata')+'</article>').join('')+
 '</div>'+
 '<article><h2>Ketentuan akses</h2><ul><li>Tutup input nilai untuk menghentikan perubahan nilai, catatan dan keputusan wali. Admin dan wali kelas tetap dapat mencetak rapor dan leger.</li>'+
 '<li>Tutup semester untuk menyembunyikannya dari guru dan wali kelas. Admin tetap dapat meninjau dan mencetak.</li>'+
 '<li>Kunci per kelas dan arsip akhir tahun tetap berlaku walaupun input dibuka kembali.</li></ul></article>'+
 '<div class="row actions simpanBawah">'+btn('Batalkan perubahan',"dirty=false;gambar()",true)+btn('Simpan pengaturan','simpanPeriode()')+'</div>';
}
function statusPeriode(b,i){return badge(!b?'Semester ditutup':i?'Input terbuka':'Hanya cetak',!b||!i)}
function ubahPeriode(i){
 dirty=true;
 if($('akses'+i).value==='0')$('input'+i).value='0';
 $('input'+i).disabled=$('akses'+i).value==='0';
 $('ringkas'+i).innerHTML=statusPeriode($('akses'+i).value==='1',$('input'+i).value==='1');
}
function simpanPeriode(){
 const ambil=n=>[0,1].map(i=>$(n+i).value==='1'),buka=ambil('akses'),input=ambil('input'),terbit=ambilTerbit();
 if(buka.some((v,i)=>!v&&input[i]))return pesan('Buka semester terlebih dahulu untuk mengaktifkan input.');
 for(const i of [0,1])for(const k of ['rapor','biodata']){
   const e=$('tgl'+k+i);if(e?.reportValidity&&!e.reportValidity())return;
 }
 const baris=buka.map((v,i)=>['Ganjil','Genap'][i]+' • '+(!v?'Semester ditutup':input[i]?'Input dibuka':'Hanya cetak')+
   '\nRapor dan leger — '+contohTerbit(untukPeriode(),i,terbit[i].rapor)+'\nBiodata — '+contohTerbit(untukPeriode(),i,terbit[i].biodata));
 if(!confirm('Terapkan ke semua kelas tahun '+untukPeriode()[1]+'?\n\n'+baris.join('\n\n')))return;
 return muat({op:'aturSemester',tahun:untukPeriode()[1],periode:{buka,input,terbit,rev:D.periode.rev}},'Pengaturan semester disimpan.');
}

title.lulus='Siswa lulus';
bentuk.lulus='M2 8l10-5 10 5-10 5L2 8z M6 11v6q6 5 12 0v-6 M22 8v8';
const tahunLanjut=y=>String(+y.slice(0,4)+1)+'/'+String(+y.slice(0,4)+2);
function kelasView(){
 const y=kelas()?.[1],genap=D.sem==='2',semua=D.kelas.map((r,i)=>({r,i})).filter(x=>x.r[1]===y);
 const baris=semua.map(({r,i})=>{
   const selesai=D.selesai?.includes(r[0]),t=selesai?'Arsip':r[9],u=selesai?'Arsip':r[10];
   return [esc(r[2])+'<small>'+esc(r[3])+'</small>',esc(nama(r[4])),badge(t,t!=='BUKA'),badge(u,u!=='BUKA'),
    '<div class="row">'+(selesai?btn('Lihat arsip','lihatArsip('+i+')',true):btn('Edit',"bukaForm('kelas',"+i+")",true)+
     (genap?btn('Naik kelas/Lulus','tinjauKelas('+i+')'):''))+'</div>'];
 });
 const tombol='<div class="row">'+(y?btn('Siapkan '+tahunLanjut(y),'siapkanTahun()',true):'')+btn('Tambah kelas',"bukaForm('kelas',-1)")+'</div>';
 return kepala('Kelas'+(D.lihatTP||y?' · '+esc(D.lihatTP||y):''),tombol,'Pilih tahun pelajaran di bagian atas. Tambah kelas untuk membuat rombel pada tahun mana pun.')+
 (y?'<div class="kabar bar"><span>'+(genap?'Periksa keputusan wali sebelum memproses. Kelas yang selesai menjadi arsip dan tetap bisa dicetak.':'Proses naik kelas dan kelulusan tersedia pada semester genap.')+'</span>'+
 (genap?btn('Daftar siswa lulus',"ke('lulus')",true):btn('Buka semester 2',"pilih({op:'get',sem:'2'})",true))+'</div>':'')+
 '<article>'+table(['Rombel dan jurusan','Wali kelas','Ganjil','Genap','Tindakan'],baris)+'</article>';
}
function siapkanTahun(){
 const tahun=kelas()[1],next=tahunLanjut(tahun);
 if(!confirm('Siapkan rombel '+next+' dari '+tahun+'?\n\nHanya rombel yang belum tersedia dan daftar mapelnya yang dibuat. Guru, siswa, nilai dan tanggal cetak tidak disalin.'))return;
 return muat({op:'siapkanTahun',tahun},'Rombel '+next+' siap. Pilih tahun pelajaran di bagian atas atau proses kelas asal.');
}
function lihatArsip(i){
 sid='';tab='cetak';return muat({op:'get',cid:D.kelas[i][0],sem:'2'});
}
function lulusanView(){
 if(!D.admin||D.sem!=='2'||!kelas())return '';
 const a=D.lulusan||[];
 return kepala('Daftar siswa lulus',badge(a.length+' lulusan'),'Semester 2 · Tahun pelajaran '+kelas()[1]+' · Semua rombel. Pilih tahun kelulusan di bagian atas untuk meninjau angkatan lain.')+
  '<article><div class="bar">'+input('cari','','search','placeholder="Cari nama, NISN atau kelas" style="max-width:340px" oninput="saring(this.value)"')+
  btn('Kembali ke kelas',"ke('kelas')",true)+'</div>'+table(['No.','Nama siswa','NISN','NIS','Kelas','Jurusan','Arsip'],a.map((r,i)=>[i+1,...r.slice(0,5).map(esc),btn('Buka rapor','cetakLulus('+i+')',true)]))+'</article>';
}
function cetakLulus(i){
 const x=D.lulusan[i];sid=x[6];tab='cetak';return muat({op:'get',cid:x[5],sem:'2'});
}
let tinjauan17=null;
function saranKelas(n){
 return n.replace(/^((?:KELAS\s+)?)(XII|XI|X|12|11|10)(?=$|[^A-Z0-9])/i,(m,a,b)=>a+({X:'XI',XI:'XII',XII:'XIII',10:'11',11:'12',12:'13'}[b.toUpperCase()]));
}
function tujuanKelas(a,jenis){
 const naik=jenis==='naik',asal=a.asal,usul=naik?saranKelas(asal[2]):asal[2];
 const nama=naik&&usul===asal[2]?'':usul;
 const opts=a.tujuan.filter(k=>!D.selesai?.includes(k[0])&&!k.slice(9,11).includes('KUNCI'));
 const cocok=opts.find(k=>k[2].toLowerCase()===nama.toLowerCase()&&k[3]===asal[3]);
 const opt=[...opts.map(k=>[k[0],k[2]+' · '+k[3]]),['','Buat rombel baru']];
 return '<section class="tujuan17"><label>'+(naik?'Tujuan naik kelas':'Tujuan mengulang')+
   pilihan(jenis,opt,cocok?.[0]||'',"ubahTujuan('"+jenis+"')")+'</label>'+
  '<div id="baru'+jenis+'" '+(cocok?'hidden':'')+'><label>Nama rombel baru'+input('nama'+jenis,nama,'text','maxlength="100" placeholder="Isi nama rombel"')+'</label><small>Jurusan '+esc(asal[3])+'</small></div></section>';
}
function ubahTujuan(k){$('baru'+k).hidden=!!$(k).value}
async function tinjauKelas(i){
 if(loading||!D.admin||D.sem!=='2')return;
 const c=D.kelas[i];loading=true;document.body.classList.add('busy');
 try{
   const a=await rpc({op:'tinjauAkhir',cid:c[0],tahun:c[1],sem:'2'});
   tinjauan17=a;
   const rows=a.rows,hitung=fn=>rows.filter(x=>fn(x[3])).length;
   const naik=hitung(t=>t==='Naik Kelas'),ulang=hitung(t=>t.startsWith('Tidak ')),lulus=hitung(t=>t==='Lulus'),kosong=hitung(t=>!t);
   const siap=rows.length>0&&!kosong;
   $('popup').innerHTML='<article><small>AKHIR TAHUN PELAJARAN '+esc(c[1])+'</small><h2>Naik kelas/Lulus · '+esc(c[2])+'</h2>'+
    '<div class="row">'+badge(naik+' naik kelas')+badge(ulang+' mengulang',!!ulang)+badge(lulus+' lulus')+badge(kosong+' belum diputuskan',!!kosong)+'</div>'+
    '<div class="daftar17">'+table(['Nama siswa','NISN','Keputusan wali'],rows.map(x=>[esc(x[1]),esc(x[2]),esc(x[3]||'Belum ditetapkan')]))+'</div>'+
    (!siap?'<p class="kabar">'+(kosong?'Lengkapi keputusan semua siswa di Catatan wali semester genap.':'Tidak ada siswa aktif di kelas ini.')+'</p>':
    ((naik||ulang?'<h3>Rombel tujuan · '+a.tahun+'</h3><div class="grid">'+(naik?tujuanKelas(a,'naik'):'')+(ulang?tujuanKelas(a,'ulang'):'')+'</div>':'')+
     '<p class="muted" style="margin-top:16px">Siswa yang tidak naik atau tidak lulus mengulang di tingkat yang sama. Biodata dan data orang tua disalin. Nilai, absensi dan catatan dimulai kosong. Siswa lulus masuk daftar lulusan '+c[1]+'.</p>'+
     '<p><b>Kelas asal akan dikunci sebagai arsip.</b> Rapor dan leger tetap bisa dicetak.</p>'))+
    '<div class="actions row">'+btn('Batal','tutup()',true)+btn('Proses naik kelas/Lulus','jalankanAkhir()',false,!siap)+'</div></article>';
   $('popup').hidden=false;$('popup').scrollTop=0;
 }catch(e){pesan(e.message||String(e),8000)}
 finally{loading=false;document.body.classList.remove('busy')}
}
function jalankanAkhir(){
 const a=tinjauan17;if(!a||loading)return;
 const daftar=[];
 const ambil=k=>{
   const el=$(k);if(!el)return null;
   const id=el.value,nama=id?a.tujuan.find(x=>x[0]===id)?.[2]:$('nama'+k).value.trim();
   if(!nama)throw Error('Lengkapi nama rombel tujuan.');
   daftar.push((k==='naik'?'Naik ke ':'Mengulang di ')+nama+' · '+a.tahun);
   return {id,nama};
 };
 try{
   const naik=ambil('naik'),ulang=ambil('ulang');
   const lulusan=a.rows.filter(x=>x[3]==='Lulus').length;
   if(lulusan)daftar.push(lulusan+' siswa lulus pada '+a.asal[1]);
   if(!confirm('Proses '+a.rows.length+' siswa '+a.asal[2]+'?\n\n'+daftar.join('\n')+'\n\nKelas asal menjadi arsip dan tidak dapat diubah.'))return;
   return muat({op:'prosesAkhir',cid:a.asal[0],sem:'2',tahun:a.asal[1],rev:a.rev,konfirmasi:true,naik,ulang},'Selesai. Lihat daftar lulusan atau pilih tahun '+a.tahun+' untuk memeriksa rombel tujuan.');
 }catch(e){pesan(e.message)}
}

function siswaView(){
 const terkunci=D.bolehIsi===false||kelas().slice(9,11).includes('KUNCI');
 const aksi='<div class="row">'+btn('Impor siswa','bukaImpor()',true,terkunci)+
   btn('Ekspor Excel',"unduhSiswa('xlsx')",true,!D.siswa.length)+btn('Ekspor CSV',"unduhSiswa('csv')",true,!D.siswa.length)+
   btn('Tambah siswa',"bukaForm('siswa',-1)",false,terkunci)+'</div>';
 return kepala('Daftar siswa',aksi,'Ekspor mencakup seluruh siswa kelas terpilih beserta biodata orang tua dan wali.')+
   '<article><div class="bar"><div class="row">'+badge(kelas()[2]+' · '+D.siswa.length+' siswa')+
   btn('Unduh templat Excel',"unduhSiswa('templat')",true)+'</div>'+
   input('cari','','search','style="max-width:360px" placeholder="Cari nama atau NISN" oninput="saring(this.value)"')+'</div>'+
   (D.final?'<p class="muted">Ini arsip kelas. Biodata dan nilai tahun ini tetap tersedia.</p>':terkunci?'<p class="muted">Buka input nilai untuk semester terpilih dan lepas kunci kelas sebelum mengubah data.</p>':'')+
   table(['Nama lengkap','NISN','NIS','Status',''],D.siswa.map((r,i)=>[esc(r[2]),esc(r[3]),esc(r[4]),badge(r[26],r[26]!=='AKTIF'),
   btn('Edit',"bukaForm('siswa',"+i+")",true,terkunci)]))+'</article>';
}
function saring(v){document.querySelectorAll('tbody tr').forEach(tr=>tr.hidden=!tr.textContent.toLowerCase().includes(v.toLowerCase()))}
const namaSiswa=['Nama lengkap','NISN (10 digit)','NIS','Tempat, tanggal lahir','Jenis kelamin','Agama','Status dalam keluarga','Anak ke','Alamat siswa','Telepon','Sekolah asal','Masuk di kelas','Tanggal diterima','Nama ayah','Nama ibu','Alamat orang tua','Telepon orang tua','Pekerjaan ayah','Pekerjaan ibu','Nama wali','Alamat wali','Telepon wali','Pekerjaan wali','Penanda tangan rapor','Status'];
const guru=(w=false)=>[['','Belum ditugaskan'],...D.akun.filter(a=>a[4]==='AKTIF'&&(!w||a[3]==='WALI')).map(a=>[a[0],a[1]])];
function popup(t,s,fn){$('popup').hidden=false;$('popup').innerHTML='<article><h2>'+t+'</h2><div class="grid">'+s+'</div><div class="row actions">'+btn('Batal','tutup()',true)+btn('Simpan',fn)+'</div></article>'}
function tutup(){tinjauan17=null;if(typeof batalImpor==='function')batalImpor();$('popup').hidden=true;$('popup').innerHTML=''}
function bukaForm(t,i){
 const r=D[t][i]||[],p=singkat(['AKTIF','NONAKTIF']),k=singkat(['BUKA','KUNCI']);
 let s='';
 if(t==='akun')s=field(1,'Nama guru',r[1])+field(2,'Email Google',r[2])+field(3,'Peran',r[3],[['GURU','Guru mapel'],['WALI','Wali kelas']])+field(4,'Status',r[4],p);
 if(t==='akun'){
   const a=isi(D.loginGuru||[],r[0]);
   s+='<h3 class="wide">Akses login</h3><label class="wide">Username'+input('userGuru',a?.[1]||'','text','maxlength="40" autocomplete="off" autocapitalize="none" placeholder="Contoh guru.ipa"')+'</label>'+duaSandi(!a?.[1])+
     '<small class="wide">Tentukan tugas wali di menu Kelas dan pengampu di Mata pelajaran. Seorang wali juga dapat mengajar.</small>';
 }
 if(t==='kelas')s=['Tahun pelajaran','Nama rombel','Jurusan','Wali kelas','Kepala sekolah','Tempat bawaan kelas','Tanggal bawaan ganjil','Tanggal bawaan genap','Semester ganjil','Semester genap'].map((n,j)=>field(j+1,n,r[j+1]??([D.lihatTP||kelas()?.[1]||D.tahunAktif||'2026/2027','','Teknik Komputer dan Jaringan','','','Mulya Jaya'][j]||''),j===3?guru(true):j>=8?k:null)).join('');
 if(t==='kelas')s+='<small class="wide">Atur tempat dan tanggal rapor serta biodata di menu Semester. Isian bawaan kelas hanya dipakai untuk bagian yang masih kosong.</small>';
 if(t==='siswa')s=namaSiswa.map((n,j)=>field(j+2,n,r[j+2],j===24?p:null)).join('');
 popup((i<0?'Tambah ':'Edit ')+title[t].toLowerCase(),s,"simpanForm('"+t+"',"+i+")");
 if(i>=0&&t==='akun')$('f2').disabled=true;if(i>=0&&t==='kelas')$('f1').disabled=true;
}
function simpanForm(t,i){
 const old=D[t][i]||[],r=[old[0]||''];
 if(t==='siswa')r.push(D.cid);
 for(let j=r.length;j<({siswa:27,kelas:11,akun:5})[t];j++)r.push(g(j));
 r.push(old[r.length]||'');
 if(t==='akun'){
   const a=isi(D.loginGuru||[],r[0]);
   return kirimAkses(async()=>({op:t,r,akses:await buatAkses($('userGuru').value.trim(),a?.[2]||'')}));
 }
 muat({op:t,r},'Perubahan disimpan.');
}

// Input nilai dan catatan wali per kelas serta semester.
function gantiMapelNilai(el){if(aman()){slot=el.value;dirty=false;gambar()}else el.value=slot}
function barisNilai(s){return D.nilai.find(v=>v[2]===slot&&v[3]===s[0])||[D.cid,D.sem,slot,s[0],'','','']}
function nilaiView(){
 const a=D.mapel.filter(m=>D.admin||m[4]===D.me[0]),ps=aktif();
 if(!a.some(m=>m[1]===slot))slot=a[0]?.[1];
 if(!slot)return '<article>Belum ada mapel yang ditugaskan.</article>';
 return kepala('Nilai mata pelajaran','','Nilai 0–100. Kosong berarti belum dinilai. Nilai akhir adalah rata-rata kedua komponen.')+'<article><div class="bar">'+pilihan('Mata pelajaran',a.map(m=>[m[1],m[2]]),slot,"gantiMapelNilai(this)")+badge('KKM '+a.find(m=>m[1]===slot)[3])+'</div>'+table(['No.','Nama siswa','Pengetahuan','Keterampilan','Nilai akhir'],ps.map((s,i)=>{
 const r=barisNilai(s),attr='min="0" max="100" step="0.01" oninput="rata('+i+')" '+(buka()?'':'disabled');
 return [i+1,esc(s[2])+'<small>'+esc(s[3])+'</small>',input('p'+i,r[4],'number',attr),input('k'+i,r[5],'number',attr),'<b id="a'+i+'">'+mean(r[4],r[5])+'</b>']
 }))+'<div class="row actions simpanBawah">'+btn('Simpan nilai','simpanNilai()',false,!buka()||!ps.length)+'</div></article>'
}
function mean(p,k){return p===''||k===''?'—':String(Math.round((+p+ +k)*500)/1000).replace('.',',')}
function rata(i){$('a'+i).textContent=mean($('p'+i).value,$('k'+i).value)}
function simpanNilai(){
 const r=[];for(const [i,s] of aktif().entries()){
 const old=barisNilai(s),p=$('p'+i),k=$('k'+i);if(!p.reportValidity()||!k.reportValidity())return;
 if(p.value!==old[4]||k.value!==old[5])r.push([D.cid,D.sem,slot,s[0],p.value,k.value,old[6]]);
 }if(!r.length)return pesan('Belum ada nilai yang berubah.');
 muat({op:'nilai',slot,versiMapel:D.mapel.find(m=>m[1]===slot)[5],r},'Nilai disimpan.');
}
function catView(){
 const a=aktif();if(!a.length)return '<article>Belum ada siswa aktif.</article>';
 if(!isi(a,sid))sid=a[0][0];const r=D.cat.find(x=>x[2]===sid)||[];
 let s=kepala('Catatan wali kelas','','Pilih siswa lalu lengkapi catatan semester ini.')+'<article>'+pilihan('Siswa',a.map(x=>[x[0],x[2]]),sid,"if(aman()){sid=this.value;dirty=false;gambar()}else this.value=sid")+'<hr><fieldset style="border:0;padding:0;min-width:0" '+(buka()?'':'disabled')+'>';
 if(D.sem==='2')s+=pilihanKeputusan(r[33]);
 s+='<div class="grid">';
 ['Catatan akademik','Integritas','Religius','Nasionalis','Mandiri','Gotong royong','Catatan perkembangan karakter'].forEach((n,i)=>s+='<label class="'+(i===0?'wide':'')+'">'+n+'<textarea id="f'+(i+3)+'" maxlength="300">'+esc(r[i+3])+'</textarea></label>');
 s+='<h3 class="wide">Ketidakhadiran</h3>';
 ['Sakit','Izin','Tanpa keterangan'].forEach((n,i)=>s+=field(i+10,n,r[i+10]));
 s+='<h3 class="wide">Ekstrakurikuler</h3>';
 for(let i=0;i<4;i++)s+='<div class="grid wide">'+field(13+2*i,'Kegiatan '+(i+1),r[13+2*i]??['PRAMUKA','PASKIBRA','MUSIK','BOLA VOLI'][i])+field(14+2*i,'Keterangan',r[14+2*i])+'</div>';
 s+='<h3 class="wide">Praktik kerja lapangan</h3>';
 for(let j=0;j<3;j++)s+='<div class="grid wide">'+['Mitra DU / DI','Lokasi','Lama (bulan)','Keterangan'].map((n,i)=>field(21+j*4+i,n,r[21+j*4+i])).join('')+'</div>';
 return s+'</div></fieldset><div class="row actions simpanBawah">'+btn('Simpan catatan','simpanCat()',false,!buka())+'</div></article>'
}
function simpanCat(){const r=[D.cid,D.sem,sid];for(let i=3;i<34;i++)r.push($('f'+i)?g(i):'');r.push(D.cat.find(n=>n[2]===sid)?.[34]||'');muat({op:'catatan',r},'Catatan disimpan.')}

// TahunPelajaran
(()=>{const s=document.createElement('style');s.textContent="\n@media(min-width:851px){\n#app nav{flex-wrap:wrap;overflow:visible;row-gap:0}\n#app nav button{padding:12px 10px}\n#app nav .active{background:#e7f5f0;border-radius:7px 7px 0 0}\n}\n@supports not (aspect-ratio:1){\n#app nav button .ikon{margin-right:5px}\n.tpList .aksiTP button+button{margin-left:6px}\n#app .row>select{margin-right:6px}\n#app .bar .row button+button{margin-left:6px}\n}\n\n.tpAktif{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;background:#12344b;padding:20px 24px;color:white;border-radius:14px;margin:18px 0}\n.tpAktif small{color:#94efd5;letter-spacing:1.5px;font-size:11px;font-weight:bold}\n.tpAktif strong{display:block;font-size:27px;letter-spacing:.4px}\n.tpAktif p{color:#dceaf0;margin:0;font-size:13px}\n.tpAktif button{color:#073d38;background:#8aebcf}\n.tpList .scroll{margin-bottom:6px}\n.tpList td:first-child b{font-size:16px;letter-spacing:.2px}\n.tpList td .row{gap:7px}\n.tpList .terpilih{background:#effaf6}\n.tpList .aksiTP{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:7px}\n.tpList .aksiTP button{padding:8px 12px}\n.tpList th:last-child{text-align:right}\n.tpList p,.tpKet{color:#526d7d;font-size:13px;margin:12px 0 0}\n.tpList .statusTP{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;font-weight:bold;color:#17574d;background:#d2f2e6;font-size:12px;border-radius:20px}\n.tpList .statusTP:before{content:\"\";width:7px;height:7px;border-radius:50%;background:#00705b}\n.tpList tr:last-child td{border:0}\n.tpBox{max-width:480px!important}\n.tpBox .tahunInput{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:end}\n.tpBox .tahunInput input{font-size:18px;font-weight:600}\n.tpBox input[readonly]{background:#f3f6f8;color:#456579}\n.tpBox .tahunInput>span{font-size:19px;padding-bottom:11px}\n.tpBox .peringatanTP{padding:13px 15px;border-left:3px solid #ddb04a;background:#fffaea;margin-top:14px;color:#704e0e;border-radius:5px;font-size:13px}\n.tpBox .galatTP:not(:empty){font-size:13px;color:#922d20;padding-top:12px}\n.tpBox .infoBaru{border-left-color:#008268;background:#ebf8f5;color:#194f47}\n@media(max-width:950px){\n.tpList table,.tpList tbody,.tpList tr{display:block}\n.tpList thead{display:none}\n.tpList tr{padding:10px 9px;border:1px solid #dce7e7;margin-bottom:12px;border-radius:10px}\n.tpList td,.tpList tr:last-child td{display:flex;align-items:center;justify-content:space-between;white-space:normal;border:none;padding:5px}\n.tpList td:nth-child(2):before{content:\"Kelas\"}\n.tpList td:nth-child(3):before{content:\"Siswa terdaftar\"}\n.tpList td:nth-child(4):before{content:\"Lulusan\"}\n.tpList td:nth-child(5):before{content:\"Status\"}\n.tpList .aksiTP{justify-content:flex-start}\n.tpAktif{padding:17px}\n}\n";document.head.appendChild(s)})();

'use strict';
title.tahun='Tahun Pelajaran';
bentuk.tahun='M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5 M8 15l3 3 5-5';
function daftarKalender(){
 if(D.daftarTP)return D.daftarTP;
 return [...new Set(D.kelas.map(k=>k[1]))].sort().reverse().map(nama=>({nama,kelas:D.kelas.filter(k=>k[1]===nama).length,siswa:0,lulus:0,arsip:0}));
}
function tahunView(){
 if(!D.admin)return '';
 const arr=daftarKalender(),aktif=D.tahunAktif,lihat=D.lihatTP||kelas()?.[1],idx=arr.findIndex(a=>a.nama===aktif);
 const rows=arr.map((a,i)=>{
   const saatIni=a.nama===aktif;
   const status=saatIni?'<span class="statusTP">Aktif</span>':a.kelas&&a.kelas===a.arsip?badge('Arsip'):!a.kelas?badge('Belum ada kelas',true):'<span class="muted">Tidak aktif</span>';
   const link=btn('Kelola kelas','kelasTahun('+i+')',true);
   const aksi=btn('Edit','formTahun('+i+')',true)+(saatIni?'':btn('Jadikan aktif','pilihAktif('+i+')'));
   return '<tr'+(saatIni?' class="terpilih"':'')+'><td><b>'+esc(a.nama)+'</b>'+(a.nama===lihat?'<small>Sedang dilihat</small>':'')+'</td>'+
    '<td>'+a.kelas+'</td><td>'+a.siswa+'</td><td>'+a.lulus+'</td><td>'+status+'</td><td><div class="aksiTP">'+link+aksi+'</div></td></tr>';
 }).join('');
 return kepala('Tahun Pelajaran',btn('+ Tambah tahun pelajaran','formTahun(-1)'),'Tentukan tahun yang dibuka saat masuk. Gunakan pilihan TP di atas untuk meninjau tahun lain.')+
 '<section class="tpAktif"><div><small>TAHUN PELAJARAN AKTIF</small><strong>'+esc(aktif||'Belum ditentukan')+'</strong>'+
 '<p>'+(idx<0?'Tambahkan tahun pelajaran untuk memulai.':arr[idx].kelas?'Guru dan wali masuk sesuai penugasan dan izin semester.':'Tambahkan kelas dan atur penugasan untuk tahun ini.')+'</p></div>'+
 (idx<0?'':btn('Kelola kelas aktif','kelasTahun('+idx+')'))+'</section>'+
 '<article class="tpList"><div class="bar"><h2>Daftar tahun pelajaran</h2>'+badge(arr.length+' tahun')+'</div>'+
 (rows?'<div class="scroll"><table><thead><tr><th>Tahun pelajaran</th><th>Kelas</th><th>Siswa terdaftar</th><th>Lulusan</th><th>Status</th><th>Tindakan</th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<div class="empty">Belum ada tahun pelajaran.</div>')+
 '<p>Jumlah siswa mencakup pendaftaran aktif pada tahun itu, termasuk yang sudah lulus. Mengganti tahun aktif tidak memindahkan siswa atau menutup input nilai.</p>'+
 '<p>Gunakan menu Semester untuk mengatur akses. Proses kenaikan dan kelulusan tetap tersedia di Kelas pada semester genap.</p></article>';
}
function kelasTahun(i){
 const y=daftarKalender()[i]?.nama;if(!D.admin||!y||loading)return;
 if(D.lihatTP===y)return ke('kelas');
 tab='kelas';return tahunKerja(y);
}
function kotakTahun(judul,isi,aksi,teks){
 $('popup').innerHTML='<article role="dialog" aria-modal="true" aria-labelledby="judulTP" class="tpBox"><h2 id="judulTP">'+judul+'</h2>'+isi+
  '<div class="galatTP" role="alert" id="galatTP"></div><div class="row actions">'+btn('Batal','tutup()',true)+btn(teks,aksi)+'</div></article>';
 $('popup').hidden=false;$('popup').scrollTop=0;
}
function formTahun(i){
 if(!D.admin||loading)return;
 const arr=daftarKalender(),lama=arr[i],awal=lama?Number(lama.nama.slice(0,4)):arr.length?Number(arr[0].nama.slice(0,4))+1:new Date().getFullYear();
 kotakTahun(lama?'Edit tahun pelajaran':'Tambah tahun pelajaran',
   '<div class="tahunInput"><label>Tahun awal'+input('tpAwal',awal,'text','inputmode="numeric" maxlength="4" autocomplete="off" oninput="perbaruiAkhirTP()"')+'</label><span>/</span>'+
   '<label>Tahun akhir'+input('tpAkhir',awal+1,'text','readonly')+'</label></div>'+
   '<p class="tpKet">Masukkan empat angka. Tahun akhir terisi otomatis.</p>'+
   (lama?'<div class="peringatanTP">Koreksi '+esc(lama.nama)+' berlaku untuk '+lama.kelas+' kelas, '+lama.siswa+' pendaftaran dan '+lama.lulus+' lulusan. Nilai, arsip, serta pengaturan semester tetap terhubung. Untuk angkatan baru gunakan Tambah tahun pelajaran.</div>':
   '<div class="peringatanTP infoBaru">Tahun baru dimulai tanpa kelas. Pilih Kelola kelas setelah menyimpan.'+(arr.length?' Tahun aktif tetap sama.':' Tahun ini otomatis aktif.')+'</div>'),
   'simpanTP('+i+')',lama?'Simpan perubahan':'Simpan tahun');
 $('tpAwal').focus();$('tpAwal').select();
}
function perbaruiAkhirTP(){
 const n=$('tpAwal').value.trim();
 $('tpAkhir').value=/^[1-9]\d{3}$/.test(n)&&+n<9999?String(+n+1):'';
 $('galatTP').textContent='';
}
async function kirimTP(q,msg){
 if(!D.admin||loading)return;
 const tombol=$('popup').querySelectorAll('button');tombol.forEach(b=>b.disabled=true);
 try{await muat({...q,revTP:D.revTP},msg)}
 finally{tombol.forEach(b=>b.disabled=false)}
}
function simpanTP(i){
 if(!D.admin||loading)return;
 const arr=daftarKalender(),lama=arr[i],input=$('tpAwal'),awal=input.value.trim();
 const galat=x=>{$('galatTP').textContent=x;input.focus()};
 if(!/^[1-9]\d{3}$/.test(awal)||+awal>=9999)return galat('Gunakan empat angka untuk tahun awal, misalnya 2026.');
 const namaTP=awal+'/'+(+awal+1);
 if(lama?.nama===namaTP)return galat('Nama tahun belum berubah.');
 if(arr.some(t=>t.nama===namaTP))return galat('Tahun '+namaTP+' sudah terdaftar.');
 if(lama&&!confirm('Koreksi '+lama.nama+' menjadi '+namaTP+' pada seluruh data terkait? Nilai, kelas dan riwayat tetap tersimpan.'))return;
 return kirimTP({op:lama?'editTP':'tambahTP',namaTP,asalTP:lama?.nama||''},'Tahun pelajaran '+namaTP+' disimpan.');
}
function pilihAktif(i){
 const a=daftarKalender()[i];if(!D.admin||loading||!a||a.nama===D.tahunAktif)return;
 kotakTahun('Aktifkan '+esc(a.nama)+'?',
  '<p>Tahun ini akan menjadi pilihan awal saat masuk. Pengguna tetap dapat membuka kelas lain sesuai izin.</p>'+
  '<div class="peringatanTP'+(a.kelas?' infoBaru':'')+'">'+(a.kelas?'Tersedia '+a.kelas+' kelas.':'Tahun ini belum memiliki kelas. Tambahkan kelas dan penugasan setelah aktivasi.')+
  ' Pengaturan semester, data siswa, dan arsip tetap tersimpan.</div>',
  'aktifkanTP('+i+')','Jadikan aktif');
}
function aktifkanTP(i){
 const namaTP=daftarKalender()[i].nama;
 return kirimTP({op:'aktifTP',namaTP},'Tahun pelajaran aktif sekarang '+namaTP+'.');
}

// Mapel

'use strict';
let draf=[],arsip=[];
const grupMapel=[['A','A · Nasional'],['B','B · Kewilayahan'],['C1','C1 · Dasar bidang'],['C2','C2 · Dasar program'],['C3','C3 · Kompetensi']];
function mapelView(){
 draf=D.mapel.map(m=>m.slice());arsip=D.arsip.map(m=>m.slice());
 return kepala('Mata pelajaran rapor',badge(kelas()[2]+' · '+(D.sem==='1'?'Ganjil':'Genap')),'Atur daftar untuk kelas dan semester yang dipilih. Urutan di sini menjadi urutan pada rapor.')+
 '<article class="subject"><div class="bar"><div class="row"><label for="jumlah">Jumlah mapel</label>'+input('jumlah',draf.length,'number','min="1" step="1" style="width:88px" '+(buka()?'':'disabled'))+btn('Terapkan jumlah','ubahJumlah()',true,!buka())+btn('+ Tambah mapel','tambahMapel()',true,!buka())+'</div>'+btn('Simpan mapel','simpanMapel()',false,!buka())+'</div>'+
 '<p class="muted helper">'+(buka()?'Gunakan panah untuk memindahkan mapel. Mapel yang diarsipkan tidak dicetak atau dihitung. Nilai lama tetap tersimpan.':'Semester ini terkunci. Buka kuncinya dari menu Kelas untuk mengedit daftar.')+'</p><div id="editorMapel">'+tabelMapel()+'</div></article>';
}
function tabelMapel(){
 const lock=!buka(),dis=lock?'disabled':'',guruAktif=guru();
 const daftar=table(['No.','Kelompok','Nama mata pelajaran','KKM','Guru pengampu','Urutan dan status'],draf.map((m,i)=>{
 const adanilai=D.dinilai.includes(m[1]);
 const pilihanGuru=guruAktif.some(g=>g[0]===m[4])?guruAktif:gurunya(m);
 return [i+1,pilihan('gr'+i,grupMapel,m[7]),input('m'+i,m[2],'text','maxlength="100" placeholder="Nama mata pelajaran" aria-label="Nama mapel '+(i+1)+'" '+dis)+(adanilai?'<small>Sudah ada nilai</small>':''),input('k'+i,Number(m[3])||m[3],'number','min="0" max="100" aria-label="KKM '+(i+1)+'" '+dis),pilihan('p'+i,pilihanGuru,m[4]),
 btn('↑','pindah('+i+',-1)',true,lock||i===0)+' '+btn('↓','pindah('+i+',1)',true,lock||i===draf.length-1)+' '+btn(m[1]?'Arsipkan':'Hapus','lepaskan('+i+')',true,lock||draf.length===1)];
 }));
 return '<div class="bar"><strong>'+draf.length+' mapel di rapor</strong><small>'+arsip.length+' di arsip</small></div><fieldset '+dis+'>'+daftar+'</fieldset>'+
 (arsip.length?'<hr><h3>Arsip mata pelajaran</h3>'+table(['Mata pelajaran','Kelompok','Nilai tersimpan',''],arsip.map((m,i)=>[esc(m[2]),esc(m[7]),D.dinilai.includes(m[1])?'Ada':'Belum ada',btn('Pulihkan','pulihkan('+i+')',true,lock)])):'')+
 '<div class="bar">'+btn('Batalkan perubahan','ke(\'mapel\')',true)+btn('Simpan daftar rapor','simpanMapel()',false,lock)+'</div>';
}
function gurunya(m){return guru().concat([[m[4],nama(m[4])+' (nonaktif)']])}
function bacaMapel(){
 draf.forEach((m,i)=>{m[2]=$('m'+i).value.trim();m[3]=$('k'+i).value;m[4]=$('p'+i).value;m[7]=$('gr'+i).value;});
}
function perbaruiEditor(fokus){
 dirty=true;$('jumlah').value=draf.length;$('editorMapel').innerHTML=tabelMapel();
 if(fokus!=null&&$('m'+fokus))$('m'+fokus).focus();
}
function baruMapel(){return [D.cid,'','','75','','',D.sem,draf.length?draf[draf.length-1][7]:'A','','TAMPIL']}
function tambahMapel(){bacaMapel();draf.push(baruMapel());perbaruiEditor(draf.length-1)}
function ubahJumlah(){
 const n=Number($('jumlah').value);if(!Number.isSafeInteger(n)||n<1)return pesan('Jumlah mapel minimal satu dan harus bilangan bulat.');
 bacaMapel();const lawas=draf.length;
 if(n===lawas)return pesan('Jumlah mapel sudah sesuai.');
 if(n<lawas){
   const sisa=draf.slice(n);
   if(!confirm('Keluarkan '+sisa.length+' baris terakhir dari rapor? Mapel tersimpan masuk arsip. Baris baru yang belum disimpan akan dilepas.')){$('jumlah').value=lawas;return}
   arsip.push(...sisa.filter(m=>m[1]).map(m=>D.mapel.concat(D.arsip).find(x=>x[1]===m[1]).slice()));draf.length=n;
 }else{
   if(n-lawas>300)return pesan('Tambahkan maksimal 300 baris sekali proses.');
   while(draf.length<n)draf.push(baruMapel());
 }
 perbaruiEditor(n>lawas?lawas:null)
}
function pindah(i,arah){bacaMapel();const j=i+arah;if(j<0||j>=draf.length)return;[draf[i],draf[j]]=[draf[j],draf[i]];perbaruiEditor(j)}
function lepaskan(i){bacaMapel();if(draf.length<=1)return pesan('Sisakan minimal satu mapel.');const m=draf.splice(i,1)[0];if(m[1])arsip.push(D.mapel.concat(D.arsip).find(x=>x[1]===m[1]).slice());perbaruiEditor()}
function pulihkan(i){bacaMapel();const m=arsip.splice(i,1)[0];draf.push(m);perbaruiEditor(draf.length-1)}
function simpanMapel(){
 bacaMapel();if(Number($('jumlah').value)!==draf.length)return pesan('Klik Terapkan jumlah sebelum menyimpan.');
 const semua=D.mapel.concat(D.arsip),unik=new Set(),diubah=[];
 for(let i=0;i<draf.length;i++){
   const m=draf[i],n=m[2].replace(/\s+/g,' ').toLowerCase();
   if(!n||unik.has(n)){$('m'+i).focus();return pesan(n?'Nama mapel sudah dipakai.':'Isi nama mata pelajaran pada baris '+(i+1)+'.')}
   unik.add(n);
   if(m[3]===''||!$('k'+i).reportValidity()){$('k'+i).focus();return pesan('Masukkan KKM antara 0 dan 100.')}
   const lama=semua.find(a=>a[1]===m[1]);
   if(lama&&lama[2]!==m[2]&&D.dinilai.includes(m[1]))diubah.push(lama[2]+' → '+m[2]);
 }
 if(diubah.length&&!confirm('Nilai yang sudah ada tetap mengikuti nama baru. Untuk mengganti pelajaran dengan pelajaran lain, arsipkan lalu tambah mapel. Lanjutkan perubahan nama?\n'+diubah.join('\n')))return;
 const r=draf.map(m=>m.slice(0,9).concat('TAMPIL')).concat(arsip.map(m=>m.slice(0,9).concat('ARSIP')));
 muat({op:'mapel',r,konfirmasi:diubah.length>0},draf.length+' mata pelajaran tersimpan untuk rapor semester '+(D.sem==='1'?'ganjil.':'genap.'));
}

// PengaturanKop
(()=>{const s=document.createElement('style');s.textContent="\n#app nav button{padding-inline:10px}\n.kopGrid{display:grid;grid-template-columns:1.07fr 1fr;gap:18px;align-items:start}\n.kopGrid article{margin:0;min-width:0}\n.kopGrid h2{margin:0}.kopGrid h3{font-size:15px;margin:0}\n.kopGrid p{margin:7px 0 16px;color:#536e81;font-size:13px}\n.kopGrid label{margin:13px 0}\n.kopGrid input{font-weight:400}\n.kopGrid .miniKop{border:1px solid #d1dfe5;border-left:4px solid #087568;background:#f6fafb;padding:16px;border-radius:8px;margin-top:20px}\n.miniKop b,.miniKop span{display:block;overflow-wrap:anywhere}\n.miniKop b{font-size:16px;line-height:1.35;margin:7px 0 5px}\n.kopGrid .ket{background:#fff4df;color:#795012;padding:10px 13px;border-radius:8px;line-height:1.6}\n.ttdArea{padding:13px 0 3px;border-top:1px solid #e1eaef}\n.ttdArea strong{overflow-wrap:anywhere}\n.ttdArea input[type=file]{width:100%;font-size:13px;border:0;padding:0}\n.ttdArea input::file-selector-button{padding:9px 13px;background:#e5f3ef;color:#006454;border:0;border-radius:8px;font-weight:bold;cursor:pointer;margin-right:10px}\n.ttdBox{border:1px dashed #b9cdd6;background:#fcfdfd;display:flex;justify-content:center;align-items:center;height:88px;border-radius:10px;margin:11px 0 8px}\n.ttdBox img{max-width:96%;max-height:78px;object-fit:contain}\n.ttdArea button{padding:7px 11px;font-size:12px}\n.ttdArea .hapus{color:#9a4130;background:#fdf1ee}\n.kopAction{padding:16px 20px;position:sticky;bottom:10px;z-index:3;box-shadow:0 5px 25px #16304814}\n.opsiTtd{display:flex;gap:14px 26px;align-items:center;flex-wrap:wrap;margin-bottom:12px}\n.opsiTtd label{display:flex;align-items:center;gap:8px;cursor:pointer}\n.opsiTtd input{margin:0;width:18px;height:18px;accent-color:#006e62}\n@media(max-width:850px){.kopGrid{grid-template-columns:1fr}.kopAction{position:static}}\n";document.head.appendChild(s)})();

'use strict';
title.kop='Pengaturan KOP';
bentuk.kop='M4 3h16v18H4z M7 7h10 M7 11h6 M8 18l2-3 2 2 3-3 2 2';
let drafKop=null;
function lepasDrafKop(){drafKop=null}
function kopAwal(c){
  return {sekolah:"SMK DARUL MA'RIFAT",alamat:'Desa Mulya Jaya ,',lanjutan:'Kecamatan Lalan',
    kepala:c?.[5]||'',nuptkKepala:'',nuptkWali:'',kepalaPng:'',waliPng:'',wali:'',waliId:'',revisi:''};
}
function panelTtd(t,k){
  const ks=t==='kepala',judul=ks?'Kepala sekolah':'Wali kelas';
  const label=ks?'semua kelas':kelas()?.[2]||'belum ada kelas';
  const boleh=ks||!!k.waliId;
  const key=ks?'nuptkKepala':'nuptkWali';
  const nomor='<label>NUPTK '+judul.toLowerCase()+input('kop_'+key,k[key]||'','text',
      'inputmode="numeric" autocomplete="off" pattern="[0-9]{16}" placeholder="16 angka, boleh kosong" oninput="ubahKop()"')+'</label>';
  return '<section class="ttdArea"><div class="bar"><h3>'+judul+'</h3>'+badge(label)+'</div>'+
    '<small id="namaTtd'+t+'">'+esc(k[t]||'')+'</small>'+
    (boleh?nomor+'<div class="ttdBox" id="gambar'+t+'">'+pratinjauTtd(k[t+'Png'],t)+'</div>'+
    '<label>Unggah TTD '+judul.toLowerCase()+'<input type="file" id="file'+t+'" accept="image/png,image/jpeg,.png,.jpg,.jpeg" onchange="bacaTtd(\''+t+'\',this.files[0])"></label>'+
    '<div class="row">'+(D.demo?btn('Contoh '+(ks?'kepala sekolah':'wali kelas'),"contohTtd('"+t+"')",true):'')+
    '<button type="button" class="hapus" id="hapus'+t+'" onclick="hapusTtd(\''+t+'\')" '+(k[t+'Png']?'':'disabled')+'>Hapus TTD '+judul.toLowerCase()+'</button></div>':
    '<p class="ket">Pilih wali yang aktif melalui menu Kelas untuk mengisi NUPTK dan tanda tangan.</p>')+'</section>';
}
function pratinjauTtd(src,t){
  return src?'<img alt="TTD '+(t==='kepala'?'kepala sekolah':'wali kelas')+'" src="'+esc(src)+'">':
    '<small>Ruang tanda tangan kosong</small>';
}
function kopView(){
  const k=D.kop||kopAwal(kelas());
  drafKop={...k,proses:0,urutan:{kepala:0,wali:0}};
  const isian=(field,judul,n)=>'<label>'+judul+input('kop_'+field,k[field],'text','maxlength="'+n+'" oninput="ubahKop()"')+'</label>';
  return kepala('Pengaturan KOP',badge('Khusus admin'),'Nama sekolah, alamat dan kepala sekolah berlaku untuk semua kelas dan kedua semester.')+
    '<div class="kopGrid"><article><h2>Identitas pada rapor</h2><p>Isi alamat dalam dua baris agar sesuai dengan ruang pada kop.</p>'+
    isian('sekolah','Nama sekolah',100)+isian('alamat','Alamat sekolah',90)+isian('lanjutan','Alamat baris kedua (opsional)',90)+
    isian('kepala','Nama kepala sekolah',100)+
    '<div class="miniKop"><small>PRATINJAU KOP</small><b id="lihatSekolah">'+esc(k.sekolah)+'</b><span id="lihatAlamat">'+esc(k.alamat)+'</span><span id="lihatLanjutan">'+esc(k.lanjutan)+'</span></div>'+
    '<p>Nama kepala sekolah di sini menjadi acuan cetak untuk seluruh kelas setelah disimpan. Jika nama berubah, perbarui juga tanda tangannya.</p>'+
    (D.demo?'<p class="ket"><b>Simulasi privat</b><br>Gunakan NUPTK rekaan dan gambar contoh. Jangan masukkan data asli.</p>':'')+
    '</article><article><h2>NUPTK dan tanda tangan</h2><p>NUPTK dicetak di bawah nama, termasuk saat tanda tangan manual. Kosongkan jika belum ada.</p><p>Gunakan PNG transparan atau JPG berlatar putih, maksimal 5 MB. Pilih kelas di bagian atas untuk mengatur tanda tangan wali.</p>'+
    panelTtd('kepala',k)+panelTtd('wali',k)+'</article></div>'+
    '<article class="bar kopAction"><span id="statusKop" class="muted">Periksa identitas dan gambar sebelum menyimpan.</span><div class="row">'+
    btn('Batalkan perubahan',"ke('kop')",true)+'<button id="simpanKop" onclick="kirimKop()">Simpan KOP</button></div></article>';
}
function ubahKop(){
  if(!drafKop)return;
  dirty=true;
  for(const f of ['sekolah','alamat','lanjutan','kepala'])drafKop[f]=$('kop_'+f).value.trim();
  for(const k of ['nuptkKepala','nuptkWali']){
    const el=$('kop_'+k);
    drafKop[k]=el?el.value.trim():'';
    if(el)el.setCustomValidity('');
  }
  $('lihatSekolah').textContent=drafKop.sekolah;
  $('lihatAlamat').textContent=drafKop.alamat;
  $('lihatLanjutan').textContent=drafKop.lanjutan;
  $('namaTtdkepala').textContent=drafKop.kepala;
  $('statusKop').textContent=drafKop.proses?'Menyiapkan gambar…':'Perubahan belum disimpan.';
}
function aturTtd(t,src){
  drafKop[t+'Png']=src;
  $('gambar'+t).innerHTML=pratinjauTtd(src,t);
  $('hapus'+t).disabled=!src;
  ubahKop();
}
function hapusTtd(t){
  drafKop.urutan[t]++;
  $('file'+t).value='';
  aturTtd(t,'');
}
function kirimKop(){
  if(!D.admin||!drafKop||drafKop.proses)return;
  if(!dirty)return pesan('Belum ada perubahan.');
  ubahKop();
  for(const k of ['nuptkKepala','nuptkWali']){
    const el=$('kop_'+k);
    if(!el)continue;
    el.value=drafKop[k];
    if(el.value && !/^[0-9]{16}$/.test(el.value)){
      el.setCustomValidity('Isi tepat 16 angka tanpa spasi atau kosongkan.');
      el.reportValidity();return;
    }
  }
  const {sekolah,alamat,lanjutan,kepala,nuptkKepala,nuptkWali,kepalaPng,waliPng,revisi}=drafKop;
  if(!sekolah||!alamat||!kepala)return pesan('Lengkapi nama sekolah, alamat dan kepala sekolah.');
  if(kepala!==D.kop.kepala && kepalaPng && kepalaPng===D.kop.kepalaPng)
    return pesan('Nama kepala sekolah berubah. Hapus atau ganti TTD sebelumnya.');
  muat({op:'simpanKop',kop:{sekolah,alamat,lanjutan,kepala,nuptkKepala,nuptkWali,kepalaPng,waliPng,revisi}},'KOP, NUPTK dan tanda tangan disimpan.');
}

// Gambar diproses di perangkat pengguna. Hanya PNG kecil hasil konversi dikirim ke server.
async function bacaTtd(t,file){
  if(!file||!drafKop)return;
  const d=drafKop,urut=++d.urutan[t];
  d.proses++;
  $('simpanKop').disabled=true;
  $('statusKop').textContent='Menyiapkan gambar…';
  let url;
  try{
    if(!['image/png','image/jpeg'].includes(file.type)||file.size>5242880)throw Error('Gunakan PNG atau JPG maksimal 5 MB.');
    url=URL.createObjectURL(file);
    const img=new Image();img.src=url;
    await img.decode();
    if(d!==drafKop||urut!==d.urutan[t])return;
    const src=ringkasTtd(img);
    aturTtd(t,src);
  }catch(e){
    if(d===drafKop&&urut===d.urutan[t]){
      $('file'+t).value='';
      pesan(e.name==='EncodingError'?'Gambar tidak dapat dibaca. Pilih gambar lain.':e.message,6500);
    }
  }finally{
    if(url)URL.revokeObjectURL(url);
    d.proses--;
    if(d===drafKop&&!d.proses){
      $('simpanKop').disabled=false;
      $('statusKop').textContent=dirty?'Perubahan belum disimpan.':'Periksa identitas dan gambar sebelum menyimpan.';
    }
  }
}
function ringkasTtd(img){
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
  const f=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
  const w=c.width=Math.max(1,Math.round(img.naturalWidth*f));
  const h=c.height=Math.max(1,Math.round(img.naturalHeight*f));
  g.drawImage(img,0,0,w,h);
  const pixels=g.getImageData(0,0,w,h),v=pixels.data;
  let l=w,r=-1,a=h,b=-1;
  for(let i=0;i<v.length;i+=4){
    if(v[i+3]<15||Math.min(v[i],v[i+1],v[i+2])>239){v[i+3]=0;continue}
    const x=i/4%w,y=Math.floor(i/4/w);
    l=Math.min(l,x);r=Math.max(r,x);a=Math.min(a,y);b=Math.max(b,y);
  }
  if(r-l<5||b-a<3)throw Error('Tanda tangan tidak terlihat. Pilih gambar dengan goresan yang lebih jelas.');
  g.putImageData(pixels,0,0);
  const cw=r-l+1,ch=b-a+1;
  const dst=document.createElement('canvas'),ctx=dst.getContext('2d');
  for(let s=Math.min(1,640/cw,240/ch),i=0;i<9;i++,s*=.83){
    dst.width=Math.max(1,Math.round(cw*s));dst.height=Math.max(1,Math.round(ch*s));
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(c,l,a,cw,ch,0,0,dst.width,dst.height);
    const png=dst.toDataURL('image/png');
    if(png.length<=15200)return png;
  }
  throw Error('Gambar terlalu rumit. Pangkas area kosong atau gunakan PNG transparan.');
}
function contohTtd(t){
  if(!D.demo)return;
  $('file'+t).value='';
  const c=document.createElement('canvas');c.width=390;c.height=104;
  const g=c.getContext('2d');g.strokeStyle=g.fillStyle=t==='kepala'?'#185898':'#00675d';
  g.lineWidth=4;g.strokeRect(8,8,374,88);g.font='bold 36px Arial';g.textAlign='center';
  g.fillText(t==='kepala'?'CONTOH • KS':'CONTOH • WALI',195,65);
  c.toBlob(blob=>{if(tab==='kop'&&drafKop)bacaTtd(t,blob)},'image/png');
}
function opsiTtdCetak(){
  return '<div class="opsiTtd"><b>Sertakan gambar TTD</b>'+
    '<label><input type="checkbox" id="cetakKepala" checked>Kepala sekolah</label>'+
    '<label><input type="checkbox" id="cetakWali" checked>Wali kelas</label></div>'+
    '<p class="muted">Gambar yang belum diunggah akan kosong. Hilangkan centang untuk tanda tangan manual.</p><hr>';
}
function teksKopCetak(i,key,val,k){
  const nama=k.sekolah;
  if(i===0){
    const awal=(nama.match(/^(SMK|SMA|SMP|SD|MA|MTs|MI)\s+/i)||['',''])[1].toUpperCase();
    const jenis={SMK:'SEKOLAH MENENGAH KEJURUAN',SMA:'SEKOLAH MENENGAH ATAS',SMP:'SEKOLAH MENENGAH PERTAMA',SD:'SEKOLAH DASAR',MA:'MADRASAH ALIYAH',MTS:'MADRASAH TSANAWIYAH',MI:'MADRASAH IBTIDAIYAH'};
    if(key==='SEKOLAH MENENGAH KEJURUAN')return jenis[awal]||'';
    if(key==='( SMK )')return awal?'( '+awal+' )':'';
    if(key==="DARUL MA'RIFAT")return nama.slice(awal.length).trim().toUpperCase();
  }
  return key.startsWith('Lampiran')?val.replace(/SMK DARUL\s+MA’RIFAT/,()=>nama):val;
}
function gambarTtdCetak(i,k){
  const gambar=(jenis,src,x,y,w,h)=>src?
    '<img alt="TTD '+jenis+'" class="ttdCetak" src="'+esc(src)+'" style="position:absolute;object-fit:contain;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px">':'';
  if(i===1)return gambar('kepala sekolah',k.kepalaPng,362,974,196,74);
  if(i!==3&&i!==4)return '';
  return gambar('wali kelas',k.waliPng,594,i===3?1032:913,229,i===3?58:77)+
    gambar('kepala sekolah',k.kepalaPng,287,i===3?1226:1141,250,78);
}

// SemesterGenap
(()=>{const s=document.createElement('style');s.textContent="\n.akhirTahun{border:1px solid #beded7;border-radius:12px;background:#f1faf7;padding:16px 18px;margin:0 0 20px;display:grid;grid-template-columns:1.4fr 1fr;gap:14px;align-items:center}\n.akhirTahun h3{margin:0 0 5px;color:#005d52}\n.akhirTahun p{font-size:13px;margin:0;color:#365e66}\n@media(max-width:680px){.akhirTahun{grid-template-columns:1fr}}\n";document.head.appendChild(s)})();

'use strict';
const hasilRapat=['Naik Kelas','Tidak Naik Kelas','Lulus','Tidak Lulus'];
function keputusanBaku(s){
 const v=String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
 return hasilRapat.find(k=>k.toLowerCase()===v)||'';
}
function pilihanKeputusan(v){
 const daftar=[['','Belum ditetapkan'],...singkat(hasilRapat)];
 const lama=keputusanBaku(v);
 if(v&&!lama)daftar.push([v,'Isian lama · '+v]);
 return '<section class="akhirTahun"><div><h3>Keputusan semester genap</h3>'+
   '<p>Isi sesuai hasil rapat dewan guru untuk siswa yang dipilih. Keputusan dicetak di samping ketidakhadiran.</p></div>'+
   '<label>Keputusan kenaikan atau kelulusan<select id="f33" aria-label="Keputusan semester genap">'+opt(daftar,lama||v||'')+'</select></label></section>';
}
// Koordinat berasal dari lembar Rapot. Semua nama dan angka diambil dari aplikasi.
// Tinggi baris dalam piksel pada 96 dpi, lebar dari kolom A sampai J.
const gayaGenap=[];
function susunGenap(){
 const x=[0,32,166,182,368,425,526,642,655,700,891],w=x[10];
 const format=(bold=0,align='left',border='0000',bg='',sz=16,font='Arial',vert='center',italic=0)=>{
   const item=[font,sz,bold,italic,0,align,vert,bg,border,'000000'];
   const i=gayaGenap.findIndex(a=>a.join('|')===item.join('|'));
   if(i>=0)return i;
   return gayaGenap.push(item)-1;
 };
 const kiri=format(1,'left','0000','',16,'Arial','bottom'),tengah=format(1,'center','0000','',16,'Arial','bottom');
 const sub=format(1),judul=format(1,'center','2222','D9D9D9'),isi=format(0,'center','2222'),teks=format(0,'left','2222');
 const cat=format(0,'left','2222','',16,'Calibri'),tebal=format(1,'center','2222'),kaki=format(0,'left','0000','',13.33,'Arial','center',1);
 const hal=[null,null];
 let y,c;
 function mulai(a,tinggi){
   y=[];y[a]=0;c=[];tinggi.forEach((v,i)=>y[a+i+1]=y[a+i]+v);
 }
 function sel(r,a,b,t,k,akhir=r){c.push([x[a-1],y[r],x[b]-x[a-1],y[akhir+1]-y[r],k,t])}
 function kop(r){
   for(let j=0;j<4;j++){
     const i=r+j;
     sel(i,1,2,'~A'+(2+j),kiri);sel(i,3,3,':',tengah);sel(i,4,6,'~D'+(2+j),kiri);
     if(j!==2){sel(i,7,7,'~G'+(2+j),kiri);sel(i,8,8,':',tengah)}
     sel(i,9,10,'~I'+(2+j),j===2?format(1,'left','0000','',16,'Arial','top'):kiri);
   }
 }
 function lampiran(i,left,top,h){
   c.push([left,top,520,27,kaki,'Lampiran : '+i+' Rapor kurikulum Merdeka SMK DARUL MA’RIFAT']);
   hal.push([w,h,c]);
 }
 function pengesahan(r,ortu,wali,tanggal,kepala,barisKepala){
   sel(r,1,3,'Mengetahui,',kiri);sel(r+1,1,3,'Orang Tua/Wali,',kiri);
   sel(r,7,10,'~'+tanggal,tengah);sel(r+1,7,10,'Wali Kelas,',tengah);
   sel(r+5,1,2,'~'+ortu,sub);sel(r+5,7,10,'~'+wali,tengah);
   sel(r+8,4,7,'Mengetahui',format(1,'center'));sel(r+9,4,7,'Kepala Sekolah',format(1,'center'));
   sel(barisKepala,4,7,'~'+kepala,tengah);
 }
 // Nilai akademik. Pola baris 10, 11 dan 16 diulang menurut daftar mapel rombel.
 mulai(2,[28,28,28,28,20,28,28,27,...Array(15).fill(47),35,35,37,25,28,...Array(9).fill(28),144]);
 kop(2);sel(7,1,1,'A.',kiri);sel(7,2,10,'Nilai Akademik',kiri);
 [[1,1,'No.'],[2,4,'Mata Pelajaran'],[5,5,'KKM'],[6,6,'Pengetahuan'],[7,7,'Keterampilan'],[8,9,'Nilai Akhir'],[10,10,'Predikat']].forEach(([a,b,t])=>sel(8,a,b,t,format(1,'center','2222',a===1?'D9D9D9':'DCE6F1',14.67),9));
 for(const r of [10,16]){
   const warna=r===10?'F2F2F2':'DCE6F1';
   sel(r,1,1,'A.',format(1,'center','2222',warna));
   sel(r,2,10,'Kelompok',format(1,'left','2222',warna));
 }
 [[1,1,'1',isi],[2,4,'~B11',teks],[5,5,'~E11',tebal],[6,6,'~F11',isi],[7,7,'~G11',isi],[8,9,'~H11',isi],[10,10,'~J11',isi]].forEach(a=>sel(11,...a));
 ['JUMLAH','RATA-RATA','PERINGKAT'].forEach((t,j)=>{sel(23+j,1,7,t,tebal);sel(23+j,8,10,'~H'+(25+j),tebal)});
 sel(26,1,10,'B. Catatan Akademik',sub);sel(27,1,10,'~A29',teks,29);
 lampiran(1,0,1306,1476);
 // PKL, ekstrakurikuler, kehadiran dan keputusan semester genap.
 mulai(40,[87,76,47,28,28,28,28,28,43,28,28,42,42,42,28,36,43,43,43,43,38,38,29,42,42,42,42,25,28,28,28,28,28,7,28,19,...Array(9).fill(28)]);
 kop(40);sel(45,1,10,'C. Praktik Kerja Lapangan',kiri);
 [[1,1,'No.'],[2,4,'Mitra DU / DI'],[5,6,'Lokasi'],[7,7,'Lamanya\n( Bulan )'],[8,10,'Keterangan']].forEach(([a,b,t])=>sel(46,a,b,t,judul,47));
 for(let j=0;j<3;j++){
   sel(48+j,1,1,String(j+1),isi);
   [[2,4,'B'],[5,6,'E'],[7,7,'G'],[8,10,'H']].forEach(([a,b,k])=>sel(48+j,a,b,'~'+k+(50+j),isi));
 }
 sel(52,1,1,'D.',kiri);sel(52,2,4,'Ekstrakurikuler',sub);
 sel(53,1,1,'No.',judul);sel(53,2,4,'Kegiatan Ekstrakurikuler',judul);sel(53,5,10,'Keterangan',judul);
 for(let j=0;j<4;j++){
   sel(54+j,1,1,String(j+1),isi);sel(54+j,2,4,'~B'+(56+j),teks);sel(54+j,5,10,'~E'+(56+j),isi);
 }
 sel(60,1,1,'E.',kiri);sel(60,2,4,'Ketidakhadiran',sub);
 ['Sakit','Izin','Tanpa Keterangan'].forEach((t,j)=>{sel(61+j,1,2,t,isi);sel(61+j,3,3,':',isi);sel(61+j,4,4,'~D'+(63+j),isi)});
 sel(59,7,10,'Keputusan',format(1,'left','2202'));
 sel(60,7,10,'Berdasarkan pencapaian seluruh kompetensi,',format(0,'left','0202'));
 sel(61,7,10,'peserta didik dinyatakan',format(0,'left','0202'));
 sel(62,7,10,'~keputusanCetak',format(1,'center','2222','',20,'Arial'),63);
 pengesahan(67,'A74','G74','G69','D82',80);
 lampiran(2,31,1501,1555);
 // Deskripsi dan catatan perkembangan karakter.
 mulai(85,Array.from({length:53},(_,i)=>i+85>=133?21:i+85===124?33:[93,112].includes(i+85)?35:28));
 kop(85);sel(90,1,1,'F.',kiri);sel(90,2,10,'Deskripsi Perkembangan Karakter',kiri);
 sel(91,1,3,'Karakter yang dibangun',judul,92);sel(91,4,10,'Deskripsi',judul,92);
 ['Integritas','Religius','Nasionalis','Mandiri','Gotong Royong'].forEach((t,j)=>{
   const r=93+3*j;sel(r,1,3,t,isi,r+2);sel(r,4,10,'~D'+(95+3*j),cat,r+2);
 });
 sel(109,1,1,'G.',kiri);sel(109,2,10,'Catatan Perkembangan Karakter',kiri);
 sel(110,1,10,'~A112',cat,113);
 pengesahan(115,'A122','G122','G117','D130',129);
 lampiran(3,24,1395,1468);
 return hal;
}
const desainGenap=susunGenap();
// Gunakan kelas pada rapor, termasuk saat mencetak arsip. Hanya wali yang menentukan hasil.
function teksKeputusanGenap(namaKelas,isian){
 const lama=String(isian||'').trim();
 switch(keputusanBaku(lama)){
   case 'Naik Kelas': {
     const tingkat=/^(?:KELAS\s+)?(XI|X|11|10)(?=$|[^A-Z0-9])/i.exec(String(namaKelas||'').trim());
     if(!tingkat)return 'NAIK KELAS';
     return /^(XI|11)$/i.test(tingkat[1])?'NAIK KE KELAS XII':'NAIK KE KELAS XI';
   }
   case 'Tidak Naik Kelas':return 'TIDAK NAIK';
   case 'Lulus':return 'LULUS';
   case 'Tidak Lulus':return 'TIDAK LULUS';
   default:return lama||'Belum ditetapkan';
 }
}
function isiGenap(f,p,h){
 f.genap=true;
 f.keputusanCetak=teksKeputusanGenap(p.kelas[2],h.ct[33]);
}
function ttdGenap(i,k){
 if(i!==3&&i!==4)return '';
 const sel=key=>desainGenap[i][2].find(c=>c[5]==='~'+key);
 function tanda(person,src,nuptk,nama,tinggi){
   const [x,y,w,h]=sel(nama);
   const foto=src?'<img class="ttdCetak" alt="TTD '+person+'" src="'+esc(src)+'" style="position:absolute;object-fit:contain;left:'+(x+(w-230)/2)+'px;top:'+(y-tinggi-1)+'px;width:230px;height:'+tinggi+'px">':'';
   const nomor=nuptk?'<div class="pc nuptk" style="left:'+x+'px;top:'+(y+h)+'px;width:'+w+'px;height:24px;font:700 14.67px Arial,sans-serif;align-items:center;text-align:center"><span>NUPTK '+esc(nuptk)+'</span></div>':'';
   return foto+nomor;
 }
 return tanda('wali kelas',k.waliPng,k.nuptkWali,i===3?'G74':'G122',78)+tanda('kepala sekolah',k.kepalaPng,k.nuptkKepala,i===3?'D82':'D130',76);
}
