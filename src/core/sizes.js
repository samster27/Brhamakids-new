// src/core/sizes.js
export default class Sizes {
  constructor() {
    this.width = window.innerWidth
    this.height = window.innerHeight
    this.pixelRatio = Math.min(window.devicePixelRatio, 2)

    this.listeners = []

    window.addEventListener('resize', () => {
      this.width = window.innerWidth
      this.height = window.innerHeight
      this.pixelRatio = Math.min(window.devicePixelRatio, 2)
      this.listeners.forEach(cb => cb())
    })
  }

  onResize(cb) {
    this.listeners.push(cb)
  }
}