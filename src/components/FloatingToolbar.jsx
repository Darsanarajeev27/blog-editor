import React from 'react'
import { BubbleMenu } from '@tiptap/react'

export default function FloatingToolbar({ editor }) {
  if (!editor) return null

  return (
    <BubbleMenu editor={editor} tippyOptions={{ duration: 100 }} className="floating-toolbar">
      <button onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? 'active' : ''}>B</button>
      <button onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive('italic') ? 'active' : ''}>I</button>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={editor.isActive('heading', { level: 2 }) ? 'active' : ''}>H2</button>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={editor.isActive('heading', { level: 3 }) ? 'active' : ''}>H3</button>
      <button onClick={() => editor.chain().focus().toggleBlockquote().run()} className={editor.isActive('blockquote') ? 'active' : ''}>"</button>
      <button onClick={() => {
        const url = prompt('Enter link URL')
        if (url) editor.chain().focus().setLink({ href: url }).run()
      }}>🔗</button>
    </BubbleMenu>
  )
}
