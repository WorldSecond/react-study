import { useState, ChangeEvent } from 'react'
import './HooksCommon.css'

/**
 * useState Hook 示例
 * 
 * useState是React中最基础的Hook，用于在函数组件中添加状态
 * 
 * 语法：
 * const [state, setState] = useState(initialValue)
 * 
 * 参数：
 * - initialValue: 状态的初始值（可以是任何类型）
 * 
 * 返回值：
 * - 数组，包含两个元素：
 *   1. state: 当前状态值
 *   2. setState: 更新状态的函数
 * 
 * 特点：
 * - 每次组件重新渲染时，useState返回的状态值是最新的
 * - setState函数是稳定的，不会在重新渲染时改变
 * - 可以多次调用useState来管理多个独立的状态
 * - TypeScript会自动推断类型，也可以显式指定类型
 */

/**
 * 用户信息类型定义
 */
interface User {
  name: string
  age: number
  email: string
}

/**
 * 基础计数器示例
 * 展示useState的基本用法
 * 
 * @returns JSX元素
 */
function Counter(): JSX.Element {
  // 使用useState初始化状态，初始值为0
  // TypeScript会自动推断count为number类型，setCount为React.Dispatch<React.SetStateAction<number>>
  const [count, setCount] = useState<number>(0)

  return (
    <div className="demo-box">
      <h4>基础计数器</h4>
      <p>当前计数: <strong>{count}</strong></p>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={() => setCount(count - 1)}>-1</button>
        <button onClick={() => setCount(0)}>重置</button>
      </div>
    </div>
  )
}

/**
 * 函数式更新示例
 * 当新状态依赖于旧状态时，应该使用函数式更新
 * 
 * 函数式更新的优势：
 * - 避免闭包陷阱
 * - 支持批量更新
 * - 确保获取最新的状态值
 * 
 * @returns JSX元素
 */
function FunctionalUpdate(): JSX.Element {
  const [count, setCount] = useState<number>(0)

  /**
   * 错误方式：在快速点击时可能丢失更新
   * 因为两次setCount都基于同一个count值
   */
  const handleIncrementWrong = (): void => {
    setCount(count + 1)
    setCount(count + 1) // 这两次调用都基于同一个count值
  }

  /**
   * 正确方式：使用函数式更新
   * 每次都能获取最新的状态值
   */
  const handleIncrementRight = (): void => {
    // 使用函数式更新，prevCount是当前最新的状态值
    setCount((prevCount) => prevCount + 1)
    setCount((prevCount) => prevCount + 1) // 每次都能获取最新的状态
  }

  return (
    <div className="demo-box">
      <h4>函数式更新</h4>
      <p>当前计数: <strong>{count}</strong></p>
      <div className="button-group">
        <button onClick={handleIncrementWrong}>
          错误方式（点击两次只增加1）
        </button>
        <button onClick={handleIncrementRight}>
          正确方式（点击两次增加2）
        </button>
        <button onClick={() => setCount(0)}>重置</button>
      </div>
    </div>
  )
}

/**
 * 对象状态示例
 * 管理对象类型的状态
 * 
 * 注意：
 * - 更新对象时需要使用展开运算符，保持不可变性
 * - TypeScript会检查对象属性的类型
 * 
 * @returns JSX元素
 */
function ObjectState(): JSX.Element {
  // 初始值是一个对象，类型为User
  const [user, setUser] = useState<User>({
    name: '',
    age: 0,
    email: ''
  })

  /**
   * 更新用户姓名
   * @param name - 新的姓名
   */
  const updateName = (name: string): void => {
    // 更新对象状态时，需要展开旧对象，只更新需要的属性
    setUser((prevUser) => ({
      ...prevUser, // 展开旧对象的所有属性
      name // 更新name属性
    }))
  }

  /**
   * 更新用户年龄
   * @param age - 新的年龄（字符串，需要转换为数字）
   */
  const updateAge = (age: string): void => {
    setUser((prevUser) => ({
      ...prevUser,
      age: parseInt(age) || 0 // 转换为数字，如果转换失败则使用0
    }))
  }

  /**
   * 更新用户邮箱
   * @param email - 新的邮箱
   */
  const updateEmail = (email: string): void => {
    setUser((prevUser) => ({
      ...prevUser,
      email
    }))
  }

  return (
    <div className="demo-box">
      <h4>对象状态管理</h4>
      <div className="form-group">
        <label>
          姓名：
          <input 
            type="text" 
            value={user.name}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateName(e.target.value)}
            placeholder="输入姓名"
          />
        </label>
        <label>
          年龄：
          <input 
            type="number" 
            value={user.age}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateAge(e.target.value)}
            placeholder="输入年龄"
          />
        </label>
        <label>
          邮箱：
          <input 
            type="email" 
            value={user.email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateEmail(e.target.value)}
            placeholder="输入邮箱"
          />
        </label>
      </div>
      <div className="result-box">
        <pre>{JSON.stringify(user, null, 2)}</pre>
      </div>
    </div>
  )
}

