// Utility Functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav && !mobileNav.classList.contains('hidden')) {
            toggleMobileMenu();
        }
    }
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobile-nav');
    mobileNav.classList.toggle('hidden');
}

function openWhatsApp() {
    const phoneNumber = "5569992825210";
    window.open(`https://wa.me/${phoneNumber}?text=Olá! Gostaria de fazer um pedido na Sorveteria D'Persona!`, '_blank');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300);
    }, 3000);
}

// Quiz Data and Logic
const quizData = {
    questions: [
        {
            id: 1,
            question: "Qual é o seu sabor preferido?",
            options: [
                { text: "Doce e cremoso", flavor: "chocolate" },
                { text: "Frutado e refrescante", flavor: "frutas" },
                { text: "Exótico e diferente", flavor: "especiais" },
                { text: "Clássico e tradicional", flavor: "tradicionais" }
            ]
        },
        {
            id: 2,
            question: "Em que momento você mais consome sorvete?",
            options: [
                { text: "Sobremesa após o almoço", flavor: "chocolate" },
                { text: "Lanche da tarde", flavor: "frutas" },
                { text: "Noite assistindo filme", flavor: "especiais" },
                { text: "Qualquer hora do dia", flavor: "tradicionais" }
            ]
        },
        {
            id: 3,
            question: "Qual textura você prefere?",
            options: [
                { text: "Cremoso e denso", flavor: "chocolate" },
                { text: "Leve e aerado", flavor: "frutas" },
                { text: "Com pedaços e surpresas", flavor: "especiais" },
                { text: "Consistência clássica", flavor: "tradicionais" }
            ]
        }
    ],
    recommendations: {
        chocolate: {
            title: "Chocolate Belga Premium",
            description: "Perfeito para quem ama sabores intensos e cremosos!",
            emoji: "🍫"
        },
        frutas: {
            title: "Morango com Chantilly",
            description: "Ideal para quem busca frescor e leveza!",
            emoji: "🍓"
        },
        especiais: {
            title: "Pistache Siciliano",
            description: "Para paladares sofisticados que adoram exclusividade!",
            emoji: "🥜"
        },
        tradicionais: {
            title: "Doce de Leite Argentino",
            description: "Clássico irresistível que nunca sai de moda!",
            emoji: "🍮"
        }
    }
};

let currentQuestion = 0;
let answers = [];

function initQuiz() {
    renderQuestion();
}

function renderQuestion() {
    const question = quizData.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / quizData.questions.length) * 100;
    
    document.getElementById('current-question').textContent = currentQuestion + 1;
    document.getElementById('progress-percent').textContent = Math.round(progress) + '%';
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = option.text;
        button.onclick = () => handleAnswer(option.flavor);
        optionsContainer.appendChild(button);
    });
}

