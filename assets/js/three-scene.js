/* ============================================
   Real 3D Cyber Objects
   ============================================ */

(function initCyberThreeScenes() {
    const SCENE_TARGETS = '.hero, .unit-header, .ai-header, .assess-header, .about-header, .lab-guide';
    const AMBIENT_STORAGE_KEY = 'ambientPreference';
    const AMBIENT_MAX_PIXEL_LOAD = 8000000;

    document.addEventListener('DOMContentLoaded', () => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ambientPreference = localStorage.getItem(AMBIENT_STORAGE_KEY) || 'on';
        const pixelLoad = (window.devicePixelRatio || 1) * window.innerWidth * window.innerHeight;

        if (
            ambientPreference === 'off'
            || prefersReducedMotion
            || window.innerWidth < 768
            || pixelLoad > AMBIENT_MAX_PIXEL_LOAD
            || document.documentElement.dataset.ambient === 'off'
        ) {
            return;
        }

        if (!window.THREE) {
            return;
        }

        const targets = [...document.querySelectorAll(SCENE_TARGETS)];
        if (!targets.length) {
            return;
        }

        const pointer = { x: 0, y: 0 };
        const scenes = [];
        let frameId = 0;
        let resizeTimeout = 0;

        targets.forEach((target, index) => {
            const sceneInstance = createSceneForTarget(target, index);
            if (sceneInstance) {
                scenes.push(sceneInstance);
            }
        });

        if (!scenes.length) {
            return;
        }

        const handlePointerMove = (event) => {
            pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
            pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
        };

        const resizeAll = () => {
            scenes.forEach((sceneInstance) => resizeScene(sceneInstance));
        };

        const renderAll = (time) => {
            frameId = window.requestAnimationFrame(renderAll);
            scenes.forEach((sceneInstance) => renderScene(sceneInstance, time * 0.001, pointer, prefersReducedMotion));
        };

        resizeAll();

        if (!prefersReducedMotion) {
            window.addEventListener('pointermove', handlePointerMove, { passive: true });
            frameId = window.requestAnimationFrame(renderAll);
        } else {
            scenes.forEach((sceneInstance) => renderScene(sceneInstance, 0, pointer, true));
        }

        window.addEventListener('resize', () => {
            window.clearTimeout(resizeTimeout);
            resizeTimeout = window.setTimeout(resizeAll, 120);
        });

        window.addEventListener('pagehide', () => {
            if (frameId) {
                window.cancelAnimationFrame(frameId);
            }

            scenes.forEach((sceneInstance) => {
                sceneInstance.renderer.dispose();
                sceneInstance.materials.forEach((material) => material.dispose?.());
                sceneInstance.geometries.forEach((geometry) => geometry.dispose?.());
                sceneInstance.textures.forEach((texture) => texture.dispose?.());
            });
        }, { once: true });
    });

    function createSceneForTarget(target, index) {
        if (target.querySelector('.webgl-3d-layer')) {
            return null;
        }

        const layer = document.createElement('div');
        layer.className = 'webgl-3d-layer';
        layer.setAttribute('aria-hidden', 'true');

        const canvas = document.createElement('canvas');
        canvas.className = 'webgl-3d-canvas';
        layer.appendChild(canvas);
        target.prepend(layer);
        target.dataset.hasWebglScene = 'true';

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance'
            });
        } catch (error) {
            layer.remove();
            return null;
        }

        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

        if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
            renderer.outputColorSpace = THREE.SRGBColorSpace;
        } else if ('outputEncoding' in renderer && THREE.sRGBEncoding) {
            renderer.outputEncoding = THREE.sRGBEncoding;
        }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 0.1, 7.4);

        const palette = readPalette();
        const materials = [];
        const geometries = [];
        const textures = [];

        const ambientLight = new THREE.AmbientLight(palette.primary, 1.35);
        const keyLight = new THREE.PointLight(palette.secondary, 1.8, 30, 2);
        keyLight.position.set(2.8, 2.2, 6.4);
        const fillLight = new THREE.PointLight(palette.primary, 1.2, 30, 2);
        fillLight.position.set(-3.6, -1.4, 4.5);
        scene.add(ambientLight, keyLight, fillLight);

        const rig = new THREE.Group();
        rig.rotation.z = index % 2 === 0 ? 0.08 : -0.08;
        scene.add(rig);

        const torusGeometry = new THREE.TorusKnotGeometry(0.92, 0.22, 140, 20);
        const torusMaterial = new THREE.MeshPhysicalMaterial({
            color: palette.secondary,
            emissive: palette.primary,
            emissiveIntensity: 0.28,
            roughness: 0.18,
            metalness: 0.8,
            transmission: 0.12,
            transparent: true,
            opacity: 0.28
        });
        const torusKnot = new THREE.Mesh(torusGeometry, torusMaterial);
        torusKnot.position.set(1.85, 0.35, -0.3);
        torusKnot.rotation.set(0.8, 0.5, 0);
        rig.add(torusKnot);
        geometries.push(torusGeometry);
        materials.push(torusMaterial);

        const torusRingGeometry = new THREE.TorusGeometry(1.55, 0.045, 18, 96);
        const torusRingMaterial = new THREE.MeshBasicMaterial({
            color: palette.primary,
            transparent: true,
            opacity: 0.18
        });
        const ring = new THREE.Mesh(torusRingGeometry, torusRingMaterial);
        ring.position.set(2.15, 0.3, -1.1);
        ring.rotation.set(1.24, 0.4, 0.22);
        rig.add(ring);
        geometries.push(torusRingGeometry);
        materials.push(torusRingMaterial);

        const wireGeometry = new THREE.IcosahedronGeometry(0.92, 1);
        const wireMaterial = new THREE.MeshStandardMaterial({
            color: palette.primary,
            emissive: palette.primary,
            emissiveIntensity: 0.22,
            wireframe: true,
            transparent: true,
            opacity: 0.42
        });
        const wireIcosa = new THREE.Mesh(wireGeometry, wireMaterial);
        wireIcosa.position.set(-2.1, 0.15, 0.4);
        rig.add(wireIcosa);
        geometries.push(wireGeometry);
        materials.push(wireMaterial);

        const coreGeometry = new THREE.OctahedronGeometry(0.52, 0);
        const coreMaterial = new THREE.MeshPhongMaterial({
            color: palette.secondary,
            emissive: palette.primary,
            emissiveIntensity: 0.18,
            shininess: 120,
            transparent: true,
            opacity: 0.78,
            flatShading: true
        });
        const core = new THREE.Mesh(coreGeometry, coreMaterial);
        core.position.set(-1.9, -0.05, 0.95);
        rig.add(core);
        geometries.push(coreGeometry);
        materials.push(coreMaterial);

        const orbitGroup = new THREE.Group();
        orbitGroup.position.set(-0.1, -0.95, -0.35);
        rig.add(orbitGroup);

        const cubeGeometry = new THREE.BoxGeometry(0.26, 0.26, 0.26);
        geometries.push(cubeGeometry);
        for (let i = 0; i < 12; i += 1) {
            const cubeMaterial = new THREE.MeshBasicMaterial({
                color: i % 2 === 0 ? palette.primary : palette.secondary,
                transparent: true,
                opacity: 0.26
            });
            const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
            const angle = (i / 12) * Math.PI * 2;
            const radius = 1.15 + (i % 3) * 0.14;
            cube.position.set(Math.cos(angle) * radius, Math.sin(angle) * 0.48, Math.sin(angle) * radius * 0.3);
            cube.rotation.set(angle, angle * 0.5, 0);
            orbitGroup.add(cube);
            materials.push(cubeMaterial);
        }

        const particleGeometry = new THREE.BufferGeometry();
        const particleCount = 48;
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i += 1) {
            const stride = i * 3;
            positions[stride] = (Math.random() - 0.5) * 6.4;
            positions[stride + 1] = (Math.random() - 0.5) * 3.6;
            positions[stride + 2] = (Math.random() - 0.5) * 3.2;
        }

        particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleMaterial = new THREE.PointsMaterial({
            color: palette.primary,
            size: 0.045,
            transparent: true,
            opacity: 0.64
        });
        const particles = new THREE.Points(particleGeometry, particleMaterial);
        rig.add(particles);
        geometries.push(particleGeometry);
        materials.push(particleMaterial);

        const helixPoints = [];
        for (let i = 0; i <= 96; i += 1) {
            const angle = i * 0.22;
            helixPoints.push(new THREE.Vector3(
                Math.cos(angle) * 0.86,
                -1.2 + i * 0.032,
                Math.sin(angle) * 0.26
            ));
        }
        const helixGeometry = new THREE.BufferGeometry().setFromPoints(helixPoints);
        const helixMaterial = new THREE.LineBasicMaterial({
            color: palette.secondary,
            transparent: true,
            opacity: 0.32
        });
        const helix = new THREE.Line(helixGeometry, helixMaterial);
        helix.position.set(0.15, -1.55, 0.1);
        helix.rotation.z = 0.26;
        rig.add(helix);
        geometries.push(helixGeometry);
        materials.push(helixMaterial);

        const panelGeometry = new THREE.PlaneGeometry(2.18, 1.24);
        geometries.push(panelGeometry);

        const panelStates = [
            buildCipherPanelState('DECRYPTION TRACE', getSceneFeed(index, 0), palette),
            buildCipherPanelState('KEYSPACE MAP', getSceneFeed(index, 1), palette)
        ];

        const planeA = new THREE.Mesh(panelGeometry, new THREE.MeshBasicMaterial({
            map: panelStates[0].texture,
            transparent: true,
            opacity: 0.72,
            depthWrite: false,
            side: THREE.DoubleSide
        }));
        planeA.position.set(1.25, -0.78, -0.65);
        planeA.rotation.set(-0.28, -0.46, -0.1);
        rig.add(planeA);

        const planeB = new THREE.Mesh(panelGeometry, new THREE.MeshBasicMaterial({
            map: panelStates[1].texture,
            transparent: true,
            opacity: 0.58,
            depthWrite: false,
            side: THREE.DoubleSide
        }));
        planeB.position.set(-1.48, 0.9, -0.9);
        planeB.rotation.set(0.16, 0.42, 0.08);
        rig.add(planeB);

        panelStates.forEach((state) => {
            textures.push(state.texture);
        });
        materials.push(planeA.material, planeB.material);

        return {
            target,
            renderer,
            scene,
            camera,
            rig,
            torusKnot,
            ring,
            wireIcosa,
            core,
            orbitGroup,
            particles,
            helix,
            panelPlanes: [planeA, planeB],
            panelStates,
            materials,
            geometries,
            textures
        };
    }

    function readPalette() {
        const styles = getComputedStyle(document.documentElement);
        return {
            primary: styles.getPropertyValue('--primary-color').trim() || '#7dff8d',
            secondary: styles.getPropertyValue('--secondary-color').trim() || '#42f5d7'
        };
    }

    function resizeScene(sceneInstance) {
        const rect = sceneInstance.target.getBoundingClientRect();
        const width = Math.max(sceneInstance.target.clientWidth || rect.width, 240);
        const height = Math.max(sceneInstance.target.clientHeight || rect.height, 240);

        sceneInstance.renderer.setSize(width, height, false);
        sceneInstance.camera.aspect = width / height;
        sceneInstance.camera.updateProjectionMatrix();
    }

    function renderScene(sceneInstance, time, pointer, isStatic) {
        const pointerX = pointer.x * 0.18;
        const pointerY = pointer.y * 0.12;
        const motionTime = isStatic ? 0 : time;

        sceneInstance.rig.rotation.y += (pointerX - sceneInstance.rig.rotation.y) * 0.04;
        sceneInstance.rig.rotation.x += ((-pointerY) - sceneInstance.rig.rotation.x) * 0.04;

        sceneInstance.torusKnot.rotation.x = 0.8 + motionTime * 0.25;
        sceneInstance.torusKnot.rotation.y = 0.5 + motionTime * 0.38;
        sceneInstance.torusKnot.position.y = 0.35 + Math.sin(motionTime * 1.2) * 0.08;

        sceneInstance.ring.rotation.z = 0.22 + motionTime * 0.18;
        sceneInstance.ring.rotation.y = 0.4 + Math.cos(motionTime * 0.7) * 0.06;

        sceneInstance.wireIcosa.rotation.y = motionTime * 0.28;
        sceneInstance.wireIcosa.rotation.x = motionTime * 0.2;

        sceneInstance.core.rotation.x = motionTime * 0.72;
        sceneInstance.core.rotation.y = motionTime * 0.9;
        sceneInstance.core.position.y = -0.05 + Math.sin(motionTime * 1.8) * 0.09;

        sceneInstance.orbitGroup.rotation.y = motionTime * 0.36;
        sceneInstance.orbitGroup.rotation.x = 0.32 + Math.sin(motionTime * 0.8) * 0.08;

        sceneInstance.particles.rotation.y = motionTime * 0.05;
        sceneInstance.particles.rotation.x = motionTime * 0.03;
        sceneInstance.helix.rotation.y = -0.25 + motionTime * 0.4;
        sceneInstance.helix.rotation.x = 0.12 + Math.cos(motionTime * 0.8) * 0.08;

        sceneInstance.panelPlanes[0].position.y = -0.78 + Math.sin(motionTime * 0.82) * 0.08;
        sceneInstance.panelPlanes[0].rotation.y = -0.46 + Math.sin(motionTime * 0.5) * 0.06;
        sceneInstance.panelPlanes[1].position.y = 0.9 + Math.cos(motionTime * 0.92) * 0.08;
        sceneInstance.panelPlanes[1].rotation.y = 0.42 + Math.cos(motionTime * 0.58) * 0.05;

        sceneInstance.panelStates.forEach((panelState, index) => {
            drawCipherPanel(panelState, motionTime + index * 0.6);
        });

        sceneInstance.renderer.render(sceneInstance.scene, sceneInstance.camera);
    }

    function getSceneFeed(sceneIndex, offset) {
        const feeds = [
            ['ENTRYPOINT MAP', 'VARIABLE STACK', 'BRANCH LOCK', 'LOOP VECTOR'],
            ['AUTH FRAME', 'PAYLOAD HASH', 'TRACE FLOW', 'SAFE EXEC'],
            ['PROMPT FILTER', 'SELF EXPLAIN', 'NO COPY', 'GUIDED OUTPUT'],
            ['LOGIC DIFF', 'SMART HINT', 'STRUCTURE CHECK', 'VALID PATH']
        ];
        const bank = feeds[(sceneIndex + offset) % feeds.length];
        return [...bank];
    }

    function buildCipherPanelState(title, feed, palette) {
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 360;

        const context = canvas.getContext('2d');
        const texture = new THREE.CanvasTexture(canvas);
        texture.needsUpdate = true;

        const state = {
            title,
            feed,
            context,
            texture,
            accentA: palette.primary,
            accentB: palette.secondary
        };

        drawCipherPanel(state, 0);
        return state;
    }

    function drawCipherPanel(state, time) {
        const { context, texture } = state;
        const width = context.canvas.width;
        const height = context.canvas.height;
        const pulse = (Math.sin(time * 1.8) + 1) * 0.5;

        context.clearRect(0, 0, width, height);

        const panelFill = context.createLinearGradient(0, 0, width, height);
        panelFill.addColorStop(0, 'rgba(2, 8, 6, 0.92)');
        panelFill.addColorStop(1, 'rgba(4, 16, 12, 0.54)');
        context.fillStyle = panelFill;
        context.fillRect(0, 0, width, height);

        context.strokeStyle = 'rgba(125, 255, 141, 0.16)';
        context.lineWidth = 2;
        context.strokeRect(18, 18, width - 36, height - 36);

        context.strokeStyle = 'rgba(66, 245, 215, 0.08)';
        context.lineWidth = 1;
        for (let x = 42; x < width - 42; x += 42) {
            context.beginPath();
            context.moveTo(x, 54);
            context.lineTo(x, height - 46);
            context.stroke();
        }

        context.fillStyle = 'rgba(210, 255, 228, 0.95)';
        context.font = '600 26px "IBM Plex Mono", monospace';
        context.fillText(state.title, 42, 56);

        context.fillStyle = 'rgba(66, 245, 215, 0.82)';
        context.font = '600 15px "IBM Plex Mono", monospace';
        context.fillText(`SYNC ${(96 + pulse * 3).toFixed(1)}%`, width - 178, 56);

        context.font = '500 17px "IBM Plex Mono", monospace';
        state.feed.forEach((entry, index) => {
            const reveal = ((Math.sin(time * 1.2 + index * 1.4) + 1) * 0.5) * 0.92;
            const line = scrambleSceneLine(entry, reveal);
            const y = 118 + index * 48;

            context.fillStyle = 'rgba(125, 255, 141, 0.26)';
            context.fillRect(42, y - 16, 18 + index * 8, 2);

            context.fillStyle = 'rgba(185, 255, 214, 0.85)';
            context.fillText(line, 74, y);
        });

        context.fillStyle = 'rgba(125, 255, 141, 0.2)';
        context.fillRect(42, height - 58, width - 84, 2);

        const sweep = 42 + ((time * 120) % (width - 126));
        const glow = context.createLinearGradient(sweep - 60, 0, sweep + 60, 0);
        glow.addColorStop(0, 'rgba(0, 0, 0, 0)');
        glow.addColorStop(0.5, 'rgba(125, 255, 141, 0.12)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        context.fillStyle = glow;
        context.fillRect(sweep - 60, 42, 120, height - 84);

        texture.needsUpdate = true;
    }

    function scrambleSceneLine(target, revealRatio) {
        const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789[]<>#/';
        const revealCount = Math.floor(target.length * revealRatio);

        return target.split('').map((character, index) => {
            if (character === ' ') {
                return ' ';
            }

            if (index <= revealCount) {
                return character;
            }

            return glyphs[Math.floor(Math.random() * glyphs.length)];
        }).join('');
    }
})();
