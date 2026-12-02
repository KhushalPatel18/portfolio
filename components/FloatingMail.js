"use client";
import { Canvas } from "@react-three/fiber";
import { Float, Cylinder, MeshDistortMaterial } from "@react-three/drei";
import { Suspense } from "react";

const FloatingMail = ({ active = true }) => {
    return (
        <Canvas
            dpr={[1, 1.5]}
            frameloop={active ? "always" : "demand"}
            camera={{ position: [0, 0, 5] }}
            gl={{ antialias: true, alpha: true, powerPreference: "default" }}
        >
            <Suspense fallback={null}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[2, 5, 2]} intensity={1} color="#bc13fe" />
                <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                    <Cylinder args={[1, 1, 0.2, 24]} rotation={[1.5, 0, 0]}>
                        <meshStandardMaterial color="#00f3ff" wireframe />
                    </Cylinder>
                    <mesh position={[0, 0, 0.1]}>
                        <boxGeometry args={[1.4, 0.8, 0.1]} />
                        <MeshDistortMaterial color="#bc13fe" speed={2} distort={0.3} />
                    </mesh>
                </Float>
            </Suspense>
        </Canvas>
    );
};

export default FloatingMail;
