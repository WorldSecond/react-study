import { useState, useEffect, useCallback } from 'react'
import './HooksCommon.css'

/**
 * 自定义Hooks示例
 * 
 * 自定义Hook是一个以"use"开头的JavaScript函数
 * 可以将组件逻辑提取到可复用的函数中
 * 
 * 规则：
 * 1. 函数名必须以"use"开头
 * 2. 可以在自定义Hook中使用其他Hooks
 * 3. 可以在多个组件中复用同一个自定义Hook
 * 
 * 优势：
 * - 代码复用
 * - 逻辑分离
 * - 易于测试
 * - 更好的组织代码
 */

/**
 * 自定义Hook: useCounter
 * 封装计数器逻辑
 */
function useCounter(initialValue = 0, step = 1) {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback(() => {
    setCount(prev => prev + step)
  }, [step])

  const decrement = useCallback(() => {
    setCount(prev => prev - step)
  }, [step])

  const reset = useCallback(() => {
    setCount(initialValue)
  }, [initialValue])

  return { count, increment, decrement, reset }
}

/**
 * 使用useCounter的组件
 */
function CounterExample() {
  const { count, increment, decrement, reset } = useCounter(0, 1)

  return (
    <div className="demo-box">
      <h4>useCounter Hook</h4>
      <p>计数: <strong>{count}</strong></p>
      <div className="button-group">
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>
        <button onClick={reset}>重置</button>
      </div>
    </div>
  )
}

/**
 * 自定义Hook: useLocalStorage
 * 将状态同步到localStorage
 */
function useLocalStorage(key, initialValue) {
  // 从localStorage读取初始值
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  // 更新状态并同步到localStorage
  const setValue = (value) => {
    try {
      // 支持函数式更新
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(error)
    }
  }

  return [storedValue, setValue]
}

/**
 * 使用useLocalStorage的组件
 */
function LocalStorageExample() {
  const [name, setName] = useLocalStorage('name', '')
  const [theme, setTheme] = useLocalStorage('theme', 'light')

  return (
    <div className="demo-box">
      <h4>useLocalStorage Hook</h4>
      <div className="form-group">
        <label>
          姓名:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="输入姓名（会保存到localStorage）"
          />
        </label>
        <label>
          主题:
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="light">浅色</option>
            <option value="dark">深色</option>
          </select>
        </label>
      </div>
      <p className="note">刷新页面后，数据仍然保留</p>
    </div>
  )
}

/**
 * 自定义Hook: useFetch
 * 封装数据获取逻辑
 */
function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) return

    setLoading(true)
    setError(null)

    // 模拟API调用
    const fetchData = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        // 模拟数据
        const mockData = {
          url,
          data: `来自 ${url} 的数据`,
          timestamp: new Date().toISOString()
        }
        setData(mockData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [url])

  return { data, loading, error }
}

/**
 * 使用useFetch的组件
 */
function FetchExample() {
  const [url, setUrl] = useState('api/users')
  const { data, loading, error } = useFetch(url)

  return (
    <div className="demo-box">
      <h4>useFetch Hook</h4>
      <div className="input-group">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="输入API地址"
        />
      </div>
      {loading && <p>加载中...</p>}
      {error && <p style={{ color: 'red' }}>错误: {error}</p>}
      {data && (
        <div className="result-box">
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

/**
 * 自定义Hook: useWindowSize
 * 监听窗口大小变化
 */
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowSize
}

/**
 * 使用useWindowSize的组件
 */
function WindowSizeExample() {
  const { width, height } = useWindowSize()

  return (
    <div className="demo-box">
      <h4>useWindowSize Hook</h4>
      <p>窗口宽度: <strong>{width}px</strong></p>
      <p>窗口高度: <strong>{height}px</strong></p>
      <p className="note">调整浏览器窗口大小查看变化</p>
    </div>
  )
}

/**
 * 自定义Hook: useDebounce
 * 防抖Hook
 */
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

/**
 * 使用useDebounce的组件
 */
function DebounceExample() {
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  useEffect(() => {
    if (debouncedSearchTerm) {
      console.log('搜索:', debouncedSearchTerm)
    }
  }, [debouncedSearchTerm])

  return (
    <div className="demo-box">
      <h4>useDebounce Hook</h4>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="输入搜索关键词（500ms防抖）"
      />
      <p>搜索词: <strong>{searchTerm}</strong></p>
      <p>防抖后的值: <strong>{debouncedSearchTerm}</strong></p>
      <p className="note">打开控制台查看，只有停止输入500ms后才会触发搜索</p>
    </div>
  )
}

/**
 * 自定义Hook: useToggle
 * 切换布尔值
 */
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = useCallback(() => {
    setValue(prev => !prev)
  }, [])

  const setTrue = useCallback(() => {
    setValue(true)
  }, [])

  const setFalse = useCallback(() => {
    setValue(false)
  }, [])

  return [value, toggle, setTrue, setFalse]
}

/**
 * 使用useToggle的组件
 */
function ToggleExample() {
  const [isOpen, toggle, open, close] = useToggle(false)

  return (
    <div className="demo-box">
      <h4>useToggle Hook</h4>
      <p>状态: <strong>{isOpen ? '打开' : '关闭'}</strong></p>
      <div className="button-group">
        <button onClick={toggle}>切换</button>
        <button onClick={open}>打开</button>
        <button onClick={close}>关闭</button>
      </div>
    </div>
  )
}

/**
 * 主演示组件
 */
function CustomHooksDemo() {
  return (
    <div className="hooks-demo-container">
      <h2>自定义Hooks 详解</h2>
      
      <section className="intro-section">
        <h3>什么是自定义Hook？</h3>
        <p>
          自定义Hook是一个以"use"开头的JavaScript函数，可以将组件逻辑提取到可复用的函数中。
          它允许你在多个组件之间共享状态逻辑，而不需要改变组件结构。
        </p>
      </section>

      <CounterExample />
      <LocalStorageExample />
      <FetchExample />
      <WindowSizeExample />
      <DebounceExample />
      <ToggleExample />

      <section className="tips-section">
        <h3>💡 自定义Hook最佳实践</h3>
        <ul>
          <li>函数名必须以"use"开头，这样React才能识别为Hook</li>
          <li>可以在自定义Hook中使用其他Hooks</li>
          <li>每个组件调用自定义Hook时，都有独立的状态</li>
          <li>自定义Hook之间可以相互调用</li>
          <li>提取可复用的逻辑到自定义Hook中</li>
          <li>保持自定义Hook的单一职责</li>
          <li>使用TypeScript可以为自定义Hook提供更好的类型安全</li>
        </ul>
      </section>
    </div>
  )
}

export default CustomHooksDemo

