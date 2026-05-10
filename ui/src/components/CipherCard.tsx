import styles from './CipherCard.module.css';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

interface CipherCardProps {
  name: string;
  label: string;
  description: string;
}

const CipherCard = ({ name, label, description }: CipherCardProps) => {
  return (
    <Link to={`/cipher/${name}`} className={styles.card}>
      <div className={styles.iconWrapper}>
        <Shield size={24} color="#0f766e" />
      </div>
      <h3 className={styles.label}>{label}</h3>
      <p className={styles.description}>{description}</p>
    </Link>
  );
};

export default CipherCard;
