export function Files({ files }: { files: string[] }) {
  return files.length === 0 ? <p>No files</p> : <p>{files.length} files</p>
}
