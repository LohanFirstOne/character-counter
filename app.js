/**
 * @type {HTMLTextAreaElement}
 */
const $area = document.querySelector("#TxT");

/**
 * @type {HTMLParagraphElement}
 */
const $Charact = document.querySelector("#countCharact");
const $Word = document.querySelector("#countWord");
const $Sent = document.querySelector("#countSent");

/**
 * @type {HTMLInputElement}
 */
const $checkExcludeSpaces = document.querySelector("#exclude-spaces");

$area.addEventListener("input", () => {
	// $area.value <=> "design"[2]

	let totalCharacters = 0;
        let totalMots = 0;

	for (let i = 0; i < $area.value.length; i++) {
		const lettre = $area.value[i]; // "z"

		if ($checkExcludeSpaces.checked === true) {
			if (lettre !== " ") {
				// " " !== " "
				totalCharacters++;
			}
		} else {
			totalCharacters++;
		}

                if (lettre === " ") {
                        totalMots++
                }

                if ( )
		//totalCharacters = totalCharacters + 1;
	}

	$Charact.textContent = totalCharacters;
});
