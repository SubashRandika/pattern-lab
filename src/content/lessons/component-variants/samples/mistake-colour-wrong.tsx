const looks = { free: 'tone-good', broken: 'tone-danger' }

export const MachineTag = ({ name, state }: { name: string; state: keyof typeof looks }) => (
  <span className={`tag ${looks[state]}`}>{name}</span>
)
