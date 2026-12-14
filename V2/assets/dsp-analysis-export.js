/* 本地报表导出，CSV 和 Excel 共用分析页传入的结果。 */
(()=>{
'use strict';
const encoder=new TextEncoder();
const xml=text=>String(text).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const MAIN='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const OFFICE='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const PACKAGE='http://schemas.openxmlformats.org/package/2006/relationships';
const TYPES='http://schemas.openxmlformats.org/package/2006/content-types';
const declaration='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';

function download(filename,type,parts){
  const url=URL.createObjectURL(new Blob(parts,{type}));
  const link=document.createElement('a');link.href=url;link.download=filename;
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function csv(name,rows){
  const quote=value=>{
    const needsEscape=typeof value==='string'&&/^[\s\u0000]*[=+@-]/.test(value)&&!/^-[0-9]+(?:\.[0-9]+)?%$/.test(value);
    const safe=needsEscape?"'"+value:value;
    return '"'+String(safe).replace(/"/g,'""')+'"';
  };
  const content=rows.map(row=>row.map(quote).join(',')).join('\r\n');
  download(name+'.csv','text/csv;charset=utf-8;',['\ufeff',content]);
}
function crc32(bytes){
  let crc=0xffffffff;
  for(const byte of bytes){
    crc^=byte;
    for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  }
  return (crc^0xffffffff)>>>0;
}
// XLSX 的各个 XML 部件存放在一个无需依赖的未压缩 ZIP 包中。
function zip(files){
  const local=[],central=[];
  let offset=0,centralSize=0;
  for(const [name,content] of Object.entries(files)){
    const path=encoder.encode(name),body=encoder.encode(declaration+content),checksum=crc32(body);
    const entry=new Uint8Array(30),header=new DataView(entry.buffer);
    header.setUint32(0,0x04034b50,true);
    header.setUint16(4,20,true);
    header.setUint16(12,33,true);
    header.setUint32(14,checksum,true);
    header.setUint32(18,body.length,true);
    header.setUint32(22,body.length,true);
    header.setUint16(26,path.length,true);
    const directoryEntry=new Uint8Array(46),directory=new DataView(directoryEntry.buffer);
    directory.setUint32(0,0x02014b50,true);
    directory.setUint16(4,20,true);
    directory.setUint16(6,20,true);
    directory.setUint16(14,33,true);
    directory.setUint32(16,checksum,true);
    directory.setUint32(20,body.length,true);
    directory.setUint32(24,body.length,true);
    directory.setUint16(28,path.length,true);
    directory.setUint32(42,offset,true);
    local.push(entry,path,body);central.push(directoryEntry,path);
    offset+=entry.length+path.length+body.length;
    centralSize+=directoryEntry.length+path.length;
  }
  const end=new Uint8Array(22),directoryEnd=new DataView(end.buffer),count=Object.keys(files).length;
  directoryEnd.setUint32(0,0x06054b50,true);
  directoryEnd.setUint16(8,count,true);
  directoryEnd.setUint16(10,count,true);
  directoryEnd.setUint32(12,centralSize,true);
  directoryEnd.setUint32(16,offset,true);
  return [...local,...central,end];
}
function columnName(index){
  let name='';
  for(let column=index+1;column>0;column=Math.floor((column-1)/26))name=String.fromCharCode(65+(column-1)%26)+name;
  return name;
}
function worksheet(rows){
  const body=rows.map((row,i)=>{
    const cells=row.map((value,j)=>{
      const id=columnName(j)+(i+1);
      if(typeof value?.percent==='number')return '<c r="'+id+'" s="1"><v>'+value.percent+'</v></c>';
      return typeof value==='number'?'<c r="'+id+'"><v>'+value+'</v></c>':
        '<c r="'+id+'" t="inlineStr"><is><t xml:space="preserve">'+xml(value)+'</t></is></c>';
    }).join('');
    return '<row r="'+(i+1)+'">'+cells+'</row>';
  }).join('');
  const columns=rows[0].map((label,index)=>{
    const samples=rows.slice(0,24).map(row=>typeof row[index]?.percent==='number'?8:String(row[index]??'').length);
    const width=Math.min(54,Math.max(12,label.length*1.7+4,...samples.map(length=>length+3)));
    return '<col min="'+(index+1)+'" max="'+(index+1)+'" width="'+width+'" customWidth="1"/>';
  }).join('');
  return '<worksheet xmlns="'+MAIN+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+columns+'</cols><sheetData>'+body+'</sheetData></worksheet>';
}
function workbook(name,sheets){
  const contentType='application/vnd.openxmlformats-officedocument.spreadsheetml';
  const override=(part,type)=>'<Override PartName="/'+part+'" ContentType="'+contentType+type+'"/>';
  const relationship=(id,type,target)=>'<Relationship Id="'+id+'" Type="'+OFFICE+'/'+type+'" Target="'+target+'"/>';
  const sheetFiles=sheets.map((_,i)=>'worksheets/sheet'+(i+1)+'.xml');
  const files={
    '[Content_Types].xml':'<Types xmlns="'+TYPES+'"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+
      override('xl/workbook.xml','.sheet.main+xml')+override('xl/styles.xml','.styles+xml')+sheetFiles.map(path=>override('xl/'+path,'.worksheet+xml')).join('')+'</Types>',
    '_rels/.rels':'<Relationships xmlns="'+PACKAGE+'">'+relationship('rId1','officeDocument','xl/workbook.xml')+'</Relationships>',
    'xl/workbook.xml':'<workbook xmlns="'+MAIN+'" xmlns:r="'+OFFICE+'"><bookViews><workbookView/></bookViews><sheets>'+sheets.map((sheet,i)=>'<sheet name="'+xml(sheet.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>',
    'xl/_rels/workbook.xml.rels':'<Relationships xmlns="'+PACKAGE+'">'+sheetFiles.map((path,i)=>relationship('rId'+(i+1),'worksheet',path)).join('')+relationship('rId'+(sheets.length+1),'styles','styles.xml')+'</Relationships>',
    'xl/styles.xml':'<styleSheet xmlns="'+MAIN+'"><fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="10" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'
  };
  sheets.forEach((sheet,i)=>{files['xl/'+sheetFiles[i]]=worksheet(sheet.rows);});
  download(name+'.xlsx',contentType+'.sheet',zip(files));
}
window.AnalysisExport={csv,workbook};
})();
