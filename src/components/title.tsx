import React from 'react';
import { cn } from '@/lib/utils';

interface Props {
    className?: string;
    size: "s" | "m" | "l";
    children: React.ReactNode;
}

export const Title: React.FC<Props> = (props) => {
    const { className, children, size } = props;
    const setMapTag = {
        s: "h3",
        m: "h2",
        l: "h1",
    }

    const setMapSize = {
        s: "text-[24px]",
        m: "text-[32px]",
        l: "text-[36px]",
    }

    return React.createElement(setMapTag[size], {className: cn(setMapSize[size], className)} , children);
}; 


