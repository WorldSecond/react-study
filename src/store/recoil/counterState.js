import { atom } from 'recoil'

/**
 * Recoil State示例
 * 
 * Recoil是Facebook开发的状态管理库
 * 专为React设计，使用原子化状态管理
 * 
 * 核心概念：
 * - Atom: 状态的最小单位
 * - Selector: 派生状态
 * - Hook: 用于访问和更新状态
 */
export const countState = atom({
  key: 'countState', // 唯一标识
  default: 0, // 默认值
})

