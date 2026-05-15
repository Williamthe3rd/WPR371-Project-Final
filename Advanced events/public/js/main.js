// ======================================
// ACTIVE NAVIGATION LINK
// ======================================

const currentPath =
    window.location.pathname;

document
    .querySelectorAll('a')
    .forEach(link => {

        const href =
            link.getAttribute('href');

        if(href === currentPath){

            link.style.color =
                '#c8973a';

        }

    });

// ======================================
// BUTTON HOVER ANIMATION
// ======================================

document
    .querySelectorAll('button')
    .forEach(button => {

        button.addEventListener(
            'mouseenter',
            () => {

                button.style.transform =
                    'scale(1.03)';

                button.style.transition =
                    '0.2s ease';

            }
        );

        button.addEventListener(
            'mouseleave',
            () => {

                button.style.transform =
                    'scale(1)';

            }
        );

    });

// ======================================
// CONTACT FORM
// ======================================

const contactForm =
    document.querySelector(
        'form[action="/contact"]'
    );

if(contactForm){

    const textarea =
        contactForm.querySelector(
            'textarea'
        );

    if(textarea){

        const counter =
            document.createElement('div');

        counter.style.color =
            '#888';

        counter.style.fontSize =
            '0.8rem';

        counter.style.marginTop =
            '8px';

        textarea.parentNode.appendChild(
            counter
        );

        function updateCounter(){

            counter.innerText =
                `${textarea.value.length}/500 characters`;

        }

        textarea.addEventListener(
            'input',
            updateCounter
        );

        updateCounter();

    }

    contactForm.addEventListener(
        'submit',
        function(){

            alert(
                'Message sent successfully!'
            );

        }
    );

}

// ======================================
// LOGIN FORM
// ======================================

const loginForm =
    document.getElementById(
        'loginForm'
    );

if(loginForm){

    loginForm.addEventListener(
        'submit',
        function(e){

            const email =
                loginForm.querySelector(
                    'input[name="email"]'
                ).value.trim();

            const password =
                loginForm.querySelector(
                    'input[name="password"]'
                ).value.trim();

            if(!email || !password){

                e.preventDefault();

                alert(
                    'Please fill in all login fields'
                );

                return;

            }

        }
    );

}

// ======================================
// REGISTER FORM
// ======================================

const registerForm =
    document.getElementById(
        'registerForm'
    );

if(registerForm){

    registerForm.addEventListener(
        'submit',
        function(e){

            const password =
                registerForm.querySelector(
                    'input[name="password"]'
                ).value;

            const confirmPassword =
                registerForm.querySelector(
                    'input[name="confirmPassword"]'
                );

            // =========================
            // PASSWORD LENGTH
            // =========================

            if(password.length < 8){

                e.preventDefault();

                alert(
                    'Password must be at least 8 characters'
                );

                return;

            }

            // =========================
            // PASSWORD STRENGTH
            // =========================

            const strongPassword =
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

            if(
                !strongPassword.test(password)
            ){

                e.preventDefault();

                alert(
                    'Password must contain uppercase, lowercase and a number'
                );

                return;

            }

            // =========================
            // CONFIRM PASSWORD
            // =========================

            if(confirmPassword){

                if(

                    password !==
                    confirmPassword.value

                ){

                    e.preventDefault();

                    alert(
                        'Passwords do not match'
                    );

                    return;

                }

            }

        }
    );

}

// ======================================
// PASSWORD TOGGLE
// ======================================

document
    .querySelectorAll('.toggle-password')
    .forEach(button => {

        button.addEventListener(
            'click',
            function(){

                const input =
                    document.querySelector(

                        this.dataset.target

                    );

                if(!input) return;

                if(

                    input.type === 'password'

                ){

                    input.type = 'text';

                    this.innerHTML =
                        '<i class="bi bi-eye-slash"></i>';

                }
                else{

                    input.type = 'password';

                    this.innerHTML =
                        '<i class="bi bi-eye"></i>';

                }

            }
        );

    });

