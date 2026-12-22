import {
    AlertCircleIcon,
    AlertTriangleIcon,
    CheckCircle2Icon,
    InfoIcon,
} from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type AlertType = 'success' | 'warning' | 'error' | 'info';

type CustomAlertProps = {
    type?: AlertType;
    title: string;
    description?: string;
    className?: string;
};

export function CustomAlert({
    type = 'info',
    title,
    description,
    className = '',
}: CustomAlertProps) {
    const icons = {
        success: CheckCircle2Icon,
        warning: AlertTriangleIcon,
        error: AlertCircleIcon,
        info: InfoIcon,
    };

    const Icon = icons[type];

    return (
        <Alert
            variant={type === 'error' ? 'destructive' : 'default'}
            className={`max-w-md ${className}`}
        >
            <Icon />

            <AlertTitle>{title}</AlertTitle>

            {description && <AlertDescription>{description}</AlertDescription>}
        </Alert>
    );
}
