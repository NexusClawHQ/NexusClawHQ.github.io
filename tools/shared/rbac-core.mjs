/**
 * NexusClaw 5-Layer RBAC (Org > Object > Field > Record > Action)
 * & Regional Data Warehouse SQL Row-Level Isolation Engine
 * Pure ES module (zero dependencies, browser & Node.js 22+ compatible).
 */

export const REGIONS = [
  { code: 'EAST', label: '华东大区 (EAST)' },
  { code: 'SOUTH', label: '华南大区 (SOUTH)' },
  { code: 'NORTH', label: '华北大区 (NORTH)' },
  { code: 'HQ', label: '集团总部 (HQ)' }
];

export const ROLES = [
  { id: 'store_advisor', label: '一线导购 / 区域销售', tier: 'frontline', defaultRegion: 'EAST' },
  { id: 'after_sales_engineer', label: '售后工程师', tier: 'operations', defaultRegion: 'SOUTH' },
  { id: 'regional_director', label: '大区主管', tier: 'regional', defaultRegion: 'EAST' },
  { id: 'hq_compliance_analyst', label: '总部合规 / 运营分析师', tier: 'hq', defaultRegion: 'HQ' }
];

export const OBJECTS = [
  {
    id: 'sales_dw_orders',
    label: '数仓销售订单宽表',
    table: 'dw_prod.dws_sales_orders',
    description: '阿里云数仓跨区域销售分析宽表，含金额、毛利率、返利与脱敏客户联络字段。',
    fields: [
      { name: 'order_id', label: '订单主编号', sensitivity: 'public' },
      { name: 'region_code', label: '所属大区', sensitivity: 'public' },
      { name: 'store_id', label: '所属门店/网点', sensitivity: 'internal' },
      { name: 'owner_id', label: '归属负责人', sensitivity: 'internal' },
      { name: 'order_amount', label: '订单成交额', sensitivity: 'internal' },
      { name: 'gross_margin_rate', label: '毛利率', sensitivity: 'commercial_secret' },
      { name: 'distributor_rebate', label: '渠道返利额', sensitivity: 'commercial_secret' },
      { name: 'customer_phone', label: '客户联系电话', sensitivity: 'pii' }
    ]
  },
  {
    id: 'customer_archive',
    label: '结构化客户归档表',
    table: 'biz_prod.t_customer_archive',
    description: '门店与销售对话沉淀后的结构化客户档案，含身份核验与跟进阶段。',
    fields: [
      { name: 'archive_id', label: '归档主键', sensitivity: 'public' },
      { name: 'region_code', label: '所属大区', sensitivity: 'public' },
      { name: 'store_id', label: '归属门店', sensitivity: 'internal' },
      { name: 'owner_id', label: '建档导购/销售', sensitivity: 'internal' },
      { name: 'intent_stage', label: '意向阶段', sensitivity: 'internal' },
      { name: 'budget_band', label: '预算区间', sensitivity: 'internal' },
      { name: 'customer_name', label: '客户姓名', sensitivity: 'pii' },
      { name: 'customer_phone', label: '客户手机号', sensitivity: 'pii' },
      { name: 'id_card_no', label: '身份证号', sensitivity: 'pii' }
    ]
  },
  {
    id: 'after_sales_ticket',
    label: '售后工单主表',
    table: 'biz_prod.t_after_sales_ticket',
    description: '先进制造与医疗/家居设备售后工单，涉及设备序列号、故障诊断与退款金额。',
    fields: [
      { name: 'ticket_id', label: '工单编号', sensitivity: 'public' },
      { name: 'region_code', label: '服务大区', sensitivity: 'public' },
      { name: 'store_id', label: '服务网点', sensitivity: 'internal' },
      { name: 'owner_id', label: '责任工程师', sensitivity: 'internal' },
      { name: 'device_serial', label: '设备序列号', sensitivity: 'internal' },
      { name: 'fault_summary', label: '故障结构化摘要', sensitivity: 'internal' },
      { name: 'customer_phone', label: '报修人电话', sensitivity: 'pii' },
      { name: 'refund_amount', label: '拟赔付/退款额', sensitivity: 'commercial_secret' }
    ]
  },
  {
    id: 'design_vr_plan',
    label: '定制设计方案 / VR 图纸库',
    table: 'biz_prod.t_design_vr_plan',
    description: '定制家居量尺户型、BOM 成本估算、安装地址与 VR 渲染链接。',
    fields: [
      { name: 'plan_id', label: '方案编号', sensitivity: 'public' },
      { name: 'region_code', label: '所属大区', sensitivity: 'public' },
      { name: 'store_id', label: '所属门店', sensitivity: 'internal' },
      { name: 'owner_id', label: '主案设计师/导购', sensitivity: 'internal' },
      { name: 'house_layout', label: '户型结构摘要', sensitivity: 'internal' },
      { name: 'render_url', label: 'VR 方案预览链接', sensitivity: 'internal' },
      { name: 'bom_cost_estimate', label: 'BOM 出厂成本估算', sensitivity: 'commercial_secret' },
      { name: 'customer_address', label: '详细安装地址', sensitivity: 'pii' }
    ]
  }
];

