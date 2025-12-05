import AppBar from '@mui/material/AppBar';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import Box from "@mui/material/Box";

import * as React from "react";
import LOGO from '../../assets/img/logoBranco.png'




export default function Footer() {
    return (
        <Stack spacing={2} sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between'}}>

                <AppBar position="static" color="#000000">
                    <Toolbar sx={{justifyContent: 'space-between'}} >

                        <Typography variant="h6"

                                    component="div"
                                    sx={{
                                        fontFamily: 'texto, sans-serif',
                                        fontSize: '0.7rem',
                                        color: 'white',
                                        maxWidth:'50%'

                        }}>
                            © 2025 Nidavellir. Todos os direitos reservados.
                        </Typography>

                            <Box
                                component="img"
                                src={LOGO}
                                alt="logo"
                                sx={{
                                    maxWidth: {xs: '10rem', md: '10rem'},
                                    display: 'flex',
                                    alignItems:'center',
                                    mb:'0.5rem'
                                }}
                            />


                    </Toolbar>
                </AppBar>

        </Stack>
    );
}