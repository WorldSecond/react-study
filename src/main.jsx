import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Provider } from 'react-redux'
import { RecoilRoot } from 'recoil'
import App from './App'
import { store } from './store/redux/store'
import './index.css'

/**
 * 应用入口文件
 * 
 * 这里集成了多个状态管理库的Provider：
 * 1. BrowserRouter: React Router的路由提供者
 * 2. Provider (Redux): Redux状态管理的提供者
 * 3. RecoilRoot: Recoil状态管理的提供者
 * 
 * 注意：在实际项目中，通常只使用一种状态管理方案
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* React Router - 提供路由功能 */}
    <BrowserRouter>
      {/* Redux Provider - 提供Redux状态管理 */}
      <Provider store={store}>
        {/* Recoil Root - 提供Recoil状态管理 */}
        <RecoilRoot>
          <App />
        </RecoilRoot>
      </Provider>
    </BrowserRouter>
  </React.StrictMode>,
)

