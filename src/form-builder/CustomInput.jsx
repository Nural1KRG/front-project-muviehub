import { forwardRef, useImperativeHandle, useRef } from "react";
import Input from "./Input";

// useImperativeHandle: родителю доступны только методы focus(), clear() и getValue(), а не весь DOM-элемент
const CustomInput = forwardRef(function CustomInput(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => {
      inputRef.current.value = "";
    },
    getValue: () => inputRef.current.value,
  }));

  return <Input ref={inputRef} defaultValue="" placeholder="Type something..." aria-label="Custom input" {...props} />;
});
export default CustomInput;
