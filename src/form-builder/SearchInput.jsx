import { forwardRef } from "react";
import Input from "./Input";

// forwardRef пробрасывает ref родителя на настоящий <input>, поэтому родитель может вызвать focus()
const SearchInput = forwardRef(function SearchInput(props, ref) {
  return <Input ref={ref} type="search" placeholder="Search..." aria-label="Search" {...props} />;
});
export default SearchInput;
