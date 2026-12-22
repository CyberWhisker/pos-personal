import React, { ReactNode } from 'react';

import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from '../ui/item';

export interface CustomItemProps {
    title: ReactNode;
    description?: ReactNode;
    children?: ReactNode;
    media?: ReactNode;
    action?: ReactNode;
    variant?: 'default' | 'outline' | 'muted';
    className?: string;
}

export default function CustomItem({
    title,
    description,
    children,
    media,
    action,
    variant = 'muted',
    className,
}: CustomItemProps) {
    return (
        <Item variant={variant} className={`${className} transition-colors hover:bg-muted`}>
            {media && <ItemMedia variant="icon">{media}</ItemMedia>}

            <ItemContent>
                <ItemTitle>{title}</ItemTitle>
                <ItemDescription>{description}</ItemDescription>
                {children}
            </ItemContent>

            {action && <ItemActions>{action}</ItemActions>}
        </Item>
    );
}
