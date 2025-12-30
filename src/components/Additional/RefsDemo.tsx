import { useRef, useState, useEffect, ChangeEvent } from 'react'
import './Additional.css'

/**
 * Refs 示例
 * 
 * Refs提供了一种访问DOM节点或React元素的方式
 * 
 * 使用场景：
 * - 访问DOM元素（焦点、滚动、动画等）
 * - 存储可变值（不触发重新渲染）
 * - 访问子组件实例（类组件）
 * 
 * 创建方式：
 * - useRef Hook（函数组件）
 * - createRef（类组件）
 * 
 * TypeScript中的useRef类型：
 * - useRef<HTMLInputElement>(null) - DOM元素引用
 * - useRef<number>(0) - 存储可变值
 * - useRef<NodeJS.Timeout | null>(null) - 定时器引用
 */

/**
 * 访问DOM元素示例
 * 展示如何使用ref访问DOM元素
 * 
 * @returns JSX元素
 */
function DomRefExample(): JSX.Element {
  // useRef的类型参数指定了ref指向的元素类型
  // HTMLInputElement表示这是一个input元素的引用
  const inputRef = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState<string>('')

  /**
   * 聚焦输入框
   * 使用可选链操作符(?.)安全地访问ref.current
   */
  const focusInput = (): void => {
    // 使用ref访问DOM元素
    // 可选链操作符确保如果inputRef.current为null时不会报错
    inputRef.current?.focus()
  }

  /**
   * 选中输入框中的文字
   */
  const selectText = (): void => {
    inputRef.current?.select()
  }

  return (
    <div className="demo-box">
      <h4>访问DOM元素</h4>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        placeholder="输入文字"
      />
      <div className="button-group">
        <button onClick={focusInput}>聚焦输入框</button>
        <button onClick={selectText}>选中文字</button>
      </div>
    </div>
  )
}

/**
 * 存储可变值示例
 * ref的current属性改变不会触发重新渲染
 * 
 * 使用场景：
 * - 存储定时器ID
 * - 存储前一个props或state的值
 * - 存储不需要触发渲染的值
 * 
 * @returns JSX元素
 */
function MutableValueExample(): JSX.Element {
  const [count, setCount] = useState<number>(0)
  // 存储渲染次数，不触发重新渲染
  // number类型表示存储的是数字
  const renderCount = useRef<number>(0)

  useEffect(() => {
    // 更新渲染次数，不会触发重新渲染
    renderCount.current += 1
  })

  // 存储定时器ID，类型为NodeJS.Timeout | null
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  /**
   * 开始计时器
   */
  const startTimer = (): void => {
    if (intervalRef.current) return

    intervalRef.current = setInterval(() => {
      setCount((prev) => prev + 1)
    }, 1000)
  }

  /**
   * 停止计时器
   */
  const stopTimer = (): void => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  return (
    <div className="demo-box">
      <h4>存储可变值</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>渲染次数: <strong>{renderCount.current}</strong></p>
      <p className="note">渲染次数使用ref存储，不会触发重新渲染</p>
      <div className="button-group">
        <button onClick={startTimer}>开始计时</button>
        <button onClick={stopTimer}>停止计时</button>
      </div>
    </div>
  )
}

/**
 * 前一个值示例
 * 使用ref保存前一个props或state的值
 * 
 * 注意：
 * - ref.current在渲染期间读取可能不是最新的值
 * - 应该在useEffect中更新ref.current
 * 
 * @returns JSX元素
 */
function PreviousValueExample(): JSX.Element {
  const [count, setCount] = useState<number>(0)
  // 使用undefined作为初始值，类型为number | undefined
  const prevCountRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    // 在effect中更新ref，确保获取的是最新的值
    prevCountRef.current = count
  })

  // 获取前一个值
  const prevCount = prevCountRef.current

  return (
    <div className="demo-box">
      <h4>保存前一个值</h4>
      <p>当前值: <strong>{count}</strong></p>
      <p>前一个值: <strong>{prevCount ?? '无'}</strong></p>
      <button onClick={() => setCount(count + 1)}>增加</button>
    </div>
  )
}

/**
 * 主演示组件
 * 
 * @returns JSX元素
 */
function RefsDemo(): JSX.Element {
  return (
    <div className="additional-demo">
      <h2>Refs 详解</h2>
      
      <section className="intro-section">
        <h3>什么是Refs？</h3>
        <p>
          Refs提供了一种访问DOM节点或React元素的方式。
          在函数组件中，使用useRef Hook创建ref。
        </p>
      </section>

      <DomRefExample />
      <MutableValueExample />
      <PreviousValueExample />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>ref.current改变不会触发重新渲染</li>
          <li>不要在渲染期间读取或写入ref.current</li>
          <li>ref主要用于访问DOM或存储可变值</li>
          <li>避免过度使用ref，优先使用state和props</li>
          <li>ref可以传递给子组件（使用forwardRef）</li>
          <li>使用TypeScript为ref添加类型，提高代码安全性</li>
        </ul>
      </section>
    </div>
  )
}

export default RefsDemo

