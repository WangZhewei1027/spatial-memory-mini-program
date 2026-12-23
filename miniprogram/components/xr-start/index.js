// The AR view as a WeChat component. What it does is shared with the mobile web and iOS
// players (Web repository, packages/ar-features/view/core.js); this file gives it WeChat's
// component, canvas lookup and touch coordinates.
const { initialData, lifecycle, methods } = require("./core");

Component({
  properties: {
    sceneId: { type: String, value: "" },
    sceneOrganizationId: { type: String, value: "" },
    width: { type: Number, value: 300 },
    height: { type: Number, value: 300 },
  },
  observers: {
    "width,height"(width, height) {
      lifecycle.resize.call(this, width, height);
    },
  },
  data: initialData(),
  lifetimes: {
    attached() {
      lifecycle.attached.call(this);
    },
    ready() {
      this.createSelectorQuery()
        .select("#ar-canvas")
        .fields({ node: true, size: true })
        .exec((result) => lifecycle.ready.call(this, result[0]?.node));
    },
    detached() {
      lifecycle.detached.call(this);
    },
  },
  pageLifetimes: {
    hide() {
      lifecycle.hide.call(this);
    },
    show() {
      lifecycle.show.call(this);
    },
  },
  methods: {
    ...methods,
    onCanvasTap(event) {
      if (!this._arReady || this._retrievalPaused) return;
      const touch = event.changedTouches?.[0];
      if (!touch) return;
      this.createSelectorQuery()
        .select("#ar-canvas")
        .boundingClientRect((rect) => {
          if (rect) this.tapAt((touch.clientX - rect.left) / rect.width, (touch.clientY - rect.top) / rect.height);
        })
        .exec();
    },
  },
});
