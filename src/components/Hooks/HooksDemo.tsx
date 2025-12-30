import { Link } from 'react-router'
import './HooksDemo.css'

/**
 * Hooks总览页面
 * 
 * React Hooks是React 16.8引入的新特性
 * 允许你在函数组件中使用状态和其他React特性
 * 
 * Hooks的优势：
 * 1. 代码复用：可以在多个组件间共享状态逻辑
 * 2. 简化组件：不需要类组件就能使用状态
 * 3. 更好的组织：相关逻辑可以组织在一起
 * 4. 更容易测试：函数组件比类组件更容易测试
 * 
 * Hooks规则：
 * 1. 只在函数组件的顶层调用Hooks
 * 2. 不要在循环、条件或嵌套函数中调用Hooks
 * 3. 只在React函数组件或自定义Hooks中调用Hooks
 * 
 * @returns JSX元素
 */
function HooksDemo(): JSX.Element {
  return (
    <div className="hooks-demo">
      <h2>React Hooks 总览</h2>
      
      <section className="hooks-intro">
        <h3>什么是Hooks？</h3>
        <p>
          Hooks是React 16.8引入的新特性，它允许你在不编写类组件的情况下使用状态和其他React特性。
          Hooks让你可以在函数组件中"钩入"React的特性。
        </p>
      </section>

      <section className="hooks-list">
        <h3>常用Hooks</h3>
        
        <div className="hook-card">
          <h4>useState</h4>
          <p>用于在函数组件中添加状态管理</p>
          <Link to="/hooks/useState">查看示例 →</Link>
        </div>

        <div className="hook-card">
          <h4>useEffect</h4>
          <p>用于处理副作用（数据获取、订阅、手动DOM操作等）</p>
          <Link to="/hooks/useEffect">查看示例 →</Link>
        </div>

        <div className="hook-card">
          <h4>useContext</h4>
          <p>用于在组件树中共享数据，避免props层层传递</p>
          <Link to="/hooks/useContext">查看示例 →</Link>
        </div>

        <div className="hook-card">
          <h4>useReducer</h4>
          <p>useState的替代方案，适用于复杂的状态逻辑</p>
          <Link to="/hooks/useReducer">查看示例 →</Link>
        </div>

        <div className="hook-card">
          <h4>useMemo</h4>
          <p>用于缓存计算结果，优化性能</p>
          <Link to="/hooks/useMemo">查看示例 →</Link>
        </div>

        <div className="hook-card">
          <h4>useCallback</h4>
          <p>用于缓存函数，避免不必要的重新创建</p>
          <Link to="/hooks/useCallback">查看示例 →</Link>
        </div>

        <div className="hook-card">
          <h4>自定义Hooks</h4>
          <p>将组件逻辑提取到可复用的函数中</p>
          <Link to="/hooks/custom">查看示例 →</Link>
        </div>
      </section>

      <section className="hooks-rules">
        <h3>Hooks使用规则</h3>
        <ol>
          <li>
            <strong>只在顶层调用Hooks</strong>
            <p>不要在循环、条件或嵌套函数中调用Hooks</p>
          </li>
          <li>
            <strong>只在React函数中调用Hooks</strong>
            <p>在React函数组件或自定义Hooks中调用Hooks</p>
          </li>
          <li>
            <strong>保持Hooks调用顺序一致</strong>
            <p>React依赖Hooks的调用顺序来正确管理状态</p>
          </li>
        </ol>
      </section>
    </div>
  )
}

export default HooksDemo

