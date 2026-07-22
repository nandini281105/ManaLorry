// server/src/monitoring.js
// Sets up Prometheus metrics for the Express app
const client = require('prom-client');

// Create a Registry which registers the metrics
const register = new client.Registry();

// Enable collection of default metrics (CPU, memory, event loop, etc.)
client.collectDefaultMetrics({ register });

// Custom metrics
const httpRequestDurationMicroseconds = new client.Histogram({
  name: 'http_request_duration_ms',
  help: 'Duration of HTTP requests in ms',
  labelNames: ['method', 'route', 'code'],
  buckets: [50, 100, 200, 300, 400, 500, 1000, 2000] // ms
});

const httpRequestErrors = new client.Counter({
  name: 'http_request_errors_total',
  help: 'Count of HTTP request errors',
  labelNames: ['method', 'route', 'code']
});

register.registerMetric(httpRequestDurationMicroseconds);
register.registerMetric(httpRequestErrors);

module.exports = {
  register,
  httpRequestDurationMicroseconds,
  httpRequestErrors
};
