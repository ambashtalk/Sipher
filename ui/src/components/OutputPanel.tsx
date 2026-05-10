import { useState } from 'react';
import styles from './OutputPanel.module.css';
import { Copy, Check } from 'lucide-react';

interface OutputPanelProps {
  result: string | null;
}

const OutputPanel = ({ result }: OutputPanelProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  if (!result) {
    return (
      <div className={styles.empty}>
        <p>Results will appear here...</p>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.label}>Result</span>
        <button className={styles.copyButton} onClick={handleCopy} title="Copy to clipboard">
          {copied ? <Check size={18} color="#10b981" /> : <Copy size={18} />}
        </button>
      </div>
      <div className={styles.content}>
        <pre className={styles.result}>{result}</pre>
      </div>
    </div>
  );
};

export default OutputPanel;
