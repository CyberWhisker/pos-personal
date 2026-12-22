import React, { ReactNode } from 'react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from '@/components/ui/card';

interface CustomCardProps {
    title?: any;
    description?: string;
    icon?: ReactNode;
    action?: ReactNode;
    footer?: ReactNode;
    children?: ReactNode;
    className?: string;
}

export default function CustomCard({
    title,
    description,
    icon,
    action,
    footer,
    children,
    className,
}: CustomCardProps) {
    return (
        <Card className={className}>
            {(title || description || icon || action) && (
                <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                            {icon && (
                                <div className="flex size-10 items-center justify-center rounded-md bg-muted">
                                    {icon}
                                </div>
                            )}

                            <div>
                                {title && <CardTitle>{title}</CardTitle>}

                                {description && (
                                    <CardDescription className="mt-1">
                                        {description}
                                    </CardDescription>
                                )}
                            </div>
                        </div>

                        {action && <div>{action}</div>}
                    </div>
                </CardHeader>
            )}

            {children && <CardContent>{children}</CardContent>}

            {footer && <CardFooter>{footer}</CardFooter>}
        </Card>
    );
}
