// Wait for the page to load
document.addEventListener("DOMContentLoaded", function() {
  
  // Get the form element
  const form = document.getElementById("cv-form");

  // Listen for when the form is submitted
  form.addEventListener("submit", function(event) {
    event.preventDefault(); // Stop the form from refreshing the page

    // Get the values from the form fields
    const fullName = document.getElementById("full-name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const education = document.getElementById("education").value;
    const experience = document.getElementById("experience").value;
    const skills = document.getElementById("skills").value;



    //  // Show the CV preview box
    const cvPreview = document.getElementById("cv-preview");
    cvPreview.style.display = "block";

    // Put values into the preview
    document.getElementById("cv-name").textContent = fullName;
    document.getElementById("cv-email").textContent = email;
    document.getElementById("cv-phone").textContent = phone;
    document.getElementById("cv-education").textContent = education;
    document.getElementById("cv-experience").textContent = experience;
    document.getElementById("cv-skills").textContent = skills;

    alert("Form data has been submitted in the console!");
  });
  
  // Wait for the download button click
document.getElementById("download-btn").addEventListener("click", function () {
  const element = document.getElementById("cv-preview");
  
  html2pdf().from(element).save("My_CV.pdf");
});


  

  




});
