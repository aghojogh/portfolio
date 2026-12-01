// A tiny bigram language model that runs in the browser.
// It counts which character follows which in the text below.
const corpus = `
machine learning is the study of algorithms that improve with data.
a language model reads text and learns which words and characters tend to follow each other.
large language models use the transformer architecture and the attention mechanism to read long context.
training means adjusting weights to reduce the loss on the next token prediction task.
i am learning pytorch and building small models to understand how they work.
`.toLowerCase().replace(/\s+/g, " ").trim();

const counts = {};
for (let i = 0; i < corpus.length - 1; i++) {
  const a = corpus[i];
  const b = corpus[i + 1];
  counts[a] = counts[a] || {};
  counts[a][b] = (counts[a][b] || 0) + 1;
}

const promptEl = document.getElementById("prompt");
const listEl = document.getElementById("predictions");
const outputEl = document.getElementById("output");
const generateBtn = document.getElementById("generate");

function nextChars(ch) {
  const row = counts[ch];
  if (!row) return [];
  const total = Object.values(row).reduce((s, n) => s + n, 0);
  return Object.entries(row)
    .map(([c, n]) => ({ c, p: n / total }))
    .sort((x, y) => y.p - x.p);
}

function show(ch) {
  listEl.replaceChildren();
  const top = nextChars(ch).slice(0, 5);
  if (top.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No prediction. This character is not in the training text.";
    listEl.append(li);
    return;
  }
  for (const { c, p } of top) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", `Add "${c === " " ? "space" : c}", ${Math.round(p * 100)} percent`);

    const label = document.createElement("span");
    label.textContent = c === " " ? "␣" : c;
    const bar = document.createElement("span");
    bar.className = "bar";
    bar.style.width = `${Math.max(p * 100, 1)}%`;
    const pct = document.createElement("span");
    pct.className = "pct";
    pct.textContent = `${Math.round(p * 100)}%`;

    btn.append(label, bar, pct);
    btn.addEventListener("click", () => {
      promptEl.value += c;
      update();
      promptEl.focus();
    });
    li.append(btn);
    listEl.append(li);
  }
}

function update() {
  const text = promptEl.value.toLowerCase();
  show(text[text.length - 1]);
}

function sample(ch) {
  const options = nextChars(ch);
  if (options.length === 0) return " ";
  let r = Math.random();
  for (const { c, p } of options) {
    r -= p;
    if (r <= 0) return c;
  }
  return options[0].c;
}

generateBtn.addEventListener("click", () => {
  let text = promptEl.value.toLowerCase() || "m";
  for (let i = 0; i < 80; i++) text += sample(text[text.length - 1]);
  outputEl.textContent = text;
});

promptEl.addEventListener("input", update);
update();
