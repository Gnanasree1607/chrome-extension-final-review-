document.getElementById("analyze").addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { action: "analyzeBanner" }, async (response) => {

    if (!response || !response.text) {

      document.getElementById("score").innerText = "Score: -";
      document.getElementById("summary").innerText = "No cookie banner detected.";
      return;

    }

    let score = 0;

   if (response.hasConsent) score += 20;
   if (response.hasReject) score += 15;
   if (response.hasManage) score += 15;
   if (response.hasPrivacy) score += 15;
   if (response.hasPurpose) score += 20;
   if (response.hasDataUsage) score += 15;

    let summary = "";

    if (score >= 80) summary = "High DPDP compliance";
    else if (score >= 50) summary = "Moderate compliance";
    else summary = "Low compliance";

    document.getElementById("score").innerText =
      "Score: " + score + "/100";

    document.getElementById("summary").innerText = summary;

  });

});