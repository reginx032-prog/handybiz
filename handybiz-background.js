// The same renderer runs in a dedicated worker or directly on older browsers.
function createHeroRenderer(canvas, timeOrigin, failed) {
  const gl = canvas.getContext('webgl', {
    alpha: true, antialias: false, depth: false, stencil: false
  });
  if (!gl) return failed();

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
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  }

  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const vs = makeShader(gl.VERTEX_SHADER, vertexShader);
  const fs = makeShader(gl.FRAGMENT_SHADER, fragmentShader);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return failed();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  let state;
  let render;
  function waitForProgram() {
    if (gl.isContextLost()) return failed();
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      requestAnimationFrame(waitForProgram);
      return;
    }
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return failed();
    render = bindHero(canvas, gl, program, performance.timeOrigin - timeOrigin);
    if (state) render(state);
  }
  requestAnimationFrame(waitForProgram);
  return next => {
    state = next;
    if (render) render(state);
  };
}

function bindHero(canvas, gl, program, timeOffset) {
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
  gl.useProgram(program);
  gl.enableVertexAttribArray(positionLoc);
  gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);
  gl.disable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  let frame = 0;
  let lastFrame = 0;
  let interval;
  function draw(ts) {
    if (ts - lastFrame >= interval) {
      lastFrame = ts;
      gl.uniform1f(timeLoc, (ts + timeOffset) * .001);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    frame = requestAnimationFrame(draw);
  }
  return ({ width, height, mobile, active, fps }) => {
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(resolutionLoc, width, height);
    gl.uniform1f(mobileHeroLoc, mobile ? 1 : 0);
    interval = 1000 / fps;
    if (active && !frame) frame = requestAnimationFrame(draw);
    if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

function mountHero(canvas, script) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!canvas || motion.matches) return;
  const dialog = document.getElementById('talk-dialog');
  const mobile = matchMedia('(max-width: 540px)');
  const coarse = matchMedia('(pointer: coarse)');
  let visible = true;
  let worker;
  let update;
  let transferred = false;

  function sync() {
    if (!update) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, coarse.matches ? 1.15 : 1.6);
    update({
      width: Math.max(1, Math.floor(rect.width * dpr)),
      height: Math.max(1, Math.floor(rect.height * dpr)),
      mobile: mobile.matches,
      fps: coarse.matches ? 20 : 30,
      active: visible && !document.hidden && !motion.matches && !dialog?.open
    });
  }

  const size = window.ResizeObserver && new ResizeObserver(sync);
  const visibility = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  function observe() {
    size?.observe(canvas);
    visibility?.observe(canvas);
  }
  function fallback() {
    worker?.terminate();
    worker = null;
    // A transferred canvas cannot be reused for a main-thread WebGL context.
    if (transferred) {
      transferred = false;
      size?.disconnect();
      visibility?.disconnect();
      const replacement = canvas.cloneNode(false);
      canvas.replaceWith(replacement);
      canvas = replacement;
      observe();
    }
    update = createHeroRenderer(canvas, performance.timeOrigin, () => {
      canvas.style.display = 'none';
    });
    sync();
  }

  observe();
  if (!size) window.addEventListener('resize', sync);
  document.addEventListener('visibilitychange', sync);
  dialog?.addEventListener('toggle', sync);
  for (const media of [motion, mobile, coarse]) media.addEventListener('change', sync);
  if (!canvas.transferControlToOffscreen || !window.Worker || location.protocol === 'file:') return fallback();

  try {
    // Only the already loaded, same-origin background script may become a worker.
    const url = new URL(script);
    if (url.origin !== location.origin || !/^\/handybiz-background(?:\.[a-f0-9]{12})?\.js$/.test(url.pathname)) return fallback();
    const policy = window.trustedTypes?.createPolicy('handybiz-background', { createScriptURL: () => script });
    worker = new Worker(policy ? policy.createScriptURL(script) : script);
    worker.addEventListener('error', fallback, { once: true });
    worker.addEventListener('message', event => {
      if (event.data === 'unsupported' && worker) fallback();
    });
    const offscreen = canvas.transferControlToOffscreen();
    transferred = true;
    worker.postMessage({ canvas: offscreen, origin: performance.timeOrigin }, [offscreen]);
    update = state => worker.postMessage(state);
    sync();
  } catch {
    fallback();
  }
}

if (typeof document === 'undefined') {
  let update;
  self.onmessage = ({ data }) => {
    if (!data.canvas) return update?.(data);
    const failed = () => self.postMessage('unsupported');
    if (!self.requestAnimationFrame) return failed();
    update = createHeroRenderer(data.canvas, data.origin, failed);
  };
} else {
  const script = document.currentScript.src;
  requestAnimationFrame(() => {
    const start = () => mountHero(document.getElementById('hero-shader-bg'), script);
    if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 500 });
    else requestAnimationFrame(start);
  });
}
