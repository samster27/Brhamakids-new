// src/core/time.js
import * as THREE from 'three'

export default class Time {
  constructor() {
    this.clock = new THREE.Clock()
    this.elapsed = 0
    this.delta = 0
    this.listeners = []

    this.tick = this.tick.bind(this)
    this.tick()
  }

  onTick(cb) {
    this.listeners.push(cb)
  }

  tick() {
    this.delta = this.clock.getDelta()
    this.elapsed = this.clock.elapsedTime
    this.listeners.forEach(cb => cb(this))
    requestAnimationFrame(this.tick)
  }
}