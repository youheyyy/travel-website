import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import blogService, { BlogPost } from '../../../services/blogService';

const BlogPage = () => {
  const navigate = useNavigate();
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const postsPerPage = 6;

  const categories = [
    { id: 'all', label: 'Tất cả' },
    { id: 'domestic', label: 'Trong nước' },
    { id: 'international', label: 'Quốc tế' },
    { id: 'tips', label: 'Mẹo du lịch' },
    { id: 'food', label: 'Ẩm thực' }
  ];

  useEffect(() => {
    fetchBlogPosts();
  }, [searchQuery, selectedCategory, sortBy, currentPage]);

  const fetchBlogPosts = async () => {
    try {
      setLoading(true);
      setError(null);

      const offset = (currentPage - 1) * postsPerPage;
      const response = await blogService.getPublishedPosts(postsPerPage, offset);

      if (response.success && response.data) {
        let posts = response.data;

        // Apply search filter
        if (searchQuery.trim()) {
          posts = posts.filter((post: BlogPost) =>
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        // Apply category filter (using tags if available, otherwise show all)
        if (selectedCategory !== 'all') {
          posts = posts.filter((post: BlogPost) =>
            post.tags?.includes(selectedCategory)
          );
        }

        // Apply sorting
        if (sortBy === 'oldest') {
          posts = [...posts].reverse();
        }

        setBlogPosts(posts);

        // Calculate total pages (rough estimate)
        const totalCount = response.count || posts.length;
        setTotalPages(Math.ceil(totalCount / postsPerPage));
      }
    } catch (err: any) {
      console.error('Error fetching blog posts:', err);
      setError('Không thể tải danh sách bài viết');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleBlogClick = (slug: string) => {
    navigate(`/blog/${slug}`);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CustomerLayout>
      {/* Hero Section */}
      <div className="relative">
        <div className="p-0 md:p-4">
          <div
            className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-none md:rounded-xl items-start justify-end px-4 pb-10 md:px-10 shadow-lg relative overflow-hidden group"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBEiluuHpQAG88lBAMSnWL3H48nUp_m70yJppJ1IocKVEPHrOHhFA2VYEVqrW9ygai7n3GaA6MOqVcWMpIeOfUDeD-gTig-wX2Xj7876Atua1IPk9618jHl_pkCuKYnftbPfTpiZlCpxRFpvXAMe5gZ9_fdQHYsS-ytpnrlj9ZfjoIuE8iVHAI1FAORp9NwsNaefcjWSW6gPY3FT8sLkHOA0DFRwUEykjLGG8Q92wyEbpQ4579npF7yy_qMsU-2lTjWxw-G3xu6t3vK")`
            }}
          >
            <div className="flex flex-col gap-4 text-left z-10 max-w-3xl">
              <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full w-fit">
                Nổi bật
              </span>
              <h1 className="text-white text-3xl font-black leading-tight tracking-[-0.033em] md:text-5xl drop-shadow-md">
                Khám Phá Thế Giới Qua Những Câu Chuyện Du Lịch
              </h1>
              <h2 className="text-gray-200 text-sm md:text-lg font-normal leading-normal md:leading-relaxed max-w-2xl drop-shadow-sm">
                Cập nhật những bài viết mới nhất về du lịch, ẩm thực, văn hóa và những trải nghiệm thú vị từ khắp nơi trên thế giới.
              </h2>
            </div>
            <button
              onClick={() => window.scrollTo({ top: 600, behavior: 'smooth' })}
              className="flex items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary hover:bg-blue-600 transition-colors text-white text-base font-bold z-10 shadow-md"
            >
              Khám phá ngay
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-10 lg:px-40 py-8">
        <div className="max-w-[1200px] mx-auto">
          {/* Search and Filter Toolbar */}
          <div className="flex flex-col gap-4 px-4 py-4 mb-8 bg-white dark:bg-[#1a2634] rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            {/* Top Row: Search and Sort */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              {/* Search */}
              <div className="flex flex-1 max-w-full sm:max-w-md">
                <div className="flex w-full h-10 items-stretch rounded-lg border border-gray-300 dark:border-gray-600 focus-within:border-primary transition-colors">
                  <div className="text-gray-600 dark:text-gray-400 flex items-center justify-center pl-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    className="flex-1 bg-transparent text-gray-900 dark:text-white focus:outline-none border-none px-3 pl-2 text-sm"
                    placeholder="Tìm kiếm bài viết..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1); // Reset to first page on search
                    }}
                  />
                </div>
              </div>

              {/* Sort */}
              <div className="flex w-full sm:w-auto sm:min-w-[140px]">
                <div className="relative w-full">
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full rounded-lg text-gray-900 dark:text-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 bg-white h-10 pl-3 pr-8 text-sm cursor-pointer focus:ring-primary focus:border-primary"
                  >
                    <option value="newest">Mới nhất</option>
                    <option value="oldest">Cũ nhất</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row: Categories */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-1 px-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setCurrentPage(1);
                  }}
                  className={`flex h-9 shrink-0 items-center justify-center rounded-lg px-3 transition-all text-sm font-medium ${selectedCategory === category.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-200'
                    }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Đang tải bài viết...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="text-6xl mb-4">😞</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{error}</h3>
                <button
                  onClick={fetchBlogPosts}
                  className="mt-4 bg-primary hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                >
                  Thử lại
                </button>
              </div>
            </div>
          )}

          {/* Blog Grid */}
          {!loading && !error && blogPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 mb-16">
              {blogPosts.map((post) => (
                <article
                  key={post.post_id}
                  onClick={() => handleBlogClick(post.slug)}
                  className="flex flex-col gap-4 group cursor-pointer"
                >
                  <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl">
                    <img
                      alt={post.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                      src={post.featured_image ? `http://localhost:5000${post.featured_image}` : 'https://via.placeholder.com/400x250'}
                    />
                    {post.tags && post.tags.length > 0 && (
                      <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/70 backdrop-blur-sm px-3 py-1 rounded-md">
                        <span className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wide">
                          {post.tags[0]}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" />
                        </svg>
                        {formatDate(post.published_at || post.created_at)}
                      </span>
                      <span>•</span>
                      <span>Bởi {post.author_name || 'Admin'}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                    <a className="inline-flex items-center gap-1 text-primary font-bold text-sm mt-1 hover:underline">
                      Đọc thêm
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && blogPosts.length === 0 && (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Không tìm thấy bài viết nào
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
                </p>
              </div>
            </div>
          )}

          {/* Pagination */}
          {!loading && !error && blogPosts.length > 0 && totalPages > 1 && (
            <div className="flex justify-center mb-16">
              <div className="flex gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {[...Array(Math.min(totalPages, 5))].map((_, index) => {
                  const pageNum = index + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`flex items-center justify-center w-10 h-10 rounded-lg font-bold transition-colors ${currentPage === pageNum
                        ? 'bg-primary text-white'
                        : 'border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                {totalPages > 5 && (
                  <div className="flex items-end justify-center w-10 h-10 pb-2 text-gray-600">...</div>
                )}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Newsletter Section */}
          <div className="rounded-2xl bg-gray-100 dark:bg-[#1a2634] p-8 md:p-12 mb-16 text-center">
            <div className="max-w-2xl mx-auto flex flex-col gap-4">
              <div className="flex justify-center mb-2 text-primary">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Đăng ký nhận tin du lịch mới nhất
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-base">
                Nhận thông báo về các bài viết mới, khuyến mãi tour và mẹo du lịch độc quyền gửi thẳng vào hộp thư của bạn.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-4 max-w-lg mx-auto w-full">
                <input
                  className="flex-1 rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-3 text-base outline-none focus:border-primary dark:bg-gray-700 dark:text-white"
                  placeholder="Nhập địa chỉ email của bạn"
                  type="email"
                />
                <button className="bg-primary hover:bg-blue-600 text-white font-bold rounded-lg px-6 py-3 transition-colors whitespace-nowrap">
                  Đăng ký ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default BlogPage;
