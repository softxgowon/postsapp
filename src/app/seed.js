const TEXT =
  'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.'

export const seedPosts = [
  { id: 'p1', text: TEXT },
  { id: 'p2', text: TEXT },
]

export const seedComments = seedPosts.flatMap(({ id: postId }) => [
  { id: `${postId}-c1`, postId, text: 'Первый комментарий о выше сказанном посте ...' },
  { id: `${postId}-c2`, postId, text: 'Второй комментарий о выше сказанном посте ...' },
])
