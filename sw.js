// 最小 service worker：只为让浏览器把它当成可安装的 PWA。
// 故意不做任何缓存——缓存会让人看到旧版本，Voice 改一次就该立刻生效。
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// 空 fetch 处理器：满足可安装条件，但不拦截、不缓存任何请求。
self.addEventListener('fetch', () => {});
