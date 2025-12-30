import { useState } from 'react'
import { FixedSizeList } from 'react-window'
import './Performance.css'

/**
 * 虚拟列表性能优化示例
 * 
 * 虚拟列表（Virtual List）是一种性能优化技术
 * 只渲染可见区域的项目，而不是渲染所有项目
 * 
 * 优势：
 * - 减少DOM节点数量
 * - 提高滚动性能
 * - 降低内存占用
 * - 支持大量数据渲染
 * 
 * 使用场景：
 * - 长列表（1000+项）
 * - 表格数据
 * - 聊天记录
 * - 无限滚动
 */

/**
 * 生成大量数据
 */
function generateItems(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `项目 ${i + 1}`,
    description: `这是第 ${i + 1} 个项目的描述`,
    value: Math.floor(Math.random() * 1000)
  }))
}

/**
 * 普通列表（未优化）
 * 渲染所有项目，性能差
 */
function NormalList({ items }) {
  return (
    <div className="demo-box">
      <h4>普通列表（未优化）</h4>
      <p>项目数量: {items.length}</p>
      <div style={{
        height: '300px',
        overflow: 'auto',
        border: '1px solid #ddd',
        padding: '0.5rem'
      }}>
        {items.map(item => (
          <div
            key={item.id}
            style={{
              padding: '1rem',
              borderBottom: '1px solid #eee',
              height: '80px'
            }}
          >
            <h5>{item.name}</h5>
            <p>{item.description}</p>
            <p>值: {item.value}</p>
          </div>
        ))}
      </div>
      <p className="note">
        渲染所有 {items.length} 个项目，DOM节点多，性能差
      </p>
    </div>
  )
}

/**
 * 虚拟列表（优化）
 * 只渲染可见区域的项目
 */
function VirtualList({ items }) {
  // 渲染单个列表项
  const Row = ({ index, style }) => {
    const item = items[index]
    return (
      <div style={style}>
        <div style={{
          padding: '1rem',
          borderBottom: '1px solid #eee',
          height: '80px'
        }}>
          <h5>{item.name}</h5>
          <p>{item.description}</p>
          <p>值: {item.value}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="demo-box">
      <h4>虚拟列表（优化）</h4>
      <p>项目数量: {items.length}</p>
      <div style={{ border: '1px solid #ddd' }}>
        <FixedSizeList
          height={300}
          itemCount={items.length}
          itemSize={80}
          width="100%"
        >
          {Row}
        </FixedSizeList>
      </div>
      <p className="note">
        只渲染可见区域的项目，DOM节点少，性能好
      </p>
    </div>
  )
}

/**
 * 对比示例
 */
function ComparisonExample() {
  const [itemCount, setItemCount] = useState(1000)
  const items = generateItems(itemCount)

  return (
    <div className="demo-box">
      <h4>性能对比</h4>
      <div className="input-group">
        <label>
          项目数量:
          <input
            type="number"
            value={itemCount}
            onChange={(e) => setItemCount(parseInt(e.target.value) || 1000)}
            min="100"
            max="10000"
            step="100"
          />
        </label>
      </div>
      <p className="note">
        尝试增加项目数量，观察两种方式的性能差异
      </p>
    </div>
  )
}

/**
 * 主演示组件
 */
function VirtualListDemo() {
  const [itemCount, setItemCount] = useState(1000)
  const items = generateItems(itemCount)

  return (
    <div className="performance-demo">
      <h2>虚拟列表性能优化</h2>
      
      <section className="intro-section">
        <h3>什么是虚拟列表？</h3>
        <p>
          虚拟列表是一种性能优化技术，只渲染可见区域的项目，
          而不是渲染所有项目。这可以大大提高长列表的渲染性能。
        </p>
      </section>

      <div className="demo-box">
        <label>
          项目数量:
          <input
            type="number"
            value={itemCount}
            onChange={(e) => setItemCount(parseInt(e.target.value) || 1000)}
            min="100"
            max="10000"
            step="100"
            style={{ marginLeft: '0.5rem', padding: '0.5rem' }}
          />
        </label>
      </div>

      <NormalList items={items.slice(0, 100)} />
      <VirtualList items={items} />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>对于100+项的列表，考虑使用虚拟列表</li>
          <li>使用react-window或react-virtual等库</li>
          <li>确保itemSize准确，影响滚动位置计算</li>
          <li>虚拟列表不支持动态高度（需要特殊处理）</li>
          <li>配合懒加载可以进一步优化性能</li>
          <li>使用React DevTools Profiler测量性能提升</li>
        </ul>
      </section>
    </div>
  )
}

export default VirtualListDemo

