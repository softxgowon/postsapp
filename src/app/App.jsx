import NewPostForm from '../features/posts/NewPostForm'
import PostList from '../features/posts/PostList'
import EditPostModal from '../features/posts/EditPostModal'

export default function App() {
  return (
    <main className="page">
      <NewPostForm />
      <PostList />
      <EditPostModal />
    </main>
  )
}
