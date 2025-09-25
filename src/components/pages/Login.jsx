import styles from './login.module.css';
import Image from '/logimage.jpg';
import Google from '/Google.png';
import Facebook from '/Facebook.png';
import FillButton from '../reuseable/formfilbutton.jsx';

const Login = () => {
  return (
    <>
    <div className={styles.container}>
      <div className={styles.leftPanel}>
        <h1 className={styles.heading}>Welcome Back 👋</h1>
        <p className={styles.subText}>
          Today is a new day. It's your day. You shape it. Sign in to start managing your projects.
        </p>

        <label htmlFor="email" className={styles.label}>Email</label>
        <input type="email" id="email" placeholder="Example@email.com" className={styles.input} />

        <label htmlFor="password" className={styles.label}>Password</label>
        <input type="password" id="password" placeholder="At least 8 characters" className={styles.input} />

        <a href="#" className={styles.link}>Forgot Password?</a>

        <FillButton name="Sign in" style={{ backgroundColor: "#162d3a", color: 'white' }} />
        <p className={styles.divider}>Or</p>

        <FillButton name="Sign in with Google" img={Google} style={{ backgroundColor: "#f3f9fa" }} />
        <br />
        <FillButton name="Sign in with Facebook" img={Facebook} style={{ backgroundColor: "#f3f9fa" }} />

        <p className={styles.signupText}>
          Don’t you have an account? <a href="#">Sign up</a>
        </p>
      </div>

      <div className={styles.rightPanel}>
        <img src={Image} alt="Login Visual" />
      </div>
    </div>
    </>
  );
};

export default Login;
