import { useRef, useState, useEffect } from "react";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import Button from "../patterns/Button";
import Input from "../form-builder/Input";
import SearchInput from "../form-builder/SearchInput";
import CustomInput from "../form-builder/CustomInput";
import FormBuilder from "../form-builder/FormBuilder";
import { FormProvider } from "../form-builder/FormContext";

// Пример собственного reducer: переопределяет ADD_FIELD (не больше 6 полей),
// остальные действия передаёт стандартному defaultReducer
const MAX_FIELDS = 6;
function limitedReducer(state, action, defaultReducer) {
  if (action.type === "ADD_FIELD" && state.fields.length >= MAX_FIELDS) {
    return state;
  }
  return defaultReducer(state, action);
}

function FormBuilderPage() {
  const searchRef = useRef(null);
  const customRef = useRef(null);
  const [customValue, setCustomValue] = useState("");
  const [controlled, setControlled] = useState("");
  const [useCustomReducer, setUseCustomReducer] = useState(false);

  useEffect(() => {
    document.title = "MovieHub — Form Builder";
  }, []);

  return (
    <Container maxWidth="1000px">
      <section className="patterns">
        <SectionHeader title="Advanced Form Builder" subtitle="Homework 13: Advanced Component Patterns II" align="left" />

        <h2>Input: controlled и uncontrolled</h2>
        <div className="pgrid">
          <div>
            <Input value={controlled} onChange={(e) => setControlled(e.target.value)} placeholder="Controlled (value + onChange)" />
            <p>Значение в state: «{controlled}»</p>
          </div>
          <div>
            <Input defaultValue="Начальный текст" aria-label="Uncontrolled input" />
            <p>Uncontrolled (defaultValue)</p>
          </div>
        </div>

        <h2>Refs</h2>
        <div className="prow">
          <SearchInput ref={searchRef} />
          <Button variant="secondary" onClick={() => searchRef.current.focus()}>Focus search</Button>
        </div>
        <div className="prow">
          <CustomInput ref={customRef} />
          <Button variant="secondary" onClick={() => customRef.current.focus()}>focus()</Button>
          <Button variant="danger" onClick={() => customRef.current.clear()}>clear()</Button>
          <Button onClick={() => setCustomValue(customRef.current.getValue())}>getValue()</Button>
        </div>
        <p>Результат getValue(): «{customValue}»</p>

        <h2>Form Builder</h2>
        <label className="fb-check">
          <input type="checkbox" checked={useCustomReducer} onChange={(e) => setUseCustomReducer(e.target.checked)} />
          Custom reducer (максимум {MAX_FIELDS} полей)
        </label>
        <FormProvider reducer={useCustomReducer ? limitedReducer : undefined}>
          <FormBuilder />
        </FormProvider>
      </section>
    </Container>
  );
}
export default FormBuilderPage;
