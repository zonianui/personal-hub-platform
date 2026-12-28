/* 月度事务默认规则
   仅作初始模板；用户修改的日期、步骤、勾选状态保存在 localStorage: personalPlatform:v1:monthly。
   日后新增每月事项：在 rules 数组追加一项 { id, kind, title, rhythm, day, path, steps }。
   day 填 1–31 表示每月几号，填 'end' 表示月末最后一天，留空表示日期待定。 */
window.MONTHLY_DEFAULT = {
  rules: [
    {
      id: 'r1',
      kind: 'bill',
      title: '月中报账',
      rhythm: '月中 · 第 1 期',
      day: '',
      path: '每月报账 / 交付成果 / 当月',
      steps: ['收齐票据', '写报账清单', '运行 run_report.py', '核对合计与打印']
    },
    {
      id: 'r2',
      kind: 'bill',
      title: '月末报账',
      rhythm: '月末 · 第 2 期',
      day: '',
      path: '每月报账 / 交付成果 / 当月',
      steps: ['收齐票据', '写报账清单', '运行 run_report.py', '核对合计与打印']
    },
    {
      id: 'r3',
      kind: 'attend',
      title: '员工考勤',
      rhythm: '月末',
      day: '',
      path: '',
      steps: ['导出打卡', '核对异常', '汇总工时', '提交确认']
    }
  ],
  once: []
};
