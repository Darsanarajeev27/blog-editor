import { createSlice, nanoid } from '@reduxjs/toolkit';

const postsSlice = createSlice({
  name: 'posts',
  initialState: [],
  reducers: {
    addPost: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(title, content, imageUrl) {
        return {
          payload: {
            id: nanoid(),
            title,
            content,
            imageUrl,
            date: new Date().toISOString()
          }
        };
      }
    },
    deletePost(state, action) {
      return state.filter(post => post.id !== action.payload);
    }
  }
});

export const { addPost, deletePost } = postsSlice.actions;
export default postsSlice.reducer;
