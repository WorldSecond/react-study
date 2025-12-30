import { createSlice } from '@reduxjs/toolkit'

/**
 * Redux Slice示例
 * 
 * 使用@reduxjs/toolkit的createSlice创建reducer和actions
 * 简化了传统Redux的样板代码
 */
const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state) => {
      // 使用Immer，可以直接修改state
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
    reset: (state) => {
      state.value = 0
    },
  },
})

// 导出actions
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions

// 导出reducer
export default counterSlice.reducer

