import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// Đây là Custom Hook
// Tạo một Hook tự chế để dùng thay vì phải gõ useContext(AuthContext) ở mọi nơi
export const useAuth = () => {
// Lấy dữ liệu từ cái túi AuthContext
  const context = useContext(AuthContext);


  // Kiểm tra: Nếu dùng useAuth ở ngoài AuthProvider thì sẽ báo lỗi ngay (giống như inject Service mà quên provide nó)
  if (!context) {
    throw new Error("useAuth phải được sử dụng bên trong AuthProvider");
  }
  
  return context; // Trả về { user, login, logout } cho Component sử dụng
};