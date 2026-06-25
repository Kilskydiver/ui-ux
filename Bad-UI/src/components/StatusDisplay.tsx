import { Badge } from '@fluentui/react-components';
import type { CustomerStatus } from '../models/Customer';
import styles from './StatusDisplay.module.css';

interface StatusDisplayProps {
  status: CustomerStatus;
  variant?: 'list' | 'form' | 'inline';
}

export function StatusDisplay({ status, variant = 'list' }: StatusDisplayProps) {
  const isActive = status === 'Active';

  return (
    <Badge
      className={styles.badge}
      appearance="tint"
      color={isActive ? 'success' : 'informative'}
      size={variant === 'form' || variant === 'list' ? 'medium' : 'small'}
      aria-label={`Kundenstatus: ${isActive ? 'Aktiv' : 'Inaktiv'}`}
    >
      {isActive ? 'Aktiv' : 'Inaktiv'}
    </Badge>
  );
}
