
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import WordForm from './WordForm';

function WordDetails() {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);

const { items, status } = useSelector(
  (state) => state.words
);

  const word = items.find(
    (item) => String(item.id) === id
  );

 if (status === 'loading' && !word) {
    return <p>Завантаження слова...</p>;
  }

  if (!word) {
    return (
      <section>
        <h2>Слово не знайдено</h2>
        <Link to="/">Повернутися до словника</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>{word.word}</h2>

      <h3>Визначення</h3>
      <p>{word.definition}</p>

      <h3>Приклад використання</h3>
      <p>{word.example || 'Приклад відсутній.'}</p>

      <button onClick={() => setIsEditing(!isEditing)}>
        {isEditing ? 'Скасувати' : 'Редагувати слово'}
      </button>

      {isEditing && (
        <WordForm
          editingWord={word}
          onSaved={() => setIsEditing(false)}
        />
      )}

      <p>
        <Link to="/">Повернутися до словника</Link>
      </p>
    </section>
  );
}

export default WordDetails;
