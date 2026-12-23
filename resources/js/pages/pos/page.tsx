import { useEffect, useMemo, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { ShoppingBag } from 'lucide-react';

import PosController from '@/actions/App/Http/Controllers/PosController';
import CustomBadge from '@/components/custom/custom-badge';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

import { CheckoutDialog } from './components/CheckoutDialog';
import { OrderCart } from './components/OrderCart';
import { PosHeader } from './components/PosHeader';
import { ProductCatalog } from './components/ProductCatalog';
import { SaleConfirmationDialog } from './components/SaleConfirmationDialog';
import type {
    CartItem,
    HeldOrder,
    PaymentMethod,
    PosPageProps,
    Product,
    SaleReceipt,
} from './components/types';

interface SaleSubmission {
    items: {
        product_id: number;
        quantity: number;
    }[];
    payment_method: PaymentMethod;
    amount_tendered: string | null;
}

export default function PosIndex({
    products,
    taxRate,
    currency,
    flash,
}: PosPageProps) {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [heldOrders, setHeldOrders] = useState<HeldOrder[]>([]);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
    const [cashTendered, setCashTendered] = useState('');
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [heldOpen, setHeldOpen] = useState(false);
    const [lastReceipt, setLastReceipt] = useState<SaleReceipt | null>(null);
    const saleForm = useForm<SaleSubmission>({
        items: [],
        payment_method: 'cash',
        amount_tendered: null,
    });

    useEffect(() => {
        if (flash?.data) {
            setLastReceipt(flash.data);
        }
    }, [flash?.data]);

    const categories = useMemo(
        () => [
            'All',
            ...Array.from(new Set(products.map((product) => product.category))),
        ],
        [products],
    );

    const filteredProducts = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        return products.filter((product) => {
            const matchesCategory =
                category === 'All' || product.category === category;
            const matchesQuery =
                !normalizedQuery ||
                product.name.toLowerCase().includes(normalizedQuery) ||
                product.sku.toLowerCase().includes(normalizedQuery);

            return matchesCategory && matchesQuery;
        });
    }, [products, query, category]);

    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = subtotal * taxRate;
    const total = subtotal + tax;
    const tenderedAmount = Number.parseFloat(cashTendered) || 0;
    const changeDue =
        paymentMethod === 'cash' ? Math.max(0, tenderedAmount - total) : 0;
    const canComplete =
        cart.length > 0 &&
        (paymentMethod !== 'cash' || tenderedAmount >= total);

    const formatCurrency = (amount: number) =>
        `${currency}${amount.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    const addToCart = (product: Product) => {
        if (product.stock <= 0) {
            return;
        }

        setCart((current) => {
            const existing = current.find((item) => item.id === product.id);

            if (existing) {
                if (existing.qty >= product.stock) {
                    return current;
                }

                return current.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item,
                );
            }

            return [...current, { ...product, qty: 1 }];
        });
    };

    const updateQuantity = (id: number, delta: number) => {
        setCart((current) =>
            current
                .map((item) => {
                    if (item.id !== id) {
                        return item;
                    }

                    const product = products.find((entry) => entry.id === id);
                    const nextQty = item.qty + delta;

                    return {
                        ...item,
                        qty: Math.min(nextQty, product?.stock ?? item.stock),
                    };
                })
                .filter((item) => item.qty > 0),
        );
    };

    const holdCurrentOrder = () => {
        if (cart.length === 0) {
            return;
        }

        const id = `HOLD-${Date.now().toString().slice(-4)}`;
        setHeldOrders((current) => [
            {
                id,
                label: `${itemCount} ${itemCount === 1 ? 'item' : 'items'}`,
                createdAt: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
                items: cart,
            },
            ...current,
        ]);
        setCart([]);
        setCartOpen(false);
    };

    const resumeOrder = (order: HeldOrder) => {
        setCart(order.items);
        setHeldOrders((current) =>
            current.filter((entry) => entry.id !== order.id),
        );
        setHeldOpen(false);
        setCartOpen(true);
    };

    const completeSale = () => {
        saleForm.transform(() => ({
            items: cart.map((item) => ({
                product_id: item.id,
                quantity: item.qty,
            })),
            payment_method: paymentMethod,
            amount_tendered: paymentMethod === 'cash' ? cashTendered : null,
        }));
        saleForm.submit(PosController.store(), {
            preserveScroll: true,
            onSuccess: () => {
                setCart([]);
                setCashTendered('');
                setCheckoutOpen(false);
                setCartOpen(false);
            },
        });
    };

    const resetFilters = () => {
        setQuery('');
        setCategory('All');
    };

    const renderOrderCart = () => (
        <OrderCart
            cart={cart}
            itemCount={itemCount}
            subtotal={subtotal}
            tax={tax}
            total={total}
            taxRate={taxRate}
            formatCurrency={formatCurrency}
            onClear={() => setCart([])}
            onUpdateQuantity={updateQuantity}
            onCheckout={() => {
                setCashTendered(Math.ceil(total).toString());
                setCheckoutOpen(true);
            }}
        />
    );

    return (
        <>
            <Head title="POS Terminal" />

            <main className="h-full bg-muted/30">
                <div className="mx-auto flex h-full max-h-200 w-full max-w-[1920px] flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,360px)]">
                    <section className="flex min-h-0 min-w-0 flex-1 flex-col p-3 pb-20 sm:p-4 sm:pb-24 lg:p-5 lg:pb-5">
                        <PosHeader
                            heldOrders={heldOrders}
                            heldOrdersOpen={heldOpen}
                            canHoldOrder={cart.length > 0}
                            onHoldOrder={holdCurrentOrder}
                            onHeldOrdersOpenChange={setHeldOpen}
                            onResumeOrder={resumeOrder}
                        />
                        <ProductCatalog
                            products={filteredProducts}
                            allProducts={products}
                            categories={categories}
                            category={category}
                            query={query}
                            cart={cart}
                            formatCurrency={formatCurrency}
                            onCategoryChange={setCategory}
                            onQueryChange={setQuery}
                            onAddToCart={addToCart}
                            onResetFilters={resetFilters}
                        />
                    </section>

                    <aside className="hidden min-h-0 flex-col border-l bg-background lg:flex">
                        {renderOrderCart()}
                    </aside>
                </div>

                <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 p-3 shadow-lg backdrop-blur lg:hidden">
                    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
                        <SheetTrigger asChild>
                            <Button
                                className="h-12 w-full justify-between"
                                disabled={cart.length === 0}
                            >
                                <span className="flex items-center gap-2">
                                    <ShoppingBag className="h-4 w-4" />
                                    View order
                                    <CustomBadge variant="secondary">
                                        {itemCount}
                                    </CustomBadge>
                                </span>
                                <span className="tabular-nums">
                                    {formatCurrency(total)}
                                </span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="bottom"
                            className="flex h-[85dvh] flex-col p-0"
                        >
                            <SheetHeader className="px-4 pt-4">
                                <SheetTitle>Current order</SheetTitle>
                            </SheetHeader>
                            {renderOrderCart()}
                        </SheetContent>
                    </Sheet>
                    {cart.length === 0 && (
                        <p className="pt-1 text-center text-[11px] text-muted-foreground">
                            Add products to begin an order.
                        </p>
                    )}
                </div>
            </main>

            <CheckoutDialog
                open={checkoutOpen}
                total={total}
                paymentMethod={paymentMethod}
                cashTendered={cashTendered}
                tenderedAmount={tenderedAmount}
                changeDue={changeDue}
                canComplete={canComplete}
                processing={saleForm.processing}
                formatCurrency={formatCurrency}
                onOpenChange={setCheckoutOpen}
                onPaymentMethodChange={setPaymentMethod}
                onCashTenderedChange={setCashTendered}
                onCompleteSale={completeSale}
            />
            <SaleConfirmationDialog
                receipt={lastReceipt}
                formatCurrency={formatCurrency}
                onClose={() => setLastReceipt(null)}
            />
        </>
    );
}
