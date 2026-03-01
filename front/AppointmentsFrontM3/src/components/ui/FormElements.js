import styled from "styled-components";

export const MainWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  width: 100%;
  padding: 20px;
  background-color: ${(props) => props.theme.colors.background};
`;

export const StyledForm = styled.form`
  padding: ${(props) => (props.$compact ? "30px" : "40px")};
  background-color: ${(props) => props.theme.colors.surface};
  border-radius: ${(props) => (props.$compact ? "12px" : "16px")};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  width: 100%;
  max-width: ${(props) => (props.$compact ? "450px" : "400px")};
  display: flex;
  flex-direction: column;
`;

export const Title = styled.h1`
  margin: 0 0 ${(props) => (props.$compact ? "20px" : "30px")} 0;
  color: ${(props) => props.theme.colors.text};
  font-size: 28px;
  text-align: center;
  font-weight: 700;
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${(props) => (props.$compact ? "12px" : "20px")};
  width: 100%; /* Ocupa todo el ancho del formulario */
  box-sizing: border-box;
`;

export const Label = styled.label`
  font-size: ${(props) => (props.$compact ? "14px" : "15px")};
  font-weight: 600;
  color: ${(props) => props.theme.colors.textMuted};
  margin-bottom: ${(props) => (props.$compact ? "5px" : "8px")};
`;

export const StyledInput = styled.input`
  padding: ${(props) => (props.$compact ? "10px 14px" : "16px 18px")};
  box-sizing: border-box;
  font-size: ${(props) => (props.$compact ? "15px" : "16px")};
  background-color: ${(props) =>
    props.$hasError ? props.theme.colors.errorBg : props.theme.colors.inputBg};
  border: 1px solid
    ${(props) =>
      props.$hasError ? props.theme.colors.error : props.theme.colors.border};
  border-radius: ${(props) => (props.$compact ? "8px" : "12px")};
  color: white;
  transition: all 0.2s ease;
  width: 100%;

  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
    outline: none;
    box-shadow: 0 0 0 4px rgba(74, 144, 226, 0.1);
  }

  &[as="select"],
  & {
    cursor: pointer;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3e%3cpath d='M7 10l5 5 5-5z'/%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 18px;
    padding-right: 40px;
    appearance: none;

    option {
      background-color: ${(props) => props.theme.colors.surface};
      color: white;
      padding: 10px;
    }
  }
`;

export const ErrorMessage = styled.span`
  color: ${(props) => props.theme.colors.error};
  font-size: ${(props) => (props.$compact ? "12px" : "13px")};
  margin-top: 6px;
  font-weight: 500;
`;

export const SubmitButton = styled.button`
  margin-top: ${(props) => (props.$compact ? "10px" : "15px")};
  padding: ${(props) => (props.$compact ? "12px" : "16px")};
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${(props) => (props.$compact ? "8px" : "12px")};
  font-size: ${(props) => (props.$compact ? "16px" : "18px")};
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.colors.primaryHover};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    background-color: #444;
    color: #777;
    cursor: not-allowed;
  }
`;
