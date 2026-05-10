import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CipherForm from '../../src/components/CipherForm';
import { CIPHER_CONFIGS } from '../../src/config';
import '@testing-library/jest-dom';

describe('CipherForm', () => {
  it('renders correctly for Caesar cipher', () => {
    render(<CipherForm config={CIPHER_CONFIGS.caesar} onSubmit={() => {}} isLoading={false} />);
    expect(screen.getByLabelText(/Input Text/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Shift/i)).toBeInTheDocument();
  });

  it('calls onSubmit with correct data when encrypt button is clicked', () => {
    const onSubmit = vi.fn();
    render(<CipherForm config={CIPHER_CONFIGS.caesar} onSubmit={onSubmit} isLoading={false} />);

    fireEvent.change(screen.getByLabelText(/Input Text/i), { target: { value: 'Hello' } });
    fireEvent.change(screen.getByLabelText(/Shift/i), { target: { value: '7' } });

    fireEvent.click(screen.getByText('Encrypt'));

    expect(onSubmit).toHaveBeenCalledWith({
      text: 'Hello',
      mode: 'encrypt',
      params: { shift: 7 },
      options: {
        special_chars: 'keep',
        case: 'preserve'
      }
    });
  });
});
