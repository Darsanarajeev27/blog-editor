import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  posts: [] // { id, title, content, date }
}

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.posts.push(action.payload)
    },
    updatePost: (state, action) => {
      const idx = state.posts.findIndex(p => p.id === action.payload.id)
      if (idx > -1) state.posts[idx] = action.payload
    },
    deletePost: (state, action) => {
      state.posts = state.posts.filter(p => p.id !== action.payload)
    }
  }
})

export const { addPost, updatePost, deletePost } = postsSlice.actions
export default postsSlice.reducer
