# CDERC API Endpoints

Quelle: `http://localhost:30007/v3/api-docs`

Basis-URLs:

- `http://localhost:30007`
- `http://localhost:8080` - Local Spring Boot

Angular `environment.apiUrl` ist aktuell auf `http://localhost:30007/api` gesetzt.

## Auth

| Methode | Pfad | Operation | Request | Response |
| --- | --- | --- | --- | --- |
| POST | `/api/auth/login` | `login` | `LoginRequest` | `AuthResponse` |
| POST | `/api/auth/register` | `register` | `RegisterRequest` | `AuthResponse` |

## Children

| Methode | Pfad | Operation | Request | Response |
| --- | --- | --- | --- | --- |
| GET | `/api/children` | `getAllChildren` | - | `Child[]` |
| POST | `/api/children` | `createChild` | `Child` | `Child` |
| GET | `/api/children/{id}` | `getChildById` | - | `Child` |
| PUT | `/api/children/{id}` | `updateChild` | `Child` | `Child` |
| DELETE | `/api/children/{id}` | `deleteChild` | - | - |

## Organizations

| Methode | Pfad | Operation | Request | Response |
| --- | --- | --- | --- | --- |
| GET | `/api/organizations` | `getAllOrganizations` | - | `Organization[]` |
| POST | `/api/organizations` | `createOrganization` | `Organization` | `Organization` |

## Users

| Methode | Pfad | Operation | Request | Response |
| --- | --- | --- | --- | --- |
| GET | `/api/users` | `getAllUsers` | - | `User[]` |
| POST | `/api/users` | `createUser` | `User` | `User` |
| GET | `/api/users/{organizationId}` | `getUsersByOrganization` | - | `User[]` |
| GET | `/api/users/profile` | `profile` | - | `string` |
| GET | `/api/users/api/user/me` | `me` | - | `string` |

## Admin

Diese Endpunkte verwenden `BearerAuth`.

| Methode | Pfad | Operation | Response |
| --- | --- | --- | --- |
| GET | `/api/admin/api/user/info` | `userInfo` | `string` |
| GET | `/api/admin/api/admin/dashboard` | `adminDashboard` | `string` |

## Schemas

### `Organization`

- `id?: number`
- `name?: string`
- `logo?: string`
- `themeColor?: string`
- `email?: string`

### `Child`

- `id?: number`
- `name?: string`
- `birthDate?: string`
- `gender?: string`
- `healthStatus?: string`
- `schoolStatus?: string`
- `organization?: Organization`

### `User`

- `id?: number`
- `name?: string`
- `email?: string`
- `password?: string`
- `role?: 'USER' | 'ADMIN'`
- `organization?: Organization`

### `RegisterRequest`

- `name?: string`
- `email?: string`
- `password?: string`
- `role?: string`
- `organizationId?: number`

### `LoginRequest`

- `email?: string`
- `password?: string`

### `AuthResponse`

- `token?: string`
