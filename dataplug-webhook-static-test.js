'use strict';
// Static regression checks for the DataPlug webhook receiver.
// These checks intentionally require no supplier credentials or live API calls.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const source=fs.readFileSync(require('node:path').join(__dirname,'server.js'),'utf8');
const routeStart=source.indexOf("app.post('/api/webhooks/dataplug'");
assert.notEqual(routeStart,-1,'DataPlug webhook route must exist');
const routeEnd=source.indexOf("\n});",routeStart);
assert.notEqual(routeEnd,-1,'DataPlug webhook route must terminate');
const route=source.slice(routeStart,routeEnd);
const checks=[
  ["raw request bytes are used",/Buffer\.isBuffer\(req\.rawBody\)/],
  ["timestamp is restricted to Unix seconds",/\^\\d\{10\}\$/],
  ["HMAC covers timestamp and raw body",/createHmac\('sha256',secret\)\.update\(ts\+'\.'\)\.update\(raw\)/],
  ["signature comparison is constant-time",/timingSafeEqual\(supplied,expected\)/],
  ["five-minute replay window is enforced",/Math\.abs\(Date\.now\(\)\/1000-seconds\)>300/],
  ["event IDs are deduplicated inside transaction",/BEGIN IMMEDIATE[\s\S]*SELECT event_id FROM dataplug_webhook_events WHERE event_id=\?/],
  ["provider event time is used for ordering",/Date\\.parse\\(d\\.updated_at\\|\\|event\\.created_at\\|\\|''\\)/],
  ["older supplier events are ignored",/supplierEventMs<storedEventMs[\s\S]*ignored-stale/],
  ["final supplier states are protected",/\['delivered','failed','refunded'\][\s\S]*alreadyFinal/],
  ["supplier refund is not described as customer payout",/customer refund separately/],
  ["webhook test event is acknowledged",/eventType==='webhook\.test'/],
];
for(const [label,pattern] of checks)assert.match(route,pattern,label);
console.log('DataPlug webhook static regression checks: '+checks.length+' PASS, 0 FAIL');
