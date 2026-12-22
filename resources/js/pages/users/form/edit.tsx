import { update as updateUser } from '@/actions/App/Http/Controllers/UserController';
import { CustomDialog } from '@/components/custom/custom-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { useState } from 'react';
import type { UserRecord } from './types';

type Props = {
    user: UserRecord;
};

export default function EditUserDialog({ user }: Props) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    return (
        <CustomDialog
            trigger={
                <Button variant="outline" size="icon" aria-label="Edit user">
                    <Pencil />
                </Button>
            }
            title="Edit user"
            description={`Update the details for ${user.name}. Leave the password blank to keep it unchanged.`}
            open={open}
            setOpen={setOpen}
            action={
                <Button
                    type="submit"
                    form={`edit-user-${user.id}`}
                    disabled={processing}
                >
                    {processing ? 'Saving...' : 'Save changes'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id={`edit-user-${user.id}`}
                action={updateUser(user.id)}
                resetOnSuccess
                onStart={() => setProcessing(true)}
                onFinish={() => setProcessing(false)}
                onSuccess={() => setOpen(false)}
                className="grid gap-4 py-2"
            >
                {({ errors }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor={`name-${user.id}`}>Name</Label>
                            <Input
                                id={`name-${user.id}`}
                                name="name"
                                autoComplete="name"
                                defaultValue={user.name}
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
                            <Label htmlFor={`email-${user.id}`}>Email</Label>
                            <Input
                                id={`email-${user.id}`}
                                name="email"
                                type="email"
                                autoComplete="email"
                                defaultValue={user.email}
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
                            <Label htmlFor={`password-${user.id}`}>
                                New password
                            </Label>
                            <Input
                                id={`password-${user.id}`}
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                defaultValue=""
                                aria-invalid={Boolean(errors.password)}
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
