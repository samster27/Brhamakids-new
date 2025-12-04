// src/world/tree.js
import * as THREE from 'three'

export default class Tree {
  constructor(scene, loader) {
    this.scene = scene
    this.loader = loader

    this.loadModel()
  }

  loadModel() {
    this.loader.loadGLB('/models/tree-new.glb').then((gltf) => {

      this.model = gltf.scene

      this.model.traverse(obj => {
        if (obj.isMesh) {
          obj.castShadow = true
          obj.receiveShadow = true
        }
      })

      // Temporary position
      this.model.position.set(0.4, 0.28, -0.2)
      this.model.scale.set(0.4, 0.4, 0.4)
      this.model.rotation.set(0, 20,0)

      this.scene.add(this.model)
      console.log('Tree loaded:', this.model)
    })
  }
}