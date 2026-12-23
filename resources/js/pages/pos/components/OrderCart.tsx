import { Minus, Plus, Receipt, ShoppingBag, Trash2 } from 'lucide-react';

import CustomBadge from '@/components/custom/custom-badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

import type { CartItem } from './types';

interface OrderCartProps {
    cart: CartItem[];
    itemCount: number;
    subtotal: number;
    tax: number;
    total: number;
    taxRate: number;
    formatCurrency: (amount: number) => string;
    onClear: () => void;
    onUpdateQuantity: (id: number, delta: number) => void;
    onCheckout: () => void;
}

export function OrderCart({
    cart,
    itemCount,
    subtotal,
    tax,
    total,
    taxRate,
    formatCurrency,
    onClear,
    onUpdateQuantity,
    onCheckout,
}: OrderCartProps) {
    return (
        <>
            <div className="flex items-center justify-between border-b px-3 py-2.5">
                <div className="flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Current order</h2>
                    <CustomBadge variant="secondary">{itemCount}</CustomBadge>
                </div>
                {cart.length > 0 && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 text-xs text-destructive hover:text-destructive"
                        onClick={onClear}
                    >
                        Clear order
                    </Button>
                )}
            </div>

            <ScrollArea className="min-h-0 flex-1">
                {cart.length === 0 ? (
                    <div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                            <Receipt className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <p className="text-sm font-medium">
                            Your order is empty
                        </p>
                        <p className="mt-1 max-w-52 text-xs leading-relaxed text-muted-foreground">
                            Choose a product from the catalog to start a new
                            transaction.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y px-3">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-2.5 py-2.5"
                            >
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium">
                                        {item.name}
                                    </p>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        {formatCurrency(item.price)} each
                                    </p>
                                    <p className="mt-1 text-xs font-semibold tabular-nums">
                                        {formatCurrency(item.price * item.qty)}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-1">
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        className="h-8 w-8"
                                        aria-label={`Decrease ${item.name} quantity`}
                                        onClick={() =>
                                            onUpdateQuantity(item.id, -1)
                                        }
                                    >
                                        <Minus className="h-3.5 w-3.5" />
                                    </Button>
                                    <span className="w-6 text-center text-sm font-medium tabular-nums">
                                        {item.qty}
                                    </span>
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        className="h-8 w-8"
                                        aria-label={`Increase ${item.name} quantity`}
                                        disabled={item.qty >= item.stock}
                                        onClick={() =>
                                            onUpdateQuantity(item.id, 1)
                                        }
                                    >
                                        <Plus className="h-3.5 w-3.5" />
                                    </Button>
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                        aria-label={`Remove ${item.name}`}
                                        onClick={() =>
                                            onUpdateQuantity(item.id, -item.qty)
                                        }
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </ScrollArea>

            <div className="space-y-2.5 border-t bg-muted/20 p-3">
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                        <span>Subtotal</span>
                        <span className="tabular-nums">
                            {formatCurrency(subtotal)}
                        </span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                        <span>Tax ({Math.round(taxRate * 100)}%)</span>
                        <span className="tabular-nums">
                            {formatCurrency(tax)}
                        </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between text-base font-semibold">
                        <span>Total due</span>
                        <span className="text-lg tabular-nums">
                            {formatCurrency(total)}
                        </span>
                    </div>
                </div>
                <Button
                    className="h-10 w-full"
                    disabled={cart.length === 0}
                    onClick={onCheckout}
                >
                    Continue to payment
                    <span className="ml-auto tabular-nums">
                        {formatCurrency(total)}
                    </span>
                </Button>
            </div>
        </>
    );
}
