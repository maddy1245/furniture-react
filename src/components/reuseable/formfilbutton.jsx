import styles from '../pages/login.module.css';

const FillButton = (props) => {
  return (
    <button 
      className={styles.button}
      style={{ backgroundColor: props.style?.backgroundColor, color: props.style?.color }}
    >
      {props.img && <img src={props.img} alt="" />}
      {props.name}
    </button>
  );
};

export default FillButton;