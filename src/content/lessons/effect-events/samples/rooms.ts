/** Stands in for a server that connects musicians. */
export function joinRoom(room: string) {
  console.log(`Joined ${room}`)
}

export function leaveRoom(room: string, instrument: string) {
  console.log(`Left ${room} with the ${instrument}`)
}
