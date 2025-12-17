import React from 'react';
import { Link } from 'react-router-dom';
import Page from '../components/Page';
import styles from './Home.module.css';

const Home: React.FC = () => (
  <Page title="Vietnamese Flashcards">
    <div className={styles.buttonContainer}>
      <Link to="/study">
        <button className={`${styles.button} ${styles.greenButton}`}>Study Mode</button>
      </Link>
      <Link to="/quiz">
        <button className={`${styles.button} ${styles.redButton}`}>Quiz Mode</button>
      </Link>
      <Link to="/stats">
        <button className={`${styles.button} ${styles.blueButton}`}>Stats Page</button>
      </Link>
    </div>
  </Page>
);

export default Home;