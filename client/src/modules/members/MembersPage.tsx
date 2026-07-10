import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCurrentWorkspace } from '../../context/WorkspaceContext'
import { useAuth } from '../../context/AuthContext'
import { useChangeMemberRole, useMembers, useRemoveMember } from './useMemberQueries'
import { InviteMemberModal } from './InviteMemberModal'
import type { WorkspaceRole } from '../../types/workspace'

const ROLE_OPTIONS: WorkspaceRole[] = ['admin', 'member', 'viewer']

export function MembersPage() {
  const { workspaceId } = useParams<{ workspaceId: string }>()
  const { workspace, isLoading: isWorkspaceLoading } = useCurrentWorkspace()
  const { user } = useAuth()
  const { data: members, isLoading } = useMembers(workspaceId)
  const changeMemberRole = useChangeMemberRole(workspaceId!)
  const removeMember = useRemoveMember(workspaceId!)
  const [isInviteOpen, setIsInviteOpen] = useState(false)

  const canManage = workspace?.role === 'owner' || workspace?.role === 'admin'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {!isWorkspaceLoading && workspace && (
          <p className="text-sm text-gray-500 dark:text-gray-400">Your role: {workspace.role}</p>
        )}
        {canManage && (
          <button
            onClick={() => setIsInviteOpen(true)}
            className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
          >
            Invite member
          </button>
        )}
      </div>

      {isLoading && <p className="text-sm text-gray-500">Loading…</p>}

      <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
        {members?.map((member) => (
          <div key={member.id} className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-sm font-medium">
                {member.user.name}
                {member.status === 'pending' && (
                  <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-normal text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                    pending
                  </span>
                )}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{member.user.email}</p>
            </div>
            <div className="flex items-center gap-3">
              {canManage && member.role !== 'owner' ? (
                <select
                  value={member.role}
                  onChange={(e) =>
                    changeMemberRole.mutate({ memberId: member.id, role: e.target.value as WorkspaceRole })
                  }
                  className="rounded-md border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
                >
                  {ROLE_OPTIONS.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                  {member.role}
                </span>
              )}
              {canManage && member.role !== 'owner' && member.user._id !== user?.id && (
                <button
                  onClick={() => removeMember.mutate(member.id)}
                  className="text-xs text-red-600 hover:underline dark:text-red-400"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {isInviteOpen && workspaceId && (
        <InviteMemberModal workspaceId={workspaceId} onClose={() => setIsInviteOpen(false)} />
      )}
    </div>
  )
}
