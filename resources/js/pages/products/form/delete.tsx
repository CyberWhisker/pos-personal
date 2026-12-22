import { destroy as destroyProduct } from '@/actions/App/Http/Controllers/ProductController';
import CustomAlertDialog from '@/components/custom/custom-alert-dialog';
import { Button } from '@/components/ui/button';
import { Form } from '@inertiajs/react';
import { Trash } from 'lucide-react';
import { useState } from 'react';
import type { ProductRecord } from './types';

type Props = {
    product: ProductRecord;
};

export default function DeleteProductDialog({ product }: Props) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    return (
        <CustomAlertDialog
            trigger={
                <Button
                    variant="destructive"
                    size="icon"
                    aria-label={`Delete ${product.name}`}
                >
                    <Trash />
                </Button>
            }
            title="Delete product?"
            description={`This will permanently delete ${product.name}.`}
            open={open}
            setOpen={setOpen}
            action={
                <Button
                    variant="destructive"
                    type="submit"
                    form={`delete-product-${product.id}`}
                    disabled={processing}
                >
                    {processing ? 'Deleting...' : 'Delete product'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id={`delete-product-${product.id}`}
                action={destroyProduct(product.id)}
                onStart={() => setProcessing(true)}
                onFinish={() => setProcessing(false)}
                onSuccess={() => setOpen(false)}
            >
                {null}
            </Form>
        </CustomAlertDialog>
    );
}
