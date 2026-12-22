import { destroy as destroyUser } from '@/actions/App/Http/Controllers/UserController';
import CustomAlertDialog from '@/components/custom/custom-alert-dialog';
import { Button } from '@/components/ui/button';
import { Form } from '@inertiajs/react';
import { Trash } from 'lucide-react';
import { useState } from 'react';
import type { UserRecord } from './types';

type Props = {
    user: UserRecord;
};

export default function DeleteUserDialog({ user }: Props) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    return (
        <CustomAlertDialog
            trigger={
                <Button
                    variant="destructive"
                    size="icon"
                    aria-label="Delete user"
                >
                    <Trash />
                </Button>
            }
            title="Delete user?"
            description={`This will permanently delete ${user.name}'s account.`}
            open={open}
            setOpen={setOpen}
            action={
                <Button
                    variant="destructive"
                    type="submit"
                    form={`delete-user-${user.id}`}
                    disabled={processing}
                >
                    {processing ? 'Deleting...' : 'Delete user'}
                </Button>
            }
        >
            <Form
                key={open ? 'open' : 'closed'}
                id={`delete-user-${user.id}`}
                action={destroyUser(user.id)}
                onStart={() => setProcessing(true)}
                onFinish={() => setProcessing(false)}
                onSuccess={() => setOpen(false)}
            >
                {({ errors }) =>
                    errors.user ? (
                        <p className="text-sm text-destructive" role="alert">
                            {errors.user}
                        </p>
                    ) : null
                }
            </Form>
        </CustomAlertDialog>
    );
}
