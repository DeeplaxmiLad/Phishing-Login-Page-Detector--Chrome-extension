// (() => {
//   let score = 0;
//   const url = window.location.href;
//   const domain = window.location.hostname;

//   // password field
//   if (document.querySelector("input[type='password']")) score += 2;

//   // external form action
//   document.querySelectorAll("form").forEach(form => {
//     if (form.action && !form.action.includes(domain)) score += 3;
//   });

//   // suspicious keywords
//   ["login", "verify", "secure", "account", "signin"].forEach(word => {
//     if (url.toLowerCase().includes(word)) score += 1;
//   });

//   // HTTP check
//   if (!url.startsWith("https://")) score += 2;

//   // IP address URL
//   if (/^\d+\.\d+\.\d+\.\d+$/.test(domain)) score += 3;

//   const isSuspicious = score >= 5;

//   // banner
//   const banner = document.createElement("div");
//   banner.style.position = "fixed";
//   banner.style.top = "0";
//   banner.style.left = "0";
//   banner.style.right = "0";
//   banner.style.zIndex = "999999";
//   banner.style.padding = "10px";
//   banner.style.textAlign = "center";
//   banner.style.fontSize = "16px";
//   banner.style.fontWeight = "bold";

//   if (isSuspicious) {
//     banner.style.background = "#ff4d4d";
//     banner.style.color = "white";
//     banner.textContent = "⚠ WARNING: This page looks like a FAKE / PHISHING login page!";
//   } else {
//     banner.style.background = "#4CAF50";
//     banner.style.color = "white";
//     banner.textContent = "✅ SAFE: This page appears to be a legitimate login page.";
//   }

//   document.body.prepend(banner);
// })();



// New Code with timer 

(() => {
  let score = 0;
  const url = window.location.href;
  const domain = window.location.hostname;

  // password field
  if (document.querySelector("input[type='password']")) score += 2;

  // external form action
  document.querySelectorAll("form").forEach(form => {
    if (form.action && !form.action.includes(domain)) score += 3;
  });

  // suspicious keywords
  ["login", "verify", "secure", "account", "signin"].forEach(word => {
    if (url.toLowerCase().includes(word)) score += 1;
  });

  // HTTP check
  if (!url.startsWith("https://")) score += 2;

  // IP address URL
  if (/^\d+\.\d+\.\d+\.\d+$/.test(domain)) score += 3;

  const isSuspicious = score >= 5;

  // banner
  const banner = document.createElement("div");
  banner.style.position = "fixed";
  banner.style.top = "0";
  banner.style.left = "0";
  banner.style.right = "0";
  banner.style.zIndex = "999999";
  banner.style.padding = "10px";
  banner.style.textAlign = "center";
  banner.style.fontSize = "16px";
  banner.style.fontWeight = "bold";

  if (isSuspicious) {
    banner.style.background = "#ff4d4d";
    banner.style.color = "white";
    banner.textContent = "⚠ WARNING: This page looks like a FAKE / PHISHING login page!";
  } else {
    banner.style.background = "#4CAF50";
    banner.style.color = "white";
    banner.textContent = "✅ SAFE: This page appears to be a legitimate login page.";
  }

  document.body.prepend(banner);

  // ⏱ TIMER → auto remove banner after 6 seconds
  setTimeout(() => {
    banner.remove();
  }, 6000); // 6000 ms = 6 seconds

})();
