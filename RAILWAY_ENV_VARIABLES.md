# Environment Variables Cho Railway Backend

## Database Configuration (Từ Neon PostgreSQL)

```
DB_HOST=ep-sparkling-fire-a10qhzze-pooler.ap-southeast-1.aws.neon.tech
```

```
DB_PORT=5432
```

```
DB_NAME=neondb
```

```
DB_USER=neondb_owner
```

```
DB_PASSWORD=npg_o1jHOvziPD5f
```

## Server Configuration

```
PORT=5000
```

```
NODE_ENV=production
```

## JWT Configuration

```
JWT_SECRET=17f5809085277101d2bcd8d6633b62d24eb6e4f97f2c3e556c5b0b6d4c8a72dc357fd76c5a5a7f9d11bafd72c1c5034325cc571c43385e5c5305217df9cbf846
```

```
JWT_REFRESH_SECRET=08c6c2c1542b5318a40e389f8a0ed8487837a51c6eb6735ace15825e479926ccc4ef1733d94eb068c724878858b40ef8811d0f3002658df6e95a685ea62f32cb
```

```
JWT_EXPIRES_IN=7d
```

## Bcrypt Configuration

```
BCRYPT_SALT_ROUNDS=10
```

## Email Configuration

```
SMTP_HOST=smtp.gmail.com
```

```
SMTP_PORT=587
```

```
SMTP_USER=thanhvinhly369@gmail.com
```

```
SMTP_PASS=amwe cziu tbwt arwj
```

```
APP_NAME=Travel Vietnam
```

## Frontend URL (Cập nhật sau)

```
FRONTEND_URL=*
```

---

## 📋 Tổng Cộng: 17 Biến

Sử dụng các biến này khi cấu hình Railway ở Bước 2.

---

## ⏭️ Bước Tiếp Theo

### 1. Import Database (QUAN TRỌNG!)

Trước khi deploy backend, bạn PHẢI import database schema và data:

1. Vào Neon Dashboard
2. Click **"SQL Editor"** (menu bên trái)
3. Mở file: `d:\Project\travel website\backend\database\travel_data_full.sql`
4. Copy toàn bộ nội dung
5. Paste vào SQL Editor
6. Click **"Run"** hoặc Ctrl+Enter
7. Đợi 1-2 phút

### 2. Kiểm Tra Database

Sau khi import xong, chạy query này để kiểm tra:

```sql
SELECT COUNT(*) FROM tours;
```

Nếu có kết quả (ví dụ: 10, 20 tours) → ✅ Database sẵn sàng!

### 3. Deploy Backend Lên Railway

Sau khi database có dữ liệu, tiếp tục deploy backend theo hướng dẫn ở `QUICK_DEPLOY.md` - Bước 2.
