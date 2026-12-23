import type { ComponentProps } from "react";
import { Badge as ShadcnBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ShadcnBadgeVariant = NonNullable<
    ComponentProps<typeof ShadcnBadge>["variant"]
>;

export type CustomBadgeVariant = ShadcnBadgeVariant | "warning" | "success";

type CustomBadgeProps = Omit<
    ComponentProps<typeof ShadcnBadge>,
    "variant"
> & {
    variant?: CustomBadgeVariant;
};

const customVariants = {
    warning:
        "border-transparent bg-amber-500/10 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
    success:
        "border-transparent bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
} as const;

export default function CustomBadge({
    className,
    variant = "default",
    ...props
}: CustomBadgeProps) {
    let baseVariant: ShadcnBadgeVariant;
    let customVariantClass: string | undefined;

    if (variant === "warning") {
        baseVariant = "outline";
        customVariantClass = customVariants.warning;
    } else if (variant === "success") {
        baseVariant = "outline";
        customVariantClass = customVariants.success;
    } else {
        baseVariant = variant;
    }

    return (
        <ShadcnBadge
            {...props}
            variant={baseVariant}
            className={cn(customVariantClass, className)}
        />
    );
}
