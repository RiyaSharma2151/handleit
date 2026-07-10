export const ActivityAction = {
  WORKSPACE_CREATE: 'workspace.create',
  WORKSPACE_UPDATE: 'workspace.update',
  WORKSPACE_DELETE: 'workspace.delete',
  MEMBER_INVITE: 'member.invite',
  MEMBER_ACCEPT: 'member.accept',
  MEMBER_DECLINE: 'member.decline',
  MEMBER_ROLE_CHANGE: 'member.role_change',
  MEMBER_REMOVE: 'member.remove',
  FOLDER_CREATE: 'folder.create',
  FOLDER_RENAME: 'folder.rename',
  FOLDER_DELETE: 'folder.delete',
  FOLDER_RESTORE: 'folder.restore',
  FILE_UPLOAD: 'file.upload',
  FILE_RENAME: 'file.rename',
  FILE_MOVE: 'file.move',
  FILE_DELETE: 'file.delete',
  FILE_RESTORE: 'file.restore',
  SHARELINK_CREATE: 'sharelink.create',
  SHARELINK_UPDATE: 'sharelink.update',
  SHARELINK_REVOKE: 'sharelink.revoke',
} as const

export type ActivityActionType = (typeof ActivityAction)[keyof typeof ActivityAction]

export const TARGET_TYPES = ['workspace', 'folder', 'file', 'member', 'shareLink'] as const
export type ActivityTargetType = (typeof TARGET_TYPES)[number]
