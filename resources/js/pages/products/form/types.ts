export type CategoryOption = {
    id: number;
    name: string;
};

export type ProductRecord = {
    id: number;
    bar_code: string | null;
    category_id: number | null;
    category: CategoryOption | null;
    image_url: string | null;
    name: string;
    price: string;
    stock_qty: number;
    is_active: boolean;
    created_at: string;
};
