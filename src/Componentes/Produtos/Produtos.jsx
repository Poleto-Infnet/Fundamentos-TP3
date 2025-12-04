import React from 'react'
import {Grid} from '../Grid/Grid.jsx';
import Slide from '@mui/material/Slide';
import Retificador from '../../assets/img/Retificador.png'
import Styles from "./produtos.module.scss";

const Produtos = () => {
    const produtos = [
        {
            id: 'retificador-1',
            imageURL: Retificador,
            title: 'Retificador de Baixa Voltagem',
            description: 'Retificador de baixa voltagem para iluminaÇõÇœo pÇ§blica, garantindo uma tensÇœo estÇ­vel.'
        },
        {
            id: 'retificador-2',
            imageURL: Retificador,
            title: 'Retificador de Baixa Voltagem',
            description: 'Retificador de baixa voltagem para iluminaÇõÇœo pÇ§blica, garantindo uma tensÇœo estÇ­vel.'
        },
        {
            id: 'retificador-3',
            imageURL: Retificador,
            title: 'Retificador de Baixa Voltagem',
            description: 'Retificador de baixa voltagem para iluminaÇõÇœo pÇ§blica, garantindo uma tensÇœo estÇ­vel.'
        },
        {
            id: 'retificador-4',
            imageURL: Retificador,
            title: 'Retificador de Baixa Voltagem',
            description: 'Retificador de baixa voltagem para iluminaÇõÇœo pÇ§blica, garantindo uma tensÇœo estÇ­vel.'
        }
    ];

    const [visiveis, setVisiveis] = React.useState(() => produtos.map(() => false));
    const itemRefs = React.useRef([]);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(entry.target.dataset.index);
                        setVisiveis((prev) => prev.map((v, i) => (i === index ? true : v)));
                        observer.unobserve(entry.target); // anima apenas uma vez por item
                    }
                });
            },
            {threshold: 0.8}
        );

        itemRefs.current.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [produtos.length]);

    return (
        <div >
            <div className={Styles.row}>
                {produtos.map((produto, index) => (
                    <div
                        key={produto.id}
                        ref={(el) => {
                            itemRefs.current[index] = el;
                        }}
                        data-index={index}
                        className='col-sx-12 col-lg-5 col-xl-4  '
                    >
                        <Slide
                            timeout={1500}
                            direction="up"
                            in={visiveis[index]}
                            mountOnEnter
                            unmountOnExit
                        >
                            <div >
                                <Grid {...produto} />
                            </div>
                        </Slide>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Produtos
