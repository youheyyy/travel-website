# API Integration Guide - Frontend

## Tổng quan

Document này mô tả cách tích hợp API từ backend vào frontend React TypeScript.

## Cấu trúc Services

Tất cả các API services được tổ chức trong thư mục `src/services/`:

```
src/services/
├── api.ts                    # Axios instance với interceptors
├── authService.ts            # Authentication & User management
├── tourService.ts            # Tour management
├── destinationService.ts     # Destination management
├── blogService.ts            # Blog/Content management
├── promotionService.ts       # Promotion management
├── bookingService.ts         # Booking management
├── categoryService.ts        # Category management
└── index.ts                  # Export tất cả services
```

## 1. API Configuration (api.ts)

### Base Configuration
```typescript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Features
- **Axios Instance**: Cấu hình sẵn với base URL và headers
- **Request Interceptor**: Tự động thêm JWT token vào headers
- **Response Interceptor**: Xử lý lỗi 401 (unauthorized) và redirect về login

### Usage
```typescript
import api from './services/api';

// API instance sẽ tự động thêm token và xử lý errors
const response = await api.get('/tours');
```

## 2. Authentication Service (authService.ts)

### Methods

#### Register
```typescript
const result = await authService.register({
  username: 'johndoe',
  email: 'john@example.com',
  password: 'password123',
  full_name: 'John Doe',
  phone: '0123456789'
});
```

#### Login
```typescript
const result = await authService.login({
  email: 'john@example.com',
  password: 'password123'
});
// Token và user info tự động được lưu vào localStorage
```

#### Get Profile
```typescript
const profile = await authService.getProfile();
```

#### Update Profile
```typescript
const updated = await authService.updateProfile({
  full_name: 'John Doe Updated',
  phone: '0987654321'
});
```

#### Change Password
```typescript
await authService.changePassword({
  current_password: 'oldpass',
  new_password: 'newpass'
});
```

#### Logout
```typescript
authService.logout(); // Clears token and redirects to login
```

#### Check Authentication
```typescript
const isLoggedIn = authService.isAuthenticated();
const currentUser = authService.getUser();
```

## 3. Tour Service (tourService.ts)

### Methods

#### Get All Tours
```typescript
const tours = await tourService.getAllTours({
  status: 'published',
  category_id: 1,
  destination_id: 2,
  limit: 10
});
```

#### Get Featured Tours
```typescript
const featured = await tourService.getFeaturedTours(8);
```

#### Get Tour by ID
```typescript
const tour = await tourService.getTourById(1);
// Returns tour with images array
```

#### Search Tours
```typescript
const results = await tourService.searchTours({
  q: 'Hà Nội',
  min_price: 1000000,
  max_price: 5000000,
  duration_days: 3
});
```

## 4. Destination Service (destinationService.ts)

### Methods

#### Get All Destinations
```typescript
const destinations = await destinationService.getAllDestinations({
  is_popular: true,
  country: 'Vietnam'
});
```

#### Get Popular Destinations
```typescript
const popular = await destinationService.getPopularDestinations();
```

#### Get Destination by ID
```typescript
const destination = await destinationService.getDestinationById(1);
```

## 5. Blog Service (blogService.ts)

### Methods

#### Get Published Posts
```typescript
const posts = await blogService.getPublishedPosts(10);
```

#### Get Post by ID
```typescript
const post = await blogService.getPostById(1);
```

#### Get Post by Slug
```typescript
const post = await blogService.getPostBySlug('du-lich-ha-long');
```

#### Search Posts
```typescript
const results = await blogService.searchPosts('Hạ Long');
```

#### Increment View Count
```typescript
await blogService.incrementViewCount(1);
```

## 6. Promotion Service (promotionService.ts)

### Methods

#### Get Active Promotions
```typescript
const promotions = await promotionService.getActivePromotions();
```

#### Get Promotion by Code
```typescript
const promo = await promotionService.getPromotionByCode('SUMMER2024');
```

#### Validate Promotion
```typescript
const validation = await promotionService.validatePromotion('SUMMER2024', 5000000);
// Returns discount amount and validity
```

## 7. Booking Service (bookingService.ts)

### Methods

#### Get All Bookings (Own)
```typescript
const bookings = await bookingService.getAllBookings();
```

#### Get Booking by ID
```typescript
const booking = await bookingService.getBookingById(1);
```

#### Create Booking
```typescript
const newBooking = await bookingService.createBooking({
  tour_id: 1,
  departure_date: '2024-07-01',
  num_adults: 2,
  num_children: 1,
  num_infants: 0,
  promotion_code: 'SUMMER2024',
  special_requests: 'Vegetarian meals',
  participants: [
    {
      full_name: 'John Doe',
      date_of_birth: '1990-01-01',
      gender: 'male',
      id_number: '123456789',
      phone: '0123456789',
      email: 'john@example.com',
      participant_type: 'adult'
    }
  ]
});
```

#### Calculate Price
```typescript
const pricing = await bookingService.calculatePrice(1, 2, 1, 0, 'SUMMER2024');
// Returns total_amount, discount_amount, final_amount
```

#### Cancel Booking
```typescript
await bookingService.cancelBooking(1, 'Change of plans');
```

## 8. Category Service (categoryService.ts)

### Methods

#### Get All Categories
```typescript
const categories = await categoryService.getAllCategories();
```

#### Get Category by ID
```typescript
const category = await categoryService.getCategoryById(1);
```

## Usage Examples in Components

### Example 1: Fetch and Display Tours

```typescript
import { useState, useEffect } from 'react';
import { tourService, Tour } from '../services';

