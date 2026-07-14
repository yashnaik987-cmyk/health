document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('feedbackForm');
    const formWrapper = document.getElementById('formWrapper');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.getElementById('submitBtn');
    const resetBtn = document.getElementById('resetBtn');

    // Set today's date as max date for the visit date input
    const dateInput = document.getElementById('visitDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('max', today);

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent actual form submission

        // Add loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate network request (e.g., sending data to server)
        setTimeout(() => {
            // Hide form and show success message
            formWrapper.classList.add('hidden');
            
            setTimeout(() => {
                formWrapper.style.display = 'none';
                successMessage.classList.add('visible');
            }, 400); // Wait for fade out transition

            // Reset button state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }, 1200); // Simulated delay of 1.2s
    });

    resetBtn.addEventListener('click', () => {
        // Reset form fields
        form.reset();

        // Hide success message and show form
        successMessage.classList.remove('visible');
        
        setTimeout(() => {
            successMessage.style.display = 'none';
            formWrapper.style.display = 'block';
            
            setTimeout(() => {
                formWrapper.classList.remove('hidden');
            }, 50); // Small delay to allow display:block to apply before animating opacity
        }, 500);
    });
});
