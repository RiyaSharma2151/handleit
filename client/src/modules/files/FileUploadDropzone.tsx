import { useRef, useState, type DragEvent } from 'react'
import { useUploadFile } from './useFileQueries'

export function FileUploadDropzone({ workspaceId, folderId }: { workspaceId: string; folderId: string | null }) {
  const uploadFile = useUploadFile(workspaceId, folderId)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleFiles(files: FileList | null) {
    const file = files?.[0]
    if (!file) return
    setError(null)
    try {
      await uploadFile.mutateAsync(file)
    } catch (err) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Upload failed'
      setError(message)
    } finally {
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-lg border-2 border-dashed p-6 text-center text-sm transition-colors ${
          isDragging
            ? 'border-gray-900 bg-gray-50 dark:border-white dark:bg-gray-800'
            : 'border-gray-300 text-gray-500 dark:border-gray-700 dark:text-gray-400'
        }`}
      >
        {uploadFile.isPending ? 'Uploading…' : 'Drag a file here, or click to choose one'}
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}
