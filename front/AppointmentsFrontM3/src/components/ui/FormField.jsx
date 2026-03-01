import { FieldGroup, Label, StyledInput, ErrorMessage } from "./FormElements";

/**
 * Componente reutilizable para campos de formulario.
 * @param {string} label - Texto de la etiqueta.
 * @param {string} error - Mensaje de error (de Formik/Yup).
 * @param {string} name - Nombre único del campo.
 * @param {boolean} $compact - Si es true, aplica estilos reducidos.
 * @param {object} props - Atributos adicionales (type, placeholder, value, onChange, etc.)
 */
const FormField = ({ label, error, name, $compact, ...props }) => {
  return (
    <FieldGroup $compact={$compact}>
      {label && (
        <Label htmlFor={name} $compact={$compact}>
          {label}
        </Label>
      )}

      <StyledInput
        id={name}
        name={name}
        $hasError={!!error}
        $compact={$compact}
        {...props}
      />

      {error && <ErrorMessage $compact={$compact}>{error}</ErrorMessage>}
    </FieldGroup>
  );
};

export default FormField;
