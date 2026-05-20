import { useEffect, useRef, useState } from 'react';

const N_PARTICLES = 8000;
const ARC_COUNT = 24;
const N_LAT = 18, N_LON = 36;

function spherePt(lat: number, lon: number, r: number): number[] {
    const la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
    return [r * Math.cos(la) * Math.cos(lo), r * Math.sin(la), r * Math.cos(la) * Math.sin(lo)];
}

const VS_PARTICLE = `
attribute vec3 pos; attribute float typ;
uniform mat4 mvp; uniform float time;
varying float vA; varying float vT;
void main(){
  vec3 p=pos;
  float pulse=0.5+0.5*sin(time*1.2+pos.x*3.0+pos.y*2.0);
  if(typ>0.5) p*=1.0+0.04*pulse;
  vA=0.3+0.3*pulse; vT=typ;
  gl_PointSize=typ>0.5?3.5:1.4;
  gl_Position=mvp*vec4(p,1.0);
}`;
const FS_PARTICLE = `
precision mediump float; varying float vA; varying float vT;
uniform vec3 colBase;
uniform vec3 colHot;
void main(){
  float d=distance(gl_PointCoord,vec2(0.5));
  if(d>0.5)discard;
  if(vT>0.5){gl_FragColor=vec4(colHot,vA*1.4);}
  else{gl_FragColor=vec4(colBase,vA*0.52);}
}`;
const VS_LINE = `attribute vec3 pos; uniform mat4 mvp; void main(){gl_Position=mvp*vec4(pos,1.0);}`;
const FS_LINE = `precision mediump float; uniform vec4 col; void main(){gl_FragColor=col;}`;
const VS_ARC = `attribute vec3 pos; attribute float alpha; uniform mat4 mvp; varying float vA; void main(){vA=alpha;gl_Position=mvp*vec4(pos,1.0);}`;
const FS_ARC = `precision mediump float; varying float vA; uniform vec3 arcCol; void main(){gl_FragColor=vec4(arcCol,vA);}`;

type ParticleSphereProps = {
    className?: string;
    showLabel?: boolean;
    orbitDurationSec?: number;
    lockToOrbitSpeed?: boolean;
};

