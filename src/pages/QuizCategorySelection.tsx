import React from 'react';

const categories = [
  { key: 'animals', label: 'Animals' },
  { key: 'food', label: 'Food' },
  { key: 'verbs', label: 'Verbs' },
];

const QuizCategorySelection: React.FC = () => (
  <div style={{ textAlign: 'center', marginTop: '2rem' }}>
    <h2>Select a Category for Quiz</h2>
    <div style={{ margin: '2rem 0' }}>
      {categories.map((cat) => (
        <button key={cat.key} style={{ margin: '1rem', padding: '1rem 2rem' }}>
          {cat.label}
        </button>
      ))}
    </div>
  </div>
);

export default QuizCategorySelection; 