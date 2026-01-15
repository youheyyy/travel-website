# Hướng Dẫn Deploy Website Lên Internet

## Tổng Quan

Website của bạn bao gồm 2 phần:
- **Frontend (React)**: Giao diện người dùng
- **Backend (Node.js + Express)**: API server
- **Database (PostgreSQL)**: Cơ sở dữ liệu

## Các Phương Án Deploy

### 🚀 Phương Án 1: Vercel (Frontend) + Render (Backend + Database)
**Ưu điểm**: Miễn phí, dễ setup, tự động deploy khi push code
**Phù hợp**: Dự án cá nhân, demo, MVP

#### Bước 1: Deploy Backend lên Render

1. **Tạo tài khoản Render**
   - Truy cập: https://render.com
   - Đăng ký bằng GitHub account

2. **Tạo PostgreSQL Database**
   - Click "New +" → "PostgreSQL"
   - Điền thông tin:
     - Name: `travel-website-db`
     - Database: `travel_db`
     - User: `travel_user`
     - Region: Singapore (gần Việt Nam nhất)
     - Plan: Free
   - Click "Create Database"
   - **Lưu lại**: Internal Database URL và External Database URL

3. **Deploy Backend**
   - Click "New +" → "Web Service"
   - Connect GitHub repository của bạn
   - Điền thông tin:
     - Name: `travel-website-backend`
     - Region: Singapore
     - Branch: `main`
     - Root Directory: `backend`
     - Runtime: Node
     - Build Command: `npm install`
     - Start Command: `npm start`
     - Plan: Free
   
4. **Cấu hình Environment Variables**
   - Trong phần "Environment", thêm các biến:
     ```
     NODE_ENV=production
     PORT=10000
     DB_HOST=<từ Internal Database URL>
     DB_PORT=5432
     DB_NAME=travel_db
     DB_USER=travel_user
     DB_PASSWORD=<từ Database URL>
     JWT_SECRET=<tạo một chuỗi ngẫu nhiên phức tạp>
     FRONTEND_URL=https://your-frontend-url.vercel.app
     ```
   - Click "Save Changes"

5. **Import Database**
   - Kết nối đến database bằng External URL
   - Import file SQL của bạn từ thư mục `database`

6. **Lấy Backend URL**
   - Sau khi deploy xong, bạn sẽ có URL: `https://travel-website-backend.onrender.com`

#### Bước 2: Deploy Frontend lên Vercel

1. **Tạo tài khoản Vercel**
   - Truy cập: https://vercel.com
   - Đăng ký bằng GitHub account

2. **Chuẩn bị Frontend**
   - Tạo file `.env.production` trong thư mục `FRONT-END`:
     ```
     REACT_APP_API_URL=https://travel-website-backend.onrender.com/api
     ```

3. **Deploy Frontend**
   - Click "Add New..." → "Project"
   - Import GitHub repository
   - Điền thông tin:
     - Framework Preset: Create React App
     - Root Directory: `FRONT-END`
     - Build Command: `npm run build`
     - Output Directory: `build`
   
4. **Cấu hình Environment Variables**
   - Thêm biến:
     ```
     REACT_APP_API_URL=https://travel-website-backend.onrender.com/api
     ```

5. **Deploy**
   - Click "Deploy"
   - Đợi vài phút, bạn sẽ có URL: `https://your-project.vercel.app`

6. **Cập nhật CORS trong Backend**
   - Quay lại Render, cập nhật biến `FRONTEND_URL` với URL Vercel vừa nhận được
   - Backend sẽ tự động redeploy

---

### 🌐 Phương Án 2: Netlify (Frontend) + Railway (Backend + Database)
**Ưu điểm**: UI đẹp, dễ sử dụng, tích hợp tốt
**Phù hợp**: Dự án startup, production nhỏ

#### Deploy Backend lên Railway

1. **Tạo tài khoản Railway**
   - Truy cập: https://railway.app
   - Đăng ký bằng GitHub

