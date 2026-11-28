/* Original DSP agreement preview reused by OPS. */
window.V1AgreementPreview=function(account,host){
 const DB={profile:{account}},I={x:'<path d="M18 6 6 18M6 6l12 12"/>'};
 const renderer={
  accessAgreementClass(A){
    const value=A?.clientClass||A?.accessAgreement?.version;return value==='A2'?'A2':'A1';
  },
  accessAgreementDefinition(A){
    const version=this.accessAgreementClass(A),fallback={version:'A1',label:'A1 直签合同',badge:'Direct Execution',title:'Advertising Delivery and Traffic Promotion Services Agreement (A1 — Direct Execution)',lead:[],clauses:[],annex:null};
    return window.DspAgreements?.[version]||window.DspAgreements?.A1||fallback;
  },
  previewAccessAgreement(){
    const A=DB.profile.account||{},definition=this.accessAgreementDefinition(A),e=v=>this.accountEsc(v||'—');
    const company=e(A.companyName),version=definition.version,date=e(new Date().toLocaleDateString('zh-CN'));
    const clientAddress=e([A.buildingNo,A.street,A.city,A.state,A.postalCode,A.country].filter(Boolean).join(', ')||'______________________________');
    const clientSignatory=e(A.authorizedPersonName||A.directorName||A.legalRepresentative||'________________');
    const clientContact=e([A.contactPerson||((A.firstName||A.lastName)?`${A.firstName||''} ${A.lastName||''}`.trim():''),A.email].filter(Boolean).join(' · ')||'________________');
    const clauseHtml=definition.clauses.map((clause,index)=>`<section id="agreement-clause-${index+1}"><h4>${e(clause.title)}</h4>${clause.paragraphs.map(paragraph=>`<p>${e(paragraph)}</p>`).join('')}</section>`).join('');
    const clauseIndex=definition.clauses.map((clause,index)=>`<a href="#agreement-clause-${index+1}">${e(clause.title)}</a>`).join('');
    const leadHtml=definition.lead.map(paragraph=>`<p>${e(paragraph)}</p>`).join('');
    const annex=definition.annex,annexHtml=annex?`<section class="agreement-preview-annex"><h4>${e(annex.title)}</h4><p>${e(annex.lead)}</p><div class="agreement-annex-scroll"><table><thead><tr>${annex.headers.map(header=>`<th>${e(header)}</th>`).join('')}</tr></thead><tbody>${annex.rows.map(row=>`<tr>${row.map(cell=>`<td>${e(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="agreement-annex-confirm">${e(annex.confirmation)}</p></section>`:'';
    this.modal(`<div class="modal-head"><div><h3>${version} 协议预览</h3><p>${e(definition.label)} · 签署前请阅读并确认完整内容</p></div><div class="spacer"></div><button type="button" class="icon-btn agreement-preview-size-btn" onclick="App.toggleAgreementPreviewSize(this)" title="最大化" aria-label="最大化协议预览">${svg('<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>')}</button><button type="button" class="icon-btn" onclick="App.closeModal()" title="关闭" aria-label="关闭协议预览">${svg(I.x)}</button></div><div class="modal-body agreement-preview"><article class="agreement-preview-paper"><header class="agreement-preview-cover"><span class="agreement-preview-mark">ADMARQ</span><span class="badge blue">${version} · ${e(definition.badge)}</span><h2>${e(definition.title)}</h2><p>Agreement version ${version} · Previewed ${date}</p></header><div class="agreement-preview-parties"><section><h3>Party A (the Client)</h3><dl><div><dt>Name</dt><dd>${company}</dd></div><div><dt>Registration number</dt><dd>${e(A.registrationNo||'________________')}</dd></div><div><dt>Registered address</dt><dd>${clientAddress}</dd></div><div><dt>Legal representative / authorised signatory</dt><dd>${clientSignatory}</dd></div><div><dt>Contact person and email</dt><dd>${clientContact}</dd></div></dl></section><section><h3>Party B (the Service Provider)</h3><dl><div><dt>Name</dt><dd>Admarq Platform</dd></div><div><dt>Registration number</dt><dd>________________</dd></div><div><dt>Registered address</dt><dd>______________________________</dd></div><div><dt>Legal representative / authorised signatory</dt><dd>________________</dd></div><div><dt>Contact person and email</dt><dd>________________</dd></div></dl></section></div><div class="agreement-preview-lead">${leadHtml}</div><details class="agreement-preview-index"><summary>Clauses overview · ${definition.clauses.length} clauses</summary><nav>${clauseIndex}</nav></details>${clauseHtml}<p class="agreement-signature-follows">(Signature page follows)</p><div class="agreement-preview-sign"><div><span>Party A (the Client)</span><b>${company}</b><small>Authorised signatory: ________________________</small><small>Name and title: ____________________________</small><small>Company seal (if applicable):</small><small>Date of execution: _________________________</small><small>Method of execution: □ paper, seal/signature · □ e-signing platform · □ scan / PDF · □ facsimile</small></div><div><span>Party B (the Service Provider)</span><b>Admarq Platform</b><small>Authorised signatory: ________________________</small><small>Name and title: ____________________________</small><small>Company seal (if applicable):</small><small>Date of execution: _________________________</small><small>Method of execution: □ paper, seal/signature · □ e-signing platform · □ scan / PDF · □ facsimile</small></div></div>${annexHtml}</article></div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.closeModal()">关闭预览</button></div>`,true);
    document.querySelector('#modalMask .modal')?.classList.add('agreement-preview-modal');
  },
  toggleAgreementPreviewSize(button){
    const modal=document.querySelector('#modalMask .agreement-preview-modal');
    if(!modal)return;
    const maximized=modal.classList.toggle('is-maximized');
    button.title=maximized?'还原':'最大化';
    button.setAttribute('aria-label',`${maximized?'还原':'最大化'}协议预览`);
    button.innerHTML=maximized?svg('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'):svg('<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>');
  },
 accountEsc:host.kycFileEsc.bind(host),modal:host.modal.bind(host)
 };
 host.toggleAgreementPreviewSize=renderer.toggleAgreementPreviewSize.bind(renderer);
 return renderer.previewAccessAgreement();
};
