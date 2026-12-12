/* HERO WEBGL SHADER BACKGROUND */
function initHeroBackground(canvas) {
  if (!canvas) return;

  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    canvas.style.display = 'none';
    return;
  }

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
    powerPreference: 'default',
  });

  if (!gl) {
    canvas.style.display = 'none';
    return;
  }

  const vertexShader = `
    attribute vec2 a_position;
    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const fragmentShader = `
    precision highp float;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_mobile_hero;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float wave(vec2 p, float y, float amp, float freq, float speed, float width) {
      float line = y
        + sin(p.x * freq + u_time * speed) * amp
        + sin(p.x * freq * 2.15 - u_time * speed * 0.72) * amp * 0.32;
      return width / (abs(p.y - line) + width);
    }

    float grid(vec2 uv, vec2 scale, float speed) {
      vec2 q = uv * scale + vec2(u_time * speed, -u_time * speed * 0.42);
      vec2 g = abs(fract(q) - 0.5);
      float line = min(g.x, g.y);
      return 1.0 - smoothstep(0.0, 0.018, line);
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
      vec2 portraitP = vec2(uv.x - 0.5, (uv.y - 0.5) * 1.35);
      p = mix(p, portraitP, u_mobile_hero);

      vec3 ink = vec3(0.01, 0.01, 0.01);
      vec3 line = vec3(0.78, 0.78, 0.76);
      vec3 white = vec3(1.0, 1.0, 0.96);
      vec3 smoke = vec3(0.48, 0.50, 0.52);

      float vignette = smoothstep(1.12, 0.18, length(p * vec2(0.86, 1.16)));
      float halo = smoothstep(0.9, 0.05, length((p - vec2(0.0, 0.03)) * vec2(0.9, 1.55)));
      float n = noise(p * 2.2 + u_time * 0.08);

      vec3 color = ink;
      color += vec3(0.065, 0.066, 0.064) * halo;
      color += line * pow(halo, 2.2) * 0.18;

      float w1 = wave(p, mix(0.04, 0.38, u_mobile_hero), 0.105, 2.85, 0.52, 0.012);
      float w2 = wave(p, mix(-0.18, -0.42, u_mobile_hero), 0.075, 3.65, -0.42, 0.010);
      float w3 = wave(p, mix(0.24, 0.0, u_mobile_hero), 0.05, 4.8, 0.28, 0.007);
      color += white * pow(w1, 2.65) * 0.36;
      color += line * pow(w2, 2.8) * 0.24;
      color += smoke * pow(w3, 3.1) * 0.16;

      float diagonal = smoothstep(0.985, 1.0, sin((p.x * 1.25 + p.y * 1.75) * 14.0 - u_time * 0.9));
      diagonal *= smoothstep(0.95, 0.12, length(p));
      color += white * diagonal * 0.028;

      float g1 = grid(uv, vec2(18.0, 9.5), 0.012);
      float g2 = grid(uv + vec2(0.31, 0.17), vec2(7.0, 4.0), -0.006);
      color += line * g1 * 0.018 * vignette;
      color += smoke * g2 * 0.016 * vignette;

      float spark = smoothstep(0.992, 1.0, noise(uv * vec2(120.0, 62.0) + u_time * 0.25));
      spark *= smoothstep(0.94, 0.18, length(p));
      color += white * spark * 0.085;

      float topSweep = smoothstep(0.8, 0.02, abs(uv.y - (0.23 + sin(u_time * 0.17) * 0.035)));
      topSweep *= smoothstep(0.07, 0.82, uv.x) * smoothstep(1.0, 0.52, uv.x);
      color += line * topSweep * 0.018;

      color *= mix(0.62, 1.12, vignette);
      color += n * 0.014;
      color = mix(color, ink, smoothstep(0.54, 1.08, length(p)) * 0.72);

      gl_FragColor = vec4(color, 0.96);
    }
  `;

  function makeShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  }

  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const vs = makeShader(gl.VERTEX_SHADER, vertexShader);
  const fs = makeShader(gl.FRAGMENT_SHADER, fragmentShader);
  if (!vs || !fs) {
    canvas.style.display = 'none';
    return;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  function waitForProgram() {
    if (gl.isContextLost()) return;
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      requestAnimationFrame(waitForProgram);
      return;
    }
    renderHero(canvas, gl, program);
  }
  requestAnimationFrame(waitForProgram);
}

function renderHero(canvas, gl, program) {
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('Hero shader link failed:', gl.getProgramInfoLog(program));
    canvas.style.display = 'none';
    return;
  }

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1, -1, 1, -1, -1, 1,
    -1, 1, 1, -1, 1, 1,
  ]), gl.STATIC_DRAW);

  const positionLoc = gl.getAttribLocation(program, 'a_position');
  const resolutionLoc = gl.getUniformLocation(program, 'u_resolution');
  const timeLoc = gl.getUniformLocation(program, 'u_time');
  const mobileHeroLoc = gl.getUniformLocation(program, 'u_mobile_hero');
  const mobileHeroMedia = canvas.id === 'hero-shader-bg' ? window.matchMedia?.('(max-width: 540px)') : null;
  const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
  const targetFrameMs = isCoarse ? 1000 / 20 : 1000 / 30;
  let raf = 0;
  let active = true;
  let lastFrame = 0;
  let lastW = 0;
  let lastH = 0;

  gl.useProgram(program);
  gl.enableVertexAttribArray(positionLoc);
  gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);
  gl.disable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.15 : 1.6);
    const width = Math.max(1, Math.floor(rect.width * dpr));
    const height = Math.max(1, Math.floor(rect.height * dpr));
    gl.uniform1f(mobileHeroLoc, mobileHeroMedia?.matches ? 1 : 0);
    if (width === lastW && height === lastH) return;
    lastW = width;
    lastH = height;
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(resolutionLoc, width, height);
  }

  function draw(ts) {
    if (!active || document.hidden) {
      raf = 0;
      return;
    }
    if (ts - lastFrame < targetFrameMs) {
      raf = requestAnimationFrame(draw);
      return;
    }
    lastFrame = ts;
    gl.uniform1f(timeLoc, ts * 0.001);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    raf = requestAnimationFrame(draw);
  }

  function start() {
    if (!raf) {
      lastFrame = 0;
      raf = requestAnimationFrame(draw);
    }
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) start();
      else stop();
    }, { threshold: 0.02 });
    observer.observe(canvas);
  }

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize, { passive: true });
  if (mobileHeroMedia?.addEventListener) mobileHeroMedia.addEventListener('change', resize);
  else mobileHeroMedia?.addListener?.(resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (active) start();
  });

  resize();
  start();
}

// Give the page and its text a chance to paint before starting the background.
requestAnimationFrame(() => {
  const start = () => document.querySelectorAll('#hero-shader-bg, [data-handybiz-background]').forEach(initHeroBackground);
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 500 });
  else requestAnimationFrame(start);
});
