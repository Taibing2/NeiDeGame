(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('lang') !== 'en') return;
  document.documentElement.lang = 'en';
  document.title = 'Twin Nine · 双生九题';
  const copy = new Map(Object.entries({
    '跳到作答区':'Skip to puzzle','帝都潜龙图':'Rail map','火卷':'Fire','星卷':'Star',
    '往火卷':'Switch to Fire','往星卷':'Switch to Star','已记':'Saved','待解':'Unsolved',
    '火':'Fire','星':'Star','终':'Finale','看站点':'View station',
    '往也！':'Save','验符':'Save','已保存在本机':'Saved on this device',
    '仅保存在当前标签页':'Saved in this tab only','无法保存，请复制答案':'Storage unavailable. Copy your answers.',
    '复制九题答案':'Copy answers','已复制':'Copied','请手动复制以下答案':'Copy the answers below',
    '依上回留页，复盘中之子与格旁之记，可乎？':'Restore the saved grid and notes?',
    '载入中 · Loading':'Loading','已留页':'Grid saved',
    '收好':'Close','上一张':'Previous','下一张':'Next','细看':'Inspect','还原':'Reset',
    '是':'Yes','否':'No','站名':'Station','查找车站':'Find a station','选择线路':'Select a line',
    '双圈为换乘站':'Double ring = interchange','未找到车站':'No matches',
    '载入本地图 · Open image':'Open image','京港高清图 · HD map ↗':'HD map ↗',
    '看图 · View':'View','站表 · List':'List','复位 · Reset':'Reset','缩放 · Zoom':'Zoom',
    '显现':'Ink','朦胧':'Notes','留页':'Save grid','重展':'Restore',
    '海阔天空':'Undo','石沉大海':'Clear','退回一步':'Undo last move','清除连线':'Clear path',
    '安之？':'Station name','安，后一字污损':'安 followed by one damaged character',
    '此处无法落笔，连线未变。':'This move is unavailable. The path is unchanged.',
    '两组对照图':'Two sets of examples','目标算式':'Target expression',
    '9×9 字母盘，方向键移动，回车或空格选择。':'9×9 letter grid. Move with the arrow keys and select with Enter or Space.',
    '保存当前盘面和候选':'Save grid and notes','恢复已留盘面和候选':'Restore grid and notes',
    '点按标记，再点取消':'Click to mark or unmark','卷册导航':'Puzzle navigation',
    '线路图':'Rail map','路网图 · Rail map':'Rail map','地铁线路图 · Subway map':'Subway map',
    '请选择图像 · Choose an image':'Choose an image','无法读取 · Cannot read image':'Cannot read image'
  }));
  const label=s=>{
    const key=s.trim();
    if(copy.has(key))return s.replace(key,copy.get(key));
    return s.replace(/^共 (\d+) 处$/,'Matches $1').replace(/^(\d+) ?号线( · 环线)?$/,(_,n,loop)=>'Line '+n+(loop?' · Loop':''))
      .replace(/^在帝都潜龙图上看/,'Show on map · ').replace(/^放大查看/,'Enlarge · ')
      .replace(/^徽章 /,'Badge ').replace(/医疗十字/g,'medical cross')
      .replace(/ 数独盘，方向键移格，选择徽章填入$/,' grid. Move with the arrow keys and select a badge.')
      .replace(/^第 (\d+) 行第 (\d+) 列/,'Row $1, column $2').replace(/ 候选 /,' Candidates ')
      .replace(/ 有灯$/,' with a light');
  };
  const attrs = ['placeholder','title','aria-label','alt'];
  const skip = 'script,svg,style,.stop,.bench .specimen-line,[translate="no"]';
  function translateAttribute(node, key) {
    const value = node.getAttribute(key);
    if (!value) return;
    const next = label(value);
    if (next !== value) node.setAttribute(key, next);
  }
  function visit(node) {
    if (node.nodeType === 3) {
      if (node.parentElement?.closest(skip)) return;
      const next = label(node.data);
      if (next !== node.data) node.data = next;
    } else if (node.nodeType === 1 && !node.matches(skip)) {
      for (const key of attrs) translateAttribute(node, key);
      for (const child of node.childNodes) visit(child);
    }
  }
  visit(document.body);
  new MutationObserver(entries => {
    for (const item of entries) {
      if (item.type === 'attributes') {
        if (!item.target.closest(skip)) translateAttribute(item.target, item.attributeName);
      } else if (item.type === 'characterData') visit(item.target);
      else for (const node of item.addedNodes) visit(node);
    }
  }).observe(document.body, {
    subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:attrs
  });
})();
