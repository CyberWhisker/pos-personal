import { update as updateCategory } from '@/actions/App/Http/Controllers/CategoryController';
import { CustomDialog } from '@/components/custom/custom-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { useState } from 'react';
import type { CategoryRecord } from './types';

type Props = {
    category: CategoryRecord;
};

export default function EditCategoryDialog({ category }: Props) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    return (
        <CustomDialog
            trigger={
                <Button
                    variant="outline"
                    size="icon"
                    aria-label={`Edit ${category.name}`}
                >
                    <Pencil />
                </Button>
            }
            title="Edit category"
            description={`Update the details for ${category.name}.`}
            open={open}
            setOpen={setOpen}
            action={
                <Button
                    type="submit"
                    form={`edit-category-${category.id}`}
                    disabled={processing}
                >
                    {processing ? 'Saving...' : 'Save changes'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id={`edit-category-${category.id}`}
                action={updateCategory(category.id)}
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
                            <Label htmlFor={`category-name-${category.id}`}>
                                Name
                            </Label>
                            <Input
                                id={`category-name-${category.id}`}
                                name="name"
                                autoComplete="off"
                                defaultValue={category.name}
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

                        <div className="flex items-center gap-2">
                            <Checkbox
                                id={`category-active-${category.id}`}
                                name="is_active"
                                value="1"
                                defaultChecked={Boolean(category.is_active)}
                                aria-invalid={Boolean(errors.is_active)}
                            />
                            <Label htmlFor={`category-active-${category.id}`}>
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
