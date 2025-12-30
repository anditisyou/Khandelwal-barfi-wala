// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Splash screen handling
    const splashScreen = document.getElementById('splash-screen');
    
    // Simulate loading time (2 seconds for demonstration)
    setTimeout(() => {
        splashScreen.classList.add('fade-out');
        
        // Remove splash screen from DOM after animation
        setTimeout(() => {
            splashScreen.style.display = 'none';
            
            // Initialize all functionality after splash screen
            initApp();
        }, 500);
    }, 2000);
    
    function initApp() {
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('nav') && !e.target.closest('.mobile-menu-btn')) {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // Header scroll effect
        const header = document.getElementById('header');
        
        function updateHeader() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        // Initial check
        updateHeader();
        
        // Throttle scroll events for performance
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(updateHeader, 10);
        });
        
        // Product data with all sweets
        const products = [
            { id: 1, name: "Royal Kesar Barfi", category: "milk", description: "Rich milk fudge infused with premium saffron strands, garnished with edible silver leaf.", img: "images/Royal Kesar Barfi.jpeg" },
            { id: 2, name: "Chocolate Barfi", category: "milk", description: "Traditional barfi with a modern twist of rich chocolate.", img: "images/Chocolate Barfi.jpeg" },
            { id: 3, name: "Nariyal (Coconut) Barfi", category: "milk", description: "Coconut fudge made with fresh grated coconut and condensed milk.", img: "images/Nariyal Barfi.jpg" },
            { id: 4, name: "Kalakand", category: "milk", description: "Traditional milk cake made with solidified sweetened milk and paneer.", img: "images/kalakand.webp" },
            { id: 5, name: "Rasmalai", category: "milk", description: "Soft cottage cheese patties in sweetened, thickened milk flavored with cardamom.", img: "images/Rasmalai.jpeg" },
            { id: 6, name: "Rabri", category: "milk", description: "Slow-cooked condensed milk dessert with nuts and cardamom.", img: "images/Rabdi.jpg" },
            { id: 7, name: "Gulab Jamun", category: "milk", description: "Soft milk dumplings soaked in rose-scented sugar syrup, served warm.", img: "images/Gulab Jamun.jpg" },
            { id: 8, name: "Mathura Peda", category: "milk", description: "Traditional milk sweet from the holy city of Mathura, slow-cooked to perfection.", img: "images/Mathura Peda.jpg" },
            { id: 9, name: "Kaju Katli", category: "dryfruit", description: "Thin diamond-shaped cashew fudge, delicately flavored with cardamom.", img: "images/Kaju Katli.png" },
            { id: 10, name: "Pista Barfi", category: "dryfruit", description: "Creamy pistachio fudge with the finest quality pistachios.", img: "images/Pista Barfi.jpg" },
            { id: 11, name: "Badam Roll", category: "dryfruit", description: "Almond paste rolled into cylindrical sweets with a delicate texture.", img: "images/Badam Roll.webp" },
            { id: 12, name: "Mango Roll", category: "dryfruit", description: "Seasonal special with mango pulp and dry fruits rolled together.", img: "images/Mango Roll.jpg" },
            { id: 13, name: "Besan ke Ladoo", category: "traditional", description: "Gram flour balls sweetened with sugar and flavored with ghee.", img: "images/Besan ke Ladoo.jpg" },
            { id: 14, name: "Boondi ke Ladoo", category: "traditional", description: "Sweet balls made from tiny fried chickpea flour droplets.", img: "images/Boondi ke Ladoo.jpg" },
            { id: 15, name: "Soanpapdi", category: "traditional", description: "Flaky, layered sweet with gram flour and sugar, garnished with nuts.", img: "images/Sonpapdi.jpg" },
            { id: 16, name: "Gajar ka Halwa", category: "traditional", description: "Traditional carrot pudding cooked with milk, ghee, and dry fruits.", img: "images/Gajar ka Halwa.jpg" },
            { id: 17, name: "Jalebi", category: "traditional", description: "Crispy, spiral-shaped sweet soaked in sugar syrup.", img: "images/Jalebi.jpg" },
            { id: 18, name: "Diwali Special Laddoo", category: "festival", description: "Festive gram flour balls with nuts and saffron, prepared for Diwali celebrations.", img: "images/Diwali Special Laddoo.jpg" },
            { id: 19, name: "Classic Samosa", category: "namkeen", description: "Flaky pastry filled with spiced potatoes and peas, fried to golden perfection.", img: "images/Classic Samosa.jpg" },
            { id: 20, name: "Namak para", category: "namkeen", description: "Crispy diamond-shaped savory snack seasoned with carom seeds.", img: "images/Namakpara.webp" },
            { id: 21, name: "Bikaneri Bhujia", category: "namkeen", description: "Thin, crispy snack from Bikaner made with gram flour and spices.", img: "images/Bikaneri Bhujia.jpeg" },
            { id: 22, name: "Mixture Namkeen", category: "namkeen", description: "Assorted savory mix with fried lentils, peanuts, and spices.", img: "images/Mixture Namkeen.jpeg" },
            { id: 23, name: "All-in-One Namkeen", category: "namkeen", description: "Complete savory assortment with all our signature namkeen items.", img: "images/All in one.png" },
            { id: 24, name: "Gujiya", category: "festival", description: "Sweet dumplings filled with khoya and dry fruits, specially made for Holi.", img: "images/Gujiya.jpeg" },
            { id: 25, name: "Malai Ladoo", category: "festival", description: "Soft and creamy ladoos made from fresh malai and condensed milk, perfect for festive occasions.", img: "images/Malai Ladoo.jpg" },
            { id: 26, name: "Fruit Cake", category: "festival", description: "Rich festive cake loaded with dry fruits and candied fruits, baked to perfection.", img: "images/Fruit Cake.jpg" },
            { id: 27, name: "Khoya Barfi", category: "milk", description: "Classic Indian sweet made from pure khoya, garnished with nuts.", img: "images/Khoya Barfi.jpg" },
            { id: 28, name: "Bread Pakoda", category: "namkeen", description: "Crispy fried bread slices stuffed with spiced potato filling, served hot.", img: "images/Bread Pakoda.jpg" },
            { id: 29, name: "Rasgulla", category: "milk", description: "Soft and spongy cottage cheese balls soaked in light sugar syrup.", img: "images/Rasgulla.jpg" },
            { id: 30, name: "Milk Cake", category: "milk", description: "Traditional milk-based sweet with a rich, slightly caramelized flavor.", img: "images/Milk Cake.jpg" },
            { id: 31, name: "Ghevar", category: "festival", description: "Traditional Rajasthani disc-shaped sweet soaked in sugar syrup and topped with malai.", img: "images/Ghevar.jpg" },
            { id: 32, name: "Malai Ghevar", category: "festival", description: "Traditional Rajasthani disc-shaped sweet soaked in sugar syrup and topped with malai.", img: "images/Malai Ghevar.jpg" },
            { id: 33, name: "Apple Mithai", category: "festival", description: "Innovative apple-flavored mithai blended with dry fruits and milk solids.", img: "images/Apple Mithai.avif" },
            { id: 34, name: "Balushahi", category: "traditional", description: "Flaky deep-fried sweet soaked in sugar syrup with a rich, melt-in-mouth texture.", img: "images/Balushahi.jpg" },
            { id: 35, name: "Kaju Roll", category: "dryfruit", description: "Smooth cashew-based rolls filled with rich nutty flavors.", img: "images/Kaju Roll.png" },
            { id: 36, name: "Pista Roll", category: "dryfruit", description: "Premium pistachio rolls with a soft texture and rich taste.", img: "images/Pista Roll.jpeg" },
            { id: 37, name: "Imarti", category: "traditional", description: "Crispy flower-shaped sweet soaked in saffron sugar syrup.", img: "images/Imarti.avif" },
            { id: 38, name: "Rajbhog", category: "milk", description: "Large saffron-flavored rasgulla stuffed with dry fruits.", img: "images/Rajbhog.webp" },
            { id: 39, name: "Chandrakala", category: "traditional", description: "Stuffed crescent-shaped sweet filled with khoya and dry fruits, dipped in sugar syrup.", img: "images/Chandrakala.webp" },
            { id: 40, name: "Til Ki Barfi", category: "traditional", description: "Winter special sesame seed barfi sweetened with jaggery.", img: "images/Til Ki Barfi.png" }
        ];
        
        // Render products
        const productsGrid = document.querySelector('.products-grid');
        const categoryBtns = document.querySelectorAll('.category-btn');
        
        function renderProducts(category = 'all') {
            productsGrid.innerHTML = '';
            
            const filteredProducts = category === 'all' 
                ? products 
                : products.filter(product => product.category === category);
            
            if (filteredProducts.length === 0) {
                productsGrid.innerHTML = '<p class="no-products">No products found in this category.</p>';
                return;
            }
            
            filteredProducts.forEach((product, index) => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.setAttribute('data-category', product.category);
                
                // Add animation delay for staggered effect
                productCard.style.animationDelay = `${index * 0.05}s`;
                
                // Get category display name
                let categoryName = '';
                switch(product.category) {
                    case 'milk': categoryName = 'Milk Sweet'; break;
                    case 'dryfruit': categoryName = 'Dry Fruit Sweet'; break;
                    case 'traditional': categoryName = 'Traditional Sweet'; break;
                    case 'namkeen': categoryName = 'Namkeen'; break;
                    case 'festival': categoryName = 'Festival Special'; break;
                    default: categoryName = 'Sweet';
                }
                
                // Create product image with fallback
                const productImg = document.createElement('div');
                productImg.className = 'product-img';
                productImg.style.backgroundImage = `url('${product.img}')`;
                productImg.setAttribute('role', 'img');
                productImg.setAttribute('aria-label', product.name);
                
                // Handle image loading errors
                productImg.onerror = function() {
                    this.style.backgroundImage = 'linear-gradient(135deg, var(--color-ivory) 0%, #e6dfd5 100%)';
                    this.innerHTML = `<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: var(--color-maroon);">${product.name}</div>`;
                };
                
                productCard.innerHTML = `
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-desc">${product.description}</p>
                        <span class="product-category">${categoryName}</span>
                    </div>
                `;
                
                // Insert image at the beginning
                productCard.insertBefore(productImg, productCard.firstChild);
                
                productsGrid.appendChild(productCard);
                
                // Add animation class after a short delay
                setTimeout(() => {
                    productCard.classList.add('visible');
                }, 50);
            });
        }
        
        // Initialize products
        renderProducts();
        
        // Category filter
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Add click feedback for mobile
                btn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 200);
                
                // Filter products
                const category = btn.getAttribute('data-category');
                renderProducts(category);
                
                // Scroll to products section on mobile
                if (window.innerWidth <= 768) {
                    const productsSection = document.getElementById('products');
                    window.scrollTo({
                        top: productsSection.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    e.preventDefault();
                    
                    // Close mobile menu if open
                    navMenu.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    
                    // Calculate offset for header
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        
        // Observe product cards
        document.querySelectorAll('.product-card').forEach(card => {
            observer.observe(card);
        });
        
        // Observe timeline items
        document.querySelectorAll('.timeline-item').forEach(item => {
            observer.observe(item);
        });
        
        // Lazy loading for images
        if ('loading' in HTMLImageElement.prototype) {
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(img => {
                img.loading = 'lazy';
            });
        }
        
        // Handle orientation changes
        window.addEventListener('orientationchange', function() {
            // Small delay to allow orientation to complete
            setTimeout(() => {
                window.scrollTo(0, 0);
            }, 100);
        });
        
        // Touch device detection and adjustments
        function isTouchDevice() {
            return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        }
        
        if (isTouchDevice()) {
            document.body.classList.add('touch-device');
            
            // Improve touch targets
            document.querySelectorAll('button, a').forEach(element => {
                element.style.minHeight = '44px';
                element.style.minWidth = '44px';
            });
        }
        
        // Performance optimizations
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                // Update any layout-dependent calculations
                updateHeader();
            }, 250);
        });
        
        // Add loading state to WhatsApp button
        const whatsappBtn = document.querySelector('.whatsapp-cta');
        if (whatsappBtn) {
            whatsappBtn.addEventListener('click', function(e) {
                if (!this.href) {
                    e.preventDefault();
                    return;
                }
                
                // Add click feedback
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            });
        }
        
        // Back to top functionality for mobile
        const backToTop = document.createElement('button');
        backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
        backToTop.className = 'back-to-top';
        backToTop.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            background-color: var(--color-maroon);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            z-index: 999;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            box-shadow: 0 4px 12px rgba(139, 0, 0, 0.3);
            transition: all 0.3s ease;
        `;
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        document.body.appendChild(backToTop);
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.style.display = 'flex';
            } else {
                backToTop.style.display = 'none';
            }
        });
        
        // Add hover effect for back to top button
        backToTop.addEventListener('mouseenter', () => {
            backToTop.style.backgroundColor = 'var(--color-emerald)';
            backToTop.style.transform = 'translateY(-3px)';
        });
        
        backToTop.addEventListener('mouseleave', () => {
            backToTop.style.backgroundColor = 'var(--color-maroon)';
            backToTop.style.transform = 'translateY(0)';
        });
        
        // Initialize with a slight delay to ensure everything is ready
        setTimeout(() => {
            // Trigger initial animations
            document.querySelectorAll('.product-card').forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * 50);
            });
        }, 100);
    }
});