import styles from './Home.module.css';
import CipherCard from '../components/CipherCard';
import { CIPHER_CONFIGS } from '../config';

const Home = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Classic Ciphers</h1>
        <p className={styles.subtitle}>Explore and use various classical encryption techniques.</p>
      </header>
      <div className={styles.grid}>
        {Object.values(CIPHER_CONFIGS).map((config) => (
          <CipherCard
            key={config.name}
            name={config.name}
            label={config.label}
            description={config.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
