# Access Denied

Every time a web server answers a request, it writes a three-digit **status code** in its log. `200` means everything went fine, `404` means the page doesn't exist and so on.

Two codes mean the server refused to let someone in:

- `401` (Unauthorized): the visitor isn't logged in.
- `403` (Forbidden): the visitor is logged in, but isn't allowed to see that page.

A sudden pile of these is often the first sign that someone is poking around where they shouldn't. How many requests in the log got a `401` or a `403`?

## Input

The first line says how many status codes there are. The second line has the codes, separated by spaces.

## Output

The number of `401` and `403` codes.

## Example

```text
8
200 401 404 403 200 500 401 302
```

There are two `401`s and one `403`. The answer is `3`.
