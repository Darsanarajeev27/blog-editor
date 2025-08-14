import { Node, mergeAttributes } from '@tiptap/core'

export default Node.create({
  name: 'youtube',
  group: 'block',
  selectable: true,
  draggable: true,
  atom: true,

  addAttributes() {
    return {
      url: { default: null }
    }
  },

  parseHTML() {
    return [{ tag: 'youtube' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['youtube', mergeAttributes(HTMLAttributes)]
  },

  addNodeView() {
    return ({ node }) => {
      const dom = document.createElement('div')
      dom.className = 'youtube-embed'
      const iframe = document.createElement('iframe')
      iframe.width = '560'
      iframe.height = '315'
      iframe.src = node.attrs.url.replace('watch?v=', 'embed/')
      iframe.allowFullscreen = true
      dom.appendChild(iframe)
      return { dom }
    }
  }
})
