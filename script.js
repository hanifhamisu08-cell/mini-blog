// ---------- 1. SETTINGS AND DATA ----------

const API = "https://jsonplaceholder.typicode.com";
const POSTS_PER_PAGE = 8;
const PHOTO_COUNT = 18;            // photos in the images folder
const FEATURED_IDS = [19, 38, 56, 76];   // posts shown in the big banner

let posts = [];                // every post we have
let users = [];                // the 10 authors
let shownCount = POSTS_PER_PAGE;
let editingId = null;          // id of the post being edited, or null when adding
let newPostNumber = 1;         // used to give our own new posts a unique id
let listScroll = 0;            // remembers where you were in the list
let featuredNumber = 0;        // which banner post is showing

const find = (id) => document.getElementById(id);


// ---------- 2. TALKING TO THE API ----------

// Every request goes through this one function.
async function callApi(method, path, data) {
  const started = performance.now();
  const options = { method };

  if (data) {
    options.headers = { "Content-Type": "application/json; charset=UTF-8" };
    options.body = JSON.stringify(data);   // turn the object into JSON text
  }

  let response;
  try {
    response = await fetch(API + path, options);
  } catch (error) {
    logRequest(method, path, "No connection", started);
    throw new Error("Could not reach the server. Check your internet connection.");
  }

  logRequest(method, path, response.status, started);
  if (!response.ok) {
    throw new Error("The server replied with an error (" + response.status + ").");
  }
  return response.json();                  // turn the JSON text back into an object
}

// Adds a row to the "API requests" table at the bottom of the page.
function logRequest(method, path, result, started) {
  const row = document.createElement("tr");
  const time = Math.round(performance.now() - started) + " ms";
  [method, path, result, time].forEach((value) => row.append(make("td", "", value)));
  find("log-rows").prepend(row);
  find("log-count").textContent = find("log-rows").children.length;
}


// ---------- 3. SMALL HELPERS ----------

