import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../services/authService';

const Login: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Login form
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  
  // Signup form
  const [signupData, setSignupData] = useState({
    username: '',
    password: '',
    email: '',
    phone: '',
    full_name: ''
  });
  
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login({
        email: loginData.email,
        password: loginData.password
      });
      
      if (response.success) {
        // Redirect based on role
        if (response.data.user.role_id === 1) {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.register(signupData);
      
      if (response.success) {
        alert('Đăng ký thành công! Vui lòng đăng nhập.');
        setIsSignUp(false);
        setSignupData({
          username: '',
          password: '',
          email: '',
          phone: '',
          full_name: ''
        });
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Đăng ký thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className={`relative w-full max-w-4xl min-h-[600px] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-700 ${isSignUp ? 'right-panel-active' : ''}`}>
        
        {/* Sign In Form */}
        <div className={`absolute top-0 left-0 h-full w-1/2 transition-all duration-700 ease-in-out ${isSignUp ? 'translate-x-full opacity-0 z-[1]' : 'translate-x-0 z-[2]'}`}>
          <form onSubmit={handleLogin} className="bg-white flex flex-col items-center justify-center px-12 h-full text-center">
            <h1 className="font-bold text-3xl mb-6 text-gray-800">Đăng nhập</h1>

            {error && !isSignUp && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 w-full text-sm">
                {error}
              </div>
            )}

            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              className="bg-gray-100 px-4 py-3 my-2 w-full rounded-lg border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
            <input
              type="password"
              placeholder="Mật khẩu"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              className="bg-gray-100 px-4 py-3 my-2 w-full rounded-lg border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
            
            <Link to="/forgot-password" className="text-gray-600 text-sm my-4 hover:text-primary">
              Quên mật khẩu?
            </Link>
            
            <button
              type="submit"
              disabled={loading}
              className="text-white bg-primary text-sm font-bold py-3 px-12 my-4 rounded-full hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
          </form>
        </div>

        {/* Sign Up Form */}
        <div className={`absolute top-0 left-0 h-full w-1/2 transition-all duration-700 ease-in-out ${isSignUp ? 'translate-x-full opacity-100 z-[5]' : 'translate-x-0 opacity-0 z-[1]'}`}>
          <form onSubmit={handleSignup} className="bg-white flex flex-col items-center justify-center px-12 py-8 h-full text-center overflow-y-auto">
            <h1 className="font-bold text-3xl mb-4 text-gray-800">Đăng ký</h1>

            {error && isSignUp && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 w-full text-sm">
                {error}
              </div>
            )}

            <input
              type="text"
              placeholder="Tên đăng nhập"
              value={signupData.username}
              onChange={(e) => setSignupData({ ...signupData, username: e.target.value })}
              className="bg-gray-100 px-4 py-3 my-2 w-full rounded-lg border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
            <input
              type="text"
              placeholder="Họ và tên"
              value={signupData.full_name}
              onChange={(e) => setSignupData({ ...signupData, full_name: e.target.value })}
              className="bg-gray-100 px-4 py-3 my-2 w-full rounded-lg border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={signupData.email}
              onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
              className="bg-gray-100 px-4 py-3 my-2 w-full rounded-lg border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
            <input
              type="tel"
              placeholder="Số điện thoại"
              value={signupData.phone}
              onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })}
              className="bg-gray-100 px-4 py-3 my-2 w-full rounded-lg border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
            <input
              type="password"
              placeholder="Mật khẩu"
              value={signupData.password}
              onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
              className="bg-gray-100 px-4 py-3 my-2 w-full rounded-lg border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
            
            <button
              type="submit"
              disabled={loading}
              className="text-white bg-primary text-sm font-bold py-3 px-12 my-4 rounded-full hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Đang đăng ký...' : 'Đăng ký'}
            </button>
          </form>
        </div>

        {/* Overlay Container */}
        <div className={`absolute top-0 left-1/2 w-1/2 h-full overflow-hidden transition-transform duration-700 ease-in-out z-[100] ${isSignUp ? '-translate-x-full' : 'translate-x-0'}`}>
          <div className={`relative -left-full h-full w-[200%] bg-gradient-to-r from-primary to-blue-600 text-white transition-transform duration-700 ${isSignUp ? 'translate-x-1/2' : 'translate-x-0'}`}>
            
            {/* Overlay Left */}
            <div className={`absolute top-0 flex flex-col items-center justify-center px-10 text-center h-full w-1/2 transition-transform duration-700 ${isSignUp ? 'translate-x-0' : '-translate-x-[20%]'}`}>
              <h1 className="font-bold text-3xl mb-4">Chào mừng trở lại!</h1>
              <p className="text-sm leading-6 my-4">
                Đăng nhập để tiếp tục khám phá những chuyến đi tuyệt vời
              </p>
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className="bg-transparent border-2 border-white text-white text-sm font-bold py-3 px-12 rounded-full hover:bg-white hover:text-primary transition-all"
              >
                Đăng nhập
              </button>
            </div>

            {/* Overlay Right */}
            <div className={`absolute top-0 right-0 flex flex-col items-center justify-center px-10 text-center h-full w-1/2 transition-transform duration-700 ${isSignUp ? 'translate-x-[20%]' : 'translate-x-0'}`}>
              <h1 className="font-bold text-3xl mb-4">Xin chào!</h1>
              <p className="text-sm leading-6 my-4">
                Đăng ký tài khoản để bắt đầu hành trình khám phá cùng chúng tôi
              </p>
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className="bg-transparent border-2 border-white text-white text-sm font-bold py-3 px-12 rounded-full hover:bg-white hover:text-primary transition-all"
              >
                Đăng ký
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
