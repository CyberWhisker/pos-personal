export interface Product {
    id: number;
    sku: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    /** Optional public/storage URL for the product thumbnail. */
    image_url?: string | null;
}

export interface CartItem extends Product {
    qty: number;
}

export interface HeldOrder {
    id: string;
    label: string;
    createdAt: string;
    items: CartItem[];
}

export interface PosPageProps {
    products: Product[];
    taxRate: number;
    currency: string;
    flash?: {
        data?: SaleReceipt | null;
    };
}

export type PaymentMethod = 'cash' | 'ewallet';

export interface SaleReceipt {
    orderNo: string;
    total: number;
    change: number;
    method: PaymentMethod;
}
