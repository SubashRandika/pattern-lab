export function Steps({ step, onSend }: { step: number; onSend: () => void }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSend() }}>
      <div hidden={step !== 1}>
        <label>Height of the fence in cm <input type="number" required /></label>
      </div>
      <div hidden={step !== 2}>
        <button>Send</button>
      </div>
    </form>
  )
}
