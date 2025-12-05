import * as three from "three";
const canvas = document.getElementById("canvas")!;
const scene = new three.Scene();

const geometry = new three.BoxGeometry(1, 1, 1);
const material = new three.MeshBasicMaterial({ color: "blue" });
const cube = new three.Mesh(geometry, material);
scene.add(cube);

// renderer

const container = {
  width: window.innerWidth,
  hight: window.innerHeight,
};
const renderer = new three.WebGLRenderer();
renderer.setSize(container.width, container.hight);

canvas.appendChild(renderer.domElement);

// camera
const camera = new three.PerspectiveCamera(
  75,
  container.width / container.hight
);
camera.position.z = 3;
scene.add(camera);

function animate() {
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}
