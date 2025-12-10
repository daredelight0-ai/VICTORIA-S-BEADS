// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get all the necessary elements from the DOM
    const menuToggle = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('close-btn');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    const sidebarLinks = document.querySelectorAll('.sidebar ul li a');
    const whatsappButton = document.getElementById('whatsapp-order');

    // --- NEW ELEMENTS FOR EMAILJS INTEGRATION ---
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    // ------------------------------------------

    // Function to open the sidebar
    function openSidebar() {
        sidebar.classList.add('active');
        // On mobile, we don't shift the content, but you might want an overlay
        if (window.innerWidth > 768) {
            mainContent.classList.add('shifted');
        }
    }

    // Function to close the sidebar
    function closeSidebar() {
        sidebar.classList.remove('active');
        mainContent.classList.remove('shifted');
    }

    // --- Event Listeners (Existing Functionality) ---

    // 1. Open sidebar when menu button is clicked
    if (menuToggle) {
        menuToggle.addEventListener('click', openSidebar);
    }

    // 2. Close sidebar when close button is clicked
    if (closeBtn) {
        closeBtn.addEventListener('click', closeSidebar);
    }

    // 3. Close sidebar when a link inside it is clicked (good for mobile)
    sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });

    // 4. Handle WhatsApp button click
    if (whatsappButton) {
        whatsappButton.addEventListener('click', () => {
            // Your phone number with country code (e.g., 256 for Uganda)
            const phoneNumber = '256757802099';
           
            // Default message
            const message = encodeURIComponent("Hello Victoria, I'm interested in your bead products and would like to place an order.");
           
            // Create the WhatsApp link
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
           
            // Open the link in a new tab
            window.open(whatsappURL, '_blank');
        });
    }

    // --- NEW: EmailJS Integration Logic ---

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Crucial: Stop the browser from submitting the form conventionally
           
            // Display 'Sending...' status
            formMessage.textContent = 'Sending message...';
            formMessage.style.color = 'orange';

            // Your specific EmailJS IDs
            const SERVICE_ID = 'service_l8axaz4';
            const TEMPLATE_ID = 'template_tmt06l2';

            // !!! REPLACE 'YOUR_PUBLIC_KEY' with your actual EmailJS Public Key !!!
            // Note: This key is used again here for the sendForm call.
            const PUBLIC_KEY = 'JUKPlqFPmSN7Iew6p';
           
            // Use emailjs.sendForm to send the data
            emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this, PUBLIC_KEY)
                .then(() => {
                    // Success callback
                    formMessage.textContent = 'Message sent successfully! Thank you.';
                    formMessage.style.color = 'green';
                    contactForm.reset(); // Clear the form fields upon success
                }, (error) => {
                    // Error callback
                    formMessage.textContent = 'Failed to send message. Please try again or use WhatsApp.';
                    formMessage.style.color = 'red';
                    console.error('EmailJS Error:', error);
                });
        });
    }

});
