# Cấu Hình Environment Variables Trên Render

## 📋 Hướng Dẫn Cấu Hình Backend trên Render

Khi bạn đến bước "Environment Variables" trên Render, hãy thêm các biến sau:

### 1. Database Configuration (Từ PostgreSQL Database của Render)

Sau khi tạo PostgreSQL database trên Render, bạn sẽ thấy thông tin database. Click vào database và copy các thông tin:

```
DB_HOST
```
**Value**: Copy từ "Internal Database URL" → lấy phần hostname
Ví dụ: `dpg-xxxxx-a.singapore-postgres.render.com`

```
DB_PORT
```
**Value**: `5432`

```
DB_NAME
```
**Value**: `travel_db` (hoặc tên database bạn đã tạo)

```
DB_USER
```
**Value**: Copy từ phần "Username" trong database info
Ví dụ: `travel_user`

```
DB_PASSWORD
```
**Value**: Copy từ phần "Password" trong database info
Ví dụ: `xxxxxxxxxxxxxxxxxxxxxxxx`

---

### 2. Server Configuration

```
PORT
```
**Value**: `10000`
(Render yêu cầu dùng port 10000 cho free tier)

```
NODE_ENV
```
**Value**: `production`

---

### 3. JWT Configuration

```
JWT_SECRET
```
**Value**: `17f5809085277101d2bcd8d6633b62d24eb6e4f97f2c3e556c5b0b6d4c8a72dc357fd76c5a5a7f9d11bafd72c1c5034325cc571c43385e5c5305217df9cbf846`

```
JWT_REFRESH_SECRET
```
**Value**: `08c6c2c1542b5318a40e389f8a0ed8487837a51c6eb6735ace15825e479926ccc4ef1733d94eb068c724878858b40ef8811d0f3002658df6e95a685ea62f32cb`

```
JWT_EXPIRES_IN
```
**Value**: `7d`

---

### 4. Bcrypt Configuration

```
BCRYPT_SALT_ROUNDS
```
**Value**: `10`

---

### 5. Email Configuration (Nodemailer)

```
SMTP_HOST
```
**Value**: `smtp.gmail.com`

```
SMTP_PORT
```
**Value**: `587`

```
SMTP_USER
```
**Value**: `thanhvinhly369@gmail.com`

```
SMTP_PASS
```
**Value**: `amwe cziu tbwt arwj`

```
APP_NAME
```
**Value**: `Travel Website`

---

### 6. Frontend URL

```
FRONTEND_URL
```
**Value**: `https://your-frontend-url.vercel.app`

⚠️ **LƯU Ý**: Bạn sẽ cập nhật giá trị này SAU khi deploy frontend lên Vercel và có được URL.
Tạm thời có thể để: `http://localhost:3000` hoặc `*`

---

## 📸 Cách Nhập Trên Render

Dựa vào ảnh bạn gửi, với mỗi biến:

1. **NAME_OF_VARIABLE**: Nhập tên biến (ví dụ: `DB_HOST`)
2. **Value**: Nhập giá trị tương ứng
3. Click nút **"+ Add Environment Variable"** để thêm biến tiếp theo
4. Lặp lại cho tất cả các biến bên trên

---

## ✅ Checklist Đầy Đủ

Copy và paste từng cặp key-value này vào Render:

- [ ] `DB_HOST` = `<Internal Database Hostname>`
- [ ] `DB_PORT` = `5432`
- [ ] `DB_NAME` = `travel_db`
- [ ] `DB_USER` = `<Database Username>`
- [ ] `DB_PASSWORD` = `<Database Password>`
- [ ] `PORT` = `10000`
- [ ] `NODE_ENV` = `production`
- [ ] `JWT_SECRET` = `17f5809085277101d2bcd8d6633b62d24eb6e4f97f2c3e556c5b0b6d4c8a72dc357fd76c5a5a7f9d11bafd72c1c5034325cc571c43385e5c5305217df9cbf846`
- [ ] `JWT_REFRESH_SECRET` = `08c6c2c1542b5318a40e389f8a0ed8487837a51c6eb6735ace15825e479926ccc4ef1733d94eb068c724878858b40ef8811d0f3002658df6e95a685ea62f32cb`
- [ ] `JWT_EXPIRES_IN` = `7d`
- [ ] `BCRYPT_SALT_ROUNDS` = `10`
- [ ] `SMTP_HOST` = `smtp.gmail.com`
- [ ] `SMTP_PORT` = `587`
- [ ] `SMTP_USER` = `thanhvinhly369@gmail.com`
- [ ] `SMTP_PASS` = `amwe cziu tbwt arwj`
- [ ] `APP_NAME` = `Travel Website`
- [ ] `FRONTEND_URL` = `*` (tạm thời, sẽ cập nhật sau)

---

## 🔍 Lấy Thông Tin Database Từ Render

1. Vào Dashboard Render
2. Click vào PostgreSQL database bạn vừa tạo
3. Scroll xuống phần **"Connections"**
4. Bạn sẽ thấy:
   - **Internal Database URL**: `postgres://user:password@hostname:5432/dbname`
   - **External Database URL**: Dùng để connect từ máy local
   
5. Phân tích Internal Database URL:
   ```
   postgres://travel_user:abc123xyz@dpg-xxxxx-a.singapore-postgres.render.com:5432/travel_db
            └─────┬─────┘ └──┬──┘ └──────────────────┬──────────────────────┘ └─┬─┘ └────┬────┘
              DB_USER   DB_PASSWORD          DB_HOST                        DB_PORT  DB_NAME
   ```

---

## 🚀 Sau Khi Cấu Hình Xong

1. Click **"Save Changes"** hoặc **"Deploy"**
2. Render sẽ tự động build và deploy backend
3. Đợi khoảng 3-5 phút
4. Kiểm tra logs để đảm bảo không có lỗi
5. Copy URL backend: `https://your-backend.onrender.com`

---

## ⚠️ Lưu Ý Quan Trọng

1. **SMTP_PASS**: Đây là App Password của Gmail, không phải mật khẩu Gmail thông thường
2. **JWT_SECRET**: Đừng thay đổi nếu đã có user trong database, nếu không họ sẽ bị logout
3. **FRONTEND_URL**: Phải cập nhật sau khi deploy frontend để CORS hoạt động đúng
4. **PORT**: Render free tier yêu cầu dùng port `10000`

---

## 🔄 Cập Nhật FRONTEND_URL Sau

Sau khi deploy frontend lên Vercel và có URL (ví dụ: `https://travel-vietnam.vercel.app`):

1. Quay lại Render Dashboard
2. Click vào Backend service
3. Vào tab **"Environment"**
4. Tìm biến `FRONTEND_URL`
5. Sửa value thành: `https://travel-vietnam.vercel.app`
6. Click **"Save Changes"**
7. Backend sẽ tự động redeploy

---

## 📞 Cần Trợ Giúp?

Nếu gặp lỗi khi deploy, check logs tại:
- Dashboard → Your Service → Logs
- Tìm dòng có chữ "ERROR" màu đỏ
- Copy lỗi và gửi cho tôi để hỗ trợ!
