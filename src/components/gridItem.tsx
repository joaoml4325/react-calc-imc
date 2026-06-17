import { Level } from "@/helpers/imc";
import up from '@/assets/up.png';
import down from '@/assets/down.png';
import Image from "next/image";

type Props = {
    data: Level;
}

export const GridItem = ({ data }: Props) => {
    const icon = data.icon === 'up' ? up : down;

    return (
        <div className="h-full flex flex-1 flex-col justify-center items-center text-white rounded-lg p-5" style={{ backgroundColor: data.color }}>
                <div className="w-17.5 h-17.5 rounded-full bg-black/10 flex justify-center items-center">
                    <Image
                        src={icon}
                        alt={data.icon}
                        className="w-7.5"
                    />
                </div>
                <div className="text-2xl font-bold mt-1.25">
                    {data.title}
                </div>

                {data.yourImc &&
                    <div className="text-lg mt-2.5 mb-12.5">
                        Seu IMC é de {data.yourImc} Kg/m²
                    </div>
                }
                
                <div className="text-sm">
                    <>
                        IMC está entre <strong>{data.imc[0]}</strong> e <strong>{data.imc[1]}</strong>
                    </>
                </div>
        </div>
    );
}