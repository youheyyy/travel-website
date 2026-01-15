# Hướng dẫn Upload và Hiển thị Ảnh

## Vấn đề hiện tại

Database đang lưu URL ảnh từ Unsplash (external) thay vì đường dẫn local:
```sql
featured_image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b'
```

## Giải pháp

### 1. Cấu hình đã có sẵn

**Backend (server.js):**
```javascript
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
```
- URL: `http://localhost:5000/uploads/tours/image.jpg`

**Frontend (.env):**
```
REACT_APP_UPLOAD_URL=http://localhost:5000/uploads
```

**Utils (imageHelpers.ts):**
- Tự động xử lý đường dẫn `/uploads/` 
- Hiển thị ảnh mặc định nếu không có ảnh

### 2. Cách Upload Ảnh đúng

**Khi tạo/update tour, lưu đường dẫn như sau:**
```javascript
featured_image: '/uploads/tours/tour-1234567890.jpg'
// HOẶC
featured_image: 'uploads/tours/tour-1234567890.jpg'
```

**Không nên:**
```javascript
featured_image: 'https://images.unsplash.com/...' // External URL
featured_image: 'C:\\uploads\\tours\\...' // Absolute path
```

### 3. Cập nhật Database hiện tại

**Option 1: Giữ nguyên URL external (tạm thời)**
- Frontend đã xử lý được cả external URL và local path
- Ảnh sẽ load từ Unsplash

**Option 2: Upload ảnh mới và cập nhật database**
```sql
-- Cập nhật featured_image cho tour
UPDATE tours 
SET featured_image = '/uploads/tours/halong-bay.jpg' 
WHERE tour_id = 1;
```

### 4. Test Upload

**Sử dụng Postman/Thunder Client:**
```
POST http://localhost:5000/api/tours
Content-Type: multipart/form-data

Body:
- title: "Tour Hạ Long"
- featured_image: [FILE] (chọn file ảnh)
- ... (các field khác)
```

**Backend sẽ:**
1. Lưu file vào `backend/uploads/tours/`
2. Trả về path: `/uploads/tours/featured_image-1234567890.jpg`
3. Lưu path này vào database

**Frontend sẽ:**
1. Nhận path từ API: `/uploads/tours/featured_image-1234567890.jpg`
2. `getTourImageUrl()` tự động thêm base URL
3. Kết quả: `http://localhost:5000/uploads/tours/featured_image-1234567890.jpg`

### 5. Kiểm tra

**Xem ảnh đã upload:**
- Mở browser: `http://localhost:5000/uploads/tours/`
- Hoặc check folder: `backend/uploads/tours/`

**Debug trong Frontend:**
```javascript
console.log('Image URL:', getTourImageUrl(tour.featured_image));
// Kết quả mong đợi: http://localhost:5000/uploads/tours/image.jpg
```

## Lưu ý

1. **Thư mục uploads** phải có quyền write
2. **File size limit**: 5MB (cấu hình trong fileUpload.js)
3. **Allowed types**: jpeg, jpg, png, gif, webp
4. **Ảnh mặc định**: Hiển thị gradient xanh với text "No Image" nếu không có ảnh
