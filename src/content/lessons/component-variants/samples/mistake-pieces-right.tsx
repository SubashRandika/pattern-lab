type Machine = { name: string; state: 'free' | 'washing' | 'blocked' }

const looks: Record<Machine['state'], string> = {
  free: 'tone-good', washing: 'tone-busy', blocked: 'tone-danger',
}

export const MachineTag = ({ machine }: { machine: Machine }) => (
  <span className={`tag ${looks[machine.state]}`}>
    {machine.name}: {machine.state}
  </span>
)
