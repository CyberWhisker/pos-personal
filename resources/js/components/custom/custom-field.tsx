import React, { ReactNode } from 'react';

import {
    FieldDescription,
    FieldGroup,
    FieldLegend,
    FieldSet,
} from '../ui/field';

interface CustomFieldProps {
    legend?: string;
    description?: string;
    children: ReactNode;
}

export default function CustomField({
    legend,
    description,
    children,
}: CustomFieldProps) {
    return (
        <FieldSet>
            <FieldLegend>{legend}</FieldLegend>

            {description && <FieldDescription>{description}</FieldDescription>}

            <FieldGroup>{children}</FieldGroup>
        </FieldSet>
    );
}
