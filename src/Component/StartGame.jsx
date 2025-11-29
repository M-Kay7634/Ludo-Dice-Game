import {Button} from '../Styled/Buttons.js';
import Container from '../Styled/MainContainer.js';

const StartGame = ({toggle})=>{
    return(
        <Container>
            <div>
            <img src="\Images\dices.png" alt="Dice Game" />
            </div>
            <div className='content'>
                <h1>Ludo Dice Game</h1>
                <Button onClick={toggle}>Play now!</Button>
            </div>
        </Container>
    )
}
export default StartGame;




