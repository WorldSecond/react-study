import { useCounterStore } from '../../store/zustand/counterStore'
import './StateManagement.css'

/**
 * Zustand示例
 * 
 * Zustand是一个轻量级的状态管理库
 * 相比Redux，它更简单、更灵活
 * 
 * TypeScript支持：
 * - Zustand有优秀的TypeScript支持
 * - 类型会自动从store定义中推断
 * - 选择器函数会自动推断返回类型
 * 
 * @returns JSX元素
 */
function ZustandDemo(): JSX.Element {
  // 直接使用store，不需要Provider
  // 使用选择器函数，只订阅需要的状态，避免不必要的渲染
  // TypeScript会自动推断count的类型为number
  const count = useCounterStore((state) => state.count)
  const increment = useCounterStore((state) => state.increment)
  const decrement = useCounterStore((state) => state.decrement)
  const incrementByAmount = useCounterStore((state) => state.incrementByAmount)
  const reset = useCounterStore((state) => state.reset)

  // 或者一次性获取所有需要的状态和方法
  // const { count, increment, decrement, incrementByAmount, reset } = useCounterStore()

  return (
    <div className="state-management-demo">
      <h2>Zustand 状态管理</h2>
      
      <section className="intro-section">
        <h3>什么是Zustand？</h3>
        <p>
          Zustand是一个轻量级的状态管理库，API简洁，学习成本低。
          它不需要Provider包裹，可以直接在组件中使用。
        </p>
      </section>

      <div className="demo-box">
        <h4>Zustand计数器</h4>
        <p>当前计数: <strong>{count}</strong></p>
        <div className="button-group">
          <button onClick={increment}>+1</button>
          <button onClick={decrement}>-1</button>
          <button onClick={() => incrementByAmount(5)}>+5</button>
          <button onClick={reset}>重置</button>
        </div>
      </div>

      <section className="comparison-section">
        <h3>Zustand特点</h3>
        <ul>
          <li><strong>极简API</strong>：只需要create一个store即可使用</li>
          <li><strong>无需Provider</strong>：不需要包裹Provider组件</li>
          <li><strong>按需订阅</strong>：只订阅需要的状态，避免不必要的渲染</li>
          <li><strong>轻量级</strong>：包体积小，性能优秀</li>
          <li><strong>灵活</strong>：支持中间件，可以扩展功能</li>
          <li><strong>TypeScript友好</strong>：完整的类型推断支持</li>
        </ul>
      </section>

      <section className="tips-section">
        <h3>💡 何时使用Zustand？</h3>
        <ul>
          <li>需要简单的状态管理，不想使用Redux的复杂性</li>
          <li>中小型应用</li>
          <li>需要快速上手</li>
          <li>需要轻量级解决方案</li>
          <li>团队规模较小，不需要严格的状态管理规范</li>
        </ul>
      </section>
    </div>
  )
}

export default ZustandDemo

