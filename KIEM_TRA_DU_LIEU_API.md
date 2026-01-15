# ✅ HƯỚNG DẪN KIỂM TRA DỮ LIỆU API

## 📋 Mục Đích
Đảm bảo database đã được import đầy đủ và tất cả API endpoints trả về dữ liệu chính xác.

---

## 🔍 BƯỚC 1: Kiểm Tra Database Trên Neon

### 1.1. Truy Cập SQL Editor

1. Đăng nhập vào [Neon Dashboard](https://console.neon.tech)
2. Click vào project `neondb` (hoặc tên project tương ứng)
3. Click **"SQL Editor"** ở menu bên trái

### 1.2. Chạy Các Query Kiểm Tra

Copy và paste từng query sau vào SQL Editor, sau đó click **"Run"**:

#### ✅ Kiểm Tra Số Lượng Bản Ghi

```sql
-- 1. Kiểm tra Users (Phải có ít nhất 15 users)
SELECT COUNT(*) as total_users FROM users;
-- Kết quả mong đợi: 15

-- 2. Kiểm tra Destinations (Phải có 12 destinations)
SELECT COUNT(*) as total_destinations FROM destinations;
-- Kết quả mong đợi: 12

-- 3. Kiểm tra Tour Categories (Phải có 8 categories)
SELECT COUNT(*) as total_categories FROM tour_categories;
-- Kết quả mong đợi: 8

-- 4. Kiểm tra Tours (Phải có 13 tours)
SELECT COUNT(*) as total_tours FROM tours;
-- Kết quả mong đợi: 13

-- 5. Kiểm tra Roles (Phải có 7 roles)
SELECT COUNT(*) as total_roles FROM roles;
-- Kết quả mong đợi: 7

-- 6. Kiểm tra Permissions
SELECT COUNT(*) as total_permissions FROM permissions;
-- Kết quả mong đợi: > 30
```

#### ✅ Kiểm Tra Dữ Liệu Chi Tiết

```sql
-- 1. Xem danh sách Users
SELECT user_id, username, email, full_name, role_id, status 
FROM users 
ORDER BY user_id 
LIMIT 10;

-- 2. Xem danh sách Destinations
SELECT destination_id, name, country, city, is_popular 
FROM destinations 
ORDER BY destination_id;

-- 3. Xem danh sách Tour Categories
SELECT category_id, category_name, description 
FROM tour_categories 
ORDER BY category_id;

-- 4. Xem danh sách Tours với đầy đủ thông tin
SELECT 
    tour_id,
    tour_code,
    title,
    price_adult,
    duration_days,
    status,
    category_id,
    destination_id
FROM tours 
ORDER BY tour_id;

-- 5. Kiểm tra Tours có đầy đủ thông tin
SELECT 
    tour_id,
    tour_code,
    title,
    CASE 
        WHEN featured_image IS NULL THEN '❌ Thiếu ảnh'
        WHEN featured_image = '' THEN '❌ Ảnh rỗng'
        ELSE '✅ Có ảnh'
    END as image_status,
    CASE 
        WHEN description IS NULL THEN '❌ Thiếu mô tả'
        WHEN LENGTH(description) < 50 THEN '⚠️ Mô tả ngắn'
        ELSE '✅ Có mô tả'
    END as description_status
FROM tours;
```

#### ✅ Kiểm Tra Quan Hệ Giữa Các Bảng

```sql
-- 1. Kiểm tra Tours có liên kết với Categories
SELECT 
    t.tour_id,
    t.title,
    tc.category_name
FROM tours t
LEFT JOIN tour_categories tc ON t.category_id = tc.category_id
LIMIT 10;

-- 2. Kiểm tra Tours có liên kết với Destinations
SELECT 
    t.tour_id,
    t.title,
    d.name as destination_name,
    d.country
FROM tours t
LEFT JOIN destinations d ON t.destination_id = d.destination_id
LIMIT 10;

-- 3. Kiểm tra Users có Roles
SELECT 
    u.user_id,
    u.username,
    u.email,
    r.role_name
FROM users u
LEFT JOIN roles r ON u.role_id = r.role_id
LIMIT 10;
```

### 1.3. Kết Quả Mong Đợi

Nếu tất cả queries trên chạy thành công và trả về dữ liệu → ✅ **Database đã sẵn sàng!**

Nếu có bất kỳ query nào trả về 0 hoặc lỗi → ❌ **Cần import lại database**

---

## 🌐 BƯỚC 2: Kiểm Tra API Endpoints

### 2.1. Lấy Backend URL

Từ Railway Dashboard:
- Vào Backend service → Settings → Domains
- Copy URL: `https://your-backend.up.railway.app`

### 2.2. Test Các API Endpoints

Mở trình duyệt hoặc Postman, test các endpoints sau:

#### ✅ API Health & Info

```bash
# 1. Root endpoint - Thông tin API
GET https://your-backend.up.railway.app/

# Kết quả mong đợi:
{
  "success": true,
  "message": "Travel Website API",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

```bash
# 2. Health check - Kiểm tra kết nối database
GET https://your-backend.up.railway.app/api/health

# Kết quả mong đợi:
{
  "status": "OK",
  "database": "Connected",
  "timestamp": "2024-..."
}
```

#### ✅ API Tours

```bash
# 1. Lấy tất cả tours
GET https://your-backend.up.railway.app/api/tours

# Kết quả mong đợi: Array với 13 tours
[
  {
    "tour_id": 1,
    "tour_code": "VN-HL-001",
    "title": "Khám phá Vịnh Hạ Long - Bái Đính - Tràng An 3N2Đ",
    "price_adult": "4500000.00",
    "duration_days": 3,
    "featured_image": "https://...",
    "status": "published",
    ...
  },
  ...
]
```

```bash
# 2. Lấy tour theo ID
GET https://your-backend.up.railway.app/api/tours/1

# Kết quả mong đợi: Object với thông tin chi tiết tour
{
  "tour_id": 1,
  "tour_code": "VN-HL-001",
  "title": "Khám phá Vịnh Hạ Long - Bái Đính - Tràng An 3N2Đ",
  "description": "Trải nghiệm vẻ đẹp...",
  "price_adult": "4500000.00",
  "price_child": "3500000.00",
  "duration_days": 3,
  "duration_nights": 2,
  "max_participants": 25,
  "featured_image": "https://...",
  "category": {
    "category_id": 1,
    "category_name": "Du lịch biển đảo"
  },
  "destination": {
    "destination_id": 1,
    "name": "Vịnh Hạ Long",
    "country": "Việt Nam"
  }
}
```

```bash
# 3. Lấy tours theo category
GET https://your-backend.up.railway.app/api/tours?category_id=1

# Kết quả mong đợi: Array với tours thuộc category "Du lịch biển đảo"
```

```bash
# 4. Search tours
GET https://your-backend.up.railway.app/api/tours?search=Hạ Long

# Kết quả mong đợi: Array với tours có từ khóa "Hạ Long"
```

#### ✅ API Destinations

```bash
# 1. Lấy tất cả destinations
GET https://your-backend.up.railway.app/api/destinations

# Kết quả mong đợi: Array với 12 destinations
[
  {
    "destination_id": 1,
    "name": "Vịnh Hạ Long",
    "country": "Việt Nam",
    "city": "Quảng Ninh",
    "description": "Di sản thiên nhiên thế giới...",
    "image_url": "https://...",
    "is_popular": true
  },
  ...
]
```

```bash
# 2. Lấy destination theo ID
GET https://your-backend.up.railway.app/api/destinations/1

# Kết quả mong đợi: Object với thông tin chi tiết destination
```

```bash
# 3. Lấy popular destinations
GET https://your-backend.up.railway.app/api/destinations?popular=true

# Kết quả mong đợi: Array với destinations có is_popular = true
```

#### ✅ API Tour Categories

```bash
# 1. Lấy tất cả categories
GET https://your-backend.up.railway.app/api/tour-categories

# Kết quả mong đợi: Array với 8 categories
[
  {
    "category_id": 1,
    "category_name": "Du lịch biển đảo",
    "description": "Các tour du lịch khám phá biển...",
    "icon_url": "https://..."
  },
  ...
]
```

#### ✅ API Authentication

```bash
# 1. Login với tài khoản admin
POST https://your-backend.up.railway.app/api/auth/login
Content-Type: application/json

{
  "email": "admin@travelweb.com",
  "password": "password"
}

# Kết quả mong đợi:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "user_id": 1,
      "username": "admin",
      "email": "admin@travelweb.com",
      "full_name": "Nguyễn Văn Admin",
      "role": "Admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "..."
  }
}
```

```bash
# 2. Login với tài khoản customer
POST https://your-backend.up.railway.app/api/auth/login
Content-Type: application/json

