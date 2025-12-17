import React from 'react';
import Page from '../components/Page';
import CategorySelector from '../components/CategorySelector';

const StudyCategorySelection: React.FC = () => (
  <Page title="Select a Category to Study">
    <CategorySelector mode="study" />
  </Page>
);

export default StudyCategorySelection; 