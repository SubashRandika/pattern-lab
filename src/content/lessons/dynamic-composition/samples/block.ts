export type Block =
  | { id: string; kind: 'text'; text: string }
  | { id: string; kind: 'quote'; text: string; by: string }
  | { id: string; kind: 'audio'; title: string; minutes: number }

export const blueRooms: Block[] = [
  { id: 'a', kind: 'text', text: 'Three rooms, painted in 1904.' },
  { id: 'b', kind: 'quote', text: 'I was tired of grey.', by: 'Ida Holm' },
  { id: 'c', kind: 'audio', title: 'Ida Holm speaks', minutes: 4 },
]
