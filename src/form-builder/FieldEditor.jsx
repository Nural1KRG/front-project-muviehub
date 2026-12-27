import Input from "./Input";
import { useForm } from "./FormContext";

const types = ["text", "email", "number", "select"];

// Редактор одного поля: название, тип, обязательность, варианты (для select), удаление
function FieldEditor({ field }) {
  const { updateField, removeField } = useForm();

  const handleTypeChange = (type) => {
    const changes = { type };
    if (type === "select" && field.options.every((o) => o.trim() === "")) {
      changes.options = ["Option 1", "Option 2"];
    }
    updateField(field.id, changes);
  };

  return (
    <div className="fb-editor">
      <Input value={field.name} onChange={(e) => updateField(field.id, { name: e.target.value })} aria-label="Field name" />
      <select className="fb-input" value={field.type} onChange={(e) => handleTypeChange(e.target.value)} aria-label="Field type">
        {types.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
      <label className="fb-check">
        <input type="checkbox" checked={field.required} onChange={(e) => updateField(field.id, { required: e.target.checked })} />
        Required
      </label>
      <button className="btn btn-outline" onClick={() => removeField(field.id)}>Delete</button>
      {field.type === "select" && (
        <label className="fb-options">
          Options (по одному в строке)
          <textarea
            className="fb-input"
            rows="3"
            value={field.options.join("\n")}
            onChange={(e) => updateField(field.id, { options: e.target.value.split("\n") })}
          />
        </label>
      )}
    </div>
  );
}
export default FieldEditor;
