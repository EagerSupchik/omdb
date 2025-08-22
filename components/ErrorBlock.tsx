'use client';
import styles from './ErrorBlock.module.css';

export default function ErrorBlock({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className={styles.wrap} role="alert">
      <div><strong>Error:</strong> {message}</div>
      {onRetry && <button className={styles.btn} onClick={onRetry}>Retry</button>}
    </div>
  );
}