export const RECORD_SCOPES = [
  {
    id: 'self_only',
    label: '仅本人负责记录 (self_only)',
    sqlTemplate: "region_code = :ctx_region AND owner_id = :ctx_user_id",
    description: '仅可访问本大区且归属自己负责的明细行。'
  },
  {
    id: 'store_only',
    label: '仅本门店/网点记录 (store_only)',
    sqlTemplate: "region_code = :ctx_region AND store_id = :ctx_store_id",
    description: '允许查看本门店/网点内协作记录，阻断跨门店与跨大区访问。'
  },
  {
    id: 'region_only',
    label: '仅本大区记录 (region_only)',
    sqlTemplate: "region_code = :ctx_region",
    description: '允许访问当前大区全部记录，严格隔离其他大区数据。'
  },
  {
    id: 'assigned_regions',
    label: '授权大区集合 (assigned_regions)',
    sqlTemplate: "region_code IN (:ctx_allowed_regions)",
    description: '按策略中显式勾选的授权大区集合执行行级过滤。'
  },
  {
    id: 'all_regions',
    label: '跨区域全局视图 (all_regions · 仅限总部)',
    sqlTemplate: "1 = 1 /* HQ audited global scope */",
    description: '仅限总部合规/经营分析角色，需配合字段掩码与全链路审计。'
  }
];

export const ACTIONS = [
  { id: 'read', label: '明细查询 (read)', risk: 'low' },
  { id: 'analyze', label: '聚合分析 / BI (analyze)', risk: 'low' },
  { id: 'write_with_hitl', label: '受控写回 (write_with_hitl)', risk: 'high' },
  { id: 'export', label: '批量导出 (export)', risk: 'high' }
];

export const ACTION_MODES = [
  { id: 'allow', label: '直接允许' },
  { id: 'hitl_required', label: '人工审批 (HITL)' },
  { id: 'deny', label: '禁止' }
];

export const FIELD_MODES = [
  { id: 'allow', label: '明文可见' },
  { id: 'mask', label: '脱敏掩码' },
  { id: 'deny', label: '列裁剪禁止' }
];

export const SQL_DIALECTS = [
  { id: 'postgres', label: 'PostgreSQL (RLS + 视图)' },
  { id: 'maxcompute_odps', label: '阿里云 MaxCompute / ODPS' },
  { id: 'clickhouse', label: 'ClickHouse (参数化视图)' }
];

const SAFE_IDENT_RE = /^[a-zA-Z_][a-zA-Z0-9_.]*$/;
const SAFE_REGION_RE = /^[A-Z_]{2,16}$/;

function assertSafeIdentifier(ident) {
  if (!SAFE_IDENT_RE.test(String(ident ?? ''))) {
    throw new Error(`Unsafe SQL identifier rejected: ${ident}`);
  }
  return ident;
}

function buildFieldRules(objectId, overrides = {}) {
  const obj = OBJECTS.find((o) => o.id === objectId);
  const rules = {};
  for (const f of obj.fields) {
    if (overrides[f.name]) {
      rules[f.name] = overrides[f.name];
    } else if (f.sensitivity === 'pii') {
      rules[f.name] = 'mask';
    } else if (f.sensitivity === 'commercial_secret') {
      rules[f.name] = 'deny';
    } else {
      rules[f.name] = 'allow';
    }
  }
  return rules;
}

