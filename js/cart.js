const cart = [];

function addToCart(productName, price) {
    const existingItem = cart.find(item => item.productName === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            productName,
            price,
            quantity: 1
        });
    }

    updateCartContent();
    saveCartToLocalStorage();
    
    Swal.fire({
        title: '(' + productName + ') Added to Cart!',
        icon: 'success',
        toast: true,
        position: 'center', // Set position to upper right
        showConfirmButton: false,
        timer: 1500,
        background: '#4CAF50'
    });
}

function increaseQuantity(productName) {
    const item = cart.find(item => item.productName === productName);
    if (item) {
        item.quantity += 1;
        updateCartContent();
        saveCartToLocalStorage();
    }
}

function decreaseQuantity(productName) {
    const item = cart.find(item => item.productName === productName);
    if (item && item.quantity > 0) {
        item.quantity -= 1;
        if (item.quantity === 0) {
            removeFromCart(productName);
        } else {
            updateCartContent();
            saveCartToLocalStorage();
        }
    }
}

function removeFromCart(productName) {
    cart.splice(cart.findIndex(item => item.productName === productName), 1);
    updateCartContent();
    saveCartToLocalStorage();
}

function updateCartContent() {
    
    const cartContentElement = document.getElementById('cartContent');
    cartContentElement.innerHTML = '';

    let totalPriceAllProducts = 0;

    if (cart.length === 0) {
        cartContentElement.innerHTML = '<li><em>Cart is empty</em></li>';
    } else{

    cart.forEach(item => {
        const listItem = document.createElement('li');
        const totalPrice = item.price * item.quantity;

        totalPriceAllProducts += totalPrice;

        listItem.innerHTML = `
            ${item.productName} x${item.quantity} - ₱${totalPrice.toFixed(2)}
            <button onclick="decreaseQuantity('${item.productName}')" style="background: green;">-</button>
            <button onclick="increaseQuantity('${item.productName}')" style="background: green;">+</button>
        `;
        cartContentElement.appendChild(listItem);
    });
}

    const totalPriceElement = document.getElementById('totalPrice');
    totalPriceElement.textContent = `Total: ₱${totalPriceAllProducts.toFixed(2)}`;

}

function openCart() {
    document.getElementById('cartSidebar').style.width = '350px';
}

function closeCart() {
    document.getElementById('cartSidebar').style.width = '0';
}

function closeCartOnOutsideClick(event) {
    const sidebar = document.getElementById('cartSidebar');
    if (event.target !== sidebar && !sidebar.contains(event.target)) {
        closeCart();
    }
}

function scrollToSection(section) {
    var section = document.getElementById(section);
    section.scrollIntoView({ behavior: 'smooth' });
}


function checkout() {

    const fullNameInput = document.getElementById('exampleInputEmail1');
    const emailAddressInput = document.getElementById('emailAddress');
    const userMessageInput = document.getElementById('userMessage');

    if (!Array.isArray(cart) || cart.length === 0) {
        closeCart();
        scrollToSection('blog');
    } else if (!fullNameInput.value || !emailAddressInput.value || !userMessageInput.value) {
        closeCart();
    
        Swal.fire({
            title: 'Please fill out the Customer Form!',
            icon: 'info',
            showConfirmButton: true,
            didClose: () => {
                scrollToSection('contact-us');
            },
        });
        
    }else{
            Swal.fire({
                title: 'Are you sure you want to proceed to checkout?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
            }).then((result) => {
                if (result.isConfirmed) {
                downloadCartContents();
                
                document.getElementById('contactForm').reset();

                cart.length = 0;
                updateCartContent();
                saveCartToLocalStorage();
                document.getElementById('cartSidebar').style.width = '0';
                }
            });

        }
}


document.addEventListener('DOMContentLoaded', () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart.push(...JSON.parse(savedCart));
        updateCartContent();
    }
});

function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function downloadCartContents() {
    const receiptTitle = "MJ's Meatshop Receipt";

    const formDataJson = localStorage.getItem('formData');
    const formData = JSON.parse(formDataJson) || {}; 

    const cartText = cart.map(item => `• ${item.productName} x${item.quantity} - ₱${(item.price * item.quantity).toFixed(2)}`).join('\r\n');

    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    const cartWithTotalAndContact = `${receiptTitle}\n\n- - - - - CUSTOMER INFORMATION - - - - -\n\nName: ${formData.fullName || 'N/A'}\nEmail: ${formData.emailAddress || 'N/A'}\nMessage: ${formData.userMessage || 'N/A'}\n\n\n\n- - - - - - - - CART - - - - - - - -\n\n${cartText}\n\n\n\n- - - - - Total Price: ₱${totalPrice.toFixed(2)} - - - - -`;

    const blob = new Blob([cartWithTotalAndContact], { type: 'text/plain' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'receipt.txt';

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);


    Swal.fire({
        title: 'Send Receipt to Seller?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, send it!',
        cancelButtonText: 'No, cancel',
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://web.facebook.com/messages/t/195219137002385', '_blank'); 
            
          
        } else {
            Swal.fire('Cancelled', 'Receipt not sent to the seller.', 'info');
        }
    });
}

function saveFormDataToLocalStorage() {
    
    const fullName = document.getElementById('exampleInputEmail1').value;
    const emailAddress = document.getElementById('emailAddress').value;
    const userMessage = document.getElementById('userMessage').value;

    if (!fullName || !emailAddress || !userMessage) {
        Swal.fire({
            title: 'Please fill out all the fields!',
            icon: 'info',
            showConfirmButton: true,
            didClose: () => {
                return;
            },
        });
        
    }else{
    
    
        Swal.fire({
            title: 'Information saved!',
            icon: 'success',
            showConfirmButton: true,
            didClose: () => {
                const formData = {
                    fullName: fullName,
                    emailAddress: emailAddress,
                    userMessage: userMessage
                };
                localStorage.setItem('formData', JSON.stringify(formData));
                scrollToSection('subscribe');
            },
        });
}
}

window.addEventListener('beforeunload', saveCartToLocalStorage);


