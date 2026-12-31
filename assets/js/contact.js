/* ToolkitSmith contact form: opens a pre-filled mailto draft; no server involved. */
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('contact-status');
  var mail = 'support@toolkitsmith.com';

  document.querySelectorAll('[data-contact-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var preset = btn.getAttribute('data-contact-preset');
      var topic = form.elements.topic;
      if (preset === 'bug') topic.value = 'Bug report';
      if (preset === 'tool') topic.value = 'Tool request';
      var toolField = form.elements.tool;
      if (!toolField.value && document.referrer) {
        try {
          var ref = new URL(document.referrer);
          if (ref.hostname === location.hostname) toolField.value = ref.pathname;
        } catch (_) {}
      }
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      form.elements.message.focus();
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var topic = data.get('topic') || 'ToolkitSmith contact';
    var subject = '[ToolkitSmith] ' + topic;
    var body = [
      'Name: ' + (data.get('name') || ''),
      'Email: ' + (data.get('email') || ''),
      'Topic: ' + topic,
      'Tool / URL: ' + (data.get('tool') || ''),
      '',
      data.get('message') || ''
    ].join('\n');
    if (status) status.textContent = 'Opening your email app…';
    window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
