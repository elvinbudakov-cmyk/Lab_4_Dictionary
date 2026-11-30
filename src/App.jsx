
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

import Header from './components/Header';
import WordList from './components/WordList';
import WordForm from './components/WordForm';
import WordDetails from './components/WordDetails';

import {
  fetchWords,
  addWordRequest,
  updateWordRequest,
  deleteWordRequest
} from './store/wordsSlice';

import './App.css';

function App() {
  const dispatch = useDispatch();

  const { items: words, loading, error } = useSelector(
    (state) => state.words
  );

  const [search, setSearch] = useState('');
  const [editingWord, setEditingWord] = useState(null);

  useEffect(() => {
    dispatch(fetchWords());
  }, [dispatch]);

  async function updateWord(updatedWord) {
    try {
      await dispatch(updateWordRequest(updatedWord)).unwrap();
    } catch (error) {
      alert(error.message);
    }
  }

  async function addWord(newWord) {
    try {
      if (editingWord) {
        await dispatch(updateWordRequest(newWord)).unwrap();
        setEditingWord(null);
      } else {
        await dispatch(addWordRequest(newWord)).unwrap();
      }
    } catch (error) {
      alert(error.message);
    }
  }

  async function deleteWord(id) {
    if (window.confirm('Видалити це слово?')) {
      try {
        await dispatch(deleteWordRequest(id)).unwrap();
      } catch (error) {
        alert(error.message);
      }
    }
  }

  function editWord(word) {
    setEditingWord(word);
    window.scrollTo(0, 0);
  }

  const filteredWords = [...words]
    .filter((item) =>
      item.word.toLowerCase().includes(search.toLowerCase()) ||
      item.definition.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => a.word.localeCompare(b.word, 'uk'));

  return (
    <div className="app">
      <Header />

      <main>
        {loading && <p>Завантаження слів...</p>}
        {error && <p>Помилка: {error}</p>}

        <Routes>
          <Route
            path="/"
            element={
              <>
                <WordForm
                  onAddWord={addWord}
                  editingWord={editingWord}
                />

                <h2>Пошук слова або визначення</h2>

                <input
                  type="text"
                  placeholder="Введіть слово або частину визначення..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />

                <WordList
                  words={filteredWords}
                  search={search}
                  onDelete={deleteWord}
                  onEdit={editWord}
                />
              </>
            }
          />

          <Route
            path="/words/:id"
            element={
              <WordDetails
                words={words}
                onUpdateWord={updateWord}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
