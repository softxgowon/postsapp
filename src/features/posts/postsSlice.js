import { createEntityAdapter, createSlice, nanoid } from '@reduxjs/toolkit'
import { seedPosts } from '../../app/seed'

const adapter = createEntityAdapter()

const postsSlice = createSlice({
  name: 'posts',
  initialState: adapter.addMany(
    adapter.getInitialState({ editingId: null, openIds: ['p2'] }),
    seedPosts,
  ),
  reducers: {
    postAdded: {
      reducer: adapter.addOne,
      prepare: (text) => ({ payload: { id: nanoid(), text } }),
    },
    postUpdated: (state, { payload: { id, text } }) => {
      adapter.updateOne(state, { id, changes: { text } })
      state.editingId = null
    },
    postRemoved: (state, { payload: id }) => {
      adapter.removeOne(state, id)
      state.openIds = state.openIds.filter((openId) => openId !== id)
    },
    editStarted: (state, { payload: id }) => {
      state.editingId = id
    },
    editCancelled: (state) => {
      state.editingId = null
    },
    commentsToggled: (state, { payload: id }) => {
      state.openIds = state.openIds.includes(id)
        ? state.openIds.filter((openId) => openId !== id)
        : [...state.openIds, id]
    },
  },
})

export const {
  postAdded,
  postUpdated,
  postRemoved,
  editStarted,
  editCancelled,
  commentsToggled,
} = postsSlice.actions

export const { selectIds: selectPostIds, selectById: selectPostById } =
  adapter.getSelectors((state) => state.posts)

export const selectEditingPost = (state) =>
  state.posts.entities[state.posts.editingId]

export const selectIsOpen = (state, id) => state.posts.openIds.includes(id)

export default postsSlice.reducer
