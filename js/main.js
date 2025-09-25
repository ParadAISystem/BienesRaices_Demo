// JavaScript para Bienes Raíces México

// Función para cargar componentes
function loadComponent(componentId, componentPath) {
    console.log(`🔍 [DEBUG] Intentando cargar componente: ${componentId} desde ${componentPath}`);
    console.log(`🔍 [DEBUG] URL actual:`, window.location.href);

    fetch(componentPath)
        .then(response => {
            console.log(`🔍 [DEBUG] Respuesta recibida para ${componentId}:`, response.status);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(html => {
            console.log(`🔍 [DEBUG] HTML recibido para ${componentId}, longitud:`, html.length);
            const element = document.getElementById(componentId);
            console.log(`🔍 [DEBUG] Elemento ${componentId} encontrado:`, element);

            if (element) {
                element.innerHTML = html;
                console.log(`✅ [DEBUG] Componente ${componentId} cargado exitosamente`);

                // Si es el header, intentar inicializar el menú después de un breve delay
                if (componentId === 'header-component') {
                    console.log('🔍 [DEBUG] Header cargado, inicializando menú en 100ms...');
                    
                    // Verificar si los elementos del menú existen después de cargar el header
                    setTimeout(() => {
                        const mobileMenuButton = document.getElementById('mobile-menu-button');
                        const mobileMenu = document.getElementById('mobile-menu');
                        console.log(`🔍 [DEBUG] Verificación de elementos del menú después de cargar header:`);
                        console.log(`🔍 [DEBUG] mobileMenuButton encontrado:`, mobileMenuButton);
                        console.log(`🔍 [DEBUG] mobileMenu encontrado:`, mobileMenu);
                        
                        // Inicializar el menú
                        initializeMobileMenu();
                    }, 100);
                }
            } else {
                console.log(`❌ [DEBUG] Elemento ${componentId} no encontrado en el DOM`);
            }
        })
        .catch(error => {
            console.error(`❌ [DEBUG] Error cargando componente ${componentId}:`, error);
        });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔍 [DEBUG] DOMContentLoaded ejecutado');

    // Cargar componentes comunes
    loadComponent('header-component', 'components/header.html');
    loadComponent('footer-component', 'components/footer.html');
    loadComponent('whatsapp-cta-component', 'components/whatsapp-cta.html');
    loadComponent('sidenav-component', 'components/sidenav.html');

    // Función para inicializar el menú móvil con debugging
    function initializeMobileMenu() {
        console.log('🔍 [DEBUG] Intentando inicializar menú móvil...');
        console.log('🔍 [DEBUG] URL actual:', window.location.href);

        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        console.log('🔍 [DEBUG] mobileMenuButton:', mobileMenuButton);
        console.log('🔍 [DEBUG] mobileMenu:', mobileMenu);

        if (mobileMenuButton && mobileMenu) {
            console.log('✅ [DEBUG] Elementos del menú encontrados');

            // Verificar clases iniciales
            console.log('🔍 [DEBUG] Clases del botón:', mobileMenuButton.className);
            console.log('🔍 [DEBUG] Clases del menú:', mobileMenu.className);

            // Verificar si el botón es visible
            const buttonStyles = window.getComputedStyle(mobileMenuButton);
            console.log('🔍 [DEBUG] Display del botón:', buttonStyles.display);
            console.log('🔍 [DEBUG] Visibility del botón:', buttonStyles.visibility);

            // Asegurarse de que el menú esté oculto inicialmente
            console.log('🔍 [DEBUG] Verificando estado inicial del menú...');
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                console.log('🔍 [DEBUG] Menú ocultado inicialmente');
            }

            mobileMenuButton.addEventListener('click', function(event) {
                console.log('🔍 [DEBUG] Botón del menú clickeado');
                console.log('🔍 [DEBUG] Evento:', event);
                console.log('🔍 [DEBUG] Estado actual del menú - hidden:', mobileMenu.classList.contains('hidden'));

                // Toggle del menú
                mobileMenu.classList.toggle('hidden');
                console.log('🔍 [DEBUG] Estado del menú después del toggle - hidden:', mobileMenu.classList.contains('hidden'));

                // Cambiar el ícono del botón (SVG)
                const icon = mobileMenuButton.querySelector('svg');
                console.log('🔍 [DEBUG] Icono SVG encontrado:', icon);

                if (icon) {
                    if (mobileMenu.classList.contains('hidden')) {
                        // Si el menú está oculto, mostrar ícono de hamburguesa
                        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
                        console.log('🔍 [DEBUG] Ícono cambiado a hamburguesa (menú oculto)');
                    } else {
                        // Si el menú está visible, mostrar ícono de X (cerrar)
                        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
                        console.log('🔍 [DEBUG] Ícono cambiado a X (menú visible)');
                    }
                } else {
                    console.log('❌ [DEBUG] Icono SVG no encontrado');
                }
            });

            console.log('✅ [DEBUG] Event listener del menú móvil añadido');
        } else {
            console.log('❌ [DEBUG] Elementos del menú NO encontrados');
            console.log('❌ [DEBUG] Reintentando en 500ms...');

            // Reintentar después de un tiempo
            setTimeout(initializeMobileMenu, 500);
        }
    }

    // Intentar inicializar inmediatamente
    console.log('🔍 [DEBUG] Intentando inicializar menú móvil inmediatamente...');
    initializeMobileMenu();
    
    // Cerrar el menú móvil al hacer clic en un enlace
    const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
    console.log('🔍 [DEBUG] Enlaces del menú móvil encontrados:', mobileLinks.length);

    mobileLinks.forEach((link, index) => {
        console.log(`🔍 [DEBUG] Añadiendo event listener al enlace ${index + 1}:`, link.textContent);
        link.addEventListener('click', function() {
            console.log('🔍 [DEBUG] Enlace del menú clickeado:', this.textContent);
            mobileMenu.classList.add('hidden');
            console.log('🔍 [DEBUG] Menú oculto después del click en enlace');

            // Restaurar el ícono del botón (SVG)
            const icon = mobileMenuButton.querySelector('svg');
            if (icon) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
                console.log('🔍 [DEBUG] Ícono restaurado a hamburguesa');
            } else {
                console.log('❌ [DEBUG] Icono SVG no encontrado para restaurar');
            }
        });
    });
    
    // Animación de aparición para las secciones
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar todas las secciones para la animación de aparición
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Carrusel de propiedades en la página de inicio
    const initCarousel = function() {
        const carousel = document.getElementById('properties-carousel');
        if (!carousel) return;
        
        const items = carousel.querySelectorAll('.property-card');
        if (items.length <= 3) return;
        
        let currentIndex = 0;
        const itemsToShow = window.innerWidth >= 768 ? 3 : 1;
        
        const nextButton = document.createElement('button');
        nextButton.className = 'absolute right-0 top-1/2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full shadow-lg z-10';
        nextButton.innerHTML = '<i class="fas fa-chevron-right"></i>';
        
        const prevButton = document.createElement('button');
        prevButton.className = 'absolute left-0 top-1/2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full shadow-lg z-10';
        prevButton.innerHTML = '<i class="fas fa-chevron-left"></i>';
        
        carousel.style.position = 'relative';
        carousel.appendChild(prevButton);
        carousel.appendChild(nextButton);
        
        const updateCarousel = function() {
            const translateX = -currentIndex * (100 / itemsToShow);
            carousel.style.transform = `translateX(${translateX}%)`;
        };
        
        nextButton.addEventListener('click', function() {
            if (currentIndex < items.length - itemsToShow) {
                currentIndex++;
                updateCarousel();
            }
        });
        
        prevButton.addEventListener('click', function() {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });
        
        // Ajustar el carrusel cuando cambia el tamaño de la ventana
        window.addEventListener('resize', function() {
            const newItemsToShow = window.innerWidth >= 768 ? 3 : 1;
            if (newItemsToShow !== itemsToShow) {
                currentIndex = 0;
                updateCarousel();
            }
        });
    };
    
    initCarousel();
    
    // Validación del formulario de contacto
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener los campos del formulario
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validación básica
            if (!name || !email || !message) {
                showNotification('Por favor, completa todos los campos obligatorios.', 'error');
                return;
            }
            
            // Validación de correo electrónico
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Por favor, ingresa un correo electrónico válido.', 'error');
                return;
            }
            
            // Simular envío del formulario
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;
            
            setTimeout(function() {
                showNotification('¡Mensaje enviado con éxito! Te contactaremos pronto.', 'success');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
    
    // Función para mostrar notificaciones
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 p-4 rounded-md shadow-lg z-50 ${
            type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animación de entrada
        setTimeout(function() {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Eliminar la notificación después de 5 segundos
        setTimeout(function() {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            
            setTimeout(function() {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }
    
    // Smooth scroll para los enlaces internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Ajuste para el header fijo
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Añadir clase activa al enlace de navegación actual
    function setActiveNavLink() {
        const currentPath = window.location.pathname;
        const currentPage = currentPath.split('/').pop() || 'index.html';
        
        console.log('🔍 [DEBUG] setActiveNavLink ejecutado');
        console.log('🔍 [DEBUG] Página actual:', currentPage);
        
        // Función para intentar establecer el enlace activo
        function trySetActiveLink() {
            const navLinks = document.querySelectorAll('nav a.nav-link, .nav-link'); // Buscar enlaces con clase nav-link en nav y globalmente
            
            console.log('🔍 [DEBUG] Enlaces de navegación encontrados:', navLinks.length);
            
            if (navLinks.length === 0) {
                return false; // No se encontraron enlaces, reintentar
            }
            
            // Eliminar la clase active de todos los enlaces primero
            navLinks.forEach(link => {
                link.classList.remove('active');
                console.log('🔍 [DEBUG] Eliminando clase active de:', link.textContent);
            });
            
            // Añadir la clase active solo al enlace correspondiente a la página actual
            let activeLinkFound = false;
            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                console.log('🔍 [DEBUG] Verificando enlace:', href, 'vs', currentPage);
                
                if (href === currentPage) {
                    link.classList.add('active');
                    activeLinkFound = true;
                    console.log('🔍 [DEBUG] Enlace activo establecido:', link.textContent);
                }
            });
            
            // Si no se encontró coincidencia exacta, intentar con coincidencias parciales
            if (!activeLinkFound) {
                navLinks.forEach(link => {
                    const href = link.getAttribute('href');
                    if (href && currentPage.includes(href.split('.')[0])) {
                        link.classList.add('active');
                        activeLinkFound = true;
                        console.log('🔍 [DEBUG] Enlace activo establecido por coincidencia parcial:', link.textContent);
                    }
                });
            }
            
            return activeLinkFound;
        }
        
        // Intentar establecer el enlace activo inmediatamente
        if (trySetActiveLink()) {
            console.log('🔍 [DEBUG] Enlace activo establecido exitosamente');
            return; // Si tuvo éxito, salir de la función
        }
        
        // Si no tuvo éxito, reintentar después de un tiempo
        let attempts = 0;
        const maxAttempts = 10;
        const interval = setInterval(() => {
            attempts++;
            console.log(`🔍 [DEBUG] Reintentando establecer enlace activo, intento ${attempts}`);
            if (trySetActiveLink() || attempts >= maxAttempts) {
                clearInterval(interval);
                console.log('🔍 [DEBUG] Finalizados reintentos para establecer enlace activo');
            }
        }, 300);
    }
    
    // Ejecutar la función después de cargar el header
    setTimeout(setActiveNavLink, 100);
    
    // También ejecutar después de cargar cualquier componente que pueda afectar la navegación
    const navObserver = new MutationObserver(function(mutations) {
        let shouldUpdate = false;
        
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes.length) {
                mutation.addedNodes.forEach(function(node) {
                    if (node.nodeName && (node.nodeName === 'HEADER' || node.nodeName === 'NAV')) {
                        shouldUpdate = true;
                    }
                });
            }
        });
        
        if (shouldUpdate) {
            setTimeout(setActiveNavLink, 100);
        }
    });
    
    // Observar cambios en el documento
    navObserver.observe(document.body, { childList: true, subtree: true });
    
    // Animación para el botón flotante de WhatsApp
    const whatsappButton = document.querySelector('a[href*="wa.me"]');
    if (whatsappButton) {
        setInterval(function() {
            whatsappButton.classList.add('animate-pulse');
            setTimeout(function() {
                whatsappButton.classList.remove('animate-pulse');
            }, 1000);
        }, 3000);
    }
    
    // Filtrado de propiedades
    const propertyFilters = document.querySelectorAll('#properties-grid select, #properties-grid input');
    if (propertyFilters.length > 0) {
        propertyFilters.forEach(filter => {
            filter.addEventListener('change', filterProperties);
        });
    }
    
    function filterProperties() {
        // Esta función se implementaría para filtrar las propiedades
        // según los criterios seleccionados en el formulario
        console.log('Filtrando propiedades...');
    }
    
    // Manejo del formulario de suscripción a la revista
    const subscribeForm = document.querySelector('form[action="#"]');
    if (subscribeForm && subscribeForm.querySelector('input[type="email"]')) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = subscribeForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email) {
                showNotification('Por favor, ingresa tu correo electrónico.', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Por favor, ingresa un correo electrónico válido.', 'error');
                return;
            }
            
            // Simular suscripción
            const submitButton = subscribeForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Suscribiendo...';
            submitButton.disabled = true;
            
            setTimeout(function() {
                showNotification('¡Suscripción exitosa! Recibirás nuestras novedades en tu correo.', 'success');
                subscribeForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
});