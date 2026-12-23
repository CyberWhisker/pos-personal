import CustomCard from "@/components/custom/custom-card";
import { CustomDataTable } from "@/components/custom/data-table/custom-data-table";
import { type DataTableFeatures } from "@/components/custom/data-table/custom-data-table-features";
import CustomBadge from "@/components/custom/custom-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ButtonGroup } from "@/components/ui/button-group";
import { Head } from "@inertiajs/react";
import { createColumnHelper } from "@tanstack/react-table";
import UserController from "@/actions/App/Http/Controllers/UserController";
import CreateUserDialog from "./form/create";
import DeleteUserDialog from "./form/delete";
import EditUserDialog from "./form/edit";
import UserStatusActions from "./form/update-status";
import type { UserRecord } from "./form/types";

function getInitials(name: string): string {
    return name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

const columnHelper = createColumnHelper<DataTableFeatures, UserRecord>();

const columns = columnHelper.columns([
    columnHelper.accessor("name", {
        header: "User",
        cell: ({ row }) => (
            <div className="flex items-center gap-3">
                <Avatar>
                    <AvatarFallback>
                        {getInitials(row.original.name)}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <div className="font-medium">{row.original.name}</div>
                    <div className="text-sm text-muted-foreground">
                        {row.original.email}
                    </div>
                </div>
            </div>
        ),
    }),
    columnHelper.accessor("email_verified_at", {
        header: "Email status",
        cell: ({ row }) =>
            row.original.email_verified_at ? (
                <CustomBadge variant="success">Verified</CustomBadge>
            ) : (
                <CustomBadge variant="outline">Unverified</CustomBadge>
            ),
    }),
    columnHelper.accessor("status", {
        header: "Approval",
        cell: ({ row }) => {
            const variant = {
                approved: "success",
                pending: "warning",
                rejected: "destructive",
            } as const;

            return (
                <CustomBadge variant={variant[row.original.status]}>
                    {row.original.status.charAt(0).toUpperCase() +
                        row.original.status.slice(1)}
                </CustomBadge>
            );
        },
    }),
    columnHelper.accessor("created_at", {
        header: "Joined",
        cell: ({ row }) =>
            new Date(row.original.created_at).toLocaleDateString(),
    }),
    columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
            <div className="flex items-center gap-2">
                <UserStatusActions user={row.original} />
                <ButtonGroup>
                    <EditUserDialog user={row.original} />
                    <DeleteUserDialog user={row.original} />
                </ButtonGroup>
            </div>
        ),
    }),
]);

export default function UsersPage({ users }: { users: UserRecord[] }) {
    return (
        <>
            <Head title="Users" />
            <CustomCard
                title="USERS"
                description="Manage staff accounts, approvals, and access."
                action={<CreateUserDialog />}
            >
                <CustomDataTable
                    data={users}
                    columns={columns}
                    searchPlaceholder="Search users..."
                />
            </CustomCard>
        </>
    );
}

UsersPage.layout = {
    breadcrumbs: [
        {
            title: "Users",
            href: UserController.index(),
        },
    ],
};
