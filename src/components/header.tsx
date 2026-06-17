import poweredImage from '@/assets/powered.png'
import Image from 'next/image';

export const Header = () => {
    return (
        <header className='px-5 w-full max-w-225 my-10 mx-auto lg:px-0'>
            <Image
                src={poweredImage}
                alt=''
                className='w-40'
            />
        </header>
    );
}