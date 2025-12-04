import React from 'react'
import {BoxCard} from "../Default/Box/BoxCard.jsx";
import Menu from "../Menu/Menu.jsx";
import {TypographyCard} from "../Default/Typography/TypographyCard.jsx"
import Slide from '@mui/material/Slide';
import Styles from "./Header.module.scss"

import backgroundImage from "../../assets/img/full.webp";


export const Header = () => {
    return (
        <>

            <BoxCard component='div' sx={{
                minHeight: {xs: '40vh', sm: '50vh', md: '70vh', lg: '80vh'},
                width: '100vw',
                background: 'black',
                backgroundImage: `url(${backgroundImage})`,
                backgroundPosition: {xs: '10rem', md: '15rem', lg: '20rem'},
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                borderTopLeftRadius: '1.5rem',
                borderBottomLeftRadius: '1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'column',

                mt: '1rem'
            }}>


                <Menu/>
                <div className={Styles.texto}>
                    <div>
                        <h1>SOLUÇÕES AVANÇADAS</h1>
                    </div>
                    <div>
                        <p>Em eletrônica de potência e sistemas de energia para a industria moderna</p>
                    </div>
                </div>


            </BoxCard>
            <div className={Styles.entryText}>


                <BoxCard  component='section' sx={{ boxShadow: 15, mx:'1rem',mt:'6rem',mb:'6rem', border: 'white'}}>

                    <Slide timeout={1500} direction="left" in={true} mountOnEnter unmountOnExit>
                        <p>Especializada no desenvolvimento de tecnologias
                            de ponta para eletrônica depotência, sistemas de
                            energia e automação industrial. Oferecemos soluções
                            completas desde <span> conversores e inversores </span> até
                            sistemas inteligentes de<span> gestão energética
                            e mobilidade elétrica.</span></p>
                    </Slide>
                </BoxCard>
            </div>
        </>
    )
}
