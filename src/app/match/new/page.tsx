"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { mount } from "../../../../docs/site/evidence/board.mjs";
import "../../../../docs/site/evidence/board.css";

export default function MatchCreatePage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => mount(ref.current!), []);
  return (
    <>
      <div ref={ref} />
      <nav className="flex flex-wrap justify-center gap-6 p-6">
        <Link href="/dashboard">返回工作台</Link>
        <Link href="/match/demo/result">查看独立的模拟分析报告</Link>
      </nav>
    </>
  );
}
