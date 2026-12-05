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
