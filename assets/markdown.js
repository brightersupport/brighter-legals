// assets/markdown.js
(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isSafeUrl(url) {
    return /^(https?:\/\/|mailto:|\.\/|\/)/i.test(String(url || '').trim());
  }

  function formatInline(rawText) {
    var escaped = escapeHtml(rawText);

    // Links: [label](url)
    escaped = escaped.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_m, label, url) {
      var cleanUrl = url.replace(/&amp;/g, '&').trim();
      if (!isSafeUrl(cleanUrl)) return label;
      var external = /^https?:\/\//i.test(cleanUrl);
      var targetAttr = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + escapeHtml(cleanUrl) + '"' + targetAttr + '>' + label + '</a>';
    });

    // Inline code: `code`
    escaped = escaped.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Bold: **text**
    escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    // Italic: *text*
    escaped = escaped.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    return escaped;
  }

  window.renderBrighterMarkdown = function (markdownText) {
    if (!markdownText) return '<p>No content available.</p>';

    var unescaped = String(markdownText)
      .replace(/\\r\\n/g, '\n')
      .replace(/\\n/g, '\n')
      .replace(/\\r/g, '\n')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n');

    var lines = unescaped.split('\n');
    var html = [];
    var listType = null; // 'ul' | 'ol' | null

    function closeList() {
      if (listType) {
        html.push('</' + listType + '>');
        listType = null;
      }
    }

    for (var i = 0; i < lines.length; i++) {
      var trimmed = lines[i].trim();

      if (!trimmed) {
        closeList();
        continue;
      }

      if (/^---+$/.test(trimmed)) {
        closeList();
        html.push('<hr />');
        continue;
      }

      if (trimmed.indexOf('# ') === 0) {
        closeList();
        html.push('<h1>' + formatInline(trimmed.slice(2)) + '</h1>');
        continue;
      }

      if (trimmed.indexOf('## ') === 0) {
        closeList();
        html.push('<h2>' + formatInline(trimmed.slice(3)) + '</h2>');
        continue;
      }

      if (trimmed.indexOf('### ') === 0) {
        closeList();
        html.push('<h3>' + formatInline(trimmed.slice(4)) + '</h3>');
        continue;
      }

      if (trimmed.indexOf('> ') === 0) {
        closeList();
        html.push('<blockquote>' + formatInline(trimmed.slice(2)) + '</blockquote>');
        continue;
      }

      if (/^(\*|-|•)\s+/.test(trimmed)) {
        if (listType !== 'ul') {
          closeList();
          listType = 'ul';
          html.push('<ul>');
        }
        html.push('<li>' + formatInline(trimmed.replace(/^(\*|-|•)\s+/, '')) + '</li>');
        continue;
      }

      if (/^\d+\.\s+/.test(trimmed)) {
        if (listType !== 'ol') {
          closeList();
          listType = 'ol';
          html.push('<ol>');
        }
        html.push('<li>' + formatInline(trimmed.replace(/^\d+\.\s+/, '')) + '</li>');
        continue;
      }

      closeList();
      html.push('<p>' + formatInline(trimmed) + '</p>');
    }

    closeList();
    return html.join('\n');
  };
})();
