import React, { useState } from 'react';
import styles from './CipherForm.module.css';
import { CipherConfig, SpecialCharsOption, CaseOption } from '../types/cipher';

interface CipherFormProps {
  config: CipherConfig;
  onSubmit: (data: {
    text: string;
    mode: 'encrypt' | 'decrypt';
    params: Record<string, any>;
    options: {
      special_chars: SpecialCharsOption;
      case: CaseOption;
    };
  }) => void;
  isLoading: boolean;
}

const CipherForm = ({ config, onSubmit, isLoading }: CipherFormProps) => {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [specialChars, setSpecialChars] = useState<SpecialCharsOption>('keep');
  const [caseOption, setCaseOption] = useState<CaseOption>('preserve');
  const [params, setParams] = useState<Record<string, any>>(
    config.params.reduce((acc, p) => ({ ...acc, [p.name]: p.defaultValue }), {})
  );

  const handleParamChange = (name: string, value: any) => {
    setParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent, selectedMode: 'encrypt' | 'decrypt') => {
    e.preventDefault();
    onSubmit({
      text,
      mode: selectedMode,
      params,
      options: {
        special_chars: specialChars,
        case: caseOption,
      },
    });
  };

  return (
    <form className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="text" className={styles.label}>Input Text</label>
        <textarea
          id="text"
          className={styles.textarea}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text here..."
          required
        />
      </div>

      <div className={styles.optionsGrid}>
        <div className={styles.field}>
          <span className={styles.label}>Special Characters</span>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input type="radio" value="keep" checked={specialChars === 'keep'} onChange={() => setSpecialChars('keep')} />
              Keep
            </label>
            <label className={styles.radioLabel}>
              <input type="radio" value="strip_keep_spaces" checked={specialChars === 'strip_keep_spaces'} onChange={() => setSpecialChars('strip_keep_spaces')} />
              Strip Keep Spaces
            </label>
            <label className={styles.radioLabel}>
              <input type="radio" value="strip_all" checked={specialChars === 'strip_all'} onChange={() => setSpecialChars('strip_all')} />
              Strip All
            </label>
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.label}>Case Transformation</span>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input type="radio" value="preserve" checked={caseOption === 'preserve'} onChange={() => setCaseOption('preserve')} />
              Preserve
            </label>
            <label className={styles.radioLabel}>
              <input type="radio" value="upper" checked={caseOption === 'upper'} onChange={() => setCaseOption('upper')} />
              Upper
            </label>
            <label className={styles.radioLabel}>
              <input type="radio" value="lower" checked={caseOption === 'lower'} onChange={() => setCaseOption('lower')} />
              Lower
            </label>
          </div>
        </div>
      </div>

      {config.params.length > 0 && (
        <div className={styles.paramsSection}>
          <h4 className={styles.sublabel}>Cipher Parameters</h4>
          <div className={styles.paramsGrid}>
            {config.params.map((p) => (
              <div key={p.name} className={styles.field}>
                <label htmlFor={p.name} className={styles.label}>{p.label}</label>
                <input
                  id={p.name}
                  type={p.type}
                  className={styles.input}
                  value={params[p.name]}
                  onChange={(e) => handleParamChange(p.name, p.type === 'number' ? Number(e.target.value) : e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.button} ${styles.primary}`}
          onClick={(e) => handleSubmit(e, 'encrypt')}
          disabled={isLoading || !text.trim()}
        >
          {isLoading && mode === 'encrypt' ? 'Encrypting...' : 'Encrypt'}
        </button>
        <button
          type="button"
          className={`${styles.button} ${styles.secondary}`}
          onClick={(e) => handleSubmit(e, 'decrypt')}
          disabled={isLoading || !text.trim()}
        >
          {isLoading && mode === 'decrypt' ? 'Decrypting...' : 'Decrypt'}
        </button>
      </div>
    </form>
  );
};

export default CipherForm;
