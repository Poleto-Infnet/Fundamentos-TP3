import React from 'react'
import {BoxCard} from "../Default/Box/BoxCard.jsx";
import IconButton from '@mui/material/IconButton';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import logo from "../../assets/img/logoBranco.png";

import Toolbar from '@mui/material/Toolbar';


const Menu = () => {
    return (
        <BoxCard component='div' sx={{
            minHeight: '5vh',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: {xs:'space-between', md: 'start'},
            alignItems: 'start'


        }}>
            <IconButton>
                <MenuOutlinedIcon sx={{
                    p: '0.5rem',
                    color: 'white',
                    display: {xs: 'block', md: 'none'},
                }}/>
            </IconButton>

            <BoxCard component="img"
                     src={logo}
                     alt="Logo"
                     sx={{
                         mb: '1rem',
                         mr: '35%',
                         height: {xs: '2.5rem', sm: '3rem', md: '3.5', lg: '4rem',xl: '5rem'},
                         width: 'auto',
                         alignSelf: 'center',
                     }}/>

            <BoxCard component="div" sx={{

                flexGrow: 1,
                maxWidth: '100%',
                height: {md: '6vh', lg: '8vh'},
                backgroundColor: '#252525',
                display: {xs: 'none', md: 'flex'},
                flexDirection: 'row',
                justifyContent: {xs: 'space-between', md: 'start'},
                borderBottomLeftRadius: '1rem',
            }}>

                <Toolbar sx={{mx: 'auto', alignSelf: 'center', gap: {md:'0.5rem', xl:'2rem'},}}>

                    <IconButton sx={{fontSize: {md:'1rem', lg:'1.5rem', xl:'2rem'}, color: "white", display: 'flex', flexDirection: "column "}}>

                        <p>HOME</p>
                    </IconButton>

                    <IconButton sx={{fontSize: {md:'1rem', lg:'1.5rem', xl:'2rem'},color: "white", display: 'flex', flexDirection: "column "}}>

                        <p>SOBRE</p>
                    </IconButton>

                    <IconButton sx={{fontSize: {md:'1rem', lg:'1.5rem', xl:'2rem'},color: "white", display: 'flex', flexDirection: "column "}}>

                        <p>PRODUTOS</p>

                    </IconButton>

                    <IconButton sx={{fontSize: {md:'1rem', lg:'1.5rem', xl:'2rem'},color: "white", display: 'flex', flexDirection: "column "}}>

                        <p>CONTATOS</p>

                    </IconButton>
                </Toolbar>


            </BoxCard>


        </BoxCard>
    )
}
export default Menu
