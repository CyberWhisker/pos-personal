import { updateStock as updateProductStock } from '@/actions/App/Http/Controllers/ProductController';
import { CustomDialog } from '@/components/custom/custom-dialog';
import { Button } from '@/components/ui/button';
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
import { PackagePlus } from 'lucide-react';
import { useState } from 'react';
import type { ProductRecord } from './types';

type Props = {
    product: ProductRecord;
};

export default function UpdateStockDialog({ product }: Props) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);
    const formId = `update-stock-${product.id}`;

    return (
        <CustomDialog
            trigger={
                <Button
                    variant="outline"
                    size="icon"
                    aria-label={`Update stock for ${product.name}`}
                >
                    <PackagePlus />
                </Button>
            }
            title="Update product stock"
            description="Restock adds the entered quantity. Adjustment sets the product's total stock to that quantity."
            open={open}
            setOpen={setOpen}
            action={
                <Button
                    type="submit"
                    form={formId}
                    disabled={processing}
                >
                    {processing ? 'Saving...' : 'Save stock movement'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id={formId}
                action={updateProductStock(product.id)}
                resetOnSuccess
                onStart={() => setProcessing(true)}
                onFinish={() => setProcessing(false)}
                onSuccess={() => setOpen(false)}
                className="grid gap-4 py-2"
            >
                {({ errors }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor={`stock-movement-type-${product.id}`}>
                                Movement type
                            </Label>
                            <Select
                                name="movement_type"
                                defaultValue="restock"
                                required
                            >
                                <SelectTrigger
                                    id={`stock-movement-type-${product.id}`}
                                    aria-invalid={Boolean(errors.movement_type)}
                                    className="w-full"
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectItem value="restock">
                                            Restock
                                        </SelectItem>
                                        <SelectItem value="adjustment">
                                            Adjustment
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            {errors.movement_type && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.movement_type}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor={`stock-movement-quantity-${product.id}`}>
                                Quantity
                            </Label>
                            <Input
                                id={`stock-movement-quantity-${product.id}`}
                                name="quantity"
                                type="number"
                                min="0"
                                step="1"
                                defaultValue=""
                                aria-invalid={Boolean(errors.quantity)}
                                required
                            />
                            {errors.quantity && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.quantity}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor={`stock-movement-reason-${product.id}`}>
                                Reason
                            </Label>
                            <Input
                                id={`stock-movement-reason-${product.id}`}
                                name="reason"
                                autoComplete="off"
                                maxLength={1000}
                                aria-invalid={Boolean(errors.reason)}
                            />
                            {errors.reason && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.reason}
                                </p>
                            )}
                        </div>
                    </>
                )}
            </Form>
        </CustomDialog>
    );
}
