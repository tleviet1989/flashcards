import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import styles from './CategorySelector.module.css';

interface CategorySelectorProps {
  mode: 'study' | 'quiz';
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ mode }) => (
  <div className={styles.container}>
    {CATEGORIES.map((cat) => (
      <Link to={`/${mode}/${cat.key}`} key={cat.key} className={styles.link}>
        <button className={styles.button}>{cat.label}</button>
      </Link>
    ))}
  </div>
);

export default CategorySelector;
