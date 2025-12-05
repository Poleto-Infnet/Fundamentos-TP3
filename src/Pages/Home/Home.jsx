import React from 'react'
import {Header} from "../../Componentes/Header/Header.jsx";
import Produtos from "../../Componentes/Produtos/Produtos.jsx";
import {Parceiros} from "../../Componentes/Parceiros/Parceiros.jsx";
import Footer from "../../Componentes/Footer/Footer.jsx";



export const Home = () => {
    return (
        <>
            <Header/>

            <Produtos/>

            <Parceiros/>

            <Footer/>
        </>
    )
}
