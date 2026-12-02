"use client";
import { Canvas } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Float } from "@react-three/drei";
import { Suspense } from "react";

const Hero3D = ({ active = true }) => {
    return (
        <Canvas
            dpr={1}
            frameloop={active ? "always" : "demand"}
            camera={{ position: [0, 0, 3] }}
            gl={{ antialias: true, alpha: true, powerPreference: "default" }}
        >
            <Suspense fallback={null}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[2, 5, 2]} intensity={1} color="#00f3ff" />
                <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                    <Sphere args={[1, 48, 48]} scale={1.2}>
                        <MeshDistortMaterial
                            color="#220033"
                            attach="material"
                            distort={0.5}
                            speed={2}
                            roughness={0}
                            metalness={0.8}
                        />
                    </Sphere>
                </Float>
            </Suspense>
        </Canvas>
    );
};

export default Hero3D;
