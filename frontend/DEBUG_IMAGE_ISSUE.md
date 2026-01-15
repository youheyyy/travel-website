# Debug: Ảnh không hiển thị trong danh sách tour

## ✅ Đã xác nhận hoạt động:
- Backend serve ảnh OK: `http://localhost:5000/images/tours/ha-long-1.jpg`
- File ảnh tồn tại trong `backend/images/tours/`

## ❓ Cần kiểm tra:

### 1. Mở Browser DevTools (F12)
- Tab **Console**: Xem log từ `getTourImageUrl()`
- Tab **Network**: Xem request ảnh có được gửi không

### 2. Kiểm tra Console Log

Bạn sẽ thấy các log như:
```
getTourImageUrl input: /images/tours/nha-trang-islands.jpg
getTourImageUrl output (/images/): http://localhost:5000/images/tours/nha-trang-islands.jpg
```

**Nếu thấy:**
- ✅ Input đúng path `/images/tours/...`
- ✅ Output đúng URL `http://localhost:5000/images/tours/...`
- ❌ Nhưng ảnh vẫn không hiển thị

→ **Vấn đề:** CSS hoặc component render

### 3. Kiểm tra Network Tab

**Filter:** `images` hoặc `tours`

**Nếu thấy:**
- ✅ Request được gửi: `http://localhost:5000/images/tours/...`
- ✅ Status: 200 OK
- ❌ Nhưng ảnh không hiển thị

→ **Vấn đề:** CSS `background-image` hoặc `<img>` tag

**Nếu thấy:**
- ❌ Không có request nào
- ❌ Hoặc request sai URL

→ **Vấn đề:** Logic trong component

### 4. Kiểm tra Element (Inspect)

**Click chuột phải vào vùng ảnh → Inspect**

Xem trong HTML:
```html
<div style="background-image: url('http://localhost:5000/images/tours/...')">
```

**Nếu thấy:**
- ✅ URL đúng trong style
- ❌ Nhưng không có ảnh

→ **Vấn đề:** CSS height/width hoặc CORS

### 5. Test trực tiếp trong Console

Mở Console và chạy:
```javascript
// Test function
const testUrl = '/images/tours/ha-long-1.jpg';
console.log('Test input:', testUrl);

// Import function (nếu có)
// const { getTourImageUrl } = require('./utils/imageHelpers');
// console.log('Test output:', getTourImageUrl(testUrl));
```

## 🔧 Các giải pháp có thể:

### Giải pháp 1: Kiểm tra CSS
```css
/* Đảm bảo div có kích thước */
.tour-image {
  min-height: 240px;
  width: 100%;
  background-size: cover;
  background-position: center;
}
```

### Giải pháp 2: Thử dùng <img> tag thay vì background-image
```tsx
<img 
  src={imageUrl} 
  alt={tour.title}
  className="w-full h-full object-cover"
  onError={(e) => {
    console.error('Image load error:', imageUrl);
    e.currentTarget.src = 'data:image/svg+xml,...'; // fallback
  }}
/>
```

### Giải pháp 3: Kiểm tra CORS
Nếu có lỗi CORS trong console, thêm vào `backend/server.js`:
```javascript
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

## 📸 Screenshot cần gửi:

1. Console tab - showing logs
2. Network tab - showing image requests
3. Elements tab - showing div with background-image style

Với thông tin này tôi sẽ biết chính xác vấn đề ở đâu!
