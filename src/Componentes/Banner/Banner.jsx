import { useEffect, useState } from "react";
import MobileStepperComponent from "../Default/MobileStepper/MobileStepperComponent.jsx";
import Styles from "./Banner.module.scss";
import {Grid} from "../Grid/Grid.jsx";
import Assistente from "../../assets/img/assistente.jpg";
import Eletroposto from "../../assets/img/carro.jpg";
import Retificador from "../../assets/img/Retificador.png";
import Lora from "../../assets/img/redelora.jpg";


const Banner = () => {

    const [activeStep, setActiveStep] = useState(0);
    const [isLoading, setLoading] = useState(true);
    const [produtos, setProdutos] = useState([]);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const imageMap = {
            "assistente-1": Assistente,
            "eletroposto-2": Eletroposto,
            "retificador-1": Retificador,
            "Rede-Lora": Lora,
        };

        fetch("/api/api.json")
            .then((response) => response.json())
            .then((data) => {
                const produtosComImagem = data.map((produto) => ({
                    ...produto,
                    imageURL: imageMap[produto.id] ?? produto.imageURL,
                }));
                setProdutos(produtosComImagem);
            })
            .catch((error) => setMessage(`Erro: ${error.message}`))
            .finally(() => setLoading(false));
    }, []);




    const produtoAtual = produtos[activeStep];
    const isDesktop = window.matchMedia('(min-width: 998px)').matches;
    const handleStepChange = (step) => { setActiveStep(step);};



    return (
        <div>

            <div className={Styles.row}>



                    {/*seleciona produto atraves do valor de activeStep*/}
                    {produtoAtual ? (
                        <div className={Styles.banner}>
                            {produtos.map((produto, index) => (
                                index === activeStep ? (
                                    <div
                                        key={produto.id}
                                        // className="col col-sx-12 col-md-8 col-lg-5 col-xl-4"
                                    >
                                        <Grid {...produto} />
                                    </div>
                                ) : null
                            ))}
                        </div>
                    ) : null
                    }
                    {/*ira adicionar dois banners caso isDesktop*/}

                    {produtoAtual && isDesktop ? (
                        <div className={Styles.banner}>
                            {produtos.map((produto, index) => (
                                index === activeStep + 1 ? (
                                    <div
                                        key={produto.id}
                                        // className="col col-sx-12 col-md-8 col-lg-5 col-xl-4"
                                    >
                                        <Grid {...produto} />
                                    </div>
                                ) : null
                            ))}
                        </div>
                    ) : null
                    }


            </div>


                <MobileStepperComponent
                    variant='progress'
                    steps={6}
                    position="static"
                    activeStep={activeStep}
                    setActiveStep={setActiveStep}
                    sx={{
                        bgcolor: 'transparent',
                    }}


                />



        </div>
    )
}


export default Banner
