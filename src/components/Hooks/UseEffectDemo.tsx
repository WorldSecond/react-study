import { useState, useEffect, ChangeEvent } from 'react'
import './HooksCommon.css'

/**
 * useEffect Hook 示例
 * 
 * useEffect用于处理副作用（side effects）
 * 副作用包括：数据获取、订阅、手动修改DOM、定时器等
 * 
 * 语法：
 * useEffect(() => {
 *   // 副作用代码
 *   return () => {
 *     // 清理函数（可选）
 *   }
 * }, [dependencies])
 * 
 * 参数：
 * 1. effect函数：包含副作用逻辑的函数
 * 2. dependencies数组（可选）：依赖项数组
 * 
 * 执行时机：
 * - 组件挂载后执行
 * - 依赖项改变时执行
 * - 组件卸载前执行清理函数（如果有）
 * 
 * TypeScript注意事项：
 * - useEffect的返回类型是void或清理函数
 * - 清理函数的类型是() => void
 * - 依赖数组的类型是ReadonlyArray<any>
 */

/**
 * 用户数据类型定义
 */
interface User {
  id: number
  name: string
  email: string
}

/**
 * 基础useEffect示例
 * 每次渲染后都会执行
 * 
 * @returns JSX元素
 */
function BasicEffect(): JSX.Element {
  const [count, setCount] = useState<number>(0)

  // 没有依赖数组，每次渲染后都执行
  useEffect(() => {
    console.log('组件渲染了，当前count:', count)
    document.title = `计数: ${count}`
  })

  return (
    <div className="demo-box">
      <h4>基础useEffect（每次渲染都执行）</h4>
      <p>计数: <strong>{count}</strong></p>
      <p className="note">打开控制台查看日志，页面标题也会更新</p>
      <button onClick={() => setCount(count + 1)}>增加</button>
    </div>
  )
}

/**
 * 带依赖数组的useEffect
 * 只在依赖项改变时执行
 * 
 * @returns JSX元素
 */
function EffectWithDependencies(): JSX.Element {
  const [count, setCount] = useState<number>(0)
  const [name, setName] = useState<string>('React')

  // 只在count改变时执行
  useEffect(() => {
    console.log('count改变了:', count)
  }, [count]) // 依赖数组：只有count改变时才执行

  // 只在name改变时执行
  useEffect(() => {
    console.log('name改变了:', name)
  }, [name])

  return (
    <div className="demo-box">
      <h4>带依赖数组的useEffect</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>名称: <strong>{name}</strong></p>
      <p className="note">打开控制台查看，只有对应的值改变时才会执行</p>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>增加计数</button>
        <button onClick={() => setName(name === 'React' ? 'Vue' : 'React')}>
          切换名称
        </button>
      </div>
    </div>
  )
}

/**
 * 空依赖数组的useEffect
 * 只在组件挂载时执行一次（类似componentDidMount）
 * 
 * @returns JSX元素
 */
function EffectOnce(): JSX.Element {
  const [data, setData] = useState<string | null>(null)

  // 空依赖数组，只在组件挂载时执行一次
  useEffect(() => {
    console.log('组件挂载了，执行数据获取')
    // 模拟API调用
    setTimeout(() => {
      setData('数据加载完成')
    }, 1000)
  }, []) // 空数组表示不依赖任何值

  return (
    <div className="demo-box">
      <h4>只在挂载时执行一次</h4>
      <p>数据: <strong>{data || '加载中...'}</strong></p>
      <p className="note">打开控制台，只会看到一次日志</p>
    </div>
  )
}

/**
 * 清理函数示例
 * 用于清理副作用（取消订阅、清除定时器等）
 * 
 * @returns JSX元素
 */
function EffectWithCleanup(): JSX.Element {
  const [count, setCount] = useState<number>(0)
  const [isRunning, setIsRunning] = useState<boolean>(false)

  useEffect(() => {
    if (!isRunning) return

    console.log('定时器启动')
    // 创建定时器
    const timer = setInterval(() => {
      setCount((prev) => prev + 1)
    }, 1000)

    // 清理函数：组件卸载或依赖项改变时执行
    // 返回类型是() => void
    return (): void => {
      console.log('清理定时器')
      clearInterval(timer)
    }
  }, [isRunning]) // 依赖isRunning

  return (
    <div className="demo-box">
      <h4>带清理函数的useEffect</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>状态: <strong>{isRunning ? '运行中' : '已停止'}</strong></p>
      <p className="note">打开控制台查看清理函数的执行</p>
      <div className="button-group">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? '停止' : '开始'}
        </button>
        <button onClick={() => setCount(0)}>重置</button>
      </div>
    </div>
  )
}

