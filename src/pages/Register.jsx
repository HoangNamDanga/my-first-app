import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Register = () => {
    // State lưu nội dung ô nhập Email (Binding dữ liệu 2 chiều kiểu React)
    const [email, setEmail] = useState('');

    // Lấy hàm login từ Context để kích hoạt lưu user toàn cục
    const { login } = useAuth(); // Dùng hàm login fake đã viết trong context

    // Lấy hàm navigate để có thể chuyển trang bằng code (tương đương Router.navigate của Angular)
    const navigate = useNavigate(); // Hook để chuyển trang bằng code (giống Router.navigate của Angular)

    const handleRegister = (e) => {
        // Ngăn trình duyệt load lại trang khi nhấn nút Submit
        e.preventDefault();

        
        // Gọi hàm login: Lúc này AuthProvider sẽ cập nhật lại State 'user'
        login(email); 
        
        // Sau đó "bay" thẳng về trang chủ
        navigate('/');
    };

    return (
        <div className="card">
            <h2>Đăng ký tài khoản</h2>
            <form onSubmit={handleRegister}>
                <input 
                    type="email" 
                    placeholder="Nhập email của bạn..." 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button type="submit">Đăng ký & Vào Home</button>
            </form>
        </div>
    );
};

export default Register;