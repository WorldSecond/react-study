import { useState, useTransition, useDeferredValue, Suspense } from 'react'
import './Performance.css'

/**
 * React并发特性示例
 * 
 * React 18引入了并发特性（Concurrent Features）
 * 让React可以中断渲染，优先处理更紧急的更新
 * 
 * 主要特性：
 * 1. useTransition: 标记非紧急更新
 * 2. useDeferredValue: 延迟更新值
 * 3. Suspense: 异步组件加载
 * 4. startTransition: 标记过渡更新
 */

/**
 * 生成大量数据用于演示
 */
function generateLargeList(filter) {
  const items = []
  for (let i = 0; i < 10000; i++) {
    if (filter === '' || i.toString().includes(filter)) {
      items.push(`项目 ${i}`)
    }
  }
  return items
}

/**
 * useTransition示例
 * 用于标记非紧急的更新，让UI保持响应
 */
function TransitionExample() {
  const [isPending, startTransition] = useTransition()
  const [filter, setFilter] = useState('')
  const [list, setList] = useState([])

  const handleChange = (e) => {
    const value = e.target.value
    setFilter(value) // 紧急更新：立即更新输入框

    // 非紧急更新：使用startTransition包装
    startTransition(() => {
      const newList = generateLargeList(value)
      setList(newList)
    })
  }

  return (
    <div className="demo-box">
      <h4>useTransition示例</h4>
      <p>状态: {isPending ? '处理中...' : '完成'}</p>
      <input
        type="text"
        value={filter}
        onChange={handleChange}
        placeholder="输入过滤条件"
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
      />
      <div style={{ height: '200px', overflow: 'auto', border: '1px solid #ddd', padding: '0.5rem' }}>
        {list.slice(0, 100).map((item, index) => (
          <div key={index} style={{ padding: '0.25rem' }}>{item}</div>
        ))}
      </div>
      <p className="note">
        输入时，输入框立即更新（紧急），列表更新被标记为非紧急，
        不会阻塞用户输入
      </p>
    </div>
  )
}

/**
 * useDeferredValue示例
 * 延迟更新值，保持UI响应
 */
function DeferredValueExample() {
  const [query, setQuery] = useState('')
  // 使用useDeferredValue延迟更新
  const deferredQuery = useDeferredValue(query)

  const list = generateLargeList(deferredQuery)

  return (
    <div className="demo-box">
      <h4>useDeferredValue示例</h4>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="输入查询条件"
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
      />
      <div style={{ height: '200px', overflow: 'auto', border: '1px solid #ddd', padding: '0.5rem' }}>
        {list.slice(0, 100).map((item, index) => (
          <div key={index} style={{ padding: '0.25rem' }}>{item}</div>
        ))}
      </div>
      <p className="note">
        query立即更新，deferredQuery延迟更新，保持输入流畅
      </p>
    </div>
  )
}

/**
 * Suspense示例
 * 用于异步组件加载
 * 
 * 注意：这里只是演示Suspense的概念
 * 实际使用中，Suspense通常配合React.lazy和动态导入使用
 */
function SuspenseExample() {
  const [showAsync, setShowAsync] = useState(false)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadData = async () => {
    setLoading(true)
    setData(null)
    // 模拟异步数据加载
    await new Promise(resolve => setTimeout(resolve, 2000))
    setData('数据加载完成！')
    setLoading(false)
  }

  return (
    <div className="demo-box">
      <h4>Suspense示例</h4>
      <p className="note">
        注意：Suspense通常配合React.lazy使用，这里用useState模拟异步加载
      </p>
      <button onClick={() => {
        setShowAsync(!showAsync)
        if (!showAsync) {
          loadData()
        }
      }}>
        {showAsync ? '隐藏' : '显示'}异步数据
      </button>
      {showAsync && (
        <div style={{ marginTop: '1rem' }}>
          {loading ? (
            <div style={{ padding: '1rem' }}>加载中...</div>
          ) : (
            <div style={{ padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
              {data}
            </div>
          )}
        </div>
      )}
      <p className="note">
        Suspense可以优雅地处理异步组件加载，通常与React.lazy配合使用
      </p>
    </div>
  )
}

/**
 * 并发特性对比
 */
function ComparisonExample() {
  const [filter, setFilter] = useState('')
  const [useConcurrent, setUseConcurrent] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleChange = (e) => {
    const value = e.target.value
    setFilter(value)

    if (useConcurrent) {
      startTransition(() => {
        // 非紧急更新
      })
    }
  }

  const list = generateLargeList(filter)

  return (
    <div className="demo-box">
      <h4>并发特性对比</h4>
      <label>
        <input
          type="checkbox"
          checked={useConcurrent}
          onChange={(e) => setUseConcurrent(e.target.checked)}
        />
        使用并发特性
      </label>
      <input
        type="text"
        value={filter}
        onChange={handleChange}
        placeholder="输入过滤条件"
        style={{ width: '100%', padding: '0.5rem', marginTop: '1rem' }}
      />
      <p className="note">
        开启并发特性后，输入会更流畅
      </p>
    </div>
  )
}

/**
 * 主演示组件
 */
function ConcurrentFeaturesDemo() {
  return (
    <div className="performance-demo">
      <h2>React并发特性</h2>
      
      <section className="intro-section">
        <h3>什么是并发特性？</h3>
        <p>
          React 18引入了并发特性，让React可以中断渲染，优先处理更紧急的更新。
          这可以让应用保持响应，即使在处理大量数据时也能流畅交互。
        </p>
      </section>

      <TransitionExample />
      <DeferredValueExample />
      <SuspenseExample />
      <ComparisonExample />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>useTransition用于标记非紧急更新，保持UI响应</li>
          <li>useDeferredValue用于延迟更新值，适合搜索、过滤等场景</li>
          <li>Suspense用于异步组件加载，提供更好的加载体验</li>
          <li>并发特性是渐进式的，可以逐步采用</li>
          <li>配合React 18的自动批处理，性能更好</li>
          <li>在大量数据渲染时，并发特性效果更明显</li>
        </ul>
      </section>
    </div>
  )
}

export default ConcurrentFeaturesDemo

