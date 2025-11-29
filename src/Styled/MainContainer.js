import styled from 'styled-components';
const Container = styled.div`
    width: 1200px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto;
    height: 100vh;

    .content h1{
        font-size: 84px;
        white-space: nowrap;
    }
`;

export default Container;

export const MainContainer = styled.div`
    padding-top: 70px;
    display: flex;
    flex-direction:column;
    align-items: center;
    .top_section{
        display: flex;
        gap: 100px;
        justify-content: center;
        align-items: center;
        flex-wrap: wrap;
    }
`