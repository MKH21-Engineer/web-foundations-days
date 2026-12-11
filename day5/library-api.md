# Library REST API Design

Base URL: `/api/v1`

The API manages a library's **books** resource.

## Endpoints

### 1. List books
- **Method:** `GET`
- **Path:** `/books`
- **Description:** Returns all books.
- **Success status:** `200 OK`

### 2. Get one book
- **Method:** `GET`
- **Path:** `/books/{id}`
- **Description:** Returns a single book by its id.
- **Success status:** `200 OK`

### 3. Create a book
- **Method:** `POST`
- **Path:** `/books`
- **Description:** Adds a new book to the library.
- **Request body:**
  ```json
  {
    "title": "Things Fall Apart",
    "author": "Chinua Achebe",
    "isbn": "9780385474542",
    "year": 1958
  }
  ```
- **Success status:** `201 Created`

### 4. Update a book
- **Method:** `PUT`
- **Path:** `/books/{id}`
- **Description:** Replaces the details of an existing book.
- **Request body:**
  ```json
  {
    "title": "Things Fall Apart",
    "author": "Chinua Achebe",
    "isbn": "9780385474542",
    "year": 1959
  }
  ```
- **Success status:** `200 OK`

### 5. Delete a book
- **Method:** `DELETE`
- **Path:** `/books/{id}`
- **Description:** Removes a book from the library.
- **Success status:** `204 No Content`

### 6. List books by an author
- **Method:** `GET`
- **Path:** `/books?author={name}`
- **Description:** Returns only books written by the given author (query parameter).
- **Example:** `GET /books?author=Chinua%20Achebe`
- **Success status:** `200 OK`

## Error codes

- **400 Bad Request**
  - Happens when the request is invalid.
  - Example: `POST /books` with a body missing `title`, or `{ "year": "abc" }`.
  - Response: `{ "error": "title is required" }`

- **404 Not Found**
  - Happens when the requested book does not exist.
  - Example: `GET /books/9999` when no book has id 9999.
  - Response: `{ "error": "Book not found" }`
