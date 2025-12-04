import React from 'react'
import {BoxCard} from "../Default/Box/BoxCard.jsx";
import Styles from './grid.module.scss'
import {TypographyCard} from "../Default/Typography/TypographyCard.jsx";



export const Grid = ({
                         imageURL,
                         title,
                         description,

                     }) => {


    return (
        <>

            <BoxCard
                component='figure'
                 sx={{


                    height: '40vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: 'start',
                    backgroundImage: `url(${imageURL})`,
                    backgroundSize: 'cover',
                     borderRadius: '10px',
                }}
            >
                <BoxCard component='section' sx={{
                    boxShadow: 15,
                    mt: '1rem',

                    border: 'white',
                    backgroundColor: 'rgba(0,0,0,0.8)'
                }}>
                    <TypographyCard
                        variant="h6"
                        component="h6"
                        sx={{
                            fontFamily: 'titulo, sans-serif',
                            letterSpacing: '0.125rem',
                            fontSize: { xs: '2rem', sm: '1.5rem', md: '1.2rem', lg: '1.6rem', xl: '2rem' },
                            color: 'white',
                        }}

                    >
                        {title}
                    </TypographyCard>
                </BoxCard>
                <BoxCard component='section' sx={{
                    boxShadow: 15,
                    mt: '1rem',
                    border: 'white',
                    backgroundColor: 'rgba(0,0,0,0.8)'
                }}>
                    <TypographyCard
                        variant="body1"
                        component="p"
                        sx={{
                            fontFamily: 'texto, sans-serif',
                            letterSpacing: '0.125rem',
                            fontSize: { xs: '1rem', sm: '1rem', md: '0.8rem', lg: '1.2rem', xl: '2rem' },
                            color: 'white',
                        }}>
                        {description}
                    </TypographyCard>
                </BoxCard>

            </BoxCard>


        </>
    )
}
