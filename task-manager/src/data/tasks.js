export const priorities = ['Normal', 'Middle', 'High']

const bread = {
  title: 'Купить хлеб',
  desc: 'купить белый хлеб 2 штуки, среднего размера, чтобы были не сгоревшие и обязательно свежие, сегодняшней выпечки',
  priority: 'High',
}

const homework = {
  title: 'Выполнить дз',
  desc: 'выполнить домашнее задание четко по дедлайну и по указанному условию, сделать всё на высшем уровне, чтобы препод просто офигел от твоей дзшки',
  priority: 'Normal',
}

const cleaning = {
  title: 'Сделать уборку',
  desc: 'помыть полы, постирать одежду, вытереть пыль',
  priority: 'Middle',
}

const dinner = {
  title: 'Приготовить обед',
  desc: 'приготовить вкусный обед',
  priority: 'Normal',
}

export const defaultTasks = [
  { id: 1, ...bread },
  { id: 2, ...homework },
  { id: 3, ...cleaning },
  { id: 4, ...dinner },
  { id: 5, ...bread },
  { id: 6, ...homework },
  { id: 7, ...cleaning },
  { id: 8, ...dinner },
]
