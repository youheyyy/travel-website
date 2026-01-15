// Test file - chạy trong console để debug
import { getTourImageUrl } from './imageHelpers';

// Test cases
const testCases = [
  '/images/tours/ha-long-1.jpg',
  '/uploads/tours/test.jpg',
  'https://images.unsplash.com/photo-123',
  'images/tours/test.jpg',
  '',
  null,
];

console.log('=== Testing getTourImageUrl ===');
testCases.forEach(testCase => {
  console.log('\nInput:', testCase);
  console.log('Output:', getTourImageUrl(testCase));
});

// Expected outputs:
// /images/tours/ha-long-1.jpg -> http://localhost:5000/images/tours/ha-long-1.jpg
// /uploads/tours/test.jpg -> http://localhost:5000/uploads/tours/test.jpg
// https://images.unsplash.com/photo-123 -> https://images.unsplash.com/photo-123
// images/tours/test.jpg -> http://localhost:5000/images/tours/test.jpg
// '' -> data:image/svg+xml...
// null -> data:image/svg+xml...
