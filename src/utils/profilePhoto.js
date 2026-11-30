const STORAGE_KEY = "profilePhotoCache";

const cache = new Map(
  Object.entries(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"))
);
const pending = new Map();

const blobToDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

const persist = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(cache)));
  } catch {
    // Si no cabe en localStorage, la caché sigue activa en memoria
  }
};

const listeners = new Set();

const notify = (url) => listeners.forEach((listener) => listener(url));

export const subscribeProfilePhoto = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getCachedProfilePhoto = (url) => cache.get(url) ?? null;

export const setProfilePhoto = (url, dataUrl) => {
  cache.set(url, dataUrl);
  persist();
  notify(url);
};

export const getProfilePhoto = (url) => {
  if (!url) return Promise.resolve(null);
  if (cache.has(url)) return Promise.resolve(cache.get(url));

  if (!pending.has(url)) {
    const request = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.blob();
      })
      .then(blobToDataUrl)
      .then((dataUrl) => {
        if (!cache.has(url)) setProfilePhoto(url, dataUrl);
        return cache.get(url);
      })
      .catch(() => url)
      .finally(() => pending.delete(url));
    pending.set(url, request);
  }

  return pending.get(url);
};

export const resizeImageToDataUrl = (file, size = 128) =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      const side = Math.min(image.width, image.height);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      canvas
        .getContext("2d")
        .drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(objectUrl);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("No se pudo leer la imagen"));
    };

    image.src = objectUrl;
  });
