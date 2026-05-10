import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import styles from './CipherPage.module.css';
import CipherForm from '../components/CipherForm';
import OutputPanel from '../components/OutputPanel';
import { CIPHER_CONFIGS } from '../config';
import { runCipher } from '../api/cipherClient';
import { ArrowLeft, AlertCircle } from 'lucide-react';

const CipherPage = () => {
  const { name } = useParams<{ name: string }>();
  const config = name ? CIPHER_CONFIGS[name] : null;
  const [result, setResult] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: (data: any) => runCipher(name!, data),
    onSuccess: (data) => {
      setResult(data.result);
    },
  });

  if (!config) {
    return (
      <div className={styles.notFound}>
        <h1>Cipher Not Found</h1>
        <Link to="/" className={styles.backLink}>Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={18} /> Back to Ciphers
      </Link>

      <div className={styles.header}>
        <h1 className={styles.title}>{config.label}</h1>
        <p className={styles.description}>{config.description}</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.inputSide}>
          <CipherForm
            config={config}
            onSubmit={(data) => mutation.mutate(data)}
            isLoading={mutation.isPending}
          />
          {mutation.isError && (
            <div className={styles.errorBanner}>
              <AlertCircle size={20} />
              <span>{(mutation.error as Error).message}</span>
            </div>
          )}
        </div>
        <div className={styles.outputSide}>
          <OutputPanel result={result} />
        </div>
      </div>
    </div>
  );
};

export default CipherPage;
