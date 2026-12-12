# M1 Frontend Prototype

### Where application state lives

Use the Pinia auth store (`src/stores/authStore.ts`) for authentication state that multiple pages or components may need:

- `currentUser`: the signed-in user's `id`, `username`, and `email`.
- `isLoading`: whether a login or registration request is in progress.
- `error`: the latest authentication error.
- `login`, `register`, and `logout`: actions that update the shared auth state.

Keep temporary, page-specific state inside its component. For example, `LogIn.vue` owns its email and password inputs and validation messages; `RegiSter.vue` owns its username, email, and password inputs and validation messages. These values are only needed while the user is filling out that form, so putting them in Pinia would unnecessarily share them across the app. Passwords are sent to the auth service but are not included in `currentUser`.

# M2 Backend API

### Why did you choose this relation (1-N or N-N) between two of your entities?

> I choose the relation 1-N(User to loan) and N-1 (loan to book)Because Users and Books have a many-to-many relationship, because a user borrows many books and a book is borrowed by many users. However, we modeled this as two one-to-many relationships through a Loan join entity because a loan has its own state—borrowDate, dueDate, and returnedAt and because the same user needs to be able to borrow the same book more than once.
