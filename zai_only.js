(function () {
  "use strict";
  const K = 10;
  const DOMAINS = Object.freeze([
    "All Countries", "All Sciences", "All Languages", "All Platforms", "All Knowledge",
    "Technology", "Security", "Business", "Trade", "Jobs", "Agriculture", "Transport",
    "Energy", "Health", "Food", "Sports", "Home", "Ocean", "Space", "Forest",
    "Religion", "Art", "Music", "Money", "School", "Family", "Children",
    "Law", "Culture", "History", "Politics", "Geography", "Weather", "News"
  ]);

  const CORE_ENGINE = Object.freeze({
    id: "ZAI_INBUILT_SEALED_V1",
    constantK: K,
    invariant: "7(6.85+3.15)=70",
    zUc: 0.497,
    domains: DOMAINS,
    getDomainCount: () => DOMAINS.length
  });

  Object.defineProperty(window, "ZAI_CORE_SEALED", {
    value: CORE_ENGINE,
    writable: false,
    configurable: false
  });
})();
