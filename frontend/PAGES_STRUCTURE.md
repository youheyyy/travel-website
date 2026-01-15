# Cấu trúc trang Frontend - Travel Website

## Tổng quan
Hệ thống có **7 vai trò (roles)** với các quyền hạn khác nhau. Hiện tại frontend chỉ có giao diện **Customer**. Document này liệt kê tất cả các trang cần thiết cho từng vai trò.

---

## 1. CUSTOMER (Khách hàng) ✅ ĐÃ CÓ

**Quyền hạn:**
- `tour.view` - Xem danh sách tour
- `booking.view_own` - Xem đơn đặt tour của mình
- `booking.create` - Tạo đơn đặt tour
- `booking.cancel` - Hủy đơn đặt tour
- `review.create` - Tạo đánh giá
- `content.view` - Xem nội dung blog

### Các trang đã có:

#### 1.1. Trang công khai (Public Pages)
- ✅ **Home** (`/` hoặc `/home`) - Trang chủ
  - Hero section với search
  - Featured tours
  - Popular destinations
  - Testimonials
  - CTA sections

- ✅ **Tours** (`/tours`) - Danh sách tour
  - Filter sidebar (giá, thời gian, điểm đến, danh mục)
  - Tour cards grid
  - Pagination
  - Sort options

- ✅ **Tour Detail** (`/tours/:id`) - Chi tiết tour
  - Image gallery
  - Tour information
  - Itinerary timeline
  - Inclusions/Exclusions
  - Reviews & ratings
  - Booking widget (sticky)

- ✅ **Promotions** (`/promotions`) - Khuyến mãi
  - Hero banner
  - Filter by category
  - Promotion cards
  - Newsletter signup

- ✅ **Blog** (`/blog`) - Blog du lịch
  - Search & filter
  - Category chips
  - Blog post grid
  - Pagination

- ⬜ **Blog Detail** (`/blog/:id`) - Chi tiết bài viết
  - Article content
  - Author info
  - Related posts
  - Comments section

- ⬜ **About** (`/about`) - Giới thiệu
  - Company story
  - Team members
  - Values & mission
  - Statistics

- ⬜ **Contact** (`/contact`) - Liên hệ
  - Contact form
  - Office locations
  - Map
  - Social links

#### 1.2. Trang yêu cầu đăng nhập (Authenticated Pages)
- ✅ **Profile** (`/profile`) - Hồ sơ cá nhân
  - User info form
  - Avatar upload
  - Booking history
  - Favorite tours
  - Sidebar navigation

- ✅ **Booking/Checkout** (`/booking/:tourId`) - Đặt tour
  - Tour summary
  - Guest selection
  - Contact form
  - Payment method selection
  - Order summary

- ⬜ **Booking Confirmation** (`/booking/confirmation/:bookingId`) - Xác nhận đặt tour
  - Booking details
  - Payment status
  - Download invoice
  - Share options

- ⬜ **My Bookings** (`/my-bookings`) - Lịch sử đặt tour
  - Booking list (upcoming, completed, cancelled)
  - Filter & search
  - Booking details
  - Cancel/Modify options

- ⬜ **Favorites** (`/favorites`) - Tour yêu thích
  - Saved tours grid
  - Remove from favorites
  - Quick booking

- ⬜ **Reviews** (`/my-reviews`) - Đánh giá của tôi
  - Review list
  - Edit/Delete reviews
  - Add new review

---

## 2. SUPER ADMIN (Quản trị viên cấp cao) ⬜ CHƯA CÓ

**Quyền hạn:** Tất cả quyền trong hệ thống

### Các trang cần có:

#### 2.1. Dashboard & Overview
- ⬜ **Dashboard** (`/admin/dashboard`)
  - Revenue statistics
  - Booking trends
  - User growth
  - System health
  - Quick actions

#### 2.2. User Management
- ⬜ **Users List** (`/admin/users`)
  - User table with filters
  - Search & pagination
  - Status management
  - Bulk actions

- ⬜ **User Detail** (`/admin/users/:id`)
  - User information
  - Booking history
  - Activity logs
  - Edit/Delete actions

- ⬜ **Roles & Permissions** (`/admin/roles`)
  - Role list
  - Permission matrix
  - Create/Edit roles
  - Assign permissions

