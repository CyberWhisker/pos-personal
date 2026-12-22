import { useEffect } from "react";

import { usePage } from "@inertiajs/react";

import { toast } from "sonner";

type FlashProps = {
    flash: {
        success?: string;
        error?: string;
        [key: string]: unknown;
    };

    errors: Record<string, string>;
};

export function CustomToast() {
    const { flash, errors } = usePage<FlashProps>().props;
    
    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }

        if (flash.error) {
            toast.error(flash.error);
        }

        Object.values(errors).forEach((error) => {
            toast.error(error);
        });
    }, [flash, errors]);

    return null;
}
