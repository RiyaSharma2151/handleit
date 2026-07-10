import type { ActivityEntry } from '../../types/activity'

export function describeActivity(entry: ActivityEntry): string {
  const m = entry.metadata ?? {}
  switch (entry.action) {
    case 'workspace.create':
      return `created the workspace "${m.name}"`
    case 'workspace.update':
      return 'updated the workspace settings'
    case 'workspace.delete':
      return `deleted the workspace "${m.name}"`
    case 'member.invite':
      return `invited ${m.email} as ${m.role}`
    case 'member.accept':
      return 'accepted their invite'
    case 'member.decline':
      return 'declined their invite'
    case 'member.role_change':
      return `changed a member's role from ${m.from} to ${m.to}`
    case 'member.remove':
      return 'removed a member'
    case 'folder.create':
      return `created folder "${m.name}"`
    case 'folder.rename':
      return `renamed folder "${m.from}" to "${m.to}"`
    case 'folder.delete':
      return `deleted folder "${m.name}"${m.permanent ? ' permanently' : ''}`
    case 'folder.restore':
      return `restored folder "${m.name}"`
    case 'file.upload':
      return `uploaded "${m.originalName}"`
    case 'file.rename':
      return `renamed "${m.from}" to "${m.to}"`
    case 'file.move':
      return 'moved a file'
    case 'file.delete':
      return `deleted "${m.originalName}"${m.permanent ? ' permanently' : ''}`
    case 'file.restore':
      return `restored "${m.originalName}"`
    case 'sharelink.create':
      return 'created a share link'
    case 'sharelink.update':
      return 'updated a share link'
    case 'sharelink.revoke':
      return 'revoked a share link'
    default:
      return entry.action
  }
}
