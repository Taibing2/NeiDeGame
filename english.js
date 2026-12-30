(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('lang') !== 'en') return;
  document.title = 'Twin Nine · 双生九题';
  const copy = new Map(Object.entries({
    '跳到作答区':'Skip to puzzle','帝都潜龙图':'Rail map','火卷':'Fire','星卷':'Star',
    '往火卷':'Switch to Fire','往星卷':'Switch to Star','已记':'Saved','待解':'Open',
    '往也！':'Save','验符':'Save','已记于本页':'Saved in this tab','已留页':'Grid saved',
    '收好':'Close','上一张':'Previous','下一张':'Next','细看':'Inspect','还原':'Reset',
    '是':'Yes','否':'No','站名':'Station','查找车站':'Find a station','选择线路':'Select a line',
    '双圈为换乘站':'Double ring = interchange','未找到车站':'No matches',
    '载入本地图 · Open image':'Open image','京港高清图 · HD map ↗':'HD map ↗',
    '看图 · View':'View','站表 · List':'List','复位 · Reset':'Reset','缩放 · Zoom':'Zoom',
    '显现':'Ink','朦胧':'Notes','留页':'Save grid','重展':'Restore',
    '海阔天空':'Undo','石沉大海':'Clear','退回一步':'Undo last move','清除连线':'Clear path',
    '保存当前盘面和候选':'Save grid and notes','恢复已留盘面和候选':'Restore grid and notes',
    '点按标记，再点取消':'Click to mark or unmark','卷册导航':'Puzzle navigation',
    '线路图':'Rail map','路网图 · Rail map':'Rail map','地铁线路图 · Subway map':'Subway map',
    '请选择图像 · Choose an image':'Choose an image','无法读取 · Cannot read image':'Cannot read image'
  }));
  const label=s=>{
    const key=s.trim();
    if(copy.has(key))return s.replace(key,copy.get(key));
    return s.replace(/^共 (\d+) 处$/,'Matches $1').replace(/^(\d+) ?号线( · 环线)?$/,(_,n,loop)=>'Line '+n+(loop?' · Loop':''))
      .replace(/^在帝都潜龙图上看/,'Show on map · ');
  };
  function visit(node){
    if(node.nodeType===3){
      const next=label(node.data);
      if(next!==node.data)node.data=next;
    } else if(node.nodeType===1&&!node.matches('script,svg,style,.stop,.bench .specimen-line')){
      for(const k of ['placeholder','title','aria-label','alt']){
        if(node.hasAttribute(k))node.setAttribute(k,label(node.getAttribute(k)));
      }
      for(const child of node.childNodes)visit(child);
    }
  }
  visit(document.body);
  new MutationObserver(entries=>{
    for(const item of entries){
      if(item.type==='characterData')visit(item.target);
      for(const node of item.addedNodes)visit(node);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
