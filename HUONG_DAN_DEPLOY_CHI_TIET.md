# 🚀 HƯỚNG DẪN DEPLOY WEBSITE CHI TIẾT

## 📋 Mục Lục
1. [Tổng Quan](#tổng-quan)
2. [Chuẩn Bị](#chuẩn-bị)
3. [Bước 1: Setup Database (Neon)](#bước-1-setup-database-neon)
4. [Bước 2: Deploy Backend (Railway)](#bước-2-deploy-backend-railway)
5. [Bước 3: Deploy Frontend (Vercel)](#bước-3-deploy-frontend-vercel)
6. [Bước 4: Kết Nối & Kiểm Tra](#bước-4-kết-nối--kiểm-tra)
7. [Bước 5: Test Toàn Bộ Hệ Thống](#bước-5-test-toàn-bộ-hệ-thống)
8. [Xử Lý Lỗi Thường Gặp](#xử-lý-lỗi-thường-gặp)
9. [Bảo Trì & Cập Nhật](#bảo-trì--cập-nhật)

---

## Tổng Quan

### Kiến Trúc Hệ Thống
```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Vercel    │─────▶│   Railway   │─────▶│    Neon     │
│  (Frontend) │      │  (Backend)  │      │ (Database)  │
│   React     │      │  Node.js    │      │ PostgreSQL  │
└─────────────┘      └─────────────┘      └─────────────┘
```

### Dịch Vụ Sử Dụng
- **Database**: [Neon](https://neon.tech) - PostgreSQL miễn phí, serverless
- **Backend**: [Railway](https://railway.app) - Deploy Node.js API
- **Frontend**: [Vercel](https://vercel.com) - Deploy React app

### Thời Gian Ước Tính
- ⏱️ **Tổng thời gian**: 25-35 phút
- 📊 Database: 5-7 phút
- 🔧 Backend: 10-12 phút
- 🎨 Frontend: 5-8 phút
- ✅ Test: 5-8 phút

---

## Chuẩn Bị

### ✅ Checklist Trước Khi Bắt Đầu

- [ ] Code đã được push lên GitHub repository
- [ ] Có tài khoản GitHub (để đăng ký các dịch vụ)
- [ ] Đã test ứng dụng ở local và hoạt động tốt
- [ ] Có file `travel_data_full.sql` trong thư mục `backend/database/`
- [ ] Đã đọc file `RAILWAY_ENV_VARIABLES.md` để hiểu các biến môi trường

### 📦 Các File Quan Trọng Cần Kiểm Tra

```bash
travel website/
├── backend/
│   ├── package.json          # ✅ Có script "start": "node server.js"
│   ├── server.js             # ✅ Entry point của backend
│   ├── .env.example          # ✅ Mẫu environment variables
│   └── database/
│       └── travel_data_full.sql  # ✅ Database schema + data
└── frontend/
    ├── package.json          # ✅ Có script "build": "react-scripts build"
    ├── .env.example          # ✅ Mẫu environment variables
    └── src/                  # ✅ Source code React
```

### 🔑 Thông Tin Cần Lưu Lại

Trong quá trình deploy, bạn sẽ nhận được các URL/thông tin quan trọng. Hãy lưu chúng vào đây:

```
📝 THÔNG TIN DEPLOY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DATABASE (Neon)
   - Database URL: _________________________________
   - Host: _________________________________________
   - Database Name: ________________________________
   - Username: _____________________________________
   - Password: _____________________________________

2. BACKEND (Railway)
   - Backend URL: __________________________________
   - API URL: ______________________________________

3. FRONTEND (Vercel)
   - Frontend URL: _________________________________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Bước 1: Setup Database (Neon)

### 🎯 Mục Tiêu
Tạo PostgreSQL database miễn phí và import dữ liệu.

### 📝 Chi Tiết Từng Bước

#### 1.1. Tạo Tài Khoản Neon

1. **Truy cập**: https://neon.tech
2. **Click**: "Sign Up" hoặc "Get Started"
3. **Chọn**: "Continue with GitHub"
4. **Authorize**: Cho phép Neon truy cập GitHub của bạn

#### 1.2. Tạo Project Mới

1. Sau khi đăng nhập, bạn sẽ thấy màn hình "Create a project"
2. **Điền thông tin**:
   - **Project name**: `travel-website`
   - **Database name**: `travel-website-db`
   - **Region**: Chọn **Singapore** (gần Việt Nam nhất, tốc độ nhanh)
   - **PostgreSQL version**: Để mặc định (16)
   
3. **Click**: "Create Project"
4. **Đợi**: 10-15 giây để Neon tạo database

#### 1.3. Lấy Thông Tin Kết Nối

Sau khi tạo xong, bạn sẽ thấy màn hình "Connection Details":

1. **Click vào tab**: "Connection string"
2. **Copy** connection string có dạng:
   ```
   postgresql://neondb_owner:npg_xxxxx@ep-xxxxx.ap-southeast-1.aws.neon.tech/travel-website-db?sslmode=require
   ```

3. **Phân tích connection string** để lấy từng thông tin:
   ```
   postgresql://[username]:[password]@[host]/[database]
   
   Ví dụ:
   postgresql://neondb_owner:npg_i0hvKAuEtW3B@ep-withered-star-a156x8eq-pooler.ap-southeast-1.aws.neon.tech/travel-website-db
   
   → Username: neondb_owner
   → Password: npg_i0hvKAuEtW3B
   → Host: ep-withered-star-a156x8eq-pooler.ap-southeast-1.aws.neon.tech
   → Database: travel-website-db
   → Port: 5432 (mặc định)
   ```

4. **Lưu lại** các thông tin này vào phần "THÔNG TIN DEPLOY" ở trên

#### 1.4. Import Database Schema và Data

> ⚠️ **QUAN TRỌNG**: Bước này BẮT BUỘC phải làm trước khi deploy backend!

1. **Trong Neon Dashboard**, click vào **"SQL Editor"** (menu bên trái)

2. **Mở file SQL**:
   - Trên máy tính, mở file: `d:\Project\travel website\backend\database\travel_data_full.sql`
   - Dùng Notepad hoặc VS Code để mở

3. **Copy toàn bộ nội dung** file SQL (Ctrl+A, Ctrl+C)

4. **Paste vào SQL Editor** của Neon (Ctrl+V)

5. **Click**: "Run" hoặc nhấn **Ctrl+Enter**

6. **Đợi**: 1-2 phút để import hoàn tất

7. **Kiểm tra** import thành công:
   ```sql
   SELECT COUNT(*) FROM tours;
   ```
   - Click "Run"
   - Nếu thấy kết quả (ví dụ: 10, 20, 30 tours) → ✅ **Thành công!**
   - Nếu báo lỗi "relation tours does not exist" → ❌ Import chưa xong, làm lại bước 3-5

#### 1.5. Kiểm Tra Database

Chạy các query sau để đảm bảo database đã có đầy đủ dữ liệu:

```sql
-- Kiểm tra số lượng tours
SELECT COUNT(*) FROM tours;

-- Kiểm tra số lượng users
SELECT COUNT(*) FROM users;

-- Kiểm tra số lượng destinations
SELECT COUNT(*) FROM destinations;

-- Xem danh sách bảng
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
```

**Kết quả mong đợi**:
- ✅ Có ít nhất 10+ tours
- ✅ Có ít nhất 3+ users
- ✅ Có ít nhất 5+ destinations
- ✅ Có khoảng 15-20 bảng

### ✅ Hoàn Thành Bước 1

Bạn đã có:
- ✅ PostgreSQL database trên Neon
- ✅ Database đã được import đầy đủ schema và data
- ✅ Thông tin kết nối database (host, user, password, database name)

---

## Bước 2: Deploy Backend (Railway)

### 🎯 Mục Tiêu
Deploy Node.js API lên Railway và kết nối với Neon database.

### 📝 Chi Tiết Từng Bước

#### 2.1. Tạo Tài Khoản Railway

1. **Truy cập**: https://railway.app
2. **Click**: "Login" hoặc "Start a New Project"
3. **Chọn**: "Login with GitHub"
4. **Authorize**: Cho phép Railway truy cập GitHub

#### 2.2. Tạo Project Mới

1. **Click**: "New Project" (nút tím ở góc trên bên phải)
2. **Chọn**: "Deploy from GitHub repo"
3. **Authorize**: "Configure GitHub App" (nếu lần đầu)
4. **Chọn repository**: `youheyyy/travel-website`
5. **Click**: "Deploy Now"

#### 2.3. Cấu Hình Backend Service

1. Railway sẽ tự động phát hiện code và bắt đầu deploy
2. **Đợi deploy lần đầu** (sẽ fail vì chưa có environment variables - đây là bình thường)
3. **Click vào service** vừa tạo (tên mặc định: "travel-website")

4. **Cấu hình Root Directory**:
   - Click vào tab **"Settings"**
   - Tìm phần **"Root Directory"**
   - Nhập: `backend`
   - Click **"Update"** hoặc nhấn Enter

5. **Cấu hình Start Command** (tùy chọn, Railway tự detect):
   - Vẫn trong tab "Settings"
   - Tìm phần **"Start Command"**
   - Nhập: `npm start`
   - Click **"Update"**

#### 2.4. Thêm Environment Variables

> 🔑 **Đây là bước QUAN TRỌNG nhất!**

1. **Click vào tab**: "Variables"
2. **Click**: "New Variable" hoặc "RAW Editor"
3. **Chọn**: "RAW Editor" để paste tất cả biến cùng lúc

4. **Copy và paste** đoạn sau vào RAW Editor:

```bash
# Database Configuration (Thay thế bằng thông tin từ Neon)
DB_HOST=ep-sparkling-fire-a10qhzze-pooler.ap-southeast-1.aws.neon.tech
DB_PORT=5432
DB_NAME=neondb
DB_USER=neondb_owner
DB_PASSWORD=npg_o1jHOvziPD5f

# Server Configuration
PORT=5000
NODE_ENV=production

# JWT Configuration
JWT_SECRET=17f5809085277101d2bcd8d6633b62d24eb6e4f97f2c3e556c5b0b6d4c8a72dc357fd76c5a5a7f9d11bafd72c1c5034325cc571c43385e5c5305217df9cbf846
JWT_REFRESH_SECRET=08c6c2c1542b5318a40e389f8a0ed8487837a51c6eb6735ace15825e479926ccc4ef1733d94eb068c724878858b40ef8811d0f3002658df6e95a685ea62f32cb
JWT_EXPIRES_IN=7d

# Bcrypt Configuration
BCRYPT_SALT_ROUNDS=10

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=thanhvinhly369@gmail.com
SMTP_PASS=amwe cziu tbwt arwj
APP_NAME=Travel Vietnam

# Frontend URL (Tạm thời, sẽ cập nhật sau)
FRONTEND_URL=*
```

5. **⚠️ QUAN TRỌNG**: Thay thế các giá trị sau bằng thông tin từ Neon của bạn:
   - `DB_HOST`: Host từ Neon connection string
   - `DB_NAME`: Database name từ Neon
   - `DB_USER`: Username từ Neon
   - `DB_PASSWORD`: Password từ Neon

6. **Click**: "Add" hoặc "Save"

#### 2.5. Deploy Backend

1. Sau khi thêm variables, Railway sẽ **tự động redeploy**
2. **Theo dõi logs**:
   - Click vào tab **"Deployments"**
   - Click vào deployment mới nhất
   - Click **"View Logs"**
   
3. **Đợi deploy hoàn tất** (2-3 phút)

4. **Kiểm tra logs** để đảm bảo không có lỗi:
   ```
   ✅ Tìm các dòng sau trong logs:
   ✅ Database connection successful
   📊 PostgreSQL version: 16.x
   🚀 Server running on port 5000
   ```

5. **Nếu thấy lỗi**:
   - ❌ "Database connection failed" → Kiểm tra lại DB credentials
   - ❌ "Port already in use" → Bỏ qua, Railway tự xử lý
   - ❌ "Module not found" → Kiểm tra package.json

#### 2.6. Tạo Public Domain

1. **Quay lại tab "Settings"**
2. **Tìm phần**: "Networking" hoặc "Domains"
3. **Click**: "Generate Domain"
4. Railway sẽ tạo domain có dạng: `https://travel-website-production-xxxx.up.railway.app`

5. **Copy URL này** và lưu vào phần "THÔNG TIN DEPLOY"

6. **Tạo API URL**:
   - Nếu Backend URL là: `https://travel-website-production-xxxx.up.railway.app`
   - Thì API URL là: `https://travel-website-production-xxxx.up.railway.app/api`

#### 2.7. Test Backend API

1. **Mở trình duyệt** và truy cập các URL sau:

   **Test 1: Root endpoint**
   ```
   https://your-backend-url.up.railway.app/
   ```
   Kết quả mong đợi: JSON với thông tin API
   ```json
   {
     "success": true,
     "message": "Travel Website API",
     "version": "1.0.0"
   }
   ```

   **Test 2: Health check**
   ```
   https://your-backend-url.up.railway.app/api/health
   ```
   Kết quả mong đợi:
   ```json
   {
     "status": "OK",
     "database": "Connected"
   }
   ```

   **Test 3: Tours API**
   ```
   https://your-backend-url.up.railway.app/api/tours
   ```
   Kết quả mong đợi: Danh sách tours (JSON array)

   **Test 4: Destinations API**
   ```
   https://your-backend-url.up.railway.app/api/destinations
   ```
   Kết quả mong đợi: Danh sách destinations

2. **Nếu tất cả tests đều pass** → ✅ **Backend đã sẵn sàng!**

### ✅ Hoàn Thành Bước 2

Bạn đã có:
- ✅ Backend API đang chạy trên Railway
- ✅ Backend đã kết nối thành công với Neon database
- ✅ Backend URL và API URL
- ✅ Tất cả endpoints hoạt động tốt

---

## Bước 3: Deploy Frontend (Vercel)

### 🎯 Mục Tiêu
Deploy React app lên Vercel và kết nối với Railway backend.

### 📝 Chi Tiết Từng Bước

#### 3.1. Tạo Tài Khoản Vercel

1. **Truy cập**: https://vercel.com
2. **Click**: "Sign Up" hoặc "Start Deploying"
3. **Chọn**: "Continue with GitHub"
4. **Authorize**: Cho phép Vercel truy cập GitHub

#### 3.2. Import Project

1. **Click**: "Add New..." → "Project"
2. **Tìm repository**: `youheyyy/travel-website`
3. **Click**: "Import"

#### 3.3. Cấu Hình Project

Trong màn hình "Configure Project":

1. **Project Name**: 
   - Để mặc định hoặc đổi thành: `travel-vietnam`
   - Tên này sẽ là subdomain: `travel-vietnam.vercel.app`

2. **Framework Preset**: 
   - Vercel tự detect: "Create React App"
   - Nếu không, chọn "Create React App" từ dropdown

3. **Root Directory**:
   - Click **"Edit"** bên cạnh "Root Directory"
   - Chọn: `frontend`
   - Click **"Continue"**

4. **Build and Output Settings**:
   - **Build Command**: `npm run build` (mặc định)
   - **Output Directory**: `build` (mặc định)
   - **Install Command**: `npm install` (mặc định)

#### 3.4. Thêm Environment Variables

> 🔑 **Quan trọng**: Frontend cần biết Backend URL để gọi API

1. **Trong phần "Environment Variables"**, click **"Add"**

2. **Thêm các biến sau**:

   **Biến 1:**
   - **Name**: `REACT_APP_API_URL`
   - **Value**: `https://your-backend-url.up.railway.app/api`
   - **Environment**: Chọn tất cả (Production, Preview, Development)
   - Click **"Add"**

   **Biến 2:**
   - **Name**: `REACT_APP_BASE_URL`
   - **Value**: `https://your-backend-url.up.railway.app`
   - **Environment**: Chọn tất cả
   - Click **"Add"**

   **Biến 3:**
   - **Name**: `REACT_APP_NAME`
   - **Value**: `Travel Vietnam`
   - **Environment**: Chọn tất cả
   - Click **"Add"**

   **Biến 4:**
   - **Name**: `REACT_APP_MAX_FILE_SIZE`
   - **Value**: `5`
   - **Environment**: Chọn tất cả
   - Click **"Add"**

3. **⚠️ LƯU Ý**: Thay `https://your-backend-url.up.railway.app` bằng URL Railway thực tế của bạn

#### 3.5. Deploy Frontend

1. **Click**: "Deploy"
2. **Đợi**: 3-5 phút để Vercel build và deploy
3. **Theo dõi logs**:
   - Bạn sẽ thấy quá trình:
     - Installing dependencies
     - Building application
     - Deploying to Vercel Edge Network

4. **Khi thấy**: "🎉 Congratulations!" → Deploy thành công!

#### 3.6. Lấy Frontend URL

1. Sau khi deploy xong, bạn sẽ thấy:
   ```
   🎉 Your project is live!
   https://travel-vietnam.vercel.app
   ```

2. **Copy URL này** và lưu vào phần "THÔNG TIN DEPLOY"

3. **Click**: "Visit" để xem website

#### 3.7. Kiểm Tra Frontend

1. **Mở website**: `https://your-frontend.vercel.app`

2. **Kiểm tra các trang**:
   - ✅ Trang chủ hiển thị
   - ✅ Danh sách tours hiển thị (nếu có)
   - ✅ Không có lỗi trong Console (F12)

3. **Mở Console** (F12 → Console tab):
   - ❌ Nếu thấy lỗi CORS → Chuyển sang Bước 4
   - ❌ Nếu thấy "Network Error" → Kiểm tra REACT_APP_API_URL
   - ✅ Nếu không có lỗi → Hoàn hảo!

### ✅ Hoàn Thành Bước 3

Bạn đã có:
- ✅ Frontend đang chạy trên Vercel
- ✅ Frontend URL
- ✅ Environment variables đã được cấu hình

---

## Bước 4: Kết Nối & Kiểm Tra

### 🎯 Mục Tiêu
Kết nối Frontend với Backend và đảm bảo CORS hoạt động đúng.

### 📝 Chi Tiết Từng Bước

#### 4.1. Cập Nhật FRONTEND_URL Trong Backend

> 🔗 Để backend cho phép frontend gọi API (CORS)

1. **Quay lại Railway Dashboard**
2. **Click vào Backend service**
3. **Click tab**: "Variables"
4. **Tìm biến**: `FRONTEND_URL`
5. **Click vào biến** để edit
6. **Thay đổi value**:
   - Từ: `*`
   - Thành: `https://your-frontend.vercel.app` (URL Vercel thực tế)
7. **Click**: "Update" hoặc nhấn Enter
8. **Railway sẽ tự động redeploy** backend (đợi 1-2 phút)

#### 4.2. Kiểm Tra CORS

1. **Mở Frontend**: `https://your-frontend.vercel.app`
2. **Mở Console** (F12)
3. **Reload trang** (Ctrl+R)
4. **Kiểm tra**:
   - ✅ Không có lỗi CORS
   - ✅ API calls thành công
   - ✅ Dữ liệu hiển thị đúng

#### 4.3. Test Kết Nối End-to-End

**Test 1: Xem danh sách tours**
1. Vào trang chủ
2. Kiểm tra danh sách tours có hiển thị
3. Click vào một tour để xem chi tiết

**Test 2: Xem destinations**
1. Vào trang destinations
2. Kiểm tra danh sách điểm đến

**Test 3: Đăng nhập** (nếu có trang login)
1. Vào trang đăng nhập
2. Thử đăng nhập với tài khoản test:
   - Email: `admin@travel.com`
   - Password: `123456`
3. Kiểm tra đăng nhập thành công

**Test 4: Upload ảnh** (nếu có chức năng)
1. Thử upload avatar hoặc ảnh tour
2. Kiểm tra ảnh hiển thị đúng

#### 4.4. Kiểm Tra Logs

**Backend Logs (Railway):**
1. Vào Railway → Backend service → Deployments → View Logs
2. Kiểm tra:
   - ✅ Không có lỗi màu đỏ
   - ✅ Thấy các request từ frontend
   - ✅ Database queries thành công

**Frontend Logs (Vercel):**
1. Vào Vercel → Project → Deployments → Latest → View Function Logs
2. Kiểm tra:
   - ✅ Không có build errors
   - ✅ Không có runtime errors

### ✅ Hoàn Thành Bước 4

Bạn đã có:
- ✅ Frontend và Backend đã kết nối thành công
- ✅ CORS đã được cấu hình đúng
- ✅ Dữ liệu hiển thị từ database lên frontend

---

## Bước 5: Test Toàn Bộ Hệ Thống

### 🎯 Mục Tiêu
Đảm bảo tất cả chức năng hoạt động đúng trên production.

### 📝 Checklist Kiểm Tra

#### 5.1. Test Backend API

Mở Postman hoặc trình duyệt, test các endpoints:

```bash
# 1. Health Check
GET https://your-backend.up.railway.app/api/health

# 2. Get All Tours
GET https://your-backend.up.railway.app/api/tours

# 3. Get Tour By ID
GET https://your-backend.up.railway.app/api/tours/1

# 4. Get Destinations
GET https://your-backend.up.railway.app/api/destinations

# 5. Get Tour Categories
GET https://your-backend.up.railway.app/api/tour-categories

# 6. Login (POST)
POST https://your-backend.up.railway.app/api/auth/login
Body: {
  "email": "admin@travel.com",
  "password": "123456"
}
```

**Kết quả mong đợi**:
- ✅ Tất cả endpoints trả về status 200
- ✅ Dữ liệu đúng format JSON
- ✅ Không có lỗi 500 Internal Server Error

#### 5.2. Test Frontend Features

**Trang Chủ:**
- [ ] Logo và header hiển thị đúng
- [ ] Menu navigation hoạt động
- [ ] Hero section hiển thị
- [ ] Danh sách tours featured hiển thị
- [ ] Footer hiển thị đầy đủ

**Trang Tours:**
- [ ] Danh sách tất cả tours hiển thị
- [ ] Filter theo category hoạt động
- [ ] Search tours hoạt động
- [ ] Pagination hoạt động (nếu có)
- [ ] Click vào tour → chuyển đến trang chi tiết

**Trang Tour Detail:**
- [ ] Thông tin tour hiển thị đầy đủ
- [ ] Ảnh tour hiển thị
- [ ] Lịch trình hiển thị
- [ ] Giá tour hiển thị
- [ ] Nút "Đặt tour" hoạt động

**Trang Destinations:**
- [ ] Danh sách điểm đến hiển thị
- [ ] Ảnh destinations hiển thị
- [ ] Click vào destination → xem tours liên quan

**Authentication:**
- [ ] Trang đăng nhập hoạt động
- [ ] Đăng nhập thành công với tài khoản test
- [ ] Sau đăng nhập, hiển thị tên user
- [ ] Đăng xuất hoạt động
- [ ] Trang đăng ký hoạt động (nếu có)

**User Profile:**
- [ ] Xem thông tin cá nhân
- [ ] Cập nhật thông tin
- [ ] Upload avatar
- [ ] Xem lịch sử booking

**Booking System:**
- [ ] Chọn tour và ngày khởi hành
- [ ] Điền thông tin booking
- [ ] Xác nhận booking
- [ ] Nhận email xác nhận (kiểm tra email)

**Admin Panel** (nếu có):
- [ ] Đăng nhập với tài khoản admin
- [ ] Xem dashboard
- [ ] Quản lý tours (CRUD)
- [ ] Quản lý users
- [ ] Xem bookings

#### 5.3. Test Responsive Design

**Desktop:**
- [ ] Mở trên Chrome, Firefox, Edge
- [ ] Tất cả trang hiển thị đúng
- [ ] Không có lỗi layout

**Tablet:**
- [ ] Mở DevTools (F12) → Toggle device toolbar
- [ ] Chọn iPad/Tablet
- [ ] Kiểm tra responsive

**Mobile:**
- [ ] Chọn iPhone/Android
- [ ] Menu mobile hoạt động
- [ ] Tất cả chức năng hoạt động

#### 5.4. Test Performance

1. **Mở Lighthouse** (Chrome DevTools → Lighthouse tab)
2. **Run audit** cho:
   - Performance
   - Accessibility
   - Best Practices
   - SEO

3. **Mục tiêu**:
   - Performance: > 70
   - Accessibility: > 80
   - Best Practices: > 80
   - SEO: > 80

#### 5.5. Test Security

- [ ] HTTPS hoạt động (có ổ khóa xanh)
- [ ] JWT token được lưu an toàn
- [ ] Không thể truy cập admin routes khi chưa đăng nhập
- [ ] Password không hiển thị trong network requests
- [ ] CORS chỉ cho phép frontend domain

### ✅ Hoàn Thành Bước 5

Bạn đã:
- ✅ Test toàn bộ backend API
- ✅ Test tất cả trang frontend
- ✅ Test responsive trên nhiều devices
- ✅ Test performance và security

---

## Xử Lý Lỗi Thường Gặp

### 🔧 Lỗi Backend

#### Lỗi 1: "Database connection failed"

**Nguyên nhân**: Sai thông tin database hoặc database không accessible

**Giải pháp**:
1. Kiểm tra lại DB credentials trong Railway Variables
2. Đảm bảo Neon database đang chạy
3. Test connection từ Neon SQL Editor
4. Kiểm tra logs Railway để xem lỗi cụ thể

```bash
# Trong Railway Logs, tìm dòng:
❌ Error: connect ECONNREFUSED
❌ Error: password authentication failed

# Nếu thấy → Sửa lại DB_PASSWORD
```

#### Lỗi 2: "Port already in use"

**Nguyên nhân**: Railway tự động assign port

**Giải pháp**:
- Không cần làm gì, Railway tự xử lý
- Đảm bảo code dùng `process.env.PORT`

#### Lỗi 3: "Module not found"

**Nguyên nhân**: Thiếu dependencies trong package.json

**Giải pháp**:
1. Kiểm tra `backend/package.json`
2. Đảm bảo tất cả packages cần thiết đã được list
3. Redeploy từ Railway

#### Lỗi 4: "Cannot find module './src/...'"

**Nguyên nhân**: Root directory không đúng

**Giải pháp**:
1. Railway → Settings → Root Directory = `backend`
2. Redeploy

### 🎨 Lỗi Frontend

#### Lỗi 1: "CORS policy blocked"

**Triệu chứng**:
```
Access to XMLHttpRequest at 'https://backend.railway.app/api/tours' 
from origin 'https://frontend.vercel.app' has been blocked by CORS policy
```

**Giải pháp**:
1. Kiểm tra `FRONTEND_URL` trong Railway Variables
2. Đảm bảo value = `https://your-frontend.vercel.app` (chính xác)
3. Không có trailing slash `/` ở cuối
4. Redeploy backend

#### Lỗi 2: "Network Error" hoặc "Failed to fetch"

**Nguyên nhân**: Sai API URL hoặc backend không chạy

**Giải pháp**:
1. Kiểm tra `REACT_APP_API_URL` trong Vercel
2. Test backend URL trực tiếp trong trình duyệt
3. Kiểm tra backend logs

#### Lỗi 3: "Environment variable not defined"

**Triệu chứng**: `process.env.REACT_APP_API_URL` = undefined

**Giải pháp**:
1. Vercel → Settings → Environment Variables
2. Thêm lại các biến `REACT_APP_*`
3. **Quan trọng**: Redeploy frontend sau khi thêm biến
   - Deployments → Latest → ... → Redeploy

#### Lỗi 4: "Build failed"

**Triệu chứng**: Vercel build error

**Giải pháp**:
1. Kiểm tra logs chi tiết trong Vercel
2. Thường do:
   - TypeScript errors → Fix trong code
   - Missing dependencies → Thêm vào package.json
   - Build command sai → Đảm bảo `npm run build`

#### Lỗi 5: "Images not loading"

**Triệu chứng**: Ảnh từ backend không hiển thị

**Giải pháp**:
1. Kiểm tra URL ảnh trong Network tab (F12)
2. Đảm bảo backend serve static files:
   ```javascript
   app.use('/uploads', express.static('uploads'));
   ```
3. Kiểm tra CORS cho static files
4. Đảm bảo ảnh tồn tại trong `backend/uploads/`

### 🗄️ Lỗi Database

#### Lỗi 1: "relation does not exist"

**Triệu chứng**: `ERROR: relation "tours" does not exist`

**Giải pháp**:
1. Database chưa được import
2. Vào Neon SQL Editor
3. Import lại file `travel_data_full.sql`

#### Lỗi 2: "too many connections"

**Nguyên nhân**: Neon free tier giới hạn connections

**Giải pháp**:
1. Sử dụng connection pooling
2. Đảm bảo code đóng connections sau khi dùng
3. Nâng cấp Neon plan (nếu cần)

### 🔐 Lỗi Authentication

#### Lỗi 1: "Invalid credentials"

**Giải pháp**:
1. Kiểm tra email/password trong database
2. Đảm bảo password đã được hash bằng bcrypt
3. Test với tài khoản mặc định:
   - Email: `admin@travel.com`
   - Password: `123456`

#### Lỗi 2: "Token expired"

**Giải pháp**:
1. Đăng xuất và đăng nhập lại
2. Kiểm tra `JWT_EXPIRES_IN` trong backend
3. Clear localStorage/cookies

### 📧 Lỗi Email

#### Lỗi 1: "Email not sent"

**Giải pháp**:
1. Kiểm tra SMTP credentials
2. Đảm bảo Gmail App Password đúng (không phải password Gmail)
3. Enable "Less secure app access" trong Gmail (nếu cần)
4. Kiểm tra logs backend

---

## Bảo Trì & Cập Nhật

### 🔄 Cập Nhật Code

#### Cập Nhật Backend

1. **Push code lên GitHub**:
   ```bash
   git add .
   git commit -m "Update backend"
   git push origin main
   ```

2. **Railway tự động deploy** (nếu đã bật Auto Deploy)
   - Hoặc: Railway → Deployments → Redeploy

3. **Kiểm tra logs** để đảm bảo deploy thành công

#### Cập Nhật Frontend

1. **Push code lên GitHub**:
   ```bash
   git add .
   git commit -m "Update frontend"
   git push origin main
   ```

2. **Vercel tự động deploy**

3. **Kiểm tra** tại `https://your-frontend.vercel.app`

### 📊 Monitoring

#### Railway Monitoring

1. **Metrics**:
   - Railway → Service → Metrics
   - Xem CPU, Memory, Network usage

2. **Logs**:
   - Railway → Service → Deployments → View Logs
   - Theo dõi errors và warnings

#### Vercel Monitoring

1. **Analytics**:
   - Vercel → Project → Analytics
   - Xem page views, performance

2. **Logs**:
   - Vercel → Project → Deployments → Function Logs

### 💾 Backup Database

#### Backup Neon Database

1. **Vào Neon Dashboard**
2. **Click vào Database** → **Operations** → **Backup**
3. Hoặc export SQL:
   ```sql
   -- Trong SQL Editor, chạy:
   -- Export all data
   ```

4. **Lưu file backup** vào máy local

#### Restore Database

1. **Tạo database mới** trên Neon
2. **Import backup file** vào SQL Editor
3. **Cập nhật DB credentials** trong Railway

### 🔐 Security Best Practices

1. **Thay đổi JWT secrets định kỳ**
2. **Cập nhật dependencies**:
   ```bash
   npm audit
   npm audit fix
   ```
3. **Enable 2FA** cho GitHub, Railway, Vercel
4. **Không commit** file `.env` lên GitHub
5. **Sử dụng environment variables** cho mọi secrets

### 📈 Scaling

#### Khi nào cần scale?

- Website có > 1000 users/day
- Response time > 2 seconds
- Database queries chậm

#### Cách scale:

**Railway**:
- Nâng cấp plan ($5-20/month)
- Tăng resources (CPU, RAM)

**Neon**:
- Nâng cấp plan ($19-69/month)
- Tăng storage và connections

**Vercel**:
- Thường không cần (auto-scale)
- Nâng cấp nếu cần analytics chi tiết

---

## 🎉 Hoàn Thành!

Chúc mừng! Bạn đã deploy thành công website Travel Vietnam!

### 📝 Tóm Tắt

Bạn đã có:
- ✅ Database PostgreSQL trên Neon
- ✅ Backend API trên Railway
- ✅ Frontend React trên Vercel
- ✅ Tất cả kết nối và hoạt động tốt

### 🔗 Links Quan Trọng

```
🌐 Frontend: https://your-frontend.vercel.app
🔧 Backend API: https://your-backend.railway.app/api
📊 Database: Neon Dashboard
```

### 📞 Hỗ Trợ

Nếu gặp vấn đề:
1. Kiểm tra phần "Xử Lý Lỗi Thường Gặp"
2. Xem logs trong Railway/Vercel
3. Liên hệ support của từng platform

### 🚀 Bước Tiếp Theo

- [ ] Thêm custom domain (nếu có)
- [ ] Setup Google Analytics
- [ ] Thêm SEO metadata
- [ ] Tối ưu performance
- [ ] Thêm unit tests
- [ ] Setup CI/CD

---

**Chúc bạn thành công! 🎊**
