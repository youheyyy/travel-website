# 🚀 HƯỚNG DẪN DEPLOY NHANH - 6 BƯỚC

## Tổng Quan
- **Database**: Neon (PostgreSQL miễn phí)
- **Backend**: Railway (Node.js + Express)
- **Frontend**: Vercel (React)
- **Thời gian**: 20-30 phút

---

## 📝 BƯỚC 1: Setup Database (5 phút)

### 1. Tạo Database
- Vào: https://neon.tech
- Sign up with GitHub
- Create Project → Name: `travel-website`, Region: **Singapore**
- Copy **Connection String**

### 2. Import Data
- Click **SQL Editor** trong Neon
- Mở file: `backend\database\travel_data_full.sql`
- Copy toàn bộ → Paste vào SQL Editor → Run
- Đợi 1-2 phút

### 3. Kiểm tra
```sql
SELECT COUNT(*) FROM tours;
```
Có kết quả → ✅ Xong!

---

## 🔧 BƯỚC 2: Deploy Backend (10 phút)

### 1. Tạo Project Railway
- Vào: https://railway.app
- Login with GitHub
- New Project → Deploy from GitHub → Chọn `youheyyy/travel-website`

### 2. Cấu hình
- Settings → Root Directory: `backend`
- Settings → Start Command: `npm start`

### 3. Thêm Environment Variables
Variables → New Variable → Thêm:

```
DB_HOST=<từ Neon connection string>
DB_PORT=5432
DB_NAME=travel_db
DB_USER=<từ Neon>
DB_PASSWORD=<từ Neon>
PORT=5000
NODE_ENV=production
JWT_SECRET=17f5809085277101d2bcd8d6633b62d24eb6e4f97f2c3e556c5b0b6d4c8a72dc357fd76c5a5a7f9d11bafd72c1c5034325cc571c43385e5c5305217df9cbf846
JWT_REFRESH_SECRET=08c6c2c1542b5318a40e389f8a0ed8487837a51c6eb6735ace15825e479926ccc4ef1733d94eb068c724878858b40ef8811d0f3002658df6e95a685ea62f32cb
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=thanhvinhly369@gmail.com
SMTP_PASS=amwe cziu tbwt arwj
APP_NAME=Travel Vietnam
FRONTEND_URL=*
```

### 4. Lấy URL
- Settings → Networking → Generate Domain
- Lưu URL: `https://xxx.up.railway.app`

### 5. Test
Mở: `https://xxx.up.railway.app/api/tours`
Thấy danh sách tours → ✅ Xong!

---

## 🎨 BƯỚC 3: Deploy Frontend (5 phút)

### 1. Import Project Vercel
- Vào: https://vercel.com/dashboard
- Add New → Project → Import `youheyyy/travel-website`

### 2. Cấu hình
- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `build`

### 3. Environment Variables
```
REACT_APP_API_URL=https://xxx.up.railway.app/api
REACT_APP_BASE_URL=https://xxx.up.railway.app
REACT_APP_NAME=Travel Vietnam
REACT_APP_MAX_FILE_SIZE=5
```

### 4. Deploy
- Click Deploy → Đợi 3 phút
- Lưu URL: `https://xxx.vercel.app`

---

## 🔗 BƯỚC 4: Kết Nối (2 phút)

### 1. Cập nhật Backend
- Railway → Variables → Sửa `FRONTEND_URL`
- Value: `https://xxx.vercel.app` (URL Vercel)

### 2. Test
- Mở: `https://xxx.vercel.app`
- Kiểm tra tours hiển thị → ✅ Xong!

---

## ✅ BƯỚC 5: Test Hệ Thống

### Test Backend
```
https://xxx.up.railway.app/api/health
https://xxx.up.railway.app/api/tours
https://xxx.up.railway.app/api/destinations
```

### Test Frontend
- Xem danh sách tours ✅
- Xem chi tiết tour ✅
- Đăng nhập (admin@travel.com / 123456) ✅
- Đặt tour ✅

---

## 🎯 BƯỚC 6: Hoàn Thành!

Bạn đã có:
- ✅ Database với đầy đủ dữ liệu
- ✅ Backend API hoạt động
- ✅ Frontend website live
- ✅ URL: `https://xxx.vercel.app`

---

## 🆘 Lỗi Thường Gặp

### 1. Frontend không load tours
→ Check `REACT_APP_API_URL` trong Vercel

### 2. Database connection failed
→ Check DB credentials trong Railway

### 3. CORS error
→ Check `FRONTEND_URL` trong Railway

---

## 📞 Cần Giúp?
Gửi screenshot lỗi cho tôi! 😊
