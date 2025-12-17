import React from 'react';
import styles from './Page.module.css';

interface PageProps {
  title: string;
  children: React.ReactNode;
}

const Page: React.FC<PageProps> = ({ title, children }) => (
  <div className={styles.container}>
    <h1 className={styles.title}>{title}</h1>
    <div className={styles.content}>{children}</div>
  </div>
);

export default Page;
