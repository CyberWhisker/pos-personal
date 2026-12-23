import { PauseCircle } from 'lucide-react';

import CustomBadge from '@/components/custom/custom-badge';
import { Button } from '@/components/ui/button';

import { HeldOrdersSheet } from './HeldOrdersSheet';
import type { HeldOrder } from './types';

interface PosHeaderProps {
    heldOrders: HeldOrder[];
    heldOrdersOpen: boolean;
    canHoldOrder: boolean;
    onHoldOrder: () => void;
    onHeldOrdersOpenChange: (open: boolean) => void;
    onResumeOrder: (order: HeldOrder) => void;
}

export function PosHeader({
    heldOrders,
    heldOrdersOpen,
    canHoldOrder,
    onHoldOrder,
    onHeldOrdersOpenChange,
    onResumeOrder,
}: PosHeaderProps) {
    return (
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
                <div className="flex items-center gap-2">
                    <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
                        POS Terminal
                    </h1>
                    <CustomBadge variant="outline" className="hidden sm:inline-flex">
                        Sales
                    </CustomBadge>
                </div>
                <p className="text-sm text-muted-foreground">
                    Browse products and add items to the current order.
                </p>
            </div>

            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={onHoldOrder}
                    disabled={!canHoldOrder}
                >
                    <PauseCircle className="mr-2 h-4 w-4" />
                    Hold order
                </Button>

                <HeldOrdersSheet
                    orders={heldOrders}
                    open={heldOrdersOpen}
                    onOpenChange={onHeldOrdersOpenChange}
                    onResume={onResumeOrder}
                />
            </div>
        </header>
    );
}
