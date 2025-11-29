import styled from 'styled-components';
const NumberSelectorContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: end;
    .flex{
        display: flex;
        flex-wrap: wrap;
        justify-content: space-evenly;
        gap: 24px;
    }
    p{

        font-size: 24px;
        font-weight: 700;
    }
`;

export default NumberSelectorContainer;