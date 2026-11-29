import PropTypes from "prop-types";

function Input({ name, placeholder, handleInput, type = "text", label }) {
  return (
    <div className="input-wrapper">
      {label && <label htmlFor={name}>{label}</label>}
      <input
        id={name}
        name={name}
        type={type}
        onChange={handleInput}
        placeholder={placeholder}
        className="input-field"
      />
    </div>
  );
}

Input.propTypes = {
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  handleInput: PropTypes.func.isRequired,
  type: PropTypes.string,
  label: PropTypes.string,
};

export default Input;
