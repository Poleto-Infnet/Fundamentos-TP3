import React from 'react'
import {BoxCard} from "../Default/Box/BoxCard.jsx";
import {TypographyCard} from "../Default/Typography/TypographyCard.jsx"
import IconButton from '@mui/material/IconButton';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import backgroundImage from "../../assets/img/full.webp";
import logo from "../../assets/img/logoBranco.png";

export const Header = () => {
    return (
        <>

            <BoxCard component='section' sx={{
                minHeight: '30vh',
                background: 'black',
                backgroundImage: `url(${backgroundImage})`,
                backgroundPosition: '10rem',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                borderTopLeftRadius: '1.5rem',
                borderBottomLeftRadius: '1.5rem',
                ml: '1rem',
                mt: '1rem'
            }}>
                <BoxCard component='section' sx={{
                    minHeight: '5vh',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between'
                }}>
                    <IconButton>
                        <MenuOutlinedIcon sx={{p: '0.5rem', color: 'white'}}/>
                    </IconButton>

                    <BoxCard component="img"
                             src={logo}
                             alt="Logo"
                             sx={{mb:'1rem',height: '2.5rem', width: 'auto', alignSelf: 'center'}}/>

                    <div>

                    </div>

                </BoxCard>
            </BoxCard>

        </>
    )
}
