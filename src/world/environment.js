import * as THREE from 'three'
import Loader from '../core/loader.js'
import Tree from './tree.js'
import Character from './character.js'


export default class Environment {
    constructor(scene) {
        this.scene = scene
        this.loader = new Loader()

        this.loadTerrain()
    }

    loadTree() {
        this.tree = new Tree(this.scene, this.loader)
    }

    loadCharacter() {
        this.character = new Character(this.scene, this.loader)
    }

    async loadTerrain() {
        const gltf = await this.loader.loadGLB('/models/terrain.glb')

        this.terrain = gltf.scene
        this.terrain.scale.set(3, 3, 3)
        this.terrain.position.set(0, -0.8, 0)

        this.terrain.traverse(child => {
            if (child.isMesh) {
                child.castShadow = true
                child.receiveShadow = true
            }
        })

        this.scene.add(this.terrain)
        this.loadTree()
        this.loadCharacter()
    }
}