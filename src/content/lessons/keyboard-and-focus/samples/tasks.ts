export type Column = 'To do' | 'Doing' | 'Done'
export type Task = { id: string; title: string; column: Column; mine: boolean }

export const columns: Column[] = ['To do', 'Doing', 'Done']

export const startTasks: Task[] = [
  { id: 'notes', title: 'Write the release notes', column: 'To do', mine: true },
  { id: 'login', title: 'Fix the login page', column: 'To do', mine: false },
  { id: 'day', title: 'Plan the team day', column: 'Doing', mine: true },
  { id: 'logo', title: 'Update the logo', column: 'Done', mine: false },
]
