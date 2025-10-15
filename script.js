document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("loginForm");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const showHide = document.getElementById("show-hide");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");

    form.addEventListener("submit", function(event) {
        event.preventDefault();// para que no se recargue la página
        validateForm();
    })

    email.addEventListener("blur", function() {
        // blur es para cuando se dejo de escribir
        validateEmail(email);
    })

    email.addEventListener("change", function() {
        // change es para cuando se cambia el valor
        clearError(emailError);
    })

    password.addEventListener("change", function() {
        // change es para cuando se cambia el valor
        clearError(passwordError);
    })

    confirmPassword.addEventListener("change", function() {
        clearError(confirmPasswordError);
    })

    showHide.addEventListener("click", function() {
        if (password.type === "password") {
            password.type = "text";
            confirmPassword.type = "text";
        } else {
            password.type = "password";
            confirmPassword.type = "password";
        }
    })
    function validateForm(){
        const isValidEmail = validateEmail(email);
        const isValidPassword = validatePassword(password);
        const isValidPasswordMatch = validatePasswordMatch(password, confirmPassword);

        if(isValidEmail && isValidPassword && isValidPasswordMatch){
            saveToLocalStorage(email);
            alert("Has ingresado con exito");
        }
    }
    
    function validateEmail(email) {
        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        const emailValue = email.value.trim();// para quitar los espacios en blanco

        if (!emailRegex.test(emailValue)) {
            showError(emailError, "Ingresa un mail válido");
            return false;
        } else {
            emailError.innerHTML = "";
            return true;
        }
    }

    function validatePassword(password) {
        const passwordValue = password.value.trim();
    
        if (passwordValue.length < 8) {
            showError(passwordError, "La contraseña debe tener al menos 8 caracteres");
            return false;
        } else {
            passwordError.innerHTML = "";
            return true;
        }
    }

    function validatePasswordMatch(password, confirmPassword) {
        const passwordValue = password.value.trim();
        const confirmPasswordValue = confirmPassword.value.trim();
    
        if (passwordValue !== confirmPasswordValue) {
            showError(confirmPasswordError, "Las contraseñas no coinciden");
            return false;
        } else {
            confirmPasswordError.innerHTML = "";
            return true;
        }
    }
    
    function showError(errorElement, message) {
        errorElement.innerHTML = message;
        errorElement.style.display = "block";
    }

    function clearError(element) {
        element.innerHTML = "";
        element.style.display = "none";
    }

    function saveToLocalStorage(email) {
        const emailValue = document.getElementById("email").value;
        localStorage.setItem("email", emailValue);
        const body= bodyBuilderJSON();
        console.log(body);
    }
    
    function bodyBuilderJSON() {
        return {
            "email": email.value,
            "password": password.value
        }
    }
})