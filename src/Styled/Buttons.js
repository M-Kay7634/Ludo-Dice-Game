import styled from 'styled-components';
export const Button = styled.button`
    color: white;
    padding: 10px 10px;
    min-width: 220px;
    height: 44;
    gap: 10px;
    background-color: #000000;
    border-radius: 5px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: 0.4s background ease-in;
    font-size: 16px;
    border: 1px solid black;

    &:hover{
        background-color: white;
        color: #000000;
        transition: 0.3s background ease-in;
    }
`;

export const OutLineButton = styled(Button)`
    color: black;
    background-color: white;
    &:hover{
        background-color: black;
        color: white;
    }
`;