import { useState } from 'react';
import { Link } from 'react-router-dom';
import { baseline, criteria, downloadExample, measure, outline } from './evidence.mjs';
import './MatchDesk.css';

export default function AIMatch() {
  const [picked, setPicked]=useState(baseline);
  const [filter,setFilter]=useState('all');
  const {present,gaps,score}=measure(picked);
  const options=[['all','全部',criteria],['yes','已覆盖',present],['no','待补充',gaps]];
  const visible=options.find(([id])=>id===filter)[2];
  const next=gaps[0];
  const delta=score-measure(baseline).score;
  function toggle(key){
    setPicked(old=>old.includes(key)?old.filter(id=>id!==key):[...old,key]);
  }
  return <section className="evidence-page">
    <div className="crumb"><Link to="/jd-parse">查看示例岗位</Link><span>高级前端工程师 · 证据练习</span></div>
    <h1>哪段经历能证明你做过？</h1>
    <p>试着勾选或移除一份虚构材料。每项权重只计算一次，你能看到哪些要求仍缺依据。练习不读取知识库，刷新后还原为初始示例。</p>
    <div className="spread">
      <aside className="match-score">
        <strong>示例证据覆盖分</strong>
        <div aria-live="polite" aria-atomic="true">
          <output data-score={score}>{score}<small> / 100</small></output>
          <p>{present.length} / {criteria.length} 项 · {delta===0?'与初始示例同分':`比初始示例${delta>0?'增加':'减少'} ${Math.abs(delta)} 分`}</p>
          <p>{present.map(x=>x.weight).join(' + ')||'0'} = {score}</p>
          <div className="prior"><strong>{next?`优先补充 · ${next.name}`:'已覆盖全部示例要求'}</strong>
            <p>{next?next.next:'再核对材料是否真实、可复现，以及具体由谁完成。'}</p>
          </div>
        </div>
        <button onClick={()=>downloadExample('岗位证据练习.txt',outline(picked))}>下载当前清单</button>
        <button onClick={()=>{setPicked(baseline);setFilter('all');}}>还原初始示例</button>
      </aside>
      <div className="sheet">
        <div className="match-filter" role="group" aria-label="按证据状态筛选">{options.map(([id,title,items])=>
          <button key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{title} {items.length}</button>)}</div>
        {visible.map(row=><article className="criterion" key={row.id}>
          <h2>{row.name}<span>{picked.includes(row.id)?row.weight:0} / {row.weight} 分</span></h2>
          <p>岗位要求　{row.requirement}</p>
          <label className={picked.includes(row.id)?'chosen':''}>
            <input type="checkbox" checked={picked.includes(row.id)} onChange={()=>toggle(row.id)} />
            <span><b>示例证据</b>{row.example}</span>
          </label>
        </article>)}
        {!visible.length&&<p role="status" className="py-8">{filter==='no'?'已覆盖所有示例项。':'尚未选择证据。'} <button className="underline" onClick={()=>setFilter('all')}>查看全部要求</button></p>}
        <p className="mt-6 text-sm text-slate-600">计分依据为六项示例权重，选中记全分，否则记零分。没有核实材料质量、年限或学历，结果仅供理解证据覆盖情况，不预测录用概率。</p>
      </div>
    </div>
  </section>;
}
