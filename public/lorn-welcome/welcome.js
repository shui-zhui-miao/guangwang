// Safari also reports pinch gestures through its own events.
for (const type of ['gesturestart', 'gesturechange']) {
  document.addEventListener(type, event => event.preventDefault(), { passive: false })
}

// Desktop trackpad pinches can arrive as wheel events with Ctrl held.
document.addEventListener('wheel', (event) => {
  if (event.ctrlKey)
    event.preventDefault()
}, { passive: false })

const startButton = document.querySelector('.start-button')

startButton.addEventListener('click', () => {
  if (window.self !== window.top)
    return

  const directBridge = window.jevuStart
  const bridge = typeof directBridge?.postMessage === 'function'
    ? directBridge
    : window.webkit?.messageHandlers?.jevuStart

  if (typeof bridge?.postMessage === 'function')
    bridge.postMessage('start')
})
