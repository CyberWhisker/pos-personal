import { Head } from "@inertiajs/react";
import {
    Banknote,
    Boxes,
    PackageX,
    ReceiptText,
    ShoppingBasket,
    TrendingUp,
} from "lucide-react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    XAxis,
    YAxis,
} from "recharts";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";
import CustomBadge from "@/components/custom/custom-badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { dashboard } from "@/routes";

type DashboardStats = {
    salesToday: number;
    ordersToday: number;
    averageOrderValue: number;
    unitsSoldToday: number;
    lowStockCount: number;
    outOfStockCount: number;
};

type SalesPoint = {
    date: string;
    label: string;
    revenue: number;
};

type TopProduct = {
    name: string;
    unitsSold: number;
};

type LowStockProduct = {
    id: number;
    name: string;
    stockQty: number;
};

type RecentSale = {
    id: number;
    orderNumber: string;
    cashier: string;
    total: number;
    createdAt: string | null;
};

type Props = {
    stats: DashboardStats;
    salesTrend: SalesPoint[];
    topProducts: TopProduct[];
    lowStockProducts: LowStockProduct[];
    recentSales: RecentSale[];
};

const salesChartConfig = {
    revenue: {
        label: "Sales",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig;

const topProductsChartConfig = {
    unitsSold: {
        label: "Units sold",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig;

const currencyFormatter = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 2,
});

function formatCurrency(amount: number): string {
    return currencyFormatter.format(amount);
}

function formatCompactCurrency(amount: number): string {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
        notation: "compact",
        maximumFractionDigits: 1,
    }).format(amount);
}

function formatTime(date: string | null): string {
    if (date === null) {
        return "—";
    }

    return new Date(date).toLocaleString("en-PH", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

function MetricCard({
    title,
    value,
    description,
    icon: Icon,
}: {
    title: string;
    value: string;
    description: string;
    icon: typeof Banknote;
}) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
                <div className="grid gap-1">
                    <CardTitle className="text-sm font-medium">
                        {title}
                    </CardTitle>
                    <CardDescription>{description}</CardDescription>
                </div>
                <Icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold tracking-tight">{value}</div>
            </CardContent>
        </Card>
    );
}

function SalesTrendCard({ data }: { data: SalesPoint[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Sales trend</CardTitle>
                <CardDescription>Daily sales over the last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={salesChartConfig}
                    className="aspect-auto h-[280px] w-full"
                >
                    <AreaChart
                        accessibilityLayer
                        data={data}
                        margin={{ left: 8, right: 12, top: 8 }}
                    >
                        <defs>
                            <linearGradient
                                id="salesFill"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-revenue)"
                                    stopOpacity={0.35}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-revenue)"
                                    stopOpacity={0.02}
                                />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="label"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <YAxis
                            width={72}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value: number) =>
                                formatCompactCurrency(value)
                            }
                        />
                        <ChartTooltip
                            cursor={false}
                            content={
                                <ChartTooltipContent
                                    indicator="line"
                                    formatter={(value) =>
                                        formatCurrency(Number(value))
                                    }
                                />
                            }
                        />
                        <Area
                            dataKey="revenue"
                            type="monotone"
                            stroke="var(--color-revenue)"
                            strokeWidth={2}
                            fill="url(#salesFill)"
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}

