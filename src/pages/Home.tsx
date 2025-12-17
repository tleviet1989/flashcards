import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home: React.FC = () => (
  <div style={{ textAlign: 'center', marginTop: '3rem' }}>
    <h1>Welcome to Vietnamese Flashcards!</h1>
    <div style={{ margin: '2rem 0' }}>
      <Link to="/study">
        <button className={styles.greenButton}>Study Mode</button>
      </Link>
      <Link to="/quiz">
        <button className={styles.redButton}>Quiz Mode</button>
      </Link>
      <Link to="/stats">
        <button className={styles.blueButton}>Stats Page</button>
      </Link>
    </div>
  </div>
);

export default Home;