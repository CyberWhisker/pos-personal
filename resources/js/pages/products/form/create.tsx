import { store as storeProduct } from '@/actions/App/Http/Controllers/ProductController';
import { CustomDialog } from '@/components/custom/custom-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Form } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { CategoryOption } from './types';

type Props = {
    categories: CategoryOption[];
};

export default function CreateProductDialog({ categories }: Props) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    function handleOpenChange(nextOpen: boolean) {
        setOpen(nextOpen);
    }

    return (
        <CustomDialog
            trigger={
                <Button>
                    <Plus />
                    Add product
                </Button>
            }
            title="Add product"
            description="Create a product for your inventory."
            open={open}
            setOpen={handleOpenChange}
            action={
                <Button
                    type="submit"
                    form="create-product-form"
                    disabled={processing || categories.length === 0}
                >
                    {processing ? 'Creating...' : 'Create product'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id="create-product-form"
                action={storeProduct()}
                resetOnSuccess
                transform={(data) => ({
                    ...data,
                    is_active: data.is_active === '1',
                })}
                onStart={() => setProcessing(true)}
                onFinish={() => setProcessing(false)}
                onSuccess={() => setOpen(false)}
                className="grid gap-4 py-2"
            >
                {({ errors }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="create-product-name">Name</Label>
                            <Input
                                id="create-product-name"
                                name="name"
                                autoComplete="off"
                                defaultValue=""
                                aria-invalid={Boolean(errors.name)}
                                required
                            />
                            {errors.name && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="create-product-category">
                                Category
                            </Label>
                            <Select name="category_id" required>
                                <SelectTrigger
                                    id="create-product-category"
                                    aria-invalid={Boolean(errors.category_id)}
                                    className="w-full"
                                >
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {categories.map((category) => (
                                            <SelectItem
                                                key={category.id}
                                                value={String(category.id)}
                                            >
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            {errors.category_id && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.category_id}
                                </p>
                            )}
                            {categories.length === 0 && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    Create a category before adding products.
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="create-product-bar-code">
                                Barcode
                            </Label>
                            <Input
                                id="create-product-bar-code"
                                name="bar_code"
                                autoComplete="off"
                                maxLength={64}
                                defaultValue=""
                                aria-invalid={Boolean(errors.bar_code)}
                            />
                            {errors.bar_code && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.bar_code}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="create-product-image">
                                Product image
                            </Label>
                            <Input
                                id="create-product-image"
                                name="image"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                aria-invalid={Boolean(errors.image)}
                            />
                            <p className="text-xs text-muted-foreground">
                                JPG, PNG, or WebP. Maximum file size: 2 MB.
                            </p>
                            {errors.image && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.image}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="create-product-price">Price</Label>
                            <Input
                                id="create-product-price"
                                name="price"
                                type="number"
                                min="0"
                                step="0.01"
                                defaultValue=""
                                aria-invalid={Boolean(errors.price)}
                                required
                            />
                            {errors.price && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.price}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="create-product-stock-qty">
                                Stock quantity
                            </Label>
                            <Input
                                id="create-product-stock-qty"
                                name="stock_qty"
                                type="number"
                                min="0"
                                step="1"
                                defaultValue="0"
                                aria-invalid={Boolean(errors.stock_qty)}
                                required
                            />
                            {errors.stock_qty && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.stock_qty}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="create-product-active"
                                name="is_active"
                                value="1"
                                defaultChecked
                            />
                            <Label htmlFor="create-product-active">
                                Active
                            </Label>
                            {errors.is_active && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.is_active}
                                </p>
                            )}
                        </div>
                    </>
                )}
            </Form>
        </CustomDialog>
    );
}