/**
 * 数组状态示例
 * 管理数组类型的状态
 * 
 * 数组操作的常见模式：
 * - 添加：使用展开运算符 [...items, newItem]
 * - 删除：使用filter方法
 * - 更新：使用map方法
 * 
 * @returns JSX元素
 */
function ArrayState(): JSX.Element {
  // 数组类型的状态，元素类型为string
  const [items, setItems] = useState<string[]>(['React', 'Vue'])
  const [newItem, setNewItem] = useState<string>('')

  /**
   * 添加元素：使用展开运算符
   */
  const addItem = (): void => {
    if (newItem.trim()) {
      setItems([...items, newItem])
      setNewItem('')
    }
  }

  /**
   * 删除元素：使用filter方法
   * @param index - 要删除的元素的索引
   */
  const removeItem = (index: number): void => {
    setItems(items.filter((_, i) => i !== index))
  }

  /**
   * 更新元素：使用map方法
   * @param index - 要更新的元素的索引
   * @param newValue - 新的值
   */
  const updateItem = (index: number, newValue: string): void => {
    setItems(items.map((item, i) => i === index ? newValue : item))
  }

  /**
   * 处理键盘事件，按Enter键添加项目
   * @param e - 键盘事件
   */
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      addItem()
    }
  }

  return (
    <div className="demo-box">
      <h4>数组状态管理</h4>
      <div className="input-group">
        <input 
          type="text" 
          value={newItem}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setNewItem(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="输入新项目"
        />
        <button onClick={addItem}>添加</button>
      </div>
      <ul className="item-list">
        {items.map((item, index) => (
          <li key={index}>
            <input 
              value={item}
              onChange={(e: ChangeEvent<HTMLInputElement>) => updateItem(index, e.target.value)}
            />
            <button onClick={() => removeItem(index)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * 惰性初始化示例
 * 当初始值需要通过复杂计算得到时，使用函数形式
 * 
 * 惰性初始化的优势：
 * - 只在首次渲染时执行
 * - 避免每次渲染都重新计算
 * - 适用于计算成本高的初始值
 * 
 * @returns JSX元素
 */
function LazyInitialization(): JSX.Element {
  // 惰性初始化：传入一个函数，只在首次渲染时执行
  const [expensiveValue, setExpensiveValue] = useState<number>(() => {
    console.log('只在首次渲染时执行')
    // 模拟复杂计算
    return Math.random() * 100
  })

  const [count, setCount] = useState<number>(0)

  return (
    <div className="demo-box">
      <h4>惰性初始化</h4>
      <p>初始值: <strong>{expensiveValue.toFixed(2)}</strong></p>
      <p>重新渲染次数: <strong>{count}</strong></p>
      <p className="note">
        注意：即使count改变导致重新渲染，expensiveValue的初始值计算函数不会再次执行
      </p>
      <button onClick={() => setCount(count + 1)}>触发重新渲染</button>
    </div>
  )
}

/**
 * 主演示组件
 * 
 * @returns JSX元素
 */
function UseStateDemo(): JSX.Element {
  return (
    <div className="hooks-demo-container">
      <h2>useState Hook 详解</h2>
      
      <section className="intro-section">
        <h3>什么是useState？</h3>
        <p>
          useState是React提供的一个Hook，用于在函数组件中添加状态。
          它返回一个数组，包含当前状态值和更新状态的函数。
        </p>
      </section>

      <Counter />
      <FunctionalUpdate />
      <ObjectState />
      <ArrayState />
      <LazyInitialization />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>当新状态依赖于旧状态时，使用函数式更新</li>
          <li>更新对象或数组时，记得使用展开运算符保持不可变性</li>
          <li>初始值计算复杂时，使用函数形式的惰性初始化</li>
          <li>可以多次调用useState来管理多个独立的状态</li>
          <li>状态更新是异步的，不要期望立即获取更新后的值</li>
          <li>使用TypeScript为状态添加类型，提高代码安全性</li>
        </ul>
      </section>
    </div>
  )
}

export default UseStateDemo

