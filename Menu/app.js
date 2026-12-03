(() => {
  const sourceSheets = window.MENU_DATA || [];
  const PAGE_ITEM_LIMIT = 16;
  const FIRST_MENU_PAGE = 2;
  const bookElement = document.getElementById("flipbook");
  const $book = $(bookElement);
  const pageRecords = [];
  let searchQuery = "";

  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  function recordPage(record) {
    pageRecords.push(record);
    record.number = pageRecords.length;
    return record;
  }

  function paginate() {
    recordPage({ type: "blank", label: "" });
    sourceSheets.forEach((sheet, sheetIndex) => {
      let number = 0;
      sheet.sections.forEach(section => section.items.forEach(item => { item.no = String(++number); }));
      let sections = [];
      let pageUnits = 2;
      let categoryPageCount = 0;
      const addPage = () => {
        if (!sections.length) return;
        recordPage({ type: "menu", sheet, sheetIndex, sections, showTitle: categoryPageCount === 0 });
        categoryPageCount += 1;
        sections = [];
        pageUnits = 2;
      };
      sheet.sections.forEach(section => {
        let offset = 0;
        while (offset < section.items.length) {
          const showHeading = offset === 0;
          let headingUnits = showHeading && sections.length > 0 ? 2 : 0;
          if (pageUnits + headingUnits + 1 > PAGE_ITEM_LIMIT) {
            addPage();
            headingUnits = 0;
          }
          const take = Math.min(PAGE_ITEM_LIMIT - pageUnits - headingUnits, section.items.length - offset);
          if (take <= 0) {
            addPage();
            continue;
          }
          sections.push({ name: section.name, showHeading: offset === 0, items: section.items.slice(offset, offset + take) });
          pageUnits += headingUnits + take;
          offset += take;
        }
      });
      addPage();
    });

  }

  function itemMarkup(item) {
    const prices = item.prices.map((price, index) => {
      const display = price === "-" ? "—" : price;
      return `<span class="price-cell"><span class="price${price === "-" ? " price-unavailable" : ""}">${escapeHtml(display)}</span></span>`;
    }).join("");
    const itemNo = item.no && item.no !== "-" ? `<span class="item-no">${escapeHtml(item.no)}</span>` : "";
    return `<li class="menu-row" data-item-name="${escapeHtml(item.name)}"><span class="item-name">${itemNo}${escapeHtml(item.name)}</span><span class="prices">${prices}</span></li>`;
  }

  function menuMarkup(record) {
    const hasSizes = record.sheet.name !== "Rotis";
    const priceHeading = hasSizes ? `<div class="prices price-head"><span>FULL</span><span>HALF</span></div>` : `<div class="prices price-head"><span>PRICE</span></div>`;
    const firstSection = record.sections[0];
    const topHeading = firstSection && firstSection.showHeading
      ? `<h3 class="section-heading">${escapeHtml(firstSection.name)}</h3>`
      : "";
    const sections = record.sections.map(section => {
      const heading = section.showHeading && section !== firstSection ? `<h3 class="section-heading">${escapeHtml(section.name)}</h3>` : "";
      return `<section class="menu-section">${heading}<ul class="menu-rows">${section.items.map(item => itemMarkup(item)).join("")}</ul></section>`;
    }).join("");
    const title = record.showTitle
      ? `<h2 class="menu-title">${escapeHtml(record.sheet.name)}</h2>`
      : `<h2 class="menu-title menu-title-spacer" aria-hidden="true"></h2>`;
    return `<article class="menu-page"><header class="menu-page-header">${title}</header><div class="section-heading-slot">${topHeading}${priceHeading}</div>${sections}</article>`;
  }

  function pageMarkup(record) {
    if (record.type === "blank") return `<div class="blank-page" aria-hidden="true"></div>`;
    return menuMarkup(record);
  }

  function buildPages() {
    paginate();
    bookElement.innerHTML = pageRecords.map(record => {
      const label = record.label ?? record.sheet?.name ?? "";
      return `<div class="page" data-book-page="${record.number}" data-page-label="${escapeHtml(label)}" data-sheet-index="${record.sheetIndex ?? ""}">${pageMarkup(record)}</div>`;
    }).join("");
  }

  function dimensions() {
    // Keep this in sync with the landing page's 868px booklet breakpoint.
    const single = window.matchMedia("(max-width: 868px)").matches;
    if (single) {
      const width = Math.min(520, Math.max(280, window.innerWidth - 24));
      const height = 632;
      return { display: "single", width, height };
    }
    const width = Math.min(1280, Math.max(560, window.innerWidth - 48));
    return { display: "double", width, height: 632 };
  }

  function initBook() {
    const size = dimensions();
    $book.turn({
      width: size.width,
      height: size.height,
      display: size.display,
      page: FIRST_MENU_PAGE,
      duration: 850,
      gradients: false,
      acceleration: false,
      autoCenter: true,
      turnCorners: "bl,br"
    });
    bookElement.querySelectorAll(".page").forEach(page => {
      $(page).flip("options", { cornerSize: 0 }).flip("hover", false);
    });
  }

  buildPages();
  initBook();

  let lastPageCentered = false;
  let aligningLastPage = false;
  const singlePageWidth = () => Math.min(520, Math.max(280, window.innerWidth - 24));

  function alignFinalPage(page) {
    if (aligningLastPage || dimensions().display !== "double") return;
    const lastPage = pageRecords.length;
    const visiblePages = $book.turn("view", page);
    const shouldCenter = lastPageCentered
      ? page >= lastPage - 1
      : visiblePages.includes(lastPage);
    const targetDisplay = shouldCenter ? "single" : "double";
    if (shouldCenter === lastPageCentered && $book.turn("display") === targetDisplay) return;

    aligningLastPage = true;
    lastPageCentered = shouldCenter;
    const size = dimensions();
    if ($book.turn("display") !== targetDisplay) $book.turn("display", targetDisplay);
    $book.turn("size", shouldCenter ? singlePageWidth() : size.width, size.height);
    const targetPage = shouldCenter ? lastPage : page;
    if ($book.turn("page") !== targetPage) $book.turn("page", targetPage);
    aligningLastPage = false;
  }

  $book.on("turned.menuFinalPage", (event, page) => alignFinalPage(page));

  function applySearch() {
    const query = searchQuery.toLocaleLowerCase();
    let firstMatch = null;
    bookElement.querySelectorAll(".menu-row[data-item-name]").forEach(row => {
      const matches = Boolean(query) && row.dataset.itemName.toLocaleLowerCase().includes(query);
      row.classList.toggle("search-match", matches);
      if (matches && !firstMatch) firstMatch = row;
    });
    if (query && firstMatch) {
      const pageElement = firstMatch.closest(".page");
      const pageNumber = Number(pageElement?.dataset.bookPage);
      if (pageNumber) $book.turn("page", pageNumber);
    }
    window.parent.postMessage({ type: "menu-search-result", query: searchQuery, found: Boolean(firstMatch) }, "*");
  }

  window.addEventListener("message", event => {
    if (event.source !== window.parent || event.data?.type !== "menu-search") return;
    searchQuery = String(event.data.query || "").trim();
    applySearch();
  });

  const requestBookClose = () => window.parent.postMessage({ type: "menu-close-book" }, "*");
  const visiblePages = () => $book.turn("view").filter(page => page > 0);
  const turnPrevious = () => {
    if (visiblePages()[0] > FIRST_MENU_PAGE) $book.turn("previous");
  };
  const turnNext = () => {
    if ($book.turn("page") < pageRecords.length) $book.turn("next");
    else requestBookClose();
  };

  const turnFromX = (clientX, target) => {
    const clickedPage = target?.closest?.(".page");
    if (Number(clickedPage?.dataset.bookPage) === pageRecords.length) {
      requestBookClose();
      return;
    }
    if ($book.turn("animating")) $book.turn("stop");
    const bounds = bookElement.getBoundingClientRect();
    // In single-page mode the entire visible page is the forward-turn target.
    // Splitting it in half made clicks on the left side try to go backward,
    // which is especially confusing on the opening menu page.
    const clickedRight = dimensions().display === "single"
      || clientX >= bounds.left + bounds.width / 2;
    if (clickedRight) turnNext();
    else turnPrevious();
  };

  let pointerStart = null;
  let lastPointerTurnAt = -Infinity;
  window.addEventListener("pointerdown", event => {
    if (!bookElement.contains(event.target) || !event.isPrimary || event.button !== 0) return;
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }, true);
  window.addEventListener("pointerup", event => {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;
    const start = pointerStart;
    pointerStart = null;
    if (!bookElement.contains(event.target) || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) return;
    lastPointerTurnAt = performance.now();
    turnFromX(event.clientX, event.target);
  }, true);
  window.addEventListener("pointercancel", () => { pointerStart = null; }, true);
  window.addEventListener("click", event => {
    if (!bookElement.contains(event.target)) return;
    if (performance.now() - lastPointerTurnAt > 400) turnFromX(event.clientX, event.target);
  }, true);
  window.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") turnNext();
    if (event.key === "ArrowLeft") turnPrevious();
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
        const size = dimensions();
        const page = $book.turn("page");
        if ($book.turn("display") !== size.display) $book.turn("display", size.display);
        $book.turn("size", size.width, size.height);
        lastPageCentered = false;
        alignFinalPage(Math.min(page, pageRecords.length));
    }, 120);
  });
})();
