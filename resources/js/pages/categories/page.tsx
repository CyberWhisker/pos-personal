import CustomCard from "@/components/custom/custom-card";
import { CustomDataTable } from "@/components/custom/data-table/custom-data-table";
import { type DataTableFeatures } from "@/components/custom/data-table/custom-data-table-features";
import CustomBadge from "@/components/custom/custom-badge";
import { ButtonGroup } from "@/components/ui/button-group";
import { Head } from "@inertiajs/react";
import { createColumnHelper } from "@tanstack/react-table";
import categories from "@/routes/categories";
import CreateCategoryDialog from "./form/create";
import DeleteCategoryDialog from "./form/delete";
import EditCategoryDialog from "./form/edit";
import type { CategoryRecord } from "./form/types";

const columnHelper = createColumnHelper<DataTableFeatures, CategoryRecord>();

const columns = columnHelper.columns([
    columnHelper.accessor("name", {
        header: "Category",
        cell: ({ row }) => (
            <span className="font-medium">{row.original.name}</span>
        ),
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
                <EditCategoryDialog category={row.original} />
                <DeleteCategoryDialog category={row.original} />
            </ButtonGroup>
        ),
    }),
]);

export default function CategoriesPage({
    categories,
}: {
    categories: CategoryRecord[];
}) {
    return (
        <>
            <Head title="Categories" />
            <CustomCard
                title="CATEGORIES"
                description="Manage product categories and their availability."
                action={<CreateCategoryDialog />}
            >
                <CustomDataTable
                    data={categories}
                    columns={columns}
                    searchPlaceholder="Search categories..."
                />
            </CustomCard>
        </>
    );
}

CategoriesPage.layout = {
    breadcrumbs: [
        {
            title: "Categories",
            href: categories.index(),
        },
    ],
};
