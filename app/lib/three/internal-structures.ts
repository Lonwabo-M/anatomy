import * as THREE from "three";

export type InternalStructure = {
  type: "sphere" | "cylinder" | "cone" | "torus";
  position: [number, number, number];
  rotation: [number, number, number];
  radius: number;
  height: number;
  color: string;
  name: string;
  description: string;
};

/**
 * Builds Three.js primitive meshes from AI-generated structure data.
 * The returned group is hidden by default — the viewer shows it when the
 * cross-section clipping plane is activated.
 */
export function buildInternalStructures(structures: InternalStructure[]): THREE.Group {
  const group = new THREE.Group();
  group.name = "internal-structures";
  group.visible = false;

  for (const s of structures) {
    let geometry: THREE.BufferGeometry;

    switch (s.type) {
      case "sphere":
        geometry = new THREE.SphereGeometry(s.radius, 32, 16);
        break;
      case "cylinder":
        geometry = new THREE.CylinderGeometry(s.radius, s.radius, s.height, 32);
        break;
      case "cone":
        geometry = new THREE.ConeGeometry(s.radius, s.height, 32);
        break;
      case "torus":
        geometry = new THREE.TorusGeometry(s.radius, s.height, 16, 48);
        break;
      default:
        continue;
    }

    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color(s.color),
      roughness: 0.52,
      metalness: 0,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
      depthWrite: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(s.position[0], s.position[1], s.position[2]);
    mesh.rotation.set(s.rotation[0], s.rotation[1], s.rotation[2]);
    mesh.name = s.name;
    mesh.frustumCulled = false;

    group.add(mesh);
  }

  return group;
}

/** Collects all materials from an internal-structures group (for clipping). */
export function collectStructureMaterials(group: THREE.Group): THREE.Material[] {
  const materials: THREE.Material[] = [];
  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      const mat = Array.isArray(child.material) ? child.material : [child.material];
      mat.forEach((m) => !materials.includes(m) && materials.push(m));
    }
  });
  return materials;
}
