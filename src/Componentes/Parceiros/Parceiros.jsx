import React from 'react'
import Stack from '@mui/material/Stack';
import LOGO from "../../assets/img/logoBranco.png";
import Box from "@mui/material/Box";

export const Parceiros = () => {

    const logos = [
        {
            alt: "ICTIM",
            imageURL: LOGO
        },
        {
            alt: "ICTIM",
            imageURL: LOGO
        },
        {
            alt: "ICTIM",
            imageURL: LOGO
        },
        {
            alt: "ICTIM",
            imageURL: LOGO
        }
    ];

    return (
        <div>
            <Stack direction="row" spacing={2}>

                {logos.map((logo, index) => (
                    <div
                        key={`${logo.alt}-${index}`}
                    >

                        <Box
                            component="img"
                            src={logo.imageURL}
                            alt={logo.alt}
                            sx={{
                                maxWidth: {xs: '5rem', md: '5rem'},
                                mr: 2,
                                display: {xs: 'flex', md: 'none'},
                                flexGrow: 1,
                            }}
                        />
                    </div>
                ))}

            </Stack>
        </div>
    )
}
