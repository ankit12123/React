import './Button.css';
const Button = (props) => <button className={props.class} onClick={props.onClick}>{props.name}</button>
export default Button;