export default function HolographicEarth({ className = '', showLabel = false, orbitDurationSec = 16, lockToOrbitSpeed = false }: ParticleSphereProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

    useEffect(() => {
        const root = document.documentElement;
        const updateTheme = () => setIsDark(root.classList.contains('dark'));
        const observer = new MutationObserver(updateTheme);
        observer.observe(root, { attributes: true, attributeFilter: ['class'] });
        updateTheme();
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false })!;
        if (!gl) return;

        // Particles
        const pPos = new Float32Array(N_PARTICLES * 3);
        const pType = new Float32Array(N_PARTICLES);
        for (let i = 0; i < N_PARTICLES; i++) {
            const th = 2 * Math.PI * Math.random(), ph = Math.acos(2 * Math.random() - 1);
            pPos[i * 3] = Math.sin(ph) * Math.cos(th);
            pPos[i * 3 + 1] = Math.cos(ph);
            pPos[i * 3 + 2] = Math.sin(ph) * Math.sin(th);
            pType[i] = Math.random() < 0.05 ? 1 : 0;
        }

        // Grid lines
        const lineVerts: number[] = [];
        for (let la = -80; la <= 80; la += 10)
            for (let lo = 0; lo < 360; lo += 2) { lineVerts.push(...spherePt(la, lo, 1)); lineVerts.push(...spherePt(la, lo + 2, 1)); }
        for (let lo = 0; lo < 360; lo += 10)
            for (let la = -88; la < 88; la += 2) { lineVerts.push(...spherePt(la, lo, 1)); lineVerts.push(...spherePt(la + 2, lo, 1)); }

        // Arc data
        const arcData = Array.from({ length: ARC_COUNT }, () => {
            const lat1 = (Math.random() - 0.5) * 160, lon1 = Math.random() * 360;
            const lat2 = (Math.random() - 0.5) * 160, lon2 = Math.random() * 360;
            const pts: number[] = [];
            for (let t = 0; t <= 40; t++) {
                const f = t / 40;
                const elev = 1.0 + 0.18 * Math.sin(Math.PI * f);
                pts.push(...spherePt(lat1 + (lat2 - lat1) * f, lon1 + (lon2 - lon1) * f, elev));
            }
            return { pts, phase: Math.random() * 6.28, speed: 0.4 + Math.random() * 0.8 };
        });

        const arcVerts = new Float32Array(ARC_COUNT * 41 * 3);
        const arcAlpha = new Float32Array(ARC_COUNT * 41);

        // Shader helpers
        const mkSh = (t: number, s: string) => { const h = gl.createShader(t)!; gl.shaderSource(h, s); gl.compileShader(h); return h; };
        const mkProg = (vs: string, fs: string) => { const p = gl.createProgram()!; gl.attachShader(p, mkSh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mkSh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); return p; };

        const pProg = mkProg(VS_PARTICLE, FS_PARTICLE);
        const lProg = mkProg(VS_LINE, FS_LINE);
        const aProg = mkProg(VS_ARC, FS_ARC);

        const pBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pBuf); gl.bufferData(gl.ARRAY_BUFFER, pPos, gl.STATIC_DRAW);
        const ptBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf); gl.bufferData(gl.ARRAY_BUFFER, pType, gl.STATIC_DRAW);
        const lBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, lBuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(lineVerts), gl.STATIC_DRAW);
        const arcPBuf = gl.createBuffer();
        const arcABuf = gl.createBuffer();

        const mul = (a: Float32Array, b: Float32Array) => { const o = new Float32Array(16); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { let s = 0; for (let k = 0; k < 4; k++)s += a[r + k * 4] * b[k + c * 4]; o[r + c * 4] = s; } return o; };
        const rX = (a: number) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
        const rY = (a: number) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
        const tr = (z: number) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, z, 1]);
        const pr = (fov: number, asp: number, n: number, f: number) => { const t = Math.tan(fov / 2); return new Float32Array([1 / (asp * t), 0, 0, 0, 0, 1 / t, 0, 0, 0, 0, -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0]); };

        const baseRotationSpeed = (Math.PI * 2) / orbitDurationSec;
        let rx = 0.26, ry = 0, tx = 0, ty = 0, mx = 0, my = 0;
        const dpr = window.devicePixelRatio || 1;
        const resize = () => { canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr; gl.viewport(0, 0, canvas.width, canvas.height); };
        resize(); window.addEventListener('resize', resize);
        const onMove = (e: MouseEvent) => { const r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = -((e.clientY - r.top) / r.height * 2 - 1); };
        if (!lockToOrbitSpeed) {
            window.addEventListener('mousemove', onMove);
        }

        let last = 0, rafId = 0;
        const frame = (ts: number) => {
            rafId = requestAnimationFrame(frame);
            const dt = Math.min((ts - last) / 1000, 0.05); last = ts;
            if (!lockToOrbitSpeed) {
                tx += (mx * 0.6 - tx) * 0.04; ty += (my * 0.4 - ty) * 0.04;
                ry += dt * baseRotationSpeed + tx * dt * 1.5; rx += (ty * 0.5 - rx) * 0.03;
            } else {
                ry += dt * baseRotationSpeed;
            }
            const asp = canvas.width / canvas.height;
            const mvp = mul(pr(1.0, asp, 0.1, 100), mul(mul(tr(-3.15), rX(rx)), rY(ry)));

            gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
            gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

            const lineCol = isDark ? [0.92, 0.92, 0.92, 0.2] : [0.22, 0.22, 0.22, 0.18];
            const arcCol = isDark ? [1.0, 1.0, 1.0] : [0.15, 0.15, 0.15];
            const baseCol = isDark ? [0.82, 0.82, 0.82] : [0.18, 0.18, 0.18];
            const hotCol = isDark ? [1.0, 1.0, 1.0] : [0.06, 0.06, 0.06];

            // Grid
            gl.useProgram(lProg);
            gl.uniformMatrix4fv(gl.getUniformLocation(lProg, 'mvp'), false, mvp);
            gl.uniform4f(gl.getUniformLocation(lProg, 'col'), lineCol[0], lineCol[1], lineCol[2], lineCol[3]);
            gl.bindBuffer(gl.ARRAY_BUFFER, lBuf);
            const lp = gl.getAttribLocation(lProg, 'pos'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 3, gl.FLOAT, false, 0, 0);
            gl.drawArrays(gl.LINES, 0, lineVerts.length / 3);

            // Arcs
            let ai = 0;
            for (let i = 0; i < ARC_COUNT; i++) {
                const arc = arcData[i]; const ph = ts * 0.001 * arc.speed + arc.phase; const n = arc.pts.length / 3;
                for (let j = 0; j < n; j++) {
                    arcVerts[ai * 3] = arc.pts[j * 3]; arcVerts[ai * 3 + 1] = arc.pts[j * 3 + 1]; arcVerts[ai * 3 + 2] = arc.pts[j * 3 + 2];
                    const f = j / (n - 1), wave = Math.sin(f * Math.PI) * Math.pow((Math.sin((f - (ph % (Math.PI * 2)) / (Math.PI * 2)) * Math.PI * 2 + 1) * 0.5 + 0.5), 2.5);
                    arcAlpha[ai] = Math.max(0, wave * 0.95); ai++;
                }
            }
            gl.useProgram(aProg);
            gl.uniformMatrix4fv(gl.getUniformLocation(aProg, 'mvp'), false, mvp);
            gl.uniform3f(gl.getUniformLocation(aProg, 'arcCol'), arcCol[0], arcCol[1], arcCol[2]);
            gl.bindBuffer(gl.ARRAY_BUFFER, arcPBuf); gl.bufferData(gl.ARRAY_BUFFER, arcVerts, gl.DYNAMIC_DRAW);
            const ap = gl.getAttribLocation(aProg, 'pos'); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 3, gl.FLOAT, false, 0, 0);
            gl.bindBuffer(gl.ARRAY_BUFFER, arcABuf); gl.bufferData(gl.ARRAY_BUFFER, arcAlpha, gl.DYNAMIC_DRAW);
            const aa = gl.getAttribLocation(aProg, 'alpha'); gl.enableVertexAttribArray(aa); gl.vertexAttribPointer(aa, 1, gl.FLOAT, false, 0, 0);
            for (let i = 0; i < ARC_COUNT; i++) gl.drawArrays(gl.LINE_STRIP, i * 41, 41);

            // Particles
            gl.useProgram(pProg);
            gl.uniformMatrix4fv(gl.getUniformLocation(pProg, 'mvp'), false, mvp);
            gl.uniform1f(gl.getUniformLocation(pProg, 'time'), ts * 0.001);
            gl.uniform3f(gl.getUniformLocation(pProg, 'colBase'), baseCol[0], baseCol[1], baseCol[2]);
            gl.uniform3f(gl.getUniformLocation(pProg, 'colHot'), hotCol[0], hotCol[1], hotCol[2]);
            gl.bindBuffer(gl.ARRAY_BUFFER, pBuf); const pp = gl.getAttribLocation(pProg, 'pos'); gl.enableVertexAttribArray(pp); gl.vertexAttribPointer(pp, 3, gl.FLOAT, false, 0, 0);
            gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf); const pt = gl.getAttribLocation(pProg, 'typ'); gl.enableVertexAttribArray(pt); gl.vertexAttribPointer(pt, 1, gl.FLOAT, false, 0, 0);
            gl.drawArrays(gl.POINTS, 0, N_PARTICLES);
        };
        requestAnimationFrame(frame);

        return () => { cancelAnimationFrame(rafId); window.removeEventListener('mousemove', onMove); window.removeEventListener('resize', resize); };
    }, [isDark, lockToOrbitSpeed, orbitDurationSec]);

    return (
        <div className={`relative w-full h-full ${className}`.trim()}>
            <canvas ref={canvasRef} className="w-full h-full" />
            {showLabel && (
                <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-foreground/50 font-mono text-xs tracking-widest pointer-events-none">
                    HOLOGRAPHIC EARTH
                </p>
            )}
        </div>
    );
}