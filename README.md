# 🌍 Travel Website - Full Stack Application

> Hệ thống quản lý tour du lịch với giao diện hiện đại, responsive và đầy đủ tính năng

## 🎯 Tổng quan

Travel Website là một ứng dụng full-stack hoàn chỉnh cho việc quản lý và đặt tour du lịch, bao gồm:
- 🎨 **Frontend**: React + TypeScript + Tailwind CSS
- ⚙️ **Backend**: Node.js + Express + PostgreSQL
- 🔐 **Authentication**: JWT-based với RBAC (Role-Based Access Control)
- 📱 **Responsive**: Hoạt động tốt trên mọi thiết bị

## ✨ Tính năng chính

### Customer Features
- ✅ Xem danh sách tours
- ✅ Tìm kiếm và filter tours
- ✅ Xem chi tiết tour
- ✅ Đặt tour online
- ✅ Quản lý bookings
- ✅ Đánh giá tours
- ✅ Xem khuyến mãi

### Admin Features
- ✅ Quản lý tours (CRUD)
- ✅ Quản lý bookings
- ✅ Quản lý users và roles
- ✅ Quản lý payments
- ✅ Quản lý reviews
- ✅ Quản lý promotions
- ✅ Thống kê và báo cáo

## 🚀 Quick Start

### Cách nhanh nhất (Khuyến nghị)

```powershell
# Chạy script tự động
.\start-system.ps1
```

