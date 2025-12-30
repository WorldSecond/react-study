import { createContext, useContext, useState } from 'react'
import './HooksCommon.css'

/**
 * useContext Hook 示例
 * 
 * useContext用于在组件树中共享数据，避免props层层传递（prop drilling）
 * 
 * 使用步骤：
 * 1. 使用createContext创建Context
 * 2. 使用Provider提供值
 * 3. 使用useContext消费值
 * 
 * 适用场景：
 * - 主题（深色/浅色模式）
 * - 用户认证信息
 * - 语言设置
 * - 全局配置
 */

// 1. 创建Context
const ThemeContext = createContext()
const UserContext = createContext()

/**
 * 主题提供者组件
 */
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  // 提供theme和toggleTheme函数
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

/**
 * 用户提供者组件
 */
function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: '访客',
    isLoggedIn: false
  })

  const login = (name) => {
    setUser({ name, isLoggedIn: true })
  }

  const logout = () => {
    setUser({ name: '访客', isLoggedIn: false })
  }

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}

/**
 * 使用ThemeContext的组件
 */
function ThemedButton() {
  // 使用useContext获取Context的值
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <button 
      onClick={toggleTheme}
      style={{
        background: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#333' : '#fff',
        padding: '0.5rem 1rem',
        border: '1px solid #ccc',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
    >
      当前主题: {theme === 'light' ? '浅色' : '深色'} (点击切换)
    </button>
  )
}

/**
 * 使用UserContext的组件
 */
function UserInfo() {
  const { user, login, logout } = useContext(UserContext)

  return (
    <div className="demo-box">
      <h4>用户信息</h4>
      <p>用户名: <strong>{user.name}</strong></p>
      <p>登录状态: <strong>{user.isLoggedIn ? '已登录' : '未登录'}</strong></p>
      <div className="button-group">
        {user.isLoggedIn ? (
          <button onClick={logout}>退出登录</button>
        ) : (
          <button onClick={() => login('React学习者')}>登录</button>
        )}
      </div>
    </div>
  )
}

/**
 * 嵌套组件示例
 * 展示如何在不同层级的组件中使用Context
 */
function NestedComponent() {
  const { theme } = useContext(ThemeContext)
  const { user } = useContext(UserContext)

  return (
    <div 
      style={{
        padding: '1rem',
        background: theme === 'light' ? '#f0f0f0' : '#1a1a1a',
        color: theme === 'light' ? '#333' : '#fff',
        borderRadius: '8px',
        marginTop: '1rem'
      }}
    >
      <h4>嵌套组件示例</h4>
      <p>这个组件在深层嵌套中，但仍然可以访问Context</p>
      <p>主题: {theme}</p>
      <p>用户: {user.name}</p>
    </div>
  )
}

/**
 * 中间层组件
 * 不需要传递props，Context会自动传递
 */
function MiddleComponent() {
  return (
    <div>
      <p>这是中间层组件，不需要传递任何props</p>
      <NestedComponent />
    </div>
  )
}

/**
 * 多个Context示例
 */
function MultipleContexts() {
  const { theme } = useContext(ThemeContext)
  const { user } = useContext(UserContext)

  return (
    <div className="demo-box">
      <h4>使用多个Context</h4>
      <p>这个组件同时使用了ThemeContext和UserContext</p>
      <div 
        style={{
          padding: '1rem',
          background: theme === 'light' ? '#e3f2fd' : '#0d47a1',
          color: theme === 'light' ? '#000' : '#fff',
          borderRadius: '4px',
          marginTop: '1rem'
        }}
      >
        <p>主题: {theme}</p>
        <p>用户: {user.name}</p>
      </div>
    </div>
  )
}

/**
 * 自定义Hook封装Context
 * 提供更好的错误处理和类型安全
 */
function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme必须在ThemeProvider内部使用')
  }
  return context
}

function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser必须在UserProvider内部使用')
  }
  return context
}

/**
 * 使用自定义Hook的组件
 */
function CustomHookExample() {
  const { theme } = useTheme()
  const { user } = useUser()

  return (
    <div className="demo-box">
      <h4>使用自定义Hook</h4>
      <p>通过自定义Hook使用Context，提供更好的错误处理</p>
      <p>主题: {theme}</p>
      <p>用户: {user.name}</p>
    </div>
  )
}

/**
 * 主演示组件
 */
function UseContextDemo() {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="hooks-demo-container">
          <h2>useContext Hook 详解</h2>
          
          <section className="intro-section">
            <h3>什么是useContext？</h3>
            <p>
              useContext允许你在函数组件中订阅React Context。
              它解决了props层层传递的问题，让数据可以在组件树中共享。
            </p>
          </section>

          <div className="demo-box">
            <h4>主题切换</h4>
            <ThemedButton />
          </div>

          <UserInfo />
          <MultipleContexts />
          <CustomHookExample />

          <div className="demo-box">
            <h4>Context传递示例</h4>
            <p>即使经过多层嵌套，Context也能正常传递</p>
            <MiddleComponent />
          </div>

          <section className="tips-section">
            <h3>💡 使用技巧</h3>
            <ul>
              <li>Context适合存储全局数据，但不适合存储频繁变化的数据</li>
              <li>将Context拆分成多个小的Context，避免不必要的重新渲染</li>
              <li>使用自定义Hook封装Context，提供更好的错误处理</li>
              <li>Context的值变化会导致所有使用该Context的组件重新渲染</li>
              <li>考虑使用useMemo和useCallback优化Context的值</li>
              <li>不要过度使用Context，简单的props传递更直接</li>
            </ul>
          </section>
        </div>
      </UserProvider>
    </ThemeProvider>
  )
}

export default UseContextDemo

