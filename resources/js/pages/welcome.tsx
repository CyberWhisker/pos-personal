import { Link, usePage } from "@inertiajs/react";
import {
    ArrowRight,
    BarChart3,
    BookOpen,
    CheckCircle2,
    Package,
    Receipt,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Zap,
} from "lucide-react";
import CustomBadge from "@/components/custom/custom-badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import WebLayout from "@/layouts/web-layout";
import { dashboard, login, register } from "@/routes";

const features = [
    {
        title: "Fast Tingi & Checkout",
        description:
            "Search items, scan barcodes, sell by piece or pack, and complete counter sales in seconds.",
        icon: ShoppingCart,
    },
    {
        title: "Real-Time Inventory",
        description:
            "Stock levels adjust automatically after every sale, with low-stock alerts before you run out.",
        icon: Package,
    },
    {
        title: "Utang Ledger",
        description:
            "Track customer balances, partial payments, and due dates digitally instead of a paper notebook.",
        icon: BookOpen,
    },
    {
        title: "Receipts & Orders",
        description:
            "Generate clean digital or printable receipts, review order history, and handle voids or refunds smoothly.",
        icon: Receipt,
    },
    {
        title: "Sales Analytics",
        description:
            "Monitor daily revenue, fast-moving goods, and cashier shifts from a clear overview dashboard.",
        icon: BarChart3,
    },
    {
        title: "Cash, GCash & Role Access",
        description:
            "Record cash and e-wallet payments with automatic change, backed by role permissions for owners and bantay.",
        icon: Smartphone,
    },
];

const highlights = [
    "Built for sari-sari counters",
    "No card terminal required",
    "Digital utang & partial payments",
    "Works on desktop and tablet",
];

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <WebLayout>
            <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <section
                    id="home"
                    className="flex flex-col items-center py-10 text-center sm:py-16"
                >
                    <CustomBadge
                        variant="secondary"
                        className="mb-4 gap-1.5 px-3 py-1"
                    >
                        <Zap className="h-3.5 w-3.5" />
                        Sari-Sari Point of Sale
                    </CustomBadge>

                    <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
                        Run your sari-sari store faster with a simple, reliable
                        POS
                    </h1>

                    <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
                        Handle tingi checkout, stock, GCash logs, receipts, and
                        utang records in one place — built for everyday
                        neighborhood counters.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        {auth.user ? (
                            <Button asChild size="lg">
                                <Link href={dashboard()}>
                                    Go to Dashboard
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        ) : (
                            <>
                                <Button asChild size="lg">
                                    <Link href={register()}>
                                        Get Started
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg">
                                    <Link href={login()}>Log in</Link>
                                </Button>
                            </>
                        )}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                        {highlights.map((item) => (
                            <span
                                key={item}
                                className="flex items-center gap-1.5"
                            >
                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                {item}
                            </span>
                        ))}
                    </div>
                </section>

                <Separator className="my-8" />

                {/* Features Grid */}
                <section id="features" className="py-8">
                    <div className="mb-10 text-center">
                        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            Everything you need at the counter
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Streamlined tools designed to keep pilas moving and
                            tindahan records accurate.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <Card
                                    key={feature.title}
                                    className="transition-colors hover:border-primary/40"
                                >
                                    <CardHeader>
                                        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <CardTitle className="text-lg">
                                            {feature.title}
                                        </CardTitle>
                                        <CardDescription>
                                            {feature.description}
                                        </CardDescription>
                                    </CardHeader>
                                </Card>
                            );
                        })}
                    </div>
                </section>

                <Separator className="my-8" />

                {/* Call to Action */}
                <section id="get-started" className="py-8">
                    <Card className="bg-muted/40">
                        <CardContent className="flex flex-col items-center justify-between gap-6 p-8 text-center sm:flex-row sm:text-left">
                            <div>
                                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                                    Ready to streamline your tindahan?
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                                    {auth.user
                                        ? "Jump back into your dashboard to manage products, utang, and daily sales."
                                        : "Create an account or sign in to start recording orders right away."}
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-3">
                                {auth.user ? (
                                    <Button asChild>
                                        <Link href={dashboard()}>
                                            Open Dashboard
                                        </Link>
                                    </Button>
                                ) : (
                                    <>
                                        <Button asChild variant="outline">
                                            <Link href={login()}>Log in</Link>
                                        </Button>
                                        <Button asChild>
                                            <Link href={register()}>
                                                Create Account
                                            </Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </section>
            </div>
        </WebLayout>
    );
}
