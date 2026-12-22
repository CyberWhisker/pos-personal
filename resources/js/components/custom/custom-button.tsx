import React from 'react';
import { Button } from '../ui/button';
import { Spinner } from '../ui/spinner';

type PageProps = {
    children: React.ReactNode;
    type?: 'button' | 'submit' | 'reset';
    form?: string;
    processing?: boolean;
};

export default function CustomButton({ children, type, form, processing }: PageProps) {
    return <Button type={type} form={form} disabled={processing}>
        {children} {processing && <Spinner/>}
        </Button>;
}
