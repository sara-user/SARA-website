// Cloudflare Web Analytics
const host = location.hostname.replace(/\.$/, '');
const beaconUrl = 'https://static.cloudflareinsights.com/beacon.min.js';
if (host && host !== 'localhost' && !host.endsWith('.localhost') &&
    !host.startsWith('127.') && host !== '[::1]' &&
    !document.querySelector(`script[src="${beaconUrl}"]`)) {
    const beacon = document.createElement('script');
    beacon.type = 'module';
    beacon.src = beaconUrl;
    beacon.dataset.cfBeacon = '{"token": "ef13c0b417334eb6b0e2fbab632ce01e"}';
    document.head.appendChild(beacon);
}