#### 2.3. System Settings
- ⬜ **General Settings** (`/admin/settings/general`)
  - Site information
  - Contact details
  - Social media links
  - SEO settings

- ⬜ **Email Settings** (`/admin/settings/email`)
  - SMTP configuration
  - Email templates
  - Test email

- ⬜ **Payment Settings** (`/admin/settings/payment`)
  - Payment gateways
  - Bank accounts
  - Currency settings

- ⬜ **System Logs** (`/admin/logs`)
  - Activity logs
  - Error logs
  - Filter & search

---

## 3. ADMIN (Quản trị viên) ⬜ CHƯA CÓ

**Quyền hạn:** Hầu hết các quyền trừ `user.manage_roles`

### Các trang cần có:
- Giống Super Admin nhưng không có:
  - ⬜ Roles & Permissions management
  - ⬜ System Settings (chỉ xem)

---

## 4. TOUR MANAGER (Quản lý tour) ⬜ CHƯA CÓ

**Quyền hạn:**
- Module: `tour`, `booking`
- `customer.view`, `report.view_statistics`

### Các trang cần có:

#### 4.1. Tour Management
- ⬜ **Tours List** (`/tour-manager/tours`)
  - Tour table
  - Filter by status, category
  - Quick edit
  - Bulk actions

- ⬜ **Create Tour** (`/tour-manager/tours/create`)
  - Tour information form
  - Image upload
  - Itinerary builder
  - Pricing settings
  - SEO settings

- ⬜ **Edit Tour** (`/tour-manager/tours/:id/edit`)
  - Same as Create Tour
  - Preview changes
  - Version history

- ⬜ **Tour Schedule** (`/tour-manager/schedule`)
  - Calendar view
  - Departure dates
  - Availability management
  - Guide assignment

#### 4.2. Destination Management
- ⬜ **Destinations** (`/tour-manager/destinations`)
  - Destination list
  - Create/Edit/Delete
  - Popular destinations

#### 4.3. Booking Management
- ⬜ **Bookings** (`/tour-manager/bookings`)
  - Booking list
  - Filter by status, date
  - Confirm/Cancel bookings
  - Customer details

#### 4.4. Reports
- ⬜ **Statistics** (`/tour-manager/statistics`)
  - Tour performance
  - Booking trends
  - Popular destinations

---

## 5. CONTENT MANAGER (Quản lý nội dung) ⬜ CHƯA CÓ

**Quyền hạn:**
- Module: `content`, `review`

### Các trang cần có:

#### 5.1. Blog Management
- ⬜ **Posts List** (`/content/posts`)
  - Post table
  - Filter by status, category
  - Quick edit
  - Bulk actions

- ⬜ **Create Post** (`/content/posts/create`)
  - Rich text editor
  - Image upload
  - SEO settings
  - Category & tags
  - Schedule publish

- ⬜ **Edit Post** (`/content/posts/:id/edit`)
  - Same as Create Post
  - Preview
  - Version history

- ⬜ **Categories** (`/content/categories`)
  - Category management
  - Create/Edit/Delete

#### 5.2. Review Management
- ⬜ **Reviews** (`/content/reviews`)
  - Review list
  - Filter by status, rating
  - Approve/Reject
  - Reply to reviews

- ⬜ **Review Detail** (`/content/reviews/:id`)
  - Full review content
  - User information
  - Moderation actions

---

## 6. CUSTOMER SUPPORT (Hỗ trợ khách hàng) ⬜ CHƯA CÓ

**Quyền hạn:**
- Module: `booking`, `customer`
- `tour.view`, `payment.view`

### Các trang cần có:

#### 6.1. Customer Management
- ⬜ **Customers** (`/support/customers`)
  - Customer list
  - Search & filter
  - Customer details
  - Booking history

- ⬜ **Customer Detail** (`/support/customers/:id`)
  - Personal information
  - Booking history
  - Payment history
  - Communication logs

#### 6.2. Booking Support
- ⬜ **Bookings** (`/support/bookings`)
  - Booking list
  - Filter & search
  - View details
  - Modify bookings
  - Cancel/Refund