2. **Tạo Project mới**
   - Click "New Project"
   - Chọn "Deploy from GitHub repo"
   - Chọn repository của bạn

3. **Thêm PostgreSQL**
   - Click "New" → "Database" → "Add PostgreSQL"
   - Railway tự động tạo database và cung cấp connection string

4. **Cấu hình Backend Service**
   - Click vào service backend
   - Settings → Root Directory: `backend`
   - Variables → Add các biến môi trường tương tự Render
   - Deploy

5. **Lấy Backend URL**
   - Settings → Generate Domain
   - Bạn sẽ có: `https://your-backend.up.railway.app`

#### Deploy Frontend lên Netlify

1. **Tạo tài khoản Netlify**
   - Truy cập: https://netlify.com
   - Đăng ký bằng GitHub

2. **Deploy Site**
   - Click "Add new site" → "Import an existing project"
   - Connect GitHub
   - Điền thông tin:
     - Base directory: `FRONT-END`
     - Build command: `npm run build`
     - Publish directory: `FRONT-END/build`
   
3. **Environment Variables**
   - Site settings → Environment variables
   - Thêm: `REACT_APP_API_URL=https://your-backend.up.railway.app/api`

4. **Deploy**
   - Trigger deploy
   - Bạn sẽ có: `https://your-site.netlify.app`

---

### 💻 Phương Án 3: VPS (Full Control)
**Ưu điểm**: Kiểm soát hoàn toàn, hiệu năng tốt, có thể scale
**Phù hợp**: Dự án production, cần tùy chỉnh cao

#### Các nhà cung cấp VPS phổ biến:
- **DigitalOcean**: $4-6/tháng, dễ sử dụng
- **Vultr**: $2.5-6/tháng, nhiều datacenter
- **AWS Lightsail**: $3.5-5/tháng, tích hợp AWS
- **Google Cloud**: $10 credit miễn phí
- **Hostinger VPS**: Từ 100k VNĐ/tháng

#### Các bước deploy trên VPS Ubuntu:

1. **Tạo VPS và SSH vào server**
   ```bash
   ssh root@your-server-ip
   ```

2. **Cài đặt môi trường**
   ```bash
   # Update system
   apt update && apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
   apt install -y nodejs
   
   # Install PostgreSQL
   apt install -y postgresql postgresql-contrib
   
   # Install Nginx
   apt install -y nginx
   
   # Install PM2 (process manager)
   npm install -g pm2
   ```

3. **Setup PostgreSQL**
   ```bash
   sudo -u postgres psql
   CREATE DATABASE travel_db;
   CREATE USER travel_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE travel_db TO travel_user;
   \q
   ```

4. **Upload code lên server**
   ```bash
   # Clone repository
   cd /var/www
   git clone https://github.com/your-username/travel-website.git
   cd travel-website
   ```

5. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Tạo file .env
   nano .env
   # Paste nội dung:
   NODE_ENV=production
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=travel_db
   DB_USER=travel_user
   DB_PASSWORD=your_password
   JWT_SECRET=your_secret_key
   FRONTEND_URL=http://your-domain.com
   
   # Import database
   psql -U travel_user -d travel_db -f ../database/your_database.sql
   
   # Start với PM2
   pm2 start server.js --name travel-backend
   pm2 save
   pm2 startup
   ```

6. **Setup Frontend**
   ```bash
   cd ../FRONT-END
   
   # Tạo .env.production
   echo "REACT_APP_API_URL=http://your-domain.com/api" > .env.production
   
   # Build
   npm install
   npm run build
   ```

7. **Cấu hình Nginx**
   ```bash
   nano /etc/nginx/sites-available/travel-website
   ```
   
   Paste nội dung:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com www.your-domain.com;
       
       # Frontend
       location / {
           root /var/www/travel-website/FRONT-END/build;
           try_files $uri $uri/ /index.html;
       }
       
       # Backend API
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
       
       # Upload files
       location /uploads {
           alias /var/www/travel-website/backend/uploads;
       }
   }
   ```
   
   ```bash
   # Enable site
   ln -s /etc/nginx/sites-available/travel-website /etc/nginx/sites-enabled/
   nginx -t
   systemctl restart nginx
   ```

