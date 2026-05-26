import { useState } from "react"
import { useEffect } from "react";

const Formulario = () => {
    const [materiaA, setMateriaA] = useState(0);
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState('');

    const alteraNome = (evento) => {

        setNome(estadoAnterior => {
            console.log(estadoAnterior);

            return evento.target.value;
        })

    }

    const calculaMedia = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        if(media >= 7) {
            return (
            <p> {nome} foi aprovado</p>
        )
        }else {
            return (
            <p> {nome} foi reprovado</p>
            )
        }
    }


    return (
        <form>
            <input type="text" placeholder="insira seu nome" onChange={alteraNome} />
            <input type="number" placeholder="primeira nota" onChange={evento => setMateriaA(parseInt(evento.target.value))} />
            <input type="number" placeholder="segunda nota" onChange={evento => setMateriaB(parseInt(evento.target.value))} />
            <input type="number" placeholder="terceira nota" onChange={evento => setMateriaC(parseInt(evento.target.value))} />
            <p>suas notas</p>
            {calculaMedia()}
        </form>
    )

}

export default Formulario