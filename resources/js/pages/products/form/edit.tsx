import { update as updateProduct } from '@/actions/App/Http/Controllers/ProductController';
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
import { Pencil } from 'lucide-react';
import { useState } from 'react';
import type { CategoryOption, ProductRecord } from './types';

type Props = {
    product: ProductRecord;
    categories: CategoryOption[];
};

export default function EditProductDialog({ product, categories }: Props) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    return (
        <CustomDialog
            trigger={
                <Button
                    variant="outline"
                    size="icon"
                    aria-label={`Edit ${product.name}`}
                >
                    <Pencil />
                </Button>
            }
            title="Edit product"
            description={`Update the details for ${product.name}.`}
            open={open}
            setOpen={setOpen}
            action={
                <Button
                    type="submit"
                    form={`edit-product-${product.id}`}
                    disabled={processing}
                >
                    {processing ? 'Saving...' : 'Save changes'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id={`edit-product-${product.id}`}
                action={updateProduct.url(product.id)}
                method="post"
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
                        <input type="hidden" name="_method" value="PUT" />

                        <div className="grid gap-2">
                            <Label htmlFor={`product-name-${product.id}`}>
                                Name
                            </Label>
                            <Input
                                id={`product-name-${product.id}`}
                                name="name"
                                autoComplete="off"
                                defaultValue={product.name}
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
                            <Label htmlFor={`product-category-${product.id}`}>
                                Category
                            </Label>
                            <Select
                                name="category_id"
                                defaultValue={product.category_id?.toString()}
                                required
                            >
                                <SelectTrigger
                                    id={`product-category-${product.id}`}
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
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor={`product-bar-code-${product.id}`}>
                                Barcode
                            </Label>
                            <Input
                                id={`product-bar-code-${product.id}`}
                                name="bar_code"
                                autoComplete="off"
                                maxLength={64}
                                defaultValue={product.bar_code ?? ''}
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
                            <Label htmlFor={`product-image-${product.id}`}>
                                Product image
                            </Label>
                            {product.image_url && (
                                <img
                                    src={product.image_url}
                                    alt={`${product.name} current product image`}
                                    className="h-20 w-20 rounded-md border object-cover"
                                />
                            )}
                            <Input
                                id={`product-image-${product.id}`}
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
                            <Label htmlFor={`product-price-${product.id}`}>
                                Price
                            </Label>
                            <Input
                                id={`product-price-${product.id}`}
                                name="price"
                                type="number"
                                min="0"
                                step="0.01"
                                defaultValue={product.price}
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

                        <div className="flex items-center gap-2">
                            <Checkbox
                                id={`product-active-${product.id}`}
                                name="is_active"
                                value="1"
                                defaultChecked={product.is_active}
                                aria-invalid={Boolean(errors.is_active)}
                            />
                            <Label htmlFor={`product-active-${product.id}`}>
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
