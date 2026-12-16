import { useSelector } from 'react-redux'
import PostCard from './PostCard'
import { selectPostIds } from './postsSlice'

export default function PostList() {
  const ids = useSelector(selectPostIds)

  if (!ids.length) return <p className="empty">Постов пока нет. Добавьте первый.</p>

  return (
    <ul className="post-list">
      {ids.map((id) => (
        <PostCard key={id} id={id} />
      ))}
    </ul>
  )
}
