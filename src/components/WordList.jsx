
import { useSelector, useDispatch } from 'react-redux';
import WordItem from './WordItem';
import { deleteWordRequest } from '../store/wordsSlice';

function WordList({ search, onEdit }) {
  const dispatch = useDispatch();

  const words = useSelector((state) => state.words.items);

  const filteredWords = [...words]
    .filter((item) =>
      item.word.toLowerCase().includes(search.toLowerCase()) ||
      item.definition.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => a.word.localeCompare(b.word, 'uk'));

  async function handleDelete(id) {
    if (!window.confirm('Видалити це слово?')) {
      return;
    }

    try {
      await dispatch(deleteWordRequest(id)).unwrap();
    } catch (error) {
      alert('Помилка видалення: ' + error.message);
    }
  }

  return (
    <section className="word-list">
      <h2>Список слів</h2>

      {filteredWords.length === 0 ? (
        <p>Слів не знайдено.</p>
      ) : (
        filteredWords.map((word) => (
          <WordItem
            key={word.id}
            word={word}
            search={search}
            onDelete={handleDelete}
            onEdit={onEdit}
          />
        ))
      )}
    </section>
  );
}

export default WordList;
