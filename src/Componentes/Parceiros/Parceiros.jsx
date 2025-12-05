import React from 'react'
import Box from "@mui/material/Box";
import Incubadora from "../../assets/img/incubadora.png";
import CRC from "../../assets/img/crc.png";
import Inac from "../../assets/img/inac.png";
import prefeitura from "../../assets/img/prefeitura.png";
import Styles from './Parceiros.module.scss';
import TypographyCard from '../Default/Typography/TypographyCard.jsx'


export const Parceiros = () => {

    const logos = [
        {
            alt: "Computadores para Inclusão",
            imageURL: CRC
        },
        {
            alt: "Insituto Nova Agora de Cidadania",
            imageURL: Inac
        },
        {
            alt: "Incubadora de Robótica",
            imageURL: Incubadora
        },
        {
            alt: "Prefeitura de Marica",
            imageURL: prefeitura
        }
    ];

    return (
        <>
            <div className={Styles.logos}>
                <TypographyCard
                    variant='h2'
                    component='h2'
                    sx={{
                        textAlign: 'center',
                        my:'4rem',
                        fontFamily: 'titulo, sans-serif',
                        color: 'white',
                        letterSpacing: '0.250rem',
                        fontSize: '5rem',
                    }}>
                    Parceiros
                </TypographyCard>

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gridTemplateRows: 'repeat(2, 1fr)',
                        gap: 5,
                        maxWidth: '800px',
                        margin: '0 auto',
                        padding: '2rem',
                    }}
                >
                    {logos.map((logo, index) => (
                        <Box
                            key={`${logo.alt}-${index}`}
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <Box
                                component="img"
                                src={logo.imageURL}
                                alt={logo.alt}
                                sx={{
                                    maxWidth: { xs: '120px', sm: '150px', md: '180px' },
                                    width: '100%',
                                    height: 'auto',
                                }}
                            />
                        </Box>
                    ))}
                </Box>
            </div>
        </>
    )
}
