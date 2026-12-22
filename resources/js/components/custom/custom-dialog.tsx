import { ReactNode } from 'react';

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '../ui/scroll-area';

interface CustomDialogProps {
    trigger: ReactNode;
    title: string;
    description?: string;
    children?: ReactNode;
    action?: ReactNode;

    // Dialog customization
    contentClassName?: string;
    showCancel?: boolean;

    open?: boolean;
    setOpen?: any;
}

export function CustomDialog({
    trigger,
    title,
    description,
    children,
    action,
    contentClassName = 'sm:max-w-lg',
    showCancel = true,
    open,
    setOpen,
}: CustomDialogProps) {
    const content = (
        <DialogContent className={contentClassName}>
            <DialogHeader>
                <DialogTitle>{title}</DialogTitle>

                {description && (
                    <DialogDescription>{description}</DialogDescription>
                )}
            </DialogHeader>

            <ScrollArea className="max-h-120">{children}</ScrollArea>
            <DialogFooter>
                {showCancel && (
                    <DialogClose asChild>
                        <Button type="button" variant="outline">
                            Close
                        </Button>
                    </DialogClose>
                )}

                {action}
            </DialogFooter>
        </DialogContent>
    );

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            {content}
        </Dialog>
    );
}
