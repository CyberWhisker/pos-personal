import { ReactNode, Dispatch, SetStateAction } from 'react';

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface CustomAlertProps {
    title: string;
    description?: string;
    trigger: ReactNode;
    children?: ReactNode;
    open: boolean;
    action?: ReactNode;
    setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function CustomAlertDialog({
    title,
    description,
    trigger,
    children,
    open,
    setOpen,
    action,
}: CustomAlertProps) {
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger
                asChild
                onClick={(e) => {
                    e.preventDefault();
                    setOpen(true);
                }}
            >
                {trigger}
            </AlertDialogTrigger>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>

                    {description && (
                        <AlertDialogDescription>
                            {description}
                        </AlertDialogDescription>
                    )}
                </AlertDialogHeader>
                {children}
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    {action}
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
