(() => {
'use strict';
const countryCodes=[
  'CN','HK','MO','TW','JP','KR','SG','MY','TH','VN','ID','PH','IN','PK','BD','LK','KH','LA','MM','NP','KZ',
  'US','CA','MX','BR','AR','CL','CO','PE','EC','UY','CR','PA',
  'GB','DE','FR','IT','ES','PT','NL','BE','CH','AT','SE','NO','DK','FI','IE','PL','CZ','HU','RO','GR','UA','TR',
  'AE','SA','QA','KW','OM','BH','IL','EG','MA','ZA','NG','KE','GH','TN','AU','NZ'
];
const countryNames=new Intl.DisplayNames('zh-CN',{type:'region'});
const countryNamesEn=new Intl.DisplayNames('en',{type:'region'});
const countryAliases={AE:'阿联酋 UAE',GB:'UK 大不列颠',ID:'印尼',US:'USA 美利坚',HK:'中国香港',MO:'中国澳门',TW:'中国台湾',SA:'沙特'};
const searchKey=text=>text.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const options=countryCodes.map(code=>{
  const name=countryNames.of(code);
  return {code,name,search:searchKey([name,countryNamesEn.of(code),code,countryAliases[code]].filter(Boolean).join(' '))};
}).sort((a,b)=>a.name.localeCompare(b.name,'zh-CN'));

window.DspRegionCatalog={options,countryNames,searchKey};
})();
