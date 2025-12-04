import React from 'react'
import {BoxCard} from "../Default/Box/BoxCard.jsx";
import Styles from './grid.module.scss'
import {TypographyCard} from "../Default/Typography/TypographyCard.jsx";



export const Grid = ({
                         imageURL,
                         title,
                         description,

                     }) => {

    console.log(`url(${imageURL})`)
    return (
        <>

            <BoxCard className={Styles.grid}
                component='figure'
                 sx={{

                    mt: '6rem',
                    height: '40vh',
                    display: 'relative',

                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: 'start',
                    backgroundImage: `url(${imageURL})`,
                    backgroundSize: 'cover'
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
                            fontSize: '2rem',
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
                            fontSize: '1rem',
                            color: 'white',
                        }}>
                        {description}
                    </TypographyCard>
                </BoxCard>

            </BoxCard>


        </>
    )
}
