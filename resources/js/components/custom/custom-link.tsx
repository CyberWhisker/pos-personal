import { Link, InertiaLinkProps } from '@inertiajs/react';

export default function CustomLink({
    children,
    ...props
}: InertiaLinkProps) {
    return (
        <Link
            {...props}
            viewTransition
        >
            {children}
        </Link>
    );
}
