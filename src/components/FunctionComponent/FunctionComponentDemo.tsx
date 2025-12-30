import { useState, ChangeEvent } from 'react'
import './FunctionComponentDemo.css'
import { JSX } from 'react/jsx-runtime'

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
 * Greeting组件的Props类型定义
 */
interface GreetingProps {
  name: string // 要问候的名字
}

/**
 * 基础函数组件示例
 * 展示如何创建一个简单的函数组件
 * 
 * @param props - 组件属性
 * @returns JSX元素
 */
function Greeting({ name }: GreetingProps): JSX.Element {
  return <h2>你好, {name}!</h2>
}

/**
 * 带状态的函数组件
 * 使用useState Hook来管理组件内部状态
 * 
 * useState Hook说明：
 * - 用于在函数组件中添加状态
 * - 返回一个数组：[当前状态值, 更新状态的函数]
 * - 状态更新会触发组件重新渲染
 * 
 * @returns JSX元素
 */
function Counter(): JSX.Element {
  // useState Hook: 用于在函数组件中添加状态
  // 返回一个数组：[当前状态值, 更新状态的函数]
  // TypeScript会自动推断count的类型为number，setCount的类型为React.Dispatch<React.SetStateAction<number>>
  const [count, setCount] = useState<number>(0)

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
 * ConditionalRender组件的Props类型定义
 */
interface ConditionalRenderProps {
  isLoggedIn: boolean // 是否已登录
}

/**
 * 带条件渲染的函数组件
 * 展示如何在函数组件中进行条件渲染
 * 
 * 条件渲染的几种方式：
 * 1. 使用三元运算符
 * 2. 使用 && 运算符
 * 3. 使用if语句（在函数体内部）
 * 
 * @param props - 组件属性
 * @returns JSX元素
 */
function ConditionalRender({ isLoggedIn }: ConditionalRenderProps): JSX.Element {
  return (
    <div>
      {/* 使用三元运算符进行条件渲染 */}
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
 * 
 * 注意：
 * - 使用map方法渲染列表时，必须提供key属性
 * - key应该是稳定、唯一、可预测的值
 * - 使用index作为key只在列表不会重新排序时可用
 * 
 * @returns JSX元素
 */
function ListDemo(): JSX.Element {
  // 定义框架列表，类型为string[]
  const items: string[] = ['React', 'Vue', 'Angular', 'Svelte']
  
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
 * 
 * React事件处理说明：
 * - React使用合成事件（SyntheticEvent），是原生事件的跨浏览器包装器
 * - 事件处理函数通常以handle开头命名
 * - 可以使用箭头函数或普通函数
 * 
 * @returns JSX元素
 */
function EventHandlerDemo(): JSX.Element {
  // 使用useState管理输入框的值
  const [message, setMessage] = useState<string>('')

  /**
   * 点击事件处理函数
   * 更新message状态
   */
  const handleClick = (): void => {
    setMessage('按钮被点击了！')
  }

  /**
   * 输入框变化事件处理函数
   * @param e - 输入事件对象
   */
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    // e.target.value是string类型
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
 * 
 * @returns JSX元素
 */
function FunctionComponentDemo(): JSX.Element {
  // 使用useState管理登录状态
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)

  /**
   * 处理复选框变化事件
   * @param e - 复选框变化事件
   */
  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setIsLoggedIn(e.target.checked)
  }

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
            onChange={handleCheckboxChange}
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
          <li>使用TypeScript为props和state添加类型定义</li>
        </ul>
      </section>
    </div>
  )
}

export default FunctionComponentDemo

