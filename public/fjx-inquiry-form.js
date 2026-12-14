(function () {
  var ENDPOINT = "https://olqkgonzcpcxfsbgciqb.supabase.co/functions/v1/send-inquiry";
  document.addEventListener("submit", async function (event) {
    var form = event.target;
    if (!form || !form.matches("[data-fjx-inquiry-form]")) return;
    event.preventDefault();
    var button = form.querySelector('button[type="submit"]');
    var status = form.querySelector("[data-fjx-inquiry-status]");
    var data = new FormData(form);
    var payload = Object.fromEntries(data.entries());
    payload.page_url = window.location.href;
    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "";
    try {
      var response = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      var result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Unable to send your inquiry.");
      form.reset();
      status.textContent = result.message || "Thank you. Your inquiry has been sent.";
    } catch (error) {
      status.textContent = error && error.message ? error.message : "Unable to send your inquiry. Please email sales@fjxstudio.com.";
    } finally {
      button.disabled = false;
      button.textContent = "Submit Inquiry";
    }
  });
})();