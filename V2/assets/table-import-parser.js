/* 表格导入只读取展示值。SheetJS CE 0.20.3 本地依赖见 assets/vendor/。 */
(()=>{
'use strict';
const limits=Object.freeze({maxBytes:10*1024*1024,maxRows:20001,maxDataRows:20000,maxColumns:100,maxSheets:20,maxCells:500000,maxCellChars:10000,maxUncompressedBytes:64*1024*1024});
const supported=new Set(['xlsx','xls','csv','cvs']);
function fail(message){throw new Error(message);}
function asBytes(value){
  if(value instanceof ArrayBuffer||Object.prototype.toString.call(value)==='[object ArrayBuffer]')return new Uint8Array(value);
  if(ArrayBuffer.isView(value))return new Uint8Array(value.buffer,value.byteOffset,value.byteLength);
  fail('无法读取文件内容，请重新选择文件。');
}
function checkBytes(bytes){if(!bytes.byteLength)fail('文件为空，请选择包含名单项目的表格。');if(bytes.byteLength>limits.maxBytes)fail('文件超过 10 MB，请拆分后导入。');}
function library(){const value=window.XLSX;if(!value?.read||!value?.utils)fail('Excel 解析组件未加载，请刷新页面后重试。');return value;}
function textDecoder(encoding,bytes){return new TextDecoder(encoding,{fatal:true}).decode(bytes);}
function decodeCSV(bytes,warnings){
  let text;
  try{
    if(bytes[0]===0xFF&&bytes[1]===0xFE)text=textDecoder('utf-16le',bytes);
    else if(bytes[0]===0xFE&&bytes[1]===0xFF)text=textDecoder('utf-16be',bytes);
    else {
      const sample=bytes.subarray(0,Math.min(512,bytes.length));let even=0,odd=0;
      sample.forEach((value,index)=>{if(!value)(index%2?odd++:even++);});
      if(odd>sample.length*.2&&even<sample.length*.05)text=textDecoder('utf-16le',bytes);
      else if(even>sample.length*.2&&odd<sample.length*.05)text=textDecoder('utf-16be',bytes);
      else try{text=textDecoder('utf-8',bytes);}catch{text=textDecoder('gb18030',bytes);warnings.push('CSV 已按 GB18030 编码读取。');}
    }
  }catch{fail('CSV 编码无法识别，请将文件另存为 UTF-8 CSV 后重试。');}
  text=text.replace(/^\uFEFF/,'');
  if(text.includes('\u0000'))fail('文件不是有效的 CSV 文本，请检查文件格式。');
  return text;
}
function delimiterFor(text){
  const candidates=[',',';','\t','|'],counts=candidates.map(()=>[]);let row=Array(4).fill(0),quoted=false,records=0;
  for(let index=0;index<text.length&&records<20;index++){
    const value=text[index];
    if(value==='"'){if(quoted&&text[index+1]==='"')index++;else quoted=!quoted;continue;}
    if(quoted)continue;
    if(value==='\r'||value==='\n'){
      counts.forEach((values,position)=>values.push(row[position]));row=Array(4).fill(0);records++;if(value==='\r'&&text[index+1]==='\n')index++;
    }else {const position=candidates.indexOf(value);if(position>=0)row[position]++;}
  }
  if(!records||row.some(Boolean))counts.forEach((values,position)=>values.push(row[position]));
  let best=0,bestScore=-1;
  counts.forEach((values,position)=>{const nonzero=values.filter(value=>value>0);if(!nonzero.length)return;const frequencies=new Map();nonzero.forEach(value=>frequencies.set(value,(frequencies.get(value)||0)+1));const score=Math.max(...frequencies.values())*1000+nonzero.reduce((sum,value)=>sum+value,0);if(score>bestScore){bestScore=score;best=position;}});
  return candidates[best];
}
function trimSheet(name,rows,rowNumbers){
  while(rows.length&&rows[rows.length-1].every(value=>!value.trim())){rows.pop();rowNumbers.pop();}
  let columnCount=0;
  for(const row of rows)for(let column=row.length-1;column>=columnCount;column--)if(row[column].trim()){columnCount=column+1;break;}
  for(const row of rows){row.length=columnCount;for(let column=0;column<columnCount;column++)row[column]??='';}
  return {name,rows,rowNumbers,columnCount};
}
function parseCSV(bytes,warnings){
  let text=decodeCSV(bytes,warnings),firstLine=1,delimiter;
  const directive=/^sep=([,;\t|])(?:\r\n|\r|\n)/i.exec(text);
  if(directive){delimiter=directive[1];text=text.slice(directive[0].length);firstLine=2;}else delimiter=delimiterFor(text);
  const rows=[],rowNumbers=[];let row=[],field='',state='start',line=firstLine,rowLine=line,cells=0;
  const endField=()=>{if(field.length>limits.maxCellChars)fail(`第 ${rowLine} 行的单元格过长，请缩短内容后重试。`);row.push(field);field='';state='start';if(row.length>limits.maxColumns)fail('表格超过 100 列，请保留需要导入的列后重试。');};
  const endRow=()=>{endField();cells+=row.length;if(cells>limits.maxCells)fail('表格范围过大，请保留需要导入的列或拆分后重试。');rows.push(row);rowNumbers.push(rowLine);row=[];if(rows.length>limits.maxRows)fail('表格超过 20,001 行，请拆分后导入。');};
  for(let index=0;index<text.length;index++){
    const value=text[index],newline=value==='\n'||value==='\r';
    if(state==='quoted'){
      if(value==='"'){if(text[index+1]==='"'){field+='"';index++;}else state='closed';}
      else if(newline){field+='\n';line++;if(value==='\r'&&text[index+1]==='\n')index++;}
      else field+=value;
    }else if(value===delimiter)endField();
    else if(newline){endRow();line++;rowLine=line;if(value==='\r'&&text[index+1]==='\n')index++;}
    else if(state==='closed'){if(value!==' '&&value!=='\t')fail(`CSV 第 ${line} 行的引号格式不正确。`);}
    else if(value==='"'){if(state!=='start')fail(`CSV 第 ${line} 行的引号格式不正确。`);state='quoted';}
    else {field+=value;state='plain';}
    if(field.length>limits.maxCellChars)fail(`第 ${rowLine} 行的单元格过长，请缩短内容后重试。`);
  }
  if(state==='quoted')fail(`CSV 第 ${rowLine} 行存在未闭合的引号。`);
  if(field||row.length||state!=='start')endRow();
  const sheet=trimSheet('CSV 数据',rows,rowNumbers);if(!sheet.columnCount)fail('表格中没有可读取的数据。');
  return {sheetNames:[sheet.name],sheets:[sheet],warnings};
}
function little16(bytes,offset){return bytes[offset]|bytes[offset+1]<<8;}
function little32(bytes,offset){return (bytes[offset]|bytes[offset+1]<<8|bytes[offset+2]<<16|bytes[offset+3]<<24)>>>0;}
async function checkZip(bytes){
  let end=-1;for(let offset=bytes.length-22;offset>=Math.max(0,bytes.length-65557);offset--)if(little32(bytes,offset)===0x06054B50&&offset+22+little16(bytes,offset+20)===bytes.length){end=offset;break;}
  if(end<0)fail('Excel 文件已损坏，请重新保存后重试。');
  const count=little16(bytes,end+10),directorySize=little32(bytes,end+12),directoryOffset=little32(bytes,end+16);
  if(little16(bytes,end+4)||little16(bytes,end+6)||little16(bytes,end+8)!==count||count===65535||directoryOffset===0xFFFFFFFF||directorySize===0xFFFFFFFF)fail('暂不支持分卷或 ZIP64 Excel 文件，请另存为标准 XLSX 后重试。');
  if(count>4096||directoryOffset+directorySize>end)fail('Excel 文件结构异常或内容过多，请另存后重试。');
  const entries=[],names=new Set();let cursor=directoryOffset,total=0;
  for(let index=0;index<count;index++){
    if(cursor+46>directoryOffset+directorySize||little32(bytes,cursor)!==0x02014B50)fail('Excel 文件目录已损坏。');
    const flags=little16(bytes,cursor+8),method=little16(bytes,cursor+10),compressed=little32(bytes,cursor+20),uncompressed=little32(bytes,cursor+24),nameLength=little16(bytes,cursor+28),extraLength=little16(bytes,cursor+30),commentLength=little16(bytes,cursor+32),local=little32(bytes,cursor+42);
    const next=cursor+46+nameLength+extraLength+commentLength;if(next>directoryOffset+directorySize)fail('Excel 文件目录已损坏。');
    const name=new TextDecoder('utf-8').decode(bytes.subarray(cursor+46,cursor+46+nameLength));
    if(flags&1)fail('文件已加密，请先解除密码后导入。');
    if(![0,8].includes(method)||compressed===0xFFFFFFFF||uncompressed===0xFFFFFFFF||local===0xFFFFFFFF)fail('暂不支持此 Excel 压缩格式，请另存为标准 XLSX 后重试。');
    if(names.has(name)||name.includes('\u0000')||/^[\\/]/.test(name)||name.split(/[\\/]/).includes('..'))fail('Excel 文件目录结构异常。');
    names.add(name);total+=uncompressed;
    if(total>limits.maxUncompressedBytes||uncompressed>32*1024*1024)fail('Excel 解压后内容过大，请拆分或另存精简表格后导入。');
    if(local+30>directoryOffset||little32(bytes,local)!==0x04034B50)fail('Excel 文件内容已损坏。');
    const dataOffset=local+30+little16(bytes,local+26)+little16(bytes,local+28);
    if(dataOffset+compressed>directoryOffset)fail('Excel 文件内容已损坏。');
    entries.push({method,compressed,uncompressed,dataOffset});cursor=next;
  }
  if(cursor!==directoryOffset+directorySize||!names.has('xl/workbook.xml')||!names.has('[Content_Types].xml'))fail('文件不是标准 XLSX 工作簿，请检查格式。');
  let nativeInflate=true;
  try{if(typeof Blob==='undefined')nativeInflate=false;else new DecompressionStream('deflate-raw');}catch{nativeInflate=false;}
  if(!nativeInflate)return; // 旧浏览器由本地 SheetJS 兼容解压；上述目录和预算校验仍执行。
  for(const entry of entries){
    if(entry.method===0){if(entry.compressed!==entry.uncompressed)fail('Excel 文件内容长度异常。');continue;}
    const stream=new DecompressionStream('deflate-raw');
    const reader=new Blob([bytes.subarray(entry.dataOffset,entry.dataOffset+entry.compressed)]).stream().pipeThrough(stream).getReader();let size=0;
    try{
      while(true){const part=await reader.read();if(part.done)break;size+=part.value.byteLength;if(size>entry.uncompressed||size>32*1024*1024){await reader.cancel();fail('Excel 解压后内容异常，请重新保存文件后导入。');}}
      if(size!==entry.uncompressed)fail('Excel 文件内容长度异常。');
    }catch(error){try{await reader.cancel();}catch{}if(error.message?.startsWith('Excel'))throw error;fail('Excel 文件解压失败，请重新保存后重试。');}
  }
}
function excelValue(cell,counters){
  if(!cell||cell.t==='z')return '';
  if(cell.t==='e'){counters.errors++;return '';}
  if(cell.f!==undefined&&cell.v===undefined){counters.uncached++;return '';}
  if(cell.v===undefined||cell.v===null)return '';
  if(typeof cell.v==='number'&&Number.isInteger(cell.v)&&Math.abs(cell.v)>=1e15)counters.precision++;
  const value=String(typeof cell.w==='string'?cell.w:cell.v);
  if(value.length>limits.maxCellChars)fail('表格单元格内容过长，请缩短内容后导入。');
  return value;
}
async function parseExcel(extension,bytes,warnings){
  const zip=bytes[0]===0x50&&bytes[1]===0x4B,ole=bytes[0]===0xD0&&bytes[1]===0xCF&&bytes[2]===0x11&&bytes[3]===0xE0;
  if(extension==='xlsx'){if(!zip)fail(ole?'Excel 文件可能已加密，请解除密码后另存为 XLSX。':'文件不是有效的 XLSX 工作簿。');await checkZip(bytes);}
  else if(!ole&&!(bytes[0]===9&&[0,2,4,8].includes(bytes[1])))fail('文件不是标准 XLS 工作簿，请另存为 XLSX 或 CSV 后重试。');
  const X=library();let workbook;
  try{
    const metadata=X.read(bytes,{type:'array',bookSheets:true,bookProps:true,cellHTML:false,bookVBA:false});
    if(!metadata.SheetNames?.length)fail('工作簿没有可读取的工作表。');
    if(metadata.SheetNames.length>limits.maxSheets)fail('工作簿超过 20 个工作表，请保留需要导入的工作表后重试。');
    workbook=X.read(bytes,{type:'array',raw:true,cellFormula:true,cellHTML:false,cellText:true,cellDates:false,bookVBA:false,sheetRows:limits.maxRows+1});
  }catch(error){if(/密码|加密|password|encrypt/i.test(error.message||''))fail('文件已加密，请先解除密码后导入。');if(/工作簿|工作表/.test(error.message||''))throw error;fail('Excel 文件无法解析，请检查文件是否损坏并重新保存。');}
  const sheets=[],counters={errors:0,uncached:0,precision:0};let cells=0;
  for(const name of workbook.SheetNames){
    const worksheet=workbook.Sheets[name],ref=worksheet?.['!fullref']||worksheet?.['!ref'];
    if(!ref){sheets.push({name,rows:[],rowNumbers:[],columnCount:0});continue;}
    let range;try{range=X.utils.decode_range(ref);}catch{fail(`工作表「${name}」的数据范围无效。`);}
    if(!Number.isInteger(range.e.r)||!Number.isInteger(range.e.c)||range.e.r<0||range.e.c<0)fail(`工作表「${name}」的数据范围无效。`);
    if(range.e.r>=limits.maxRows)fail(`工作表「${name}」超过 20,001 行，请拆分后导入。`);
    if(range.e.c>=limits.maxColumns)fail(`工作表「${name}」超过 100 列，请保留需要导入的列后重试。`);
    cells+=(range.e.r+1)*(range.e.c+1);if(cells>limits.maxCells)fail('表格范围过大，请保留需要导入的列或拆分后重试。');
    const rows=[],rowNumbers=[];
    for(let row=0;row<=range.e.r;row++){
      const values=[];for(let column=0;column<=range.e.c;column++)values.push(excelValue(worksheet[X.utils.encode_cell({r:row,c:column})],counters));
      rows.push(values);rowNumbers.push(row+1);
    }
    sheets.push(trimSheet(name,rows,rowNumbers));
  }
  if(!sheets.some(sheet=>sheet.columnCount))fail('表格中没有可读取的数据。');
  if(counters.errors)warnings.push(`${counters.errors} 个 Excel 错误单元格已按空值处理。`);
  if(counters.uncached)warnings.push(`${counters.uncached} 个公式单元格没有已保存的计算结果，已按空值处理。`);
  if(counters.precision)warnings.push('表格包含超过 15 位的数字，Excel 可能已丢失精度；编号请使用文本格式。');
  return {sheetNames:sheets.map(sheet=>sheet.name),sheets,warnings};
}
async function parseArrayBuffer(name,buffer){
  const extension=String(name||'').split('.').pop().toLowerCase();if(!supported.has(extension))fail('请选择 Excel（.xlsx、.xls）或 CSV（.csv）文件。');
  const bytes=asBytes(buffer);checkBytes(bytes);const warnings=[];
  return extension==='csv'||extension==='cvs'?parseCSV(bytes,warnings):parseExcel(extension,bytes,warnings);
}
async function parse(file){
  if(!file||typeof file.arrayBuffer!=='function')fail('请先选择需要导入的表格文件。');
  if(file.size>limits.maxBytes)fail('文件超过 10 MB，请拆分后导入。');
  let buffer;try{buffer=await file.arrayBuffer();}catch{fail('文件读取失败，请重新选择文件。');}
  return parseArrayBuffer(file.name,buffer);
}
window.ListTableParser={parse,parseArrayBuffer,limits};
})();
