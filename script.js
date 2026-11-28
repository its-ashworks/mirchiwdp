(function () {
  /* ---------- Settings you can change ---------- */
  var PHONE = '917484880763';     // WhatsApp number: 91 + 10-digit number, no + and no spaces
  var FREE_DELIVERY_MIN = 500;    // free home delivery from this order amount
  var SHOW_UNCONFIRMED = true;    // true = show a * next to prices still to be confirmed with the owner

  var $ = function (id) { return document.getElementById(id); };
  var inr = function (n) { return '₹' + n.toLocaleString('en-IN'); };
  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---------- 1. Turn the MENU data into a list of things that can be ordered ---------- */
  // items["starters-0-0"] = { name: "Kaju Fry", price: 299 }
  var items = {};
  MENU.forEach(function (cat) {
    cat.groups.forEach(function (group, gi) {
      group.items.forEach(function (dish, di) {
        var base = cat.id + '-' + gi + '-' + di;
        var name = dish[0], price = dish[2], full = dish[3];
        if (typeof price !== 'number') return;          // "MRP" items cannot be ordered here
        if (typeof full === 'number') {                 // half and full plate
          items[base + '-h'] = { name: name + ' (Half)', price: price };
          items[base + '-f'] = { name: name + ' (Full)', price: full };
        } else {
          items[base] = { name: name, price: price };
        }
      });
    });
  });

  /* ---------- 2. What the customer has chosen so far ---------- */
  var qty = {};                 // { "starters-0-0": 2 }
  var activeCat = MENU[0].id;   // which menu section is open
  var filter = 'all';           // 'all', 'veg' or 'nonveg'

  /* ---------- 3. Small helpers that create HTML elements ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function button(text, act, id, label, cls) {
    var b = el('button', cls || '', text);
    b.type = 'button';
    b.dataset.act = act;
    b.dataset.id = id;
    if (label) b.setAttribute('aria-label', label);
    return b;
  }

  function symbol(type) {
    var s = document.createElementNS(SVG_NS, 'svg');
    s.setAttribute('class', 'vsym ' + type);
    s.setAttribute('role', 'img');
    s.setAttribute('aria-label', type === 'veg' ? 'Veg' : 'Non-veg');
    var u = document.createElementNS(SVG_NS, 'use');
    u.setAttribute('href', '#i-' + type);
    s.appendChild(u);
    return s;
  }

  // One price with its Add button and its - 0 + counter
  function buildOpt(id, label, price, name) {
    var o = el('div', 'opt');
    o.dataset.id = id;
    if (label) o.appendChild(el('span', 'olabel', label));
    o.appendChild(el('span', 'price', inr(price)));
    o.appendChild(button('Add', 'add', id, 'Add ' + name + ' to your order', 'btn btn-red btn-sm'));
    var st = el('div', 'stepper');
    st.setAttribute('data-stepper', '');
    st.hidden = true;
    st.appendChild(button('−', 'dec', id, 'Remove one ' + name));
    var out = document.createElement('output');
    out.setAttribute('aria-live', 'polite');
    out.textContent = '0';
    st.appendChild(out);
    st.appendChild(button('+', 'inc', id, 'Add one ' + name));
    o.appendChild(st);
    return o;
  }

  // One row of the menu: symbol + name on the left, price(s) on the right
  function buildRow(dish, base) {
    var name = dish[0], type = dish[1], price = dish[2], full = dish[3], flag = dish[4];
    var row = el('div', 'mrow');

    var nm = el('div', 'mname');
    nm.appendChild(symbol(type));
    nm.appendChild(el('span', 'mtitle', name));
    if (SHOW_UNCONFIRMED && flag === 'check') {
      var star = el('span', 'mcheck', '*');
      star.title = 'Price to be confirmed';
      nm.appendChild(star);
    }
    row.appendChild(nm);

    var opts = el('div', 'mopts');
    if (typeof price !== 'number') {
      opts.appendChild(el('span', 'mrp', String(price)));
    } else if (typeof full === 'number') {
      opts.appendChild(buildOpt(base + '-h', 'Half', price, name + ' (Half)'));
      opts.appendChild(buildOpt(base + '-f', 'Full', full, name + ' (Full)'));
    } else {
      opts.appendChild(buildOpt(base, '', price, name));
    }
    row.appendChild(opts);
    return row;
  }

  /* ---------- 4. Draw the menu ---------- */
  function renderTabs() {
    var nav = $('catTabs');
    nav.textContent = '';
    MENU.forEach(function (cat) {
      var on = cat.id === activeCat;
      var b = el('button', 'chip' + (on ? ' is-on' : ''), cat.name);
      b.type = 'button';
      b.dataset.cat = cat.id;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      nav.appendChild(b);
    });
    var current = nav.querySelector('.is-on');
    if (current) nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }

  function renderMenu() {
    var cat = MENU.filter(function (c) { return c.id === activeCat; })[0];
    var list = $('menuList');
    list.textContent = '';

    var head = el('div', 'cat-head');
    head.appendChild(el('h3', '', cat.name));
    head.appendChild(el('span', 'hi', cat.hindi));
    list.appendChild(head);

    var shown = 0;
    cat.groups.forEach(function (group, gi) {
      var rows = [];
      group.items.forEach(function (dish, di) {
        if (filter !== 'all' && dish[1] !== filter) return;   // veg / non-veg filter
        rows.push(buildRow(dish, cat.id + '-' + gi + '-' + di));
      });
      if (!rows.length) return;
      if (group.title) list.appendChild(el('h4', 'group-label', group.title));
      rows.forEach(function (r) { list.appendChild(r); });
      shown += rows.length;
    });

    if (!shown) {
      var which = filter === 'veg' ? 'veg' : 'non-veg';
      list.appendChild(el('p', 'menu-empty', 'No ' + which + ' dishes in this section. Try another section.'));
    }
    $('menuNote').hidden = !SHOW_UNCONFIRMED;
    refreshOpts();
  }

  // Show "Add" or the - 0 + counter on every visible price
  function refreshOpts() {
    Array.prototype.forEach.call(document.querySelectorAll('.opt'), function (o) {
      var q = qty[o.dataset.id] || 0;
      o.querySelector('[data-act="add"]').hidden = q > 0;
      var st = o.querySelector('[data-stepper]');
      st.hidden = q === 0;
      st.querySelector('output').textContent = q;
    });
  }

  /* ---------- 5. The order panel and the WhatsApp message ---------- */
  function setQty(id, n) {
    n = Math.max(0, Math.min(20, n));
    if (n) { qty[id] = n; } else { delete qty[id]; }
    render();
  }

  function buildLink() {
    var ids = Object.keys(qty);
    var total = ids.reduce(function (s, id) { return s + qty[id] * items[id].price; }, 0);
    var text;
    if (!ids.length) {
      text = 'Hello Mirchi! I would like to place an order.';
    } else {
      var lines = ['Hello Mirchi! I would like to order:', ''];
      ids.forEach(function (id) {
        var it = items[id];
        lines.push(qty[id] + ' x ' + it.name + ' (₹' + it.price + ' each) = ₹' + (qty[id] * it.price));
      });
      lines.push('', 'Total: ₹' + total);
      var nm = $('custName').value.trim();
      var nt = $('custNote').value.trim();
      if (nm) lines.push('', 'Name: ' + nm);
      if (nt) lines.push('Address / notes: ' + nt);
      text = lines.join('\n');
    }
    $('waBtn').href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);
    $('waLabel').textContent = ids.length ? 'Send order on WhatsApp' : 'Chat on WhatsApp';
  }

  function render() {
    var ids = Object.keys(qty);
    var count = 0, total = 0;
    var list = $('cartList');
    list.textContent = '';

    ids.forEach(function (id) {
      var it = items[id], q = qty[id];
      count += q;
      total += q * it.price;

      var row = el('div', 'cart-row');
      var nm = el('div', 'nm', it.name);
      nm.appendChild(el('small', '', inr(it.price) + ' each'));
      var st = el('div', 'stepper');
      st.appendChild(button('−', 'dec', id, 'Remove one ' + it.name));
      var out = document.createElement('output');
      out.textContent = q;
      st.appendChild(out);
      st.appendChild(button('+', 'inc', id, 'Add one ' + it.name));
      row.appendChild(nm);
      row.appendChild(st);
      row.appendChild(el('div', 'amt', inr(q * it.price)));
      list.appendChild(row);
    });

    if (!count) {
      list.appendChild(el('p', 'cart-empty', 'Nothing here yet. Add dishes from the menu above and they will show up here.'));
    }

    // Free home delivery message
    var note = $('deliveryNote');
    if (total === 0) {
      note.textContent = 'Free home delivery on orders of ' + inr(FREE_DELIVERY_MIN) + ' or more.';
      note.className = 'delivery';
    } else if (total < FREE_DELIVERY_MIN) {
      note.textContent = 'Add ' + inr(FREE_DELIVERY_MIN - total) + ' more for free home delivery.';
      note.className = 'delivery';
    } else {
      note.textContent = 'Your order gets free home delivery.';
      note.className = 'delivery ok';
    }

    $('clearBtn').hidden = !count;
    $('totalAmt').textContent = inr(total);
    $('barCount').textContent = count + (count === 1 ? ' item' : ' items');
    $('barTotal').textContent = inr(total);
    $('bar').hidden = !count;
    document.body.classList.toggle('has-bar', count > 0);
    refreshOpts();
    buildLink();
  }

  /* ---------- 6. Listen for clicks ---------- */
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-cat]');
    if (chip) {
      activeCat = chip.dataset.cat;
      renderTabs();
      renderMenu();
      var top = $('menuList').getBoundingClientRect().top;
      if (top < 150) $('menuList').scrollIntoView();   // jump back to the top of the list
      return;
    }

    var pill = e.target.closest('[data-filter]');
    if (pill) {
      filter = pill.dataset.filter;
      Array.prototype.forEach.call(document.querySelectorAll('[data-filter]'), function (p) {
        var on = p.dataset.filter === filter;
        p.classList.toggle('is-on', on);
        p.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderMenu();
      return;
    }

    var b = e.target.closest('[data-act]');
    if (!b) return;
    var id = b.dataset.id, act = b.dataset.act;
    if (act === 'add' || act === 'inc') setQty(id, (qty[id] || 0) + 1);
    else if (act === 'dec') setQty(id, (qty[id] || 0) - 1);
    else if (act === 'clear') { qty = {}; render(); }
  });
  $('custName').addEventListener('input', buildLink);
  $('custNote').addEventListener('input', buildLink);

  /* ---------- 7. Start ---------- */
  renderTabs();
  renderMenu();
  render();
})();