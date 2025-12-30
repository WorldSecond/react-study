import { atom } from 'recoil'

/**
 * Recoil State示例
 * 
 * Recoil是Facebook开发的状态管理库
 * 专为React设计，使用原子化状态管理
 * 
 * 核心概念：
 * - Atom: 状态的最小单位，可以在任何组件中读取和写入
 * - Selector: 派生状态，基于atom或其他selector计算得出
 * - Hook: 使用useRecoilState、useRecoilValue等Hook访问和更新状态
 * 
 * 优势：
 * - 与React深度集成，使用Hook API
 * - 细粒度更新，性能优秀
 * - 支持异步状态
 * - 支持状态派生和依赖追踪
 * 
 * 使用场景：
 * - 需要细粒度状态管理的应用
 * - 需要状态派生和依赖追踪的场景
 * - 喜欢Hook风格API的项目
 * 
 * @see https://recoiljs.org/
 */
export const countState = atom<number>({
  key: 'countState', // 唯一标识，必须在整个应用中唯一
  default: 0, // 默认值
})

