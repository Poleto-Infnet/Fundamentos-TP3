import React from 'react'
import Box from '@mui/material/Box';


export const BoxCard = ({
    component,
    sx,
    children,
                            ...rest
}) => {
    return (

        <Box component={component} sx={sx} {...rest}>
            {children}
        </Box>

    )
}
