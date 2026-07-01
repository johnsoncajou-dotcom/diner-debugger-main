// location input from user to see close location on the footer
function showLocation(e) {
	e.preventDefault();
	$("#modal2").modal();
	// modal 2 in the footer of each page
	let location = document.getElementById("location").value;
	//  the user input
	let modalLabel = document.getElementById("modalLabel");
	//  the label on the modal
	modalLabel.innerText = "";
	modalLabel.append(" " + location);
	//  taking the value from user input to see if a location is near them
	let $ul = $(".locationNearYou");
	if (location === "20500") {
		$ul.append(
			'<li class="text-dark">' +
				"1600 Pennsylvania Ave, Washington, DC 20500" +
				"</li>"
		);
	} else if (location === "94107") {
		$ul.append(
			'<li class="text-dark">' +
				"555 Neverland Dr, San Francisco, CA 94107" +
				"</li>"
		);
	} else {
		$ul.append(
			'<li class="text-dark">' +
				"Sorry, there is no location close to you." +
				"</li>"
		);
	}
}
function reload(e) {
	e.preventDefault();
	window.location.reload();
	window.localStorage.clear();
}