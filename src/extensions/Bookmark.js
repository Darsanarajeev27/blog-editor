import { Node, mergeAttributes } from '@tiptap/core'

const Bookmark = Node.create({
  name: 'bookmark',
  group: 'block',
  atom: true,
  addAttributes() {
    return {
      url: { default: '' }
    }
  },
  parseHTML() {
    return [{ tag: 'bookmark' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['bookmark', mergeAttributes(HTMLAttributes)]
  },
  addNodeView() {
    return ({ node }) => {
      const dom = document.createElement('div')
      dom.className = 'bookmark-card'
      dom.innerHTML = `<div>Bookmark preview for ${node.attrs.url}</div>` // TODO: replace with fetched meta preview
      return { dom }
    }
  }
})

export default Bookmark