{
  "email": "customer1@gmail.com",
  "password": "password"
}
```

#### ✅ API Users

```bash
# 1. Lấy danh sách users (Cần token admin)
GET https://your-backend.up.railway.app/api/users
Authorization: Bearer YOUR_TOKEN_HERE

# Kết quả mong đợi: Array với 15 users
```

#### ✅ API Roles

```bash
# 1. Lấy tất cả roles
GET https://your-backend.up.railway.app/api/roles

# Kết quả mong đợi: Array với 7 roles
[
  {
    "role_id": 1,
    "role_name": "Admin",
    "description": "Quản trị viên hệ thống"
  },
  {
    "role_id": 2,
    "role_name": "Manager",
    "description": "Quản lý"
  },
  ...
]
```

### 2.3. Checklist Kiểm Tra API

- [ ] ✅ Root endpoint (`/`) trả về thông tin API
- [ ] ✅ Health check (`/api/health`) trả về "Connected"
- [ ] ✅ `/api/tours` trả về 13 tours
- [ ] ✅ `/api/tours/1` trả về chi tiết tour với đầy đủ thông tin
- [ ] ✅ `/api/destinations` trả về 12 destinations
- [ ] ✅ `/api/tour-categories` trả về 8 categories
- [ ] ✅ `/api/roles` trả về 7 roles
- [ ] ✅ `/api/auth/login` với admin account hoạt động
- [ ] ✅ Tất cả tours có `featured_image` không null
- [ ] ✅ Tất cả tours có `description` đầy đủ
- [ ] ✅ Tất cả tours có liên kết với category và destination

---

## 🎨 BƯỚC 3: Kiểm Tra Frontend Hiển Thị Dữ Liệu

### 3.1. Mở Frontend

Truy cập: `https://your-frontend.vercel.app`

