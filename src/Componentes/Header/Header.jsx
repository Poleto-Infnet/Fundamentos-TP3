import React from 'react'
import {BoxCard} from "../Default/Box/BoxCard.jsx";
import Menu from "../Menu/Menu.jsx";
import {TypographyCard} from "../Default/Typography/TypographyCard.jsx"

import backgroundImage from "../../assets/img/full.webp";


export const Header = () => {
    return (
        <>

            <BoxCard component='div' sx={{
                minHeight: {xs: '30vh', sm: '50vh', md: '70vh', lg: '80vh'},
                width: '100vw',
                background: 'black',
                backgroundImage: `url(${backgroundImage})`,
                backgroundPosition: {xs: '10rem', md: '15rem', lg: '20rem'},
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                borderTopLeftRadius: '1.5rem',
                borderBottomLeftRadius: '1.5rem',

                mt: '1rem'
            }}>


                <Menu/>


            </BoxCard>

        </>
    )
}
