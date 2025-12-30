import { create } from 'zustand'

/**
 * Zustand Store示例
 * 
 * Zustand是一个轻量级的状态管理库
 * 相比Redux，它更简单、更灵活
 * 
 * 特点：
 * - 极简API，学习成本低
 * - 不需要Provider包裹
 * - 支持中间件
 * - 性能优秀
 * - TypeScript支持好
 */
export const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  incrementByAmount: (amount) => set((state) => ({ count: state.count + amount })),
  reset: () => set({ count: 0 }),
}))

