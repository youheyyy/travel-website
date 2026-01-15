/**
 * Lấy URL ảnh tour, nếu không có thì trả về ảnh mặc định
 */
export const getTourImageUrl = (imageUrl?: string | null): string => {
  console.log('getTourImageUrl input:', imageUrl);
  
  if (imageUrl && imageUrl.trim() !== '') {
    // Nếu là URL đầy đủ (http/https)
    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
      console.log('getTourImageUrl output (external):', imageUrl);
      return imageUrl;
    }
    
    const baseUrl = 'http://localhost:5000'; // Hardcode để tránh lỗi
    
    // Nếu là đường dẫn /images/ (legacy path)
    if (imageUrl.startsWith('/images/')) {
      const fullUrl = `${baseUrl}${imageUrl}`;
      console.log('getTourImageUrl output (/images/):', fullUrl);
      return fullUrl;
    }
    
    // Nếu là đường dẫn /uploads/
    if (imageUrl.startsWith('/uploads/')) {
      const fullUrl = `${baseUrl}${imageUrl}`;
      console.log('getTourImageUrl output (/uploads/):', fullUrl);
      return fullUrl;
    }
    
    // Nếu là đường dẫn không có / ở đầu
    if (imageUrl.includes('uploads/') || imageUrl.includes('images/')) {
      const fullUrl = `${baseUrl}/${imageUrl}`;
      console.log('getTourImageUrl output (relative):', fullUrl);
      return fullUrl;
    }
    
    console.log('getTourImageUrl output (passthrough):', imageUrl);
    return imageUrl;
  }
  
  // Ảnh mặc định - gradient với icon
  const defaultImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Cdefs%3E%3ClinearGradient id="grad" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23137fec;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%230b63b8;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="400" height="300" fill="url(%23grad)"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E';
  console.log('getTourImageUrl output (default)');
  return defaultImage;
};

/**
 * Lấy URL avatar user, nếu không có thì trả về null (sẽ dùng initials)
 */
export const getUserAvatarUrl = (avatarUrl?: string | null): string | null => {
  if (avatarUrl && avatarUrl.trim() !== '') {
    if (avatarUrl.startsWith('/uploads/')) {
      const baseUrl = process.env.REACT_APP_UPLOAD_URL || 'http://localhost:5000';
      return `${baseUrl}${avatarUrl}`;
    }
    if (avatarUrl.includes('uploads/') && !avatarUrl.startsWith('http')) {
      const baseUrl = process.env.REACT_APP_UPLOAD_URL || 'http://localhost:5000';
      return `${baseUrl}/${avatarUrl}`;
    }
    return avatarUrl;
  }
  return null;
};

/**
 * Tạo initials từ tên (VD: "Nguyễn Văn A" -> "NVA" hoặc "NA")
 */
export const getInitials = (name: string, maxLength: number = 2): string => {
  if (!name || name.trim() === '') return '??';
  
  const words = name.trim().split(/\s+/);
  
  if (maxLength === 2) {
    // Lấy chữ cái đầu của từ đầu và từ cuối
    if (words.length === 1) {
      return words[0].substring(0, 2).toUpperCase();
    }
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }
  
  // Lấy chữ cái đầu của mỗi từ
  return words
    .slice(0, maxLength)
    .map(word => word[0])
    .join('')
    .toUpperCase();
};
