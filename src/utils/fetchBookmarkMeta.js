export async function fetchBookmarkMeta(url) {
  try {
    // Example service, free proxy API or your own endpoint
    const res = await fetch(`https://jsonlink.io/api/extract?url=${encodeURIComponent(url)}`)
    if (!res.ok) throw new Error('Failed to fetch metadata')
    const meta = await res.json()
    return {
      title: meta.title || '',
      description: meta.description || '',
      image: meta.images?.[0] || '',
      site: meta.url || url
    }
  } catch (err) {
    console.error('Bookmark fetch error:', err)
    return { title: '', description: '', image: '', site: url }
  }
}
