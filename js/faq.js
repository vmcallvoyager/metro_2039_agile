const formulier = document.querySelector("#vraagformulier");
const foutmelding = document.querySelector("#formulier-fout");
const melding = document.querySelector("#formulier-melding");
const bevestiging = document.querySelector("#verzend-bevestiging");
const verzendFout = document.querySelector("#verzend-fout");
const verstuurKnop = document.querySelector("#verstuur-knop");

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

function verbergMeldingen() {
	melding.classList.add("verborgen");
	bevestiging.classList.add("verborgen");
	verzendFout.classList.add("verborgen");
}

function toonVerzendFout() {
	verzendFout.classList.remove("verborgen");
}

function verstuurVraag(naam, email, vraag) {
	verstuurKnop.disabled = true;
	verstuurKnop.textContent = "Bezig met versturen...";

	setTimeout(function () {
		verstuurKnop.disabled = false;
		verstuurKnop.textContent = "Versturen";

		if (!navigator.onLine) {
			toonVerzendFout();
			return;
		}

		try {
			const vragen = JSON.parse(localStorage.getItem("vragen")) || [];
			vragen.push({ naam: naam, email: email, vraag: vraag });
			localStorage.setItem("vragen", JSON.stringify(vragen));
		} catch (fout) {
			toonVerzendFout();
			return;
		}

		bevestiging.textContent = "Bedankt " + naam + "! Je vraag is ontvangen. We sturen het antwoord naar " + email + ".";
		bevestiging.classList.remove("verborgen");
		formulier.reset();
	}, 1000);
}

function controleerFormulier(event) {
	event.preventDefault();
	verbergMeldingen();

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

	verstuurVraag(naam.value.trim(), email.value.trim(), vraag.value.trim());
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
