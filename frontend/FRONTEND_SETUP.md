# Frontend Setup Guide - Travel Website

## Tổng quan

Các file đã được tạo để kết nối frontend với backend API. Dưới đây là hướng dẫn chi tiết về cấu trúc và cách sử dụng.

## Cấu trúc thư mục đã tạo

```
FRONT-END/src/
├── api/                          # API Services
│   ├── axiosConfig.ts           # Cấu hình Axios với interceptors
│   ├── authService.ts           # Authentication API
│   ├── tourService.ts           # Tour API
│   ├── bookingService.ts        # Booking API
│   ├── destinationService.ts   # Destination API
│   ├── reviewService.ts         # Review API
│   ├── promotionService.ts      # Promotion API
│   └── index.ts                 # Export tất cả services
│
├── types/                        # TypeScript Types
│   └── index.ts                 # Tất cả interfaces và types
│
├── constants/                    # Constants
│   └── api.ts                   # API endpoints, status codes, storage keys
│
├── utils/                        # Utility Functions
│   ├── formatters.ts            # Format currency, date, status, etc.
│   └── validators.ts            # Validation functions
│
├── hooks/                        # Custom React Hooks
│   ├── useAuth.ts               # Authentication hook
│   ├── useTours.ts              # Tours hook
│   ├── useBookings.ts           # Bookings hook
│   └── index.ts                 # Export tất cả hooks
│
├── store/                        # Redux Store
│   ├── index.ts                 # Store configuration
│   ├── authSlice.ts             # Auth state management
│   ├── tourSlice.ts             # Tour state management
│   └── bookingSlice.ts          # Booking state management
│
└── components/                   # Reusable Components
    ├── ProtectedRoute.tsx       # Route protection với permissions
    ├── LoadingSpinner.tsx       # Loading indicator
    └── ErrorMessage.tsx         # Error display component
```

## Cài đặt

### 1. Tạo file .env

```bash
cp .env.example .env
```

Cập nhật các giá trị trong file `.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_UPLOAD_URL=http://localhost:5000/uploads
```

### 2. Cài đặt dependencies (nếu cần thêm)

Các package đã có trong package.json:
- axios
- @reduxjs/toolkit
- react-redux
- react-router-dom
- typescript

## Cách sử dụng

### 1. Authentication

#### Sử dụng Hook

```typescript
import { useAuth } from './hooks';

function LoginPage() {
  const { login, isLoading } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    const result = await login({ email, password });
    
    if (result.success) {
      // Redirect to dashboard
      navigate('/dashboard');
    } else {
      // Show error
      alert(result.message);
    }
  };

  return (
    // Your login form
  );
}
```

#### Sử dụng Service trực tiếp

```typescript
import { authService } from './api';

// Login
const response = await authService.login({ email, password });

// Register
const response = await authService.register({
  username: 'johndoe',
  email: 'john@example.com',
  password: 'password123',
  full_name: 'John Doe',
  phone: '0123456789',
});

// Get profile
const profile = await authService.getProfile();

// Update profile
await authService.updateProfile({
  full_name: 'John Doe Updated',
  phone: '0987654321',
});

// Change password
await authService.changePassword({
  current_password: 'oldpass',
  new_password: 'newpass',
});

// Logout
authService.logout();
```

### 2. Tours

#### Sử dụng Hook

```typescript
import { useTours, useTour } from './hooks';

function ToursPage() {
  const { tours, isLoading, error, refetch } = useTours({
    status: 'published',
    category_id: 1,
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div>
      {tours.map(tour => (
        <TourCard key={tour.tour_id} tour={tour} />
      ))}
    </div>
  );
}

function TourDetailPage({ tourId }: { tourId: number }) {
  const { tour, isLoading, error } = useTour(tourId);

  // Render tour details
}
```

#### Sử dụng Service

```typescript
import { tourService } from './api';

// Get all tours
const response = await tourService.getTours({
  status: 'published',
  category_id: 1,
  search: 'Đà Nẵng',
});

// Get tour by ID
const tour = await tourService.getTourById(1);

// Create tour
const newTour = await tourService.createTour({
  tour_code: 'TOUR001',
  title: 'Tour Đà Nẵng 3N2Đ',
  category_id: 1,
  destination_id: 1,
  description: 'Mô tả tour',
  duration_days: 3,
  duration_nights: 2,
  max_participants: 20,
  price_adult: 5000000,
  price_child: 3000000,
});

// Update tour
await tourService.updateTour(1, {
  title: 'Tour Đà Nẵng 3N2Đ - Updated',
  price_adult: 5500000,
});

// Delete tour
await tourService.deleteTour(1);

// Get featured tours
const featured = await tourService.getFeaturedTours(6);

// Search tours
const results = await tourService.searchTours('Đà Nẵng', {
  min_price: 1000000,
  max_price: 10000000,
});
```

### 3. Bookings

#### Sử dụng Hook

```typescript
import { useBookings, useMyBookings } from './hooks';

function BookingsPage() {
  const { bookings, isLoading, error, refetch } = useBookings({
    booking_status: 'confirmed',
  });

  // Render bookings list
}

function MyBookingsPage() {
  const { bookings, isLoading, error } = useMyBookings();

  // Render user's bookings
}
```

#### Sử dụng Service

