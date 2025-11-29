import ScoreBox from '../Styled/ScoreBox';
const TotalScore = ({score})=>{
    return(
        <ScoreBox>
            <h1>{score}</h1>
            <p>Total Score</p>
        </ScoreBox>
    )
}
export default TotalScore;