Script sẽ tự động:
1. Kiểm tra môi trường (Node.js, npm, PostgreSQL)
2. Cài đặt dependencies
3. Khởi động Backend (http://localhost:5000)
4. Khởi động Frontend (http://localhost:3000)

### Cách thủ công

#### 1. Chuẩn bị Database
```bash
# Tạo database
psql -U postgres
CREATE DATABASE travel_db;
\q

# Import schema
cd database
psql -U postgres -d travel_db -f travel_postgresql.sql
cd ..
```

#### 2. Chạy Backend
```bash
cd backend
npm install
npm start
```

#### 3. Chạy Frontend
```bash
cd FRONT-END
npm install
npm start
```

## 📁 Cấu trúc Project

```
travel-website/
├── backend/                    # Backend API
│   ├── src/
│   │   ├── config/            # Database config
│   │   ├── controllers/       # Route controllers
│   │   ├── middlewares/       # Auth, validation, etc.
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic
│   │   └── utils/             # Helper functions
│   ├── uploads/               # Uploaded files
│   ├── logs/                  # Application logs
│   └── server.js              # Entry point
│
├── FRONT-END/                 # Frontend React App
│   ├── src/
│   │   ├── api/              # API services
│   │   ├── components/       # React components
│   │   │   ├── customer/    # Customer UI components
│   │   │   ├── ErrorMessage.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── constants/        # Constants & configs
│   │   ├── contexts/         # React contexts
│   │   ├── hooks/            # Custom hooks
│   │   ├── layouts/          # Layout components
│   │   ├── pages/            # Page components
│   │   │   ├── customer/    # Customer pages
│   │   │   └── Login.tsx
│   │   ├── store/            # Redux store
│   │   ├── types/            # TypeScript types
│   │   ├── utils/            # Utility functions
│   │   ├── App.tsx           # Main app component
│   │   └── index.tsx         # Entry point
│   └── public/               # Static files
│
├── database/                  # Database files
│   ├── travel_postgresql.sql # Schema & seed data
│   └── README_POSTGRESQL.md
│
├── interface/                 # UI designs
│   └── customer/
│       └── home.tsx          # Original design file
│
├── start-system.ps1          # Auto-start script
├── QUICK_START.md            # Quick start guide
├── COMMANDS.md               # All commands
├── README_CUSTOMER_INTERFACE.md  # Integration details
└── INTEGRATION_SUMMARY.md    # Summary
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19.2.0
- **Language**: TypeScript 4.9.5
- **Routing**: React Router DOM 7.10.1
- **State Management**: Redux Toolkit 2.11.0
- **Styling**: Tailwind CSS 3.4.1
- **Icons**: Lucide React
- **Animations**: AOS
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express 4.18.2
- **Database**: PostgreSQL 12+
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: Bcrypt
- **File Upload**: Multer
- **Email**: Nodemailer
- **Validation**: Express Validator
- **Security**: Helmet, CORS

## 📚 Documentation

### Hướng dẫn sử dụng
- **[QUICK_START.md](QUICK_START.md)** - Bắt đầu nhanh nhất
- **[COMMANDS.md](COMMANDS.md)** - Tất cả lệnh cần thiết
- **[INTEGRATION_SUMMARY.md](INTEGRATION_SUMMARY.md)** - Tổng kết tích hợp

### Frontend Documentation
- **[FRONT-END/RUN_GUIDE.md](FRONT-END/RUN_GUIDE.md)** - Hướng dẫn chi tiết
- **[FRONT-END/FRONTEND_SETUP.md](FRONT-END/FRONTEND_SETUP.md)** - Setup API services
- **[FRONT-END/CREATED_FILES.md](FRONT-END/CREATED_FILES.md)** - Danh sách files
- **[README_CUSTOMER_INTERFACE.md](README_CUSTOMER_INTERFACE.md)** - Chi tiết giao diện

### Backend Documentation
- **[backend/API_DOCUMENTATION.md](backend/API_DOCUMENTATION.md)** - API endpoints
- **[backend/SETUP_GUIDE.md](backend/SETUP_GUIDE.md)** - Backend setup
- **[backend/IMPLEMENTATION_GUIDE.md](backend/IMPLEMENTATION_GUIDE.md)** - Implementation details

### Database Documentation
- **[database/README_POSTGRESQL.md](database/README_POSTGRESQL.md)** - Database guide

## 🎨 Giao diện

### Customer Interface
- ✅ Modern và clean design
- ✅ Responsive (mobile, tablet, desktop)
- ✅ Smooth animations
- ✅ Intuitive navigation
- ✅ Fast loading

### Components
- **Header**: Navigation với mobile menu
- **Hero Section**: Search box với background image
- **Featured Tours**: Grid layout với tour cards
- **CTA Section**: Promotion banner
- **Footer**: Newsletter và quick links

## 🔐 Authentication & Authorization

### Roles
1. **Super Admin** - Full access
2. **Admin** - Manage system
3. **Tour Manager** - Manage tours
4. **Content Manager** - Manage content
5. **Customer Service** - Support customers
6. **Tour Guide** - Guide tours
7. **Customer** - Book tours

### Permissions
- User management
- Tour management
- Booking management
- Payment processing
- Review moderation
- Content management
- Promotion management
- Report viewing

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Tours
- `GET /api/tours` - List tours
- `GET /api/tours/:id` - Get tour
- `POST /api/tours` - Create tour
- `PUT /api/tours/:id` - Update tour
- `DELETE /api/tours/:id` - Delete tour
- `GET /api/tours/featured` - Featured tours

### Bookings
- `GET /api/bookings` - List bookings
- `GET /api/bookings/:id` - Get booking
- `POST /api/bookings` - Create booking
- `POST /api/bookings/:id/confirm` - Confirm booking
- `POST /api/bookings/:id/cancel` - Cancel booking

[Xem đầy đủ API documentation](backend/API_DOCUMENTATION.md)

## 📱 Responsive Breakpoints

| Device  | Width      | Columns |
|---------|-----------|---------|
| Mobile  | < 768px   | 1       |
| Tablet  | 768-1024px| 2       |
| Desktop | > 1024px  | 4       |

## 🔧 Configuration

### Backend (.env)
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=travel_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_UPLOAD_URL=http://localhost:5000/uploads
REACT_APP_NAME=Travel Website
REACT_APP_VERSION=1.0.0
```

## 🧪 Testing

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd FRONT-END
npm test
```

## 📦 Build & Deploy

### Frontend Build
```bash
cd FRONT-END
npm run build
```

Build output: `FRONT-END/build/`

### Backend Production
```bash
cd backend
NODE_ENV=production npm start
```

## 🐛 Troubleshooting

### Port already in use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Database connection error
- Kiểm tra PostgreSQL đang chạy
- Kiểm tra credentials trong `.env`
- Đảm bảo database đã được tạo

### Module not found
```bash
rm -rf node_modules package-lock.json
npm install
```

[Xem thêm troubleshooting](FRONT-END/RUN_GUIDE.md#troubleshooting)

## 🤝 Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Team

- **Backend Developer**: API & Database
- **Frontend Developer**: UI/UX & Integration
- **Designer**: Interface Design

## 📞 Support

Nếu gặp vấn đề:
1. Xem [QUICK_START.md](QUICK_START.md)
2. Xem [COMMANDS.md](COMMANDS.md)
3. Kiểm tra console logs
4. Xem documentation trong từng thư mục

## 🎉 Acknowledgments

- React Team
- Express Team
- PostgreSQL Team
- Tailwind CSS Team
- All open source contributors

---

**Made with ❤️ for Travel Enthusiasts**

🌍 Happy Traveling! ✈️
