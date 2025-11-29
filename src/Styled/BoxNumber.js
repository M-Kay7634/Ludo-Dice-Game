import styled from "styled-components";
const BoxNumber = styled.div`
    width: 72px;
    height: 72px;
    border: 2px solid black;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 700;
    background-color: ${(props)=> props.isSelected ? "black":"white"};
    color: ${(props)=> !props.isSelected ? "black":"white"};
`;
export default BoxNumber;