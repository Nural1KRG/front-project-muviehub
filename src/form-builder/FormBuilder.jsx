import { useState } from "react";
import FieldEditor from "./FieldEditor";
import FormPreview from "./FormPreview";
import { useForm } from "./FormContext";

// Конструктор: режим Edit (структура формы + живой предпросмотр) и режим Preview (форма для пользователя)
function FormBuilder() {
  const { fields, addField } = useForm();
  const [mode, setMode] = useState("edit");

  return (
    <div className="fb">
      <div className="task-filter" role="group" aria-label="Mode">
        <button className={mode === "edit" ? "chip active" : "chip"} aria-pressed={mode === "edit"} onClick={() => setMode("edit")}>Edit</button>
        <button className={mode === "preview" ? "chip active" : "chip"} aria-pressed={mode === "preview"} onClick={() => setMode("preview")}>Preview</button>
      </div>

      {mode === "edit" ? (
        <div className="fb-columns">
          <div>
            <h3>Поля формы</h3>
            {fields.map((field) => (
              <FieldEditor key={field.id} field={field} />
            ))}
            <button className="btn btn-primary" onClick={addField}>+ Add field</button>
          </div>
          <div>
            <h3>Live preview</h3>
            <FormPreview />
          </div>
        </div>
      ) : (
        <FormPreview showSubmit />
      )}
    </div>
  );
}
export default FormBuilder;
