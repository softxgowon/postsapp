import { useDispatch } from 'react-redux'
import AddForm from '../../shared/ui/AddForm'
import Button from '../../shared/ui/Button'
import { commentAdded, commentRemoved } from './commentsSlice'

export default function CommentSection({ postId, comments, onHide }) {
  const dispatch = useDispatch()

  return (
    <section className="comments">
      <AddForm
        className="add-form--comment"
        placeholder="Новый комментарий ..."
        onAdd={(text) => dispatch(commentAdded(postId, text))}
      />
      <ul className="comments__list">
        {comments.map(({ id, text }) => (
          <li className="comment" key={id}>
            <p className="comment__text">{text}</p>
            <Button variant="danger" onClick={() => dispatch(commentRemoved(id))}>Удалить</Button>
          </li>
        ))}
      </ul>
      <Button className="comments__hide" onClick={onHide}>Спрятать</Button>
    </section>
  )
}
