import styled from "styled-components";

export const AppointmentsContainer = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 0;
  min-height: 80vh;
`;

export const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, 130px);
  justify-content: center;
  gap: 24px;
  width: 100%;
  padding: 20px 0;
  margin: 0;
  box-sizing: border-box;
`;

export const AppointmentCard = styled.article`
  background-color: ${(props) => props.theme.colors.surface};
  padding: 20px;
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  transition: transform 0.2s ease;
  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

export const InfoGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  span {
    font-size: 12px;
    text-transform: uppercase;
    color: #888;
    letter-spacing: 0.5px;
    font-weight: bold;
  }

  p {
    color: ${(props) => props.theme.colors.text};
    font-size: 16px;
    margin: 0;
  }
`;

export const Title = styled.h1`
  margin-bottom: 30px;
  color: ${(props) => props.theme.colors.text};
  font-size: 28px;
  font-weight: 700;
  text-align: center;
`;

export const StatusBadge = styled.span`
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  text-transform: capitalize;
  background-color: ${(props) =>
    props.$status === "cancelled" ? "rgba(231, 76, 60, 0.1)" : "#333"};
  color: ${(props) =>
    props.$status === "cancelled"
      ? props.theme.colors.error
      : props.theme.colors.primary};
  border: 1px solid
    ${(props) =>
      props.$status === "cancelled"
        ? "rgba(231, 76, 60, 0.3)"
        : "rgba(74, 144, 226, 0.3)"};
`;

export const CancelButton = styled.button`
  margin-top: 10px;
  padding: 8px 16px;
  background-color: transparent;
  color: ${(props) => props.theme.colors.error};
  border: 1px solid ${(props) => props.theme.colors.error};
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  align-self: flex-start;

  transition: all 0.3s ease;

  &:hover {
    background-color: ${(props) => props.theme.colors.error};
    color: white;
  }
`;

export const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  gap: 20px;
`;

export const HeroImage = styled.img`
  width: 100%;
  max-width: 700px;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
  border: 1px solid ${(props) => props.theme.colors.border};
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }
`;

export const Description = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  color: #ccc;
  margin-top: 20px;

  a {
    color: ${(props) => props.theme.colors.primary};
    text-decoration: none;
    font-weight: bold;
    &:hover {
      text-decoration: underline;
    }
  }
`;
