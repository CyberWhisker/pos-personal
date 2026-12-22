
import {
    columnFilteringFeature,
    globalFilteringFeature,
    columnVisibilityFeature,
    createFilteredRowModel,
    createPaginatedRowModel,
    createSortedRowModel,
    filterFn_includesString,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
    sortFn_alphanumeric,
    sortFn_text,
    tableFeatures,
} from "@tanstack/react-table";

export const features = tableFeatures({
    // Filtering
    columnFilteringFeature,
    globalFilteringFeature,

    // Other features
    columnVisibilityFeature,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,

    // Row models
    filteredRowModel: createFilteredRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
    sortedRowModel: createSortedRowModel(),

    // Filter functions
    filterFns: {
        includesString: filterFn_includesString,
    },

    // Sorting functions
    sortFns: {
        alphanumeric: sortFn_alphanumeric,
        text: sortFn_text,
    },
});

export type DataTableFeatures = typeof features;
