import React, { useState, useEffect } from 'react'
import plusIcon from '../assets/plus.svg'
import bookmarkIcon from '../assets/BookmarkOutline.svg'
import codeIcon from '../assets/CodeOutline.svg'
import framesIcon from '../assets/frames.svg'
import microphoneIcon from '../assets/MicrophoneOutline.svg'
import minusIcon from '../assets/MinusOutline.svg'
import photoIcon from '../assets/PhotographOutline.svg'
import playIcon from '../assets/PlayOutline.svg'



export default function BlockMenu({ editor }) {
  const [showMenu, setShowMenu] = useState(false)
  const [coords, setCoords] = useState({ top: 0, left: 0 })

  useEffect(() => {
    if (!editor) return

    editor.on('selectionUpdate', () => {
      const { state } = editor
      const { $from } = state.selection
      const isEmptyBlock =
        $from.parent.isTextblock && $from.parent.content.size === 0

      if (isEmptyBlock) {
        const dom = editor.view.coordsAtPos($from.pos)
        setCoords({ top: dom.top + window.scrollY, left: dom.left - 40 })
        setShowMenu(true)
      } else {
        setShowMenu(false)
      }
    })
  }, [editor])

  const insertDivider = () => {
    editor.chain().focus().setHorizontalRule().run()
    setShowMenu(false)
  }

  const insertImage = () => {
    const url = prompt('Enter image URL')
    if (url) editor.chain().focus().setImage({ src: url }).run()
    setShowMenu(false)
  }

  const insertHTML = () => {
    const html = prompt('Enter custom HTML')
    if (html) editor.chain().focus().insertContent(html).run()
    setShowMenu(false)
  }

  const insertBookmark = () => {
    const url = prompt('Enter website URL for bookmark')
    if (url) editor.commands.insertContent(`<bookmark url="${url}"></bookmark>`)
    setShowMenu(false)
  }

  const insertYouTube = () => {
    const url = prompt('Enter YouTube URL')
    if (url) editor.commands.insertContent(`<youtube url="${url}"></youtube>`)
    setShowMenu(false)
  }

  const insertTwitter = () => {
    const tweetUrl = prompt('Enter Twitter URL')
    if (tweetUrl) editor.commands.insertContent(`<twitter url="${tweetUrl}"></twitter>`)
    setShowMenu(false)
  }

  const insertUnsplash = () => {
    const randomPic = `https://picsum.photos/800/400?rand=${Math.random()}`
    editor.chain().focus().setImage({ src: randomPic }).run()
    setShowMenu(false)
  }

  if (!showMenu) return null

  return (
    <div className="block-menu" style={{ top: coords.top, left: coords.left }}>
      <button className="block-menu-btn" onClick={() => setShowMenu(v => !v)}>
  <img src={plusIcon} alt="Plus" />
</button>

      <div className="block-menu-options">
        <div onClick={insertImage}>  <img src={photoIcon} alt="Plus" />Photo</div>
        <div onClick={insertHTML}> <img src={codeIcon} alt="Plus" /> HTML</div>
        <div onClick={insertDivider}> <img src={minusIcon} alt="Plus" /> Divider</div>
        <div onClick={insertBookmark}>  <img src={bookmarkIcon} alt="Plus" /> Bookmark</div>
        <div onClick={insertYouTube}> <img src={playIcon} alt="Plus" /> YouTube</div>
        <div onClick={insertTwitter}>  <img src={microphoneIcon} alt="Plus" />Twitter</div>
        <div onClick={insertUnsplash}> <img src={framesIcon} alt="Plus" /> Unsplash</div>
      </div>
    </div>
  )
}
