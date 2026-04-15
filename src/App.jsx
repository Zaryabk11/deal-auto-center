import { Routes, Route } from 'react-router-dom'
import { ConfigProvider, Layout, theme } from 'antd'
import Dashboard from './pages/Dashboard'
import UserForm from './form/UserForm'
import './App.css'

export default function App() {
  return (
    <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
      <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
        <Routes>
          <Route path="/"         element={<Dashboard />} />
          <Route path="/register" element={<UserForm />} />
        </Routes>
      </Layout>
    </ConfigProvider>
  )
}
