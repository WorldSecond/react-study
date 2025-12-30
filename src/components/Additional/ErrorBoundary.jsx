import React from 'react'

/**
 * 错误边界（Error Boundary）
 * 
 * 错误边界是React组件，可以捕获子组件树中的JavaScript错误
 * 记录这些错误，并显示降级UI而不是崩溃
 * 
 * 注意：
 * - 错误边界是类组件（目前）
 * - 只能捕获子组件的错误，不能捕获自身的错误
 * - 不能捕获事件处理器、异步代码、服务端渲染的错误
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    // 更新state，使下一次渲染能够显示降级UI
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    // 记录错误信息
    console.error('错误边界捕获到错误:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      // 可以渲染自定义的降级UI
      return (
        <div style={{
          padding: '2rem',
          background: '#f8d7da',
          border: '1px solid #f5c6cb',
          borderRadius: '8px',
          color: '#721c24'
        }}>
          <h3>出错了！</h3>
          <p>{this.state.error?.message || '发生了未知错误'}</p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              padding: '0.5rem 1rem',
              background: '#721c24',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            重试
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary

