var appName = process.argv[2];
var appUrl = process.argv[3];

if (!appName || !appUrl) {
  console.error('Usage: node scripts/make-qr-link.js "App Name" "https://example.vercel.app"');
  process.exit(1);
}

if (!/^https:\/\//.test(appUrl)) {
  console.error('Meta Display Web Apps must use a public HTTPS URL.');
  process.exit(1);
}

var deepLink = 'fb-viewapp://web_app_deep_link?appName=' +
  encodeURIComponent(appName) +
  '&appUrl=' +
  encodeURIComponent(appUrl);

console.log(deepLink);
