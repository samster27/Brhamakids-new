// src/core/loader.js
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'

export default class Loader {
  constructor() {
    this.gltfLoader = new GLTFLoader()

    this.dracoLoader = new DRACOLoader()
    this.dracoLoader.setDecoderPath('/draco/')
    this.dracoLoader.setDecoderConfig({ type: 'wasm' })
    this.dracoLoader.preload()

    this.gltfLoader.setDRACOLoader(this.dracoLoader)
  }

  loadGLB(path) {
    return new Promise((resolve, reject) => {
      this.gltfLoader.load(path, resolve, undefined, reject)
    })
  }
}