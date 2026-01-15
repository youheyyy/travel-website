import { getTourImageUrl, getUserAvatarUrl, getInitials } from '../imageHelpers';

describe('imageHelpers', () => {
  describe('getTourImageUrl', () => {
    it('should handle local path with /uploads/', () => {
      const result = getTourImageUrl('/uploads/tours/image.jpg');
      expect(result).toContain('uploads/tours/image.jpg');
    });

    it('should handle local path without leading slash', () => {
      const result = getTourImageUrl('uploads/tours/image.jpg');
      expect(result).toContain('uploads/tours/image.jpg');
    });

    it('should handle external URL', () => {
      const url = 'https://images.unsplash.com/photo-123';
      const result = getTourImageUrl(url);
      expect(result).toBe(url);
    });

    it('should return default image for empty string', () => {
      const result = getTourImageUrl('');
      expect(result).toContain('data:image/svg+xml');
    });

    it('should return default image for null', () => {
      const result = getTourImageUrl(null);
      expect(result).toContain('data:image/svg+xml');
    });
  });

  describe('getInitials', () => {
    it('should get initials from full name', () => {
      expect(getInitials('Nguyễn Văn A')).toBe('NA');
      expect(getInitials('Trần Thị B')).toBe('TB');
    });

    it('should handle single word', () => {
      expect(getInitials('Admin')).toBe('AD');
    });

    it('should handle empty string', () => {
      expect(getInitials('')).toBe('??');
    });
  });
});
