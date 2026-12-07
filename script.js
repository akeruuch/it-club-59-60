const button = document.querySelector('#plan-button');
const plan = document.querySelector('#plan');

button.addEventListener('click', function () {
  plan.hidden = !plan.hidden;
  button.textContent = plan.hidden ? 'Посмотреть план' : 'Скрыть план';
  button.setAttribute('aria-expanded', String(!plan.hidden));
});