function TopProductsCard({ products }: { products: TopProduct[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Top-selling products</CardTitle>
                <CardDescription>
                    Units sold in the last 30 days
                </CardDescription>
            </CardHeader>
            <CardContent>
                {products.length === 0 ? (
                    <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
                        No product sales recorded in this period.
                    </div>
                ) : (
                    <ChartContainer
                        config={topProductsChartConfig}
                        className="aspect-auto h-[280px] w-full"
                    >
                        <BarChart
                            accessibilityLayer
                            data={products}
                            layout="vertical"
                            margin={{ left: 8, right: 12 }}
                        >
                            <CartesianGrid horizontal={false} />
                            <XAxis
                                type="number"
                                dataKey="unitsSold"
                                tickLine={false}
                                axisLine={false}
                                allowDecimals={false}
                            />
                            <YAxis
                                type="category"
                                dataKey="name"
                                width={112}
                                tickLine={false}
                                axisLine={false}
                                tick={{ fontSize: 11 }}
                            />
                            <ChartTooltip
                                cursor={false}
                                content={
                                    <ChartTooltipContent
                                        formatter={(value) =>
                                            `${Number(value).toLocaleString()} units`
                                        }
                                    />
                                }
                            />
                            <Bar
                                dataKey="unitsSold"
                                fill="var(--color-unitsSold)"
                                radius={4}
                            />
                        </BarChart>
                    </ChartContainer>
                )}
            </CardContent>
        </Card>
    );
}

function StockAlertsCard({
    products,
    lowStockCount,
    outOfStockCount,
}: {
    products: LowStockProduct[];
    lowStockCount: number;
    outOfStockCount: number;
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Boxes className="size-4 text-muted-foreground" />
                    Stock alerts
                </CardTitle>
                <CardDescription>
                    {lowStockCount} active{" "}
                    {lowStockCount === 1 ? "product" : "products"} with 5 or
                    fewer units
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
                <div className="flex items-center justify-between rounded-md border px-3 py-2">
                    <span className="flex items-center gap-2 text-sm font-medium">
                        <PackageX className="size-4 text-muted-foreground" />
                        Out of stock
                    </span>
                    <CustomBadge
                        variant={
                            outOfStockCount > 0 ? "destructive" : "secondary"
                        }
                    >
                        {outOfStockCount}
                    </CustomBadge>
                </div>
                {products.length === 0 ? (
                    <p className="py-4 text-center text-sm text-muted-foreground">
                        No low-stock products.
                    </p>
                ) : (
                    <div className="grid gap-2">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-sm"
                            >
                                <span className="truncate font-medium">
                                    {product.name}
                                </span>
                                <CustomBadge
                                    variant={
                                        product.stockQty === 0
                                            ? "destructive"
                                            : "warning"
                                    }
                                >
                                    {product.stockQty} left
                                </CustomBadge>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

function RecentSalesCard({ sales }: { sales: RecentSale[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent transactions</CardTitle>
                <CardDescription>
                    Latest completed sales and cashier totals
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order</TableHead>
                            <TableHead>Cashier</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sales.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={4}
                                    className="h-24 text-center text-muted-foreground"
                                >
                                    No transactions yet.
                                </TableCell>
                            </TableRow>
                        ) : (
                            sales.map((sale) => (
                                <TableRow key={sale.id}>
                                    <TableCell className="font-medium">
                                        {sale.orderNumber}
                                    </TableCell>
                                    <TableCell>{sale.cashier}</TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {formatTime(sale.createdAt)}
                                    </TableCell>
                                    <TableCell className="text-right font-medium tabular-nums">
                                        {formatCurrency(sale.total)}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}

export default function Dashboard({
    stats,
    salesTrend,
    topProducts,
    lowStockProducts,
    recentSales,
}: Props) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="grid gap-6">
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard
                        title="Sales today"
                        value={formatCurrency(stats.salesToday)}
                        description="Gross sales from completed orders"
                        icon={Banknote}
                    />
                    <MetricCard
                        title="Orders today"
                        value={stats.ordersToday.toLocaleString()}
                        description="Completed transactions"
                        icon={ReceiptText}
                    />
                    <MetricCard
                        title="Average order"
                        value={formatCurrency(stats.averageOrderValue)}
                        description="Average value per transaction"
                        icon={TrendingUp}
                    />
                    <MetricCard
                        title="Units sold today"
                        value={stats.unitsSoldToday.toLocaleString()}
                        description="Total product quantity sold"
                        icon={ShoppingBasket}
                    />
                </section>

                <section className="grid gap-6 xl:grid-cols-2">
                    <SalesTrendCard data={salesTrend} />
                    <TopProductsCard products={topProducts} />
                </section>

                <section className="grid gap-6 xl:grid-cols-3">
                    <div className="xl:col-span-2">
                        <RecentSalesCard sales={recentSales} />
                    </div>
                    <StockAlertsCard
                        products={lowStockProducts}
                        lowStockCount={stats.lowStockCount}
                        outOfStockCount={stats.outOfStockCount}
                    />
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard(),
        },
    ],
};
