/* Read-only reuse of the original OPS recharge templates; no new detail layout. */
window.V1OriginalRecharge=function(row,host,mode='detail'){
 const DB={recharges:[row],advertisers:[]},I={x:'<path d="M18 6 6 18M6 6l12 12"/>',check:'<polyline points="20 6 9 17 4 12"/>'};
 const renderer={
  formatDateTime(value, fallbackTime='10:00'){
    const raw=String(value??'').trim();
    if(!raw||raw==='—') return '—';
    if(/^\d{4}-\d{2}-\d{2}$/.test(raw)) return `${raw} ${fallbackTime}`;
    const normalized=raw.replace('T',' ');
    const match=normalized.match(/^(\d{4}-\d{2}-\d{2})\s+(\d{1,2}):(\d{2})/);
    return match?`${match[1]} ${match[2].padStart(2,'0')}:${match[3]}`:raw;
  },
  rechargeStatusBadge(status){
    const map={unpaid:['gray','待上传付款凭证'],pending_review:['amber','待审核'],completed:['green','已完成'],rejected:['red','已驳回']};
    const item=map[status]||['gray',status||'—']; return `<span class="badge ${item[0]}">${item[1]}</span>`;
  },
  rechargeText(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));},
  rcDetailRows(r){
    if(!['manual','wire'].includes(r.paymentMethod)) return '';
    const methodLabel = r.paymentMethod==='manual'?'手动充值':'Wire Transfer';
    const v = x => x?String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])):'<span class="cell-sub">—</span>';
    const advertiser=DB.advertisers.find(a=>a.name===r.adv);
    const isCompleted=r.status==='completed';
    const paymentRows=`
      <div class="form-section-title" style="margin-top:18px">${r.paymentMethod==='manual'?'手动充值信息':'银行电汇信息'}</div>
      <div class="kv-row"><span class="kv-k">付款方</span><span class="kv-v">${v(r.payerName||r.adv)}</span></div>
      <div class="kv-row"><span class="kv-k">银行参考号</span><span class="kv-v mono">${v(r.bankReference||r.recvAddr)}</span></div>
      <div class="kv-row"><span class="kv-k">银行交易日期</span><span class="kv-v mono">${v(r.paymentDate)}</span></div>
      <div class="kv-row"><span class="kv-k">付款证明</span><span class="kv-v">${r.voucher?`<a class="link-btn" onclick="App.openRechargeVoucher('${r.id}')">${v(r.voucher)}</a>`:'<span class="cell-sub">尚未上传</span>'}</span></div>
      <div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v mono">${v(r.reviewedAt)}</span></div>
      <div class="kv-row"><span class="kv-k">审核意见</span><span class="kv-v">${v(r.reason)}</span></div>`;
    return `
      <div class="form-section-title">订单信息</div>
      <div class="kv-row"><span class="kv-k">流水 ID</span><span class="kv-v mono">${r.id}</span></div>
      <div class="kv-row"><span class="kv-k">广告主</span><span class="kv-v">${this.rechargeText(r.adv)}</span></div>
      <div class="kv-row"><span class="kv-k">广告主 ID</span><span class="kv-v mono">${v(r.advertiserId||(advertiser&&advertiser.id))}</span></div>
      <div class="kv-row"><span class="kv-k">订单来源</span><span class="kv-v">${v(r.orderSource||'DSP 账户充值')}</span></div>
      <div class="kv-row"><span class="kv-k">付款方式</span><span class="kv-v">${methodLabel}</span></div>
      <div class="kv-row"><span class="kv-k">申请人</span><span class="kv-v">${v(r.applicant)}</span></div>
      <div class="kv-row"><span class="kv-k">提交时间</span><span class="kv-v mono">${this.formatDateTime(r.time)}</span></div>
      <div class="kv-row"><span class="kv-k">订单状态</span><span class="kv-v">${this.rechargeStatusBadge(r.status)}</span></div>
      <div class="form-section-title" style="margin-top:18px">资金信息</div>
      <div class="kv-row"><span class="kv-k">充值金额</span><span class="kv-v">${fmtMoney(r.amount)} USD</span></div>
      <div class="kv-row"><span class="kv-k">赠送金额</span><span class="kv-v">${fmtMoney(r.bonusAmount||0)} USD</span></div>
      <div class="kv-row"><span class="kv-k">实际到账金额</span><span class="kv-v">${isCompleted?fmtMoney(r.actualAmount||r.amount)+' USD':v(r.actualAmount)}</span></div>
      <div class="kv-row"><span class="kv-k">通道手续费</span><span class="kv-v">${fmtMoney(r.fee||0)} USD</span></div>
      <div class="kv-row"><span class="kv-k">余额入账金额</span><span class="kv-v">${isCompleted?fmtMoney(r.creditedAmount??(Number(r.amount||0)+Number(r.bonusAmount||0)))+' USD':'—'}</span></div>
      ${paymentRows}
      <div class="form-section-title" style="margin-top:18px">处理结果</div>
      <div class="kv-row"><span class="kv-k">支付结果来源</span><span class="kv-v">${v(r.resultSource)}</span></div>
      <div class="kv-row"><span class="kv-k">完成时间</span><span class="kv-v mono">${v(r.completedAt||r.reviewedAt)}</span></div>
      <div class="kv-row"><span class="kv-k">状态说明</span><span class="kv-v">${v(r.note||r.reason)}</span></div>`;
  },
  rechargeVoucherSrc(r){
    if(/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(r.shotData||'')) return r.shotData;
    const esc=value=>String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    const svgText=`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
      <rect width="960" height="640" fill="#eef2f7"/>
      <rect x="90" y="48" width="780" height="544" rx="22" fill="#fff" stroke="#dde3ea"/>
      <rect x="90" y="48" width="780" height="8" rx="4" fill="#4f46e5"/>
      <rect x="134" y="92" width="48" height="48" rx="12" fill="#4f46e5"/>
      <text x="158" y="124" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#fff">54</text>
      <text x="198" y="112" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="20" font-weight="700" fill="#0f1b2d">54Ads Payment Receipt</text>
      <text x="198" y="136" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">客户付款凭证 · ${esc(r.voucher)}</text>
      <line x1="134" y1="172" x2="826" y2="172" stroke="#e9edf2"/>
      <text x="134" y="218" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">PAYMENT AMOUNT</text>
      <text x="134" y="270" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#0f1b2d">${esc(fmtMoney(r.amount))}</text>
      <rect x="134" y="310" width="692" height="1" fill="#e9edf2"/>
      <text x="134" y="354" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">申请编号</text>
      <text x="350" y="354" font-family="Arial,sans-serif" font-size="15" font-weight="600" fill="#0f1b2d">${esc(r.id)}</text>
      <text x="134" y="400" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">付款方</text>
      <text x="350" y="400" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="15" font-weight="600" fill="#0f1b2d">${esc(r.adv)}</text>
      <text x="134" y="446" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">提交时间</text>
      <text x="350" y="446" font-family="Arial,sans-serif" font-size="15" font-weight="600" fill="#0f1b2d">${esc(this.formatDateTime(r.time))}</text>
      <text x="134" y="492" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">收款销售</text>
      <text x="350" y="492" font-family="Arial,sans-serif" font-size="15" font-weight="600" fill="#0f1b2d">${esc(r.sales)}</text>
      <rect x="134" y="530" width="692" height="38" rx="9" fill="#f7f8fb"/>
      <text x="154" y="555" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="12" fill="#5b6b80">此图片为当前项目中的付款凭证预览 Demo</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgText)}`;
  },
  openRechargeVoucher(id){
    const r=DB.recharges.find(x=>x.id===id); if(!r) return;
    const isPdf=/\.pdf$/i.test(r.voucher||'');
    this.modal(`
      <div class="modal-head"><div><h3>付款凭证预览</h3><p>${r.id} · ${this.rechargeText(r.adv)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body" style="background:var(--surface-2);padding:18px">
        <div style="display:flex;align-items:center;justify-content:center;min-height:360px">
          <img src="${this.rechargeVoucherSrc(r)}" alt="${this.rechargeText(r.voucher)} 凭证预览" style="display:block;width:100%;max-height:65vh;object-fit:contain;border-radius:12px;box-shadow:var(--shadow)">
        </div>
      </div>
      <div class="modal-foot"><span class="cell-sub" style="margin-right:auto">${isPdf?'PDF 凭证 · 图片化预览':'图片凭证'} · ${this.rechargeText(r.voucher)}</span><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button></div>`, true);
  },
  openRechargeView(id){
    const r = DB.recharges.find(x=>x.id===id); if(!r || !['manual','wire'].includes(r.paymentMethod)) return;
    this.modal(`
      <div class="modal-head"><div><h3>充值申请详情</h3><p>${r.id} · ${this.rechargeText(r.adv)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        ${this.rcDetailRows(r)}
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button>${['wire','manual'].includes(r.paymentMethod)&&r.status==='pending_review'?`<button class="btn btn-primary" onclick="App.openRechargeReview('${r.id}')">${svg(I.check)}去审核</button>`:''}</div>`);
  },
 modal(html,...args){return host.modal(html.replace(/<button[^>]*onclick="App\.openRechargeReview\('[^']*'\)"[^>]*>[\s\S]*?<\/button>/g,''),...args);}
 };
 return mode==='voucher'?renderer.openRechargeVoucher(row.id):renderer.openRechargeView(row.id);
};
