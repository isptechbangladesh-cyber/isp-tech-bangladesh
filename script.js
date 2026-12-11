/* =========================================================
   ISP Tech Bangladesh — script.js
   Mobile nav, scrollspy, accordion, site search, contact form,
   back-to-top. No external libraries, no paid APIs.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile menu after tapping a link
    primaryNav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 760) {
          primaryNav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  /* ---------- Scrollspy: highlight active nav link ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  function setActiveLink() {
    var scrollPos = window.scrollY + 110;
    var currentId = sections.length ? sections[0].id : null;

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      var targetId = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', targetId === currentId);
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Back to top button ---------- */
  var backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Accordion (Troubleshooting) ---------- */
  var accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach(function (trigger) {
    var panel = trigger.nextElementSibling;
    // start collapsed
    panel.style.maxHeight = null;

    trigger.addEventListener('click', function () {
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // close all other panels (single-open accordion)
      accordionTriggers.forEach(function (otherTrigger) {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherTrigger.nextElementSibling.style.maxHeight = null;
        }
      });

      trigger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + 'px';
    });
  });

  /* ---------- Site search ---------- */
  var searchForm = document.getElementById('searchForm');
  var searchInput = document.getElementById('siteSearch');
  var resultsBar = document.getElementById('searchResultsBar');
  var resultsText = document.getElementById('searchResultsText');
  var clearSearchBtn = document.getElementById('clearSearch');
  var searchableItems = Array.prototype.slice.call(document.querySelectorAll('.searchable'));

  function normalize(str) {
    return (str || '').toLowerCase();
  }

  function runSearch(query) {
    query = normalize(query).trim();

    if (!query) {
      clearSearch();
      return;
    }

    var matchCount = 0;
    var firstMatch = null;

    searchableItems.forEach(function (item) {
      var haystack = normalize(item.textContent) + ' ' + normalize(item.getAttribute('data-tags'));
      var isMatch = haystack.indexOf(query) !== -1;

      item.classList.toggle('is-hidden-by-search', !isMatch);
      item.classList.toggle('search-match', isMatch);

      if (isMatch) {
        matchCount++;
        if (!firstMatch) firstMatch = item;
      }
    });

    if (resultsBar && resultsText) {
      resultsBar.hidden = false;
      resultsText.textContent = matchCount === 0
        ? 'No results for "' + query + '". Try a different keyword, like "mikrotik", "fiber" or "onu".'
        : matchCount + ' result' + (matchCount === 1 ? '' : 's') + ' found for "' + query + '".';
    }

    if (firstMatch) {
      firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function clearSearch() {
    searchableItems.forEach(function (item) {
      item.classList.remove('is-hidden-by-search', 'search-match');
    });
    if (resultsBar) resultsBar.hidden = true;
    if (searchInput) searchInput.value = '';
  }

  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      runSearch(searchInput.value);
    });
  }

  if (searchInput) {
    // live filtering as the user types, debounced slightly
    var debounceTimer;
    searchInput.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        runSearch(searchInput.value);
      }, 200);
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', clearSearch);
  }

  /* ---------- Contact form (mailto, no backend / no paid API) ---------- */
  var CONTACT_EMAIL = 'isptechbangladesh@gmail.com';

  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('cName').value.trim();
      var email = document.getElementById('cEmail').value.trim();
      var subject = document.getElementById('cSubject').value.trim();
      var message = document.getElementById('cMessage').value.trim();

      var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      var mailtoLink = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent('[ISP Tech BD] ' + subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailtoLink;
    });
  }

});
