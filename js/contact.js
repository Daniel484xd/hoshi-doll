// Actualiza el link de WhatsApp del buzón de preguntas según lo que la persona escriba
function initContactBox() {
  const textarea = document.getElementById('contactMsg');
  const link = document.getElementById('contactWaLink');
  if (!textarea || !link) return;
  const update = () => {
    link.href = 'https://wa.me/527225264889?text=' + encodeURIComponent(textarea.value);
  };
  textarea.addEventListener('input', update);
  update();
}
