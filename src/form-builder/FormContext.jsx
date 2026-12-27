import { createContext, useContext, useReducer, useRef, useCallback, useMemo } from "react";

const FormContext = createContext(null);

// Форма по умолчанию (её можно заменить через prop initialFields)
export const defaultFields = [
  { id: 1, name: "Name", type: "text", required: true, options: [] },
  { id: 2, name: "Email", type: "email", required: true, options: [] },
  { id: 3, name: "Age", type: "number", required: false, options: [] },
  { id: 4, name: "Country", type: "select", required: false, options: ["Kazakhstan", "Russia", "Other"] },
];

const omit = (object, key) => Object.fromEntries(Object.entries(object).filter(([k]) => k !== String(key)));

// ───────── State Reducer Pattern: все изменения состояния формы проходят через dispatch(action) ─────────
export function defaultReducer(state, action) {
  switch (action.type) {
    case "ADD_FIELD":
      return { ...state, fields: [...state.fields, action.field] };

    case "REMOVE_FIELD":
      return {
        ...state,
        fields: state.fields.filter((f) => f.id !== action.id),
        values: omit(state.values, action.id),
        errors: omit(state.errors, action.id),
      };

    case "UPDATE_FIELD": {
      const old = state.fields.find((f) => f.id === action.id);
      const typeChanged = action.changes.type !== undefined && action.changes.type !== old?.type;
      return {
        ...state,
        fields: state.fields.map((f) => (f.id === action.id ? { ...f, ...action.changes } : f)),
        // при смене типа старое значение и ошибка больше не актуальны
        values: typeChanged ? omit(state.values, action.id) : state.values,
        errors: typeChanged ? omit(state.errors, action.id) : state.errors,
      };
    }

    case "UPDATE_VALUE":
      return {
        ...state,
        values: { ...state.values, [action.id]: action.value },
        errors: omit(state.errors, action.id), // ошибка поля исчезает, когда пользователь его меняет
      };

    case "RESET_FORM":
      return { ...state, values: {}, errors: {} };

    case "SET_ERRORS":
      return { ...state, errors: action.errors };

    default:
      return state;
  }
}

// Проверка значений: возвращает объект { idПоля: "сообщение" } только для неверных полей
export function validateFields(fields, values) {
  const errors = {};
  fields.forEach((field) => {
    const value = String(values[field.id] ?? "").trim();
    if (value === "") {
      if (field.required) errors[field.id] = "Обязательное поле";
      return;
    }
    if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      errors[field.id] = "Введите корректный email";
    }
    if (field.type === "number" && Number.isNaN(Number(value))) {
      errors[field.id] = "Введите корректное число";
    }
  });
  return errors;
}

// FormProvider хранит структуру формы, значения и ошибки и раздаёт их через Context.
// reducer (необязательно) — собственный reducer: reducer(state, action, defaultReducer).
// Он может переопределить любое действие или вызвать defaultReducer, чтобы расширить стандартное поведение.
export function FormProvider({ children, reducer: customReducer, initialFields = defaultFields }) {
  const reducer = useCallback(
    (state, action) => (customReducer ? customReducer(state, action, defaultReducer) : defaultReducer(state, action)),
    [customReducer]
  );
  const [state, dispatch] = useReducer(reducer, { fields: initialFields, values: {}, errors: {} });
  const nextId = useRef(Math.max(0, ...initialFields.map((f) => f.id)) + 1);

  const addField = useCallback(() => {
    const id = nextId.current++;
    dispatch({ type: "ADD_FIELD", field: { id, name: `Field ${id}`, type: "text", required: false, options: [] } });
  }, []);
  const removeField = useCallback((id) => dispatch({ type: "REMOVE_FIELD", id }), []);
  const updateField = useCallback((id, changes) => dispatch({ type: "UPDATE_FIELD", id, changes }), []);
  const updateValue = useCallback((id, value) => dispatch({ type: "UPDATE_VALUE", id, value }), []);
  const resetForm = useCallback(() => dispatch({ type: "RESET_FORM" }), []);

  // Проверяет форму, записывает ошибки в состояние и возвращает true, если ошибок нет
  const validateForm = () => {
    const errors = validateFields(state.fields, state.values);
    dispatch({ type: "SET_ERRORS", errors });
    return Object.keys(errors).length === 0;
  };

  const value = useMemo(
    () => ({ ...state, dispatch, addField, removeField, updateField, updateValue, resetForm, validateForm }),
    // validateForm зависит от state, поэтому отдельно его в зависимости не добавляем
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, addField, removeField, updateField, updateValue, resetForm]
  );
  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

export function useForm() {
  const context = useContext(FormContext);
  if (!context) throw new Error("useForm нужно использовать внутри <FormProvider>");
  return context;
}
