const looks = {
  free: { look: 'tone-good', word: 'free' },
  broken: { look: 'tone-danger', word: 'out of order' },
}

export const MachineTag = ({ name, state }: { name: string; state: keyof typeof looks }) => (
  <span className={`tag ${looks[state].look}`}>{name}: {looks[state].word}</span>
)
