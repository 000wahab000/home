window.openManual = (function () {
    var layer, stage, pages, prev, next, wide, i = 1, busy = false, onCloseCb, built = false;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)');

    function el(tag, cls, text, kids) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        (kids || []).forEach(function (k) { n.appendChild(k); });
        return n;
    }
    function all(sel, root) { return Array.prototype.slice.call((root || document.getElementById('resume-sheet')).querySelectorAll(sel)); }
    function sectionEl(title) {
        return all('section').filter(function (s) { return s.querySelector('h2').textContent.trim() === title; })[0];
    }
    function bullets(src) {
        return el('ul', '', '', all('li', src).map(function (li) { return el('li', '', li.textContent); }));
    }
    function entry(e) {
        var b = all('.rs-row b', e), sub = all('.rs-sub i', e);
        var box = el('div', '', '', [
            el('h3', '', b[0].textContent + (b[1] ? ' (' + b[1].textContent + ')' : '')),
            el('p', 'mn-sub', sub.map(function (s) { return s.textContent; }).join(', '))
        ]);
        if (e.querySelector('ul')) box.appendChild(bullets(e));
        return box;
    }
    function tip(text) { return el('div', 'mn-tip', '', [el('b', '', 'TIP'), el('span', '', text)]); }
    function page(n, title, kids) {
        var p = el('div', 'mn-page');
        var inner = el('div', 'mn-in');
        if (title) inner.appendChild(el('h2', '', title));
        inner.appendChild(el('div', 'mn-body', '', kids));
        p.appendChild(inner);
        p.appendChild(el('div', 'mn-foot', String(n)));
        return p;
    }

    function build() {
        var sheet = document.getElementById('resume-sheet');
        var q = function (s) { return sheet.querySelector(s); };
        var list = [el('div', 'mn-page mn-blank')];
        var toc = [];
        function sec(title, kids) { toc.push([title, list.length]); list.push(page(list.length, title, kids)); }

        // cover (index 1), toc (index 2)
        list.push(el('div', 'mn-page mn-cover', '', [el('div', 'mn-in', '', [
            el('div', 'mn-emblem'),
            el('h1', '', 'FIELD MANUAL'),
            el('h2', '', q('.rs-name').textContent),
            el('p', '', q('.rs-tagline').textContent)
        ])]));
        var tocPage = el('div', 'mn-page');
        list.push(tocPage);

        sec('1.0 Getting Started', all('.rs-entry', sectionEl('Education')).map(entry).concat([
            tip('This site has three layers. Resume: the one-page sheet. Field Manual: this booklet. Interactive: the full site, reached with the Enter button.')
        ]));
        sec('2.0 Service Record', all('.rs-entry', sectionEl('Experience')).map(entry));
        var projs = all('[data-project]'), pn = 0;
        for (var k = 0; k < projs.length; k += 2) {
            sec(k ? '3.0 Equipment (cont.)' : '3.0 Equipment', projs.slice(k, k + 2).map(function (p) {
                pn++;
                return el('div', 'mn-spec', '', [
                    el('h3', '', '3.' + pn + ' ' + p.querySelector('b').textContent),
                    el('div', 'mn-load', 'Loadout: ' + p.querySelector('i').textContent),
                    bullets(p)
                ]);
            }).concat(k ? [] : [tip('Read the Loadout line first. It lists the tools each project was built with.')]));
        }
        sec('4.0 Field Stats', all('.rs-bullets li').map(function (li) { return el('p', '', li.textContent); }));
        sec('5.0 Skills Matrix', [el('table', 'mn-matrix', '', all('[data-skill]').map(function (s) {
            return el('tr', '', '', [el('th', '', s.querySelector('b').textContent.replace(':', '')), el('td', '', s.querySelector('span').textContent)]);
        }))]);
        sec('6.0 Contact / Credits', all('.rs-contact').map(function (c) { return c.cloneNode(true); }).concat([
            el('p', '', 'Format inspired by classic PC game manuals.')
        ]));

        // fill the toc now that page numbers are known
        tocPage.className = page(2, '', []).className;
        var t = page(2, 'Contents', [el('ul', 'mn-toc', '', toc.map(function (s) {
            var li = el('li', '', '', [el('span', '', s[0]), el('span', '', String(s[1]))]);
            li.onclick = function () { goTo(s[1]); };
            return li;
        }))]);
        while (t.firstChild) tocPage.appendChild(t.firstChild);

        if (list.length % 2) list.push(el('div', 'mn-page mn-blank'));
        return list;
    }

    function step() { return wide.matches ? 2 : 1; }
    function snap() {
        if (wide.matches) i -= i % 2;
        else if (i < 1) i = 1;
        i = Math.max(wide.matches ? 0 : 1, Math.min(i, pages.length - step()));
    }
    function render() {
        snap();
        pages.forEach(function (p, n) { p.style.display = n >= i && n < i + step() && !(wide.matches && p.classList.contains('mn-blank')) ? '' : 'none'; });
        stage.style.display = 'flex';
        prev.disabled = i <= (wide.matches ? 0 : 1);
        next.disabled = i + step() >= pages.length;
    }
    function anim(node, origin, from, to) {
        node.style.transformOrigin = origin;
        var f = reduce.matches ? [{ opacity: from ? 0 : 1 }, { opacity: from ? 1 : 0 }]
            : [{ transform: 'rotateY(' + from + 'deg)' }, { transform: 'rotateY(' + to + 'deg)' }];
        return node.animate(f, { duration: reduce.matches ? 200 : 225, easing: 'ease-in-out' }).finished;
    }
    // Flip: turning page rotates away (0 -> +-90deg), swap, then the new page rotates in (+-90deg -> 0)
    function goTo(n) {
        if (busy) return;
        var old = i, d = n > i ? 1 : -1;
        if (n === i) return;
        var s = step(), w = wide.matches;
        var outPage = pages[w ? (d > 0 ? i + 1 : i) : i];
        var sign = d > 0 ? -1 : 1;
        busy = true;
        anim(outPage, w ? (d > 0 ? 'left' : 'right') : 'center', 0, sign * 90).then(function () {
            i = n; render();
            var inPage = pages[w ? (d > 0 ? i : i + 1) : i];
            return anim(inPage, w ? (d > 0 ? 'right' : 'left') : 'center', -sign * 90, 0);
        }).then(function () { busy = false; }, function () { busy = false; render(); });
    }
    function key(e) {
        if (e.key === 'ArrowRight') go(1);
        else if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === 'Escape') close();
    }
    function go(d) { var n = i + d * step(); if (n >= (wide.matches ? 0 : 1) && n <= pages.length - step()) goTo(n); }
    function close() {
        layer.hidden = true;
        document.removeEventListener('keydown', key);
        history.replaceState(null, '', location.pathname + location.search);
        if (onCloseCb) onCloseCb();
    }

    return function (onClose) {
        onCloseCb = onClose;
        if (!built) {
            layer = document.getElementById('manual-layer');
            wide = matchMedia('(min-width: 900px)');
            pages = build();
            built = true; // only after build() succeeds, so a failure can retry
            stage = el('div', 'mn-stage', '', pages);
            prev = el('button', '', '← Prev');
            next = el('button', '', 'Next →');
            var x = el('button', 'mn-close', '×');
            x.setAttribute('aria-label', 'Close manual');
            prev.type = next.type = x.type = 'button';
            prev.onclick = function () { go(-1); };
            next.onclick = function () { go(1); };
            x.onclick = close;
            layer.append(x, stage, el('div', 'mn-bar', '', [prev, next]));
            wide.addEventListener('change', render);
        }
        i = 1; busy = false;
        layer.hidden = false;
        render();
        document.addEventListener('keydown', key);
        history.replaceState(null, '', '#manual');
    };
})();
