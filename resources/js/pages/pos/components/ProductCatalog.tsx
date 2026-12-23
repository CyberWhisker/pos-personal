import { Image as ImageIcon, PackageSearch, Search, X } from 'lucide-react';

import CustomBadge from '@/components/custom/custom-badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

import { BarcodeScannerDialog } from './BarcodeScannerDialog';
import type { CartItem, Product } from './types';

interface ProductCatalogProps {
    products: Product[];
    allProducts: Product[];
    categories: string[];
    category: string;
    query: string;
    cart: CartItem[];
    formatCurrency: (amount: number) => string;
    onCategoryChange: (category: string) => void;
    onQueryChange: (query: string) => void;
    onAddToCart: (product: Product) => void;
    onResetFilters: () => void;
}

export function ProductCatalog({
    products,
    allProducts,
    categories,
    category,
    query,
    cart,
    formatCurrency,
    onCategoryChange,
    onQueryChange,
    onAddToCart,
    onResetFilters,
}: ProductCatalogProps) {
    return (
        <>
            <div className="mb-3 space-y-2">
                <div className="flex items-center gap-2">
                    <div className="relative min-w-0 max-w-2xl flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={query}
                            onChange={(event) =>
                                onQueryChange(event.target.value)
                            }
                            placeholder="Search by product name or SKU..."
                            className="h-9 bg-background pl-9"
                            aria-label="Search products"
                        />
                        {query && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute top-1/2 right-1 h-8 w-8 -translate-y-1/2"
                                onClick={() => onQueryChange('')}
                                aria-label="Clear search"
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                    <BarcodeScannerDialog
                        products={allProducts}
                        cart={cart}
                        onAddToCart={onAddToCart}
                    />
                </div>

                <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
                    {categories.map((entry) => (
                        <Button
                            key={entry}
                            size="sm"
                            variant={category === entry ? 'default' : 'outline'}
                            className="shrink-0 rounded-full"
                            onClick={() => onCategoryChange(entry)}
                        >
                            {entry}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="mb-2 flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-sm font-semibold">Product catalog</h2>
                    <p className="text-xs text-muted-foreground">
                        {products.length}{' '}
                        {products.length === 1 ? 'product' : 'products'}{' '}
                        available
                    </p>
                </div>
                {query && (
                    <Button
                        variant="link"
                        size="sm"
                        className="h-auto px-0"
                        onClick={onResetFilters}
                    >
                        Reset filters
                    </Button>
                )}
            </div>

            <ScrollArea className="min-h-0 flex-1">
                {products.length === 0 ? (
                    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed bg-background/60 px-6 text-center">
                        <PackageSearch className="mb-3 h-9 w-9 text-muted-foreground" />
                        <p className="text-sm font-medium">No products found</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Try another product name, SKU, or category.
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            className="mt-4"
                            onClick={onResetFilters}
                        >
                            Clear filters
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(145px,1fr))] gap-2 pb-2 sm:grid-cols-[repeat(auto-fill,minmax(165px,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(175px,1fr))]">
                        {products.map((product) => {
                            const lowStock =
                                product.stock > 0 && product.stock <= 10;
                            const outOfStock = product.stock <= 0;
                            const quantityInCart =
                                cart.find((item) => item.id === product.id)
                                    ?.qty ?? 0;

                            return (
                                <button
                                    key={product.id}
                                    type="button"
                                    onClick={() => onAddToCart(product)}
                                    disabled={
                                        outOfStock ||
                                        quantityInCart >= product.stock
                                    }
                                    className="group flex min-w-0 flex-col overflow-hidden rounded-lg border bg-card text-left transition-colors hover:border-primary/60 hover:bg-accent/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-55"
                                >
                                    <div className="relative flex aspect-[5/3] w-full items-center justify-center overflow-hidden bg-muted">
                                        {product.image_url ? (
                                            <img
                                                src={product.image_url}
                                                alt={product.name}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                                            />
                                        ) : (
                                            <ImageIcon className="h-7 w-7 text-muted-foreground/50" />
                                        )}
                                        <CustomBadge
                                            variant={
                                                outOfStock
                                                    ? 'destructive'
                                                    : lowStock
                                                      ? 'warning'
                                                      : 'secondary'
                                            }
                                            className="absolute top-1.5 right-1.5 border bg-background/90 px-1.5 py-0 text-[9px] shadow-sm backdrop-blur"
                                        >
                                            {outOfStock
                                                ? 'Out'
                                                : `${product.stock} left`}
                                        </CustomBadge>
                                        {quantityInCart > 0 && (
                                            <CustomBadge className="absolute top-1.5 left-1.5 px-1.5 py-0 text-[9px]">
                                                {quantityInCart} in order
                                            </CustomBadge>
                                        )}
                                    </div>
                                    <div className="flex min-w-0 flex-1 flex-col p-2.5">
                                        <span className="truncate font-mono text-[9px] text-muted-foreground">
                                            {product.sku}
                                        </span>
                                        <p className="mt-0.5 line-clamp-2 min-h-8 text-xs leading-4 font-medium group-hover:text-primary sm:text-[13px]">
                                            {product.name}
                                        </p>
                                        <div className="mt-2 flex items-center justify-between gap-1">
                                            <span className="truncate text-[11px] text-muted-foreground">
                                                {product.category}
                                            </span>
                                            <span className="shrink-0 text-xs font-semibold tabular-nums">
                                                {formatCurrency(product.price)}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                )}
            </ScrollArea>
        </>
    );
}
