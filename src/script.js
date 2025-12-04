// src/script.js
import './style.css'
import * as THREE from 'three'

import GUI from 'lil-gui';

import Sizes from './core/sizes.js'
import Time from './core/time.js'
import scene from './core/scene.js'
import Camera from './core/camera.js'
import Renderer from './core/renderer.js'
import Lights from './core/lights.js'
import Environment from './world/environment.js'


const canvas = document.querySelector('canvas.webgl')

// Core singletons
const sizes = new Sizes()
const time = new Time()

const camera = new Camera({ canvas, sizes, scene })
const renderer = new Renderer({ canvas, sizes, scene, camera })
const lights = new Lights(scene)
const environment = new Environment(scene)

// Debug GUI
const gui = new GUI();
const dofFolder = gui.addFolder('Depth of Field');

// Access BokehPass from renderer
const bokeh = renderer.bokehPass;

dofFolder.add(bokeh.materialBokeh.uniforms['focus'], 'value', 0.1, 100).name('Focus Distance');
dofFolder.add(bokeh.materialBokeh.uniforms['aperture'], 'value', 0.00001, 0.01).name('Aperture');
dofFolder.add(bokeh.materialBokeh.uniforms['maxblur'], 'value', 0.0, 2.0).name('Max Blur');

dofFolder.open();

// --- LIGHT CONTROLS ---
const lightFolder = gui.addFolder('Lights');

// Sun Light Controls
if (lights.sunLight) {
  const sun = lightFolder.addFolder('Sun Light');
  sun.add(lights.sunLight, 'intensity', 0, 5, 0.01).name('Intensity');
  sun.addColor({ color: lights.sunLight.color.getStyle() }, 'color')
    .name('Color')
    .onChange(v => lights.sunLight.color.setStyle(v));
  sun.add(lights.sunLight.position, 'x', -50, 50, 0.1);
  sun.add(lights.sunLight.position, 'y', -50, 50, 0.1);
  sun.add(lights.sunLight.position, 'z', -50, 50, 0.1);
}

// Fill Light Controls
if (lights.fillLight) {
  const fill = lightFolder.addFolder('Fill Light');
  fill.add(lights.fillLight, 'intensity', 0, 5, 0.01).name('Intensity');
  fill.addColor({ color: lights.fillLight.color.getStyle() }, 'color')
    .name('Color')
    .onChange(v => lights.fillLight.color.setStyle(v));
  fill.add(lights.fillLight.position, 'x', -50, 50, 0.1);
  fill.add(lights.fillLight.position, 'y', -50, 50, 0.1);
  fill.add(lights.fillLight.position, 'z', -50, 50, 0.1);
}

// Ambient Light Controls
if (lights.ambientLight) {
  const amb = lightFolder.addFolder('Ambient Light');
  amb.add(lights.ambientLight, 'intensity', 0, 3, 0.01).name('Intensity');
  amb.addColor({ color: lights.ambientLight.color.getStyle() }, 'color')
    .name('Color')
    .onChange(v => lights.ambientLight.color.setStyle(v));
}

lightFolder.open();

// Handle resize
sizes.onResize(() => {
  camera.resize()
  renderer.resize()
})

// Main loop
time.onTick(() => {
  // TEMP: Log camera every frame
  // console.log(
  //   'Camera Position:',
  //   camera.instance.position,
  //   'Rotation:',
  //   camera.instance.rotation
  // )
  camera.update()
  renderer.update()
})