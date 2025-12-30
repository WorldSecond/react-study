import { useRef, useState, useEffect } from 'react'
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
 */

/**
 * 访问DOM元素示例
 */
function DomRefExample() {
  const inputRef = useRef(null)
  const [value, setValue] = useState('')

  const focusInput = () => {
    // 使用ref访问DOM元素
    inputRef.current?.focus()
  }

  const selectText = () => {
    inputRef.current?.select()
  }

  return (
    <div className="demo-box">
      <h4>访问DOM元素</h4>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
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
 */
function MutableValueExample() {
  const [count, setCount] = useState(0)
  const renderCount = useRef(0) // 存储渲染次数，不触发重新渲染

  useEffect(() => {
    renderCount.current += 1
  })

  const intervalRef = useRef(null) // 存储定时器ID

  const startTimer = () => {
    if (intervalRef.current) return

    intervalRef.current = setInterval(() => {
      setCount(prev => prev + 1)
    }, 1000)
  }

  const stopTimer = () => {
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
 */
function PreviousValueExample() {
  const [count, setCount] = useState(0)
  const prevCountRef = useRef()

  useEffect(() => {
    prevCountRef.current = count
  })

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
 */
function RefsDemo() {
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
        </ul>
      </section>
    </div>
  )
}

export default RefsDemo

