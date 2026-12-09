// Читает файл настроек pnAuth как дерево «ключ → описание из комментариев → значение».
// Это не полный YAML: значения остаются текстом, как их написал плагин, поэтому ничего не теряется.
(function (global) {
  const KEY = /^(\s*)([^\s#:\-][^:#]*?|"[^"]*"|'[^']*'):(?:\s+(.*)|\s*)$/;

  function indentOf(line) { return line.length - line.trimStart().length; }
  function isSkippable(line) { const t = line.trim(); return t === '' || t.startsWith('#'); }

  // Конец блока, начатого ключом на строке i с отступом n: первая строка не глубже n, не «- » того же уровня.
  function blockEnd(lines, i, end, n) {
    let j = i + 1, last = i + 1;
    for (; j < end; j++) {
      if (isSkippable(lines[j])) continue;
      const ind = indentOf(lines[j]);
      if (ind > n || (ind === n && lines[j].trimStart().startsWith('- '))) { last = j + 1; continue; }
      break;
    }
    return last;
  }

  function parse(lines, from, to, path, out) {
    let comment = [];
    for (let i = from; i < to; ) {
      const line = lines[i];
      if (line.trim() === '') { comment = []; i++; continue; }
      if (line.trim().startsWith('#')) { comment.push(line.trim().replace(/^#\s?/, '')); i++; continue; }
      const m = KEY.exec(line);
      if (!m) { comment = []; i++; continue; }
      const indent = m[1].length, key = m[2].replace(/^["']|["']$/g, ''), rest = (m[3] || '').trim();
      const end = blockEnd(lines, i, to, indent);
      const node = { key, path: path.concat(key).join('.'), comment, indent, start: i, end, head: rest };
      if (rest === '' && end > i + 1) {
        let k = i + 1; while (k < end && isSkippable(lines[k])) k++;
        if (k < end && lines[k].trimStart().startsWith('- ')) { node.kind = 'list'; }
        else { node.kind = 'section'; node.children = []; parse(lines, i + 1, end, path.concat(key), node.children); }
      } else if (/^[|>]/.test(rest)) { node.kind = 'block'; }
      else { node.kind = 'scalar'; }
      if (node.kind === 'list' || node.kind === 'block') node.body = lines.slice(i + 1, end).join('\n');
      out.push(node);
      comment = []; i = end;
    }
  }

  function leaves(nodes, acc) {
    for (const n of nodes) { if (n.kind === 'section') leaves(n.children, acc); else acc.push(n); }
    return acc;
  }

  global.YamlTree = {
    load(text) {
      const lines = text.replace(/\r\n/g, '\n').split('\n');
      const header = []; for (const l of lines) { if (l.trim().startsWith('#')) header.push(l.trim().replace(/^#\s?/, '')); else break; }
      const root = []; parse(lines, 0, lines.length, [], root);
      return { lines, header, root, leaves: leaves(root, []) };
    },
    /** Собирает файл заново: меняются только те строки, значения которых правили. */
    render(tree, edits) {
      const out = tree.lines.slice();
      const changed = tree.leaves.filter(n => edits.has(n.path)).sort((a, b) => b.start - a.start);
      for (const n of changed) {
        const v = edits.get(n.path), pad = ' '.repeat(n.indent), keyText = tree.lines[n.start].trimStart().split(':')[0];
        let replacement;
        if (n.kind === 'scalar') replacement = [`${pad}${keyText}: ${v}`];
        else replacement = [`${pad}${keyText}:${n.head ? ' ' + n.head : ''}`].concat(v === '' ? [] : v.split('\n'));
        out.splice(n.start, n.end - n.start, ...replacement);
      }
      return out.join('\n');
    },
    value(n) { return n.kind === 'scalar' ? n.head : n.body; }
  };
})(window);
