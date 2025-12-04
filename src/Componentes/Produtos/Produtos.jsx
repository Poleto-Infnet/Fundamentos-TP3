import React, {useEffect, useState} from 'react'
import { Grid } from '../Grid/Grid.jsx'
import Retificador from '../../assets/img/Retificador.png'
import Styles from './produtos.module.scss'
import Assistente from "../../assets/img/assistente.jpg";
import Eletroposto from "../../assets/img/carro.jpg";
import Lora from "../../assets/img/redelora.jpg";

const Produtos = () => {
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


    return (
        <div>
            <div className={Styles.row}>
                {produtos.map((produto) => (
                    <div
                        key={produto.id}
                        className="col col-sx-12 col-md-5 col-lg-3 col-xl-4"
                    >
                        <Grid {...produto} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Produtos
