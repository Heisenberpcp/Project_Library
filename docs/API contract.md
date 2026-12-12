# Appendix B — Campus Library API Contract

## Overview & Conventions

* **Base URL:** `http://localhost:3000`



---

## Resources & Schemas

### 1. User

| Field | Type | Constraints / Values |
| :--- | :--- | :--- |
| `id` | Integer | Server-assigned (read-only) |
| `name` | String | Required; 2–100 characters |
| `username` | String | Required; 3–30 characters, **unique** |
| `email` | String | Required; valid email format, **unique** |
| `role` | Enum | Required; `"admin"` \| `"user"` |
| `status` | Enum | Optional; `"active"` \| `"inactive"` \| `"suspended"` |
| `phone` | String | Optional profile field |
| `address` | String | Optional profile field |
| `dateOfBirth` | String | Optional profile field |
| `gender` | String | Optional profile field |

### 2. Book

| Field | Type | Constraints / Values |
| :--- | :--- | :--- |
| `id` | Integer | Server-assigned (read-only) |
| `title` | String | Required; 1–200 characters |
| `subtitle` | String | Required; ≤ 200 characters |
| `author` | String | Required; 2–120 characters |
| `posterUrl` | String | Required; valid URL |
| `genres` | String[] | Required; array of strings (max 30 items) |
| `description` | String | Required; ≤ 5,000 characters |
| `publisher` | String | Required; 1–150 characters |
| `publishedDate` | String | Required; ≤ 32 characters |
| `pages` | Integer | Required; 1–100,000 |
| `language` | String | Required; 1–50 characters |
| `isbn` | String | Required; 10–17 characters, **unique** |

### 3. Loan

| Field | Type | Constraints / Values |
| :--- | :--- | :--- |
| `id` | Integer | Server-assigned (read-only) |
| `userId` | Integer | Required; must reference an existing User |
| `bookId` | Integer | Required; must reference an existing Book |
| `borrowDate` | String | Required; ISO 8601 timestamp |
| `dueDate` | String | Required; ISO 8601 timestamp |
| `returnedAt` | String \| `null` | Optional on update; ISO 8601 timestamp or `null` |

---

## Endpoints

### Users (`/users`)

| Method | Path | Request Body | Success | Errors |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/users` | — | `200` `User[]` (sorted by `name`) | — |
| `GET` | `/users/:id` | — | `200` `User` | `400` invalid ID, `404` not found |
| `POST` | `/users` | `name`, `username`, `email`, `role` (+ optional fields) | `201` `User` | `400` invalid/unknown/duplicate field |
| `PATCH` | `/users/:id` | Any User field except `id` | `200` `User` | `400` invalid/unknown/duplicate field, `404` not found |
| `DELETE` | `/users/:id` | — | `204` (empty body) | `400` user has loans, `404` not found |

### Books (`/books`)

| Method | Path | Request Body | Success | Errors |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/books` | — | `200` `Book[]` (sorted by `title`) | — |
| `GET` | `/books/:id` | — | `200` `Book` | `400` invalid ID, `404` not found |
| `POST` | `/books` | All Book fields except `id` | `201` `Book` | `400` invalid/unknown/duplicate field |
| `PATCH` | `/books/:id` | Any Book field except `id` | `200` `Book` | `400` invalid/unknown/duplicate field, `404` not found |
| `DELETE` | `/books/:id` | — | `204` (empty body) | `400` book has loans, `404` not found |

### Loans (`/loans`)

| Method | Path | Request Body | Success | Errors |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/loans` | — | `200` `Loan[]` (newest first) | — |
| `GET` | `/loans/:id` | — | `200` `Loan` | `400` invalid ID, `404` not found |
| `POST` | `/loans` | `userId`, `bookId`, `borrowDate`, `dueDate` | `201` `Loan` | `400` invalid/unknown field or missing user/book |
| `PATCH` | `/loans/:id` | Any Loan field except `id` (`returnedAt` may be `null`) | `200` `Loan` | `400` invalid/unknown field or missing user/book, `404` not found |
| `DELETE` | `/loans/:id` | — | `204` (empty body) | `404` not found |

---

