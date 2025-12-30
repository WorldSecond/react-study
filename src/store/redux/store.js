import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'

/**
 * Redux Store配置
 * 
 * Redux是一个可预测的状态管理库
 * 使用@reduxjs/toolkit简化Redux的使用
 */
export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})