/**
 * 数据获取示例
 * 使用useEffect进行数据获取
 * 
 * @returns JSX元素
 */
function DataFetching(): JSX.Element {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [userId, setUserId] = useState<number>(1)

  useEffect(() => {
    // 设置加载状态
    setLoading(true)
    setUser(null)

    // 模拟API调用
    const fetchUser = async (): Promise<void> => {
      try {
        // 模拟网络延迟
        await new Promise((resolve) => setTimeout(resolve, 1000))
        
        // 模拟API响应
        const userData: User = {
          id: userId,
          name: `用户${userId}`,
          email: `user${userId}@example.com`
        }
        setUser(userData)
      } catch (error) {
        console.error('获取用户失败:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()

    // 清理函数：如果组件卸载或userId改变，取消请求
    return (): void => {
      console.log('清理数据获取')
    }
  }, [userId]) // 依赖userId，当userId改变时重新获取

  /**
   * 处理用户ID输入变化
   * @param e - 输入事件
   */
  const handleUserIdChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const value = parseInt(e.target.value) || 1
    setUserId(value)
  }

  return (
    <div className="demo-box">
      <h4>数据获取示例</h4>
      <div className="input-group">
        <label>用户ID:</label>
        <input 
          type="number" 
          value={userId}
          onChange={handleUserIdChange}
          min="1"
        />
      </div>
      {loading && <p>加载中...</p>}
      {user && (
        <div className="result-box">
          <pre>{JSON.stringify(user, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

/**
 * 多个useEffect示例
 * 可以将不同的副作用分离到不同的useEffect中
 * 
 * @returns JSX元素
 */
function MultipleEffects(): JSX.Element {
  const [count, setCount] = useState<number>(0)
  const [name, setName] = useState<string>('')

  // 第一个effect：处理count相关的副作用
  useEffect(() => {
    console.log('count effect执行:', count)
  }, [count])

  // 第二个effect：处理name相关的副作用
  useEffect(() => {
    console.log('name effect执行:', name)
  }, [name])

  // 第三个effect：处理组合逻辑
  useEffect(() => {
    console.log('组合effect执行:', { count, name })
  }, [count, name])

  return (
    <div className="demo-box">
      <h4>多个useEffect</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>名称: <strong>{name || '(空)'}</strong></p>
      <p className="note">打开控制台查看不同effect的执行</p>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>增加计数</button>
        <input 
          type="text" 
          value={name}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
          placeholder="输入名称"
        />
      </div>
    </div>
  )
}

/**
 * 主演示组件
 * 
 * @returns JSX元素
 */
function UseEffectDemo(): JSX.Element {
  return (
    <div className="hooks-demo-container">
      <h2>useEffect Hook 详解</h2>
      
      <section className="intro-section">
        <h3>什么是useEffect？</h3>
        <p>
          useEffect是React提供的Hook，用于处理副作用。
          它允许你在函数组件中执行副作用操作，类似于类组件中的
          componentDidMount、componentDidUpdate和componentWillUnmount的组合。
        </p>
      </section>

      <BasicEffect />
      <EffectWithDependencies />
      <EffectOnce />
      <EffectWithCleanup />
      <DataFetching />
      <MultipleEffects />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>使用依赖数组控制effect的执行时机</li>
          <li>空依赖数组[]表示只在挂载时执行一次</li>
          <li>不要忘记在effect中清理副作用（定时器、订阅等）</li>
          <li>可以将不同的副作用分离到不同的useEffect中</li>
          <li>避免在effect中直接修改依赖项，可能导致无限循环</li>
          <li>异步操作应该在effect内部定义，而不是在effect外部</li>
          <li>使用TypeScript为状态和函数添加类型，提高代码安全性</li>
        </ul>
      </section>
    </div>
  )
}

export default UseEffectDemo

