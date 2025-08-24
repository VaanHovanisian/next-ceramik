import Image from 'next/image';
import React from 'react';

interface Props {
     className?: string;
}

export const Logo: React.FC<Props> = (props) => {
     const {} = props;
     return (
        <Image src="/logo.svg" alt='logo' width={150} height={150} />

      
    );
}