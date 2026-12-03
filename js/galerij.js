const items = document.querySelectorAll(".galerij-item");
const lightbox = document.querySelector("#lightbox");
const groteAfbeelding = document.querySelector("#lightbox-afbeelding");
const lightboxTekst = document.querySelector("#lightbox-tekst");

let huidigeAfbeelding = 0;
let startX = 0;

function openAfbeelding(nummer) {
	const item = items[nummer];
	const afbeelding = item.querySelector("img");
	const titel = item.querySelector("figcaption").textContent;

	huidigeAfbeelding = nummer;
	groteAfbeelding.src = afbeelding.src;
	groteAfbeelding.alt = afbeelding.alt;
	lightboxTekst.textContent = titel + " (" + (nummer + 1) + " / " + items.length + ")";

	lightbox.classList.add("open");
	document.body.style.overflow = "hidden";
}

function sluitAfbeelding() {
	lightbox.classList.remove("open");
	document.body.style.overflow = "";
}

function andereAfbeelding(stap) {
	let nummer = huidigeAfbeelding;

	for (let i = 0; i < items.length; i++) {
		nummer = (nummer + stap + items.length) % items.length;

		if (!items[nummer].classList.contains("niet-beschikbaar")) {
			openAfbeelding(nummer);
			return;
		}
	}
}

function toonPlaceholder(item) {
	item.classList.add("niet-beschikbaar");
	item.innerHTML = '<div class="placeholder">Deze afbeelding is momenteel niet beschikbaar.</div>';
}

items.forEach(function (item, nummer) {
	const afbeelding = item.querySelector("img");

	if (afbeelding.complete && afbeelding.naturalWidth === 0) {
		toonPlaceholder(item);
	}

	afbeelding.addEventListener("error", function () {
		toonPlaceholder(item);
	});

	item.addEventListener("click", function () {
		if (!item.classList.contains("niet-beschikbaar")) {
			openAfbeelding(nummer);
		}
	});
});

document.querySelector("#lightbox-sluit").addEventListener("click", sluitAfbeelding);

document.querySelector("#lightbox-vorige").addEventListener("click", function () {
	andereAfbeelding(-1);
});

document.querySelector("#lightbox-volgende").addEventListener("click", function () {
	andereAfbeelding(1);
});

lightbox.addEventListener("click", function (event) {
	if (event.target === lightbox) {
		sluitAfbeelding();
	}
});

document.addEventListener("keydown", function (event) {
	if (!lightbox.classList.contains("open")) {
		return;
	}

	if (event.key === "Escape") {
		sluitAfbeelding();
	} else if (event.key === "ArrowRight") {
		andereAfbeelding(1);
	} else if (event.key === "ArrowLeft") {
		andereAfbeelding(-1);
	}
});

lightbox.addEventListener("touchstart", function (event) {
	startX = event.touches[0].clientX;
});

lightbox.addEventListener("touchend", function (event) {
	const verschil = event.changedTouches[0].clientX - startX;

	if (verschil > 50) {
		andereAfbeelding(-1);
	} else if (verschil < -50) {
		andereAfbeelding(1);
	}
});
