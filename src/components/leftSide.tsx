import { calculateImc, Level } from "@/helpers/imc";
import { useState } from "react";

type Props = {
    toShow: Level | null;
    setToShowItem: (item: Level | null) => void;
    heightField: number;
    setHeightField: (item: number) => void;
    weightField: number;
    setWeightField: (item: number) => void;
}

export const LeftSide = ({ toShow, setToShowItem, heightField, setHeightField, weightField, setWeightField}: Props) => {
    const handleCalculateButton = () => {
        if(heightField && weightField) {
            setToShowItem(calculateImc(heightField, weightField));
        } else {
            alert('Preencha todos os campos.');
        }
    }

    return (
        <div className="flex-1">
            <h1 className="font-bold text-4xl text-[#3a4b5c]">Calcule o seu IMC.</h1>
            <p className="mb-10 text-[#6a7d8b]">IMC é a sigla para Índice de Massa Corporal, parâmetro adotado pela Organização Mundial da Saúde para calcular o peso ideal de cada pessoa.</p>

            <input
                type="number"
                placeholder="Digite a sua altura. Ex: 1.5 (em métros)"
                className="w-full border-b-2 border-black/20 focus:border-black py-2.5 px-.5 mb-5 text-sm outline-none transition-colors duration-200 disabled:opacity-50"
                value={heightField > 0 ? heightField : ''}
                onChange={e => setHeightField(parseFloat(e.target.value))}
                disabled={!toShow ? false : true}
            />

            <input
                type="number"
                placeholder="Digite seu peso. Ex: 75.3 (em Kg)"
                className="w-full border-b-2 border-black/20 focus:border-black py-2.5 px-.5 mb-5 text-sm outline-none transition-colors duration-200 disabled:opacity-50"
                value={weightField > 0 ? weightField : ''}
                onChange={e => setWeightField(parseFloat(e.target.value))}
                disabled={!toShow ? false : true}
            />

            <button 
                className="w-full bg-[#227c9d] text-white text-[15px] rounded-lg py-3.75 mt-10 transition-color duration-200 cursor-pointer hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleCalculateButton}
                disabled={!toShow ? false : true}
            >Calcular</button>
        </div>
    );
}