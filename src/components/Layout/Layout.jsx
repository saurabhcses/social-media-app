import React from 'react';
import { Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

const Layout = ({ children }) => {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1>Social Media App</h1>
      </header>
      <main className={styles.main}>
        {children || <Outlet />}
      </main>
    </div>
  );
};

export default Layout;
