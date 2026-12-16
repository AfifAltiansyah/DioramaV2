if (window.location.pathname.replace(/\/$/,'') === '/admin') {
  await import('./admin');
} else {
  await import('./main');
}
