import React, { useState, useEffect } from 'react';
import { Bell, Menu, X, User, LogOut } from 'lucide-react';
import { Logo } from './Logo';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface NavItem {
  label: string;
  href: string;
}

interface UserInfo {
  user_id: number;
  username: string;
  full_name?: string;
  email: string;
  avatar_url?: string;
  role_id: number;
}

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState<UserInfo | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Helper function to get full avatar URL
  const getAvatarUrl = (avatarUrl: string | null | undefined): string | undefined => {
    if (!avatarUrl) return undefined;

    // If already a full URL, return as is
    if (avatarUrl.startsWith('http://') || avatarUrl.startsWith('https://')) {
      return avatarUrl;
    }

    // Prepend backend URL
    const backendUrl = process.env.REACT_APP_BASE_URL || process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';
    return `${backendUrl}${avatarUrl}`;
  };

  const loadUser = () => {
    // Load user from localStorage (try both keys for compatibility)
    const userStr = localStorage.getItem('user_data') || localStorage.getItem('user');
    if (userStr) {
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    loadUser();

    // Listen for storage changes (when avatar is updated in another component)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'user_data' || e.key === 'user') {
        loadUser();
      }
    };

    // Listen for custom event (for same-tab updates)
    const handleUserUpdate = () => {
      loadUser();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('userUpdated', handleUserUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userUpdated', handleUserUpdate);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    localStorage.removeItem('user_permissions');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  const navItems: NavItem[] = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Tour', href: '/tours' },
    { label: 'Khuyến mãi', href: '/promotions' },
    { label: 'Blog', href: '/blog' },
    { label: 'Giới thiệu', href: '/about' },
    { label: 'Liên hệ', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white px-4 py-3 md:px-10 shadow-sm">
      <div className="flex items-center gap-4 text-slate-900">
        <Link to="/" className="flex items-center gap-4">
          <Logo />
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Travel Vietnam</h2>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex flex-1 justify-center gap-8">
        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              className={`text-sm leading-normal hover:text-primary transition-colors ${isActive(item.href)
                ? 'font-bold text-primary'
                : 'font-medium text-slate-600'
                }`}
              to={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center rounded-full size-10 bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors">
          <Bell size={20} />
        </button>

        {/* User Avatar/Login */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              {getAvatarUrl(user.avatar_url) ? (
                <img
                  src={getAvatarUrl(user.avatar_url)}
                  alt={user.full_name || user.username}
                  className="size-10 rounded-full object-cover border-2 border-slate-200"
                />
              ) : (
                <div className="size-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold border-2 border-slate-200">
                  {(user.full_name || user.username).charAt(0).toUpperCase()}
                </div>
              )}
            </button>

            {/* User Dropdown Menu */}
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-200 py-2 z-50">
                <div className="px-4 py-3 border-b border-slate-200">
                  <p className="text-sm font-semibold text-slate-900">{user.full_name || user.username}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <User size={16} />
                  Hồ sơ của tôi
                </Link>
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={16} />
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors"
          >
            Đăng nhập
          </Link>
        )}

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex items-center justify-center rounded-full size-10 bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-lg lg:hidden">
          <nav className="flex flex-col p-4 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                className={`text-sm py-2 px-4 rounded hover:bg-slate-100 transition-colors ${isActive(item.href)
                  ? 'font-bold text-primary bg-slate-50'
                  : 'font-medium text-slate-600'
                  }`}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
