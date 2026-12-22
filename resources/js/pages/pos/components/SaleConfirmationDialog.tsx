import { CheckCircle2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

import type { SaleReceipt } from './types';

interface SaleConfirmationDialogProps {
    receipt: SaleReceipt | null;
    formatCurrency: (amount: number) => string;
    onClose: () => void;
}

export function SaleConfirmationDialog({
    receipt,
    formatCurrency,
    onClose,
}: SaleConfirmationDialogProps) {
    return (
        <Dialog open={!!receipt} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-sm">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                </div>
                <DialogHeader className="items-center text-center">
                    <DialogTitle>Sale recorded</DialogTitle>
                    <DialogDescription className="font-mono">
                        {receipt?.orderNo}
                    </DialogDescription>
                </DialogHeader>
                {receipt && (
                    <Card>
                        <CardContent className="space-y-3 p-4 text-sm">
                            <div className="flex justify-between gap-3">
                                <span className="text-muted-foreground">
                                    Payment method
                                </span>
                                <span className="font-medium uppercase">
                                    {receipt.method}
                                </span>
                            </div>
                            <div className="flex justify-between gap-3">
                                <span className="text-muted-foreground">
                                    Total paid
                                </span>
                                <span className="font-semibold tabular-nums">
                                    {formatCurrency(receipt.total)}
                                </span>
                            </div>
                            {receipt.method === 'cash' && (
                                <div className="flex justify-between gap-3">
                                    <span className="text-muted-foreground">
                                        Change
                                    </span>
                                    <span className="tabular-nums">
                                        {formatCurrency(receipt.change)}
                                    </span>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}
                <Button className="w-full" onClick={onClose}>
                    Start new order
                </Button>
            </DialogContent>
        </Dialog>
    );
}
