import { useDispatch } from 'react-redux'
import AddForm from '../../shared/ui/AddForm'
import { postAdded } from './postsSlice'

export default function NewPostForm() {
  const dispatch = useDispatch()

  return (
    <AddForm
      className="card add-form--post"
      placeholder="Новый пост ..."
      onAdd={(text) => dispatch(postAdded(text))}
    />
  )
}
