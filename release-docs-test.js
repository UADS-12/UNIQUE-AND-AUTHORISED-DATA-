const fs=require('node:fs');
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
const lock=JSON.parse(fs.readFileSync('package-lock.json','utf8'));
const readme=fs.readFileSync('README.md','utf8');
const report=fs.readFileSync('IMPLEMENTATION-REPORT.md','utf8');
const audit=fs.readFileSync('UADS-FULL-AUDIT-REPORT.md','utf8');
const log=fs.readFileSync('UPGRADE-LOG.md','utf8');
const checks=[
 ['package version is 1.4.19',pkg.version==='1.4.19'],
 ['lockfile version matches package',lock.version===pkg.version&&lock.packages[''].version===pkg.version],
 ['README records v1.4.6 manual refunds',readme.includes('v1.4.6')&&readme.includes('Administrator-initiated refunds')],
 ['implementation report records v1.4.6 manual refunds',report.includes('v1.4.6')&&report.includes('Administrator-initiated refunds')],
 ['full audit is included',audit.includes('UADS Full Project Audit')],
 ['upgrade log records v1.4.6 manual refunds',log.includes('v1.4.6 — Administrator-initiated full refunds')],
 ['supplier API documentation and account status are distinguished',fs.readFileSync('SUPPLIER-IDENTITY-VERIFICATION-2026-12-06.md','utf8').includes('owner-supplied file')],
 ['supplier conformance test is included',fs.existsSync('supplier-contract-doc-conformance-test.js')],
 ['v1.4.3-to-v1.4.4 comparison is included',fs.existsSync('RELEASE-COMPARISON-v1.4.3-to-v1.4.4.md')],
 ['OpenAI integration review is included',fs.existsSync('OPENAI-INTEGRATION-REVIEW-2026-12-06.md')],
 ['v1.4.4-to-v1.4.5 comparison is included',fs.existsSync('RELEASE-COMPARISON-v1.4.4-to-v1.4.5.md')],
 ['v1.4.5-to-v1.4.6 comparison is included',fs.existsSync('RELEASE-COMPARISON-v1.4.5-to-v1.4.6.md')],
 ['manual refund test is included',fs.existsSync('admin-manual-refund-test.js')],
 ['13-hour refund policy is explicit',(readme.includes('13-hour')||readme.includes('13 hours')||report.includes('13-hour')||report.includes('13 hours'))],
 ['v1.4.8 feature visual release is documented',fs.existsSync('FEATURE-VISUAL-RELEASE-v1.4.8.md')],
 ['v1.4.9 historical comparison is retained',fs.existsSync('RELEASE-COMPARISON-v1.4.8-to-v1.4.9.md')],
 ['free Render deployment guide is included',fs.existsSync('FREE-RENDER-DEPLOYMENT-v1.4.10.md')],
 ['v1.4.11 webhook security release is documented',fs.existsSync('WEBHOOK-SECURITY-RELEASE-v1.4.11.md')],
 ['DataPlug webhook hardening regression tests are included',fs.existsSync('dataplug-webhook-hardening-test.js')&&fs.existsSync('dataplug-webhook-setup-safety-test.js')],
 ['paid Render Blueprint is excluded',!fs.existsSync('render.yaml')],
 ['free Render config regression test is included',fs.existsSync('free-render-config-test.js')],
 ['release does not claim production deployment',audit.includes('NOT CLEARED')&&audit.includes('not verified')]
];
checks.push(
 ['v1.4.13 operations report is retained',fs.existsSync('UADS-v1.4.13-OPERATIONS-RELEASE-REPORT-2026-12-07.md')],
 ['v1.4.15 compression release report is included',fs.existsSync('UADS-v1.4.15-COMPRESSION-RELEASE-REPORT-2026-12-07.md')],
 ['static compression regression tests are included',fs.existsSync('static-compression.js')&&fs.existsSync('static-compression-test.js')],
 ['v1.4.14 off-site backup report is included',fs.existsSync('UADS-v1.4.14-OFFSITE-BACKUP-RELEASE-REPORT-2026-12-07.md')],
 ['off-site backup regression tests are included',fs.existsSync('offsite-backup-test.js')&&fs.existsSync('offsite-backup-static-test.js')],
 ['all eight new ideas are registered',fs.readFileSync('UADS-MASTER-IDEA-AND-REQUIREMENTS-REGISTER.md','utf8').includes('Agent QR and WhatsApp status artwork')],
 ['v1.4.12 Responses API upgrade is retained',fs.existsSync('OPENAI-RESPONSES-API-RELEASE-v1.4.12.md')&&fs.readFileSync('OPENAI-RESPONSES-API-RELEASE-v1.4.12.md','utf8').includes('Responses API')],
 ['OpenAI API is Responses API with storage disabled',fs.readFileSync('openai-assistant.js','utf8').includes('/v1/responses')&&fs.readFileSync('openai-assistant.js','utf8').includes('store:false')],
 ['v1.4.16 first-run setup release report is included',fs.existsSync('UADS-v1.4.16-FIRST-RUN-CSV-RELEASE-REPORT-2026-12-07.md')],
 ['CSV parser and transactional tests are included',fs.existsSync('price-import.js')&&fs.existsSync('price-import-test.js')&&fs.existsSync('price-import-db-test.js')],
 ['first-run setup UI and checklist tests are included',fs.existsSync('first-run-setup-static-test.js')],
 ['v1.4.17 Mobile Money checkout guide report is included',fs.existsSync('UADS-v1.4.17-MOBILE-MONEY-CHECKOUT-RELEASE-REPORT-2026-12-07.md')],
 ['Mobile Money checkout safety tests are included',fs.existsSync('mobile-money-checkout-static-test.js')]
);
for(const [name,ok] of checks)console.log(`${ok?'PASS':'FAIL'} ${name}`);
if(checks.some(x=>!x[1]))process.exit(1);
console.log(`${checks.length}/${checks.length} release documentation checks passed.`);
