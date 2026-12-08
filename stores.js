// Store links for every download button on the site: <a data-store="ios"> and
// <a data-store="android">. Fill these in at release (RELEASE.md). A "c" in the
// page's address (?c=leaflet) tags the links, so App Store Connect and the Play
// Console can count where installs came from. Nothing is collected here.
const appStoreId = '';     // App Store Connect > App Information > Apple ID
const providerToken = '';  // App Store Connect > Analytics > campaign links
const campaign = (new URLSearchParams(location.search).get('c') || 'site').replace(/[^\w-]/g, '').slice(0, 40);

for (const a of document.querySelectorAll('[data-store="ios"]')) {
  if (appStoreId) {
    a.href = 'https://apps.apple.com/app/apple-store/id' + appStoreId +
      (providerToken ? '?pt=' + providerToken + '&ct=' + campaign + '&mt=8' : '');
  } else {
    a.textContent = 'Coming soon to the App Store';
    a.removeAttribute('href');
    a.classList.add('soon');
  }
}
for (const a of document.querySelectorAll('[data-store="android"]')) {
  a.href += '&referrer=' + encodeURIComponent('utm_source=' + campaign + '&utm_medium=web');
}
