# DocVault — Project Status

Multi-workspace document management SaaS. Monorepo with a React+TypeScript client and a Node+Express+TypeScript API, backed by MongoDB.

Last updated: 2026-07-10

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript, Vite, Tailwind CSS v4, React Router v7, TanStack React Query v5, Axios |
| Backend | Node.js + Express 4 + TypeScript, `ts-node-dev` for hot reload |
| Database | MongoDB 7.0 (local, via Mongoose 8) |
| Auth | JWT (`jsonwebtoken`), `bcryptjs` for password hashing |
| File storage | Local disk, behind a `StorageAdapter` interface (swappable for S3/Cloudinary later without touching business logic) |
| File upload | `multer` (multipart parsing) |
| Validation | `zod` on every request body/query, both client-facing error messages and server-side enforcement |
| Package manager | pnpm workspaces (`client/`, `server/`) |

No cloud accounts required to run this project — MongoDB, file storage, and auth are all self-contained.

---

## Repository layout

```
handleit/
├── pnpm-workspace.yaml
├── package.json          # root orchestration: `pnpm dev` runs client+server concurrently
├── client/                # React + TS + Tailwind
│   └── src/
│       ├── api/           # one file per resource, thin axios wrappers
│       ├── components/    # shared UI (layout shell, PasswordInput, ProtectedRoute)
│       ├── context/       # AuthContext, WorkspaceContext (React Query + Context, no Redux)
│       ├── modules/       # feature folders: auth, dashboard, workspaces, members, invites,
│       │                  # folders, files, shareLinks, activity, trash, search, settings
│       ├── router/        # route table
│       └── types/         # shared TS types mirroring API shapes
└── server/                # Express + TS + MongoDB
    └── src/
        ├── config/        # env validation (zod), DB connection
        ├── models/        # Mongoose schemas
        ├── plugins/       # softDelete.plugin.ts (shared soft-delete behavior)
        ├── middleware/     # auth, RBAC, upload, error handling
        ├── routes/ → controllers/ → services/  # layered per resource
        ├── storage/       # StorageAdapter interface + LocalDiskStorageAdapter
        ├── utils/         # ApiError, JWT helpers, password hashing, reset/share tokens
        └── validators/    # zod schemas per resource
```

---

## Auth (JWT)

- **Registration/login**: email + password (bcrypt-hashed, never stored in plaintext).
- **Token**: single JWT access token, ~7-day expiry, `Authorization: Bearer <token>` header. No refresh-token rotation (deliberately simple for MVP).
- **Storage**: token kept in `localStorage` on the client, attached via an Axios request interceptor; a response interceptor clears it and redirects to `/login` on 401 — **except** for `/public/*` and `/auth/*` endpoints, so a wrong password on a public share link doesn't bounce a visitor to the login screen.
- **Password reset**: `forgot-password` generates a hashed, time-limited (1 hour) reset token. **No email service is configured yet** — the reset link is logged to the server console instead of emailed. Fully functional end-to-end (paste the link from the console into the browser), just needs a real SMTP/email provider wired in to actually deliver it.
- **Change password / edit profile**: authenticated endpoints under `/users/me`.

---

## Data model (MongoDB / Mongoose)

| Model | Purpose | Notes |
|---|---|---|
| `User` | account, name, email, password hash, reset-token fields | |
| `Workspace` | name, type (office/home/school/client/other), owner | soft-delete |
| `WorkspaceMember` | links a user to a workspace with a `role` and `status` | role: `owner` \| `admin` \| `member` \| `viewer`; status: `pending` \| `active` (invite flow) |
| `Folder` | one level only (no nested subfolders), belongs to a workspace | soft-delete |
| `File` | belongs to a workspace, optionally to a folder (`null` = root) | soft-delete, tracks `uploadedBy` + size/mimetype |
| `ShareLink` | public share token for a single file | password hash (optional), expiry (optional), `allowDownload`, `viewOnly`, revocable |
| `ActivityLog` | append-only audit trail | every mutating action across the app writes one entry |

**Soft delete**: a shared Mongoose plugin (`plugins/softDelete.plugin.ts`) adds a `deletedAt` field and query middleware that auto-excludes deleted documents from normal reads — used by Workspace, Folder, and File. Trash/Restore reads the excluded set explicitly; permanent delete does a real hard delete plus removes the file from disk.

---

## Role-based access control (RBAC)

Two layers:
1. **Workspace role** (baseline): `owner > admin > member > viewer`. Enforced by `requireWorkspaceRole(...)` middleware on mutating routes (create/rename/delete/upload/share). Viewers get read-only access everywhere.
2. **Membership status gate**: `loadWorkspaceMember` only recognizes `status: 'active'` members — a `pending` invite has zero access to the workspace until accepted.

---

## Features currently working

### Authentication & account
- Register / log in / log out
- Show/hide password toggle (eye icon) on all password fields
- Forgot password → reset link (console-logged) → set new password
- Change password (requires current password)
- Edit profile (display name)

### Workspaces & members
- Create/list/rename/delete workspaces (typed: Office/Home/School/Client/Other)
- Invite members by email with a role — **invite-to-accept flow**: invited members start `pending`, get zero workspace access, and see a banner on their Dashboard to **Accept** or **Decline**. Only `active` members can access the workspace.
- Change member role / remove member (owner protected from both)

### Folders & files
- One-level folders (create/rename/delete, cascades soft-delete to contained files)
- Upload files to a folder or workspace root (drag-and-drop or click), 25MB limit enforced server-side
- List/download/rename/move files between folders
- Every file/folder shows **who added it and when** (`uploadedBy`/`createdBy` + timestamp)
- Download uses a blob-fetch (not a plain link) so the auth header is sent correctly for private files

### Internal sharing / activity
- **Activity Timeline**: per-workspace, paginated, human-readable log of every create/rename/move/delete/invite/share action with actor name and timestamp
- **Search**: case-insensitive name search across a workspace's folders and files
- **Trash & Restore**: soft-deleted folders/files are listed, individually restorable, or permanently deleted (which also removes the file from disk)

### External sharing (Share Links)
- Generate a public link for any file with: optional password protection, optional expiry date, allow-download toggle, view-only toggle
- Public, unauthenticated `/share/:token` page: shows password prompt if protected, otherwise file info with View/Download buttons
- Revoke a link at any time; expired/revoked links are rejected server-side (410) even if someone has the URL
- `allowDownload: false` is enforced server-side — forces inline viewing even if a download is explicitly requested

### Not yet built
- Fine-grained per-file/per-folder **Permissions** (currently access is workspace-role-only; skipped so far since not requested)
- In-app **preview** for PDF/image/text (currently opens via the browser's native viewer in a new tab, not embedded)
- **Analytics** dashboard (storage usage, per-member stats)
- Real **email delivery** for invites/password-reset (currently console-logged only)

---

## Running it locally

```bash
# from the handleit/ root
pnpm install
pnpm dev          # runs server (:4000) and client (:5173) concurrently
```

MongoDB must be running locally first:
```bash
brew services start mongodb/brew/mongodb-community@7.0   # mongodb://127.0.0.1:27017
```

Connection string (in `server/.env`):
```
MONGO_URI=mongodb://127.0.0.1:27017/docvault
```

Uploaded files live on disk at `server/uploads/<workspaceId>/<uuid>.<ext>` (gitignored).
