import { apiClient } from './client'
import type { Invite } from '../types/invite'

export function listMyInvitesRequest() {
  return apiClient.get<{ invites: Invite[] }>('/invites').then((res) => res.data.invites)
}

export function acceptInviteRequest(memberId: string) {
  return apiClient.post(`/invites/${memberId}/accept`)
}

export function declineInviteRequest(memberId: string) {
  return apiClient.post(`/invites/${memberId}/decline`)
}
