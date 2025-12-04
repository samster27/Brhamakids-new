// src/world/character.js
import * as THREE from 'three'

export default class Character {
    constructor(scene, loader) {
        this.scene = scene
        this.loader = loader
        this.model = null

        this.loadModel()
    }

    loadModel() {
        this.loader.loadGLB('/models/boy.glb', (gltf) => {
            console.log("GLB load callback triggered, gltf:", gltf)
            this.model = gltf.scene

            // Enable shadows for all meshes in the model
            this.model.traverse((obj) => {
                if (obj.isMesh) {
                    obj.castShadow = true
                    obj.receiveShadow = true
                }
            })

            // TEMP POSITION — adjust after loading
            this.model.position.set(0, 0, 0)
            this.model.scale.set(2, 2, 2)

            console.log("Character model added to scene:", this.model)

            this.scene.add(this.model)
        })
    }
}