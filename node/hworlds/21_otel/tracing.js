// Start tracing before the app code loads.
const { NodeSDK } = require('@opentelemetry/sdk-node');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');

const endpoint = process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://localhost:4318/v1/traces';
const serviceName = process.env.OTEL_SERVICE_NAME || 'hw-otel-demo';

const sdk = new NodeSDK({
  serviceName,
  traceExporter: new OTLPTraceExporter({ url: endpoint }),
  // Record HTTP and Express calls without extra code.
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();
console.log(`Tracing on. Service "${serviceName}" sends spans to ${endpoint}`);

// Send the last spans before the container stops.
process.on('SIGTERM', () => {
  sdk.shutdown().finally(() => process.exit(0));
});
