import { createSlice, PayloadAction } from '@reduxjs/toolkit'

/**
 * Redux Counter State 类型定义
 * 定义计数器状态的结构
 */
interface CounterState {
  value: number
}

/**
 * Redux Slice示例
 * 
 * 使用@reduxjs/toolkit的createSlice创建reducer和actions
 * 简化了传统Redux的样板代码
 * 
 * createSlice的优势：
 * - 自动生成action creators
 * - 使用Immer，可以直接修改state（看起来像mutation，实际是immutable）
 * - 减少样板代码
 * - 更好的TypeScript支持
 */
const counterSlice = createSlice({
  name: 'counter', // slice的名称，用于生成action types
  initialState: {
    value: 0, // 初始状态值
  } as CounterState,
  reducers: {
    /**
     * 增加计数器
     * @param state - 当前状态（由Immer处理，可以直接修改）
     */
    increment: (state) => {
      // 使用Immer，可以直接修改state
      // 实际上Immer会创建一个新的不可变对象
      state.value += 1
    },
    /**
     * 减少计数器
     * @param state - 当前状态
     */
    decrement: (state) => {
      state.value -= 1
    },
    /**
     * 按指定数量增加计数器
     * @param state - 当前状态
     * @param action - 包含payload的action对象
     */
    incrementByAmount: (state, action: PayloadAction<number>) => {
      // PayloadAction<number> 表示action.payload是number类型
      state.value += action.payload
    },
    /**
     * 重置计数器
     * @param state - 当前状态
     */
    reset: (state) => {
      state.value = 0
    },
  },
})

// 导出actions - 这些是action creators
// 例如：increment() 返回 { type: 'counter/increment' }
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions

// 导出reducer - 用于配置store
export default counterSlice.reducer