// ======================================
// DELETE CONFIRMATIONS
// ======================================

document
    .querySelectorAll(
        'form[action*="/delete/"]'
    )
    .forEach(form => {

        form.addEventListener(
            'submit',
            function(e){

                const confirmed =
                    confirm(
                        'Are you sure you want to delete this item?'
                    );

                if(!confirmed){

                    e.preventDefault();

                }

            }
        );

    });

// ======================================
// BOOKING CONFIRMATION
// ======================================

document
    .querySelectorAll(
        'form[action*="/book/"]'
    )
    .forEach(form => {

        form.addEventListener(
            'submit',
            function(e){

                const confirmed =
                    confirm(
                        'Confirm event booking?'
                    );

                if(!confirmed){

                    e.preventDefault();

                }

            }
        );

    });

// ======================================
// CANCEL BOOKING
// ======================================

document
    .querySelectorAll(
        'form[action*="/cancel"]'
    )
    .forEach(form => {

        form.addEventListener(
            'submit',
            function(e){

                const confirmed =
                    confirm(
                        'Cancel this booking?'
                    );

                if(!confirmed){

                    e.preventDefault();

                }

            }
        );

    });

// ======================================
// SMOOTH SCROLL
// ======================================

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(anchor => {

        anchor.addEventListener(
            'click',
            function(e){

                const target =
                    document.querySelector(
                        this.getAttribute('href')
                    );

                if(target){

                    e.preventDefault();

                    target.scrollIntoView({

                        behavior: 'smooth'

                    });

                }

            }
        );

    });

// ======================================
// AUTH TAB SWITCHING
// ======================================

const authTabs =
    document.querySelectorAll(
        '.auth-tab'
    );

if(authTabs.length > 0){

    authTabs.forEach(tab => {

        tab.addEventListener(
            'click',
            function(){

                authTabs.forEach(t => {

                    t.classList.remove(
                        'active'
                    );

                });

                this.classList.add(
                    'active'
                );

            }
        );

    });

}

// ======================================
// AUTO CLOSE ALERTS
// ======================================

const alerts =
    document.querySelectorAll(
        '.alert'
    );

alerts.forEach(alert => {

    setTimeout(() => {

        alert.style.opacity =
            '0';

        setTimeout(() => {

            alert.remove();

        }, 500);

    }, 4000);

});

// ======================================
// ADMIN MODAL CLEANUP
// ======================================

document
    .querySelectorAll('.modal')
    .forEach(modal => {

        modal.addEventListener(
            'hidden.bs.modal',
            function(){

                const forms =
                    modal.querySelectorAll(
                        'form'
                    );

                forms.forEach(form => {

                    form.reset();

                });

            }
        );

    });

// ======================================
// IMAGE PREVIEW
// ======================================

document
    .querySelectorAll(
        'input[name="image"]'
    )
    .forEach(input => {

        input.addEventListener(
            'input',
            function(){

                let preview =
                    this.parentNode.querySelector(
                        '.image-preview'
                    );

                if(!preview){

                    preview =
                        document.createElement(
                            'img'
                        );

                    preview.className =
                        'image-preview';

                    preview.style.width =
                        '100%';

                    preview.style.maxHeight =
                        '200px';

                    preview.style.objectFit =
                        'cover';

                    preview.style.marginTop =
                        '10px';

                    preview.style.borderRadius =
                        '6px';

                    this.parentNode.appendChild(
                        preview
                    );

                }

                preview.src =
                    this.value;

            }
        );

    });

// ======================================
// PAGE LOADER EFFECT
// ======================================

window.addEventListener(
    'load',
    () => {

        document.body.style.opacity =
            '1';

    }
);

document.body.style.opacity =
    '0';

document.body.style.transition =
    'opacity 0.4s ease';