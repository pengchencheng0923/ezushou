import React from 'react';
import type { NavLink, SystemLink, KpiCardData, OrgNode, MeetingData, Meeting, ReminderRule, ReminderTargetRole, KnowledgeFile, ChatMessage } from './types';

export const MAIN_NAV_LINKS: Omit<NavLink, 'active'>[] = [
  { href: '#', icon: <i className="fa-solid fa-house"></i>, label: '数据中心' },
  { href: '#', icon: <i className="fa-solid fa-calendar-days"></i>, label: '会议管理' },
  { href: '#', icon: <i className="fa-solid fa-clipboard-check"></i>, label: '会议提醒' },
  { href: '#', icon: <i className="fa-solid fa-brain"></i>, label: 'AI知识库' },
];

export const SYSTEM_NAV_LINKS: SystemLink[] = [
  { href: '#', icon: <i className="fa-solid fa-user-gear"></i>, label: '用户管理' },
  { href: '#', icon: <i className="fa-solid fa-building-sitemap"></i>, label: '组织架构管理' },
  { href: '#', icon: <i className="fa-solid fa-users-viewfinder"></i>, label: '用户与权限' },
  { href: '#', icon: <i className="fa-solid fa-sliders"></i>, label: '系统配置' },
];

export const KPI_CARDS: KpiCardData[] = [
  {
    value: '95',
    unit: '%',
    title: '会议按期召开率',
    description: '统计期内应召开 vs 实际按时召开',
    icon: <i className="fas fa-calendar-check fa-lg"></i>,
    color: 'green',
  },
  {
    value: '98',
    unit: '%',
    title: '党费按时缴纳率',
    description: '应缴人数 vs 按时实缴人数',
    icon: <i className="fas fa-money-check-alt fa-lg"></i>,
    color: 'blue',
  },
  {
    value: '256',
    unit: '人',
    title: '在册党员总数',
    description: '覆盖所有支部',
    icon: <i className="fas fa-users fa-lg"></i>,
    color: 'yellow',
  },
  {
    value: '23',
    unit: '个',
    title: '党支部总数',
    description: '当前组织架构内支部数量',
    icon: <i className="fas fa-sitemap fa-lg"></i>,
    color: 'purple',
  },
];

export const ORG_TREE_DATA: OrgNode[] = [
    { "name": "中共中远海运散货运输有限公司委员会", "children": [
        { "name": "中共中远海运散货运输有限公司直属委员会", "children": [
            { "name": "中共中远海运散货运输有限公司董事会事务部/行政事务部支部委员会" },
            { "name": "中共中远海运散货运输有限公司好望角型船事业部总支部委员会", "children": [
                { "name": "中共中远海运散货运输有限公司好望角型船事业部第一支部委员会" },
                { "name": "中共中远海运散货运输有限公司好望角型船事业部第二支部委员会" }
            ]},
            { "name": "中共中远海运散货运输有限公司巴拿马型船事业部总支部委员会", "children": [
                { "name": "中共中遠海運散貨運輸有限公司巴拿馬型船事業部第一支部委員會" },
                { "name": "中共中遠海運散貨運輸有限公司巴拿馬型船事業部第二支部委員會" }
            ]},
        ]},
        { "name": "中共中远海运散货运输有限公司共享中心委员会", "children": [
            { "name": "中共中远海运散货运输有限公司共享中心第一支部委员会" },
            { "name": "中共中远海运散货运输有限公司共享中心第二支部委员会" },
        ]},
        { "name": "中共深圳远洋运输股份有限公司委员会", "children": [
            { "name": "中共深圳远洋运输股份有限公司党群工作部/纪委工作部支部委员会" },
        ]},
    ]}
];

export const MEETING_COMPLIANCE_DATA: MeetingData[] = [
  { name: '党员大会', frequency: '每季度1次', required: 2, actual: 2, rate: 100 },
  { name: '支委会', frequency: '每月1次', required: 6, actual: 5, rate: 83 },
  { name: '党课', frequency: '每季度1次', required: 2, actual: 2, rate: 100 },
  { name: '主题党日', frequency: '每月1次', required: 6, actual: 6, rate: 100 },
  { name: '组织生活会', frequency: '每半年1次', required: 1, actual: 0, rate: 0 },
];

