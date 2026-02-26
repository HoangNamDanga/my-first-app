import { createContext, useState } from "react";

// Tạo một "cái túi" chứa dữ liệu chung để các Component có thể lấy dùng mà không cần truyền Props vòng vèo
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
// Khai báo State 'user'. Khi setUser chạy, toàn bộ ứng dụng bọc trong Provider sẽ được cập nhật
  const [user, setUser] = useState(null);

  // Hàm xử lý logic đăng nhập fake
  const login = (email) => {
    if (email === 'admin@test.com') {
      setUser({ email, role: 'admin', token: 'fake-jwt-admin' });
    } else {
      setUser({ email, role: 'user', token: 'fake-jwt-user' });
    }
  };

  // Hàm đăng xuất: Xóa sạch dữ liệu user về null để các Guard chặn lại
  const logout = () => setUser(null);

  return (
    // Provider: Cửa hàng cung cấp dữ liệu. 'value' là danh sách các món đồ (user, login, logout) mà "khách" có thể mua
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Export túi dữ liệu để file Hook useAuth có thể cắm ống hút vào lấy dữ liệu
export { AuthContext };