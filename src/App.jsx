/* eslint-disable */
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Register from './pages/Register' // Đảm bảo bạn đã tạo file này
import './App.css'

// Các Component trang giả lập (Bạn có thể tách ra file riêng sau)
const Home = () => (
  <div className="card">
    <h2>Trang Chủ</h2>
    <p>Chào mừng bạn đã đăng nhập thành công!</p>
  </div>
)

const Admin = () => (
  <div className="card" style={{ border: '2px solid red' }}>
    <h2 style={{ color: 'red' }}>Trang Admin</h2>
    <p>Chỉ tài khoản admin@test.com mới có thể thấy nội dung này.</p>
  </div>
)

const Login = () => (
  <div className="card">
    <h2>Trang Đăng Nhập</h2>
    <p>Vui lòng qua trang <Link to="/register">Đăng ký</Link> để vào hệ thống.</p>
  </div>
)

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App">
          <nav style={{ marginBottom: '20px', padding: '10px', background: '#222' }}>
            <Link to="/">Home</Link> | 
            <Link to="/admin"> Admin Panel</Link> | 
            <Link to="/register"> Đăng ký</Link>
          </nav>

          <h1>Dự án React Phân Quyền</h1>

          <Routes>
            {/* 1. Route công khai: Đăng ký */}
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* 2. Route bảo vệ: Phải đăng nhập mới vào được Home */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              } 
            />

            {/* 3. Route bảo vệ nâng cao: Phải có quyền 'admin' */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute roleRequired="admin">
                  <Admin />
                </ProtectedRoute>
              } 
            />

            {/* 4. Điều hướng mặc định nếu sai link */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App