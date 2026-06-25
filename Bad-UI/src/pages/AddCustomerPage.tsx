import { Text } from '@fluentui/react-components';
import { useNavigate } from 'react-router-dom';
import { CustomerForm } from '../components/CustomerForm';
import { useCustomerContext } from '../hooks/CustomerContext';
import { createEmptyCustomer } from '../models/Customer';
import { customerService } from '../services/customerService';
import styles from './AddCustomerPage.module.css';

export function AddCustomerPage() {
  const navigate = useNavigate();
  const { addCustomer } = useCustomerContext();
  const initialData = {
    ...createEmptyCustomer(),
    customerNumber: customerService.generateCustomerNumber(),
  };

  const handleSubmit = async (data: typeof initialData) => {
    await addCustomer(data);
    navigate('/');
  };

  return (
    <section className={styles.page} aria-labelledby="add-customer-title">
      <Text id="add-customer-title" as="h1" size={800} weight="semibold" block>
        Kunde hinzufügen
      </Text>
      <Text as="p" size={300} className={styles.subtitle}>
        Erfassen Sie die Kundendaten. Pflichtfelder sind mit einem Stern gekennzeichnet.
      </Text>

      <CustomerForm
        initialData={initialData}
        submitLabel="Kunde speichern"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
      />
    </section>
  );
}
