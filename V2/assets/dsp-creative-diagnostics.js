(function () {
  'use strict';

  const HOUR = 60 * 60 * 1000;
  const MIN_REQUESTS = 20;
  const HIGH_FILTER_RATE = 0.9;
  const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
  const calendar = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'code'
  });

  function localDate(timestamp) {
    const parts = calendar.formatToParts(timestamp);
    const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    return `${year}-${month}-${day}`;
  }

  function timestamp(value) {
    if (typeof value === 'number') return value;
    if (typeof value === 'string' && value) return Date.parse(value);
    return NaN;
  }

  function scheduleState(record = {}, now = Date.now()) {
    const current = timestamp(now);
    if (!Number.isFinite(current)) return 'invalid';
    const today = localDate(current);
    for (const [field, state, outside] of [
      ['end', 'ended', (date, reference) => date < reference],
      ['start', 'upcoming', (date, reference) => date > reference]
    ]) {
      const date = record[field];
      if (!date) continue;
      const parsed = timestamp(date);
      if (!Number.isFinite(parsed)) return 'invalid';
      if (DATE_ONLY.test(date)) {
        if (new Date(parsed).toISOString().slice(0, 10) !== date) return 'invalid';
        if (outside(date, today)) return state;
      } else if (outside(parsed, current)) {
        return state;
      }
    }
    return null;
  }

  function addBudgetCause(causes, record, scope, ongoing, today) {
    const dailySpend = record.dailySpend;
    // 长期计划及其广告组的 budget 字段存储每日分配额。
    const dailyBudget = ongoing && !(record.dailyBudget > 0) ? record.budget : record.dailyBudget;
    const dailyLimits = [record.dailyCap, dailyBudget].filter(limit => Number.isFinite(limit) && limit > 0);
    const dailyLimit = Math.min(...dailyLimits);
    const totalLimit = record.totalBudget ?? record.budget;
    let evidence;
    let title;
    if (!ongoing && Number.isFinite(totalLimit) && totalLimit > 0 &&
        Number.isFinite(record.spend) && record.spend >= totalLimit) {
      title = `${scope}预算已用完`;
      evidence = `累计花费 ${currency.format(record.spend)}，已达到总预算 ${currency.format(totalLimit)}。`;
    } else if (Number.isFinite(dailyLimit) && dailyLimit > 0 && dailySpend?.date === today &&
        Number.isFinite(dailySpend.amount) && dailySpend.amount >= dailyLimit) {
      title = `${scope}已达到日预算`;
      evidence = `今日花费 ${currency.format(dailySpend.amount)}，已达到每日限额 ${currency.format(dailyLimit)}。`;
    }
    if (!evidence) return;
    causes.push({
      code: scope === '广告计划' ? 'PLAN_BUDGET_EXHAUSTED' : 'GROUP_BUDGET_EXHAUSTED',
      title,
      scope,
      evidence,
      action: `检查${scope}预算并按需调整额度。`
    });
  }

  function highFilterRate(filtered, total) {
    return Number.isInteger(total) && total >= MIN_REQUESTS && Number.isInteger(filtered) &&
      filtered <= total && filtered / total >= HIGH_FILTER_RATE;
  }

  function runtimeCauses(stats) {
    const causes = [];
    if (highFilterRate(stats.belowFloor, stats.bidCount)) {
      causes.push({
        code: 'BID_BELOW_FLOOR', title: '出价低于底价', scope: '竞价',
        evidence: `近 24 小时，${stats.bidCount} 次出价中有 ${stats.belowFloor} 次低于流量底价。`,
        action: '查看流量底价和广告组出价，按需调整。'
      });
    }
    if (highFilterRate(stats.targetingFiltered, stats.requests)) {
      causes.push({
        code: 'TARGETING_NARROW', title: '定向范围过窄', scope: '广告组定向',
        evidence: `近 24 小时，${stats.requests} 次流量请求中有 ${stats.targetingFiltered} 次未匹配定向条件。`,
        action: '检查地域、设备、网络和库存范围，按需放宽定向。'
      });
    }
    if (highFilterRate(stats.frequencyLimited, stats.frequencyEligible)) {
      causes.push({
        code: 'FREQUENCY_LIMITED', title: '频次受限', scope: '投放频控',
        evidence: `近 24 小时，${stats.frequencyEligible} 次进入频控校验的请求中有 ${stats.frequencyLimited} 次达到频次上限。`,
        action: '核对投放人群覆盖情况，必要时联系平台核对频控。'
      });
    }
    return causes;
  }

  function evaluate({ creative = {}, group = {}, plan = {}, balance, now = Date.now() } = {}) {
    now = timestamp(now);
    if (!Number.isFinite(now) || plan.status !== 'active' || group.status !== 'active' ||
        plan.syncStatus === 'failed' || group.syncStatus === 'failed' ||
        !['active', 'rejected', 'review'].includes(creative.status)) return null;
    if ([plan, group, creative].some(record => scheduleState(record, now))) return null;
    const today = localDate(now);

    const blockers = [];
    const observations = [];
    if (creative.status === 'rejected') {
      blockers.push({
        code: 'CREATIVE_REJECTED', title: '素材未过审', scope: '广告创意',
        evidence: '创意审核未通过，当前没有可投放的版本。',
        action: '查看创意审核意见，修改后重新提交。'
      });
    } else if (creative.status === 'review') {
      observations.push({
        code: 'CREATIVE_REVIEW', title: '等待素材审核', scope: '广告创意',
        evidence: '当前创意已提交审核，审核通过后可参与投放。',
        action: '审核完成后查看投放状态。'
      });
    }

    if (Number.isFinite(balance) && balance <= 0) {
      blockers.push({
        code: 'BALANCE_EXHAUSTED', title: '账户可用余额不足', scope: '广告主体',
        evidence: `当前可用投放余额为 ${currency.format(balance)}。`,
        action: '充值后查看可用余额及投放状态。'
      });
    }
    const ongoing = plan.duration === 'ongoing' || (!plan.duration && plan.period === '长期投放');
    addBudgetCause(blockers, plan, '广告计划', ongoing, today);
    addBudgetCause(blockers, group, '广告组', ongoing || group.periodType === 'ongoing', today);

    // 只使用覆盖近 24 小时的创意统计。累计指标无法解释当前的投放情况。
    const stats = creative.deliveryStats24h;
    const statsEnd = timestamp(stats?.endAt);
    const confirmedZero = stats?.spend === 0 && statsEnd <= now && statsEnd >= now - HOUR;
    if (creative.status === 'active' && confirmedZero) observations.push(...runtimeCauses(stats));
    if (blockers.length) return { tone: 'red', label: '投放受阻', causes: [...blockers, ...observations] };
    if (creative.status === 'review') return { tone: 'gray', label: '审核中', causes: observations };
    if (!confirmedZero) return null;

    const billingModel = creative.billingModel ?? creative.costModel ?? group.billingModel ?? group.costModel ??
      plan.billingModel ?? plan.costModel;
    if (/^CPA$/i.test(billingModel) && Number.isInteger(stats.impressions) && stats.impressions > 0 &&
        stats.conversions === 0) {
      return { tone: 'gray', label: '已投放', causes: [{
        code: 'WAITING_CONVERSION', title: '待转化', scope: '转化结算',
        evidence: `近 24 小时已产生 ${stats.impressions} 次曝光，有效转化为 0。当前按有效转化结算。`,
        action: '等待转化结果，或检查转化事件和回传日志。'
      }] };
    }

    if (observations.length) return { tone: 'amber', label: '暂无消耗', causes: observations };

    let evidence = '近 24 小时暂无消耗，请求样本尚未齐全。';
    if (Number.isInteger(stats.requests) && stats.requests >= 0) {
      const details = stats.requests >= MIN_REQUESTS ? '暂未识别到明确的投放阻碍。' : '暂未收到足够样本以判断原因。';
      evidence = `近 24 小时已收到 ${stats.requests} 次流量请求，${details}`;
    }
    return { tone: 'gray', label: '暂无消耗', causes: [{
      code: 'WAITING_DATA', title: '待观察', scope: '广告创意',
      evidence,
      action: '等待更多投放数据后重新查看。'
    }] };
  }

  window.CreativeDeliveryDiagnostics = { evaluate, scheduleState };
})();
