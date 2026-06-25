import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Text,
  tokens,
} from '@fluentui/react-components';
import type { Customer } from '../models/Customer';
import styles from './DeleteDialog.module.css';

interface DeleteDialogProps {
  customer: Customer | null;
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteDialog({ customer, open, onConfirm, onCancel }: DeleteDialogProps) {
  if (!customer) {
    return null;
  }

  const customerName = `${customer.firstName} ${customer.lastName}`.trim() || customer.company;

  return (
    <Dialog
      open={open}
      modalType="alert"
      onOpenChange={(_, data) => {
        if (!data.open) {
          onCancel();
        }
      }}
    >
      <DialogSurface className={styles.surface}>
        <DialogBody>
          <DialogTitle>Kunde löschen?</DialogTitle>
          <DialogContent className={styles.content}>
            <Text as="p">
              Möchten Sie <strong>{customerName}</strong> mit der Kundennummer{' '}
              <strong>{customer.customerNumber}</strong> wirklich löschen?
            </Text>
            <Text as="p" weight="semibold">
              Diese Aktion kann nicht rückgängig gemacht werden.
            </Text>
          </DialogContent>
          <DialogActions>
            <Button appearance="secondary" onClick={onCancel}>
              Abbrechen
            </Button>
            <Button
              appearance="primary"
              onClick={onConfirm}
              style={{
                backgroundColor: tokens.colorPaletteRedBackground3,
                color: tokens.colorNeutralForegroundOnBrand,
              }}
            >
              Löschen
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}
