import { Divider, Tab, TabList, Text } from '@fluentui/react-components';
import { useLocation, useNavigate } from 'react-router-dom';
import { CustomerProvider } from '../hooks/CustomerContext';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  
  const getActiveTab = () => {
    switch (location.pathname) {
      case '/':
        return 'customers';
      case '/add':
        return 'add';
      default:
        return 'customers';
    }
  };

  const handleTabSelect = (_event: any, data: any) => {
    if (data.value === 'customers') {
      navigate('/');
    } else if (data.value === 'add') {
      navigate('/add');
    }
  };

  return (
    <CustomerProvider>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <div className={styles.brand}>
            <Text as="span" size={600} weight="semibold" block>
              Kundenverwaltung
            </Text>
            <Text as="span" size={300} className={styles.brandSubtitle} block>
              Kundendaten zentral verwalten
            </Text>
          </div>
        </header>
 
        <nav className={styles.nav} aria-label="Hauptnavigation">
          <TabList selectedValue={getActiveTab()} onTabSelect={handleTabSelect}>
            <Tab value="customers">Kundenliste</Tab>
            <Tab value="add">＋ Kunde hinzufügen</Tab>
          </TabList>
        </nav>

       
        <main className={styles.main}>{children}</main>

        <footer className={styles.footer}>
          <Text size={200}>© 2026 Kundenverwaltung</Text>
        </footer>
      </div>
    </CustomerProvider>
  );
}
