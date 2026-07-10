import { useQuery } from '@tanstack/react-query'
import { listActivityRequest } from '../../api/activity.api'

export function useActivity(workspaceId: string | undefined, page: number) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'activity', page],
    queryFn: () => listActivityRequest(workspaceId!, page),
    enabled: Boolean(workspaceId),
  })
}
