// src/core/camera.js
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export default class Camera {
  constructor({ canvas, sizes, scene }) {
    this.sizes = sizes
    this.scene = scene

    this.instance = new THREE.PerspectiveCamera(
      45,
      sizes.width / sizes.height,
      0.1,
      100
    )
    this.instance.position.set(3.2, 0.8, -0.41)
    this.instance.lookAt(0, 0, 0)
    this.instance.rotation.x = 4.2
    this.scene.add(this.instance)

    this.controls = new OrbitControls(this.instance, canvas)
    this.controls.enableDamping = true
  }

  resize() {
    this.instance.aspect = this.sizes.width / this.sizes.height
    this.instance.updateProjectionMatrix()
  }

  update() {
    this.controls.update()
  }
}