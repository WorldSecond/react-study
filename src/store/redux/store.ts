import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'

/**
 * Redux Store配置
 * 
 * Redux是一个可预测的状态管理库
 * 使用@reduxjs/toolkit简化Redux的使用
 * 
 * Redux的核心概念：
 * - Store: 存储应用状态的单一数据源
 * - Action: 描述发生了什么的对象
 * - Reducer: 根据action更新state的纯函数
 * - Dispatch: 触发action的方法
 * 
 * @reduxjs/toolkit的优势：
 * - configureStore: 自动配置Redux DevTools和中间件
 * - createSlice: 简化reducer和action的创建
 * - 内置Immer支持，可以直接修改state
 */
export const store = configureStore({
  reducer: {
    counter: counterReducer, // 将counter reducer添加到store
  },
})

// 导出类型，用于TypeScript类型推断
// RootState: 用于获取整个store的类型
export type RootState = ReturnType<typeof store.getState>

// AppDispatch: 用于获取dispatch函数的类型
export type AppDispatch = typeof store.dispatch

