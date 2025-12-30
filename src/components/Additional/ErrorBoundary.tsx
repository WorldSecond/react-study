import React, { Component, ErrorInfo, ReactNode } from 'react'

/**
 * ErrorBoundary组件的Props类型定义
 */
interface ErrorBoundaryProps {
  children: ReactNode // 子组件
}

/**
 * ErrorBoundary组件的State类型定义
 */
interface ErrorBoundaryState {
  hasError: boolean // 是否发生错误
  error: Error | null // 错误对象
}

/**
 * 错误边界（Error Boundary）
 * 
 * 错误边界是React组件，可以捕获子组件树中的JavaScript错误
 * 记录这些错误，并显示降级UI而不是崩溃
 * 
 * 注意：
 * - 错误边界必须是类组件（目前React还不支持函数组件的错误边界）
 * - 只能捕获子组件的错误，不能捕获自身的错误
 * - 不能捕获事件处理器、异步代码、服务端渲染的错误
 * - 不能捕获在错误边界自身中发生的错误
 * 
 * 生命周期方法：
 * - getDerivedStateFromError: 在错误发生后更新state
 * - componentDidCatch: 记录错误信息
 * 
 * @see https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  /**
   * 构造函数
   * 初始化state
   */
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { 
      hasError: false, 
      error: null 
    }
  }

  /**
   * 静态方法：从错误中派生state
   * 在错误发生后，更新state以显示降级UI
   * 
   * @param error - 捕获到的错误对象
   * @returns 新的state对象
   */
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // 更新state，使下一次渲染能够显示降级UI
    return { hasError: true, error }
  }

  /**
   * 生命周期方法：捕获错误
   * 在错误发生后调用，用于记录错误信息
   * 
   * @param error - 捕获到的错误对象
   * @param errorInfo - 包含组件堆栈跟踪的错误信息
   */
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // 记录错误信息
    // 在实际应用中，可以将错误发送到错误报告服务
    console.error('错误边界捕获到错误:', error, errorInfo)
  }

  /**
   * 渲染方法
   * 根据是否有错误来决定渲染内容
   * 
   * @returns JSX元素
   */
  render(): ReactNode {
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

    // 没有错误时，正常渲染子组件
    return this.props.children
  }
}

export default ErrorBoundary

