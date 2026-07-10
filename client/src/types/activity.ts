export interface ActivityEntry {
  id: string
  actor: { _id: string; name: string; email: string } | null
  action: string
  targetType: string | null
  targetId: string | null
  metadata: Record<string, unknown>
  createdAt: string
}

export interface ActivityPage {
  entries: ActivityEntry[]
  total: number
  page: number
  pageSize: number
}
