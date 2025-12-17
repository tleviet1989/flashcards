import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { flashcards } from '../data/flashcards';
import type { Flashcard } from '../data/flashcards';
import styles from './StudyPage.module.css';

const StudyPage: React.FC = () => {
  // Get the category from the URL params, e.g., 'animals'
  const { category } = useParams<{ category: string }>();

  // Filter the flashcards to get only the ones for the current category
  const categoryFlashcards = flashcards.filter((card) => card.category === category);

  // State to track the current card index
  const [currentIndex, setCurrentIndex] = useState(0);
  // State to track if the current card is flipped
  const [isFlipped, setIsFlipped] = useState(false);
  // State to store cards the user gets wrong
  const [wrongAnswers, setWrongAnswers] = useState<Flashcard[]>([]);

  // Toggles the flipped state of the card
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Handles the user's answer (right or wrong)
  const handleAnswer = (isCorrect: boolean) => {
    // If the answer is wrong, add the card to the wrongAnswers list
    if (!isCorrect) {
      setWrongAnswers([...wrongAnswers, categoryFlashcards[currentIndex]]);
    }

    // Move to the next card and reset the flip state
    setIsFlipped(false);
    setCurrentIndex(currentIndex + 1);
  };

  if (categoryFlashcards.length === 0) {
    return <div>Invalid category or no flashcards found.</div>;
  }

  // If all cards have been studied, show the completion screen
  if (currentIndex >= categoryFlashcards.length) {
    return (
      <div className={styles.container}>
        <h2>Study Session Complete!</h2>
        <p>You got {categoryFlashcards.length - wrongAnswers.length} out of {categoryFlashcards.length} correct.</p>
        <Link to="/study">Study another category</Link>
      </div>
    );
  }

  const currentCard = categoryFlashcards[currentIndex];

  return (
    <div className={styles.container}>
      <h2>Studying: {category}</h2>
      <button 
        className={`${styles.flashcard} ${isFlipped ? styles.flipped : ''}`} 
        onClick={handleFlip} 
      >
        <div className={styles.front}>{currentCard.vietnamese}</div>
        <div className={styles.back}>{currentCard.english}</div>
      </button>
      {isFlipped && (
        <div className={styles.buttonContainer}>
          <button onClick={() => handleAnswer(false)} className={`${styles.button} ${styles.wrong}`}>❌ Wrong</button>
          <button onClick={() => handleAnswer(true)} className={`${styles.button} ${styles.right}`}>✅ Right</button>
        </div>
      )}
      <div className={styles.progress}>
        Card {currentIndex + 1} of {categoryFlashcards.length}
      </div>
    </div>
  );
};

export default StudyPage;
