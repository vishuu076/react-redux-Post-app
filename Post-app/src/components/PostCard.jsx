function PostCard({ post, onDelete }) {
  return (
    <article className="post-card">
      <button
        type="button"
        className="delete-btn"
        onClick={onDelete}
        aria-label={`Delete post ${post.id}`}
      >
        ×
      </button>
      <span className="post-id">#{post.id}</span>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </article>
  )
}

export default PostCard