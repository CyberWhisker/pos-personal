import type { ImgHTMLAttributes } from 'react';

export default function AppLogoIcon({
    alt = 'App logo',
    ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
    return <img src="/appImg/Logo.png" alt={alt} {...props} />;
}
