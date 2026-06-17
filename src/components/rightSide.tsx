import { levels, Level } from '@/helpers/imc';   
import { GridItem } from './gridItem';
import Image from 'next/image';
import leftArrowImage from '@/assets/leftarrow.png';

type Props = {
    toShow: Level | null;
    setToShowItem: (item: Level | null) => void;
    setHeightField: (item: number) => void;
    setWeightField: (item: number) => void;
}

export const RightSide = ({ toShow, setToShowItem, setHeightField, setWeightField }: Props) => {
    const handleBackButton = () => {
        setToShowItem(null);
        setHeightField(0);
        setWeightField(0);
    }
    
    return (
        <div className="flex flex-1">
            {!toShow &&
                <div className='flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5'>
                    {levels.map((item, key) => (
                        <GridItem key={key} data={item} />
                    ))}
                </div>
            }
            {toShow &&
                <div className='w-full h-full'>
                    <div
                        className='w-17.5 h-17.5 bg-[#227c9d] absolute flex justify-center items-center cursor-pointer rounded-tl-[10px] rounded-tr-0 rounded-bl-0 rounded-br-[10px] lg:rounded-full lg:-ml-8.75 lg:mt-36.25 transition-color duration-200 hover:opacity-80'
                        onClick={handleBackButton}
                    >
                        <Image src={leftArrowImage} alt='' className='w-6.25' />
                    </div>
                    <GridItem data={toShow}  />
                </div>
            }
        </div>
    );
}