import { apiClient } from './client'
import type { Workspace, WorkspaceType } from '../types/workspace'

export function listWorkspacesRequest() {
  return apiClient.get<{ workspaces: Workspace[] }>('/workspaces').then((res) => res.data.workspaces)
}

export function createWorkspaceRequest(payload: { name: string; type: WorkspaceType }) {
  return apiClient.post<{ workspace: Workspace }>('/workspaces', payload).then((res) => res.data.workspace)
}

export function getWorkspaceRequest(workspaceId: string) {
  return apiClient.get<{ workspace: Workspace }>(`/workspaces/${workspaceId}`).then((res) => res.data.workspace)
}

export function updateWorkspaceRequest(workspaceId: string, payload: { name?: string; type?: WorkspaceType }) {
  return apiClient.patch<{ workspace: Workspace }>(`/workspaces/${workspaceId}`, payload).then((res) => res.data.workspace)
}

export function deleteWorkspaceRequest(workspaceId: string) {
  return apiClient.delete(`/workspaces/${workspaceId}`)
}
