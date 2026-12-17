// Editable synthetic inputs. Weights are teaching choices, never a hiring rule.
export const criteria = [
 ['ui','React / Vue',25,'能维护大型前端功能','交互表单的组件拆分、键盘测试与代码审查记录。','写一份关键组件的取舍说明，附可运行的测试。'],
 ['types','TypeScript',20,'能设计可靠的类型边界','接口类型迁移记录及编译错误收敛用例。','补充输入无效时的类型守卫和单元测试。'],
 ['build','Webpack / Vite',15,'能说明构建与发布过程','含完整构建命令和部署记录的 Vite 示例仓库。','从空目录复现构建并记录产物。'],
 ['server','Node.js',15,'理解前后端接口协作','分页接口、异常返回样例和联调测试。','写出一个空结果和一个接口失败的处理过程。'],
 ['team','沟通与协作',15,'能解释自己的具体贡献','一份包含分工、本人修改和复核意见的交接单。','补充协作分工与本人交付的证据。'],
 ['perf','性能优化',10,'能给出可复测的改进结果','同一设备、相同网络条件下的前后性能记录。','保存两次同条件测试结果和变更说明。'],
].map(([id,name,weight,requirement,example,next])=>({id,name,weight,requirement,example,next}));
export const baseline=['ui','types','build','team'];
export function measure(keys){
 const present=criteria.filter(row=>keys.includes(row.id));
 const gaps=criteria.filter(row=>!keys.includes(row.id)).sort((a,b)=>b.weight-a.weight);
 return {present,gaps,score:present.reduce((n,row)=>n+row.weight,0)};
}
export function outline(keys){
 const {score,gaps}=measure(keys);
 return ['高级前端工程师 · 合成岗位练习','示例证据覆盖 '+score+' / 100',
 '选中项按权重全额计入，空缺不计。权重仅供演示，不评估个人能力或录用概率。','',
 ...criteria.map(r=>(keys.includes(r.id)?'已选':'未选')+' · '+r.name+' · '+r.weight+' 分\n岗位要求　'+r.requirement+'\n示例证据　'+r.example),
 '', '建议补充', ...gaps.map(r=>r.name+'　'+r.next),...(gaps.length?[]:['已覆盖六项，请人工复核证据质量。'])].join('\n');
}
export function downloadExample(name,text){
 const href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');
 a.href=href;a.download=name;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(href),1500);
}
