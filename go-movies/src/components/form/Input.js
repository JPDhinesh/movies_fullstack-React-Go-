const Input = (props, ref) => {
  return (
    <div className="mb-3">
      <label htmlFor={props.name} className="form-label">
        {props.title}
      </label>
      <input
        type={props.type}
        className="form-control"
        id={props.name}
        name={props.name}
        ref={ref}
        value={props.value}
        autoComplete={props.autoComplete}
        placeholder={props.placeholder}
        onChange={props.onChange}
      ></input>
      <div className={props.errorDiv}>{props.errorMsg}</div>
    </div>
  );
};

export default Input;
