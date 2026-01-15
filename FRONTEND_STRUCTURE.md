# Frontend - Travel Website

## 📁 Cấu Trúc Thư Mục

```
src/
├── assets/          # Hình ảnh, icons, fonts
│   ├── images/
│   └── icons/
├── components/      # Reusable components
├── config/          # Cấu hình ứng dụng
│   └── api.config.ts
├── contexts/        # React Context (Auth, Theme, etc.)
├── hooks/           # Custom React hooks
├── layouts/         # Layout components (Header, Footer, Sidebar)
├── pages/           # Page components (Home, Tours, Booking, etc.)
├── routes/          # Route configuration
├── services/        # API services
│   ├── api.service.ts
│   ├── auth.service.ts
│   ├── tour.service.ts
│   └── booking.service.ts
├── styles/          # Global styles, Tailwind config
├── types/           # TypeScript type definitions
│   └── index.ts
└── utils/           # Utility functions
```

## 🚀 Đã Tạo

### 1. Config
- ✅ `config/api.config.ts` - API endpoints và cấu hình (đã mở rộng)

### 2. Services (18 services)
- ✅ `services/api.service.ts` - Base API service với axios interceptors
- ✅ `services/auth.service.ts` - Authentication & Authorization
- ✅ `services/tour.service.ts` - Tour management
- ✅ `services/destination.service.ts` - Destination management
- ✅ `services/category.service.ts` - Category management
- ✅ `services/schedule.service.ts` - Schedule management
- ✅ `services/booking.service.ts` - Booking management
- ✅ `services/payment.service.ts` - Payment management
- ✅ `services/review.service.ts` - Review management
- ✅ `services/blog.service.ts` - Blog management
- ✅ `services/promotion.service.ts` - Promotion management
- ✅ `services/notification.service.ts` - Notification management
- ✅ `services/role.service.ts` - Role management
- ✅ `services/permission.service.ts` - Permission management
- ✅ `services/user.service.ts` - User management
- ✅ `services/tourImage.service.ts` - Tour image management
- ✅ `services/systemSetting.service.ts` - System settings management
- ✅ `services/activityLog.service.ts` - Activity log management
- ✅ `services/index.ts` - Export tất cả services

### 3. Types
- ✅ `types/index.ts` - Tất cả TypeScript interfaces (25+ types)
  - User, Role, Permission
  - Tour, TourCategory, TourImage, Destination
  - TourSchedule, Booking, BookingParticipant
  - Payment, Review, BlogPost
  - Promotion, Notification
  - SystemSetting, ActivityLog
  - API Response types

### 4. Utils (30+ functions)
- ✅ `utils/format.ts` - Format currency, date, time, relative time
- ✅ `utils/validation.ts` - Validate email, phone, password, required fields
- ✅ `utils/helpers.ts` - Helper functions (truncate, slug, debounce, etc.)
- ✅ `utils/index.ts` - Export tất cả utilities

### 5. Constants
- ✅ `constants/index.ts` - Tất cả hằng số, labels, colors, messages

### 6. Documentation
- ✅ `FRONTEND_STRUCTURE.md` - Hướng dẫn cấu trúc frontend
- ✅ `.env.example` - File môi trường mẫu


## 📝 Cần Tạo Tiếp

### Components
- Header, Footer, Navbar
- TourCard, TourList
- BookingForm
- ReviewCard
- SearchBar
- FilterPanel

### Pages
- HomePage
- ToursPage, TourDetailPage
- BookingPage
- LoginPage, RegisterPage
- ProfilePage
- MyBookingsPage

### Contexts
- AuthContext
- ThemeContext

### Hooks
- useAuth
- useTours
- useBookings

### Utils
- formatCurrency
- formatDate
- validation helpers

## 🔧 Biến Môi Trường

Tạo file `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 📚 API Đã Tích Hợp

- ✅ **Authentication** (login, register, profile, change password)
- ✅ **Tours** (list, detail, search, featured, images)
- ✅ **Destinations** (list, detail, popular)
- ✅ **Categories** (list, detail)
- ✅ **Schedules** (list, detail, by tour)
- ✅ **Bookings** (create, list, my bookings, confirm, cancel, statistics)
- ✅ **Payments** (list, detail, by booking, create, statistics)
- ✅ **Reviews** (list, detail, by tour, my reviews, create, update, delete)
- ✅ **Blog** (list, detail, by slug, published)
- ✅ **Promotions** (list, active, validate)
- ✅ **Notifications** (list, unread count, mark read, mark all read, delete)
- ✅ **Roles** (list, detail, permissions, assign/remove permissions)
- ✅ **Permissions** (list, detail, by module)
- ✅ **Users** (list, detail, create, update, delete, status, role, avatar, statistics)
- ✅ **Tour Images** (by tour, upload, update, delete, reorder)
- ✅ **System Settings** (list, by key, update, bulk update, public settings)
- ✅ **Activity Logs** (list, by user, by module, statistics, cleanup)

**Tổng cộng**: 18 modules API với 80+ endpoints đã được tích hợp đầy đủ!


## 🎨 Tailwind CSS

Đã cấu hình sẵn trong `tailwind.config.js` và `src/index.css`

## 🔐 Authentication Flow

1. User login → `AuthService.login()`
2. Token saved to localStorage
3. Axios interceptor tự động thêm token vào headers
4. Protected routes check `AuthService.isAuthenticated()`
5. Logout → `AuthService.logout()` clear localStorage

## 📱 Responsive Design

Sử dụng Tailwind breakpoints:
- `sm:` - ≥640px
- `md:` - ≥768px
- `lg:` - ≥1024px
- `xl:` - ≥1280px
- `2xl:` - ≥1536px
