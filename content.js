chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  if (request.action === "analyzeBanner") {

    setTimeout(() => {

      let bannerText = "";

      // DPDP flags
      let hasConsent = false;
      let hasReject = false;
      let hasManage = false;
      let hasPrivacy = false;
      let hasPurpose = false;
      let hasDataUsage = false;

      // 🔥 More elements included
      const elements = document.querySelectorAll(
        "div, section, aside, dialog, footer, p, span"
      );

      elements.forEach((el) => {

        const text = el.innerText;
        if (!text) return;

        const lower = text.toLowerCase();

        // 🔥 Broader detection
        if (
          lower.includes("cookie") ||
          lower.includes("consent") ||
          lower.includes("privacy") ||
          lower.includes("we use") ||
          lower.includes("your data")
        ) {

          bannerText += " " + text;

          // ✅ Consent
          if (
            lower.includes("accept") ||
            lower.includes("agree") ||
            lower.includes("allow")
          ) hasConsent = true;

          // ✅ Reject / Withdraw
          if (
            lower.includes("reject") ||
            lower.includes("decline") ||
            lower.includes("deny") ||
            lower.includes("opt out")
          ) hasReject = true;

          // ✅ Manage preferences
          if (
            lower.includes("manage") ||
            lower.includes("preferences") ||
            lower.includes("settings") ||
            lower.includes("customize") ||
            lower.includes("choices")
          ) hasManage = true;

          // ✅ Privacy
          if (lower.includes("privacy")) hasPrivacy = true;

          // ✅ Purpose
          if (
            lower.includes("purpose") ||
            lower.includes("marketing") ||
            lower.includes("analytics") ||
            lower.includes("personalization")
          ) hasPurpose = true;

          // ✅ Data usage
          if (
            lower.includes("tracking") ||
            lower.includes("data") ||
            lower.includes("collect") ||
            lower.includes("process")
          ) hasDataUsage = true;
        }

      });

      // 🔥 ALSO CHECK BUTTONS (VERY IMPORTANT)
      const buttons = document.querySelectorAll("button, a");

      buttons.forEach((btn) => {

        const text = btn.innerText?.toLowerCase();
        if (!text) return;

        if (text.includes("accept")) hasConsent = true;
        if (text.includes("reject") || text.includes("decline")) hasReject = true;
        if (
          text.includes("manage") ||
          text.includes("settings") ||
          text.includes("preferences")
        ) hasManage = true;

      });

      sendResponse({
        text: bannerText,
        hasConsent,
        hasReject,
        hasManage,
        hasPrivacy,
        hasPurpose,
        hasDataUsage
      });

    }, 5000); // 🔥 Increased delay

    return true;
  }

});