- ⬜ **Booking Detail** (`/support/bookings/:id`)
  - Full booking information
  - Customer details
  - Payment status
  - Communication history
  - Actions (confirm, cancel, modify)

#### 6.3. Communication
- ⬜ **Messages** (`/support/messages`)
  - Inbox
  - Compose message
  - Templates
  - Email history

---

## 7. ACCOUNTANT (Kế toán) ⬜ CHƯA CÓ

**Quyền hạn:**
- Module: `payment`, `report`
- `booking.view`

### Các trang cần có:

#### 7.1. Payment Management
- ⬜ **Payments** (`/accountant/payments`)
  - Payment list
  - Filter by status, method, date
  - Export to Excel
  - Payment details

- ⬜ **Payment Detail** (`/accountant/payments/:id`)
  - Transaction information
  - Booking details
  - Customer information
  - Process payment
  - Refund

#### 7.2. Financial Reports
- ⬜ **Revenue Report** (`/accountant/reports/revenue`)
  - Daily/Monthly/Yearly revenue
  - Charts & graphs
  - Export reports
  - Filter by date range

- ⬜ **Payment Report** (`/accountant/reports/payments`)
  - Payment methods breakdown
  - Pending payments
  - Completed payments
  - Refunds

- ⬜ **Tour Revenue** (`/accountant/reports/tours`)
  - Revenue by tour
  - Best selling tours
  - Profit margins

---

## Ghi chú về chia sẻ giao diện

### Các trang có thể dùng chung giao diện:

1. **Dashboard** - Tất cả admin roles có thể dùng chung layout, chỉ khác data
   - Super Admin, Admin, Tour Manager, Content Manager, Customer Support, Accountant

2. **List Pages** (Tours, Bookings, Users, etc.) - Dùng chung DataTable component
   - Chỉ khác columns, filters, actions

3. **Form Pages** (Create/Edit) - Dùng chung Form layout
   - Chỉ khác fields và validation

4. **Detail Pages** - Dùng chung Detail layout
   - Chỉ khác sections và actions

### Components có thể tái sử dụng:

- **AdminLayout** - Layout chung cho tất cả admin pages
- **DataTable** - Table component với sort, filter, pagination
- **FormBuilder** - Dynamic form builder
- **StatsCard** - Card hiển thị thống kê
- **Chart** - Charts component (Line, Bar, Pie)
- **Modal** - Modal component
- **Notification** - Toast notification
- **FileUpload** - File upload component
- **RichTextEditor** - WYSIWYG editor
- **DateRangePicker** - Date range selector

---

## Trạng thái hiện tại

### ✅ Đã hoàn thành (Customer Pages):
1. Home
2. Tours List
3. Tour Detail
4. Promotions
5. Blog List
6. Profile
7. Booking/Checkout

### ⬜ Cần làm tiếp (Customer Pages):
1. Blog Detail
2. About
3. Contact
4. Booking Confirmation
5. My Bookings
6. Favorites
7. My Reviews

### ⬜ Chưa bắt đầu (Admin Pages):
- Tất cả các trang admin cho 6 vai trò còn lại

---

## Ưu tiên phát triển

### Phase 1 - Customer Experience (Đang làm)
- ✅ Public pages
- ✅ Booking flow
- ⬜ User dashboard
- ⬜ Review system

### Phase 2 - Tour Management
- ⬜ Tour Manager dashboard
- ⬜ Tour CRUD
- ⬜ Schedule management
- ⬜ Booking management

### Phase 3 - Content & Support
- ⬜ Content Manager dashboard
- ⬜ Blog CRUD
- ⬜ Review moderation
- ⬜ Customer Support dashboard

### Phase 4 - Finance & Admin
- ⬜ Accountant dashboard
- ⬜ Payment management
- ⬜ Financial reports
- ⬜ Super Admin features

---

## Tech Stack

- **Frontend Framework:** React 18 + TypeScript
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **State Management:** Redux Toolkit
- **Form Handling:** React Hook Form
- **API Client:** Axios
- **Charts:** Recharts / Chart.js
- **Rich Text Editor:** TinyMCE / Quill
- **Date Picker:** React DatePicker
- **Icons:** Lucide React / Material Symbols

---

*Last updated: January 10, 2026*
