import RulesContainer from '../Styled/Rules';

const Rules = () =>{
    return(<RulesContainer>
        <h2>How to play Game</h2>
        <ul className="text">
            <li>Select any number</li>
            <li>after click on dice if selected number is equal to dice number you will get same points direction.</li>
            <li>if you get wrong guss then 2 point will be deducted</li>
        </ul>
    </RulesContainer>)
}
export default Rules;

