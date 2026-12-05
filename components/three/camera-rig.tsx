"use client";

import { useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import { MathUtils, type PerspectiveCamera, Vector3 } from "three";
import { cameraAt } from "./stages";

const UP = new Vector3(0, 1, 0);

/**
 * Scroll-linked camera. Reads hero scroll progress, interpolates between
 * keyframes, adds a little pointer parallax, and damps toward the target.
 *
 * To leave room for the headline, the camera (position and target) slides
 * sideways by a fraction of the visible width. This keeps drei <Html> screens
 * aligned, which a projection offset (setViewOffset) would break.
 */
export function CameraRig({ progress }: { progress: MotionValue<number> }) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const aspect = size.width / size.height;
  // Narrower viewports pull the camera back so the scene fits beside the copy.
  const distance = Math.min(1.4, Math.max(1, 1.65 / aspect));
  // Fraction of the frame width the scene is pushed to the right.
  const shift = aspect > 1.2 ? 0.2 : 0.12;

  const pos = useRef<[number, number, number]>([0, 0, 0]);
  const look = useRef<[number, number, number]>([0, 0, 0]);
  const v = useRef({
    pos: new Vector3(),
    look: new Vector3(),
    dir: new Vector3(),
    right: new Vector3(),
    smoothLook: new Vector3(0, 0.9, 0),
  });

  useFrame((state, delta) => {
    const { pos: p, look: l, dir, right, smoothLook } = v.current;
    cameraAt(progress.get(), pos.current, look.current);

    l.set(...look.current);
    p.set(...pos.current).sub(l).multiplyScalar(distance).add(l);

    // Slide camera + target left so the scene sits right of centre
    dir.subVectors(l, p);
    const dist = dir.length();
    right.crossVectors(dir, UP).normalize();
    const visibleWidth = 2 * dist * Math.tan(MathUtils.degToRad(camera.fov / 2)) * aspect;
    right.multiplyScalar(-shift * visibleWidth);
    p.add(right);
    l.add(right);

    // Pointer parallax
    p.x += state.pointer.x * 0.22;
    p.y += state.pointer.y * 0.12;

    const d = Math.min(delta, 0.05);
    camera.position.x = MathUtils.damp(camera.position.x, p.x, 3, d);
    camera.position.y = MathUtils.damp(camera.position.y, p.y, 3, d);
    camera.position.z = MathUtils.damp(camera.position.z, p.z, 3, d);
    smoothLook.x = MathUtils.damp(smoothLook.x, l.x, 3, d);
    smoothLook.y = MathUtils.damp(smoothLook.y, l.y, 3, d);
    smoothLook.z = MathUtils.damp(smoothLook.z, l.z, 3, d);
    camera.lookAt(smoothLook);
  });

  return null;
}
