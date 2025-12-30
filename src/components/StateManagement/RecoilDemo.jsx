import { useRecoilState } from 'recoil'
import { countState } from '../../store/recoil/counterState'
import './StateManagement.css'

/**
 * Recoil示例
 * 
 * Recoil是Facebook开发的状态管理库
 * 专为React设计，使用原子化状态管理
 */
function RecoilDemo() {
  // 使用useRecoilState获取状态和更新函数
  const [count, setCount] = useRecoilState(countState)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const incrementByAmount = (amount) => setCount(count + amount)
  const reset = () => setCount(0)

  return (
    <div className="state-management-demo">
      <h2>Recoil 状态管理</h2>
      
      <section className="intro-section">
        <h3>什么是Recoil？</h3>
        <p>
          Recoil是Facebook开发的状态管理库，专为React设计。
          它使用原子化状态管理，让状态管理更加直观和灵活。
        </p>
      </section>

      <div className="demo-box">
        <h4>Recoil计数器</h4>
        <p>当前计数: <strong>{count}</strong></p>
        <div className="button-group">
          <button onClick={increment}>+1</button>
          <button onClick={decrement}>-1</button>
          <button onClick={() => incrementByAmount(5)}>+5</button>
          <button onClick={reset}>重置</button>
        </div>
      </div>

      <section className="comparison-section">
        <h3>Recoil特点</h3>
        <ul>
          <li><strong>原子化状态</strong>：状态被分解为小的原子单位</li>
          <li><strong>派生状态</strong>：使用Selector创建派生状态</li>
          <li><strong>React原生</strong>：专为React设计，使用Hooks API</li>
          <li><strong>细粒度更新</strong>：只更新相关的组件</li>
          <li><strong>异步支持</strong>：内置支持异步状态</li>
        </ul>
      </section>

      <section className="tips-section">
        <h3>💡 何时使用Recoil？</h3>
        <ul>
          <li>需要细粒度的状态管理</li>
          <li>需要派生状态（computed values）</li>
          <li>需要异步状态管理</li>
          <li>喜欢React风格的API</li>
          <li>Facebook生态项目</li>
        </ul>
      </section>
    </div>
  )
}

export default RecoilDemo

