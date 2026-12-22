import CustomAlertDialog from '@/components/custom/custom-alert-dialog';
import { Button } from '@/components/ui/button';
import { Form } from '@inertiajs/react';
import { Trash } from 'lucide-react';
import { useState } from 'react';
import type { CategoryRecord } from './types';
import { destroy as destroyCategory } from '@/actions/App/Http/Controllers/CategoryController';

type Props = {
    category: CategoryRecord;
};

export default function DeleteCategoryDialog({ category }: Props) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    return (
        <CustomAlertDialog
            trigger={
                <Button
                    variant="destructive"
                    size="icon"
                    aria-label={`Delete ${category.name}`}
                >
                    <Trash />
                </Button>
            }
            title="Delete category?"
            description={`This will permanently delete the ${category.name} category.`}
            open={open}
            setOpen={setOpen}
            action={
                <Button
                    variant="destructive"
                    type="submit"
                    form={`delete-category-${category.id}`}
                    disabled={processing}
                >
                    {processing ? 'Deleting...' : 'Delete category'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id={`delete-category-${category.id}`}
                action={destroyCategory(category.id)}
                onStart={() => setProcessing(true)}
                onFinish={() => setProcessing(false)}
                onSuccess={() => setOpen(false)}
            >
                {({ errors }) =>
                    errors.category ? (
                        <p className="text-sm text-destructive" role="alert">
                            {errors.category}
                        </p>
                    ) : null
                }
            </Form>
        </CustomAlertDialog>
    );
}
