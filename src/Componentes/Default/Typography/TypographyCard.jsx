import React from 'react'
import Typography from '@mui/material/Typography';

export const TypographyCard = (
    {
        variant,
        sx,
        children,
        noWrap,
        component,
        href,

    }
) => {
    return (
        <Typography variant={variant} noWrap={noWrap} component={component} href={href} sx={sx}>
            {children}

        </Typography>
    )
}

export default TypographyCard