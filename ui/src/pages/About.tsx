import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>About Sipher</h1>
      <div className={styles.content}>
        <p>
          Sipher is a modern web application designed to demonstrate and provide easy access to classical
          cryptographic techniques. From the ancient Caesar cipher to the more modern XOR operations,
          Sipher allows users to explore how these algorithms work.
        </p>
        <p>
          Originally built as a Flask application, it has been modernized into a monorepo featuring
           a FastAPI backend and a React frontend, ensuring better performance and a smoother user experience.
        </p>
      </div>
    </div>
  );
};

export default About;
