function extractConsentText() {

let elements = document.querySelectorAll("div");

let consentText = "";

elements.forEach(el => {

let text = el.innerText.toLowerCase();

if (
text.includes("cookie") ||
text.includes("consent") ||
text.includes("privacy")
) {
consentText += el.innerText + "\n";
}

});

return consentText;

}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

if (request.action === "extractConsent") {

const text = extractConsentText();

sendResponse({ consentText: text });

}

});