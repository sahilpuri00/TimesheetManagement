import { useForm, useFieldArray } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addDraft, submit } from "./timesheetSlice";
import { v4 as uuid } from "uuid";

export default function TimesheetEntryPage() {
  const dispatch = useDispatch();
  const { register, control, handleSubmit } = useForm({
    defaultValues: { entries: [] }
  });

  const { fields, append } = useFieldArray({
    control,
    name: "entries"
  });

  const onSave = data => {
    dispatch(
      addDraft({
        id: uuid(),
        status: "Draft",
        entries: data.entries
      })
    );
  };

  return (
    <div>
      <h2>Timesheet Entry</h2>

      <form onSubmit={handleSubmit(onSave)}>
        {fields.map((f, i) => (
          <div key={i}>
            <input type="date" {...register(`entries.${i}.date`)} />
            <input {...register(`entries.${i}.projectCode`)} />
            <input type="number" max={24} {...register(`entries.${i}.hours`)} />
            <input {...register(`entries.${i}.description`)} />
          </div>
        ))}
        <button type="button" onClick={() => append({})}>
          Add Entry
        </button>
        <br />
        <button type="submit">Save Draft</button>
      </form>
    </div>
  );
}
