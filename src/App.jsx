
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

import Header from './components/Header';
import WordList from './components/WordList';
import WordForm from './components/WordForm';
import WordDetails from './components/WordDetails';

import { fetchWords } from './store/wordsSlice';
import './App.css';

function App() {
  const dispatch = useDispatch();

  const { status, error } = useSelector(
    (state) => state.words
  );

  const [search, setSearch] = useState('');
  const [editingWord, setEditingWord] = useState(null);

  useEffect(() => {
    dispatch(fetchWords());
  }, [dispatch]);

  function editWord(word) {
    setEditingWord(word);
    window.scrollTo(0, 0);
  }

  return (
    <div className="app">
      <Header />

      <main>
        {status === 'loading' && (
          <p>Завантаження слів...</p>
        )}

        {status === 'failed' && (
          <p>Помилка: {error}</p>
        )}

        <Routes>
          <Route
            path="/"
            element={
              <>
                <WordForm
                  editingWord={editingWord}
                  onSaved={() => setEditingWord(null)}
                />

                <h2>Пошук слова або визначення</h2>

                <input
                  type="text"
                  placeholder="Введіть слово або частину визначення..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />

                <WordList
                  search={search}
                  onEdit={editWord}
                />
              </>
            }
          />

          <Route
            path="/words/:id"
            element={<WordDetails />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
