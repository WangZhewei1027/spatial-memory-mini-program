const { ARRuntime } = require('../../lib/three-runtime/ar-runtime');
const { THREE } = require('../../lib/three-runtime/runtime');
const { applyHitMatrix } = require('../../lib/three-runtime/vk-renderer');
const { ViewportFrameReader } = require('../../lib/three-runtime/viewport-frame');
const FRAME_GAP_MS = 400;

function renderSize(width, height) {
  const dpr = wx.getWindowInfo?.().pixelRatio || 1;
  const scale = Math.min(dpr, 1080 / Math.max(width, height));
  return { width: Math.max(16, Math.round(width * scale)), height: Math.max(16, Math.round(height * scale)) };
}

function createCube() {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  // Bake three face shades into one draw call, without lights or a shadow pass.
  const colors = geometry.getAttribute('normal').clone();
  const top = new THREE.Color(0xffdf76), side = new THREE.Color(0xf69920), end = new THREE.Color(0xc96615);
  for (let i = 0; i < colors.count; i++) {
    const color = colors.getY(i) > 0.5 ? top : Math.abs(colors.getX(i)) > 0.5 ? side : end;
    colors.setXYZ(i, color.r, color.g, color.b);
  }
  geometry.setAttribute('color', colors);
  return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
}

Component({
  lifetimes: {
    attached() {
      this._stopped = false;
      this._tracking = false;
    },
    ready() {
      this.createSelectorQuery().select('#office-ar-canvas').fields({ node: true, size: true }).exec(result => {
        if (this._stopped) return;
        try {
          const view = result[0];
          if (!view?.node || !view.width || !view.height) throw new Error('无法创建全屏 AR 画布');
          const runtime = this._runtime = new ARRuntime(view.node, {
            ...renderSize(view.width, view.height),
            onReady() {},
            onCameraFrame: () => {
              if (this._gapTimer != null && !this._runtime.session.isTracking()) this._publishTracking(false);
            },
            // This hook runs after the GPU camera background and pose update, before all world layers.
            onTick: () => this._captureViewport(),
            onState: (state, message) => this._stateChanged(state, message),
            onLayerError: ({ error }) => this._fail(error.message),
            requireTracking: () => false,
          });
          this._reader = new ViewportFrameReader(runtime.gl);
          this._layer = runtime.layers.register({ id: 'office-table', space: 'world', lit: false });
          runtime.start();
        } catch (error) { this._fail(error.message); }
      });
    },
    detached() { this.stop(); },
  },
  pageLifetimes: {
    hide() { this.stop(); },
    resize() {
      this.createSelectorQuery().select('#office-ar-canvas').fields({ size: true }).exec(result => {
        if (this._stopped || !this._runtime || !result[0]?.width || !result[0]?.height) return;
        const size = renderSize(result[0].width, result[0].height);
        this._runtime.resize(size.width, size.height);
      });
    },
  },
  methods: {
    _stateChanged(state, message) {
      if (this._stopped) return;
      if (state === 'error') return this._fail(message);
      if (state === 'starting') return this._publishTracking(false);
      if (state === 'running') {
        clearInterval(this._watchdog);
        this._watchdog = setInterval(() => {
          const runtime = this._runtime;
          if (runtime && Date.now() - (runtime.cameraFrameAt || runtime.startedAt) > 12000)
            this._fail('连续 12 秒没有收到 VisionKit 相机画面，请重新启动实时定位。');
          else if (this._tracking && !runtime?.session.isTracking()) this._publishTracking(false);
        }, 4000);
        this.triggerEvent('arready');
      } else if (state === 'tracking') {
        if (!this._tracking || !this._runtime?.session?.isTracking()) return this._publishTracking(false);
        // ARRuntime also reports a missing texture/pose as "tracking". Keep the world alignment
        // and the outstanding request across an isolated dropped frame while the native tracker is valid.
        if (this._gapTimer == null) {
          const started = Date.now();
          this._gapTimer = setInterval(() => {
            if (!this._runtime?.session.isTracking() || Date.now() - started >= FRAME_GAP_MS)
              this._publishTracking(false);
          }, 80);
        }
      } else if (state === 'trackingready' || state === 'trackingrestored') {
        this._publishTracking(true);
      }
    },
    _publishTracking(tracking) {
      clearInterval(this._gapTimer);
      this._gapTimer = null;
      if (tracking === this._tracking || this._stopped) return;
      this._tracking = tracking;
      if (!tracking) {
        this._requested = this._capture = null;
        this._reader?.cancel();
        this.clearCube();
      }
      this.triggerEvent('artracking', { tracking });
    },

    requestFrame(callback) {
      if (this._stopped || !this._tracking || this._capture || typeof callback !== 'function') return false;
      this._requested = callback;
      return true;
    },
    _captureViewport() {
      if (this._stopped) return;
      // onTick only runs on a validated viewport and native pose. The watchdog can also
      // observe a native state change in the interval between two render callbacks.
      if (!this._tracking) {
        if (!this._runtime?.session?.isTracking()) return;
        this._publishTracking(true);
      }
      if (!this._capture && !this._requested) return;
      const runtime = this._runtime, reader = this._reader;
      let data;
      if (this._capture) {
        data = reader.poll();
      } else {
        // Numbers belong to this exact background texture even if the GPU completes next tick.
        const camera = runtime.camera;
        this._capture = {
          callback: this._requested, capturedAt: Date.now(),
          worldFromCamera: camera.matrixWorld.toArray(), projectionMatrix: camera.projectionMatrix.toArray(),
        };
        this._requested = null;
        data = reader.begin(runtime.canvas.width, runtime.canvas.height);
      }
      if (!data) return;
      const { callback, ...pose } = this._capture;
      this._capture = null;
      callback({ data, width: reader.width, height: reader.height, ...pose });
    },
    setCubeMatrix(matrix) {
      if (this._stopped || !this._tracking || !this._layer?.active) return false;
      if (!this._cube) {
        const cube = createCube();
        cube.visible = false;
        if (!this._layer.mount(cube)) return false;
        this._cube = cube;
      }
      if (!applyHitMatrix(this._cube, matrix)) return false;
      this._cube.visible = true;
      return true;
    },
    clearCube() { if (this._cube) this._cube.visible = false; },
    onContextLost(event) {
      this._runtime?.facade.dispatch('webglcontextlost', event.detail);
      this._fail('AR 画布已失去 GPU 连接，请重新启动实时定位。');
    },
    _fail(message) {
      if (this._stopped) return;
      this.stop();
      this.triggerEvent('arerror', { message: message || '无法启动 VisionKit 空间追踪' });
    },
    stop() {
      if (this._stopped) return;
      this._stopped = true;
      this._tracking = false;
      this._requested = this._capture = null;
      clearInterval(this._watchdog);
      clearInterval(this._gapTimer);
      this._gapTimer = null;
      this._reader?.dispose();
      this._runtime?.dispose();
      this._runtime = this._reader = this._layer = this._cube = null;
    },
  },
});
