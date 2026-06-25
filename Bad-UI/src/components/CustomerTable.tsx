import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Button,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Text,
} from '@fluentui/react-components';
import { EditRegular, DeleteRegular } from '@fluentui/react-icons';
import type { Customer } from '../models/Customer';
import { StatusDisplay } from './StatusDisplay';
import styles from './CustomerTable.module.css';

interface CustomerTableProps {
  customers: Customer[];
  onDelete: (customer: Customer) => void;
}

type SortKey =
  | 'customerNumber'
  | 'company'
  | 'firstName'
  | 'lastName'
  | 'status'
  | 'email'
  | 'phone'
  | 'city'
  | 'country';

type SortDirection = 'ascending' | 'descending';

export function CustomerTable({ customers, onDelete }: CustomerTableProps) {
  const navigate = useNavigate();
  const [sortKey, setSortKey] = useState<SortKey>('customerNumber');
  const [sortDirection, setSortDirection] = useState<SortDirection>('ascending');

  const sortedCustomers = useMemo(() => {
    const direction = sortDirection === 'ascending' ? 1 : -1;

    return [...customers].sort((left, right) =>
      left[sortKey].localeCompare(right[sortKey], 'de', {
        numeric: true,
        sensitivity: 'base',
      }) * direction,
    );
  }, [customers, sortDirection, sortKey]);

  const toggleSort = (column: SortKey) => {
    if (sortKey === column) {
      setSortDirection((current) =>
        current === 'ascending' ? 'descending' : 'ascending',
      );
      return;
    }

    setSortKey(column);
    setSortDirection('ascending');
  };

  const sortProps = (column: SortKey) => ({
    onClick: () => toggleSort(column),
    sortDirection: sortKey === column ? sortDirection : undefined,
  });

  return (
    <div className={styles.tableWrapper}>
      <Table sortable aria-label="Kundenliste" className={styles.table}>
        <TableHeader>
          <TableRow>
            <TableHeaderCell {...sortProps('customerNumber')} className={styles.tableHeaderCell} style={{ width: '100px' }}>
              Kundennr
            </TableHeaderCell>
            <TableHeaderCell {...sortProps('company')} className={styles.tableHeaderCell} style={{ width: '250px' }}>
              Firma
            </TableHeaderCell>
            <TableHeaderCell {...sortProps('firstName')} className={styles.tableHeaderCell} style={{ width: '100px' }}>
              Vorname
            </TableHeaderCell>
            <TableHeaderCell {...sortProps('lastName')} className={styles.tableHeaderCell} style={{ width: '100px' }}>
              Nachname
            </TableHeaderCell>
            <TableHeaderCell {...sortProps('status')} className={styles.tableHeaderCell} style={{ width: '80px' }}>
              Status
            </TableHeaderCell>
            <TableHeaderCell {...sortProps('email')} className={styles.tableHeaderCell} style={{ width: '280px' }}>
              E-Mail
            </TableHeaderCell>
            <TableHeaderCell {...sortProps('phone')} className={styles.tableHeaderCell}>Telefon</TableHeaderCell>
            <TableHeaderCell {...sortProps('city')} className={styles.tableHeaderCell}>Stadt</TableHeaderCell>
            <TableHeaderCell {...sortProps('country')} className={styles.tableHeaderCell}>Land</TableHeaderCell>
            <TableHeaderCell className={`${styles.actionsHeader} ${styles.tableHeaderCell}`}>Aktionen</TableHeaderCell>
          </TableRow>
        </TableHeader>

        <TableBody>
          {sortedCustomers.length === 0 ? (
            <TableRow>
              <TableCell colSpan={10} className={styles.emptyCell}>
                <Text weight="semibold" block>Keine Kunden gefunden</Text>
                <Text size={300}>Passen Sie den Suchbegriff oder den Statusfilter an.</Text>
              </TableCell>
            </TableRow>
          ) : (
            sortedCustomers.map((customer) => {
              const customerName = `${customer.firstName} ${customer.lastName}`.trim();

              return (
                <TableRow key={customer.id} className={styles.row}>
                  <TableCell className={styles.customerNumber}>{customer.customerNumber}</TableCell>
                  <TableCell className={styles.company}>{customer.company}</TableCell>
                  <TableCell className={styles.firstName}>{customer.firstName}</TableCell>
                  <TableCell className={styles.lastName}>{customer.lastName}</TableCell>
                  <TableCell className={styles.status}><StatusDisplay status={customer.status} /></TableCell>
                  <TableCell className={styles.email}>{customer.email}</TableCell>
                  <TableCell>{customer.phone}</TableCell>
                  <TableCell>{customer.city}</TableCell>
                  <TableCell>{customer.country}</TableCell>
                  <TableCell className={styles.actionsCell}>
                    <Menu positioning="below-end">
                      <MenuTrigger disableButtonEnhancement>
                        <Button
                          appearance="subtle"
                          size="small"
                          aria-label={`Aktionen für ${customerName || customer.company}`}
                        >
                          •••
                        </Button>
                      </MenuTrigger>
                      <MenuPopover>
                        <MenuList>
                          <MenuItem
                            icon={<EditRegular />}
                            onClick={() => navigate(`/edit/${customer.id}`)}
                          >
                            Bearbeiten
                          </MenuItem>
                          <MenuItem
                            icon={<DeleteRegular />}
                            className={styles.deleteMenuItem}
                            onClick={() => onDelete(customer)}
                          >
                            Löschen
                          </MenuItem>
                        </MenuList>
                      </MenuPopover>
                    </Menu>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
