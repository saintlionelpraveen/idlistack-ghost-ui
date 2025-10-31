// migrate-wp.js
(function(){
  // Works for URLs like /migrate-wp/  OR /migrate/?s=wp  OR /migrate-wp-extra/
  function getQueryParam(name){
    try { return new URLSearchParams(location.search).get(name); } catch(e){ return null; }
  }
  function extractSlugFromPath(expectedPrefix){
    var p = location.pathname.replace(/\/+$/,'').split('/').pop() || '';
    if (!p) return null;
    // e.g. migrate-wp -> after prefix 'migrate-' => 'wp'
    if (p.indexOf(expectedPrefix + '-') === 0) return p.slice((expectedPrefix + '-').length);
    return null;
  }

  var slug = getQueryParam('s') || getQueryParam('slug') || extractSlugFromPath('migrate');
  if (!slug) slug = '(not provided)';

  var el = document.getElementById('migrateSlug');
  if (el) el.textContent = slug;
})();
