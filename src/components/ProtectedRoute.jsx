import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth'; // Dùng hook từ folder mới bạn đã tạo

const ProtectedRoute = ({ children, roleRequired }) => {
    // Gọi Hook để biết User hiện tại là ai, role gì
    const { user } = useAuth();

    // Nếu chưa đăng nhập -> Chuyển hướng về login
    // Bước 1: Nếu chưa có user (null) -> Ép trình duyệt bay về trang login
    if (!user) {
        return <Navigate to="/login" replace />; 
    }

    // Bước 2: Nếu trang yêu cầu quyền Admin mà User lại chỉ là 'user' -> Đẩy về trang chủ
    // Nếu có yêu cầu role mà user không khớp -> Chuyển về trang chủ
    if (roleRequired && user.role !== roleRequired) {
        return <Navigate to="/" replace />;
    }

    // Nếu thỏa mãn hết thì cho phép vào trang con
    // Nếu vượt qua 2 lớp chặn trên -> Cho phép hiển thị các trang bên trong (children)
    return children;
};

export default ProtectedRoute;