import {
  Component, ElementRef, input, viewChild,
  AfterViewInit, OnDestroy
} from '@angular/core';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

@Component({
  selector: 'app-food3d-viewer',
  imports: [],
  templateUrl: './food3d-viewer.html',
  styleUrl: './food3d-viewer.css',
})
export class Food3dViewer implements AfterViewInit, OnDestroy {
  imageUrl = input.required<string>();
  container = viewChild.required<ElementRef<HTMLDivElement>>('canvasContainer');

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private controls!: OrbitControls;
  private animationId = 0;

  ngAfterViewInit() {
    this.initScene();
  }

  private initScene() {
    const el = this.container().nativeElement;
    const width = el.clientWidth;
    const height = el.clientHeight || 400;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf5f5f5);

    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 2.2, 3.2);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(width, height);
    el.appendChild(this.renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(ambient);
    const directional = new THREE.DirectionalLight(0xffffff, 0.9);
    directional.position.set(3, 5, 2);
    this.scene.add(directional);

    const loader = new THREE.TextureLoader();
    loader.load(this.imageUrl(), (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;

      const plateGeometry = new THREE.CylinderGeometry(1.5, 1.5, 0.15, 64);
      const materials = [
        new THREE.MeshStandardMaterial({ color: 0xffffff }),
        new THREE.MeshStandardMaterial({ map: texture }),
        new THREE.MeshStandardMaterial({ color: 0xe0e0e0 })
      ];

      const plate = new THREE.Mesh(plateGeometry, materials);
      this.scene.add(plate);
    });

    const shadowGeo = new THREE.CircleGeometry(1.8, 64);
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0xdddddd, transparent: true, opacity: 0.4 });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -0.15;
    this.scene.add(shadowMesh);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.minDistance = 2;
    this.controls.maxDistance = 5;
    this.controls.maxPolarAngle = Math.PI / 2.1;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 2.5;

    this.animate();
    window.addEventListener('resize', this.onResize);
  }

  private onResize = () => {
    const el = this.container().nativeElement;
    const width = el.clientWidth;
    const height = el.clientHeight || 400;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private animate = () => {
    this.animationId = requestAnimationFrame(this.animate);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  ngOnDestroy() {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.onResize);
    this.controls?.dispose();
    this.renderer?.dispose();
  }
}
