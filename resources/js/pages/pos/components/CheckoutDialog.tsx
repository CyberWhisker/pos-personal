import { Banknote, CheckCircle2, QrCode } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

import type { PaymentMethod } from './types';

const paymentMethods = [
    { id: 'cash', label: 'Cash', icon: Banknote },
    { id: 'ewallet', label: 'E-Wallet', icon: QrCode },
] satisfies { id: PaymentMethod; label: string; icon: typeof Banknote }[];

interface CheckoutDialogProps {
    open: boolean;
    total: number;
    paymentMethod: PaymentMethod;
    cashTendered: string;
    tenderedAmount: number;
    changeDue: number;
    canComplete: boolean;
    processing: boolean;
    formatCurrency: (amount: number) => string;
    onOpenChange: (open: boolean) => void;
    onPaymentMethodChange: (method: PaymentMethod) => void;
    onCashTenderedChange: (amount: string) => void;
    onCompleteSale: () => void;
}

export function CheckoutDialog({
    open,
    total,
    paymentMethod,
    cashTendered,
    tenderedAmount,
    changeDue,
    canComplete,
    processing,
    formatCurrency,
    onOpenChange,
    onPaymentMethodChange,
    onCashTenderedChange,
    onCompleteSale,
}: CheckoutDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Collect payment</DialogTitle>
                    <DialogDescription>
                        Confirm the payment method and amount for this
                        transaction.
                    </DialogDescription>
                </DialogHeader>

                <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-xs text-muted-foreground">
                        Total amount due
                    </p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums">
                        {formatCurrency(total)}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    {paymentMethods.map(({ id, label, icon: Icon }) => (
                        <Button
                            key={id}
                            type="button"
                            variant={
                                paymentMethod === id ? 'default' : 'outline'
                            }
                            className="h-16 flex-col gap-1"
                            onClick={() => onPaymentMethodChange(id)}
                        >
                            <Icon className="h-4 w-4" />
                            <span className="text-xs">{label}</span>
                        </Button>
                    ))}
                </div>

                {paymentMethod === 'cash' && (
                    <div className="space-y-2">
                        <label
                            htmlFor="cash-tendered"
                            className="text-sm font-medium"
                        >
                            Cash tendered
                        </label>
                        <Input
                            id="cash-tendered"
                            type="number"
                            min="0"
                            step="0.01"
                            inputMode="decimal"
                            value={cashTendered}
                            onChange={(event) =>
                                onCashTenderedChange(event.target.value)
                            }
                            placeholder="Enter amount received"
                        />
                        <div className="flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm">
                            <span className="text-muted-foreground">
                                Change due
                            </span>
                            <span className="font-semibold tabular-nums">
                                {formatCurrency(changeDue)}
                            </span>
                        </div>
                        {cashTendered !== '' && tenderedAmount < total && (
                            <p className="text-xs text-destructive">
                                Amount received is less than the total due.
                            </p>
                        )}
                    </div>
                )}

                <DialogFooter className="gap-2 sm:gap-2">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={onCompleteSale}
                        disabled={!canComplete || processing}
                    >
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        {processing ? 'Processing...' : 'Complete sale'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
