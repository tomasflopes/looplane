# Access Denied

A web server writes an HTTP **status code** for every request it answers. `200` means everything went fine, `404` means the page does not exist, and so on.

Two codes mean the server **refused** someone:

- `401` (Unauthorized): the visitor is not logged in.
- `403` (Forbidden): the visitor is logged in but is not allowed to see the page.

A sudden pile of these is often the first sign that someone is poking at pages they should not. Count how many requests in the log got a `401` or a `403`.

The first line of your input is how many status codes follow. The second line has the codes, separated by spaces.

Example input:

```text
8
200 401 404 403 200 500 401 302
```

There are two `401`s and one `403`. The answer is `3`.
