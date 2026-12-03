function showMessage(event){
  event.preventDefault();
  const message = document.getElementById('form-message');
  message.textContent = 'Thanks! Your message is ready — this demo form does not use a database.';
  event.target.reset();
}