export interface Tour {
    tour_id: number;
    tour_code: string;
    title: string;
    category_id: number;
    category_name?: string;
    destination_id: number;
    destination_name?: string;
    destination_country?: string;
    description: string;
    duration_days: number;
    duration_nights: number;
    max_participants: number;
    min_participants: number;
    price_adult: number;
    price_child: number;
    price_infant: number;
    discount_percentage: number;
    featured_image: string;
    status: 'draft' | 'published' | 'archived';
    created_by: number;
    created_by_username?: string;
    created_at: string;
    updated_at: string;
    images?: TourImage[];
}

export interface TourSchedule {
    schedule_id: number;
    tour_id: number;
    tour_title?: string;
    tour_code?: string;
    departure_date: string;
    return_date: string;
    available_slots: number;
    booked_slots: number;
    status: 'available' | 'full' | 'cancelled';
    guide_id?: number;
    guide_username?: string;
    guide_fullname?: string;
    created_at: string;
    updated_at: string;
}

export interface TourImage {
    image_id: number;
    tour_id: number;
    image_url: string;
    caption?: string;
    display_order: number;
    uploaded_by: number;
    uploaded_by_username?: string;
    created_at: string;
}

export interface TourCategory {
    category_id: number;
    category_name: string;
    description?: string;
    icon_url?: string;
    created_at: string;
}

export interface Destination {
    destination_id: number;
    name: string;
    country: string;
    city?: string;
    description?: string;
    image_url?: string;
    is_popular: boolean;
    created_by?: number;
    created_at: string;
    updated_at: string;
}

export interface TourFormData {
    tour_code: string;
    title: string;
    category_id: number;
    destination_id: number;
    description: string;
    duration_days: number;
    duration_nights: number;
    max_participants: number;
    min_participants: number;
    price_adult: number;
    price_child: number;
    price_infant: number;
    discount_percentage: number;
    featured_image: string;
    status: 'draft' | 'published' | 'archived';
}

export interface TourFilters {
    status?: 'draft' | 'published' | 'archived';
    category_id?: number;
    destination_id?: number;
    search?: string;
    limit?: number;
}

export interface ScheduleFormData {
    tour_id: number;
    departure_date: string;
    return_date: string;
    available_slots: number;
    booked_slots?: number;
    status?: 'available' | 'full' | 'cancelled';
    guide_id?: number;
}

export interface ImageUploadData {
    tour_id: number;
    image_url: string;
    caption?: string;
    display_order?: number;
}
