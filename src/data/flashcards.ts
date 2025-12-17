export type Flashcard = {
  category: 'animals' | 'food' | 'verbs';
  vietnamese: string;
  english: string;
  quiz: {
    type: 'multiple-choice' | 'fill-in-the-blank';
    options?: string[]; // Only for multiple-choice
  };
};

export const flashcards: Flashcard[] = [
  // Animals
  {
    category: 'animals',
    vietnamese: 'con mèo',
    english: 'the cat',
    quiz: {
      type: 'multiple-choice',
      options: ['the dog', 'the house', 'the cat', 'the bird'],
    },
  },
  {
    category: 'animals',
    vietnamese: 'con chó',
    english: 'the dog',
    quiz: {
      type: 'multiple-choice',
      options: ['the cat', 'the dog', 'the fish', 'the cow'],
    },
  },
  {
    category: 'animals',
    vietnamese: 'con chim',
    english: 'the bird',
    quiz: {
      type: 'multiple-choice',
      options: ['the bird', 'the horse', 'the pig', 'the cat'],
    },
  },
  // Food
  {
    category: 'food',
    vietnamese: 'cơm',
    english: 'rice',
    quiz: {
      type: 'multiple-choice',
      options: ['rice', 'noodles', 'bread', 'soup'],
    },
  },
  {
    category: 'food',
    vietnamese: 'bánh mì',
    english: 'bread',
    quiz: {
      type: 'multiple-choice',
      options: ['bread', 'rice', 'meat', 'fish'],
    },
  },
  {
    category: 'food',
    vietnamese: 'phở',
    english: 'noodle soup',
    quiz: {
      type: 'multiple-choice',
      options: ['noodle soup', 'rice', 'bread', 'egg'],
    },
  },
  // Verbs
  {
    category: 'verbs',
    vietnamese: 'ăn',
    english: 'to eat',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },
  {
    category: 'verbs',
    vietnamese: 'uống',
    english: 'to drink',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },
  {
    category: 'verbs',
    vietnamese: 'chạy',
    english: 'to run',
    quiz: {
      type: 'fill-in-the-blank',
    },
  },
]; 