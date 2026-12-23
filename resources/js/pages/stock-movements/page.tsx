import { Head } from "@inertiajs/react";
import { ArrowDown, ArrowUp, History } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import CustomCard from "@/components/custom/custom-card";
import CustomBadge, {
    type CustomBadgeVariant,
} from "@/components/custom/custom-badge";
import { CustomDataTable } from "@/components/custom/data-table/custom-data-table";
import { type DataTableFeatures } from "@/components/custom/data-table/custom-data-table-features";
import stockMovements from "@/routes/stock-movements";

type MovementRecord = {
    id: number;
    productName: string;
    productBarcode: string | null;
    movementType: string;
    stockBefore: number;
    stockAfter: number;
    reason: string | null;
    userName: string;
    createdAt: string | null;
};

const columnHelper =
    createColumnHelper<DataTableFeatures, MovementRecord>();

function getMovementBadge(movementType: string): {
    label: string;
    variant: CustomBadgeVariant;
} {
    switch (movementType) {
        case "sale":
            return { label: "Sale", variant: "secondary" };
        case "restock":
            return { label: "Restock", variant: "success" };
        case "adjustment":
            return { label: "Adjustment", variant: "warning" };
        default:
            return { label: movementType, variant: "outline" };
    }
}

function formatMovementDate(date: string | null): string {
    if (date === null) {
        return "—";
    }

    return new Date(date).toLocaleString("en-PH", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

const columns = columnHelper.columns([
    columnHelper.accessor("productName", {
        header: "Product",
        cell: ({ row }) => (
            <div>
                <div className="font-medium">{row.original.productName}</div>
                {row.original.productBarcode && (
                    <div className="text-xs text-muted-foreground">
                        {row.original.productBarcode}
                    </div>
                )}
            </div>
        ),
    }),
    columnHelper.accessor("movementType", {
        header: "Type",
        cell: ({ row }) => {
            const badge = getMovementBadge(row.original.movementType);

            return (
                <CustomBadge variant={badge.variant}>{badge.label}</CustomBadge>
            );
        },
    }),
    columnHelper.accessor(
        (movement) => movement.stockAfter - movement.stockBefore,
        {
            id: "change",
            header: "Change",
            cell: ({ getValue }) => {
                const stockChange = getValue();
                const ChangeIcon =
                    stockChange < 0
                        ? ArrowDown
                        : stockChange > 0
                          ? ArrowUp
                          : null;

                return (
                    <span
                        className={`inline-flex items-center gap-1 font-medium tabular-nums ${
                            stockChange < 0
                                ? "text-destructive"
                                : "text-emerald-600 dark:text-emerald-400"
                        }`}
                    >
                        {ChangeIcon && <ChangeIcon className="size-3.5" />}
                        {stockChange > 0
                            ? `+${stockChange.toLocaleString()}`
                            : stockChange.toLocaleString()}
                    </span>
                );
            },
        },
    ),
    columnHelper.accessor("stockBefore", {
        header: "Before",
        cell: ({ getValue }) => getValue().toLocaleString(),
    }),
    columnHelper.accessor("stockAfter", {
        header: "After",
        cell: ({ getValue }) => getValue().toLocaleString(),
    }),
    columnHelper.accessor((movement) => movement.reason ?? "—", {
        id: "reason",
        header: "Reason",
    }),
    columnHelper.accessor("userName", {
        header: "Updated by",
    }),
    columnHelper.accessor("createdAt", {
        header: "Date",
        cell: ({ getValue }) => formatMovementDate(getValue()),
    }),
]);

export default function StockMovementsPage({
    movements,
}: {
    movements: MovementRecord[];
}) {
    return (
        <>
            <Head title="Stock Movements" />
            <CustomCard
                title="STOCK MOVEMENTS"
                description="Review sales, restocks, and inventory adjustments."
                icon={<History className="size-5 text-muted-foreground" />}
            >
                <CustomDataTable
                    data={movements}
                    columns={columns}
                    searchPlaceholder="Search stock movements..."
                />
            </CustomCard>
        </>
    );
}

StockMovementsPage.layout = {
    breadcrumbs: [
        {
            title: "Stock Movements",
            href: stockMovements.index(),
        },
    ],
};