### 3.2. Kiểm Tra Các Trang

#### ✅ Trang Chủ

- [ ] Hiển thị danh sách tours featured
- [ ] Mỗi tour card hiển thị:
  - [ ] Ảnh tour
  - [ ] Tiêu đề tour
  - [ ] Giá tour
  - [ ] Số ngày
  - [ ] Nút "Xem chi tiết"

#### ✅ Trang Tours

- [ ] Hiển thị tất cả 13 tours
- [ ] Filter theo category hoạt động
- [ ] Search tours hoạt động
- [ ] Click vào tour → chuyển đến trang chi tiết

#### ✅ Trang Tour Detail

Chọn một tour bất kỳ, kiểm tra:
- [ ] Tiêu đề tour hiển thị
- [ ] Ảnh tour hiển thị (không bị broken)
- [ ] Mô tả tour hiển thị đầy đủ
- [ ] Thông tin giá cả:
  - [ ] Giá người lớn
  - [ ] Giá trẻ em
  - [ ] Giá em bé
- [ ] Thông tin thời gian:
  - [ ] Số ngày
  - [ ] Số đêm
- [ ] Thông tin số lượng:
  - [ ] Số người tối đa
  - [ ] Số người tối thiểu
- [ ] Category hiển thị
- [ ] Destination hiển thị
- [ ] Nút "Đặt tour" hiển thị

#### ✅ Trang Destinations

- [ ] Hiển thị tất cả 12 destinations
- [ ] Mỗi destination card hiển thị:
  - [ ] Ảnh destination
  - [ ] Tên destination
  - [ ] Quốc gia
  - [ ] Thành phố
  - [ ] Mô tả ngắn

#### ✅ Trang Login

- [ ] Form đăng nhập hiển thị
- [ ] Đăng nhập với `admin@travelweb.com` / `password`
- [ ] Sau đăng nhập, hiển thị tên user
- [ ] Redirect đến dashboard (nếu có)

### 3.3. Kiểm Tra Console

Mở DevTools (F12) → Console tab:

- [ ] ✅ Không có lỗi màu đỏ
- [ ] ✅ Không có CORS errors
- [ ] ✅ Không có "Network Error"
- [ ] ✅ Tất cả API calls thành công (status 200)

### 3.4. Kiểm Tra Network

Mở DevTools (F12) → Network tab → Reload trang:

- [ ] ✅ Request đến `/api/tours` → Status 200
- [ ] ✅ Response có 13 tours
- [ ] ✅ Request đến `/api/destinations` → Status 200
- [ ] ✅ Response có 12 destinations
- [ ] ✅ Request đến `/api/tour-categories` → Status 200
- [ ] ✅ Response có 8 categories

---

## 🔧 XỬ LÝ KHI THIẾU DỮ LIỆU

### ❌ Nếu API Trả Về Mảng Rỗng []

**Nguyên nhân**: Database chưa được import hoặc import không đầy đủ

**Giải pháp**:

1. **Kiểm tra lại database trên Neon**:
   ```sql
   SELECT COUNT(*) FROM tours;
   ```
   - Nếu = 0 → Database chưa có dữ liệu

