const items = document.querySelectorAll(".galerij-item");
const lightbox = document.querySelector("#lightbox");
const groteAfbeelding = document.querySelector("#lightbox-afbeelding");
const lightboxTekst = document.querySelector("#lightbox-tekst");
const downloadAllesKnop = document.querySelector("#download-alles");

let huidigeAfbeelding = 0;
let startX = 0;

function openAfbeelding(nummer) {
	const item = items[nummer];
	const afbeelding = item.querySelector("img");
	const titel = item.querySelector(".galerij-naam").textContent;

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
	item.querySelector(".galerij-foto").innerHTML = '<div class="placeholder">Deze afbeelding is momenteel niet beschikbaar.</div>';
}

function toonDownloadFout(item) {
	item.querySelector(".download-fout").classList.remove("verborgen");
}

function downloadAfbeelding(item) {
	if (item.classList.contains("niet-beschikbaar")) {
		toonDownloadFout(item);
		return;
	}

	const afbeelding = item.querySelector("img");
	const link = document.createElement("a");

	link.href = afbeelding.src;
	link.download = "metro-2039-" + afbeelding.src.split("/").pop();
	link.target = "_blank";
	document.body.appendChild(link);
	link.click();
	link.remove();
}

function downloadAlles() {
	items.forEach(function (item, nummer) {
		setTimeout(function () {
			downloadAfbeelding(item);
		}, nummer * 400);
	});
}

items.forEach(function (item, nummer) {
	const foto = item.querySelector(".galerij-foto");
	const afbeelding = item.querySelector("img");

	if (afbeelding.complete && afbeelding.naturalWidth === 0) {
		toonPlaceholder(item);
	}

	afbeelding.addEventListener("error", function () {
		toonPlaceholder(item);
	});

	foto.addEventListener("click", function () {
		if (!item.classList.contains("niet-beschikbaar")) {
			openAfbeelding(nummer);
		}
	});

	item.querySelector(".download-knop").addEventListener("click", function () {
		downloadAfbeelding(item);
	});
});

downloadAllesKnop.addEventListener("click", downloadAlles);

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