function buildBasePolicy(meta, roleOverrides = {}) {
  const defaults = {
    store_advisor: {
      allowedRegions: ['EAST', 'SOUTH', 'NORTH'],
      objects: {
        sales_dw_orders: {
          enabled: true,
          recordScope: 'store_only',
          fields: buildFieldRules('sales_dw_orders'),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'deny', export: 'deny' }
        },
        customer_archive: {
          enabled: true,
          recordScope: 'self_only',
          fields: buildFieldRules('customer_archive', { customer_name: 'allow', customer_phone: 'mask', id_card_no: 'deny' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'hitl_required', export: 'deny' }
        },
        after_sales_ticket: {
          enabled: true,
          recordScope: 'store_only',
          fields: buildFieldRules('after_sales_ticket', { refund_amount: 'deny' }),
          actions: { read: 'allow', analyze: 'deny', write_with_hitl: 'hitl_required', export: 'deny' }
        },
        design_vr_plan: {
          enabled: true,
          recordScope: 'store_only',
          fields: buildFieldRules('design_vr_plan', { bom_cost_estimate: 'deny', customer_address: 'mask' }),
          actions: { read: 'allow', analyze: 'deny', write_with_hitl: 'hitl_required', export: 'deny' }
        }
      }
    },
    after_sales_engineer: {
      allowedRegions: ['EAST', 'SOUTH', 'NORTH'],
      objects: {
        sales_dw_orders: {
          enabled: false,
          recordScope: 'region_only',
          fields: buildFieldRules('sales_dw_orders'),
          actions: { read: 'deny', analyze: 'deny', write_with_hitl: 'deny', export: 'deny' }
        },
        customer_archive: {
          enabled: true,
          recordScope: 'region_only',
          fields: buildFieldRules('customer_archive', { customer_phone: 'mask', id_card_no: 'deny' }),
          actions: { read: 'allow', analyze: 'deny', write_with_hitl: 'deny', export: 'deny' }
        },
        after_sales_ticket: {
          enabled: true,
          recordScope: 'region_only',
          fields: buildFieldRules('after_sales_ticket', { customer_phone: 'mask', refund_amount: 'allow' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'hitl_required', export: 'deny' }
        },
        design_vr_plan: {
          enabled: true,
          recordScope: 'region_only',
          fields: buildFieldRules('design_vr_plan', { bom_cost_estimate: 'deny', customer_address: 'mask' }),
          actions: { read: 'allow', analyze: 'deny', write_with_hitl: 'deny', export: 'deny' }
        }
      }
    },
    regional_director: {
      allowedRegions: ['EAST', 'SOUTH', 'NORTH'],
      objects: {
        sales_dw_orders: {
          enabled: true,
          recordScope: 'region_only',
          fields: buildFieldRules('sales_dw_orders', { gross_margin_rate: 'allow', distributor_rebate: 'mask', customer_phone: 'mask' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'deny', export: 'hitl_required' }
        },
        customer_archive: {
          enabled: true,
          recordScope: 'region_only',
          fields: buildFieldRules('customer_archive', { customer_name: 'allow', customer_phone: 'allow', id_card_no: 'mask' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'hitl_required', export: 'hitl_required' }
        },
        after_sales_ticket: {
          enabled: true,
          recordScope: 'region_only',
          fields: buildFieldRules('after_sales_ticket', { customer_phone: 'allow', refund_amount: 'allow' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'hitl_required', export: 'hitl_required' }
        },
        design_vr_plan: {
          enabled: true,
          recordScope: 'region_only',
          fields: buildFieldRules('design_vr_plan', { bom_cost_estimate: 'allow', customer_address: 'mask' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'hitl_required', export: 'deny' }
        }
      }
    },
    hq_compliance_analyst: {
      allowedRegions: ['EAST', 'SOUTH', 'NORTH', 'HQ'],
      objects: {
        sales_dw_orders: {
          enabled: true,
          recordScope: 'all_regions',
          fields: buildFieldRules('sales_dw_orders', { gross_margin_rate: 'allow', distributor_rebate: 'allow', customer_phone: 'mask' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'deny', export: 'hitl_required' }
        },
        customer_archive: {
          enabled: true,
          recordScope: 'all_regions',
          fields: buildFieldRules('customer_archive', { customer_name: 'mask', customer_phone: 'mask', id_card_no: 'mask' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'deny', export: 'hitl_required' }
        },
        after_sales_ticket: {
          enabled: true,
          recordScope: 'all_regions',
          fields: buildFieldRules('after_sales_ticket', { customer_phone: 'mask', refund_amount: 'allow' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'deny', export: 'hitl_required' }
        },
        design_vr_plan: {
          enabled: true,
          recordScope: 'all_regions',
          fields: buildFieldRules('design_vr_plan', { bom_cost_estimate: 'allow', customer_address: 'mask' }),
          actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'deny', export: 'deny' }
        }
      }
    }
  };

  // Merge shallow overrides per role/object
  const roles = structuredClone(defaults);
  for (const [roleId, rPatch] of Object.entries(roleOverrides)) {
    if (!roles[roleId]) continue;
    if (rPatch.allowedRegions) roles[roleId].allowedRegions = [...rPatch.allowedRegions];
    if (rPatch.objects) {
      for (const [objId, oPatch] of Object.entries(rPatch.objects)) {
        if (!roles[roleId].objects[objId]) continue;
        roles[roleId].objects[objId] = {
          ...roles[roleId].objects[objId],
          ...oPatch,
          fields: { ...roles[roleId].objects[objId].fields, ...(oPatch.fields || {}) },
          actions: { ...roles[roleId].objects[objId].actions, ...(oPatch.actions || {}) }
        };
      }
    }
  }

  return {
    schemaVersion: 'nexusclaw.rbac.v1',
    policyName: meta.policyName,
    environment: meta.environment || 'production',
    defaultEffect: 'DENY',
    description: meta.description,
    roles
  };
}

export const POLICY_PRESETS = [
  {
    id: 'medical-dw-regional',
    label: '某医疗设备企业 · 阿里云数仓分区域分析',
    badge: '华东/华南/华北强行级隔离',
    description: '聚焦 sales_dw_orders 与 after_sales_ticket，确保大区销售与工程师仅见本大区指标且毛利/返利按级裁剪。',
    defaultDialect: 'maxcompute_odps',
    policy: buildBasePolicy({
      policyName: 'med_device_regional_dw_isolation',
      description: '某医疗设备企业阿里云数仓分区域 BI 与售后工单五层隔离策略'
    })
  },
  {
    id: 'furniture-retail-archive',
    label: '某头部定制家居企业 · 门店归档与 VR 方案',
    badge: '门店级归档 + BOM 成本防泄漏',
    description: '一线导购仅访问本人客户档案与本门店 VR 设计方案，严禁查看 BOM 出厂成本与跨门店客户电话。',
    defaultDialect: 'postgres',
    policy: buildBasePolicy(
      {
        policyName: 'custom_furniture_store_governance',
        description: '某头部定制家居企业多门店结构化归档、量尺 VR 图纸与售后退款隔离策略'
      },
      {
        store_advisor: {
          objects: {
            customer_archive: {
              recordScope: 'self_only',
              fields: { id_card_no: 'deny', customer_phone: 'mask' },
              actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'hitl_required', export: 'deny' }
            },
            design_vr_plan: {
              recordScope: 'store_only',
              fields: { bom_cost_estimate: 'deny', customer_address: 'mask' },
              actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'hitl_required', export: 'deny' }
            }
          }
        }
      }
    )
  },
  {
    id: 'mfg-aftersales-hitl',
    label: '先进制造售后工单 · 退款写回强审批',
    badge: '售后工程师工单写回 HITL',
    description: '售后工程师仅能访问本大区工单，任何退款金额写回强制走 HITL 审批，禁用大区以下批量导出。',
    defaultDialect: 'clickhouse',
    policy: buildBasePolicy(
      {
        policyName: 'mfg_aftersales_ticket_governance',
        description: '先进制造设备售后工单跨区隔离与高危写回 HITL 审批策略'
      },
      {
        after_sales_engineer: {
          allowedRegions: ['EAST', 'SOUTH'],
          objects: {
            after_sales_ticket: {
              recordScope: 'assigned_regions',
              fields: { customer_phone: 'mask', refund_amount: 'allow' },
              actions: { read: 'allow', analyze: 'allow', write_with_hitl: 'hitl_required', export: 'deny' }
            }
          }
        }
      }
    )
  }
];

export function createDefaultPolicy(presetId = 'medical-dw-regional') {
  const found = POLICY_PRESETS.find((p) => p.id === presetId) ?? POLICY_PRESETS[0];
  return structuredClone(found.policy);
}

/**
 * Security lint checks over a 5-layer policy configuration.
 */
export function validatePolicy(policy) {
  const warnings = [];
  if (!policy || !policy.roles) return [{ severity: 'high', code: 'EMPTY_POLICY', message: '策略对象缺失 roles 定义' }];

  for (const role of ROLES) {
    const rPol = policy.roles[role.id];
    if (!rPol) continue;

    for (const obj of OBJECTS) {
      const oPol = rPol.objects?.[obj.id];
      if (!oPol || !oPol.enabled) continue;

      if (role.tier !== 'hq' && oPol.recordScope === 'all_regions') {
        warnings.push({
          severity: 'high',
          code: 'NON_HQ_ALL_REGIONS',
          roleId: role.id,
          objectId: obj.id,
          message: `越权风险：非总部角色【${role.label}】在【${obj.label}】上配置了跨区域全局视图 (all_regions)。`
        });
      }

      if (oPol.actions?.write_with_hitl === 'allow') {
        warnings.push({
          severity: 'high',
          code: 'UNCHECKED_WRITE',
          roleId: role.id,
          objectId: obj.id,
          message: `高危写回未拦截：【${role.label}】对【${obj.label}】的写回动作设为直接允许，建议改为“人工审批 (HITL)”。`
        });
      }

      const hasUnmaskedPii = obj.fields.some(
        (f) => f.sensitivity === 'pii' && oPol.fields?.[f.name] === 'allow'
      );
      if (oPol.actions?.export === 'allow' && hasUnmaskedPii) {
        warnings.push({
          severity: 'high',
          code: 'PII_DIRECT_EXPORT',
          roleId: role.id,
          objectId: obj.id,
          message: `数据外泄风险：【${role.label}】可无审批直接导出【${obj.label}】中的明文 PII 字段。`
        });
      }

      if (role.tier === 'frontline') {
        const exposedSecrets = obj.fields
          .filter((f) => f.sensitivity === 'commercial_secret' && oPol.fields?.[f.name] === 'allow')
          .map((f) => f.name);
        if (exposedSecrets.length > 0) {
          warnings.push({
            severity: 'medium',
            code: 'FRONTLINE_SECRET_EXPOSED',
            roleId: role.id,
            objectId: obj.id,
            message: `商业敏感列暴露：一线角色【${role.label}】在【${obj.label}】可见明文商业机密列 (${exposedSecrets.join(', ')})。`
          });
        }
      }
    }
  }
  return warnings;
}

/**
 * Evaluate a single access request across all 5 RBAC layers.
 */
export function simulateAccess(policy, request) {
  const {
    roleId = 'store_advisor',
    userRegion = 'EAST',
    userStoreId = 'SH-001',
    userId = 'U-1001',
    objectId = 'sales_dw_orders',
    action = 'read',
    targetRecord = { region_code: 'EAST', store_id: 'SH-001', owner_id: 'U-1001' }
  } = request ?? {};

  const roleMeta = ROLES.find((r) => r.id === roleId);
  const objMeta = OBJECTS.find((o) => o.id === objectId);
  const rolePolicy = policy?.roles?.[roleId];
  const objPolicy = rolePolicy?.objects?.[objectId];

  const layers = [];
  const visibleFields = { allowed: [], masked: [], denied: [] };

  if (!roleMeta || !objMeta || !rolePolicy || !objPolicy) {
    return {
      decision: 'DENY',
      reason: '默认拒绝 (Default-Deny)：未找到匹配的角色或业务对象策略。',
      layers: [{ layer: '1. 组织与身份', status: 'DENY', detail: '角色或对象未注册于声明式策略中' }],
      visibleFields,
      effectiveSqlWhere: '1 = 0 /* default deny */'
    };
  }

  // Layer 1: Org / Region Membership
  const allowedRegions = Array.isArray(rolePolicy.allowedRegions) ? rolePolicy.allowedRegions : [];
  const callerRegionAllowed = allowedRegions.includes(userRegion);
  layers.push({
    layer: '1. 组织 / 区域 (Org)',
    status: callerRegionAllowed ? 'PASS' : 'DENY',
    detail: callerRegionAllowed
      ? `服务端令牌注入身份 ${userId} (${roleMeta.label})，大区 ${userRegion} 位于角色允许大区 [${allowedRegions.join(', ')}] 内。`
      : `身份所属大区 ${userRegion} 不在该角色授权大区集合 [${allowedRegions.join(', ')}] 内，直接拒绝。`
  });

  if (!callerRegionAllowed) {
    return {
      decision: 'DENY',
      reason: `组织/大区校验未通过：${userRegion} 未授权给角色 ${roleMeta.label}。`,
      layers,
      visibleFields,
      effectiveSqlWhere: '1 = 0 /* caller org/region denied */'
    };
  }

  // Layer 2: Business Object Enablement
  layers.push({
    layer: '2. 业务对象 (Object)',
    status: objPolicy.enabled ? 'PASS' : 'DENY',
    detail: objPolicy.enabled
      ? `允许访问业务对象 ${objMeta.label} (${objMeta.table})。`
      : `业务对象 ${objMeta.label} (${objMeta.table}) 对该角色处于关闭状态。`
  });

  if (!objPolicy.enabled) {
    return {
      decision: 'DENY',
      reason: `对象级策略拒绝：${roleMeta.label} 无权访问 ${objMeta.label}。`,
      layers,
      visibleFields,
      effectiveSqlWhere: '1 = 0 /* object disabled */'
    };
  }

  // Layer 3: Field Sensitivity & Masking Projection
  for (const field of objMeta.fields) {
    const mode = objPolicy.fields?.[field.name] ?? 'deny';
    if (mode === 'allow') visibleFields.allowed.push(field.name);
    else if (mode === 'mask') visibleFields.masked.push(field.name);
    else visibleFields.denied.push(field.name);
  }
  layers.push({
    layer: '3. 字段裁剪/掩码 (Field)',
    status: visibleFields.masked.length > 0 || visibleFields.denied.length > 0 ? 'MASK' : 'PASS',
    detail: `明文 ${visibleFields.allowed.length} 列，脱敏掩码 ${visibleFields.masked.length} 列 (${visibleFields.masked.join(', ') || '无'})，裁剪禁用 ${visibleFields.denied.length} 列 (${visibleFields.denied.join(', ') || '无'})。`
  });

  // Layer 4: Record Scope Row-Level Predicate
  const scope = objPolicy.recordScope || 'self_only';
  const recRegion = targetRecord.region_code ?? '';
  const recStore = targetRecord.store_id ?? '';
  const recOwner = targetRecord.owner_id ?? '';

  let recordMatch = false;
  let effectiveSqlWhere = '1 = 0';
  let recordDetail = '';

  if (scope === 'self_only') {
    recordMatch = recRegion === userRegion && recOwner === userId;
    effectiveSqlWhere = `region_code = :ctx_region /* '${userRegion}' */ AND owner_id = :ctx_user_id /* '${userId}' */`;
    recordDetail = recordMatch
      ? `命中 self_only：目标行大区 (${recRegion}) 与负责人 (${recOwner}) 均与当前身份匹配。`
      : `越权拦截 (self_only)：目标行 (${recRegion} / ${recOwner}) 不属于当前身份 (${userRegion} / ${userId})。`;
  } else if (scope === 'store_only') {
    recordMatch = recRegion === userRegion && recStore === userStoreId;
    effectiveSqlWhere = `region_code = :ctx_region /* '${userRegion}' */ AND store_id = :ctx_store_id /* '${userStoreId}' */`;
    recordDetail = recordMatch
      ? `命中 store_only：目标行大区 (${recRegion}) 与门店 (${recStore}) 均与当前身份匹配。`
      : `越权拦截 (store_only)：目标行门店 (${recRegion}/${recStore}) 不属于当前门店 (${userRegion}/${userStoreId})。`;
  } else if (scope === 'region_only') {
    recordMatch = recRegion === userRegion;
    effectiveSqlWhere = `region_code = :ctx_region /* '${userRegion}' */`;
    recordDetail = recordMatch
      ? `命中 region_only：目标行大区 (${recRegion}) 与当前大区 (${userRegion}) 一致。`
      : `跨区越权拦截 (region_only)：当前身份大区为 ${userRegion}，严禁读取/操作 ${recRegion} 大区记录。`;
  } else if (scope === 'assigned_regions') {
    recordMatch = allowedRegions.includes(recRegion);
    const regionLiterals = allowedRegions.filter((r) => SAFE_REGION_RE.test(r)).map((r) => `'${r}'`).join(', ');
    effectiveSqlWhere = `region_code IN (${regionLiterals || "''"})`;
    recordDetail = recordMatch
      ? `命中 assigned_regions：目标行大区 (${recRegion}) 在授权大区集合 [${allowedRegions.join(', ')}] 内。`
      : `跨区越权拦截 (assigned_regions)：目标行大区 (${recRegion}) 不在授权集合 [${allowedRegions.join(', ')}] 内。`;
  } else if (scope === 'all_regions') {
    recordMatch = true;
    effectiveSqlWhere = '1 = 1 /* HQ audited global scope */';
    recordDetail = `命中总部全局范围 (all_regions)：允许跨区访问 ${recRegion} 记录（强制审计留痕）。`;
  }

  layers.push({
    layer: '4. 记录行级隔离 (Record)',
    status: recordMatch ? 'PASS' : 'DENY',
    detail: recordDetail
  });

  if (!recordMatch) {
    return {
      decision: 'DENY',
      reason: `行级数据隔离阻断：${recordDetail}`,
      layers,
      visibleFields,
      effectiveSqlWhere
    };
  }

  // Layer 5: Action Gate
  const actionMode = objPolicy.actions?.[action] ?? 'deny';
  const actionMeta = ACTIONS.find((a) => a.id === action);
  const actionLabel = actionMeta ? actionMeta.label : action;

  if (actionMode === 'deny') {
    layers.push({
      layer: '5. 动作门禁 (Action)',
      status: 'DENY',
      detail: `动作【${actionLabel}】在该对象策略中被明确禁止。`
    });
    return {
      decision: 'DENY',
      reason: `动作门禁拒绝：${roleMeta.label} 禁止对 ${objMeta.label} 执行 ${actionLabel}。`,
      layers,
      visibleFields,
      effectiveSqlWhere
    };
  }

  if (actionMode === 'hitl_required') {
    layers.push({
      layer: '5. 动作门禁 (Action)',
      status: 'HITL',
      detail: `动作【${actionLabel}】属于受控高危操作，暂停执行并路由至人工差异确认（HITL）审批流。`
    });
    return {
      decision: 'HITL_REQUIRED',
      reason: `通过前四层隔离校验，动作【${actionLabel}】触发人工审批（HITL），需展示变更 Diff 并获得审批票据后执行。`,
      layers,
      visibleFields,
      effectiveSqlWhere
    };
  }

  layers.push({
    layer: '5. 动作门禁 (Action)',
    status: 'PASS',
    detail: `动作【${actionLabel}】允许执行，返回结果已自动应用第 3 层字段掩码与第 4 层行级谓词。`
  });

  return {
    decision: 'ALLOW',
    reason: `全部五层策略通过：允许 ${roleMeta.label} 对 ${objMeta.label} 执行 ${actionLabel}（已应用行级隔离与列级脱敏）。`,
    layers,
    visibleFields,
    effectiveSqlWhere
  };
}

/**
 * Export canonical JSON Policy.
 */
export function exportPolicyJson(policy) {
  return JSON.stringify(policy, null, 2);
}

/**
 * Export declarative NexusClaw 3D YAML metadata snippet (zero external YAML lib).
 */
export function exportPolicyYaml(policy) {
  const lines = [
    'apiVersion: nexusclaw.io/v1alpha1',
    'kind: GovernancePolicy3D',
    'metadata:',
    `  name: ${policy.policyName || 'enterprise-governance-policy'}`,
    `  environment: ${policy.environment || 'production'}`,
    `  defaultEffect: ${policy.defaultEffect || 'DENY'}`,
    'spec:',
    '  layers: [org, object, field, record, action]',
    '  identitySource: trusted_server_jwt # 严禁由 Prompt 或模型入参覆写',
    '  roles:'
  ];

  for (const role of ROLES) {
    const rPol = policy.roles?.[role.id];
    if (!rPol) continue;
    lines.push(`    - roleId: ${role.id}`);
    lines.push(`      label: "${role.label}"`);
    lines.push(`      allowedRegions: [${(rPol.allowedRegions || []).join(', ')}]`);
    lines.push('      objects:');

    for (const obj of OBJECTS) {
      const oPol = rPol.objects?.[obj.id];
      if (!oPol || !oPol.enabled) continue;
      const allowFields = obj.fields.filter((f) => oPol.fields?.[f.name] === 'allow').map((f) => f.name);
      const maskFields = obj.fields.filter((f) => oPol.fields?.[f.name] === 'mask').map((f) => f.name);
      const denyFields = obj.fields.filter((f) => (oPol.fields?.[f.name] ?? 'deny') === 'deny').map((f) => f.name);

      lines.push(`        - objectId: ${obj.id}`);
      lines.push(`          table: ${obj.table}`);
      lines.push(`          recordScope: ${oPol.recordScope}`);
      lines.push('          fieldPolicy:');
      lines.push(`            allow: [${allowFields.join(', ')}]`);
      lines.push(`            mask: [${maskFields.join(', ')}]`);
      lines.push(`            deny: [${denyFields.join(', ')}]`);
      lines.push('          actionGates:');
      for (const act of ACTIONS) {
        lines.push(`            ${act.id}: ${oPol.actions?.[act.id] ?? 'deny'}`);
      }
    }
  }
  return lines.join('\n') + '\n';
}

function maskedSelectExpr(fieldName, sensitivity, dialect) {
  assertSafeIdentifier(fieldName);
  if (sensitivity === 'pii') {
    if (dialect === 'clickhouse') {
      return `concat(substring(toString(${fieldName}), 1, 3), '****', substring(toString(${fieldName}), -4)) AS ${fieldName}`;
    }
    return `CONCAT(SUBSTR(CAST(${fieldName} AS VARCHAR), 1, 3), '****', RIGHT(CAST(${fieldName} AS VARCHAR), 4)) AS ${fieldName}`;
  }
  return `'[MASKED]' AS ${fieldName}`;
}

function buildSqlWhereClause(scope, allowedRegions, dialect) {
  const safeRegions = (allowedRegions || [])
    .filter((r) => SAFE_REGION_RE.test(r))
    .map((r) => `'${r}'`);
  const inList = safeRegions.length > 0 ? safeRegions.join(', ') : "'__NONE__'";

  if (dialect === 'postgres') {
    if (scope === 'self_only') {
      return "region_code = current_setting('app.region_code', true) AND owner_id = current_setting('app.user_id', true)";
    }
    if (scope === 'store_only') {
      return "region_code = current_setting('app.region_code', true) AND store_id = current_setting('app.store_id', true)";
    }
    if (scope === 'region_only') {
      return "region_code = current_setting('app.region_code', true)";
    }
    if (scope === 'assigned_regions') {
      return `region_code = current_setting('app.region_code', true) AND region_code IN (${inList})`;
    }
    return "current_setting('app.role_tier', true) = 'hq'";
  }

  // Parameterized session bindings for MaxCompute / ODPS or ClickHouse proxy gateway
  const pRegion = dialect === 'clickhouse' ? '{ctx_region:String}' : ':ctx_region_code';
  const pStore = dialect === 'clickhouse' ? '{ctx_store:String}' : ':ctx_store_id';
  const pUser = dialect === 'clickhouse' ? '{ctx_user:String}' : ':ctx_user_id';

  if (scope === 'self_only') return `region_code = ${pRegion} AND owner_id = ${pUser}`;
  if (scope === 'store_only') return `region_code = ${pRegion} AND store_id = ${pStore}`;
  if (scope === 'region_only') return `region_code = ${pRegion}`;
  if (scope === 'assigned_regions') return `region_code IN (${inList}) AND region_code = ${pRegion}`;
  return `region_code IN (${inList}) /* HQ audited scope */`;
}

/**
 * Generate parameterized SQL Row-Level Isolation Views & Predicates for selected role + object (or all enabled objects).
 */
export function exportSqlIsolation(policy, options = {}) {
  const dialect = SQL_DIALECTS.some((d) => d.id === options.dialect) ? options.dialect : 'postgres';
  const roleId = options.roleId && policy.roles?.[options.roleId] ? options.roleId : 'regional_director';
  const objectId = options.objectId || null;

  const roleMeta = ROLES.find((r) => r.id === roleId);
  const rolePolicy = policy.roles[roleId];
  const targetObjects = objectId ? OBJECTS.filter((o) => o.id === objectId) : OBJECTS;

  const header = [
    `-- NexusClaw Five-Layer RBAC & Regional Data Warehouse SQL Isolation`,
    `-- Policy: ${policy.policyName} | Role: ${roleId} (${roleMeta?.label ?? roleId}) | Dialect: ${dialect}`,
    `-- Security Note: All session context variables MUST be injected by trusted server gateway (never LLM prompt).`,
    ''
  ];

  const blocks = [];

  for (const obj of targetObjects) {
    const oPol = rolePolicy.objects?.[obj.id];
    if (!oPol || !oPol.enabled) {
      blocks.push(`-- Object ${obj.table} is DISABLED for role ${roleId} (Default-Deny).\n`);
      continue;
    }

    assertSafeIdentifier(obj.table);
    const viewName = assertSafeIdentifier(`v_rls_${roleId}_${obj.id}`);
    const selectCols = [];
    for (const f of obj.fields) {
      const mode = oPol.fields?.[f.name] ?? 'deny';
      if (mode === 'allow') {
        selectCols.push(`  ${assertSafeIdentifier(f.name)}`);
      } else if (mode === 'mask') {
        selectCols.push(`  ${maskedSelectExpr(f.name, f.sensitivity, dialect)}`);
      }
      // denied fields are projected out completely (column pruning)
    }

    const whereClause = buildSqlWhereClause(oPol.recordScope, rolePolicy.allowedRegions, dialect);

    if (dialect === 'postgres') {
      blocks.push(
`-- 1) Column-Projected & Masked View for ${obj.label}
CREATE OR REPLACE VIEW ${viewName} AS
SELECT
${selectCols.join(',\n')}
FROM ${obj.table}
WHERE ${whereClause};

-- 2) Native PostgreSQL Row-Level Security Policy Template
ALTER TABLE ${obj.table} ENABLE ROW LEVEL SECURITY;
CREATE POLICY pol_${roleId}_${obj.id}
  ON ${obj.table}
  FOR SELECT
  TO role_${roleId}
  USING (${whereClause});
`
      );
    } else if (dialect === 'maxcompute_odps') {
      blocks.push(
`-- Aliyun MaxCompute / ODPS Regional Parameterized Query & Isolation View (${obj.label})
-- Gateway injects :ctx_region_code / :ctx_store_id / :ctx_user_id from verified SSO token.
CREATE OR REPLACE VIEW ${viewName} AS
SELECT
${selectCols.join(',\n')}
FROM ${obj.table}
WHERE ${whereClause};

-- Parameterized Execution Predicate:
-- SELECT * FROM ${viewName} WHERE ${whereClause};
`
      );
    } else {
      blocks.push(
`-- ClickHouse Parameterized Isolation View (${obj.label})
CREATE OR REPLACE VIEW ${viewName} AS
SELECT
${selectCols.join(',\n')}
FROM ${obj.table}
WHERE ${whereClause};
`
      );
    }
  }

  return header.join('\n') + blocks.join('\n');
}
