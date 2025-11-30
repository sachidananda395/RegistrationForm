$(document).ready(function() {
    // Image preview functionality
    $('#profile_pic').change(function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                let img = $('#imagePreview').find('img');
                if (img.length === 0) {
                    img = $('<img>');
                    $('#imagePreview').html(img);
                }
                img.attr('src', e.target.result).show();
            }
            reader.readAsDataURL(file);
        }
    });

    // Form validation
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        // Reset error messages
        $('.error').text('');

        // Validate Name
        const name = $('#name').val().trim();
        if (name === '') {
            $('#nameError').text('Name is required');
            isValid = false;
        }

        // Validate Email
        const email = $('#email').val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            $('#emailError').text('Email is required');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#emailError').text('Please enter a valid email');
            isValid = false;
        }

        // Validate Phone
        const phone = $('#phone').val().trim();
        const phoneRegex = /^\d{10}$/;
        if (phone === '') {
            $('#phoneError').text('Phone number is required');
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            $('#phoneError').text('Please enter a valid 10-digit phone number');
            isValid = false;
        }

        // Validate Date of Birth
        const dob = $('#dob').val();
        if (dob === '') {
            $('#dobError').text('Date of birth is required');
            isValid = false;
        } else {
            const today = new Date();
            const birthDate = new Date(dob);
            const age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            
            if (age < 18) {
                $('#dobError').text('You must be at least 18 years old');
                isValid = false;
            }
        }

        // Validate Gender
        if (!$('input[name="gender"]:checked').length) {
            $('#genderError').text('Please select a gender');
            isValid = false;
        }

        // Validate Department
        if ($('#department').val() === '') {
            $('#deptError').text('Please select a department');
            isValid = false;
        }

        // Validate Address
        if ($('#address').val().trim() === '') {
            $('#addressError').text('Address is required');
            isValid = false;
        }

        // If form is valid, submit it
        if (isValid) {
            // Create FormData object to handle file upload
            const formData = new FormData(this);
            
            // Submit form via AJAX
            $.ajax({
                url: 'process.php',
                type: 'POST',
                data: formData,
                processData: false,
                contentType: false,
                success: function(response) {
                    try {
                        const result = JSON.parse(response);
                        if (result.success) {
                            window.location.href = 'display.php';
                        } else {
                            alert('Error: ' + result.message);
                        }
                    } catch (e) {
                        // If response is not JSON, just redirect
                        window.location.href = 'display.php';
                    }
                },
                error: function() {
                    alert('An error occurred while submitting the form. Please try again.');
                }
            });
        }
    });

    // Reset form
    $('button[type="reset"]').click(function() {
        $('.error').text('');
        $('#imagePreview img').hide();
    });
});