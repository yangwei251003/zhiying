const example = [
  "独立完成配电网仿真\n编制现场巡检报告\n掌握 Python 数据分析\n带领跨部门项目",
  "课程设计中用 Simulink 独立搭建配电网模型，比较三种负荷下的电压。\n实习期间跟随班组巡检，整理异常清单并提交两份巡检报告。\n在实验室使用 Excel 汇总每周读数。",
];
export const lines = (s) => [
  ...new Set(
    s
      .split(/\r?\n/)
      .map((t) => t.trim())
      .filter(Boolean),
  ),
];
const safe = (t) =>
  t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export function report(jobs, proofs, links) {
  const ok = [],
    todo = [];
  jobs.forEach((t, i) => {
    const id = links.get(i);
    if (proofs[id]) ok.push(`R${i + 1} · ${t}\n  E${id + 1} · ${proofs[id]}`);
    else todo.push(`R${i + 1} · ${t}`);
  });
  return ["本人选定的依据", ...ok, "", "待核 · 暂不写入简历", ...todo].join(
    "\n",
  );
}
export function mount(root) {
  root.innerHTML = `<div class="zy"><div class="zy-wrap">
 <small>职映　/　岗位匹配　　 01 — 02</small><h1>岗位证据台</h1>
 <p>选一条要求，再点能支持它的经历。拿不准就留在待核清单。资料只在当前页处理，刷新即清空。</p>
 <details><summary>换成自己的材料　/　修改原文</summary><form>
 <div class="zy-grid"><label>岗位要求 · 每行一条<textarea required rows="5" maxlength="12000"></textarea></label>
 <label>经历原文 · 可留空<textarea rows="5" maxlength="18000"></textarea></label></div>
 <button class="zy-main">重新核对并清空旧关联</button><span role="alert"></span></form></details>
 <div class="zy-status"><b></b><progress aria-label="已关联要求"></progress></div>
 <div class="zy-grid"><section><h2>01　岗位要求</h2><div class="zy-j"></div></section>
 <section><h2>02　选择一条依据</h2><div class="zy-e"></div></section></div>
 <div class="zy-bottom"><div><strong>待核清单</strong><p></p></div><button class="zy-main" type="button">导出核对单 ↓</button></div>
 <div role="status"></div></div></div>`;
  const q = (s) => root.querySelector(s);
  const [a, b] = root.querySelectorAll("textarea");
  [a.value, b.value] = example;
  let jobs = lines(a.value),
    proofs = lines(b.value),
    links = new Map([[0, 0]]),
    active = 0,
    sample = true;
  function draw(focus) {
    q(".zy-status b").textContent =
      (sample ? "合成示例" : "本次材料") +
      "　已关联 " +
      links.size +
      " / " +
      jobs.length;
    q("progress").max = jobs.length;
    q("progress").value = links.size;
    q(".zy-j").innerHTML = jobs
      .map(
        (t, i) =>
          `<button aria-pressed="${i === active}" data-j="${i}"><small>R${i + 1}　${links.has(i) ? "→ E" + (links.get(i) + 1) : "待核"}</small>${safe(t)}</button>`,
      )
      .join("");
    q(".zy-e").innerHTML =
      `<p>正在核对 R${active + 1} · ${safe(jobs[active])}</p>` +
      (proofs
        .map(
          (t, i) =>
            `<button aria-pressed="${links.get(active) === i}" data-e="${i}"><small>E${i + 1}　${links.get(active) === i ? "✓ 已选" : "关联此句"}</small>${safe(t)}</button>`,
        )
        .join("") || "暂无经历，请展开上方材料补充。") +
      "<button data-clear>撤销关联，留待核实</button>";
    q(".zy-bottom p").textContent =
      jobs.filter((_, i) => !links.has(i)).join("　/　") ||
      "每项均有自选依据，请核对原文是否足以支持。";
    if (focus) q(focus)?.focus();
  }
  root.oninput = () => {
    q("[role=alert]").textContent = "原文已修改，重新核对后生效。";
    q(".zy-bottom button").disabled = true;
  };
  q("form").onsubmit = (e) => {
    e.preventDefault();
    const j = lines(a.value),
      p = lines(b.value);
    if (!j.length || Math.max(j.length, p.length) > 100) {
      q("[role=alert]").textContent = "至少一条有效要求，每栏最多 100 条。";
      return;
    }
    jobs = j;
    proofs = p;
    links.clear();
    active = 0;
    sample = false;
    q("details").open = false;
    q("[role=alert]").textContent = "";
    q(".zy-bottom button").disabled = false;
    q("[role=status]").textContent = "已更新材料，旧关联已清空。";
    draw("[data-j]");
  };
  root.onclick = (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const { j, e: id, clear } = btn.dataset;
    if (j !== undefined) {
      active = Number(j);
      draw('[data-j="' + j + '"]');
      if (matchMedia("(max-width:720px)").matches)
        q(".zy-e").scrollIntoView({ block: "center" });
    } else if (id !== undefined || clear !== undefined) {
      if (id !== undefined) links.set(active, Number(id));
      else links.delete(active);
      q("[role=status]").textContent =
        "R" +
        (active + 1) +
        (id !== undefined ? " 已关联 E" + (Number(id) + 1) : " 已列入待核");
      draw(id !== undefined ? '[data-e="' + id + '"]' : "[data-clear]");
    } else if (btn.closest(".zy-bottom")) {
      const url = URL.createObjectURL(
        new Blob(
          [
            (sample ? "合成示例" : "手工核对") +
              "\n" +
              report(jobs, proofs, links),
          ],
          { type: "text/plain;charset=utf-8" },
        ),
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = "职映-岗位核对.txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    }
  };
  draw();
  return () => {
    root.oninput = root.onclick = null;
    root.replaceChildren();
  };
}
