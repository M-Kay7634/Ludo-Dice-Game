import { useState } from "react";
import styled from "styled-components";
import {OutLineButton} from '../Styled/Buttons';
import Rules from "./Rules";
import DiceContainer from '../Styled/DiceContainer';
const RoleDice = ({ Rule, setRules,setScore,currentDice, roleDice}) =>{
    
    const showRules = () =>{
        return(<div>
            show rules is working.
        </div>)
    }
    const ResetScore = ()=>{
        setScore(0);
    }
    const HandleRules = ()=>{
        setRules((prev)=> !prev);
    }
    
    return(<>
        <DiceContainer>
                <div className="dice" onClick={roleDice} >
                    <img src={`/Images/${currentDice}_Dice.png`} alt="img not found" />
                </div>
                <p>Click on Dice to roll</p>
                <OutLineButton
                    onClick={ResetScore}
                >Reset game</OutLineButton>
                <OutLineButton
                    onClick={HandleRules}
                >{!Rule ? "Hide":"Show"} rules!</OutLineButton>
        </DiceContainer>
        {Rule==false && <Rules/>}
    </>)
}
export default RoleDice;






