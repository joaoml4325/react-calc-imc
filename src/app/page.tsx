'use client'

import { Header } from '@/components/header';
import styles from './page.module.css';
import { LeftSide } from '@/components/leftSide';
import { RightSide } from '@/components/rightSide';
import { useState } from 'react';
import { Level } from '@/helpers/imc';

const Page = () => {
  const [heightField, setHeightField] = useState<number>(0);
  const [weightField, setWeightField] = useState<number>(0);
  const [toShow, setToShowItem] = useState<Level | null>(null);
  
  return (
    <div className="styles.main pb-12.5 sm:pb-0">
      <Header />
      <div className='flex max-w-225 mx-auto gap-12.5 flex-col px-4 lg:flex-row lg:px-0 lg:gap-20'>
        <LeftSide
          toShow={toShow}
          setToShowItem={setToShowItem}
          heightField={heightField}
          setHeightField={setHeightField}
          weightField={weightField}
          setWeightField={setWeightField} 
        />

        <RightSide
          toShow={toShow}
          setToShowItem={setToShowItem}
          setHeightField={setHeightField}
          setWeightField={setWeightField}
        />
      </div>
    </div>
  );
}

export default Page;