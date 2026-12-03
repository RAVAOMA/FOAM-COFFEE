function FormField({
  id,
  label,
  as = 'input',
  type = 'text',
  value,
  onChange,
  error = '',
  options = [],
  placeholder = '',
  rows = 4,
  isRequired = false,
}) {
  const controlProps = {
    id,
    name: id,
    value,
    onChange,
    className: `${as === 'select' ? 'form-select' : 'form-control'} ${error ? 'is-invalid' : ''}`,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
  }

  let control

  if (as === 'textarea') {
    control = <textarea {...controlProps} rows={rows} placeholder={placeholder} />
  } else if (as === 'select') {
    control = (
      <select {...controlProps}>
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )
  } else {
    control = <input {...controlProps} type={type} placeholder={placeholder} />
  }

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {label}
        {isRequired && <span className="text-danger"> *</span>}
      </label>
      {control}
      {error && (
        <div className="invalid-feedback" id={`${id}-error`}>
          {error}
        </div>
      )}
    </div>
  )
}

export default FormField