function handleAnswer(flavor) {
    answers.push(flavor);
    
    if (currentQuestion < quizData.questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    // Calculate most frequent flavor
    const flavorCount = {};
    answers.forEach(flavor => {
        flavorCount[flavor] = (flavorCount[flavor] || 0) + 1;
    });
    
    const mostVoted = Object.keys(flavorCount).reduce((a, b) => 
        flavorCount[a] > flavorCount[b] ? a : b
    );
    
    const result = quizData.recommendations[mostVoted];
    
    document.getElementById('quiz-content').classList.add('hidden');
    document.getElementById('quiz-result').classList.remove('hidden');
    
    document.getElementById('result-emoji').textContent = result.emoji;
    document.getElementById('result-title').textContent = result.title;
    document.getElementById('result-description').textContent = result.description;
}

function resetQuiz() {
    currentQuestion = 0;
    answers = [];
    document.getElementById('quiz-content').classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    renderQuestion();
}

// Product Catalog Data and Logic
const products = [
    {
        id: "1",
        name: "Chocolate Belga Premium",
        description: "Sorvete cremoso com chocolate belga 70% cacau",
        image: "assets/imagens/produtos/pote.jpg",
        category: "Premium",
        rating: 5,
        featured: true,
        sizes: [
            { size: '500ml', price: 25.90 },
            { size: '1L', price: 45.90 },
            { size: '2L', price: 85.90 }
        ]
    },
    {
        id: "2",
        name: "Morango com Chantilly",
        description: "Sorvete de morango natural com chantilly artesanal",
        image: "assets/imagens/produtos/pote.jpg",
        category: "Frutas",
        rating: 4.8,
        featured: false,
        onSale: true,
        sizes: [
            { size: '500ml', price: 19.90, oldPrice: 22.90 },
            { size: '1L', price: 39.90, oldPrice: 42.90 },
            { size: '2L', price: 75.90, oldPrice: 80.90 }
        ]
    },
    {
        id: "3",
        name: "Pistache Siciliano",
        description: "Sorvete de pistache importado da Sicília",
        image: "assets/imagens/produtos/pote.jpg",
        category: "Premium",
        rating: 4.9,
        featured: true,
        sizes: [
            { size: '500ml', price: 29.90 },
            { size: '1L', price: 55.90 },
            { size: '2L', price: 105.90 }
        ]
    },
    {
        id: "4",
        name: "Coco Queimado",
        description: "Sorvete de coco com caramelo queimado",
        image: "assets/imagens/produtos/pote.jpg",
        category: "Tradicionais",
        rating: 4.7,
        featured: false,
        sizes: [
            { size: '500ml', price: 23.90 },
            { size: '1L', price: 43.90 },
            { size: '2L', price: 82.90 }
        ]
    },
    {
        id: "5",
        name: "Maracujá do Cerrado",
        description: "Sorvete de maracujá natural do cerrado brasileiro",
        image: "assets/imagens/produtos/pote.jpg",
        category: "Frutas",
        rating: 4.6,
        featured: false,
        sizes: [
            { size: '500ml', price: 24.90 },
            { size: '1L', price: 44.90 },
            { size: '2L', price: 84.90 }
        ]
    },
    {
        id: "6",
        name: "Doce de Leite Argentino",
        description: "Sorvete com doce de leite argentino cremoso",
        image: "assets/imagens/produtos/pote.jpg",
        category: "Premium",
        rating: 4.8,
        featured: false,
        sizes: [
            { size: '500ml', price: 26.90 },
            { size: '1L', price: 48.90 },
            { size: '2L', price: 90.90 }
        ]
    }
];

let cart = []; // Será inicializado pelo loadCartFromLocalStorage
let selectedCategory = "Todos";
let favorites = [];
let searchTerm = "";

function initCatalog() {
    renderProducts();
    setupCategoryFilters();
}

function setupCategoryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedCategory = this.dataset.category;
            renderProducts();
        });
    });

    const searchBar = document.getElementById('search-bar');
    searchBar.addEventListener('input', (e) => {
        searchTerm = e.target.value.toLowerCase();
        renderProducts();
    });
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    const existingCards = grid.querySelectorAll('.product-card');
    const animationDuration = 300; // ms, deve corresponder à animação 'card-fade-out'

    // 1. Adiciona a classe de fade-out aos cards existentes
    existingCards.forEach(card => {
        card.classList.add('fading-out');
    });

    // Se houver cards, mostra o esqueleto durante a transição
    if (existingCards.length > 0) {
        grid.innerHTML = `
            <div class="skeleton-card">
                <div class="skeleton skeleton-image"></div>
                <div class="skeleton-content">
                    <div class="skeleton skeleton-line title"></div>
                    <div class="skeleton skeleton-line"></div>
                    <div class="skeleton skeleton-line short"></div>
                    <div class="skeleton-footer">
                        <div class="skeleton skeleton-line price"></div>
                        <div class="skeleton skeleton-button"></div>
                    </div>
                </div>
            </div>
        `.repeat(3); // Mostra 3 esqueletos como placeholder
    }

    // 2. Espera a animação de fade-out terminar
    setTimeout(() => {
        // 3. Limpa a grade e renderiza os novos cards
        let categoryFilteredProducts;
        if (selectedCategory === "Todos") {
            categoryFilteredProducts = products;
        } else if (selectedCategory === "Promoções") {
            categoryFilteredProducts = products.filter(p => p.onSale);
        } else if (selectedCategory === "Favoritos") {
            categoryFilteredProducts = products.filter(p => favorites.includes(p.id));
        } else {
            categoryFilteredProducts = products.filter(p => p.category === selectedCategory);
        }

        // Aplica o filtro de pesquisa
        const filteredProducts = categoryFilteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm)
        );
        
        grid.innerHTML = '';
        
        filteredProducts.forEach((product, index) => {
            const card = createProductCard(product);
            card.style.animationDelay = `${index * 70}ms`;
            grid.appendChild(card);
        });

        // Renderiza os ícones da Lucide nos novos cards criados
        lucide.createIcons();
    }, animationDuration);
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;

    const averageRating = getProductAverageRating(product.id) || product.rating;
    const stars = '★'.repeat(Math.round(averageRating)) + '☆'.repeat(5 - Math.round(averageRating));

    card.innerHTML = `
        <div class="product-image-wrapper" onclick="openProductDetailsModal('${product.id}')">
            <img src="${product.image}" alt="${product.name}" class="product-image">
        </div>
        <div class="product-content">
            <div class="product-title-row">
                <div class="product-title" onclick="openProductDetailsModal('${product.id}')">${product.name}</div>
                <button class="favorite-btn ${favorites.includes(product.id) ? 'favorited' : ''}" onclick="toggleFavorite('${product.id}', this)"><i data-lucide="heart"></i></button>
            </div>
            <div class="product-rating" onclick="handleRatingClick('${product.id}')">
                ${stars}
                <span>(${averageRating.toFixed(1)})</span>
            </div>
            <div class="product-footer">
                <span class="product-price-from">A partir de R$ ${product.sizes[0].price.toFixed(2)}</span>
            </div>
        </div>
    `;

    return card;
}

