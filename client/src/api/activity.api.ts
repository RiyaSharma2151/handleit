import { apiClient } from './client'
import type { ActivityPage } from '../types/activity'

export function listActivityRequest(workspaceId: string, page: number) {
  return apiClient
    .get<ActivityPage>(`/workspaces/${workspaceId}/activity`, { params: { page, pageSize: 20 } })
    .then((res) => res.data)
}
