import React, { useState } from 'react'
import PostsList from './components/PostsList'
import PostEditor from './components/PostEditor'

export default function App() {
  const [page, setPage] = useState('list')
  const [editId, setEditId] = useState(null)

  const handleNewPost = () => {
    setEditId(null)
    setPage('editor')
  }

  const handleEditPost = (id) => {
    setEditId(id)
    setPage('editor')
  }

  const goHome = () => {
    setPage('list')
  }

  return (
    <>
      {page === 'list' && (
        <PostsList onNewPost={handleNewPost} onEditPost={handleEditPost} />
      )}
      {page === 'editor' && (
        <PostEditor postId={editId} onBack={goHome} />
      )}
    </>
  )
}
