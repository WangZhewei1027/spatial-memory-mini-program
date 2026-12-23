const { THREE } = require("./runtime");
const { disposeTree, ModelCache: SharedModelCache, loadGLTF: sharedLoadGLTF, unpackGLTF, resolveURI } = require("../shared/scene-player");
let serial = 0;
function removeFile(path) {
  if (path)
    try {
      wx.getFileSystemManager().unlink({ filePath: path, fail() {} });
    } catch (_) {}
}
function writeTemp(buffer, extension) {
  const path = `${wx.env.USER_DATA_PATH}/three-${Date.now()}-${serial++}.${extension}`;
  return new Promise((resolve, reject) =>
    wx.getFileSystemManager().writeFile({
      filePath: path,
      data: buffer,
      success: () => resolve(path),
      fail: reject,
    }),
  );
}
function readFile(path) {
  return new Promise((resolve, reject) =>
    wx.getFileSystemManager().readFile({
      filePath: path,
      success: (res) => resolve(res.data),
      fail: reject,
    }),
  );
}
function download(url) {
  if (!/^https?:\/\//.test(url)) return Promise.resolve(url);
  return new Promise((resolve, reject) =>
    wx.downloadFile({
      url,
      timeout: 30000,
      success: (res) => {
        if (res.statusCode === 200) resolve(res.tempFilePath);
        else {
          removeFile(res.tempFilePath);
          reject(new Error(`资源下载失败 (${res.statusCode})`));
        }
      },
      fail: reject,
    }),
  );
}
async function readBytes(uri) {
  if (uri.startsWith("data:")) {
    const comma = uri.indexOf(",");
    if (!/;base64$/i.test(uri.slice(0, comma)))
      throw new Error("资源 Data URI 必须使用 base64");
    return wx.base64ToArrayBuffer(uri.slice(comma + 1));
  }
  const path = await download(uri);
  try {
    return await readFile(path);
  } finally {
    if (path !== uri) removeFile(path);
  }
}
function imageFromPath(canvas, path) {
  return new Promise((resolve, reject) => {
    const image = canvas.createImage();
    const timer = setTimeout(() => {
      image.onload = image.onerror = null;
      reject(new Error("图片解码超时"));
    }, 15000);
    image.onload = () => {
      clearTimeout(timer);
      image.onload = image.onerror = null;
      resolve(image);
    };
    image.onerror = (error) => {
      clearTimeout(timer);
      image.onload = image.onerror = null;
      reject(new Error(error?.errMsg || "图片解码失败"));
    };
    image.src = path;
  });
}
async function loadTexture(canvas, uri, buffer, mimeType) {
  let path;
  if (buffer)
    path = await writeTemp(
      buffer,
      mimeType === "image/webp"
        ? "webp"
        : mimeType === "image/jpeg"
          ? "jpg"
          : "png",
    );
  else if (uri.startsWith("data:"))
    return loadTexture(
      canvas,
      "",
      await readBytes(uri),
      uri.slice(5, uri.indexOf(";")),
    );
  else path = await download(uri);
  try {
    const image = await imageFromPath(canvas, path);
    const texture = new THREE.Texture(image);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  } finally {
    if (buffer || path !== uri) removeFile(path);
  }
}
// glTF parsing is shared with the Web; this platform reads the bytes and decodes the images.
function loadGLTF(canvas, url) {
  return sharedLoadGLTF(
    { readBytes, loadTexture: ({ uri = "", buffer, mimeType }) => loadTexture(canvas, uri, buffer, mimeType) },
    url,
  );
}
/** The shared model cache with this platform's loader. Every caller gets its own clone. */
class ModelCache extends SharedModelCache {
  constructor(canvas, max = 8, loader = loadGLTF) {
    super({
      load: (url) => loader(canvas, url),
      capacity: max,
      closedMessage: "模型缓存已关闭",
    });
    this.canvas = canvas;
  }
  acquire(url) {
    return this.instance(url);
  }
}
module.exports = {
  removeFile,
  writeTemp,
  readBytes,
  download,
  loadTexture,
  loadGLTF,
  unpackGLTF,
  resolveURI,
  disposeTree,
  ModelCache,
};
