import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, incrementByAmount, reset } from '../../store/redux/counterSlice'
import { RootState, AppDispatch } from '../../store/redux/store'
import './StateManagement.css'

/**
 * Redux示例
 * 
 * Redux是一个可预测的状态管理库
 * 
 * 核心概念：
 * 1. Store: 存储应用状态的单一数据源
 * 2. Action: 描述发生了什么的对象
 * 3. Reducer: 根据action更新状态的纯函数
 * 4. Dispatch: 发送action的函数
 * 
 * 使用@reduxjs/toolkit的优势：
 * - 简化了Redux的使用
 * - 内置Immer，可以直接修改state
 * - 减少了样板代码
 * - 更好的TypeScript支持
 * 
 * TypeScript集成：
 * - 使用RootState类型获取store的类型
 * - 使用AppDispatch类型获取dispatch的类型
 * - useSelector和useDispatch会自动推断类型
 * 
 * @returns JSX元素
 */
function ReduxDemo(): JSX.Element {
  // 使用useSelector从store中获取状态
  // RootState类型确保类型安全
  const count = useSelector((state: RootState) => state.counter.value)
  
  // 使用useDispatch获取dispatch函数
  // AppDispatch类型确保dispatch的类型安全
  const dispatch = useDispatch<AppDispatch>()

  return (
    <div className="state-management-demo">
      <h2>Redux 状态管理</h2>
      
      <section className="intro-section">
        <h3>什么是Redux？</h3>
        <p>
          Redux是一个可预测的状态管理库，适用于大型应用。
          它使用单一数据源（store）和纯函数（reducer）来管理状态。
        </p>
      </section>

      <div className="demo-box">
        <h4>Redux计数器</h4>
        <p>当前计数: <strong>{count}</strong></p>
        <div className="button-group">
          <button onClick={() => dispatch(increment())}>+1</button>
          <button onClick={() => dispatch(decrement())}>-1</button>
          <button onClick={() => dispatch(incrementByAmount(5))}>
            +5
          </button>
          <button onClick={() => dispatch(reset())}>重置</button>
        </div>
      </div>

      <section className="comparison-section">
        <h3>Redux特点</h3>
        <ul>
          <li><strong>单一数据源</strong>：整个应用的状态存储在一个store中</li>
          <li><strong>状态只读</strong>：只能通过dispatch action来改变状态</li>
          <li><strong>纯函数reducer</strong>：使用纯函数来描述状态如何更新</li>
          <li><strong>可预测</strong>：相同的state和action总是产生相同的结果</li>
          <li><strong>强大的DevTools</strong>：可以追踪所有状态变化</li>
          <li><strong>TypeScript支持</strong>：完整的类型定义，提供类型安全</li>
        </ul>
      </section>

      <section className="tips-section">
        <h3>💡 何时使用Redux？</h3>
        <ul>
          <li>应用状态需要在多个组件间共享</li>
          <li>状态更新逻辑复杂</li>
          <li>需要时间旅行调试</li>
          <li>需要状态持久化</li>
          <li>团队协作，需要统一的状态管理方案</li>
        </ul>
      </section>
    </div>
  )
}

export default ReduxDemo

