import { Button, Text } from '@fluentui/react-components';
import { useNavigate, useParams } from 'react-router-dom';
import { CustomerForm } from '../components/CustomerForm';
import { useCustomerContext } from '../hooks/CustomerContext';
import styles from './EditCustomerPage.module.css';

export function EditCustomerPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getCustomer, updateCustomer } = useCustomerContext();
  const customer = id ? getCustomer(id) : undefined;

  if (!customer) {
    return (
      <section className={styles.notFound}>
        <Text as="h1" size={700} weight="semibold" block>Kunde nicht gefunden</Text>
        <Text as="p">Der gewünschte Kundendatensatz ist nicht verfügbar.</Text>
        <Button appearance="primary" onClick={() => navigate('/')}>Zur Kundenliste</Button>
      </section>
    );
  }

  const { id: _id, ...formData } = customer;

  const handleSubmit = async (data: typeof formData) => {
    if (id) {
      await updateCustomer(id, data);
      navigate('/');
    }
  };

  return (
    <section className={styles.page} aria-labelledby="edit-customer-title">
      <Text id="edit-customer-title" as="h1" size={800} weight="semibold" block>
        Kunde bearbeiten
      </Text>
      <Text as="p" size={300} className={styles.subtitle}>
        {customer.firstName} {customer.lastName} · {customer.customerNumber}
      </Text>

      <CustomerForm
        initialData={formData}
        submitLabel="Änderungen speichern"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
      />
    </section>
  );
}
