// Polyfill window.storage for environments outside claude.ai artifact sandbox
if (!window.storage) {
  const _store = {};
  window.storage = {
    get: async (key) => {
      const val = localStorage.getItem(key);
      return val !== null ? { key, value: val } : null;
    },
    set: async (key, value) => {
      localStorage.setItem(key, value);
      return { key, value };
    },
    delete: async (key) => {
      localStorage.removeItem(key);
      return { key, deleted: true };
    },
    list: async (prefix) => {
      const keys = Object.keys(localStorage).filter(k => !prefix || k.startsWith(prefix));
      return { keys };
    },
  };
}
