import { useAcceptInvite, useDeclineInvite, useMyInvites } from './useInviteQueries'

export function InvitesBanner() {
  const { data: invites, isLoading } = useMyInvites()
  const acceptInvite = useAcceptInvite()
  const declineInvite = useDeclineInvite()

  if (isLoading || !invites || invites.length === 0) return null

  return (
    <section className="space-y-2 rounded-lg border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
      <h2 className="text-sm font-medium text-amber-900 dark:text-amber-200">
        You have {invites.length} pending invite{invites.length > 1 ? 's' : ''}
      </h2>
      <div className="space-y-2">
        {invites.map((invite) => (
          <div
            key={invite.id}
            className="flex items-center justify-between rounded-md bg-white px-3 py-2 text-sm dark:bg-gray-900"
          >
            <span>
              <strong>{invite.invitedBy.name}</strong> invited you to <strong>{invite.workspace.name}</strong> as{' '}
              {invite.role}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => acceptInvite.mutate(invite.id)}
                disabled={acceptInvite.isPending}
                className="rounded-md bg-gray-900 px-2 py-1 text-xs font-medium text-white disabled:opacity-50 dark:bg-white dark:text-gray-900"
              >
                Accept
              </button>
              <button
                onClick={() => declineInvite.mutate(invite.id)}
                disabled={declineInvite.isPending}
                className="rounded-md border border-gray-300 px-2 py-1 text-xs disabled:opacity-50 dark:border-gray-700"
              >
                Decline
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