// Makes an HTML element. textContent keeps typed text safe (it can't run as code).
function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function makeButton(text, className, onClick) {
  const button = make("button", className, text);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

// A message with an optional "Try again" button.
function makeMessage(text, onRetry) {
  const box = make("div", "message");
  box.append(make("p", "", text));
  if (onRetry) box.append(makeButton("Try again", "button", onRetry));
  return box;
}

function getAuthor(post) {
  return users.find((user) => user.id === post.userId);
}

function makeAuthor(post) {
  const author = getAuthor(post);
  const box = make("div", "author");
  const text = make("div");
  text.append(make("strong", "", author.name), make("small", "", author.company.name));
  box.append(makeAvatar(author), text);
  return box;
}

// A circle with the author's initials.
function makeAvatar(author) {
  const initials = author.name
    .replace(/^(Mrs?|Ms|Dr)\.?\s/, "")
    .split(" ").slice(0, 2).map((word) => word[0]).join("");
  const avatar = make("span", "avatar", initials);
  avatar.setAttribute("aria-hidden", "true");
  return avatar;
}

// JSONPlaceholder posts have no pictures, so each post number gets one of ours.
function getPhoto(post) {
  const number = Number(String(post.id).replace("new-", ""));
  return "images/photo-" + (((number - 1) % PHOTO_COUNT) + 1) + ".jpg";
}

function makePhoto(post, className) {
  const image = make("img", className);
  image.src = getPhoto(post);
  image.alt = "";      // decoration only, so screen readers skip it
  return image;
}

function makeLink(post, className, text) {
  const link = make("a", className, text);
  link.href = "#post-" + post.id;
  return link;
}

function countWords(post) {
  return post.body.split(/\s+/).length;
}

function wordLabel(post) {
  const count = countWords(post);
  return count + (count === 1 ? " word" : " words");
}

// Makes sure a title starts with a capital letter.
function capitalise(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

let toastTimer;
function showToast(text) {
  find("toast").textContent = text;
  find("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => find("toast").classList.remove("show"), 3500);
}


// ---------- 4. LIST OF POSTS (GET) ----------

async function loadBlog() {
  find("new-post").disabled = find("new-post-2").disabled = true;
  find("list-status").textContent = "";
  find("post-list").replaceChildren(makeMessage("Loading posts…"));
  if (location.hash) find("post-view").replaceChildren(makeMessage("Loading post…"));

  try {
    // Ask for posts and authors at the same time.
    [posts, users] = await Promise.all([
      callApi("GET", "/posts"),
      callApi("GET", "/users"),
    ]);
  } catch (error) {
    find("post-list").replaceChildren(makeMessage(error.message, loadBlog));
    find("post-view").replaceChildren(makeMessage(error.message, loadBlog));
    return;
  }

  posts = posts.map(postInEnglish);   // from english.js

  // The API lists posts author by author. Mix them so the page has variety.
  posts.sort((a, b) => (a.id - 1) % 10 - (b.id - 1) % 10 || a.id - b.id);

  fillAuthorMenus();
  showReaderComments();
  find("new-post").disabled = find("new-post-2").disabled = false;
  showPage();
}

function fillAuthorMenus() {
  find("author-filter").replaceChildren(new Option("All authors", ""));
  find("form-author").replaceChildren(new Option("Choose an author", ""));
  users.forEach((user) => {
    find("author-filter").add(new Option(user.name, user.id));
    find("form-author").add(new Option(user.name, user.id));
  });
}

// Draws everything on the home page.
function showHome() {
  showFeatured();
  showList();

  const byLength = [...posts].sort((a, b) => countWords(a) - countWords(b));
  find("quick-reads").replaceChildren(...byLength.slice(0, 5).map(makeMiniPost));
  find("long-reads").replaceChildren(...byLength.slice(-5).reverse().map((post) => {
    const item = make("li");
    item.append(makeLink(post, "", capitalise(post.title)));
    return item;
  }));

  find("author-list").replaceChildren(...users.slice(0, 6).map(makeAuthorButton));
  find("pictures").replaceChildren(...posts.slice(8, 12).map((post) => {
    const link = makeLink(post);
    link.setAttribute("aria-label", capitalise(post.title));
    link.append(makePhoto(post));
    return link;
  }));
}

// The big banner. The arrows change featuredNumber.
function showFeatured() {
  const featured = posts.filter((post) => FEATURED_IDS.includes(post.id));
  find("hero-controls").hidden = featured.length < 2;
  if (featured.length === 0) {
    find("hero-text").replaceChildren(make("h1", "", "Mini Blog"));
    return;
  }

  featuredNumber = (featuredNumber + featured.length) % featured.length;
  const post = featured[featuredNumber];
  const row = make("div", "row");
  row.append(makeLink(post, "button primary", "Read more"), make("span", "", "By " + getAuthor(post).name));

  find("hero-image").src = getPhoto(post);
  find("hero-text").replaceChildren(
    make("p", "label", "Featured post"),
    make("h1", "", capitalise(post.title)),
    make("p", "excerpt", post.body),
    row
  );
  find("hero-dots").replaceChildren(
    ...featured.map((item, index) => make("i", index === featuredNumber ? "on" : ""))
  );
}

function showList() {
  const search = find("search").value.trim().toLowerCase();
  const authorId = find("author-filter").value;

  const matches = posts.filter((post) => {
    const matchesText = (post.title + " " + post.body).toLowerCase().includes(search);
    const matchesAuthor = authorId === "" || post.userId === Number(authorId);
    return matchesText && matchesAuthor;
  });
  const visible = matches.slice(0, shownCount);

  if (matches.length === 0) {
    find("list-status").textContent = "";
    find("post-list").replaceChildren(
      makeMessage("No posts match. Try another word or choose a different author.")
    );
  } else {
    find("list-status").textContent = "Showing " + visible.length + " of " + matches.length;
    find("post-list").replaceChildren(...visible.map(makeCard));
  }
  find("show-more").hidden = visible.length === matches.length;
}

function makeCard(post) {
  const card = make("article", "post-card");
  const photo = make("div", "photo");
  photo.append(makePhoto(post), make("span", "tag", getAuthor(post).name));

  const words = make("div", "words");
  const heading = make("h3");
  heading.append(makeLink(post, "", capitalise(post.title)));
  words.append(heading, make("small", "", wordLabel(post)));

  card.append(photo, words);
  return card;
}

// A small row with a thumbnail, used in the side column.
function makeMiniPost(post) {
  const link = makeLink(post, "mini");
  const text = make("span");
  text.append(make("strong", "", capitalise(post.title)), make("small", "", wordLabel(post)));
  link.append(makePhoto(post), text);
  return link;
}

// Clicking an author shows only their posts.
function makeAuthorButton(user) {
  const total = posts.filter((post) => post.userId === user.id).length;
  const button = makeButton("", "", () => {
    find("author-filter").value = user.id;
    find("search").value = "";
    shownCount = POSTS_PER_PAGE;
    showList();
    find("posts").scrollIntoView();
  });
  button.append(makeAvatar(user), make("strong", "", user.name), make("small", "", total + " posts"));
  return button;
}

// "What Readers Say" uses the comments on post 1.
async function showReaderComments() {
  const box = find("reader-comment");
  box.replaceChildren(make("p", "", "Loading comments…"));
  try {
    const comments = (await callApi("GET", "/comments?postId=1")).map(commentInEnglish);
    const show = (number) => {
      box.replaceChildren(
        make("p", "excerpt", "“" + capitalise(comments[number].body) + "”"),
        make("small", "", comments[number].email)
      );
      [...find("reader-dots").children].forEach((dot, index) => {
        dot.setAttribute("aria-current", index === number);
      });
    };
    find("reader-dots").replaceChildren(...comments.map((comment, index) => {
      const dot = makeButton("", "", () => show(index));
      dot.setAttribute("aria-label", "Comment " + (index + 1));
      return dot;
    }));
    show(0);
  } catch (error) {
    box.replaceChildren(makeMessage(error.message, showReaderComments));
  }
}


// ---------- 5. ONE POST AND ITS COMMENTS (GET) ----------

function showPost(post) {
  const view = find("post-view");
  const back = make("a", "back", "← All posts");
  back.href = "#";

  const actions = make("div", "actions");
  actions.append(
    makeButton("Edit post", "button", () => openForm(post)),
    makeButton("Delete post", "button danger", (event) => deletePost(post, event.target))
  );

  const comments = make("section", "panel comments");
  const article = make("article", "article");
  article.append(
    make("h1", "", capitalise(post.title)),
    makeAuthor(post),
    make("p", "post-body", post.body),
    actions,
    comments
  );

  const side = make("aside", "panel side");
  const others = posts.filter((item) => item.userId === post.userId && item !== post);
  const list = make("div", "mini-list");
  list.append(...others.slice(0, 5).map(makeMiniPost));
  const inner = make("div");
  inner.append(make("h2", "", "More from " + getAuthor(post).name), list);
  side.append(inner);

  const grid = make("div", "grid");
  grid.append(article, side);
  view.replaceChildren(back, makePhoto(post, "post-photo"), grid);
  loadComments(post, comments);
}

async function loadComments(post, box) {
  const heading = make("h2", "", "Comments");

  // A post you just wrote is not really on the server, so it has no comments.
  if (post.isNew) {
    box.replaceChildren(heading, make("p", "", "No comments yet."));
    return;
  }

  box.replaceChildren(heading, make("p", "", "Loading comments…"));
  try {
    const comments = (await callApi("GET", "/posts/" + post.id + "/comments")).map(commentInEnglish);
    heading.textContent = "Comments (" + comments.length + ")";
    box.replaceChildren(heading, ...comments.map(makeComment));
  } catch (error) {
    box.replaceChildren(heading, makeMessage(error.message, () => loadComments(post, box)));
  }
}

function makeComment(comment) {
  const box = make("article", "comment");
  box.append(
    make("strong", "", capitalise(comment.name)),
    make("small", "", comment.email),
    make("p", "", comment.body)
  );
  return box;
}


// ---------- 6. ADD (POST) AND EDIT (PUT) ----------

function openForm(post) {
  editingId = post ? post.id : null;
  find("form-title").textContent = post ? "Edit post" : "Write a post";
  find("form-save").textContent = post ? "Save changes" : "Publish post";
  find("form-author").value = post ? post.userId : "";
  find("form-post-title").value = post ? post.title : "";
  find("form-body").value = post ? post.body : "";
  find("form-error").textContent = "";
  find("post-dialog").showModal();
}

async function savePost(event) {
  event.preventDefault();   // stop the browser from reloading the page

  const data = {
    userId: Number(find("form-author").value),
    title: find("form-post-title").value.trim(),
    body: find("form-body").value.trim(),
  };
  if (!data.title || !data.body) {
    find("form-error").textContent = "Fill in both the title and the post.";
    return;
  }

  find("form-save").disabled = true;
  find("form-error").textContent = "";
  try {
    if (editingId === null) {
      await addPost(data);
    } else {
      await updatePost(data);
    }
    find("post-dialog").close();
  } catch (error) {
    find("form-error").textContent = error.message;
  } finally {
    find("form-save").disabled = false;
  }
}

async function addPost(data) {
  const saved = await callApi("POST", "/posts", data);
  // The API gives every new post the id 101, so we use our own unique id.
  posts.unshift({ ...saved, id: "new-" + newPostNumber++, isNew: true });

  find("search").value = "";
  find("author-filter").value = "";
  listScroll = find("posts").offsetTop;   // so you land on your new post
  if (location.hash) location.hash = "";   // go back to the list
  else showPage();
  showToast("Post published");
}

async function updatePost(data) {
  const post = posts.find((item) => item.id === editingId);
  // The server never kept our own new posts, so those only change on the page.
  if (!post.isNew) {
    await callApi("PUT", "/posts/" + post.id, { id: post.id, ...data });
  }
  Object.assign(post, data);
  showPost(post);
  showToast("Changes saved");
}


// ---------- 7. DELETE A POST (DELETE) ----------

async function deletePost(post, button) {
  if (!confirm("Delete this post?")) return;

  button.disabled = true;
  try {
    if (!post.isNew) await callApi("DELETE", "/posts/" + post.id);
    posts = posts.filter((item) => item !== post);
    location.hash = "";
    showToast("Post deleted");
  } catch (error) {
    button.disabled = false;
    showToast(error.message);
  }
}


// ---------- 8. SWITCHING PAGES ----------

// "#post-5" in the address shows post 5. Anything else shows the list.
function showPage() {
  if (users.length === 0) return;   // still loading

  const isPost = location.hash.startsWith("#post-");
  find("list-view").hidden = isPost;
  find("post-view").hidden = !isPost;

  if (!isPost) {
    showHome();
    jumpTo(listScroll);
    return;
  }

  const id = location.hash.replace("#post-", "");
  const post = posts.find((item) => String(item.id) === id);
  if (post) {
    showPost(post);
  } else {
    const back = make("a", "back", "← All posts");
    back.href = "#";
    find("post-view").replaceChildren(back, makeMessage("This post doesn't exist any more."));
  }
  jumpTo(0);
}

// Moves straight to a spot on the page, without the smooth scroll.
function jumpTo(top) {
  window.scrollTo({ top, behavior: "instant" });
}

// The menu at the top. Goes home first if you are reading a post.
function goTo(section) {
  if (location.hash) {
    window.addEventListener("hashchange", () => goTo(section), { once: true });
    location.hash = "";
    return;
  }
  if (section === "top") window.scrollTo(0, 0);
  else find(section).scrollIntoView();
}


// ---------- 9. START ----------

find("search").addEventListener("input", () => { shownCount = POSTS_PER_PAGE; showList(); });
find("author-filter").addEventListener("change", () => { shownCount = POSTS_PER_PAGE; showList(); });
find("show-more").addEventListener("click", () => { shownCount += POSTS_PER_PAGE; showList(); });
find("list-view").addEventListener("click", () => { listScroll = window.scrollY; });
find("hero-prev").addEventListener("click", () => { featuredNumber--; showFeatured(); });
find("hero-next").addEventListener("click", () => { featuredNumber++; showFeatured(); });
document.querySelectorAll("[data-goto]").forEach((button) => {
  button.addEventListener("click", () => goTo(button.dataset.goto));
});
find("new-post").addEventListener("click", () => openForm());
find("new-post-2").addEventListener("click", () => openForm());
find("form-cancel").addEventListener("click", () => find("post-dialog").close());
find("post-form").addEventListener("submit", savePost);
window.addEventListener("hashchange", showPage);

loadBlog();
