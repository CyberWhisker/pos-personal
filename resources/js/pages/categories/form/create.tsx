import { store as storeCategory } from '@/actions/App/Http/Controllers/CategoryController';
import { CustomDialog } from '@/components/custom/custom-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';

export default function CreateCategoryDialog() {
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
                    Add category
                </Button>
            }
            title="Add category"
            description="Create a product category."
            open={open}
            setOpen={handleOpenChange}
            action={
                <Button
                    type="submit"
                    form="create-category-form"
                    disabled={processing}
                >
                    {processing ? 'Creating...' : 'Create category'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id="create-category-form"
                action={storeCategory()}
                resetOnSuccess
                transform={(data) => ({
                    ...data,
                    is_active: data.is_active === '1',
                })}
                onStart={() => setProcessing(true)}
                onFinish={() => setProcessing(false)}
                onSuccess={() => {
                    setOpen(false);
                }}
                className="grid gap-4 py-2"
            >
                {({ errors }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="create-category-name">Name</Label>
                            <Input
                                id="create-category-name"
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

                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="create-category-active"
                                name="is_active"
                                value="1"
                                defaultChecked={true}
                            />
                            <Label htmlFor="create-category-active">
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
