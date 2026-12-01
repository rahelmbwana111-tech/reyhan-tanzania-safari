const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const country = document.getElementById("country").value;
  const experience = document.getElementById("experience").value;
  const people = document.getElementById("people").value;
  const travelDate = document.getElementById("travelDate").value;
  const message = document.getElementById("message").value;

  const whatsappNumber = "255763112146";

  const bookingMessage =
    "Safari Booking Inquiry%0A%0A" +
    "Name: " + encodeURIComponent(name) + "%0A" +
    "Email: " + encodeURIComponent(email) + "%0A" +
    "Country: " + encodeURIComponent(country) + "%0A" +
    "Experience: " + encodeURIComponent(experience) + "%0A" +
    "Travelers: " + encodeURIComponent(people) + "%0A" +
    "Travel Date: " + encodeURIComponent(travelDate) + "%0A" +
    "Message: " + encodeURIComponent(message);

  const whatsappLink =
    "https://wa.me/" + whatsappNumber + "?text=" + bookingMessage;

  window.open(whatsappLink, "_blank");
});
