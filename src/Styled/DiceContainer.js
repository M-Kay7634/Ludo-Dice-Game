import styled from 'styled-components';
const DiceContainer = styled.div`
    width: 400px;
    height: 600px;
    margin-top: 48px;
    border: 1px solid black;
    display: flex;
    flex-direction: column ;
    justify-content: center;
    align-items: center;
    gap: 25px;
    padding: 20px;
    img{
        width: 200px;
        height: 200px;
    }
    .dice{
        cursor: pointer;
    }
    p{
        font-size: 24px;
    }
`;

export default DiceContainer;