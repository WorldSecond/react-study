import { useState, memo, useMemo } from 'react'
import './Performance.css'

/**
 * React.memo 性能优化示例
 * 
 * React.memo是一个高阶组件，用于优化函数组件的渲染性能
 * 
 * 工作原理：
 * - 对组件的props进行浅比较
 * - 如果props没有变化，跳过渲染
 * - 类似于类组件的PureComponent
 * 
 * 使用场景：
 * - 组件渲染成本高
 * - props经常不变
 * - 父组件频繁重新渲染
 */

/**
 * 普通组件（未优化）
 * 每次父组件渲染都会重新渲染
 */
function NormalChild({ name, count }) {
  console.log('NormalChild渲染:', name)
  return (
    <div className="child-box">
      <p>普通组件 - {name}: {count}</p>
    </div>
  )
}

/**
 * 使用memo优化的组件
 * 只有当props改变时才重新渲染
 */
const MemoizedChild = memo(function MemoizedChild({ name, count }) {
  console.log('MemoizedChild渲染:', name)
  return (
    <div className="child-box">
      <p>Memo优化组件 - {name}: {count}</p>
    </div>
  )
})

/**
 * 自定义比较函数
 * 可以自定义props的比较逻辑
 */
const CustomMemoChild = memo(function CustomMemoChild({ user }) {
  console.log('CustomMemoChild渲染:', user.name)
  return (
    <div className="child-box">
      <p>自定义比较 - {user.name}: {user.count}</p>
    </div>
  )
}, (prevProps, nextProps) => {
  // 自定义比较：只有当count改变时才重新渲染
  return prevProps.user.count === nextProps.user.count
})

/**
 * 基础memo示例
 */
function BasicMemoExample() {
  const [count1, setCount1] = useState(0)
  const [count2, setCount2] = useState(0)

  return (
    <div className="demo-box">
      <h4>基础memo示例</h4>
      <p>打开控制台查看渲染日志</p>
      <p>计数1: <strong>{count1}</strong></p>
      <p>计数2: <strong>{count2}</strong></p>
      <div className="button-group">
        <button onClick={() => setCount1(count1 + 1)}>增加计数1</button>
        <button onClick={() => setCount2(count2 + 1)}>增加计数2</button>
      </div>
      <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <NormalChild name="组件1" count={count1} />
        <MemoizedChild name="组件2" count={count2} />
      </div>
      <p className="note">
        注意：NormalChild在count1改变时会重新渲染，
        但MemoizedChild不会，因为它只依赖count2
      </p>
    </div>
  )
}

/**
 * 对象props示例
 * 展示memo对对象props的处理
 */
function ObjectPropsExample() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')

  // ❌ 每次渲染都创建新对象，memo失效
  // const user = { name, count }

  // ✅ 使用useMemo缓存对象
  const user = useMemo(() => ({ name, count }), [name, count])

  return (
    <div className="demo-box">
      <h4>对象props与memo</h4>
      <p>计数: <strong>{count}</strong></p>
      <p>名称: <strong>{name}</strong></p>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>增加计数</button>
        <button onClick={() => setName(name === 'React' ? 'Vue' : 'React')}>
          切换名称
        </button>
      </div>
      <CustomMemoChild user={user} />
      <p className="note">
        使用useMemo缓存对象，配合memo可以正确工作
      </p>
    </div>
  )
}

/**
 * 列表渲染优化示例
 */
const ListItem = memo(function ListItem({ item, onToggle }) {
  console.log('ListItem渲染:', item.id)
  return (
    <li style={{
      padding: '0.5rem',
      background: item.completed ? '#d4edda' : '#fff',
      marginBottom: '0.5rem',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
      />
      <span>{item.text}</span>
    </li>
  )
})

function ListMemoExample() {
  const [items, setItems] = useState([
    { id: 1, text: '学习React', completed: false },
    { id: 2, text: '学习Hooks', completed: false },
    { id: 3, text: '学习性能优化', completed: false },
  ])
  const [filter, setFilter] = useState('')

  const handleToggle = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ))
  }

  // 使用useMemo缓存过滤后的列表
  const filteredItems = useMemo(() => {
    return items.filter(item =>
      item.text.toLowerCase().includes(filter.toLowerCase())
    )
  }, [items, filter])

  return (
    <div className="demo-box">
      <h4>列表渲染优化</h4>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="过滤列表"
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
      />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredItems.map(item => (
          <ListItem
            key={item.id}
            item={item}
            onToggle={handleToggle}
          />
        ))}
      </ul>
      <p className="note">打开控制台，只有被点击的ListItem会重新渲染</p>
    </div>
  )
}

/**
 * memo的局限性
 */
function MemoLimitations() {
  const [count, setCount] = useState(0)

  // 函数每次都是新的，memo无法优化
  const handleClick = () => {
    console.log('点击')
  }

  return (
    <div className="demo-box">
      <h4>memo的局限性</h4>
      <p>计数: <strong>{count}</strong></p>
      <p className="note">
        memo只能进行浅比较，对于函数、对象、数组等引用类型，
        即使内容相同，如果引用不同，也会重新渲染。
        需要使用useCallback和useMemo配合。
      </p>
      <button onClick={() => setCount(count + 1)}>增加计数</button>
    </div>
  )
}

/**
 * 主演示组件
 */
function MemoDemo() {
  return (
    <div className="performance-demo">
      <h2>React.memo 性能优化</h2>
      
      <section className="intro-section">
        <h3>什么是React.memo？</h3>
        <p>
          React.memo是一个高阶组件，用于优化函数组件的渲染性能。
          它会对组件的props进行浅比较，如果props没有变化，就跳过渲染。
        </p>
      </section>

      <BasicMemoExample />
      <ObjectPropsExample />
      <ListMemoExample />
      <MemoLimitations />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>只对渲染成本高的组件使用memo</li>
          <li>确保props是稳定的（使用useMemo和useCallback）</li>
          <li>对于简单组件，memo可能反而降低性能</li>
          <li>memo只能进行浅比较，复杂对象需要自定义比较函数</li>
          <li>不要过度使用memo，先测量性能再优化</li>
          <li>配合React DevTools Profiler识别性能瓶颈</li>
        </ul>
      </section>
    </div>
  )
}

export default MemoDemo

