import { useRecoilState } from 'recoil'
import { countState } from '../../store/recoil/counterState'
import './StateManagement.css'

/**
 * Recoil示例
 * 
 * Recoil是Facebook开发的状态管理库
 * 专为React设计，使用原子化状态管理
 * 
 * TypeScript支持：
 * - Recoil有完整的TypeScript支持
 * - atom的类型会自动推断
 * - useRecoilState返回的类型是[value, setter]的元组
 */
function RecoilDemo() {
  // 使用useRecoilState获取状态和更新函数
  // TypeScript会自动推断count为number类型，setCount为React.SetStateAction<number>
  const [count, setCount] = useRecoilState(countState)

  /**
   * 增加计数器
   */
  const increment = (): void => setCount(count + 1)

  /**
   * 减少计数器
   */
  const decrement = (): void => setCount(count - 1)

  /**
   * 按指定数量增加
   * @param amount - 要增加的数量
   */
  const incrementByAmount = (amount: number): void => setCount(count + amount)

  /**
   * 重置计数器
   */
  const reset = (): void => setCount(0)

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
          <li><strong>TypeScript支持</strong>：完整的类型定义</li>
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

