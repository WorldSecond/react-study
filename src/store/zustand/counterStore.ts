import { create } from 'zustand'

/**
 * Zustand Counter Store 类型定义
 * 定义store的状态和方法
 */
interface CounterState {
  count: number // 计数器值
  increment: () => void // 增加方法
  decrement: () => void // 减少方法
  incrementByAmount: (amount: number) => void // 按指定数量增加
  reset: () => void // 重置方法
}

/**
 * Zustand Store示例
 * 
 * Zustand是一个轻量级的状态管理库
 * 相比Redux，它更简单、更灵活
 * 
 * 特点：
 * - 极简API，学习成本低
 * - 不需要Provider包裹（可以直接使用）
 * - 支持中间件（如persist、devtools等）
 * - 性能优秀（按需订阅）
 * - TypeScript支持好
 * 
 * 使用场景：
 * - 中小型应用的状态管理
 * - 需要简单状态管理的场景
 * - 不想引入复杂状态管理库的项目
 * 
 * @returns Zustand store hook
 */
export const useCounterStore = create<CounterState>((set) => ({
  count: 0, // 初始状态
  /**
   * 增加计数器
   * set函数用于更新状态，可以接收函数或对象
   */
  increment: () => set((state) => ({ count: state.count + 1 })),
  /**
   * 减少计数器
   */
  decrement: () => set((state) => ({ count: state.count - 1 })),
  /**
   * 按指定数量增加
   * @param amount - 要增加的数量
   */
  incrementByAmount: (amount: number) => set((state) => ({ count: state.count + amount })),
  /**
   * 重置计数器
   */
  reset: () => set({ count: 0 }),
}))

