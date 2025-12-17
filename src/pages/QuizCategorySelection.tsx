import React from 'react';
import Page from '../components/Page';
import CategorySelector from '../components/CategorySelector';

const QuizCategorySelection: React.FC = () => (
  <Page title="Select a Category for Quiz">
    <CategorySelector mode="quiz" />
  </Page>
);

export default QuizCategorySelection; 