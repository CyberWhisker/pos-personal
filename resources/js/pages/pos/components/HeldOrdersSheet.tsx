import { PauseCircle, PlayCircle } from 'lucide-react';

import CustomBadge from '@/components/custom/custom-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

import type { HeldOrder } from './types';

interface HeldOrdersSheetProps {
    orders: HeldOrder[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onResume: (order: HeldOrder) => void;
}

export function HeldOrdersSheet({
    orders,
    open,
    onOpenChange,
    onResume,
}: HeldOrdersSheetProps) {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>
                <Button variant="outline" size="sm">
                    <PlayCircle className="mr-2 h-4 w-4" />
                    Held orders
                    <CustomBadge variant="secondary" className="ml-2">
                        {orders.length}
                    </CustomBadge>
                </Button>
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col sm:max-w-md">
                <SheetHeader>
                    <SheetTitle>Held orders</SheetTitle>
                </SheetHeader>
                <div className="mt-5 flex-1 space-y-3 overflow-y-auto">
                    {orders.length === 0 ? (
                        <div className="flex min-h-48 flex-col items-center justify-center text-center">
                            <PauseCircle className="mb-3 h-8 w-8 text-muted-foreground" />
                            <p className="text-sm font-medium">
                                No held orders
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Orders you hold will appear here.
                            </p>
                        </div>
                    ) : (
                        orders.map((order) => (
                            <Card key={order.id}>
                                <CardContent className="flex items-center justify-between gap-3 p-4">
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium">
                                            {order.id}
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {order.label} · {order.createdAt}
                                        </p>
                                    </div>
                                    <Button
                                        size="sm"
                                        onClick={() => onResume(order)}
                                    >
                                        Resume
                                    </Button>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
}