2. **Import lại database**:
   - Vào Neon → SQL Editor
   - Mở file `backend/database/travel_data_full.sql`
   - Copy toàn bộ nội dung
   - Paste vào SQL Editor
   - Click "Run"
   - Đợi 1-2 phút

3. **Kiểm tra lại**:
   ```sql
   SELECT COUNT(*) FROM tours;
   ```
   - Phải thấy kết quả > 0

4. **Test API lại**:
   ```
   GET https://your-backend.up.railway.app/api/tours
   ```
   - Phải thấy danh sách tours

### ❌ Nếu API Trả Về Lỗi 500

**Nguyên nhân**: Backend không kết nối được database

**Giải pháp**:

1. **Kiểm tra logs Railway**:
   - Railway → Backend service → Deployments → View Logs
   - Tìm dòng lỗi màu đỏ

2. **Kiểm tra DB credentials**:
   - Railway → Variables
   - Đảm bảo `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` đúng

3. **Redeploy backend**:
   - Railway → Deployments → Redeploy

### ❌ Nếu Frontend Không Hiển Thị Dữ Liệu

**Nguyên nhân**: CORS hoặc API URL sai

**Giải pháp**:

1. **Kiểm tra Console (F12)**:
   - Nếu thấy CORS error → Cập nhật `FRONTEND_URL` trong Railway
   - Nếu thấy "Network Error" → Kiểm tra `REACT_APP_API_URL` trong Vercel

2. **Kiểm tra API URL**:
   - Vercel → Settings → Environment Variables
   - `REACT_APP_API_URL` phải = `https://your-backend.up.railway.app/api`

3. **Redeploy frontend**:
   - Vercel → Deployments → Redeploy

---

## 📊 BẢNG TỔNG HỢP DỮ LIỆU

| Bảng | Số Lượng | Kiểm Tra |
|------|----------|----------|
| **users** | 15 | `SELECT COUNT(*) FROM users;` |
| **roles** | 7 | `SELECT COUNT(*) FROM roles;` |
| **permissions** | ~40 | `SELECT COUNT(*) FROM permissions;` |
| **destinations** | 12 | `SELECT COUNT(*) FROM destinations;` |
| **tour_categories** | 8 | `SELECT COUNT(*) FROM tour_categories;` |
| **tours** | 13 | `SELECT COUNT(*) FROM tours;` |

### Danh Sách 13 Tours

1. VN-HL-001 - Khám phá Vịnh Hạ Long - Bái Đính - Tràng An 3N2Đ
2. VN-HAN-001 - Tour Hội An - Bà Nà - Huế 4N3Đ
3. VN-NT-001 - Nha Trang - Vịnh Ninh Vân 3N2Đ
4. VN-DL-001 - Đà Lạt Lãng Mạn 3N2Đ
5. VN-PQ-001 - Phú Quốc - Đảo Ngọc 4N3Đ
6. VN-SP-001 - Sapa - Fansipan - Bản Cát Cát 3N2Đ
7. TH-BK-001 - Bangkok - Pattaya 5N4Đ
8. TH-PK-001 - Phuket - Krabi - Đảo Phi Phi 6N5Đ
9. SG-001 - Singapore Hiện Đại 4N3Đ
10. ID-BL-001 - Bali - Thiên Đường Nhiệt Đới 5N4Đ
11. JP-TK-001 - Tokyo - Phú Sĩ - Osaka 7N6Đ
12. KR-SE-001 - Seoul - Nami - Everland 5N4Đ

### Tài Khoản Test

| Email | Password | Role | Mục đích |
|-------|----------|------|----------|
| admin@travelweb.com | password | Admin | Test admin panel |
| manager1@travelweb.com | password | Manager | Test quản lý |
| customer1@gmail.com | password | Customer | Test đặt tour |

---

## ✅ HOÀN THÀNH

Sau khi hoàn thành tất cả các bước kiểm tra trên, bạn đã đảm bảo:

- ✅ Database có đầy đủ dữ liệu
- ✅ Tất cả API endpoints hoạt động tốt
- ✅ Frontend hiển thị dữ liệu chính xác
- ✅ Không có lỗi CORS hoặc Network
- ✅ Hệ thống sẵn sàng sử dụng

---

## 📞 Hỗ Trợ

Nếu vẫn gặp vấn đề:

1. Kiểm tra lại từng bước trong file `HUONG_DAN_DEPLOY_CHI_TIET.md`
2. Xem logs chi tiết trong Railway và Vercel
3. Chạy lại các query kiểm tra database
4. Liên hệ support nếu cần

**Chúc bạn thành công! 🎉**
