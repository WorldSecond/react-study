import { useState } from 'react'
import './FunctionComponentDemo.css'

/**
 * 函数组件示例
 * 
 * React中有两种组件类型：
 * 1. 类组件（Class Components）- 使用ES6类定义
 * 2. 函数组件（Function Components）- 使用函数定义（推荐）
 * 
 * 函数组件的优势：
 * - 代码更简洁，易于理解
 * - 性能更好（React团队优化重点）
 * - 更容易测试
 * - 支持Hooks，可以完全替代类组件
 * 
 * 函数组件的基本结构：
 * - 接收props作为参数
 * - 返回JSX（React元素）
 * - 可以使用Hooks来管理状态和副作用
 */

/**
 * 基础函数组件示例
 * 展示如何创建一个简单的函数组件
 */
function Greeting({ name }) {
  return <h2>你好, {name}!</h2>
}

/**
 * 带状态的函数组件
 * 使用useState Hook来管理组件内部状态
 */
function Counter() {
  // useState Hook: 用于在函数组件中添加状态
  // 返回一个数组：[当前状态值, 更新状态的函数]
  const [count, setCount] = useState(0)

  return (
    <div className="counter">
      <p>当前计数: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加</button>
      <button onClick={() => setCount(count - 1)}>减少</button>
      <button onClick={() => setCount(0)}>重置</button>
    </div>
  )
}

/**
 * 带条件渲染的函数组件
 * 展示如何在函数组件中进行条件渲染
 */
function ConditionalRender({ isLoggedIn }) {
  // 条件渲染的几种方式：
  // 1. 使用三元运算符
  // 2. 使用 && 运算符
  // 3. 使用if语句（在函数体内部）
  
  return (
    <div>
      {isLoggedIn ? (
        <p>欢迎回来！</p>
      ) : (
        <p>请先登录</p>
      )}
      
      {/* 使用 && 运算符进行条件渲染 */}
      {isLoggedIn && <button>退出登录</button>}
    </div>
  )
}

/**
 * 列表渲染示例
 * 展示如何在函数组件中渲染列表
 */
function ListDemo() {
  const items = ['React', 'Vue', 'Angular', 'Svelte']
  
  return (
    <ul>
      {/* 使用map方法渲染列表，注意需要提供key属性 */}
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

/**
 * 事件处理示例
 * 展示如何在函数组件中处理事件
 */
function EventHandlerDemo() {
  const [message, setMessage] = useState('')

  // 事件处理函数
  const handleClick = () => {
    setMessage('按钮被点击了！')
  }

  const handleChange = (e) => {
    setMessage(e.target.value)
  }

  return (
    <div>
      <input 
        type="text" 
        value={message} 
        onChange={handleChange}
        placeholder="输入一些文字..."
      />
      <button onClick={handleClick}>点击我</button>
      <p>{message}</p>
    </div>
  )
}

/**
 * 主演示组件
 * 整合所有函数组件的示例
 */
function FunctionComponentDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="function-component-demo">
      <h2>函数组件示例</h2>
      
      <section className="demo-section">
        <h3>1. 基础函数组件</h3>
        <p>最简单的函数组件，接收props并返回JSX</p>
        <Greeting name="React学习者" />
      </section>

      <section className="demo-section">
        <h3>2. 带状态的函数组件</h3>
        <p>使用useState Hook管理组件状态</p>
        <Counter />
      </section>

      <section className="demo-section">
        <h3>3. 条件渲染</h3>
        <p>根据条件渲染不同的内容</p>
        <label>
          <input 
            type="checkbox" 
            checked={isLoggedIn}
            onChange={(e) => setIsLoggedIn(e.target.checked)}
          />
          登录状态
        </label>
        <ConditionalRender isLoggedIn={isLoggedIn} />
      </section>

      <section className="demo-section">
        <h3>4. 列表渲染</h3>
        <p>使用map方法渲染列表，注意key属性的重要性</p>
        <ListDemo />
      </section>

      <section className="demo-section">
        <h3>5. 事件处理</h3>
        <p>在函数组件中处理用户交互事件</p>
        <EventHandlerDemo />
      </section>

      <section className="demo-section">
        <h3>💡 函数组件最佳实践</h3>
        <ul>
          <li>使用函数声明或箭头函数定义组件</li>
          <li>组件名使用PascalCase（大驼峰命名）</li>
          <li>保持组件小而专注（单一职责原则）</li>
          <li>使用Hooks管理状态和副作用</li>
          <li>合理使用props和state</li>
          <li>提取可复用的逻辑到自定义Hooks</li>
        </ul>
      </section>
    </div>
  )
}

export default FunctionComponentDemo

