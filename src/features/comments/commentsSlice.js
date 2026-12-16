import { createEntityAdapter, createSelector, createSlice, nanoid } from '@reduxjs/toolkit'
import { postRemoved } from '../posts/postsSlice'
import { seedComments } from '../../app/seed'

const adapter = createEntityAdapter()

const commentsSlice = createSlice({
  name: 'comments',
  initialState: adapter.addMany(adapter.getInitialState(), seedComments),
  reducers: {
    commentAdded: {
      reducer: adapter.addOne,
      prepare: (postId, text) => ({ payload: { id: nanoid(), postId, text } }),
    },
    commentRemoved: adapter.removeOne,
  },
  extraReducers: (builder) => {
    // вместе с постом удаляются и его комментарии
    builder.addCase(postRemoved, (state, { payload: postId }) => {
      const ids = Object.values(state.entities)
        .filter((comment) => comment.postId === postId)
        .map((comment) => comment.id)
      adapter.removeMany(state, ids)
    })
  },
})

export const { commentAdded, commentRemoved } = commentsSlice.actions

const { selectAll } = adapter.getSelectors((state) => state.comments)

export const makeSelectPostComments = () =>
  createSelector([selectAll, (_, postId) => postId], (comments, postId) =>
    comments.filter((comment) => comment.postId === postId),
  )

export default commentsSlice.reducer