export const MEETING_LIST_DATA: Meeting[] = [
    { 
      id: 'M001', 
      name: '2025年第一季度党员大会', 
      type: '党员大会', 
      date: '2025-03-15 14:00', 
      status: 'COMPLETED', 
      attendees: '第一党支部全体党员',
      createdBy: '张三',
      topics: [
        { id: 'T001', title: '审议并通过2024年度工作报告', description: '回顾2024年支部工作，总结经验，找出不足。', assignedPerson: '张三' },
        { id: 'T002', title: '讨论2025年支部工作计划', description: '明确新一年工作方向和重点任务。', assignedPerson: '李四' }
      ]
    },
    { 
      id: 'M002', 
      name: '关于发展张伟同志为预备党员的支委会', 
      type: '支委会', 
      date: '2025-03-10 09:30', 
      status: 'COMPLETED', 
      attendees: '第一党支部委员会',
      createdBy: '李四',
      topics: [
        { id: 'T003', title: '听取张伟同志个人情况汇报', description: '考察其入党动机和思想觉悟。', assignedPerson: '王五' },
        { id: 'T004', title: '支委会成员发表意见并投票', description: '对张伟同志能否发展为预备党员进行表决。', assignedPerson: '赵六' }
      ]
    },
    { id: 'M003', name: '学习两会精神主题党日活动', type: '主题党日', date: '2025-03-20 15:00', status: 'COMPLETED', attendees: '第一、第二党支部', createdBy: '张三' },
    { id: 'M004', name: '2025年第二季度党课', type: '党课', date: '2025-06-10 10:00', status: 'PENDING', attendees: '全体党员', createdBy: '王五' },
    { id: 'M005', name: '2025年上半年组织生活会', type: '组织生活会', date: '2025-06-25 14:30', status: 'PENDING', attendees: '机关党支部', createdBy: '张三' },
    { id: 'M006', name: '讨论项目攻坚行动方案支委会', type: '支委会', date: '2025-04-02 11:00', status: 'IN_PROGRESS', attendees: '项目临时党支部', createdBy: '赵六' },
    { id: 'M007', name: '2025年第四次支委会', type: '支委会', date: '2025-04-12 09:00', status: 'PENDING', attendees: '好望角事业部党总支', createdBy: '李四' },
    { id: 'M008', name: '参观红色教育基地主题党日', type: '主题党日', date: '2025-05-18 09:00', status: 'PENDING', attendees: '共享中心全体党员', createdBy: '王五' },
];

export const ATTENDEE_GROUPS: string[] = [
    '第一党支部全体党员',
    '第一党支部委员会',
    '第二党支部全体党员',
    '第一、第二党支部',
    '机关党支部',
    '项目临时党支部',
    '好望角事业部党总支',
    '共享中心全体党员',
    '全体党员',
    '全体支委',
];

export const REMINDER_RULES: ReminderRule[] = [
  { id: 'R01', name: '党员大会', category: '“三会一课”', frequency: 'quarterly', description: '每季度召开一次', config: { enabled: true, daysBefore: 15, recipients: ['支部书记'] } },
  { id: 'R02', name: '支部委员会会议', category: '“三会一课”', frequency: 'monthly', description: '每月召开一次', config: { enabled: true, daysBefore: 7, recipients: ['支部书记', '组织委员'] } },
  { id: 'R03', name: '党小组会', category: '“三会一课”', frequency: 'on-demand', description: '按需召开', config: { enabled: false, daysBefore: 3, recipients: ['党小组长'] } },
  { id: 'R04', name: '党课', category: '“三会一课”', frequency: 'quarterly', description: '每季度安排一次', config: { enabled: true, daysBefore: 10, recipients: ['支部书记', '宣传委员'] } },
  { id: 'R05', name: '主题党日', category: '主题党日', frequency: 'monthly', description: '每月固定一天', config: { enabled: true, daysBefore: 5, recipients: ['支部书记'] } },
  { id: 'R06', name: '组织生活会', category: '组织生活会', frequency: 'semi-annually', description: '每半年召开一次', config: { enabled: true, daysBefore: 30, recipients: ['支部书记', '组织委员'] } },
  { id: 'R07', name: '民主评议党员', category: '民主评议党员', frequency: 'annually', description: '每年开展一次', config: { enabled: false, daysBefore: 20, recipients: ['支部书记'] } },
  { id: 'R08', name: '谈心谈话', category: '谈心谈话', frequency: 'on-demand', description: '经常性开展', config: { enabled: false, daysBefore: 0, recipients: [] } },
];

