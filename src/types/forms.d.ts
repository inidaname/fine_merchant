type Path<T> = import("react-hook-form").Path<T>;
type FieldValues = import("react-hook-form").FieldValues;
type Control<T> = import("react-hook-form").Control<T>;
type RegisterOptions<T> = import("react-hook-form").RegisterOptions<T>;
type PathValue<T> = import("react-hook-form").PathValue<T, Path<T>>;
type InputProps = import("@chakra-ui/react").InputProps;
type TextareaProps = import("@chakra-ui/react").TextareaProps;

interface InputForm<T extends FieldValues> extends Omit<InputProps, "name"> {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  defaultValue?: PathValue<T>;
  helperText?: string;
}
interface TextareaForm<T extends FieldValues>
  extends Omit<TextareaProps, "name"> {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  defaultValue?: PathValue<T>;
  helperText?: string;
}