8. **Cài đặt SSL (HTTPS) miễn phí**
   ```bash
   apt install -y certbot python3-certbot-nginx
   certbot --nginx -d your-domain.com -d www.your-domain.com
   ```

9. **Trỏ domain về VPS**
   - Vào nhà cung cấp domain (GoDaddy, Namecheap, etc.)
   - Thêm DNS record:
     - Type: A
     - Name: @
     - Value: IP của VPS
     - TTL: 3600

---

### 📱 Phương Án 4: Heroku (Đơn giản nhất - Có phí)
**Lưu ý**: Heroku đã ngừng free tier từ 2022, giá từ $5-7/tháng

#### Deploy Full Stack lên Heroku

1. **Cài Heroku CLI**
   ```bash
   # Windows
   # Download từ: https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login Heroku**
   ```bash
   heroku login
   ```

3. **Tạo app**
   ```bash
   cd "d:\Project\travel website"
   heroku create travel-website-app
   ```

4. **Thêm PostgreSQL**
   ```bash
   heroku addons:create heroku-postgresql:mini
   ```

5. **Cấu hình buildpack**
   ```bash
   heroku buildpacks:add heroku/nodejs
   ```

6. **Deploy**
   ```bash
   git push heroku main
   ```

---

## So Sánh Các Phương Án

| Tiêu chí | Vercel + Render | Netlify + Railway | VPS | Heroku |
|----------|----------------|-------------------|-----|--------|
| **Giá** | Miễn phí | Miễn phí (có giới hạn) | $4-10/tháng | $7+/tháng |
| **Độ khó** | ⭐⭐ Dễ | ⭐⭐ Dễ | ⭐⭐⭐⭐ Khó | ⭐⭐⭐ Trung bình |
| **Hiệu năng** | Tốt | Tốt | Rất tốt | Tốt |
| **Tùy chỉnh** | Hạn chế | Hạn chế | Hoàn toàn | Trung bình |
| **Auto Deploy** | ✅ | ✅ | ❌ (cần setup) | ✅ |
| **SSL/HTTPS** | ✅ Tự động | ✅ Tự động | Cần setup | ✅ Tự động |
| **Phù hợp** | Demo, MVP | Startup nhỏ | Production | Prototype |

---

## Khuyến Nghị

### Cho người mới bắt đầu:
👉 **Phương án 1: Vercel + Render** - Miễn phí, dễ setup, đủ dùng

### Cho dự án thực tế:
👉 **Phương án 3: VPS** - Kiểm soát tốt, giá hợp lý, có thể scale

### Cho startup:
👉 **Phương án 2: Netlify + Railway** - Cân bằng giữa dễ dùng và tính năng

---

## Checklist Trước Khi Deploy

- [ ] Test kỹ ứng dụng ở local
- [ ] Kiểm tra tất cả API endpoints
- [ ] Chuẩn bị file database backup
- [ ] Tạo file `.env.production` với đúng thông tin
- [ ] Kiểm tra CORS settings
- [ ] Chuẩn bị domain (nếu có)
- [ ] Backup code lên GitHub
- [ ] Viết README.md hướng dẫn sử dụng
- [ ] Test responsive trên mobile
- [ ] Kiểm tra bảo mật (JWT, SQL injection, XSS)

---

## Lưu Ý Quan Trọng

1. **Environment Variables**: Không bao giờ commit file `.env` lên GitHub
2. **Database**: Luôn backup database trước khi deploy
3. **CORS**: Nhớ cấu hình CORS cho phép frontend gọi API
4. **SSL**: Luôn sử dụng HTTPS cho production
5. **Monitoring**: Theo dõi logs và errors sau khi deploy

---

## Cần Hỗ Trợ?

Nếu bạn cần hướng dẫn chi tiết hơn cho một phương án cụ thể, hãy cho tôi biết!
