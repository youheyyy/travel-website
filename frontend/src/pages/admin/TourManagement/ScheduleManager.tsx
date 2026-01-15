import React, { useState } from 'react';
import scheduleService from '../../../services/scheduleService';
import { TourSchedule, ScheduleFormData } from '../../../types/tour.types';

interface Props {
    tourId: number;
    schedules: TourSchedule[];
    onUpdate: () => void;
}

const ScheduleManager: React.FC<Props> = ({ tourId, schedules, onUpdate }) => {
    const [showForm, setShowForm] = useState(false);
    const [editingSchedule, setEditingSchedule] = useState<TourSchedule | null>(null);
    const [formData, setFormData] = useState<ScheduleFormData>({
        tour_id: tourId,
        departure_date: '',
        return_date: '',
        available_slots: 20,
        booked_slots: 0,
        status: 'available',
        guide_id: undefined,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: e.target.type === 'number' ? parseInt(value) || 0 : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (editingSchedule) {
                await scheduleService.updateSchedule(editingSchedule.schedule_id, formData);
                alert('Cập nhật lịch trình thành công!');
            } else {
                await scheduleService.createSchedule(formData);
                alert('Thêm lịch trình thành công!');
            }

            setShowForm(false);
            setEditingSchedule(null);
            resetForm();
            onUpdate();
        } catch (err: any) {
            alert('Lỗi: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleEdit = (schedule: TourSchedule) => {
        setEditingSchedule(schedule);
        setFormData({
            tour_id: tourId,
            departure_date: schedule.departure_date.split('T')[0],
            return_date: schedule.return_date.split('T')[0],
            available_slots: schedule.available_slots,
            booked_slots: schedule.booked_slots,
            status: schedule.status,
            guide_id: schedule.guide_id,
        });
        setShowForm(true);
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa lịch trình này?')) {
            return;
        }

        try {
            await scheduleService.deleteSchedule(id);
            alert('Xóa lịch trình thành công!');
            onUpdate();
        } catch (err: any) {
            alert('Lỗi: ' + err.message);
        }
    };

    const resetForm = () => {
        setFormData({
            tour_id: tourId,
            departure_date: '',
            return_date: '',
            available_slots: 20,
            booked_slots: 0,
            status: 'available',
            guide_id: undefined,
        });
    };

    const cancelEdit = () => {
        setShowForm(false);
        setEditingSchedule(null);
        resetForm();
    };

    const getStatusBadge = (status: string) => {
        const badges: any = {
            available: { label: 'Còn chỗ', className: 'bg-green-500' },
            full: { label: 'Hết chỗ', className: 'bg-red-500' },
            cancelled: { label: 'Đã hủy', className: 'bg-gray-500' },
        };
        const badge = badges[status] || { label: status, className: 'bg-gray-400' };
        return (
            <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${badge.className}`}>
                {badge.label}
            </span>
        );
    };

    return (
        <div className="mt-6 bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Quản lý Lịch trình</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                    {showForm ? 'Đóng' : '+ Thêm lịch trình'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="text-lg font-medium text-gray-800 mb-4">
                        {editingSchedule ? 'Chỉnh sửa lịch trình' : 'Thêm lịch trình mới'}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ngày khởi hành <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                name="departure_date"
                                value={formData.departure_date}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ngày về <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                name="return_date"
                                value={formData.return_date}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Số chỗ</label>
                            <input
                                type="number"
                                name="available_slots"
                                value={formData.available_slots}
                                onChange={handleChange}
                                min="1"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Đã đặt</label>
                            <input
                                type="number"
                                name="booked_slots"
                                value={formData.booked_slots}
                                onChange={handleChange}
                                min="0"
                                disabled={!editingSchedule}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            >
                                <option value="available">Còn chỗ</option>
                                <option value="full">Hết chỗ</option>
                                <option value="cancelled">Đã hủy</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={cancelEdit}
                            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                            {editingSchedule ? 'Cập nhật' : 'Thêm'}
                        </button>
                    </div>
                </form>
            )}

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Ngày khởi hành</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Ngày về</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Số chỗ</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Đã đặt</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Còn lại</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Trạng thái</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Hành động</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {schedules.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="px-4 py-6 text-center text-gray-500 italic">
                                    Chưa có lịch trình nào
                                </td>
                            </tr>
                        ) : (
                            schedules.map((schedule) => (
                                <tr key={schedule.schedule_id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-sm text-gray-700">
                                        {new Date(schedule.departure_date).toLocaleDateString('vi-VN')}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-700">
                                        {new Date(schedule.return_date).toLocaleDateString('vi-VN')}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-700">{schedule.available_slots}</td>
                                    <td className="px-4 py-3 text-sm text-gray-700">{schedule.booked_slots}</td>
                                    <td className="px-4 py-3 text-sm text-gray-700 font-medium">
                                        {schedule.available_slots - schedule.booked_slots}
                                    </td>
                                    <td className="px-4 py-3">{getStatusBadge(schedule.status)}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(schedule)}
                                                className="p-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                                                title="Chỉnh sửa"
                                            >
                                                <i className="fas fa-edit text-sm"></i>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(schedule.schedule_id)}
                                                className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                                                title="Xóa"
                                            >
                                                <i className="fas fa-trash text-sm"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ScheduleManager;
