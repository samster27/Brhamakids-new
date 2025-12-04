// src/core/renderer.js
import * as THREE from 'three'
import {
  EffectComposer
} from 'three/examples/jsm/postprocessing/EffectComposer.js'
import {
  RenderPass
} from 'three/examples/jsm/postprocessing/RenderPass.js'
import {
  BokehPass
} from 'three/examples/jsm/postprocessing/BokehPass.js'

export default class Renderer {
  constructor({ canvas, sizes, scene, camera }) {
    this.sizes = sizes
    this.scene = scene
    this.camera = camera

    this.instance = new THREE.WebGLRenderer({
      canvas,
      antialias: true
    })

    this.instance.outputColorSpace = THREE.SRGBColorSpace
    this.instance.shadowMap.enabled = true
    this.instance.shadowMap.type = THREE.PCFSoftShadowMap

    this.instance.toneMapping = THREE.ACESFilmicToneMapping
    this.instance.toneMappingExposure = 0.8

    this.instance.setSize(this.sizes.width, this.sizes.height)
    this.instance.setPixelRatio(this.sizes.pixelRatio)

    this.setComposer(scene, camera)
  }

  resize() {
    this.instance.setSize(this.sizes.width, this.sizes.height)
    this.instance.setPixelRatio(this.sizes.pixelRatio)
  }

  setComposer(scene, camera) {
    this.composer = new EffectComposer(this.instance)

    this.renderPass = new RenderPass(scene, camera.instance)
    this.composer.addPass(this.renderPass)

    this.bokehPass = new BokehPass(scene, camera.instance, {
      focus: 2.997,
      aperture: 0.003,
      maxblur: 0.008
    })
    this.composer.addPass(this.bokehPass)
  }

  update() {
    this.composer.render()
  }
}