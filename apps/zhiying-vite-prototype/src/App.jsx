import {lazy, Suspense} from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { zhiyingTheme } from './theme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
const KnowledgeBase = lazy(() => import('./pages/KnowledgeBase'));
const JDParse = lazy(() => import('./pages/JDParse'));
const AIMatch = lazy(() => import('./pages/AIMatch'));
const ResumeGenerator = lazy(() => import('./pages/ResumeGenerator'));
const Interview = lazy(() => import('./pages/Interview'));

function App() {
  return (
    <ConfigProvider theme={zhiyingTheme}>
      <HashRouter>
        <div className="min-h-screen bg-bg">
          <Navbar />
          <aside className="bg-primary text-white pt-24 pb-4 px-4 text-center text-sm" role="note">
            开发中 · 离线交互原型。岗位与反馈使用合成示例，证据得分可手动试算。未接入 AI 或简历 PDF 服务。请只使用演示资料。
          </aside>
          <main className="flex-1">
            <Suspense fallback={<p role="status" className="p-8 text-center">正在打开练习…</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/knowledge-base" element={<KnowledgeBase />} />
              <Route path="/jd-parse" element={<JDParse />} />
              <Route path="/ai-match" element={<AIMatch />} />
              <Route path="/resume-generator" element={<ResumeGenerator />} />
              <Route path="/interview" element={<Interview />} />
            </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </ConfigProvider>
  );
}

export default App;
