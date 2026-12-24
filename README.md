# Mini Blog

A small blog that uses the free [JSONPlaceholder](https://jsonplaceholder.typicode.com) fake API. Built with plain HTML, CSS and JavaScript.

## Run it

Open `index.html` in a browser. You need an internet connection, because the posts come from the API.

## How it uses the API

| Action on the site | Request |
|---|---|
| Load all posts | `GET /posts` |
| Load the authors | `GET /users` |
| Load "What Readers Say" | `GET /comments?postId=1` |
| Open a post's comments | `GET /posts/1/comments` |
| Write a post | `POST /posts` |
| Edit a post | `PUT /posts/1` |
| Delete a post | `DELETE /posts/1` |

Open "API requests" at the bottom of the site to see each request as it happens.

## Files

- `index.html`: the page structure
- `style.css`: the design
- `script.js`: gets the data, shows it, and handles add, edit and delete
- `english.js`: sample English text, shown in place of the API's filler Latin
- `images/`: photos from Unsplash. JSONPlaceholder posts have no pictures, so each post is given one of these
- `fonts/`: Source Serif 4 and Figtree, both free to use

## Limits

JSONPlaceholder accepts changes but does not save them. Posts you add, edit or delete go back to normal when you refresh. Its posts and comments are filler Latin, so after loading them the site swaps in English text from `english.js`. The ids, authors and links between posts and comments still come from the API.
