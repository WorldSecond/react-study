import { Routes, Route, Link } from 'react-router'
import './App.css'

// 函数组件示例
import FunctionComponentDemo from './components/FunctionComponent/FunctionComponentDemo'

// Hooks示例
import HooksDemo from './components/Hooks/HooksDemo'
import UseStateDemo from './components/Hooks/UseStateDemo'
import UseEffectDemo from './components/Hooks/UseEffectDemo'
import UseContextDemo from './components/Hooks/UseContextDemo'
import UseReducerDemo from './components/Hooks/UseReducerDemo'
import UseMemoDemo from './components/Hooks/UseMemoDemo'
import UseCallbackDemo from './components/Hooks/UseCallbackDemo'
import CustomHooksDemo from './components/Hooks/CustomHooksDemo'

// 状态管理示例
import ReduxDemo from './components/StateManagement/ReduxDemo'
import ZustandDemo from './components/StateManagement/ZustandDemo'
import RecoilDemo from './components/StateManagement/RecoilDemo'

// 性能优化示例
import MemoDemo from './components/Performance/MemoDemo'
import VirtualListDemo from './components/Performance/VirtualListDemo'
import ConcurrentFeaturesDemo from './components/Performance/ConcurrentFeaturesDemo'

// 其他知识点
import RefsDemo from './components/Additional/RefsDemo'

/**
 * 主应用组件
 * 
 * 使用React Router进行路由管理
 * 展示了React学习的各个知识点模块
 * 
 * React Router v7 特性：
 * - 声明式路由配置
 * - 嵌套路由支持
 * - 代码分割和懒加载
 * - 类型安全的路由（TypeScript支持）
 */
function App(): JSX.Element {
  return (
    <div className="app">
      <nav className="nav">
        <h1>React 学习项目</h1>
        <div className="nav-links">
          <Link to="/">首页</Link>
          <Link to="/function-component">函数组件</Link>
          <Link to="/hooks">Hooks总览</Link>
          <Link to="/hooks/useState">useState</Link>
          <Link to="/hooks/useEffect">useEffect</Link>
          <Link to="/hooks/useContext">useContext</Link>
          <Link to="/hooks/useReducer">useReducer</Link>
          <Link to="/hooks/useMemo">useMemo</Link>
          <Link to="/hooks/useCallback">useCallback</Link>
          <Link to="/hooks/custom">自定义Hooks</Link>
          <Link to="/state/redux">Redux</Link>
          <Link to="/state/zustand">Zustand</Link>
          <Link to="/state/recoil">Recoil</Link>
          <Link to="/performance/memo">Memo优化</Link>
          <Link to="/performance/virtual-list">虚拟列表</Link>
          <Link to="/performance/concurrent">并发特性</Link>
          <Link to="/additional/refs">Refs</Link>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/function-component" element={<FunctionComponentDemo />} />
          <Route path="/hooks" element={<HooksDemo />} />
          <Route path="/hooks/useState" element={<UseStateDemo />} />
          <Route path="/hooks/useEffect" element={<UseEffectDemo />} />
          <Route path="/hooks/useContext" element={<UseContextDemo />} />
          <Route path="/hooks/useReducer" element={<UseReducerDemo />} />
          <Route path="/hooks/useMemo" element={<UseMemoDemo />} />
          <Route path="/hooks/useCallback" element={<UseCallbackDemo />} />
          <Route path="/hooks/custom" element={<CustomHooksDemo />} />
          <Route path="/state/redux" element={<ReduxDemo />} />
          <Route path="/state/zustand" element={<ZustandDemo />} />
          <Route path="/state/recoil" element={<RecoilDemo />} />
          <Route path="/performance/memo" element={<MemoDemo />} />
          <Route path="/performance/virtual-list" element={<VirtualListDemo />} />
          <Route path="/performance/concurrent" element={<ConcurrentFeaturesDemo />} />
          <Route path="/additional/refs" element={<RefsDemo />} />
        </Routes>
      </main>
    </div>
  )
}

/**
 * 首页组件
 * 展示项目概览和学习路径
 * 
 * @returns 首页JSX元素
 */
function Home(): JSX.Element {
  return (
    <div className="home">
      <h2>欢迎来到React学习项目</h2>
      <div className="learning-path">
        <section>
          <h3>📚 学习内容</h3>
          <ul>
            <li><strong>函数组件</strong> - React的现代组件编写方式</li>
            <li><strong>Hooks</strong> - React 16.8+引入的函数式编程特性</li>
            <li><strong>状态管理</strong> - Redux、Zustand、Recoil三种方案对比</li>
            <li><strong>路由</strong> - React Router的使用</li>
            <li><strong>性能优化</strong> - memo、虚拟列表、并发特性</li>
            <li><strong>其他知识点</strong> - Refs、错误边界等</li>
          </ul>
        </section>
        <section>
          <h3>🎯 学习建议</h3>
          <ol>
            <li>从函数组件开始，理解组件的基本概念</li>
            <li>学习基础Hooks（useState、useEffect）</li>
            <li>掌握高级Hooks（useContext、useReducer、useMemo、useCallback）</li>
            <li>了解不同状态管理方案的适用场景</li>
            <li>学习性能优化技巧，提升应用性能</li>
          </ol>
        </section>
      </div>
    </div>
  )
}

export default App

