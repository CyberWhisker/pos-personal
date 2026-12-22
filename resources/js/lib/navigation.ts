import { usePage } from "@inertiajs/react";
import { dashboard } from "@/routes";
import categories from "@/routes/categories";
import users from "@/routes/users";
import { NavItem } from "@/types";
import {
    Boxes,
    Home,
    LayoutDashboard,
    LayoutGrid,
    History,
    Ruler,
    ScanBarcode,
    Sparkles,
    Tags,
    Users,
} from "lucide-react";
import products from "@/routes/products";
import { pos } from "@/routes";
import stockMovements from "@/routes/stock-movements";

const welcomeNav: NavItem[] = [
    { title: "Home", href: "#home", icon: Home },
    { title: "Features", href: "#features", icon: LayoutGrid },
    { title: "Get Started", href: "#get-started", icon: Sparkles },
];

const adminNav: NavItem[] = [
    { title: "Dashboard", href: dashboard(), icon: LayoutDashboard },
    { title: "POS Terminal", href: pos(), icon: ScanBarcode },
    { title: "Products", href: products.index(), icon: Boxes },
    { title: "Stock Movements", href: stockMovements.index(), icon: History },
    { title: "Category", href: categories.index(), icon: Tags },
    { title: "Users", href: users.index(), icon: Users },
];

const ADMIN_PREFIXES = [
    "/dashboard",
    "/pos",
    "/products",
    "/stock-movements",
    "/categories",
    "/catalog/product-units",
    "/users",
    "/settings",
];

function getPathname(url: string): string {
    // Strip query strings and hashes so matching stays accurate
    return url.split(/[?#]/)[0] || "/";
}

export function useMainNavItems(): NavItem[] {
    const { url } = usePage();
    const pathname = getPathname(url);

    const isAdminRoute = ADMIN_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    );

    return isAdminRoute ? adminNav : welcomeNav;
}
