import { useState } from 'react';
import NumberSelectorContainer from '../Styled/NumberSelectorContainer';
import BoxNumber from '../Styled/BoxNumber';
const NumberSelector=({error, setError,selectNum, setSelectNum})=>{
    const arrNumber = [1,2,3,4,5,6];
    console.log(selectNum);
    const NumberHandler = (val)=>{
        setSelectNum(val);
        setError("");
    }
    return(<NumberSelectorContainer >
        <p>{error}</p>
        <div className='flex'>
            {arrNumber.map((val,i)=><BoxNumber 
                    isSelected = {val==selectNum}
                    key={val} 
                    onClick={()=>NumberHandler(val)}
                    >{val}
                </BoxNumber>)
            }
        </div>
        <p>Selected Number {selectNum}</p>
   </NumberSelectorContainer>)
}
export default NumberSelector;


