// src/core/lights.js
import * as THREE from 'three'

export default class Lights {
  constructor(scene) {
    this.scene = scene

    // --- Ambient Light (soft global fill) ---
    this.ambientLight = new THREE.AmbientLight(0xfff3e8, 0.68)
    this.scene.add(this.ambientLight)

    // --- Directional Light (main sunlight) ---
    this.sunLight = new THREE.DirectionalLight(0xffe4c7, 1.66)
    this.sunLight.position.set(-7.6, 1.6, 4)

    this.sunLight.castShadow = true
    this.sunLight.shadow.mapSize.set(2048, 2048)
    this.sunLight.shadow.camera.near = 0.5
    this.sunLight.shadow.camera.far = 40
    this.sunLight.shadow.bias = -0.002
    this.sunLight.shadow.normalBias = 0.02
    this.sunLight.shadow.radius = 3

    this.scene.add(this.sunLight)

    // --- Fill Light (soft warm bounce from another side) ---
    this.fillLight = new THREE.DirectionalLight(0xffd6c2, 1.07)
    this.fillLight.position.set(1.6, 6.8, -3)
    this.scene.add(this.fillLight)
  }
}