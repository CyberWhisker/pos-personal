
"use client";

import {
    useTable,
    type ColumnDef,
    type RowData,
} from "@tanstack/react-table";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
    Search,
    X,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    SlidersHorizontal,
    Rows3,
    ListFilter,
} from "lucide-react";

import {
    features,
    type DataTableFeatures,
} from "./custom-data-table-features";

interface DataTableProps<TData extends RowData> {
    columns: ColumnDef<DataTableFeatures, TData>[];
    data: TData[];
    searchPlaceholder?: string;
    initialPageSize?: number;
    showColumnVisibility?: boolean;
}

export function CustomDataTable<TData extends RowData>({
    columns,
    data,
    searchPlaceholder = "Search records...",
    initialPageSize = 10,
    showColumnVisibility = true,
}: DataTableProps<TData>) {

    const table = useTable({
        features,
        data,
        columns,

        globalFilterFn: "includesString",

        initialState: {
            globalFilter: "",
            pagination: {
                pageIndex: 0,
                pageSize: initialPageSize,
            },
        },
    });

    const globalFilter = table.state.globalFilter ?? "";
    const pagination = table.state.pagination;

    const totalRows = table.getFilteredRowModel().rows.length;
    const pageCount = table.getPageCount();
    const selectedRows = table.getSelectedRowModel().rows.length;

    const firstRow = totalRows === 0
        ? 0
        : pagination.pageIndex * pagination.pageSize + 1;

    const lastRow = Math.min(
        (pagination.pageIndex + 1) * pagination.pageSize,
        totalRows
    );

    return (
        <div className="w-full space-y-4">

            {/* TOOLBAR */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

                {/* SEARCH */}
                <div className="relative w-full lg:max-w-sm">

                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                        placeholder={searchPlaceholder}
                        value={globalFilter}
                        onChange={(event) =>
                            table.setGlobalFilter(event.target.value)
                        }
                        className="h-10 border-border bg-background pl-9 pr-9 shadow-none focus-visible:ring-1"
                    />

                    {globalFilter && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-1 top-1/2 size-7 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            onClick={() => table.setGlobalFilter("")}
                        >
                            <X className="size-4" />
                        </Button>
                    )}

                </div>

                {/* TABLE ACTIONS */}
                <div className="flex items-center gap-2">

                    {selectedRows > 0 && (
                        <div className="rounded-md bg-primary/10 px-3 py-2 text-xs font-medium text-primary">
                            {selectedRows} selected
                        </div>
                    )}

                    {showColumnVisibility && (
                        <details className="relative">

                            <summary className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-md border bg-background px-3 text-sm font-medium transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden">
                                <SlidersHorizontal className="size-4 text-muted-foreground" />
                                <span>View</span>
                            </summary>

                            <div className="absolute right-0 z-50 mt-2 w-56 rounded-lg border bg-popover p-3 shadow-lg">

                                <div className="mb-3">
                                    <p className="text-sm font-semibold">
                                        Toggle columns
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Show or hide table columns.
                                    </p>
                                </div>

                                <div className="space-y-3">

                                    {table.getAllLeafColumns()
                                        .filter((column) => column.getCanHide())
                                        .map((column) => (
                                            <label
                                                key={column.id}
                                                className="flex cursor-pointer items-center gap-2 text-sm"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={column.getIsVisible()}
                                                    onChange={(event) =>
                                                        column.toggleVisibility(
                                                            event.target.checked
                                                        )
                                                    }
                                                    className="size-4 rounded accent-primary"
                                                />

                                                <span className="capitalize">
                                                    {column.id.replace(/_/g, " ")}
                                                </span>
                                            </label>
                                        ))}

                                </div>

                            </div>

                        </details>
                    )}

                </div>

            </div>

            {/* TABLE CONTAINER */}
            <div className="overflow-hidden rounded-xl border bg-card shadow-sm">

                <div className="overflow-x-auto">

                    <Table className="table-fixed">

                        {/* HEADER */}
                        <TableHeader className="bg-muted/40">

                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow
                                    key={headerGroup.id}
                                    className="hover:bg-transparent"
                                >

                                    {headerGroup.headers.map((header) => {

                                        const sorted = header.column.getIsSorted();

                                        return (
                                            <TableHead
                                                key={header.id}
                                                className="h-11 whitespace-nowrap px-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                                            >

                                                {header.isPlaceholder ? null : (
                                                    <div
                                                        className={`flex items-center gap-2 ${
                                                            header.column.getCanSort()
                                                                ? "cursor-pointer select-none transition-colors hover:text-foreground"
                                                                : ""
                                                        }`}
                                                        onClick={header.column.getToggleSortingHandler()}
                                                    >

                                                        <table.FlexRender
                                                            header={header}
                                                        />

                                                        {header.column.getCanSort() && (
                                                            <>
                                                                {sorted === "asc" ? (
                                                                    <ArrowUp className="size-3.5 text-primary" />
                                                                ) : sorted === "desc" ? (
                                                                    <ArrowDown className="size-3.5 text-primary" />
                                                                ) : (
                                                                    <ArrowUpDown className="size-3.5 opacity-40" />
                                                                )}
                                                            </>
                                                        )}

                                                    </div>
                                                )}

                                            </TableHead>
                                        );
                                    })}

                                </TableRow>
                            ))}

                        </TableHeader>

                        {/* BODY */}
                        <TableBody>

                            {table.getRowModel().rows.length > 0 ? (

                                table.getRowModel().rows.map((row) => (

                                    <TableRow
                                        key={row.id}
                                        data-state={row.getIsSelected() && "selected"}
                                        className="transition-colors hover:bg-muted/40 data-[state=selected]:bg-primary/5"
                                    >

                                        {row.getVisibleCells().map((cell) => (

                                            <TableCell
                                                key={cell.id}
                                                className="px-4 py-3.5 text-sm"
                                            >

                                                <table.FlexRender
                                                    cell={cell}
                                                />

                                            </TableCell>

                                        ))}

                                    </TableRow>

                                ))

                            ) : (

                                <TableRow>

                                    <TableCell
                                        colSpan={table.getVisibleLeafColumns().length || 1}
                                        className="h-64"
                                    >

                                        <div className="flex flex-col items-center justify-center text-center">

                                            <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-muted">
                                                {globalFilter ? (
                                                    <Search className="size-5 text-muted-foreground" />
                                                ) : (
                                                    <Rows3 className="size-5 text-muted-foreground" />
                                                )}
                                            </div>

                                            <p className="text-sm font-semibold">
                                                {globalFilter
                                                    ? "No matching records"
                                                    : "No records available"}
                                            </p>

                                            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                                                {globalFilter
                                                    ? "We couldn't find any records matching your search. Try another keyword."
                                                    : "There are currently no records to display."}
                                            </p>

                                            {globalFilter && (
                                                <Button
                                                    variant="link"
                                                    size="sm"
                                                    className="mt-2"
                                                    onClick={() =>
                                                        table.setGlobalFilter("")
                                                    }
                                                >
                                                    Clear search
                                                </Button>
                                            )}

                                        </div>

                                    </TableCell>

                                </TableRow>

                            )}

                        </TableBody>

                    </Table>

                </div>

                {/* TABLE FOOTER */}
                <div className="flex flex-col gap-4 border-t bg-muted/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

                    {/* RECORD COUNT */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">

                        <ListFilter className="size-3.5" />

                        <span>
                            Showing{" "}
                            <span className="font-medium text-foreground">
                                {firstRow}-{lastRow}
                            </span>
                            {" "}of{" "}
                            <span className="font-medium text-foreground">
                                {totalRows}
                            </span>
                            {" "}records
                        </span>

                        {selectedRows > 0 && (
                            <span className="ml-1 rounded-md border bg-background px-2 py-1 font-medium text-foreground">
                                {selectedRows} selected
                            </span>
                        )}

                    </div>

                    {/* PAGINATION */}
                    <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">

                        {/* PAGE SIZE */}
                        <div className="flex items-center gap-2">

                            <span className="whitespace-nowrap text-xs text-muted-foreground">
                                Rows per page
                            </span>

                            <select
                                value={pagination.pageSize}
                                onChange={(event) =>
                                    table.setPageSize(Number(event.target.value))
                                }
                                className="h-8 rounded-md border bg-background px-2 text-xs font-medium outline-none transition-colors focus:ring-1 focus:ring-ring"
                            >

                                {[10, 20, 30, 50, 100].map((size) => (
                                    <option key={size} value={size}>
                                        {size}
                                    </option>
                                ))}

                            </select>

                        </div>

                        {/* PAGE INFORMATION */}
                        <span className="whitespace-nowrap text-xs font-medium text-muted-foreground">
                            Page {pageCount === 0 ? 0 : pagination.pageIndex + 1} of {pageCount}
                        </span>

                        {/* NAVIGATION */}
                        <div className="flex items-center gap-1">

                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="size-8"
                                onClick={() => table.setPageIndex(0)}
                                disabled={!table.getCanPreviousPage()}
                                aria-label="First page"
                            >
                                <ChevronsLeft className="size-4" />
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="size-8"
                                onClick={() => table.previousPage()}
                                disabled={!table.getCanPreviousPage()}
                                aria-label="Previous page"
                            >
                                <ChevronLeft className="size-4" />
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="size-8"
                                onClick={() => table.nextPage()}
                                disabled={!table.getCanNextPage()}
                                aria-label="Next page"
                            >
                                <ChevronRight className="size-4" />
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="size-8"
                                onClick={() =>
                                    table.setPageIndex(Math.max(0, pageCount - 1))
                                }
                                disabled={!table.getCanNextPage()}
                                aria-label="Last page"
                            >
                                <ChevronsRight className="size-4" />
                            </Button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
