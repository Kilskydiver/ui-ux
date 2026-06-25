import { useMemo, useState } from 'react';
import { Card, Dropdown, Option, SearchBox, Text } from '@fluentui/react-components';
import { CustomerTable } from '../components/CustomerTable';
import { DeleteDialog } from '../components/DeleteDialog';
import { useCustomerContext } from '../hooks/CustomerContext';
import type { Customer } from '../models/Customer';
import styles from './CustomerListPage.module.css';

type StatusFilter = 'all' | 'Active' | 'Inactive';

const statusFilterLabels: Record<StatusFilter, string> = {
  all: 'Alle Status',
  Active: 'Aktiv',
  Inactive: 'Inaktiv',
};

export function CustomerListPage() {
  const { customers, deleteCustomer } = useCustomerContext();
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const activeCount = customers.filter((customer) => customer.status === 'Active').length;
  const inactiveCount = customers.length - activeCount;

  const visibleCustomers = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('de-CH');

    return customers.filter((customer) => {
      const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
      const searchableText = [
        customer.customerNumber,
        customer.company,
        customer.firstName,
        customer.lastName,
        customer.email,
        customer.phone,
        customer.city,
        customer.country,
      ]
        .join(' ')
        .toLocaleLowerCase('de-CH');

      return matchesStatus && (!query || searchableText.includes(query));
    });
  }, [customers, searchQuery, statusFilter]);

  const handleDeleteClick = (customer: Customer) => {
    setCustomerToDelete(customer);
    setDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (customerToDelete) {
      await deleteCustomer(customerToDelete.id);
    }
    setDialogOpen(false);
    setCustomerToDelete(null);
  };

  const handleCancelDelete = () => {
    setDialogOpen(false);
    setCustomerToDelete(null);
  };

  return (
    <section className={styles.page} aria-labelledby="customer-list-title">
      <header className={styles.pageHeader}>
        <div>
          <Text id="customer-list-title" as="h1" size={800} weight="semibold" block>
            Kundenliste
          </Text>
          <Text as="p" size={300} className={styles.subtitle}>
            Kunden suchen, bearbeiten und verwalten.
          </Text>
        </div>
        <Text size={300} className={styles.resultCount} aria-live="polite">
          {visibleCustomers.length} von {customers.length} Einträgen
        </Text>
      </header>

      <div className={styles.toolbar} aria-label="Kundenliste filtern">
        <SearchBox
          className={styles.search}
          aria-label="Kunden suchen"
          placeholder="Name, Firma oder Kundennummer suchen"
          value={searchQuery}
          onChange={(_, data) => setSearchQuery(data.value)}
        />
        <Dropdown
          className={styles.statusFilter}
          aria-label="Nach Kundenstatus filtern"
          value={statusFilterLabels[statusFilter]}
          selectedOptions={[statusFilter]}
          onOptionSelect={(_, data) => {
            if (data.optionValue) {
              setStatusFilter(data.optionValue as StatusFilter);
            }
          }}
        >
          <Option value="all">Alle Status</Option>
          <Option value="Active">Aktiv</Option>
          <Option value="Inactive">Inaktiv</Option>
        </Dropdown>
      </div>

      <div className={styles.statsGrid} aria-label="Zusammenfassung">
        <Card className={styles.statCard} size="small">
          <Text size={200} className={styles.statLabel}>Gesamt</Text>
          <Text size={600} weight="semibold">{customers.length}</Text>
        </Card>
        <Card className={styles.statCard} size="small">
          <Text size={200} className={styles.statLabel}>Aktiv</Text>
          <Text size={600} weight="semibold">{activeCount}</Text>
        </Card>
        <Card className={styles.statCard} size="small">
          <Text size={200} className={styles.statLabel}>Inaktiv</Text>
          <Text size={600} weight="semibold">{inactiveCount}</Text>
        </Card>
      </div>

      <CustomerTable customers={visibleCustomers} onDelete={handleDeleteClick} />

      <DeleteDialog
        customer={customerToDelete}
        open={dialogOpen}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </section>
  );
}
