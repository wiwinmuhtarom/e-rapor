'use strict';
// ImporEkspor
(()=>{const s=document.createElement('style');s.textContent="\n#popup article.transfer{max-width:950px}\n.transfer .subjudul{font-size:13px;color:#526d7d}\n.transfer .sumber{border:1px solid #c9dbe2;border-radius:12px;background:#f6f9fb;padding:16px;margin:16px 0}\n.transfer input[type=file]{margin:8px 0 12px;background:white}\n.transfer summary{color:#006e62;cursor:pointer;font-weight:600}\n.transfer textarea{font-family:monospace;margin:9px 0;min-height:88px}\n.transfer .scroll{max-height:265px}\n.transfer th{position:sticky;top:0}\n.transfer .peringatan{padding:11px 14px;border-radius:10px;background:#fff1da;color:#7c4307;margin:12px 0;max-height:132px;overflow:auto}\n.transfer .bar{gap:8px}\n.transfer .periksa{font-size:13px;margin:6px 0 12px}\n.transfer .jumlah{font-weight:700;color:#006855}\n.hasilBerkas{border:1px solid #a2d9cb;margin:14px 0;padding:14px 18px;border-radius:12px;background:#effbf6}\n.hasilBerkas p{font-size:13px;margin:4px 0 10px;color:#28504e}\n.hasilBerkas a{font-size:14px;color:#006859;overflow-wrap:anywhere;font-weight:650}\n.hasilBerkas label{margin-top:12px}\n.hasilBerkas button.soft{background:#fff;color:#006558;border:1px solid #a2d9cb;padding:7px 12px}\n";document.head.appendChild(s)})();

