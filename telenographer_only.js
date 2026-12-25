window.openTelenographerOnly = function () {
      return openPanel({ readOnly: false });
    };

if (typeof window !== "undefined") window.openTelenographer = openTelenographerOnly;
