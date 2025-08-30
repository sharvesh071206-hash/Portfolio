function handleSubmit(event) {
    event.preventDefault();

    // Get user input
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    // Display an alert (in a real application, this would be sent to a server)
    alert(`Thank you for reaching out, ${name}! Your information has been received:
        \nEmail: ${email}
        \nPhone: ${phone}`);
    
    // Reset the form
    document.getElementById("contactForm").reset();
}