function openProductDetailsModal(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('product-details-modal');
    const modalBody = document.getElementById('product-modal-body');

    const averageRating = getProductAverageRating(product.id) || product.rating;
    const stars = '★'.repeat(Math.round(averageRating)) + '☆'.repeat(5 - Math.round(averageRating));

    let sizeOptionsHtml = '';
    product.sizes.forEach((size, index) => {
        const inputId = `size-${product.id}-${index}`;
        sizeOptionsHtml += `
            <input type="radio" id="${inputId}" name="size-${product.id}" value="${size.size}" ${index === 0 ? 'checked' : ''}>
            <label for="${inputId}">${size.size}</label>
        `;
    });

    // Gera o HTML do selo de promoção
    const saleBadgeHtml = product.onSale ? '<span class="badge sale-badge">Promoção</span>' : '';

    // Gera o HTML inicial do preço
    const initialSize = product.sizes[0];
    let priceHtml = `<span class="product-price">R$ ${initialSize.price.toFixed(2)}</span>`;
    if (initialSize.oldPrice) {
        priceHtml = `<span class="old-price">R$ ${initialSize.oldPrice.toFixed(2)}</span>` + priceHtml;
    }

    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-modal-image">
        <div class="product-modal-details">
            <h3 class="product-title">${product.name} ${saleBadgeHtml}</h3>
            <div class="product-rating" onclick="handleRatingClick('${product.id}')">
                ${stars} <span>(${averageRating.toFixed(1)})</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-sizes">${sizeOptionsHtml}</div>
            <div class="product-footer">
                <div class="price-container">${priceHtml}</div>
                <button class="btn btn-primary" onclick="handleAddToCartFromModal('${product.id}')">Adicionar</button>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    setTimeout(() => modal.classList.add('show'), 10);

    // Adiciona evento para atualizar o preço no modal
    modalBody.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', (event) => {
            const selectedSize = product.sizes.find(s => s.size === event.target.value);
            const priceContainer = modalBody.querySelector('.price-container');
            
            let newPriceHtml = `<span class="product-price">R$ ${selectedSize.price.toFixed(2)}</span>`;
            if (selectedSize.oldPrice) {
                newPriceHtml = `<span class="old-price">R$ ${selectedSize.oldPrice.toFixed(2)}</span>` + newPriceHtml;
            }
            priceContainer.innerHTML = newPriceHtml;
        });
    });
}

