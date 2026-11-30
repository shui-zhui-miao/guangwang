const loginButton = document.querySelector('.login')
const loginDialog = document.querySelector('#login-info')

loginButton.addEventListener('click', () => {
  loginDialog.showModal()
})

loginButton.hidden = false
