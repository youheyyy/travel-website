import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import blogService, { BlogPost } from '../../../services/blogService';

const BlogDetailPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBlogPost = async () => {
            if (!slug) return;

            try {
                setLoading(true);
                setError(null);

                // Fetch blog post by slug
                const response = await blogService.getPostBySlug(slug);

                if (response.success && response.data) {
                    setPost(response.data);

                    // Increment view count
                    await blogService.incrementViewCount(response.data.post_id);

                    // Fetch related posts (published posts, limit 3)
                    const relatedResponse = await blogService.getPublishedPosts(3);
                    if (relatedResponse.success) {
                        // Filter out current post
                        const filtered = relatedResponse.data.filter(
                            (p: BlogPost) => p.post_id !== response.data.post_id
                        );
                        setRelatedPosts(filtered.slice(0, 3));
                    }
                } else {
                    setError('Không tìm thấy bài viết');
                }
            } catch (err: any) {
                console.error('Error fetching blog post:', err);
                setError(err.response?.data?.message || 'Không thể tải bài viết');
            } finally {
                setLoading(false);
            }
        };

        fetchBlogPost();
    }, [slug]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <CustomerLayout>
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-gray-600 dark:text-gray-400">Đang tải...</p>
                    </div>
                </div>
            </CustomerLayout>
        );
    }

    if (error || !post) {
        return (
            <CustomerLayout>
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <div className="text-6xl mb-4">😞</div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            {error || 'Không tìm thấy bài viết'}
                        </h2>
                        <button
                            onClick={() => navigate('/blog')}
                            className="mt-4 bg-primary hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                        >
                            Quay lại danh sách blog
                        </button>
                    </div>
                </div>
            </CustomerLayout>
        );
    }

    return (
        <CustomerLayout>
            {/* Hero Section */}
            <div className="relative">
                <div className="p-0 md:p-4">
                    <div
                        className="flex min-h-[400px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-none md:rounded-xl items-start justify-end px-4 pb-10 md:px-10 shadow-lg relative overflow-hidden"
                        style={{
                            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.7) 100%), url("${post.featured_image ? `http://localhost:5000${post.featured_image}` : 'https://via.placeholder.com/1200x600'}")`
                        }}
                    >
                        <div className="flex flex-col gap-4 text-left z-10 max-w-4xl">
                            <button
                                onClick={() => navigate('/blog')}
                                className="flex items-center gap-2 text-white hover:text-gray-200 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Quay lại
                            </button>
                            <h1 className="text-white text-3xl font-black leading-tight tracking-[-0.033em] md:text-5xl drop-shadow-md">
                                {post.title}
                            </h1>
                            <div className="flex items-center gap-4 text-gray-200 text-sm">
                                <span className="flex items-center gap-2">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                    </svg>
                                    {post.author_name || 'Tác giả'}
                                </span>
                                <span>•</span>
                                <span className="flex items-center gap-2">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" />
                                    </svg>
                                    {formatDate(post.published_at || post.created_at)}
                                </span>
                                {post.view_count !== undefined && (
                                    <>
                                        <span>•</span>
                                        <span className="flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                                            </svg>
                                            {post.view_count} lượt xem
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="px-4 md:px-10 lg:px-40 py-12">
                <div className="max-w-4xl mx-auto">
                    {/* Excerpt */}
                    {post.excerpt && (
                        <div className="bg-gray-50 dark:bg-gray-800 border-l-4 border-primary p-6 rounded-r-lg mb-8">
                            <p className="text-lg text-gray-700 dark:text-gray-300 italic leading-relaxed">
                                {post.excerpt}
                            </p>
                        </div>
                    )}

                    {/* Content */}
                    <div className="prose prose-lg dark:prose-invert max-w-none">
                        <div
                            className="text-gray-800 dark:text-gray-200 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </div>

                    {/* Author Info */}
                    <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">
                                {(post.author_name || 'A')[0].toUpperCase()}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                    {post.author_name || 'Tác giả'}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">Tác giả</p>
                            </div>
                        </div>
                    </div>

                    {/* Related Posts */}
                    {relatedPosts.length > 0 && (
                        <div className="mt-16">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                Bài viết liên quan
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {relatedPosts.map((relatedPost) => (
                                    <article
                                        key={relatedPost.post_id}
                                        onClick={() => navigate(`/blog/${relatedPost.slug}`)}
                                        className="flex flex-col gap-3 group cursor-pointer"
                                    >
                                        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl">
                                            <img
                                                alt={relatedPost.title}
                                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                                                src={relatedPost.featured_image ? `http://localhost:5000${relatedPost.featured_image}` : 'https://via.placeholder.com/400x250'}
                                            />
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2">
                                            {relatedPost.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                                            {relatedPost.excerpt}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </CustomerLayout>
    );
};

export default BlogDetailPage;
