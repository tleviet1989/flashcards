import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { key: 'animals', label: 'Animals' },
  { key: 'food', label: 'Food' },
  { key: 'verbs', label: 'Verbs' },
];

const StudyCategorySelection: React.FC = () => (
  <div style={{ textAlign: 'center', marginTop: '2rem' }}>
    <h2>Select a Category to Study</h2>
    <div style={{ margin: '2rem 0' }}>
      {categories.map((cat) => (
        <Link to={`/study/${cat.key}`} key={cat.key} style={{ textDecoration: 'none' }}>
          <button style={{ margin: '1rem', padding: '1rem 2rem' }}>
            {cat.label}
          </button>
        </Link>
      ))}
    </div>
  </div>
);

export default StudyCategorySelection; 