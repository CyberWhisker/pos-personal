import { store as storeUser } from '@/actions/App/Http/Controllers/UserController';
import { CustomDialog } from '@/components/custom/custom-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';

export default function CreateUserDialog() {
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
                    Add user
                </Button>
            }
            title="Add user"
            description="Create a staff account pending approval."
            open={open}
            setOpen={handleOpenChange}
            action={
                <Button
                    type="submit"
                    form="create-user-form"
                    disabled={processing}
                >
                    {processing ? 'Creating...' : 'Create user'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id="create-user-form"
                action={storeUser()}
                resetOnSuccess
                onStart={() => setProcessing(true)}
                onFinish={() => setProcessing(false)}
                onSuccess={() => setOpen(false)}
                className="grid gap-4 py-2"
            >
                {({ errors }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="create-user-name">Name</Label>
                            <Input
                                id="create-user-name"
                                name="name"
                                autoComplete="name"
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
                            <Label htmlFor="create-user-email">Email</Label>
                            <Input
                                id="create-user-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                defaultValue=""
                                aria-invalid={Boolean(errors.email)}
                                required
                            />
                            {errors.email && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="create-user-password">
                                Password
                            </Label>
                            <Input
                                id="create-user-password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                defaultValue=""
                                aria-invalid={Boolean(errors.password)}
                                minLength={8}
                                required
                            />
                            {errors.password && (
                                <p
                                    className="text-sm text-destructive"
                                    role="alert"
                                >
                                    {errors.password}
                                </p>
                            )}
                        </div>
                    </>
                )}
            </Form>
        </CustomDialog>
    );
}
