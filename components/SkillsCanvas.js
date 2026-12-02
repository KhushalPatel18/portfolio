"use client";
import React, { Suspense, useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, TrackballControls } from "@react-three/drei";
import * as THREE from "three";

export const SKILLS_LIST = [
    "React", "Next.js", "Three.js", "Tailwind", "Node.js",
    "GraphQL", "TypeScript", "Python", "Framer Motion", "GSAP",
    "MongoDB", "PostgreSQL", "Git", "Docker", "AWS"
];

const HOVER_COLOR = new THREE.Color('#00f3ff');
const BASE_COLOR = new THREE.Color('#ffffff');

function Word({ children, ...props }) {
    const fontProps = { fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false };
    const ref = useRef();
    const [hovered, setHovered] = useState(false);

    const over = (e) => (e.stopPropagation(), setHovered(true));
    const out = () => setHovered(false);

    useEffect(() => {
        if (hovered) document.body.style.cursor = 'pointer';
        return () => {
            document.body.style.cursor = 'auto';
        };
    }, [hovered]);

    useFrame(({ camera }) => {
        if (!ref.current) return;
        ref.current.quaternion.copy(camera.quaternion);
        if (ref.current.material?.color) {
            ref.current.material.color.lerp(hovered ? HOVER_COLOR : BASE_COLOR, 0.1);
        }
    });

    return (
        <Text ref={ref} onPointerOver={over} onPointerOut={out} onClick={() => console.log('clicked')} {...props} {...fontProps}>
            {children}
        </Text>
    );
}

function Cloud({ radius = 20 }) {
    const words = useMemo(() => {
        const temp = [];
        const spherical = new THREE.Spherical();

        for (let i = 0; i < SKILLS_LIST.length; i++) {
            const phi = Math.acos(-1 + (2 * i) / SKILLS_LIST.length);
            const theta = Math.sqrt(SKILLS_LIST.length * Math.PI) * phi;

            spherical.set(radius, phi, theta);
            temp.push([new THREE.Vector3().setFromSpherical(spherical), SKILLS_LIST[i]]);
        }
        return temp;
    }, [radius]);

    const ref = useRef();
    useFrame((state, delta) => {
        if (!ref.current) return;
        ref.current.rotation.y += delta * 0.05;
        ref.current.rotation.x += delta * 0.02;
    });

    return (
        <group ref={ref}>
            {words.map(([pos, word], index) => (
                <Word key={index} position={pos}>
                    {word}
                </Word>
            ))}
        </group>
    );
}

class CanvasErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

export const SkillsFallback = () => (
    <div className="w-full h-full flex flex-wrap items-center justify-center gap-3 p-6">
        {SKILLS_LIST.map((skill) => (
            <span
                key={skill}
                className="px-4 py-2 rounded-full glass text-brand-white font-orbitron text-sm border border-brand-cyan/30 hover:text-brand-cyan hover:border-brand-cyan transition-colors"
            >
                {skill}
            </span>
        ))}
    </div>
);

const SkillsCanvas = ({ active = true }) => {
    const [contextLost, setContextLost] = useState(false);

    return (
        <CanvasErrorBoundary fallback={<SkillsFallback />}>
            <Canvas
                dpr={[1, 1.5]}
                frameloop={active ? "always" : "demand"}
                camera={{ position: [0, 0, 35], fov: 90 }}
                gl={{ antialias: true, alpha: true, powerPreference: "default" }}
                onCreated={({ gl }) => {
                    const canvas = gl.domElement;
                    canvas.addEventListener("webglcontextlost", (e) => {
                        e.preventDefault();
                        setContextLost(true);
                    });
                    canvas.addEventListener("webglcontextrestored", () => {
                        setContextLost(false);
                    });
                }}
            >
                <Suspense fallback={null}>
                    <fog attach="fog" args={['#050505', 0, 80]} />
                    <Cloud radius={20} />
                    <TrackballControls noZoom />
                </Suspense>
            </Canvas>
            {contextLost && (
                <div className="absolute inset-0 z-10">
                    <SkillsFallback />
                </div>
            )}
        </CanvasErrorBoundary>
    );
};

export default SkillsCanvas;
