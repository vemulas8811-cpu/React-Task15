
import "../styles/Button.css";

const Button = ({ text, onClick, type = "button" }) => {
  return (
    <button className="custom-btn" onClick={onClick} type={type}>
      {text}
    </button>
  );
};

export default Button;