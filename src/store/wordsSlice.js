
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = 'http://localhost:3001/words';

export const fetchWords = createAsyncThunk(
  'words/fetchWords',
  async () => {
    const response = await fetch(API);

    if (!response.ok) {
      throw new Error('Не вдалося завантажити слова');
    }

    return await response.json();
  }
);

export const addWordRequest = createAsyncThunk(
  'words/addWord',
  async (word) => {
    const response = await fetch(API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(word)
    });

    if (!response.ok) {
      throw new Error('Не вдалося додати слово');
    }

    return await response.json();
  }
);

export const updateWordRequest = createAsyncThunk(
  'words/updateWord',
  async (word) => {
    const response = await fetch(`${API}/${word.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(word)
    });

    if (!response.ok) {
      throw new Error('Не вдалося оновити слово');
    }

    return await response.json();
  }
);

export const deleteWordRequest = createAsyncThunk(
  'words/deleteWord',
  async (id) => {
    const response = await fetch(`${API}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Не вдалося видалити слово');
    }

    return id;
  }
);

const wordsSlice = createSlice({
  name: 'words',

  initialState: {
    items: [],
    status: 'idle',
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchWords.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      .addCase(addWordRequest.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      .addCase(updateWordRequest.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      .addCase(deleteWordRequest.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item.id !== action.payload
        );
      })

      .addMatcher(
        (action) =>
          action.type.startsWith('words/') &&
          action.type.endsWith('/pending'),
        (state) => {
          state.status = 'loading';
          state.error = null;
        }
      )

      .addMatcher(
        (action) =>
          action.type.startsWith('words/') &&
          action.type.endsWith('/fulfilled'),
        (state) => {
          state.status = 'succeeded';
          state.error = null;
        }
      )

      .addMatcher(
        (action) =>
          action.type.startsWith('words/') &&
          action.type.endsWith('/rejected'),
        (state, action) => {
          state.status = 'failed';
          state.error = action.error.message;
        }
      );
  }
});

export default wordsSlice.reducer;