export const REMINDER_TARGET_ROLES: ReminderTargetRole[] = [
    { id: 'sec', name: '支部书记' },
    { id: 'org', name: '组织委员' },
    { id: 'prop', name: '宣传委员' },
    { id: 'disc', name: '纪检委员' },
    { id: 'liaison', name: '支部联络人' },
    { id: 'group-lead', name: '党小组长' },
];

export const KNOWLEDGE_BASE_FILES: KnowledgeFile[] = [
  { id: 'F001', name: '2025年第一季度党员大会会议纪要.txt', category: '会议纪要', uploadDate: '2025-03-16', size: '15KB', content: '会议于2025年3月15日下午2点在公司会议室召开。会议由支部书记张三主持，第一党支部全体党员参加。会议主要有两项议程：一、审议并通过2024年度工作报告；二、讨论2025年支部工作计划。在讨论工作计划时，李四同志建议加强青年党员的理论学习，王五同志则提出可以组织红色基地参观活动。最终决议：工作报告获得一致通过，工作计划采纳了上述建议，并要求组织委员制定详细方案。' },
  { id: 'F002', name: '关于发展张伟同志为预备党员的支委会纪要.txt', category: '会议纪要', uploadDate: '2025-03-11', size: '8KB', content: '支委会于2025年3月10日召开，专门讨论发展张伟同志为预备党员事宜。会上，考察人王五同志介绍了张伟同志在考察期间的表现，肯定了其思想积极、工作努力。张伟同志本人也汇报了对党的认识和入党动机。经过支委会成员充分讨论，大家一致认为张伟同志已基本具备党员条件。最终通过无记名投票，全票同意接收张伟同志为中共预备党员。' },
  { id: 'F003', name: '党员发展工作实施细则（2025年修订版）.txt', category: '制度文件', uploadDate: '2025-01-20', size: '28KB', content: '为进一步规范党员发展工作，根据《中国共产党章程》和《中国共产党发展党员工作细则》，结合我公司实际，特制定本细则。第一章 总则... 第二章 入党积极分子的确定和培养教育... 发展党员必须经过党的支部，坚持个别吸收的原则。申请入党的人，要填写入党志愿书，要有两名正式党员作介绍人，要经过支部大会通过和上级党组织批准，并且经过预备期的考察，才能成为正式党员。介绍人要认真了解申请人的思想、品质、经历和工作表现，向他解释党的纲领和党的章程，说明党员的条件、义务和权利，并向党组织作出负责的报告。' },
  { id: 'F004', name: '“两学一做”学习教育常态化制度化实施方案.txt', category: '制度文件', uploadDate: '2025-02-05', size: '22KB', content: '推进“两学一做”学习教育常态化制度化，是坚持思想建党、组织建党、制度治党，深化党内教育的重要实践。方案要求各支部必须将学习教育作为“三会一课”基本内容固定下来、坚持下去。主要内容包括：1. 定期组织党员集中学习党章党规、学习习近平总书记系列重要讲话。2. 引导党员做到“四个合格”。3. 每年制定学习安排。' },
  { id: 'F005', name: '学习两会精神核心要点.txt', category: '学习材料', uploadDate: '2025-03-21', size: '12KB', content: '今年两会精神的核心要点包括：坚持稳中求进工作总基调，完整、准确、全面贯彻新发展理念，加快构建新发展格局，着力推动高质量发展。政府工作报告重点解读了关于经济社会发展的系列重要论述，并对今年的重点工作作出了部署。要求各级党组织认真组织学习，深刻领会精神实质。' },
  { id: 'F006', name: '党史学习教育专题讲座文稿.txt', category: '学习材料', uploadDate: '2025-04-10', size: '45KB', content: '从百年党史中汲取智慧和力量，深刻领会党的光辉历程和伟大成就。本次讲座回顾了新民主主义革命时期、社会主义革命和建设时期、改革开放和社会主义现代化建设新时期的重要历史事件。强调了学习党史对于坚定理想信念、提高党性修养的重要性。' },
];

export const AI_KNOWLEDGE_BASE_SUGGESTIONS: string[] = [
    '总结一下最近几次党员大会的主要内容。',
    '发展党员的具体流程是什么？',
    '2025年有哪些重要的学习材料？',
    '关于“两学一做”实施方案的关键点是什么？'
];