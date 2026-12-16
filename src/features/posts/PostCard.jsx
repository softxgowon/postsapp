import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Button from '../../shared/ui/Button'
import CommentSection from '../comments/CommentSection'
import { makeSelectPostComments } from '../comments/commentsSlice'
import { commentsToggled, editStarted, postRemoved, selectIsOpen, selectPostById } from './postsSlice'

export default function PostCard({ id }) {
  const dispatch = useDispatch()
  const post = useSelector((state) => selectPostById(state, id))
  const isOpen = useSelector((state) => selectIsOpen(state, id))
  const selectComments = useMemo(makeSelectPostComments, [])
  const comments = useSelector((state) => selectComments(state, id))
  const toggle = () => dispatch(commentsToggled(id))

  return (
    <li className="card post">
      <p className="post__text">{post.text}</p>
      <hr className="post__line" />
      {isOpen ? (
        <CommentSection postId={id} comments={comments} onHide={toggle} />
      ) : (
        <div className="post__actions">
          <Button className="post__toggle" onClick={toggle}>Комментарии</Button>
          <span className="post__count">Количество комментариев - {comments.length}</span>
          <Button className="post__edit" onClick={() => dispatch(editStarted(id))}>Изменить</Button>
          <Button variant="danger" onClick={() => dispatch(postRemoved(id))}>Удалить</Button>
        </div>
      )}
    </li>
  )
}