```typescript
import { bookingService } from './api';

// Create booking
const booking = await bookingService.createBooking({
  schedule_id: 1,
  customer_name: 'Nguyễn Văn A',
  customer_email: 'nguyenvana@example.com',
  customer_phone: '0123456789',
  num_adults: 2,
  num_children: 1,
  total_amount: 15000000,
  participants: [
    {
      full_name: 'Nguyễn Văn A',
      date_of_birth: '1990-01-01',
      passport_number: 'A123456',
      participant_type: 'adult',
    },
  ],
});

// Get my bookings
const myBookings = await bookingService.getMyBookings();

// Cancel booking
await bookingService.cancelBooking(1);

// Confirm booking (admin only)
await bookingService.confirmBooking(1);

// Get booking statistics
const stats = await bookingService.getStatistics({
  from_date: '2024-01-01',
  to_date: '2024-12-31',
});
```

### 4. Protected Routes

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        
        {/* Route with permission check */}
        <Route
          path="/admin/tours"
          element={
            <ProtectedRoute requiredPermission="tour.create">
              <AdminToursPage />
            </ProtectedRoute>
          }
        />
        
        {/* Route with multiple permissions (any) */}
        <Route
          path="/bookings"
          element={
            <ProtectedRoute
              requiredPermissions={['booking.view_all', 'booking.view_own']}
            >
              <BookingsPage />
            </ProtectedRoute>
          }
        />
        
        {/* Route with multiple permissions (all required) */}
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute
              requiredPermissions={['user.manage_roles', 'system.edit_settings']}
              requireAll={true}
            >
              <SettingsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
```

### 5. Redux Store

#### Setup trong App

```typescript
import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      {/* Your app */}
    </Provider>
  );
}
```

#### Sử dụng trong Component

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './store';
import { setTours, setFilters } from './store/tourSlice';

function ToursPage() {
  const dispatch = useDispatch();
  const { tours, filters, isLoading } = useSelector((state: RootState) => state.tour);

  // Update tours
  dispatch(setTours(newTours));

  // Update filters
  dispatch(setFilters({ status: 'published' }));
}
```

### 6. Formatters & Validators

#### Formatters

```typescript
import {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatDuration,
  formatPhoneNumber,
  getStatusText,
  getStatusColor,
} from './utils/formatters';

// Format currency
formatCurrency(5000000); // "5.000.000 ₫"

// Format date
formatDate('2024-01-15'); // "15/01/2024"
formatDateTime('2024-01-15T10:30:00'); // "15/01/2024 10:30"

// Format duration
formatDuration(3, 2); // "3 ngày 2 đêm"

// Format phone
formatPhoneNumber('0123456789'); // "0123 456 789"

// Get status text
getStatusText('confirmed', 'booking'); // "Đã xác nhận"

// Get status color class
getStatusColor('confirmed', 'booking'); // "bg-green-100 text-green-800"
```

#### Validators

```typescript
import {
  isValidEmail,
  isValidPhone,
  isValidPassword,
  isRequired,
  getValidationError,
} from './utils/validators';

// Validate email
isValidEmail('test@example.com'); // true

// Validate phone
isValidPhone('0123456789'); // true

// Validate password
isValidPassword('password123'); // true

// Check required
isRequired(''); // false

// Get error message
getValidationError('Email', 'email'); // "Email không hợp lệ"
```

## API Response Format

Tất cả API responses đều có format:

```typescript
{
  success: boolean;
  message?: string;
  data?: any;
  count?: number;
  errors?: Array<{
    field: string;
    message: string;
    value: any;
  }>;
}
```

## Error Handling

Axios interceptor tự động xử lý:
- 401 Unauthorized: Xóa token và redirect về login
- 403 Forbidden: Log error
- 404 Not Found: Log error
- 500 Server Error: Log error

Sử dụng `handleApiError` để lấy error message:

```typescript
import { handleApiError } from './api';

try {
  await tourService.createTour(data);
} catch (error) {
  const errorMessage = handleApiError(error);
  alert(errorMessage);
}
```

## Permissions

Danh sách permissions có sẵn:

### User Module
- `user.manage_roles` - Quản lý vai trò

### Tour Module
- `tour.view` - Xem tour
- `tour.create` - Tạo tour
- `tour.edit` - Sửa tour
- `tour.delete` - Xóa tour

### Booking Module
- `booking.view_all` - Xem tất cả booking
- `booking.view_own` - Xem booking của mình
- `booking.create` - Tạo booking
- `booking.cancel` - Hủy booking
- `booking.confirm` - Xác nhận booking

### Payment Module
- `payment.process` - Xử lý thanh toán

### Review Module
- `review.view` - Xem đánh giá
- `review.approve` - Duyệt đánh giá

### Content Module
- `content.manage` - Quản lý nội dung

### Promotion Module
- `promotion.view` - Xem khuyến mãi
- `promotion.create` - Tạo khuyến mãi

## Lưu ý

1. **Token Management**: Token được tự động lưu vào localStorage và gửi kèm mọi request
2. **Error Handling**: Tất cả errors đều được xử lý tự động bởi axios interceptor
3. **Type Safety**: Sử dụng TypeScript để đảm bảo type safety
4. **State Management**: Có thể dùng Redux hoặc React hooks tùy preference
5. **Permission Check**: Luôn check permissions trước khi hiển thị UI hoặc gọi API

## Ví dụ hoàn chỉnh

Xem file `FRONT-END/src/pages/Login.tsx` để tham khảo ví dụ hoàn chỉnh về cách sử dụng authentication.

## Support

Nếu có vấn đề, kiểm tra:
1. Backend đang chạy tại `http://localhost:5000`
2. File `.env` đã được cấu hình đúng
3. Token còn hạn (7 ngày)
4. User có đủ permissions
