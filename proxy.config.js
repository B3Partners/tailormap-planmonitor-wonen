const { proxy } = require('@tailormap-viewer/setup/proxy.config.factory');
const remote = process.env.PROXY_REMOTE || 'planmonitor-wonen.tailormap.nl';

// Proxies to a backend on localhost (with environment variable PROXY_USE_LOCALHOST=true) or on a remote host

module.exports = {
  "/api/planmonitor-wonen": proxy(remote, 8081),
  '/api': proxy(remote, 8080),
};
