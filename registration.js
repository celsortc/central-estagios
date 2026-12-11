const candidateDialog = document.querySelector('#candidate-dialog');
const candidateForm = document.querySelector('#candidate-form');
const registrationFeedback = document.querySelector('#registration-feedback');
const birthField = document.querySelector('#candidate-birth');
const deliveredField = document.querySelector('#candidate-delivered');
const currentDate = new Date();
const today = [currentDate.getFullYear(), String(currentDate.getMonth() + 1).padStart(2, '0'),
  String(currentDate.getDate()).padStart(2, '0')].join('-');
birthField.max = today;
deliveredField.max = today;
deliveredField.defaultValue = today;

document.querySelector('#new-candidate').addEventListener('click', () => {
  candidateDialog.showModal();
});
document.querySelector('#close-registration').addEventListener('click', () => {
  candidateDialog.close();
});
candidateForm.addEventListener('input', () => {
  for (const field of candidateForm.querySelectorAll('input')) {
    field.setCustomValidity('');
  }
  registrationFeedback.textContent = '';
});
candidateForm.addEventListener('submit', event => {
  event.preventDefault();
  for (const field of candidateForm.querySelectorAll('input')) {
    field.setCustomValidity(field.value.trim() ? '' : 'Preencha este campo.');
  }
  if (birthField.value > deliveredField.value) {
    birthField.setCustomValidity('O nascimento deve ser anterior ou igual à entrega da ficha.');
  }
  if (!candidateForm.reportValidity()) return;
  const name = candidateForm.elements.namedItem('name').value.trim();
  registrationFeedback.textContent = `Dados básicos conferidos para ${name}. Nenhum cadastro foi salvo.`;
});
