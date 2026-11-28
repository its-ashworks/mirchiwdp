(function () {
  var PHONE = '917484880763';
  var dishes = Array.prototype.slice.call(document.querySelectorAll('.dish')).map(function (el) {
    return { id: el.dataset.id, name: el.dataset.name, price: Number(el.dataset.price), unit: el.dataset.unit, el: el };
  });
  var qty = {};
  var $ = function (id) { return document.getElementById(id); };
  var inr = function (n) { return '₹' + n.toLocaleString('en-IN'); };

  function setQty(id, n) {
    n = Math.max(0, Math.min(20, n));
    if (n) { qty[id] = n; } else { delete qty[id]; }
    render();
  }

  function buildLink() {
    var chosen = dishes.filter(function (d) { return qty[d.id]; });
    var total = chosen.reduce(function (s, d) { return s + qty[d.id] * d.price; }, 0);
    var text;
    if (!chosen.length) {
      text = 'Hello Mirchi! I would like to place an order.';
    } else {
      var lines = ['Hello Mirchi! I would like to order:', ''];
      chosen.forEach(function (d) {
        lines.push(qty[d.id] + ' x ' + d.name + ' (₹' + d.price + ' per ' + d.unit + ') = ₹' + (qty[d.id] * d.price));
      });
      lines.push('', 'Total: ₹' + total);
      var nm = $('custName').value.trim();
      var nt = $('custNote').value.trim();
      if (nm) lines.push('', 'Name: ' + nm);
      if (nt) lines.push('Address / notes: ' + nt);
      text = lines.join('\n');
    }
    $('waBtn').href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);
    $('waLabel').textContent = chosen.length ? 'Send order on WhatsApp' : 'Chat on WhatsApp';
  }

  function render() {
    var count = 0, total = 0;
    var list = $('cartList');
    list.textContent = '';

    dishes.forEach(function (d) {
      var q = qty[d.id] || 0;
      var add = d.el.querySelector('[data-act="add"]');
      var st = d.el.querySelector('[data-stepper]');
      add.hidden = q > 0;
      st.hidden = q === 0;
      st.querySelector('output').textContent = q;
      if (q) {
        count += q; total += q * d.price;
        var row = document.createElement('div');
        row.className = 'cart-row';
        row.innerHTML =
          '<div class="nm"></div>' +
          '<div class="stepper"><button type="button" data-act="dec" data-id="' + d.id + '" aria-label="Remove one ' + d.name + '">−</button>' +
          '<output>' + q + '</output>' +
          '<button type="button" data-act="inc" data-id="' + d.id + '" aria-label="Add one ' + d.name + '">+</button></div>' +
          '<div class="amt">' + inr(q * d.price) + '</div>';
        var nm = row.querySelector('.nm');
        nm.textContent = d.name;
        var sm = document.createElement('small');
        sm.textContent = inr(d.price) + ' per ' + d.unit;
        nm.appendChild(sm);
        list.appendChild(row);
      }
    });

    if (!count) {
      var p = document.createElement('p');
      p.className = 'cart-empty';
      p.textContent = 'Nothing here yet. Add dishes from the menu above and they will show up here.';
      list.appendChild(p);
    }

    $('clearBtn').hidden = !count;
    $('totalAmt').textContent = inr(total);
    $('barCount').textContent = count + (count === 1 ? ' item' : ' items');
    $('barTotal').textContent = inr(total);
    $('bar').hidden = !count;
    document.body.classList.toggle('has-bar', count > 0);
    buildLink();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var id = b.dataset.id, act = b.dataset.act;
    if (act === 'add' || act === 'inc') setQty(id, (qty[id] || 0) + 1);
    else if (act === 'dec') setQty(id, (qty[id] || 0) - 1);
    else if (act === 'clear') { qty = {}; render(); }
  });
  $('custName').addEventListener('input', buildLink);
  $('custNote').addEventListener('input', buildLink);

  render();
})();