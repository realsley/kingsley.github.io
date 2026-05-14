const mailButton = document.querySelector('.button-secondary');
if (mailButton) {
  mailButton.addEventListener('click', (event) => {
    const email = 'votre.email@example.com';
    const subject = encodeURIComponent('Demande de collaboration');
    const body = encodeURIComponent('Bonjour,\n\nJe souhaite en savoir plus sur vos services.\n\nCordialement,\n');
    mailButton.href = `mailto:${email}?subject=${subject}&body=${body}`;
  });
}
