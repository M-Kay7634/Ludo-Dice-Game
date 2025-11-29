import styled from "styled-components";
import NumberSelector from "./NumberSelector";
import TotalScore from "./TotalScore";
import RoleDice from "./RoleDice";
import {MainContainer} from '../Styled/MainContainer';
import { useState } from "react";

const GamePlay = ()=>{
    const [score, setScore] = useState(0);
    const [selectNum, setSelectNum] = useState(0);
    const [currentDice, setCurrentDice] = useState(1);
    const [error, setError] = useState();
    const [Rules, setRules] = useState(true);
    const roleDice = () =>{
        if(!selectNum){
            setError("You have not selected any number");
            return;
        }else{
            setError("");
        }
        const randNumber =Math.floor((Math.random()*100)%6+1);
        setCurrentDice((prev)=> randNumber);
        if(selectNum===randNumber){
            setScore((prev)=> prev+randNumber);
        }else{
            setScore((prev)=> prev-2);
        }
        setSelectNum(undefined);
    }
    return(
        <MainContainer>
            <div className="top_section">
                <TotalScore score={score}/>
                <NumberSelector error={error} setError={setError} selectNum={selectNum} setSelectNum={setSelectNum}/>
            </div>
            <RoleDice Rule={Rules} setRules={setRules} setScore={setScore} currentDice={currentDice} roleDice={roleDice}/>
        </MainContainer>
    )
}

export default GamePlay;

