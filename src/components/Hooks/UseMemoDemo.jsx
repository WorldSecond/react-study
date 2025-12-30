import { useState, useMemo } from 'react'
import './HooksCommon.css'

/**
 * useMemo Hook 示例
 * 
 * useMemo用于缓存计算结果，只有在依赖项改变时才重新计算
 * 
 * 语法：
 * const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b])
 * 
 * 参数：
 * 1. 计算函数：返回需要缓存的值
 * 2. 依赖数组：当依赖项改变时重新计算
 * 
 * 返回值：
 * - 缓存的计算结果
 * 
 * 使用场景：
 * - 昂贵的计算操作
 * - 避免子组件不必要的重新渲染
 * - 缓存对象或数组引用
 */

/**
 * 昂贵的计算函数
 * 模拟需要大量计算的操作
 */
function expensiveCalculation(num) {
  console.log('执行昂贵计算...')
  let result = 0
  for (let i = 0; i < 1000000000; i++) {
    result += num
  }
  return result
}

/**
 * 不使用useMemo的示例
 * 每次渲染都会重新计算
 */
function WithoutMemo() {
  const [count, setCount] = useState(0)
  const [otherState, setOtherState] = useState(0)

  // ❌ 没有使用useMemo，每次渲染都会执行
  const expensiveValue = expensiveCalculation(count)

  return (
    <div className="demo-box">
      <h4>不使用useMemo（性能问题）</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>其他状态: <strong>{otherState}</strong></p>
      <p>计算结果: <strong>{expensiveValue}</strong></p>
      <p className="note">
        打开控制台，即使只改变otherState，也会重新计算expensiveValue
      </p>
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
 * 使用useMemo的示例
 * 只在依赖项改变时重新计算
 */
function WithMemo() {
  const [count, setCount] = useState(0)
  const [otherState, setOtherState] = useState(0)

  // ✅ 使用useMemo，只在count改变时重新计算
  const expensiveValue = useMemo(() => {
    return expensiveCalculation(count)
  }, [count]) // 依赖count

  return (
    <div className="demo-box">
      <h4>使用useMemo（性能优化）</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>其他状态: <strong>{otherState}</strong></p>
      <p>计算结果: <strong>{expensiveValue}</strong></p>
      <p className="note">
        打开控制台，只有count改变时才会重新计算
      </p>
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
 * 缓存对象引用示例
 * 避免子组件不必要的重新渲染
 */
function ChildComponent({ user }) {
  console.log('ChildComponent渲染')
  return <div>用户名: {user.name}</div>
}

function ObjectMemoExample() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')

  // ❌ 不使用useMemo：每次渲染都创建新对象
  // const user = { name }

  // ✅ 使用useMemo：只有name改变时才创建新对象
  const user = useMemo(() => ({ name }), [name])

  return (
    <div className="demo-box">
      <h4>缓存对象引用</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>名称: <strong>{name}</strong></p>
      <p className="note">打开控制台查看ChildComponent的渲染次数</p>
      <ChildComponent user={user} />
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
 * 缓存数组引用示例
 */
function ArrayMemoExample() {
  const [count, setCount] = useState(0)
  const [filter, setFilter] = useState('all')

  const items = ['React', 'Vue', 'Angular', 'Svelte']

  // 使用useMemo缓存过滤后的数组
  const filteredItems = useMemo(() => {
    console.log('过滤数组...')
    if (filter === 'all') return items
    return items.filter(item => item.toLowerCase().includes(filter.toLowerCase()))
  }, [filter])

  return (
    <div className="demo-box">
      <h4>缓存数组计算结果</h4>
      <p>计数: <strong>{count}</strong></p>
      <div className="input-group">
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="过滤数组"
        />
      </div>
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <p className="note">打开控制台，只有filter改变时才会重新过滤</p>
      <button onClick={() => setCount(count + 1)}>改变计数（不影响过滤）</button>
    </div>
  )
}

/**
 * 复杂计算示例
 */
function ComplexCalculation() {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5])
  const [multiplier, setMultiplier] = useState(2)

  // 计算总和、平均值、最大值等
  const statistics = useMemo(() => {
    console.log('计算统计信息...')
    const sum = numbers.reduce((a, b) => a + b, 0)
    const avg = sum / numbers.length
    const max = Math.max(...numbers)
    const min = Math.min(...numbers)
    const multiplied = numbers.map(n => n * multiplier)

    return { sum, avg, max, min, multiplied }
  }, [numbers, multiplier])

  return (
    <div className="demo-box">
      <h4>复杂计算缓存</h4>
      <p>数字: <strong>{numbers.join(', ')}</strong></p>
      <p>乘数: <strong>{multiplier}</strong></p>
      <div className="result-box">
        <pre>{JSON.stringify(statistics, null, 2)}</pre>
      </div>
      <p className="note">打开控制台查看计算次数</p>
      <div className="button-group">
        <button onClick={() => setNumbers([...numbers, Math.floor(Math.random() * 10)])}>
          添加数字
        </button>
        <button onClick={() => setMultiplier(multiplier + 1)}>
          增加乘数
        </button>
      </div>
    </div>
  )
}

/**
 * 主演示组件
 */
function UseMemoDemo() {
  return (
    <div className="hooks-demo-container">
      <h2>useMemo Hook 详解</h2>
      
      <section className="intro-section">
        <h3>什么是useMemo？</h3>
        <p>
          useMemo用于缓存计算结果，只有在依赖项改变时才重新计算。
          它可以帮助优化性能，避免不必要的重复计算。
        </p>
      </section>

      <WithoutMemo />
      <WithMemo />
      <ObjectMemoExample />
      <ArrayMemoExample />
      <ComplexCalculation />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>不要过度使用useMemo，它本身也有性能开销</li>
          <li>只对昂贵的计算使用useMemo</li>
          <li>用于缓存对象或数组引用，避免子组件不必要的渲染</li>
          <li>依赖数组要包含所有在计算中使用的值</li>
          <li>useMemo不保证值永远不会重新计算，只是优化性能</li>
          <li>如果计算很快，useMemo可能反而降低性能</li>
        </ul>
      </section>
    </div>
  )
}

export default UseMemoDemo

