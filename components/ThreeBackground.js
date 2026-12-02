"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useState, useRef, useEffect, Suspense } from "react";
import * as random from "maath/random/dist/maath-random.esm";

const StarField = (props) => {
    const ref = useRef();
    const [sphere] = useState(() => random.inSphere(new Float32Array(3000), { radius: 1.2 }));

    useFrame((state, delta) => {
        if (!ref.current) return;
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#00f3ff"
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const ThreeBackground = () => {
    const [tabVisible, setTabVisible] = useState(true);

    useEffect(() => {
        const handleVisibility = () => setTabVisible(!document.hidden);
        document.addEventListener("visibilitychange", handleVisibility);
        return () => document.removeEventListener("visibilitychange", handleVisibility);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] bg-brand-black">
            <Canvas
                dpr={1}
                frameloop={tabVisible ? "always" : "demand"}
                camera={{ position: [0, 0, 1] }}
                gl={{ antialias: false, alpha: true, powerPreference: "default" }}
            >
                <Suspense fallback={null}>
                    <StarField />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default ThreeBackground;
