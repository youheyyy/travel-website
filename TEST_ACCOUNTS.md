# 🔐 TEST ACCOUNTS - TRAVEL WEBSITE

## ✅ Đã tạo thành công 7 tài khoản test

Tất cả tài khoản sử dụng mật khẩu: **Test@123**

---

## 📋 Danh sách tài khoản

### 1. 👨‍💼 Administrator (Quản trị viên)
- **Email**: `admin@travel.com`
- **Password**: `Test@123`
- **Role**: Administrator (Full access)
- **Username**: `admin`

### 2. 🗺️ Tour Manager (Quản lý Tour)
- **Email**: `tourmanager@travel.com`
- **Password**: `Test@123`
- **Role**: Tour Manager
- **Username**: `tourmanager`

### 3. 💬 Customer Service (Chăm sóc khách hàng)
- **Email**: `cs@travel.com`
- **Password**: `Test@123`
- **Role**: Customer Service
- **Username**: `customerservice`

### 4. 📝 Content Manager (Quản lý nội dung)
- **Email**: `content@travel.com`
- **Password**: `Test@123`
- **Role**: Content Manager
- **Username**: `contentmanager`

### 5. 💰 Accountant (Kế toán)
- **Email**: `accountant@travel.com`
- **Password**: `Test@123`
- **Role**: Accountant
- **Username**: `accountant`

### 6. 🎯 Tour Guide (Hướng dẫn viên)
- **Email**: `guide@travel.com`
- **Password**: `Test@123`
- **Role**: Tour Guide
- **Username**: `tourguide`

### 7. 👤 Customer (Khách hàng)
- **Email**: `customer@travel.com`
- **Password**: `Test@123`
- **Role**: Customer
- **Username**: `customer`

---

## 🚀 Cách sử dụng

1. Truy cập: `http://localhost:3000/login`
2. Nhập **Email** và **Password** từ danh sách trên
3. Click "Đăng nhập"

### Ví dụ đăng nhập Admin:
```
Email: admin@travel.com
Password: Test@123
```

---

## 📊 Thông tin bổ sung

- ✅ Tất cả tài khoản đã được verify email
- ✅ Tất cả tài khoản đang ở trạng thái `active`
- ✅ Password đã được hash bằng bcrypt (salt rounds: 10)
- ✅ Mỗi tài khoản có quyền khác nhau tương ứng với role

---

## 🔧 Troubleshooting

### Không đăng nhập được?
1. Kiểm tra backend đang chạy: `http://localhost:5000`
2. Kiểm tra database connection
3. Xem console log để debug

### Quên mật khẩu?
Tất cả tài khoản test đều dùng: **Test@123**

### Cần reset tài khoản?
Chạy lại script: `database/insert_test_accounts_final.sql`

---

## 📝 Notes

- File SQL: `database/insert_test_accounts_final.sql`
- Script generate password: `backend/generate_test_passwords.js`
- Hướng dẫn chi tiết: `database/TEST_ACCOUNTS_README.md`
