import { useReducer, useState } from 'react'
import './HooksCommon.css'

/**
 * useReducer Hook 示例
 * 
 * useReducer是useState的替代方案，适用于复杂的状态逻辑
 * 
 * 语法：
 * const [state, dispatch] = useReducer(reducer, initialState, init)
 * 
 * 参数：
 * 1. reducer: (state, action) => newState 函数
 * 2. initialState: 初始状态
 * 3. init: 可选的初始化函数
 * 
 * 返回值：
 * - state: 当前状态
 * - dispatch: 发送action的函数
 * 
 * 适用场景：
 * - 状态逻辑复杂，包含多个子值
 * - 下一个状态依赖于前一个状态
 * - 需要可预测的状态更新
 */

/**
 * 基础计数器reducer
 */
function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'reset':
      return { count: 0 }
    case 'set':
      return { count: action.payload }
    default:
      throw new Error(`未知的action类型: ${action.type}`)
  }
}

/**
 * 基础useReducer示例
 */
function BasicReducer() {
  // 使用useReducer，传入reducer函数和初始状态
  const [state, dispatch] = useReducer(counterReducer, { count: 0 })

  return (
    <div className="demo-box">
      <h4>基础useReducer</h4>
      <p>计数: <strong>{state.count}</strong></p>
      <div className="button-group">
        <button onClick={() => dispatch({ type: 'increment' })}>+1</button>
        <button onClick={() => dispatch({ type: 'decrement' })}>-1</button>
        <button onClick={() => dispatch({ type: 'reset' })}>重置</button>
        <button onClick={() => dispatch({ type: 'set', payload: 10 })}>
          设置为10
        </button>
      </div>
    </div>
  )
}

/**
 * Todo应用的reducer
 * 展示更复杂的状态管理
 */
function todosReducer(state, action) {
  switch (action.type) {
    case 'add':
      return {
        todos: [...state.todos, {
          id: Date.now(),
          text: action.payload,
          completed: false
        }]
      }
    case 'toggle':
      return {
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      }
    case 'delete':
      return {
        todos: state.todos.filter(todo => todo.id !== action.payload)
      }
    case 'clear':
      return { todos: [] }
    default:
      return state
  }
}

/**
 * Todo应用示例
 */
function TodoApp() {
  const [state, dispatch] = useReducer(todosReducer, { todos: [] })
  const [input, setInput] = useState('')

  const handleAdd = () => {
    if (input.trim()) {
      dispatch({ type: 'add', payload: input })
      setInput('')
    }
  }

  return (
    <div className="demo-box">
      <h4>Todo应用（useReducer）</h4>
      <div className="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="输入待办事项"
        />
        <button onClick={handleAdd}>添加</button>
      </div>
      <ul className="item-list">
        {state.todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: 'toggle', payload: todo.id })}
            />
            <span style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              flex: 1
            }}>
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: 'delete', payload: todo.id })}>
              删除
            </button>
          </li>
        ))}
      </ul>
      {state.todos.length > 0 && (
        <button onClick={() => dispatch({ type: 'clear' })}>
          清空所有
        </button>
      )}
    </div>
  )
}

/**
 * 表单reducer
 * 管理表单的多个字段
 */
function formReducer(state, action) {
  switch (action.type) {
    case 'setField':
      return {
        ...state,
        [action.field]: action.value
      }
    case 'reset':
      return action.initialState
    default:
      return state
  }
}

/**
 * 表单示例
 */
function FormExample() {
  const initialState = {
    name: '',
    email: '',
    age: ''
  }

  const [state, dispatch] = useReducer(formReducer, initialState)

  const handleChange = (field, value) => {
    dispatch({ type: 'setField', field, value })
  }

  const handleReset = () => {
    dispatch({ type: 'reset', initialState })
  }

  return (
    <div className="demo-box">
      <h4>表单管理（useReducer）</h4>
      <div className="form-group">
        <label>
          姓名:
          <input
            type="text"
            value={state.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </label>
        <label>
          邮箱:
          <input
            type="email"
            value={state.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </label>
        <label>
          年龄:
          <input
            type="number"
            value={state.age}
            onChange={(e) => handleChange('age', e.target.value)}
          />
        </label>
      </div>
      <div className="result-box">
        <pre>{JSON.stringify(state, null, 2)}</pre>
      </div>
      <button onClick={handleReset}>重置表单</button>
    </div>
  )
}

/**
 * 惰性初始化示例
 * 使用初始化函数
 */
function lazyInitReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return state + 1
    case 'decrement':
      return state - 1
    default:
      return state
  }
}

function init(initialCount) {
  console.log('初始化函数执行，初始值:', initialCount)
  return initialCount
}

function LazyInitExample() {
  // 第三个参数是初始化函数
  const [count, dispatch] = useReducer(lazyInitReducer, 10, init)

  return (
    <div className="demo-box">
      <h4>惰性初始化</h4>
      <p>计数: <strong>{count}</strong></p>
      <p className="note">打开控制台查看初始化函数的执行</p>
      <div className="button-group">
        <button onClick={() => dispatch({ type: 'increment' })}>+1</button>
        <button onClick={() => dispatch({ type: 'decrement' })}>-1</button>
      </div>
    </div>
  )
}

/**
 * useReducer vs useState 对比
 */
function Comparison() {
  // 使用useState
  const [count1, setCount1] = useState(0)
  
  // 使用useReducer
  const [count2, dispatch] = useReducer(counterReducer, { count: 0 })

  return (
    <div className="demo-box">
      <h4>useReducer vs useState</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <h5>useState方式</h5>
          <p>计数: {count1}</p>
          <button onClick={() => setCount1(count1 + 1)}>+1</button>
        </div>
        <div>
          <h5>useReducer方式</h5>
          <p>计数: {count2.count}</p>
          <button onClick={() => dispatch({ type: 'increment' })}>+1</button>
        </div>
      </div>
      <p className="note" style={{ marginTop: '1rem' }}>
        useState适合简单状态，useReducer适合复杂状态逻辑
      </p>
    </div>
  )
}

/**
 * 主演示组件
 */
function UseReducerDemo() {
  return (
    <div className="hooks-demo-container">
      <h2>useReducer Hook 详解</h2>
      
      <section className="intro-section">
        <h3>什么是useReducer？</h3>
        <p>
          useReducer是useState的替代方案，适用于复杂的状态逻辑。
          它接受一个reducer函数和初始状态，返回当前状态和dispatch函数。
        </p>
      </section>

      <BasicReducer />
      <TodoApp />
      <FormExample />
      <LazyInitExample />
      <Comparison />

      <section className="tips-section">
        <h3>💡 使用技巧</h3>
        <ul>
          <li>当状态逻辑复杂时，使用useReducer比useState更合适</li>
          <li>reducer函数应该是纯函数，不产生副作用</li>
          <li>使用action对象来描述状态变化，便于调试</li>
          <li>可以将多个相关的状态合并到一个reducer中</li>
          <li>useReducer可以配合useContext实现简单的状态管理</li>
          <li>对于简单状态，useState更直接；对于复杂状态，useReducer更清晰</li>
        </ul>
      </section>
    </div>
  )
}

export default UseReducerDemo