'use strict';
// Seluruh pemrosesan berkas dilakukan di browser. Server memeriksa data lagi saat simpan.
let imporAktif=null;
function batalImpor(){imporAktif=null}
function bukaImpor(){
  if(!D.admin||kelas().slice(9,11).includes('KUNCI'))return;
  imporAktif={cid:D.cid,rows:[],seq:0};
  const panel=$('popup');panel.hidden=false;
  panel.innerHTML='<article class="transfer"><div class="bar"><h2>Impor siswa</h2>'+badge(kelas()[2]+' · '+kelas()[1])+'</div>'+
    '<p class="subjudul">Maksimal 300 siswa per impor. Nama lengkap dan NISN wajib diisi. Data yang sudah ada tidak ditimpa.</p>'+
    '<div class="row">'+btn('Unduh templat Excel',"unduhSiswa('templat')",true)+btn('Templat CSV',"unduhSiswa('contohCsv')",true)+
    (D.demo?btn('Coba 2 siswa rekaan','contohImpor()',true):'')+'</div>'+
    '<section class="sumber"><label>Pilih file Excel atau CSV<input type="file" id="berkasSiswa" accept=".xlsx,.csv,.tsv" onchange="pilihBerkasSiswa(this.files[0])"></label>'+
    '<small>Gunakan lembar pertama dengan judul kolom di baris pertama. Maksimal 5 MB. Formatkan nomor identitas dan telepon sebagai teks.</small>'+
    '<hr><details><summary>Impor dari tabel dengan salin dan tempel</summary><p class="subjudul">Tempel data lengkap beserta judul kolom, atau tanpa judul dalam urutan Nama, NISN, NIS dan Penanda tangan rapor. Pisahkan dengan tab. Dua kolom terakhir boleh kosong.</p>'+
    '<textarea id="tempel" aria-label="Tempel data siswa" placeholder="Siswa Uji 04&#9;0000000004" oninput="bersihkanImpor()"></textarea>'+
    btn('Periksa data tempel','periksaTempel()',true)+'</details></section>'+
    '<div id="cekImpor" aria-live="polite" class="periksa">Pratinjau data akan muncul setelah berkas dipilih.</div>'+
    '<div class="bar actions">'+btn('Batal','tutup()',true)+'<button type="button" id="kirimSiswa" onclick="kirimImpor()" disabled>Simpan siswa</button></div></article>';
  panel.scrollTop=0;
}
function bersihkanImpor(){
  const a=imporAktif;
  if(!a)return;
  a.rows=[];a.seq++;
  $('kirimSiswa').disabled=true;
  $('cekImpor').textContent='Periksa data sebelum menyimpan.';
}
function galatBerkas(e){
  $('cekImpor').innerHTML='<div class="peringatan">'+esc(e.message||'Periksa format berkas.')+'</div>';
}
async function pilihBerkasSiswa(file){
  bersihkanImpor();
  if(!file)return;
  $('tempel').value='';
  const a=imporAktif,seq=a.seq;
  $('cekImpor').textContent='Membaca berkas…';
  try{
    if(file.size>5*1024*1024)throw Error('Berkas melebihi 5 MB.');
    let data;
    if(/\.xlsx$/i.test(file.name))data=await bacaBukuSiswa(await file.arrayBuffer());
    else if(/\.(csv|tsv)$/i.test(file.name))data=bacaTeksSiswa(await file.text());
    else throw Error('Pilih XLSX, CSV atau TSV.');
    if(imporAktif===a&&seq===a.seq)(a.guru?tinjauGuru:tinjauImpor)(data,true);
  }catch(e){if(imporAktif===a&&seq===a.seq)galatBerkas(e)}
  finally{if(imporAktif===a&&seq===a.seq)$('berkasSiswa').value=''}
}
function contohImpor(){
  if(!D.admin||!D.demo)return;
  const uji=[1,2].map(n=>{
    const r=Array(25).fill('');
    r[0]='Siswa Rekaan '+n;r[1]='000009910'+n;r[2]='00'+n;
    r[3]='Kota Uji, 1 Januari 2010';r[9]='0800000000'+n;
    r[13]='Ayah Contoh '+n;r[14]='Ibu Contoh '+n;r[15]='Jalan Uji, No. '+n;
    r[19]='Wali Contoh '+n;r[23]=r[13];r[24]='AKTIF';return r;
  });
  pilihBerkasSiswa(new File([bukuSiswa(uji)],'Contoh.xlsx'));
}
function periksaTempel(){
  bersihkanImpor();
  try{tinjauImpor(bacaTeksSiswa($('tempel').value,'\t'),false)}catch(e){galatBerkas(e)}
}
function bacaTeksSiswa(s,sep){
  s=s.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  if(!s.trim())throw Error('Belum ada data untuk diimpor.');
  const head=s.split('\n')[0];
  if(!sep)sep=head.includes('\t')?'\t':head.split(';').length>head.split(',').length?';':',';
  let val='',q=false,line=[],rows=[];
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(c==='"'&&q&&s[i+1]==='"'){val+='"';i++}
    else if(c==='"'&&(q||!val))q=!q;
    else if(!q&&(c===sep||c==='\n')){
      line.push(val);val='';
      if(line.length>80)throw Error('Terlalu banyak kolom. Gunakan templat.');
      if(c==='\n'){rows.push(line);line=[];if(rows.length>5000)throw Error('Berkas terlalu panjang.')}
    }else val+=c;
  }
  if(q)throw Error('Tanda petik pada data belum berpasangan.');
  if(val||line.length){line.push(val);rows.push(line)}
  return rows;
}
function tinjauImpor(data,wajibJudul){
  const a=imporAktif;
  if(!a||a.guru||a.cid!==D.cid)return;
  const norm=v=>String(v??'').trim().toLowerCase().replace(/\s+/g,' ');
  const idx=new Map(namaSiswa.map((v,i)=>[norm(v),i]));
  for(const [k,j] of [['nama',0],['nama siswa',0],['nama lengkap siswa',0],['nisn',1],['nomor induk',2],['no hp',9],['no. hp',9],['nama penanda tangan',23],['status siswa',24]])idx.set(k,j);
  const list=data.map((row,i)=>({row,no:i+1})).filter(v=>v.row.some(x=>norm(x)));
  if(!list.length)throw Error('Berkas kosong.');
  const kepala=list[0].row;
  let kolom=Array.from(kepala,h=>idx.get(norm(h)));
  const berjudul=kolom.includes(0)&&kolom.includes(1);
  if(berjudul){
    if(kolom.some((v,i)=>v==null&&norm(kepala[i])))throw Error('Judul kolom tidak dikenal. Gunakan templat tanpa mengubah judul.');
    const p=kolom.filter(x=>x!=null);
    if(new Set(p).size!==p.length)throw Error('Ada judul kolom yang berulang.');
    list.shift();
  }else if(wajibJudul||kolom.includes(1))throw Error('Kolom Nama lengkap dan NISN harus ada di baris judul.');
  else kolom=[0,1,2,23];
  if(!list.length||list.length>300)throw Error('Masukkan 1 sampai 300 baris siswa per proses.');
  const ada=new Set(D.siswa.map(r=>r[3])),unik=new Set(),masalah=[],baru=[],preview=[];
  let lama=0;
  for(const {row,no} of list){
    const v=Array(25).fill('');let err='';
    for(let j=0;j<row.length;j++){
      let teks=String(row[j]??'').trim();
      if(!teks)continue;
      if(kolom[j]==null){err='Data di kolom tanpa judul';break}
      if(/^'[+\-@=]/.test(teks))teks=teks.slice(1);
      if(teks.length>160||/^=/.test(teks)||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(teks)){err='Periksa '+namaSiswa[kolom[j]];break}
      v[kolom[j]]=teks;
    }
    v[24]=(v[24]||'AKTIF').toUpperCase();
    if(!err&&!v[0])err='Nama kosong';
    if(!err&&!/^\d{10}$/.test(v[1]))err='NISN harus 10 angka';
    if(!err&&!['AKTIF','NONAKTIF'].includes(v[24]))err='Status harus AKTIF atau NONAKTIF';
    if(!err&&unik.has(v[1]))err='NISN berulang dalam file';
    if(!err)unik.add(v[1]);
    if(err)masalah.push('Baris '+no+' — '+err);
    else if(ada.has(v[1]))lama++;
    else baru.push(['',D.cid,...v,'']);
    preview.push([no,esc(v[0]),esc(v[1]),esc(v[2]),esc(v[24]),badge(err?'Periksa':ada.has(v[1])?'Dilewati':'Baru',!!err||ada.has(v[1]))]);
  }
  a.rows=masalah.length?[]:baru;
  $('kirimSiswa').disabled=!a.rows.length;
  $('cekImpor').innerHTML='<div class="bar"><strong>Pratinjau · '+esc(kelas()[2])+'</strong><span class="jumlah">'+baru.length+' baru · '+lama+' dilewati · '+masalah.length+' bermasalah</span></div>'+
    (masalah.length?'<div class="peringatan">'+masalah.map(esc).join('<br>')+'<br>Perbaiki data lalu periksa kembali.</div>':'')+
    (lama?'<p>NISN yang sudah terdaftar di kelas ini dilewati. Gunakan Edit untuk mengubah biodata.</p>':'')+
    table(['Baris','Nama lengkap','NISN','NIS','Status','Hasil'],preview);
}
function kirimImpor(){
  if(loading||!D.admin||!imporAktif||imporAktif.guru||imporAktif.cid!==D.cid||!imporAktif.rows.length)return;
  const r=imporAktif.rows;
  muat({op:'impor',r},r.length+' siswa ditambahkan.');
}
function csvSiswa(rows,judul=namaSiswa){
  const amanCsv=s=>{
    let v=String(s??'');
    if(/^[\s]*[=+\-@]/.test(v))v="'"+v;
    return '"'+v.replace(/"/g,'""')+'"';
  };
  return '\uFEFF'+[judul,...rows].map(r=>r.map(amanCsv).join(',')).join('\r\n')+'\r\n';
}
function unduhSiswa(jenis){return unduhDaftar(jenis,false)}
function unduhDaftar(jenis,isGuru){
  if(!D.admin||(!isGuru&&!kelas()))return;
  const judul=isGuru?kolomGuru:namaSiswa;
  const templ=['templat','contohCsv'].includes(jenis),excel=['templat','xlsx'].includes(jenis);
  const data=templ?[]:isGuru?D.akun.map(r=>r.slice(1,5)):D.siswa.map(r=>r.slice(2,27));
  const n=isGuru?(templ?'Templat_Guru':'Daftar_Guru'):(templ?'Templat_Siswa':'Siswa_'+kelas()[2]+'_'+kelas()[1]).replace(/[^\p{L}\d_-]+/gu,'_');
  try{
    const b=excel?bukuSiswa(data,isGuru):new Blob([csvSiswa(data,judul)],{type:'text/csv;charset=utf-8'});
    const wadah=imporAktif?$('popup').querySelector('article.transfer'):$('main');
    if(!wadah)throw Error('Pilih kembali kelas yang dituju.');
    const lawas=$('hasilUnduh');
    if(lawas)lawas.remove();
    const panel=document.createElement('section');
    panel.id='hasilUnduh';panel.className='hasilBerkas';panel.setAttribute('aria-label','Hasil ekspor');
    const title=(templ?'Templat kosong':data.length+(isGuru?' guru':' siswa'))+' · '+judul.length+' kolom · '+(excel?'Excel':'CSV');
    panel.innerHTML='<div class="bar"><strong>'+esc(title)+'</strong><button class="soft" type="button" aria-label="Tutup hasil ekspor">Tutup</button></div>'+
      '<p>Jika unduhan belum dimulai, gunakan tautan ini.'+(excel?'':' Saat membuka CSV, atur kolom identitas sebagai teks.')+'</p>'+
      '<div class="row"><a></a><button class="soft" type="button">Salin tabel</button></div>'+
      '<div hidden><label>Salin ke lembar kosong dengan format teks<textarea readonly rows="3"></textarea></label><small role="status"></small></div>';
    const link=panel.querySelector('a'),file=n+(excel?'.xlsx':'.csv');
    link.href=URL.createObjectURL(b);link.download=file;link.target='_self';link.textContent='Unduh '+file;
    const bersih=()=>{URL.revokeObjectURL(link.href);panel.remove()};
    panel.querySelector('button').onclick=bersih;
    panel.querySelector('.row button').onclick=()=>{
      const tabel=panel.querySelector('textarea'),status=panel.querySelector('small');
      tabel.value=[judul,...data].map(row=>row.map(cell=>{
        const v=String(cell??'').replace(/[\r\n\t]+/g,' ').trim();
        return /^[=@+\-]/.test(v)?"'"+v:v;
      }).join('\t')).join('\n');
      panel.lastElementChild.hidden=false;tabel.focus();tabel.select();
      let ok=false;
      try{ok=document.execCommand('copy')}catch(e){}
      status.textContent=ok?'Tabel disalin. Tempel ke Excel atau Google Sheets.':'Gunakan Ctrl+C atau pilih Salin, lalu tempel ke Excel atau Google Sheets.';
    };
    if(imporAktif)wadah.querySelector('.sumber').before(panel);
    else wadah.querySelector('article').before(panel);
    const amati=new MutationObserver(()=>{
      if(!panel.isConnected){amati.disconnect();URL.revokeObjectURL(link.href)}
    });
    amati.observe(imporAktif?$('popup'):$('app'),{subtree:true,childList:true});
    link.click();
  }catch(e){pesan('Ekspor gagal. '+e.message)}
}

// XLSX satu lembar. Data dikodekan sebagai teks, termasuk NISN, NIS dan nomor telepon.
function bukuSiswa(rows,isGuru=false){
  const judul=isGuru?kolomGuru:namaSiswa,akhir=isGuru?'D':'Y';
  const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const tipe='application/vnd.openxmlformats-officedocument.spreadsheetml.';
  const huruf=i=>String.fromCharCode(65+i);
  const xml=v=>esc(String(v??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,''));
  const kait=r=>'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+r.map(([type,path],i)=>
    '<Relationship Id="rId'+(i+1)+'" Type="'+rel+'/'+type+'" Target="'+path+'"/>').join('')+'</Relationships>';
  const lebar=isGuru?[36,48,21,20]:[35,23,18,36,23,20,29,15,44,22,30,21,26,32,32,44,27,29,29,32,44,25,28,34,19];
  const cols=lebar.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1" style="1"/>').join('');
  const cell=(r,c,v,style)=>'<c r="'+huruf(c)+r+'" t="inlineStr" s="'+style+'"><is><t xml:space="preserve">'+xml(v)+'</t></is></c>';
  const data=[judul,...rows].map((row,i)=>'<row r="'+(i+1)+'" ht="'+(i?21:33)+'" customHeight="1">'+
    row.map((v,c)=>cell(i+1,c,v,i?(i%2?1:2):c<2?3:c<13?4:c<19?5:c<23?6:4)).join('')+'</row>').join('');
  const style='<styleSheet xmlns="'+ns+'"><fonts count="2"><font><sz val="10"/><name val="Calibri"/><color rgb="FF153449"/></font>'+
    '<font><b/><sz val="10"/><name val="Calibri"/><color rgb="FFFFFFFF"/></font></fonts>'+
    '<fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+
    ['F1F7FA','006C61','163A54','255574','36675C'].map(c=>'<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/><bgColor indexed="64"/></patternFill></fill>').join('')+
    '</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'+
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7">'+
    [0,0,2,3,4,5,6].map((f,i)=>'<xf xfId="0" numFmtId="'+(i?49:0)+'" fontId="'+(i>=3?1:0)+'" fillId="'+f+'" borderId="0" applyNumberFormat="1" applyFill="1" applyFont="1" applyAlignment="1"><alignment vertical="center" horizontal="left" indent="1" wrapText="'+(i>=3?1:0)+'"/></xf>').join('')+
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  const sheet='<worksheet xmlns="'+ns+'"><dimension ref="A1:'+akhir+(rows.length+1)+'"/><sheetViews><sheetView workbookViewId="0"><pane xSplit="2" ySplit="1" topLeftCell="C2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews>'+
    '<sheetFormatPr defaultRowHeight="21"/><cols>'+cols+'</cols><sheetData>'+data+'</sheetData><autoFilter ref="A1:'+akhir+Math.max(2,rows.length+1)+'"/>'+
    '<dataValidations count="2">'+(isGuru?
    '<dataValidation type="list" showErrorMessage="1" error="Pilih GURU atau WALI" sqref="C2:C10001"><formula1>"GURU,WALI"</formula1></dataValidation>':
    '<dataValidation type="textLength" operator="equal" allowBlank="1" showErrorMessage="1" error="NISN harus 10 angka" sqref="B2:B10001"><formula1>10</formula1></dataValidation>')+
    '<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="'+akhir+'2:'+akhir+'10001"><formula1>"AKTIF,NONAKTIF"</formula1></dataValidation></dataValidations></worksheet>';
  return zipSiswa({
    '[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+
      [['workbook','sheet.main'],['worksheets/sheet1','worksheet'],['styles','styles']].map(([p,t])=>'<Override PartName="/xl/'+p+'.xml" ContentType="'+tipe+t+'+xml"/>').join('')+'</Types>',
    '_rels/.rels':kait([['officeDocument','xl/workbook.xml']]),
    'xl/workbook.xml':'<workbook xmlns="'+ns+'" xmlns:r="'+rel+'"><sheets><sheet name="'+(isGuru?'Guru':'Siswa')+'" sheetId="1" r:id="rId1"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels':kait([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']]),
    'xl/styles.xml':style,'xl/worksheets/sheet1.xml':sheet
  });
}
function crcSiswa(data){
  let n=-1;
  for(const b of data){n^=b;for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0)}
  return (n^-1)>>>0;
}
function zipSiswa(files){
  const u16=n=>[n&255,(n>>>8)&255],u32=n=>[...u16(n),...u16(n>>>16)];
  const parts=[],dir=[],enc=new TextEncoder();let offset=0;
  for(const [path,s] of Object.entries(files)){
    const k=enc.encode(path),v=enc.encode(s);
    const meta=[...u16(20),0,0,0,0,0,0,33,0,...u32(crcSiswa(v)),...u32(v.length),...u32(v.length),...u16(k.length),0,0];
    const head=Uint8Array.of(...u32(0x04034b50),...meta,...k);
    parts.push(head,v);
    dir.push(...u32(0x02014b50),...u16(20),...meta,0,0,0,0,0,0,0,0,0,0,...u32(offset),...k);
    offset+=head.length+v.length;
  }
  const n=Object.keys(files).length;
  const end=Uint8Array.of(...u32(0x06054b50),0,0,0,0,...u16(n),...u16(n),...u32(dir.length),...u32(offset),0,0);
  return new Blob([...parts,new Uint8Array(dir),end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}

// Batasi bagian yang dibaca dan ukuran hasil ekstraksi. Tidak ada makro atau rumus yang dijalankan.
async function bacaBukuSiswa(buffer){
  const view=new DataView(buffer),n=buffer.byteLength,dec=new TextDecoder();
  const u16=p=>view.getUint16(p,true),u32=p=>view.getUint32(p,true);
  const gagal=()=>{throw Error('Berkas Excel tidak dapat dibaca. Simpan sebagai XLSX biasa atau CSV UTF-8.')};
  let e=n-22;
  while(e>=0&&e>n-65558&&u32(e)!==0x06054b50)e--;
  if(e<0||u32(e)!==0x06054b50||u16(e+10)>1000)gagal();
  let pos=u32(e+16),total=0;
  const isi=new Map();
  for(let i=0;i<u16(e+10);i++){
    if(pos+46>n||u32(pos)!==0x02014b50)gagal();
    const l=u16(pos+28),path=dec.decode(buffer.slice(pos+46,pos+46+l));
    if(isi.has(path))gagal();
    isi.set(path,pos);pos+=46+l+u16(pos+30)+u16(pos+32);
  }
  async function buka(path){
    const p=isi.get(path);
    if(p===undefined||u16(p+8)&1)gagal();
    const size=u32(p+24),len=u32(p+20),off=u32(p+42),mode=u16(p+10);
    total+=size;
    if(total>12*1024*1024||off+30>n||u32(off)!==0x04034b50)gagal();
    const start=off+30+u16(off+26)+u16(off+28);
    if(start+len>n)gagal();
    let data=new Uint8Array(buffer,start,len);
    if(mode===8){
      if(typeof DecompressionStream==='undefined')throw Error('Gunakan Chrome atau Edge terbaru, atau pilih file CSV.');
      const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
      const out=new Uint8Array(size);let i=0;
      for(;;){
        const {done,value}=await stream.read();if(done)break;
        if(i+value.length>size){await stream.cancel();gagal()}
        out.set(value,i);i+=value.length;
      }
      if(i!==size)gagal();data=out;
    }else if(mode!==0)gagal();
    if(data.length!==size||crcSiswa(data)!==u32(p+16))gagal();
    const raw=dec.decode(data);
    if(/<!DOCTYPE|<!ENTITY/i.test(raw))gagal();
    const xml=new DOMParser().parseFromString(raw,'application/xml');
    if(xml.getElementsByTagName('parsererror').length)gagal();
    return xml;
  }
  const tags=(x,k)=>Array.from(x.getElementsByTagNameNS('*',k));
  const buku=await buka('xl/workbook.xml'),first=tags(buku,'sheet')[0];
  if(!first||first.getAttribute('state')==='hidden'||first.getAttribute('state')==='veryHidden')throw Error('Pastikan lembar pertama terlihat dan berisi data siswa.');
  const id=first.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||first.getAttribute('r:id');
  const rel=tags(await buka('xl/_rels/workbook.xml.rels'),'Relationship').find(el=>el.getAttribute('Id')===id);
  if(!rel||rel.getAttribute('TargetMode')==='External')gagal();
  const target=rel.getAttribute('Target')||'',path=target.startsWith('/')?target.slice(1):'xl/'+target.replace(/^\.\//,'');
  if(!/^xl\/worksheets\/[^/]+\.xml$/.test(path))gagal();
  const teks=x=>tags(x,'t').map(t=>t.textContent).join('');
  const lookup=isi.has('xl/sharedStrings.xml')?tags(await buka('xl/sharedStrings.xml'),'si').map(teks):[];
  const tab=await buka(path),rows=[];
  for(const line of tags(tab,'row')){
    const no=Number(line.getAttribute('r')||rows.length+1);
    const r=[];
    for(const cell of tags(line,'c')){
      const ref=cell.getAttribute('r')||'',col=ref.match(/^[A-Z]+/)?.[0]||'';
      const j=col?[...col].reduce((i,c)=>i*26+c.charCodeAt(0)-64,0)-1:r.length;
      const t=cell.getAttribute('t'),v=tags(cell,'v')[0]?.textContent||'';
      if(tags(cell,'f').length||t==='e')throw Error('Sel '+ref+' berisi rumus atau galat. Tempel nilainya saja.');
      let val=t==='inlineStr'?teks(cell):t==='s'?lookup[Number(v)]:v;
      if(val==null)gagal();
      if(val==='')continue;
      if(j>=80||!Number.isInteger(no)||no<1||no>5000)throw Error('Berkas melampaui batas templat.');
      if((!t||t==='n')&&j===12&&/^\d{5}$/.test(val)){
        const shift=tags(buku,'workbookPr')[0]?.getAttribute('date1904');
        const basis=['1','true'].includes(shift)?24107:25569;
        val=new Date((Number(val)-basis)*86400000).toISOString().slice(0,10).split('-').reverse().join('/');
      }
      r[j]=val;
    }
    if(r.length){if(rows[no-1])gagal();rows[no-1]=r}
  }
  return rows;
}

// ImporGuru

'use strict';
const kolomGuru=['Nama guru','Email Google','Peran','Status'];
function aksiGuru(){
 return '<div class="row">'+btn('Impor guru','bukaImporGuru()',true)+
   btn('Ekspor Excel',"unduhGuru('xlsx')",true,!D.akun.length)+btn('Ekspor CSV',"unduhGuru('csv')",true,!D.akun.length)+
   btn('Tambah akun',"bukaForm('akun',-1)")+'</div>';
}
function unduhGuru(jenis){if(D.admin)unduhDaftar(jenis,true)}
function bukaImporGuru(){
  if(!D.admin)return;
  imporAktif={guru:true,rows:[],seq:0};
  const panel=$('popup');panel.hidden=false;
  panel.innerHTML='<article class="transfer"><div class="bar"><h2>Impor guru</h2>'+badge('Seluruh sekolah')+'</div>'+
    '<p class="subjudul">Isi nama guru, email Google dan peran GURU atau WALI. Status kosong dianggap AKTIF. Email terdaftar dilewati.</p>'+
    (D.demo?'<p class="peringatan">Untuk simulasi, gunakan email rekaan berakhiran @example.invalid.</p>':'')+
    '<div class="row">'+btn('Templat Excel',"unduhGuru('templat')",true)+btn('Templat CSV',"unduhGuru('contohCsv')",true)+
    (D.demo?btn('Coba 2 guru rekaan','contohGuru()',true):'')+'</div>'+
    '<section class="sumber"><label>Pilih file guru<input type="file" id="berkasSiswa" accept=".xlsx,.csv,.tsv" onchange="pilihBerkasSiswa(this.files[0])"></label>'+
    '<small>Gunakan baris pertama untuk judul kolom pada lembar pertama. Maksimal 300 guru dan 5 MB. Akun yang sudah ada hanya bisa diubah melalui Edit.</small>'+
    '<hr><details><summary>Salin dan tempel data guru</summary><p class="subjudul">Salin dengan judul kolom, atau tempel berurutan dari kolom nama, email, peran dan status. Pisahkan dengan tab.</p>'+
    '<textarea id="tempel" aria-label="Tempel data guru" oninput="bersihkanImpor()"></textarea>'+
    btn('Periksa data tempel','tempelGuru()',true)+'</details></section>'+
    '<div id="cekImpor" aria-live="polite" class="periksa">Pilih file untuk melihat pratinjau akun.</div>'+
    '<div class="bar actions">'+btn('Batal','tutup()',true)+'<button type="button" id="kirimSiswa" onclick="kirimGuru()" disabled>Simpan guru</button></div></article>';
  panel.scrollTop=0;
}
function contohGuru(){
 if(!D.admin||!D.demo||!imporAktif?.guru)return;
 const contoh=[['Guru Contoh 1','guru01@example.invalid','GURU','AKTIF'],['Wali Contoh 2','wali02@example.invalid','WALI','AKTIF']];
 pilihBerkasSiswa(new File([bukuSiswa(contoh,true)],'Contoh_Guru.xlsx'));
}
function tempelGuru(){
 bersihkanImpor();
 try{tinjauGuru(bacaTeksSiswa($('tempel').value,'\t'),false)}catch(e){galatBerkas(e)}
}
function tinjauGuru(data,judulWajib){
 if(!D.admin||!imporAktif?.guru)return;
 const norm=v=>String(v??'').trim().replace(/\s+/g,' ').toLowerCase();
 const idx=new Map([['nama guru',0],['nama',0],['nama lengkap',0],['nama pengguna',0],['email google',1],['email',1],['email guru',1],['peran',2],['role',2],['status',3],['akses',3]]);
 const list=data.map((row,i)=>({row,no:i+1})).filter(v=>v.row.some(x=>norm(x)));
 if(!list.length)throw Error('Berkas kosong.');
 const awal=list[0].row;
 let kolom=Array.from(awal,v=>idx.get(norm(v)));
 if([0,1,2].every(n=>kolom.includes(n))){
   if(kolom.some((k,j)=>k==null&&norm(awal[j])))throw Error('Ada judul yang tidak dikenal. Periksa templat guru.');
   const ada=kolom.filter(k=>k!=null);
   if(ada.length!==new Set(ada).size)throw Error('Judul kolom tidak boleh berulang.');
   list.shift();
 }else if(judulWajib||kolom.includes(1))throw Error('Judul kolom Nama guru, Email Google dan Peran wajib ada.');
 else kolom=[0,1,2,3];
 if(!list.length||list.length>300)throw Error('Masukkan 1 sampai 300 guru per proses.');
 const lama=new Set(D.akun.map(r=>norm(r[2]))),pakai=new Set(),cek=[],baru=[],masalah=[];
 const peran=new Map([['guru','GURU'],['guru mapel','GURU'],['guru mata pelajaran','GURU'],['wali','WALI'],['wali kelas','WALI']]);
 let lewat=0;
 for(const {row,no} of list){
   let masalahBaris='';
   const v=['','','',''];
   for(let j=0;j<row.length;j++){
     let t=String(row[j]??'').trim();
     if(!t)continue;
     if(kolom[j]==null){masalahBaris='Kolom tidak sesuai templat';break}
     if(/^'[+\-@=]/.test(t))t=t.slice(1);
     if(/^=|[\x00-\x1f]/.test(t)){masalahBaris='Periksa isi kolom';break}
     v[kolom[j]]=t;
   }
   const nama=v[0],email=v[1].toLowerCase(),role=peran.get(norm(v[2])),status=v[3].toUpperCase()||'AKTIF';
   if(!masalahBaris){
     if(!nama||nama.length>80)masalahBaris='Nama wajib diisi, hingga 80 karakter';
     else if(email.length>130||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))masalahBaris='Periksa alamat email';
     else if(D.demo&&!email.endsWith('@example.invalid'))masalahBaris='Gunakan email @example.invalid';
     else if(!role)masalahBaris='Pilih GURU atau WALI';
     else if(!['AKTIF','NONAKTIF'].includes(status))masalahBaris='Pilih AKTIF atau NONAKTIF';
     else if(pakai.has(email))masalahBaris='Email berulang dalam file';
   }
   if(masalahBaris)masalah.push('Baris '+no+' — '+masalahBaris);
   else{
     pakai.add(email);
     if(lama.has(email))lewat++;
     else baru.push(['',nama,email,role,status,'']);
   }
   cek.push([no,esc(nama),esc(email),esc(role||v[2]),esc(status),badge(masalahBaris?'Periksa':lama.has(email)?'Dilewati':'Baru',!!masalahBaris||lama.has(email))]);
 }
 imporAktif.rows=masalah.length?[]:baru;
 $('kirimSiswa').disabled=!imporAktif.rows.length;
 $('cekImpor').innerHTML='<div class="bar"><strong>Pratinjau akun guru</strong><span class="jumlah">'+baru.length+' baru · '+lewat+' dilewati · '+masalah.length+' bermasalah</span></div>'+
   (masalah.length?'<div class="peringatan">'+masalah.map(esc).join('<br>')+'<br>Perbaiki data sebelum menyimpan.</div>':'')+
   (lewat?'<p>Email yang sudah terdaftar dilewati tanpa mengubah akun.</p>':'')+
   table(['Baris','Nama guru','Email Google','Peran','Status','Hasil'],cek);
}
function kirimGuru(){
 if(loading||!D.admin||!imporAktif?.guru||!imporAktif.rows.length)return;
 const r=imporAktif.rows;
 muat({op:'imporGuru',r},r.length+' akun guru ditambahkan.');
}