function closeProductDetailsModal() {
    const modal = document.getElementById('product-details-modal');
    modal.classList.remove('show');
    setTimeout(() => modal.classList.add('hidden'), 300);
}

function handleAddToCartFromModal(productId) {
    const modalBody = document.getElementById('product-modal-body');
    const selectedSize = modalBody.querySelector('input[name^="size-"]:checked').value;
    const addButton = modalBody.querySelector('.btn-primary');
    const originalText = addButton.textContent;

    // 1. Adiciona ao carrinho
    addToCart(productId, selectedSize);

    // 2. Dá o feedback visual no botão
    addButton.textContent = 'Adicionado ✔️';
    addButton.classList.add('added-to-cart');
    addButton.disabled = true;

    // 3. Fecha o modal após um pequeno delay para o usuário ver o feedback
    setTimeout(closeProductDetailsModal, 500);

    // 4. Restaura o botão ao seu estado original após 2 segundos
    setTimeout(() => {
        addButton.textContent = originalText;
        addButton.classList.remove('added-to-cart');
        addButton.disabled = false;
    }, 2000);
}

function addToCart(productId, size) {
    const product = products.find(p => p.id === productId);
    const productVariant = product.sizes.find(s => s.size === size);
    const cartItemId = `${productId}-${size}`;
    const existing = cart.find(item => item.cartId === cartItemId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, cartId: cartItemId, size: size, price: productVariant.price, quantity: 1 });
    }

    updateCart();
    showToast(`${product.name} adicionado ao carrinho!`);
}

function removeFromCart(productId) {
    const existing = cart.find(item => item.cartId === productId); // Agora productId é o cartId

    if (existing && existing.quantity > 1) {
        existing.quantity--;
    } else {
        cart = cart.filter(item => item.cartId !== productId);
    }

    updateCart();
}

function toggleFavorite(productId, button) {
    const index = favorites.indexOf(productId);
    if (index > -1) {
        favorites.splice(index, 1);
        button.classList.remove('favorited');
    } else {
        favorites.push(productId);
        button.classList.add('favorited');
    }
    saveFavoritesToLocalStorage();

    // Se o filtro "Favoritos" estiver ativo, renderiza novamente para remover o card
    if (selectedCategory === 'Favoritos') {
        renderProducts();
    }
}

function handleRatingClick(productId) {
    const newRating = parseInt(prompt(`Qual a sua nota para este produto? (1 a 5)`), 10);
    if (newRating >= 1 && newRating <= 5) {
        saveProductRating(productId, newRating);
        // Re-renderiza apenas o card específico para atualizar a avaliação
        const cardToUpdate = document.querySelector(`.product-card[data-product-id='${productId}']`);
        if (cardToUpdate) {
            const product = products.find(p => p.id === productId);
            const averageRating = getProductAverageRating(productId);
            const stars = '★'.repeat(Math.round(averageRating)) + '☆'.repeat(5 - Math.round(averageRating));
            cardToUpdate.querySelector('.product-rating').innerHTML = `${stars} <span>(${averageRating.toFixed(1)})</span>`;
        }
        // Atualiza o modal se estiver aberto
        const modalBody = document.getElementById('product-modal-body');
        if (modalBody && modalBody.querySelector(`.product-title`).textContent.includes(product.name)) {
            const averageRating = getProductAverageRating(productId);
            const stars = '★'.repeat(Math.round(averageRating)) + '☆'.repeat(5 - Math.round(averageRating));
            modalBody.querySelector('.product-rating').innerHTML = `${stars} <span>(${averageRating.toFixed(1)})</span>`;
        }

        showToast('Obrigado pela sua avaliação!');
    } else if (newRating !== null) { // Ignora se o usuário cancelar o prompt
        showToast('Por favor, insira uma nota válida entre 1 e 5.');
    }
}

function getProductAverageRating(productId) {
    const ratings = JSON.parse(localStorage.getItem('productRatings')) || {};
    const productRatings = ratings[productId];
    if (productRatings && productRatings.length > 0) {
        const sum = productRatings.reduce((a, b) => a + b, 0);
        return sum / productRatings.length;
    }
    return null; // Retorna null se não houver avaliações de usuários
}

