// Variables used by Scriptable.
// icon-color: deep-green; icon-glyph: book;
// Widget version 5.
// Zoë's Bookhouse widget. Install the latest Scriptable, paste this script,
// name it Bookhouse, and run it once to sign in.

const bookhouse = {
  home: "https://zoetbennett4.github.io/bookhouse/",
  app: "shortcuts://run-shortcut?name=Open%20Bookhouse",
  api: "https://uaasxlhehfiiurtqhwnl.supabase.co",
  publicKey: "sb_publishable_BO6zSwh6mAB95ydHW48ieQ_y4BAUZb2",
  sessionKey: "zoes-bookhouse-widget-session-v1",
  snapshotKey: "zoes-bookhouse-widget-snapshot-v1",
};

// The lantern artwork is bundled so it also appears while offline.
const lanternArtwork = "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";

const wordmarkArtwork = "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";

function storedValue(key) {
  try {
    return Keychain.contains(key) ? JSON.parse(Keychain.get(key)) : null;
  } catch {
    return null;
  }
}

function disconnect() {
  for (const key of [bookhouse.sessionKey, bookhouse.snapshotKey]) {
    if (Keychain.contains(key)) Keychain.remove(key);
  }
}

async function requestJSON(path, { token = "", body = null } = {}) {
  const request = new Request(bookhouse.api + path);
  const headers = { apikey: bookhouse.publicKey, "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  // Assign the complete dictionary so Scriptable keeps the authorization header.
  request.headers = headers;
  request.timeoutInterval = 8;
  if (body) {
    request.method = "POST";
    request.body = JSON.stringify(body);
  }
  const data = await request.loadJSON();
  const status = request.response.statusCode;
  if (status < 200 || status >= 300) {
    const error = new Error("Bookhouse could not connect.");
    error.status = status;
    throw error;
  }
  return data;
}

function saveSession(data) {
  if (!data.access_token || !data.refresh_token || !data.user?.id) {
    throw new Error("Bookhouse could not finish signing in.");
  }
  const session = {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    userID: data.user.id,
    expiresAt: (data.expires_at || Date.now() / 1000 + data.expires_in) * 1000,
  };
  Keychain.set(bookhouse.sessionKey, JSON.stringify(session));
  return session;
}

async function signIn() {
  let message = "Use the email and password you use for Bookhouse. Your sign-in is saved in your iPhone’s Keychain.";
  for (;;) {
    const prompt = new Alert();
    prompt.title = "Connect your Bookhouse";
    prompt.message = message;
    prompt.addTextField("Email");
    prompt.addSecureTextField("Password");
    prompt.addAction("Sign in");
    prompt.addCancelAction("Cancel");
    if (await prompt.presentAlert() < 0) return null;
    try {
      const data = await requestJSON("/auth/v1/token?grant_type=password", {
        body: { email: prompt.textFieldValue(0).trim(), password: prompt.textFieldValue(1) },
      });
      return saveSession(data);
    } catch (error) {
      message = error.status === 400 || error.status === 401
        ? "Check your Bookhouse email and password, then try again."
        : "The connection did not finish. Check your internet connection and try again.";
    }
  }
}

async function refreshSession(previous) {
  try {
    const data = await requestJSON("/auth/v1/token?grant_type=refresh_token", {
      body: { refresh_token: previous.refreshToken },
    });
    const current = storedValue(bookhouse.sessionKey);
    if (!current || current.userID !== previous.userID) {
      const error = new Error("The connected account changed.");
      error.status = 401;
      throw error;
    }
    return saveSession(data);
  } catch (error) {
    const current = storedValue(bookhouse.sessionKey);
    if (current && current.refreshToken !== previous.refreshToken) return current;
    if (error.status === 400 || error.status === 401) {
      disconnect();
      error.status = 401;
    }
    throw error;
  }
}

async function readBooks(session) {
  const fields = "id,title,author,status,collection,queued,pages,current_page";
  const books = [];
  let cursor = "";
  for (;;) {
    const after = cursor ? "&id=gt." + encodeURIComponent(cursor) : "";
    const batch = await requestJSON("/rest/v1/burrow_books?select=" + fields + "&order=id.asc&limit=500" + after, {
      token: session.accessToken,
    });
    if (!Array.isArray(batch)) throw new Error("The library response could not be read.");
    books.push(...batch);
    if (batch.length < 500) return books;
    const lastID = batch[batch.length - 1].id;
    if (!lastID || lastID <= cursor) throw new Error("The library did not finish loading.");
    cursor = lastID;
  }
}

function summarizeBooks(books, userID) {
  const owned = books.filter(book => book.collection === "owned");
  const current = books.filter(book => book.status === "reading" && book.collection !== "wishlist");
  const queued = books.filter(book => book.collection !== "wishlist" && (book.queued || book.collection === "reading_list"));
  const shelf = current.length ? current : queued.length ? queued : owned;
  const sorted = shelf.slice().sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base", numeric: true }));
  return {
    userID,
    savedAt: Date.now(),
    label: current.length ? "Currently reading" : queued.length ? "Up next" : "From your library",
    total: owned.length,
    read: owned.filter(book => book.status === "read").length,
    books: sorted.slice(0, 12),
  };
}

async function loadLibrary(session) {
  if (!session) return { message: "Run Bookhouse in Scriptable to connect your library.", reconnect: true };
  try {
    let active = session;
    if (active.expiresAt <= Date.now() + 60000) active = await refreshSession(active);
    let books;
    try {
      books = await readBooks(active);
    } catch (error) {
      if (error.status !== 401) throw error;
      active = await refreshSession(active);
      books = await readBooks(active);
    }
    const current = storedValue(bookhouse.sessionKey);
    if (current?.userID !== active.userID) return { message: "Run Bookhouse in Scriptable to reconnect.", reconnect: true };
    const model = summarizeBooks(books, active.userID);
    Keychain.set(bookhouse.snapshotKey, JSON.stringify(model));
    return { model };
  } catch (error) {
    if (error.status === 401 || error.status === 403) {
      return { message: "Run Bookhouse in Scriptable to sign in again.", reconnect: true };
    }
    const saved = storedValue(bookhouse.snapshotKey);
    const current = storedValue(bookhouse.sessionKey);
    if (current?.userID === session.userID && saved?.userID === session.userID && Array.isArray(saved.books)) {
      return { model: saved, offline: true };
    }
    return { message: "Your library could not load. Run Bookhouse in Scriptable to try again." };
  }
}

function fill(context, rect, color, opacity = 1) {
  context.setFillColor(new Color(color, opacity));
  context.fillRect(rect);
}

function text(context, value, rect, size, color, font = "Georgia") {
  context.setFont(new Font(font, size));
  context.setTextColor(new Color(color));
  context.drawTextInRect(String(value), rect);
}

function wood(context, rect) {
  fill(context, rect, "#a87748");
  for (let line = 0; line < rect.height; line += 3) {
    fill(context, new Rect(rect.x, rect.y + line, rect.width, 0.7), "#56311e", 0.22);
    fill(context, new Rect(rect.x, rect.y + line + 1, rect.width, 0.5), "#ffe0aa", 0.21);
  }
  fill(context, new Rect(rect.x, rect.y, rect.width, 1), "#e3b67e");
  fill(context, new Rect(rect.x, rect.y + rect.height - 3, rect.width, 3), "#5f3b24");
}

function bookSeed(book) {
  let shade = 0;
  for (const character of book.id || book.title) shade = (Math.imul(shade, 31) + character.codePointAt(0)) >>> 0;
  return shade;
}

function drawBook(context, book, x, bottom, rowHeight) {
  // Match the colors and deterministic variations used by the library shelves.
  const palette = [
    ["#794438", "#f7dfaa"], ["#47533b", "#efe0b2"], ["#36545a", "#f5deab"], ["#825630", "#fae4b8"],
    ["#5e414e", "#f3dcb9"], ["#596942", "#f9e8b8"], ["#3c485a", "#f4dfa9"], ["#94603d", "#fbedc8"],
    ["#773e4d", "#ffe4b0"], ["#aca078", "#30261c"], ["#516661", "#fff0c7"], ["#4c392e", "#f7dfaa"],
  ];
  const seed = bookSeed(book);
  const [cover, ink] = palette[seed % palette.length];
  const width = 26 + seed % 9;
  const height = rowHeight - 13 - (seed >>> 8) % 16;
  const top = bottom - height;
  fill(context, new Rect(x + 2, top + 2, width, height), "#160f0a", 0.48);
  fill(context, new Rect(x, top, width, height), cover);
  fill(context, new Rect(x + 2, top + 1, 2, height - 1), "#fff2c7", 0.17);
  fill(context, new Rect(x + width - 3, top, 3, height), "#17100b", 0.24);
  fill(context, new Rect(x + 4, top + 5, width - 8, 0.7), ink, 0.8);
  fill(context, new Rect(x + 4, top + 8, width - 8, 0.7), ink, 0.65);

  const label = new DrawContext();
  label.opaque = false;
  const length = height - 27;
  const labelHeight = width - 9;
  label.size = new Size(length, labelHeight);
  label.respectScreenScale = true;
  label.setTextAlignedCenter();
  const characters = Array.from(book.title);
  const limit = Math.max(12, Math.floor(length / 4) * 2);
  const title = characters.length > limit ? characters.slice(0, limit - 1).join("").trimEnd() + "…" : book.title;
  text(label, title, new Rect(0, 2, length, labelHeight - 2), 7.9, ink, "Georgia-Bold");
  context.drawImageInRect(label.getImage(), new Rect(
    x + width / 2 - length / 2, top + height / 2 - labelHeight / 2,
    length, labelHeight,
  ), -90);
  const percent = book.pages > 0 && book.current_page !== null
    ? Math.min(100, Math.max(0, Math.round(book.current_page / book.pages * 100))) : null;
  text(context, percent === null ? "◇" : percent + "%", new Rect(x + 2, bottom - 12, width - 4, 10), 6.8, ink);
  return width;
}

function createWidget(state, family) {
  const small = family === "small";
  const large = family === "large";
  const width = small ? 170 : 360;
  const height = large ? 360 : 170;
  const drawing = new DrawContext();
  drawing.size = new Size(width, height);
  drawing.respectScreenScale = true;
  drawing.opaque = true;
  fill(drawing, new Rect(0, 0, width, height), "#3e2d20");
  wood(drawing, new Rect(0, 0, width, 34));
  drawing.setTextAlignedCenter();
  const wordmark = Image.fromData(Data.fromBase64String(wordmarkArtwork));
  const titleWidth = small ? 124 : 234;
  const titleHeight = titleWidth * wordmark.size.height / wordmark.size.width;
  drawing.drawImageInRect(wordmark, new Rect(
    small ? 12 : (width - titleWidth) / 2, (34 - titleHeight) / 2, titleWidth, titleHeight,
  ));
  const lantern = Image.fromData(Data.fromBase64String(lanternArtwork));
  drawing.drawImageInRect(lantern, new Rect(width - 29, 1, 25, 36));

  const shelfBottom = height - 40;
  const rows = large ? 2 : 1;
  const rowHeight = (shelfBottom - 34) / rows;
  for (let row = 0; row < rows; row++) {
    const top = 34 + row * rowHeight;
    const bottom = top + rowHeight - 8;
    fill(drawing, new Rect(7, top, width - 14, 6), "#20150f", 0.48);
    const capacity = small ? 4 : 9;
    const books = state.model?.books.slice(row * capacity, (row + 1) * capacity) || [];
    let x = 15;
    for (const book of books) {
      const bookWidth = 26 + bookSeed(book) % 9;
      if (x + bookWidth > width - 14) break;
      x += drawBook(drawing, book, x, bottom, rowHeight) + 4;
    }
    wood(drawing, new Rect(0, bottom, width, 8));
  }
  wood(drawing, new Rect(0, 34, 7, height - 34));
  wood(drawing, new Rect(width - 7, 34, 7, height - 34));

  if (state.model) {
    const model = state.model;
    const progress = model.total ? Math.round(model.read / model.total * 100) : 0;
    const savedTime = new Date(model.savedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    drawing.setTextAlignedLeft();
    text(drawing, state.offline ? "Saved " + savedTime : model.label,
      new Rect(12, height - 33, width - 24, 13), small ? 8 : 10, "#efd8b3");
    drawing.setTextAlignedRight();
    const count = model.read + " / " + model.total + " read";
    if (!small) text(drawing, count, new Rect(12, height - 33, width - 24, 13), 10, "#e3c79d");
    text(drawing, progress + "%", new Rect(width - 41, height - 18, 29, 13), 10, "#f4dfb5");
    fill(drawing, new Rect(12, height - 12, width - 63, 4), "#1f291d");
    fill(drawing, new Rect(12, height - 12, (width - 63) * progress / 100, 4), "#b2c18c");
    if (!model.books.length) {
      drawing.setTextAlignedCenter();
      text(drawing, "Your shelf is waiting", new Rect(12, 65, width - 24, 30), small ? 10 : 13, "#efd8b3");
    }
  } else {
    drawing.setTextAlignedCenter();
    text(drawing, state.message, new Rect(15, 57, width - 30, height - 101), small ? 10 : 13, "#f1dfbb");
    text(drawing, state.reconnect ? "Tap to connect" : "Open Bookhouse",
      new Rect(12, height - 28, width - 24, 18), 10, "#efd8b3");
  }
  const widget = new ListWidget();
  widget.setPadding(0, 0, 0, 0);
  widget.backgroundImage = drawing.getImage();
  widget.addSpacer();
  widget.url = state.reconnect
    ? "scriptable:///run?scriptName=" + encodeURIComponent(Script.name())
    : bookhouse.app;
  widget.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  return widget;
}

async function main() {
  let session = storedValue(bookhouse.sessionKey);
  if (!config.runsInWidget) {
    if (session) {
      const menu = new Alert();
      menu.title = "Zoë’s Bookhouse";
      menu.addAction("Preview widget");
      menu.addAction("Sign in again");
      menu.addDestructiveAction("Disconnect widget");
      menu.addCancelAction("Cancel");
      const choice = await menu.presentSheet();
      if (choice < 0) return;
      if (choice === 2) {
        disconnect();
        return;
      }
      if (choice === 1) session = await signIn();
    } else {
      session = await signIn();
    }
    if (!session) return;
  }
  const state = await loadLibrary(session);
  const widget = createWidget(state, config.widgetFamily || "medium");
  Script.setWidget(widget);
  if (!config.runsInWidget) await widget.presentMedium();
}

await main();
Script.complete();
