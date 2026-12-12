type MessageProps = { from: string; unread: boolean; files: number }

export function Message({ from, unread, files }: MessageProps) {
  return (
    <li>
      {unread ? <strong>{from}, unread</strong> : from}
      {files > 0 && <span> with {files === 1 ? 'a file' : `${files} files`}</span>}
    </li>
  )
}