function saveProductRating(productId, rating) {
    const ratings = JSON.parse(localStorage.getItem('productRatings')) || {};
    if (!ratings[productId]) ratings[productId] = [];
    ratings[productId].push(rating);
    localStorage.setItem('productRatings', JSON.stringify(ratings));
}

function updateCart() {
    // Não precisa renderizar todos os produtos, apenas o carrinho
    updateShippingBanner();
    saveCartToLocalStorage(); // Salva o carrinho sempre que ele for atualizado
    updateCartSummary();
}

function updateShippingBanner() {
    const banner = document.getElementById('shipping-banner');
    const total = getTotalPrice();
    const freeShippingThreshold = 60;
    
    if (cart.length === 0) {
        banner.classList.add('hidden');
        return;
    }
    
    banner.classList.remove('hidden');
    
    if (total >= freeShippingThreshold) {
        banner.className = 'shipping-banner';
        banner.innerHTML = `
            <span>🚚 🎉 Você ganhou frete grátis!</span>
        `;
    } else {
        banner.className = 'shipping-banner blue';
        const remaining = freeShippingThreshold - total;
        banner.innerHTML = `
            <span>🎁 Faltam apenas R$ ${remaining.toFixed(2)} para frete grátis!</span>
        `;
    }
}

function updateCartSummary() {
    const summary = document.getElementById('cart-summary');
    
    if (cart.length === 0) {
        summary.classList.add('hidden');
        return;
    }
    
    summary.classList.remove('hidden');
    
    const total = getTotalPrice();
    const totalItems = getTotalItems();
    const shippingStatus = getShippingStatus();
    const finalTotal = shippingStatus.isFree ? total : total + 5.90;
    
    let itemsHtml = '';
    cart.forEach(item => {
        itemsHtml += `
            <div class="cart-item">
                <span>${item.name} (${item.size}) x${item.quantity}</span>
                <span>R$ ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });
    
    summary.innerHTML = `
        <div class="cart-header">
            <h3 class="cart-title">
                🛒 Seu Pedido (${totalItems} ${totalItems === 1 ? 'item' : 'itens'})
            </h3>
            <span class="cart-total">R$ ${total.toFixed(2)}</span>
        </div>
        <div class="cart-items">
            ${itemsHtml}
        </div>
        <div class="cart-details">
            <div class="cart-row">
                <span>Subtotal:</span>
                <span>R$ ${total.toFixed(2)}</span>
            </div>
            <div class="cart-row">
                <span>Frete:</span>
                <span class="${shippingStatus.isFree ? 'free-shipping' : ''}">
                    ${shippingStatus.isFree ? 'GRÁTIS' : 'R$ 5,90'}
                </span>
            </div>
            <div class="cart-row total">
                <span>Total:</span>
                <span class="cart-total">R$ ${finalTotal.toFixed(2)}</span>
            </div>
        </div>
        <button class="btn btn-whatsapp" onclick="openConfirmationModal()">
            Finalizar Pedido no WhatsApp
        </button>
    `;
    // Adicionar eventos de +/- no carrinho
    addCartItemControls();
}

function getTotalPrice() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getTotalItems() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function getShippingStatus() {
    const total = getTotalPrice();
    const freeShippingThreshold = 60;
    
    if (total >= freeShippingThreshold) {
        return { isFree: true, remaining: 0 };
    }
    return { isFree: false, remaining: freeShippingThreshold - total };
}

function openConfirmationModal() {
    if (cart.length === 0) return;

    const total = getTotalPrice();
    const totalItems = getTotalItems();
    const shippingStatus = getShippingStatus();
    
    let message = "🍦 *Pedido Sorveteria Pessoa* 🍦\n\n";
    
    cart.forEach(item => {
        message += `• ${item.name} (${item.size})\n`;
        message += `  Quantidade: ${item.quantity}\n`;
        message += `  Preço: R$ ${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
    
    message += `💰 *Subtotal: R$ ${total.toFixed(2)}*\n`;
    
    if (shippingStatus.isFree) {
        message += `🚚 *Frete: GRÁTIS* ✅\n`;
    } else {
        message += `🚚 *Frete: R$ 5,90*\n`;
        message += `💡 *Faltam apenas R$ ${shippingStatus.remaining.toFixed(2)} para frete grátis!*\n`;
    }
    
    const finalTotal = shippingStatus.isFree ? total : total + 5.90;
    message += `\n🏆 *TOTAL FINAL: R$ ${finalTotal.toFixed(2)}*\n\n`;
    message += "Gostaria de finalizar este pedido! 😋";

    const modal = document.getElementById('confirmation-modal');
    const summaryContent = document.getElementById('modal-summary-content');
    
    // Clona o resumo do carrinho para o modal
    const cartSummaryClone = document.getElementById('cart-summary').cloneNode(true);
    cartSummaryClone.querySelector('.btn-whatsapp').remove(); // Remove o botão do clone
    summaryContent.innerHTML = '';
    summaryContent.appendChild(cartSummaryClone);

    modal.classList.remove('hidden');
    setTimeout(() => modal.classList.add('show'), 10); // Pequeno delay para a transição funcionar

    // Armazena a mensagem para uso posterior
    modal.dataset.whatsappMessage = message;
}

function addCartItemControls() {
    const summary = document.getElementById('cart-summary');
    if (!summary) return;

    cart.forEach(item => {
        const itemDiv = Array.from(summary.querySelectorAll('.cart-item')).find(div => div.textContent.includes(`${item.name} (${item.size})`));
        if (itemDiv) {
            const controls = document.createElement('div');
            controls.className = 'cart-item-controls';
            controls.innerHTML = `
                <button class="btn btn-icon" onclick="removeFromCart('${item.cartId}')">−</button>
                <button class="btn btn-icon" onclick="addToCart('${item.id}', '${item.size}')">+</button>
            `;
            // Insere os controles antes do preço
            itemDiv.insertBefore(controls, itemDiv.querySelector('span:last-child'));
        }
    });
}


function confirmAndSend() {
    const modal = document.getElementById('confirmation-modal');
    const message = modal.dataset.whatsappMessage;
    const phoneNumber = "5569992825210";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');

    // Limpa o carrinho após enviar o pedido
    cart = [];
    updateCart();
    closeConfirmationModal();
}

// FAQ Toggle
function toggleFaq(button) {
    const faqItem = button.parentElement;
    faqItem.classList.toggle('active');
}

// Contact Message to WhatsApp
function sendContactMessageToWhatsApp() {
    const messageInput = document.getElementById('whatsapp-message');
    const message = messageInput.value.trim();
    if (message === '') {
        showToast('Por favor, digite uma mensagem antes de enviar.');
        return;
    }
    const phoneNumber = "5569992825210";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    messageInput.value = ''; // Limpa o campo após enviar
}

// Scroll Header Effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    }
});

// --- Local Storage Functions ---
function saveCartToLocalStorage() {
    localStorage.setItem('sorveteriaCart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('sorveteriaCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function saveFavoritesToLocalStorage() {
    localStorage.setItem('sorveteriaFavorites', JSON.stringify(favorites));
}

function loadFavoritesFromLocalStorage() {
    const savedFavorites = localStorage.getItem('sorveteriaFavorites');
    if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
    }
}


// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadCartFromLocalStorage();
    loadFavoritesFromLocalStorage();
    initQuiz();
    initCatalog();

    // Renderiza todos os ícones da biblioteca Lucide
    lucide.createIcons();

    // Event Listeners para o Modal
    const modal = document.getElementById('confirmation-modal');
    document.getElementById('confirm-order-btn').addEventListener('click', confirmAndSend);
    document.getElementById('cancel-order-btn').addEventListener('click', closeConfirmationModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) { // Fecha se clicar no overlay
            closeConfirmationModal();
        }
    });

    const productModal = document.getElementById('product-details-modal');
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeProductDetailsModal();
        }
    });
});

function closeConfirmationModal() {
    const modal = document.getElementById('confirmation-modal');
    modal.classList.remove('show');
    setTimeout(() => modal.classList.add('hidden'), 300); // Espera a transição de opacidade
}
