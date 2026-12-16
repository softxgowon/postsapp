import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Button from '../../shared/ui/Button'
import { editCancelled, postUpdated, selectEditingPost } from './postsSlice'

function EditForm({ post }) {
  const dispatch = useDispatch()
  const dialogRef = useRef(null)
  const [text, setText] = useState(post.text)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = text.trim()
    if (value) dispatch(postUpdated({ id: post.id, text: value }))
  }

  return (
    <dialog ref={dialogRef} className="modal" onClose={() => dispatch(editCancelled())}>
      <form onSubmit={handleSubmit}>
        <textarea
          className="field modal__field"
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label="Текст поста"
        />
        <div className="modal__actions">
          <Button type="submit">Подтвердить</Button>
          <Button variant="danger" onClick={() => dispatch(editCancelled())}>Закрыть</Button>
        </div>
      </form>
    </dialog>
  )
}

export default function EditPostModal() {
  const post = useSelector(selectEditingPost)
  return post ? <EditForm key={post.id} post={post} /> : null
}
