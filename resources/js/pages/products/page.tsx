import ProductController from "@/actions/App/Http/Controllers/ProductController";
import CustomCard from "@/components/custom/custom-card";
import { CustomDataTable } from "@/components/custom/data-table/custom-data-table";
import { type DataTableFeatures } from "@/components/custom/data-table/custom-data-table-features";
import CustomBadge from "@/components/custom/custom-badge";
import { ButtonGroup } from "@/components/ui/button-group";
import { Head } from "@inertiajs/react";
import { createColumnHelper } from "@tanstack/react-table";
import { ImageIcon } from "lucide-react";
import CreateProductDialog from "./form/create";
import DeleteProductDialog from "./form/delete";
import EditProductDialog from "./form/edit";
import UpdateStockDialog from "./form/update-stock";
import type { CategoryOption, ProductRecord } from "./form/types";

const columnHelper = createColumnHelper<DataTableFeatures, ProductRecord>();

function getColumns(categories: CategoryOption[]) {
    return columnHelper.columns([
        columnHelper.display({
            id: "image",
            header: "Image",
            cell: ({ row }) => (
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded border bg-muted">
                    {row.original.image_url ? (
                        <img
                            src={row.original.image_url}
                            alt={`${row.original.name} product image`}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <ImageIcon
                            aria-hidden="true"
                            className="h-5 w-5 text-muted-foreground"
                        />
                    )}
                </div>
            ),
        }),
        columnHelper.accessor("name", {
            header: "Product",
            cell: ({ row }) => (
                <div>
                    <div className="font-medium">{row.original.name}</div>
                    {row.original.bar_code && (
                        <div className="text-sm text-muted-foreground">
                            {row.original.bar_code}
                        </div>
                    )}
                </div>
            ),
        }),
        columnHelper.accessor(
            (product) => product.category?.name ?? "Unassigned",
            {
                id: "category",
                header: "Category",
            },
        ),
        columnHelper.accessor("price", {
            header: "Price",
            cell: ({ row }) => Number(row.original.price).toFixed(2),
        }),
        columnHelper.accessor("stock_qty", {
            header: "Stock",
            cell: ({ row }) => row.original.stock_qty.toLocaleString(),
        }),
        columnHelper.accessor("is_active", {
            header: "Status",
            cell: ({ row }) =>
                row.original.is_active ? (
                    <CustomBadge variant="success">Active</CustomBadge>
                ) : (
                    <CustomBadge variant="outline">Inactive</CustomBadge>
                ),
        }),
        columnHelper.accessor("created_at", {
            header: "Created",
            cell: ({ row }) =>
                new Date(row.original.created_at).toLocaleDateString(),
        }),
        columnHelper.display({
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <ButtonGroup>
                    <UpdateStockDialog product={row.original} />
                    <EditProductDialog
                        product={row.original}
                        categories={categories}
                    />
                    <DeleteProductDialog product={row.original} />
                </ButtonGroup>
            ),
        }),
    ]);
}

export default function ProductsPage({
    products,
    categories,
}: {
    products: ProductRecord[];
    categories: CategoryOption[];
}) {
    const columns = getColumns(categories);

    return (
        <>
            <Head title="Products" />
            <CustomCard
                title="PRODUCTS"
                description="Manage products, prices, and stock."
                action={<CreateProductDialog categories={categories} />}
            >
                <CustomDataTable
                    data={products}
                    columns={columns}
                    searchPlaceholder="Search products..."
                />
            </CustomCard>
        </>
    );
}

ProductsPage.layout = {
    breadcrumbs: [
        {
            title: "Products",
            href: ProductController.index(),
        },
    ],
};
