import { useState } from "react";
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    flexRender,
} from "@tanstack/react-table";
import { useQuery } from "@tanstack/react-query";

function ProductTable() {
    const [globalFilter, setGlobalFilter] = useState("");

    const {
        data: products = [],
        isLoading,
        error,
    } = useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            const response = await fetch("https://dummyjson.com/products");
            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }
            const data = await response.json();
            return data.products;
        },
    });

    const columns = [
        {
            accessorKey: "id",
            header: "ID",
            cell: (info: { getValue: () => any }) => info.getValue(),
        },
        {
            accessorKey: "title",
            header: "Title",
            cell: (info: { getValue: () => any }) => info.getValue(),
        },
        {
            accessorKey: "brand",
            header: "Brand",
            cell: (info: { getValue: () => any }) => info.getValue(),
        },
        {
            accessorKey: "category",
            header: "Category",
            cell: (info: { getValue: () => any }) => info.getValue(),
        },
        {
            accessorKey: "price",
            header: "Price",
            cell: (info: { getValue: () => any }) => `$${info.getValue()}`,
        },
        {
            accessorKey: "discountPercentage",
            header: "Discount %",
            cell: (info: { getValue: () => any }) => `${info.getValue()}%`,
        },
        {
            accessorKey: "rating",
            header: "Rating",
            cell: (info: { getValue: () => any }) => info.getValue(),
        },
        {
            accessorKey: "stock",
            header: "Stock",
            cell: (info: { getValue: () => any }) => info.getValue(),
        },
    ];

    const table = useReactTable({
        data: products,
        columns,
        state: {
            globalFilter,
        },
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    });

    if (isLoading) {
        return (
            <div>
                <div>Loading products...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <div>Failed to fetch products. Please try again.</div>
            </div>
        );
    }

    return (
        <div>
            <h1>Products from DummyJSON</h1>

            {/* Global Filter */}
            <div>
                <input
                    type="text"
                    placeholder="Search all columns..."
                    value={globalFilter ?? ""}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                />
            </div>

            {/* Table */}
            <div>
                <table>
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th key={header.id}>
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                  header.column.columnDef
                                                      .header,
                                                  header.getContext()
                                              )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map((row) => (
                            <tr key={row.id}>
                                {row.getVisibleCells().map((cell) => (
                                    <td key={cell.id}>
                                        {flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext()
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            <div>
                <div>
                    <button
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                    >
                        First
                    </button>
                    <button
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </button>
                    <button
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </button>
                    <button
                        onClick={() =>
                            table.setPageIndex(table.getPageCount() - 1)
                        }
                        disabled={!table.getCanNextPage()}
                    >
                        Last
                    </button>
                </div>

                <div>
                    <span>
                        <div>Page</div>
                        <strong>
                            {table.getState().pagination.pageIndex + 1} of{" "}
                            {table.getPageCount()}
                        </strong>
                    </span>

                    <span>
                        | Go to page:
                        <input
                            type="number"
                            defaultValue={
                                table.getState().pagination.pageIndex + 1
                            }
                            onChange={(e) => {
                                const page = e.target.value
                                    ? Number(e.target.value) - 1
                                    : 0;
                                table.setPageIndex(page);
                            }}
                            min="1"
                            max={table.getPageCount()}
                        />
                    </span>

                    <select
                        value={table.getState().pagination.pageSize}
                        onChange={(e) => {
                            table.setPageSize(Number(e.target.value));
                        }}
                    >
                        {[10, 20, 30, 40, 50].map((pageSize) => (
                            <option key={pageSize} value={pageSize}>
                                Show {pageSize}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Product Count */}
            <div>
                Showing {table.getFilteredRowModel().rows.length} of{" "}
                {products.length} products
            </div>
        </div>
    );
}

export default ProductTable;
