import { useState, useCallback, memo, useEffect } from 'react'
import './HooksCommon.css'

/**
 * useCallback Hook 示例
 * 
 * useCallback用于缓存函数，只有在依赖项改变时才重新创建函数
 * 
 * 语法：
 * const memoizedCallback = useCallback(() => {
 *   doSomething(a, b)
 * }, [a, b])
 * 
 * 参数：
 * 1. 函数：需要缓存的函数
 * 2. 依赖数组：当依赖项改变时重新创建函数
 * 
 * 返回值：
 * - 缓存的函数引用
 * 
 * 使用场景：
 * - 传递给子组件的回调函数
 * - 作为其他Hooks的依赖项
 * - 避免子组件不必要的重新渲染
 */

/**
 * 不使用useCallback的示例
 * 每次渲染都创建新函数
 */
function ButtonWithoutCallback({ onClick, children }) {
  console.log('ButtonWithoutCallback渲染')
  return <button onClick={onClick}>{children}</button>
}

function WithoutCallback() {
  const [count, setCount] = useState(0)
  const [otherState, setOtherState] = useState(0)

  // ❌ 不使用useCallback：每次渲染都创建新函数
  const handleClick = () => {
    console.log('按钮被点击，count:', count)
  }

  return (
    <div className="demo-box">
      <h4>不使用useCallback</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>其他状态: <strong>{otherState}</strong></p>
      <p className="note">打开控制台，即使只改变otherState，Button也会重新渲染</p>
      <ButtonWithoutCallback onClick={handleClick}>
        点击我
      </ButtonWithoutCallback>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>改变计数</button>
        <button onClick={() => setOtherState(otherState + 1)}>
          改变其他状态
        </button>
      </div>
    </div>
  )
}

/**
 * 使用useCallback的示例
 * 只在依赖项改变时重新创建函数
 */
const ButtonWithCallback = memo(function ButtonWithCallback({ onClick, children }) {
  console.log('ButtonWithCallback渲染')
  return <button onClick={onClick}>{children}</button>
})

function WithCallback() {
  const [count, setCount] = useState(0)
  const [otherState, setOtherState] = useState(0)

  // ✅ 使用useCallback：只在count改变时重新创建函数
  const handleClick = useCallback(() => {
    console.log('按钮被点击，count:', count)
  }, [count]) // 依赖count

  return (
    <div className="demo-box">
      <h4>使用useCallback</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>其他状态: <strong>{otherState}</strong></p>
      <p className="note">打开控制台，只有count改变时Button才会重新渲染</p>
      <ButtonWithCallback onClick={handleClick}>
        点击我
      </ButtonWithCallback>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>改变计数</button>
        <button onClick={() => setOtherState(otherState + 1)}>
          改变其他状态
        </button>
      </div>
    </div>
  )
}

/**
 * 作为useEffect依赖项的示例
 */
function EffectDependency() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')

  // 使用useCallback缓存函数，作为useEffect的依赖
  const fetchData = useCallback(() => {
    console.log('获取数据，count:', count, 'name:', name)
    // 模拟API调用
  }, [count, name])

  // useEffect依赖fetchData函数
  useEffect(() => {
    fetchData()
  }, [fetchData])

  return (
    <div className="demo-box">
      <h4>作为useEffect依赖项</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>名称: <strong>{name}</strong></p>
      <p className="note">打开控制台查看fetchData的执行</p>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>改变计数</button>
        <button onClick={() => setName(name === 'React' ? 'Vue' : 'React')}>
          改变名称
        </button>
      </div>
    </div>
  )
}

/**
 * 带参数的useCallback示例
 */
const Item = memo(function Item({ item, onDelete }) {
  console.log('Item渲染:', item.id)
  return (
    <li>
      {item.name}
      <button onClick={() => onDelete(item.id)}>删除</button>
    </li>
  )
})

function ListWithCallback() {
  const [items, setItems] = useState([
    { id: 1, name: 'React' },
    { id: 2, name: 'Vue' },
    { id: 3, name: 'Angular' }
  ])
  const [filter, setFilter] = useState('')

  // 使用useCallback缓存删除函数
  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }, []) // 空依赖数组，函数永远不会改变

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="demo-box">
      <h4>列表中的useCallback</h4>
      <div className="input-group">
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="过滤列表"
        />
      </div>
      <ul className="item-list">
        {filteredItems.map(item => (
          <Item key={item.id} item={item} onDelete={handleDelete} />
        ))}
      </ul>
      <p className="note">打开控制台，只有被删除的Item会重新渲染</p>
    </div>
  )
}

/**
 * useCallback vs useMemo对比
 */
function CallbackVsMemo() {
  const [count, setCount] = useState(0)

  // useCallback：缓存函数
  const callback = useCallback(() => {
    return count * 2
  }, [count])

  // useMemo：缓存计算结果
  const memoized = useMemo(() => {
    return count * 2
  }, [count])

  return (
    <div className="demo-box">
      <h4>useCallback vs useMemo</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>useCallback结果: <strong>{callback()}</strong></p>
      <p>useMemo结果: <strong>{memoized}</strong></p>
      <p className="note">
        useCallback返回函数，useMemo返回计算结果
      </p>
      <button onClick={() => setCount(count + 1)}>增加计数</button>
    </div>
  )
}

/**
 * 主演示组件
 */
function UseCallbackDemo() {
  return (
    <div className="hooks-demo-container">
      <h2>useCallback Hook 详解</h2>
      
      <section className="intro-section">
        <h3>什么是useCallback？</h3>
        <p>
          useCallback用于缓存函数，只有在依赖项改变时才重新创建函数。
          它通常与React.memo配合使用，避免子组件不必要的重新渲染。
        </p>
      </section>

      <WithoutCallback />
      <WithCallback />
      <EffectDependency />
      <ListWithCallback />
      <CallbackVsMemo />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>useCallback主要用于优化子组件的渲染性能</li>
          <li>需要配合React.memo使用才能发挥效果</li>
          <li>作为useEffect等Hooks的依赖项时很有用</li>
          <li>不要过度使用，它本身也有性能开销</li>
          <li>依赖数组要包含函数内部使用的所有值</li>
          <li>如果函数很简单，useCallback可能反而降低性能</li>
        </ul>
      </section>
    </div>
  )
}

export default UseCallbackDemo

