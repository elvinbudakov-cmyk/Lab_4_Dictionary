
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addWordRequest,
  updateWordRequest
} from '../store/wordsSlice';

function WordForm({ editingWord = null, onSaved }) {
  const dispatch = useDispatch();
  const status = useSelector((state) => state.words.status);

  const [word, setWord] = useState('');
  const [definition, setDefinition] = useState('');
  const [example, setExample] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setWord(editingWord?.word || '');
    setDefinition(editingWord?.definition || '');
    setExample(editingWord?.example || '');
    setError('');
  }, [editingWord]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!word.trim() || !definition.trim()) {
      setError('Заповніть слово та його визначення!');
      return;
    }

    const data = {
      word: word.trim(),
      definition: definition.trim(),
      example: example.trim()
    };

    setSaving(true);
    setError('');

    try {
      if (editingWord) {
        await dispatch(updateWordRequest({
          id: editingWord.id,
          ...data
        })).unwrap();
      } else {
        await dispatch(addWordRequest(data)).unwrap();
      }

      setWord('');
      setDefinition('');
      setExample('');

      if (onSaved) {
        onSaved();
      }
    } catch (err) {
      setError(err.message || 'Помилка збереження слова');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <h2>
        {editingWord ? 'Редагувати слово' : 'Додати нове слово'}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Введіть слово"
          value={word}
          onChange={(event) => setWord(event.target.value)}
        />

        <textarea
          placeholder="Визначення слова"
          value={definition}
          onChange={(event) => setDefinition(event.target.value)}
        />

        <textarea
          placeholder="Приклад використання"
          value={example}
          onChange={(event) => setExample(event.target.value)}
        />

        {error && (
          <p style={{ color: 'red' }}>{error}</p>
        )}

        <button
          type="submit"
          disabled={status === 'loading' || saving}
        >
          {saving
            ? 'Збереження...'
            : editingWord
              ? 'Зберегти зміни'
              : 'Додати слово'}
        </button>
      </form>
    </section>
  );
}

export default WordForm;
