import { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { deletePost, setPosts } from './features/PostSlice'
import PostCard from './components/PostCard'

function App() {
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const dispatch = useDispatch()
  const allPosts = useSelector((state) => state.posts.posts)
  const postsPerPage = 6

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
        dispatch(setPosts(response.data))
      } catch (error) {
        console.error('Failed to fetch posts:', error)
      }
    }

    const timer = setTimeout(() => {
      setLoading(false)
    }, 5000)

    fetchPosts()

    return () => clearTimeout(timer)
  }, [dispatch])

  const totalPages = Math.max(1, Math.ceil(allPosts.length / postsPerPage))
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const firstPostIndex = (safeCurrentPage - 1) * postsPerPage
  const currentPosts = allPosts.slice(firstPostIndex, firstPostIndex + postsPerPage)

  useEffect(() => {
    if (safeCurrentPage !== currentPage) {
      setCurrentPage(safeCurrentPage)
    }
  }, [safeCurrentPage, currentPage])

  const handleDelete = (postId) => {
    dispatch(deletePost(postId))
  }

  if (loading) {
    return <h1>Loading...</h1>
  }

  if (!allPosts.length) {
    return <h1>No posts available</h1>
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <p className="eyebrow">Blog</p>
          <h1>Post App</h1>
        </div>
        <span className="total-count">Total Posts: {allPosts.length}</span>
      </header>

      <section className="posts-grid">
        {currentPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onDelete={() => handleDelete(post.id)}
          />
        ))}
      </section>

      <div className="pagination">
        <button
          type="button"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={safeCurrentPage === 1}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => {
          const pageNumber = index + 1
          return (
            <button
              key={pageNumber}
              type="button"
              className={`page-number ${pageNumber === safeCurrentPage ? 'active' : ''}`}
              onClick={() => setCurrentPage(pageNumber)}
            >
              {pageNumber}
            </button>
          )
        })}

        <button
          type="button"
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={safeCurrentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App
