const featureButtons = document.querySelectorAll('.feature-controls button')
featureButtons.forEach((selectedButton) => {
  selectedButton.addEventListener('click', () => {
    featureButtons.forEach((button) => {
      const isSelected = button === selectedButton
      button.setAttribute('aria-pressed', String(isSelected))
      document.getElementById(button.getAttribute('aria-controls')).hidden = !isSelected
    })
  })
})

const phone = navigator.userAgentData?.mobile
  || /iPhone|iPod|Android.+Mobile|Windows Phone/i.test(navigator.userAgent)

if (phone)
  document.querySelector('.mobile-entry').hidden = false

const notice = document.querySelector('.store-notice')
const message = document.querySelector('#store-message')

document.querySelectorAll('.store-badge').forEach((button) => {
  button.addEventListener('click', () => {
    const destination = button.dataset.url
    if (destination) {
      location.assign(destination)
      return
    }

    message.textContent = `Vueyo’s ${button.dataset.store} link will appear here when it’s available.`
    notice.showModal()
  })
})
