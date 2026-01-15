import React, { useState } from 'react';
import tourAdminService from '../../../services/tourAdminService';
import { TourImage, ImageUploadData } from '../../../types/tour.types';

interface Props {
    tourId: number;
    images: TourImage[];
    onUpdate: () => void;
}

const ImageGallery: React.FC<Props> = ({ tourId, images, onUpdate }) => {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState<ImageUploadData>({
        tour_id: tourId,
        image_url: '',
        caption: '',
        display_order: 0,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: e.target.type === 'number' ? parseInt(value) || 0 : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.image_url.trim()) {
            alert('Vui lòng nhập URL hình ảnh!');
            return;
        }

        try {
            await tourAdminService.addTourImage(formData);
            alert('Thêm hình ảnh thành công!');
            setShowForm(false);
            resetForm();
            onUpdate();
        } catch (err: any) {
            alert('Lỗi: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleDelete = async (imageId: number) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa hình ảnh này?')) {
            return;
        }

        try {
            await tourAdminService.deleteTourImage(imageId);
            alert('Xóa hình ảnh thành công!');
            onUpdate();
        } catch (err: any) {
            alert('Lỗi: ' + err.message);
        }
    };

    const resetForm = () => {
        setFormData({
            tour_id: tourId,
            image_url: '',
            caption: '',
            display_order: 0,
        });
    };

    return (
        <div className="mt-6 bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Quản lý Hình ảnh</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                    {showForm ? 'Đóng' : '+ Thêm hình ảnh'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="text-lg font-medium text-gray-800 mb-4">Thêm hình ảnh mới</h3>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            URL hình ảnh <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="image_url"
                            value={formData.image_url}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
                        <textarea
                            name="caption"
                            value={formData.caption}
                            onChange={handleChange}
                            rows={2}
                            placeholder="Mô tả hình ảnh..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Thứ tự hiển thị</label>
                        <input
                            type="number"
                            name="display_order"
                            value={formData.display_order}
                            onChange={handleChange}
                            min="0"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setShowForm(false);
                                resetForm();
                            }}
                            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                            Thêm
                        </button>
                    </div>
                </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.length === 0 ? (
                    <div className="col-span-full text-center py-8 text-gray-500 italic">
                        Chưa có hình ảnh nào
                    </div>
                ) : (
                    images.map((image) => (
                        <div
                            key={image.image_id}
                            className="relative group border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
                        >
                            <img
                                src={image.image_url}
                                alt={image.caption || 'Tour image'}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-3 bg-white">
                                {image.caption && (
                                    <p className="text-sm text-gray-700 mb-2 line-clamp-2">{image.caption}</p>
                                )}
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-500">Thứ tự: {image.display_order}</span>
                                    <button
                                        onClick={() => handleDelete(image.image_id)}
                                        className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                                        title="Xóa"
                                    >
                                        <i className="fas fa-trash text-xs"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ImageGallery;
