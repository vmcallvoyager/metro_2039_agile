const formulier = document.querySelector("#vraagformulier");
const foutmelding = document.querySelector("#formulier-fout");
const melding = document.querySelector("#formulier-melding");

function toonFoutmelding() {
	if (formulier) {
		formulier.classList.remove("zichtbaar");
	}

	foutmelding.classList.remove("verborgen");
}

function toonFormulier() {
	foutmelding.classList.add("verborgen");
	formulier.classList.add("zichtbaar");
}

function toonMelding(tekst, goed) {
	melding.textContent = tekst;
	melding.classList.remove("verborgen");

	if (goed) {
		melding.classList.add("goed");
	} else {
		melding.classList.remove("goed");
	}
}

function controleerFormulier(event) {
	event.preventDefault();

	const naam = document.querySelector("#naam");
	const email = document.querySelector("#email");
	const vraag = document.querySelector("#vraag");
	const velden = [naam, email, vraag];
	let allesIngevuld = true;

	velden.forEach(function (veld) {
		if (veld.value.trim() === "") {
			veld.classList.add("fout");
			allesIngevuld = false;
		} else {
			veld.classList.remove("fout");
		}
	});

	if (!allesIngevuld) {
		toonMelding("Vul alle velden in: naam, e-mail en vraag.", false);
		return;
	}

	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
		email.classList.add("fout");
		toonMelding("Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.", false);
		return;
	}

	toonMelding("Bedankt " + naam.value.trim() + "! Je vraag is goed ingevuld.", true);
	formulier.reset();
}

if (formulier) {
	toonFormulier();
	formulier.addEventListener("submit", controleerFormulier);

	formulier.querySelectorAll("input, textarea").forEach(function (veld) {
		veld.addEventListener("input", function () {
			veld.classList.remove("fout");
		});
	});
} else {
	toonFoutmelding();
}
