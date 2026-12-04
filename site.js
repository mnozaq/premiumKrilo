// Собственный JavaScript для сайта premium.Krilo
// Обработка демонстрационной формы обратной связи.

document.addEventListener('DOMContentLoaded', function () {
  // Ищем форму через коллекцию document.forms.
  const contactForm = document.forms['contactForm'];

  if (!contactForm) {
    return;
  }

  contactForm.addEventListener('submit', function (event) {
    // Не даём браузеру перезагрузить страницу при отправке формы.
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('customerName') || '').trim();
    const email = String(formData.get('customerEmail') || '').trim();
    const message = String(formData.get('customerMessage') || '').trim();

    // Проверяем корректность введённых данных.
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2 || !emailIsValid || message.length < 5) {
      Swal.fire({
        icon: 'error',
        title: 'Проверьте данные',
        text: 'Введите имя (не менее 2 символов), корректную почту и сообщение (не менее 5 символов).',
        confirmButtonText: 'Понятно',
        confirmButtonColor: '#414852'
      });
      return;
    }

    // Выводим полученные данные в консоль разработчика (F12).
    console.log('Данные формы обратной связи:');
    for (const [key, value] of formData.entries()) {
      console.log(key + ': ' + value);
    }

    Swal.fire({
      icon: 'success',
      title: 'Сообщение подготовлено!',
      text: 'Спасибо, ' + name + '! Демонстрационная форма успешно обработала ваши данные.',
      confirmButtonText: 'Хорошо',
      confirmButtonColor: '#414852'
    });

    contactForm.reset();
  });
});
