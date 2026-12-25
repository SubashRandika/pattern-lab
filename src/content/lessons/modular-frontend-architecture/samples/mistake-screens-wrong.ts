type Ticket = { id: string; guest: string }
type FormNeeds = {
  reloadList: () => void
  closeDetails: () => void
  selected: () => Ticket | undefined
  setSelected: (ticket: Ticket) => void
}

// Three modules: ticket-list, ticket-details and ticket-form
export function createTicketForm(needs: FormNeeds) {
  return {
    save(guest: string) {
      const ticket = needs.selected()
      if (!ticket) return
      needs.setSelected({ ...ticket, guest })
      needs.reloadList()
      needs.closeDetails()
    },
  }
}
