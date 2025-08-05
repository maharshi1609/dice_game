import styled from "styled-components";
import { Button } from "../styled/Button";

const StateGames = ({ toggle }) => {
  return (
    <Container>
      <div>
        <img src="/images/dice_img.png" alt="dices image" />
      </div>
      <div className="content">
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  );
};

export default StateGames;

const Container = styled.div`
  max-width: 1180px;
  height: 100vh;
  display: flex;
  margin: 0 auto;
  align-items: center;

  .content {
    h1 {
      font-size: 96px;
      white-space: nowrap;
    }
  }
`;


