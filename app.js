
// app.js - Wishlist
const STORAGE_KEY = "wishlist_items_v1";
const addForm = document.getElementById('addForm');
const itemInput = document.getElementById('itemInput');
const priceInput = document.getElementById('priceInput');
const itemsList = document.getElementById('itemsList');
const emptyNote = document.getElementById('emptyNote');
const clearAll = document.getElementById('clearAll');
const template = document.getElementById('itemTemplate').content;

let items = [];

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }
function load() { items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }

function render() {
  itemsList.innerHTML = '';
  emptyNote.style.display = items.length ? 'none' : 'block';
  items.forEach((it, idx) => {
    const el = template.cloneNode(true);
    const li = el.querySelector('li');
    const title = el.querySelector('.item-title');
    const meta = el.querySelector('.item-meta');
    const checkbox = el.querySelector('.received-checkbox');
    const delBtn = el.querySelector('.delete');

    title.textContent = it.name;
    meta.textContent = it.price ? 'Цена: ' + it.price : '—';
    checkbox.checked = it.received;
    if (it.received) li.classList.add('received');

    checkbox.addEventListener('change', () => { items[idx].received = checkbox.checked; save(); render(); });
    delBtn.addEventListener('click', () => { items.splice(idx, 1); save(); render(); });
    itemsList.appendChild(li);
  });
}

addForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = itemInput.value.trim();
  const price = priceInput.value.trim();
  if (!name) return;
  items.unshift({ name, price, received:false });
  itemInput.value = priceInput.value = '';
  save(); render();
});

clearAll.addEventListener('click', () => {
  if (confirm('Очистить весь список?')) { items = []; save(); render(); }
});

load();
render();
