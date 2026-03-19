import styles from "./field.module.css";

const Field = (props) => {
  const {
    className = "",
    id,
    label,
    type = "text",
    onInput,
    error,
    value,
    ref,
  } = props;

  return (
    <div className={`${styles.field} ${className}`}>
      <label className={styles.label} htmlor={id}>
        {label}
      </label>
      <input
        className={`${styles.input} ${error ? `${styles.isInvalid}` : ""}`}
        id={id}
        placeholder=" "
        autoComplete="off"
        type={type}
        onInput={onInput}
        value={value}
        ref={ref}
      />
      {error && (
        <span className={styles.error} title={error}>
          {error}
        </span>
      )}
    </div>
  );
};

export default Field;