export const TourList: React.FC = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true);
        const response = await tourService.getAllTours({ status: 'published' });
        if (response.success) {
          setTours(response.data);
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Error loading tours');
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {tours.map(tour => (
        <div key={tour.tour_id}>{tour.title}</div>
      ))}
    </div>
  );
};
```

### Example 2: Login Form

```typescript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services';

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await authService.login({ email, password });
      if (result.success) {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
      />
      <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
      />
      {error && <div>{error}</div>}
      <button type="submit">Login</button>
    </form>
  );
};
```

### Example 3: Search with Filters

```typescript
import { useState } from 'react';
import { tourService } from '../services';

export const TourSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await tourService.searchTours({ q: query });
      if (response.success) {
        setResults(response.data);
      }
    } catch (err) {
      console.error('Search failed:', err);
    }
  };

  return (
    <div>
      <input 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
      />
      <button onClick={handleSearch}>Search</button>
      {/* Display results */}
    </div>
  );
};
```

## Error Handling

Tất cả services đều throw errors khi request thất bại. Bạn nên wrap API calls trong try-catch:

```typescript
try {
  const result = await tourService.getTourById(1);
  // Handle success
} catch (error: any) {
  // Handle error
  const message = error.response?.data?.message || 'An error occurred';
  console.error(message);
}
```

## Response Format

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

## Authentication Flow

1. User đăng nhập qua `authService.login()`
2. Token được lưu vào localStorage
3. Mọi request sau đó tự động include token trong header
4. Nếu token expired (401), user tự động được redirect về login
5. User logout qua `authService.logout()`

## Protected Routes

Để protect routes, check authentication status:

```typescript
import { Navigate } from 'react-router-dom';
import { authService } from '../services';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
};
```

## Current Integration Status

### ✅ Completed
- [x] API configuration với interceptors
- [x] Authentication service
- [x] Tour service
- [x] Destination service
- [x] Blog service
- [x] Promotion service
- [x] Booking service
- [x] Category service
- [x] Home page - FeaturedTours component
- [x] Home page - HeroSection search functionality
- [x] Home page - CTASection with promotions
- [x] TourCard navigation

### 🔄 In Progress
- [ ] Tours page - List with filters
- [ ] TourDetail page - Full tour information
- [ ] Blog page - List and detail
- [ ] Profile page - User information and bookings
- [ ] Booking page - Create booking flow
- [ ] Promotions page - List active promotions

### 📋 Next Steps
1. Update Tours page để fetch và display tours với filters
2. Update TourDetail page để fetch tour details
3. Update Blog page để fetch blog posts
4. Update Profile page để fetch user bookings
5. Update Booking page để create bookings
6. Thêm loading states và error handling cho tất cả pages
7. Implement authentication flow (Login/Register pages)
8. Add protected routes cho authenticated pages
9. Test integration với backend đang chạy

## Testing

Để test API integration:

1. Start backend server:
```bash
cd backend
npm start
```

2. Start frontend:
```bash
cd FRONT-END
npm start
```

3. Check console logs để xem API calls và responses
4. Use browser DevTools Network tab để debug requests

## Notes

- Backend API base URL: `http://localhost:5000/api`
- Token được lưu trong localStorage với key `token`
- User info được lưu trong localStorage với key `user`
- Tất cả dates nên được format theo ISO 8601
- Prices được lưu dưới dạng số (VND)
- Images URLs có thể là relative hoặc absolute paths
