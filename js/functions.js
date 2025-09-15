function openOverlay(images) {
    const overlay = document.getElementById('imageOverlay');
    const scrollableImages = document.querySelector('.scrollable-images');
    const siteContainer = document.getElementById('container');
    const body = document.body;
    

    siteContainer.classList.add('body-blur');

    scrollableImages.innerHTML = '';

    images.forEach((imageUrl) => {
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = 'Image';
        scrollableImages.appendChild(img);
    });

    overlay.classList.add('show');
    body.style.overflow = 'hidden';
}



function closeOverlay() {
    const overlay = document.getElementById('imageOverlay');
    const siteContainer = document.getElementById('container');
    const body = document.body;
    
    siteContainer.classList.remove('body-blur');
    overlay.classList.remove('show');
    body.style.overflow = 'auto';
}

function handleClick(productName) {
    const productImages = {
        'Taba': [
            'images/products/taba.png',
            'images/products/taba.png',
            'images/products/taba.png',
        ],
        'Balat': [
            'images/products/balat2.jpg',
            'images/products/balat3.jpg',
            'images/products/balat4.jpg',
        ],
        'Giniling': [
            'images/products/giniling2.jpg',  
            'images/products/giniling3.jpg',
            'images/products/giniling4.jpg',
        ],
        'Laman': [
            'images/products/laman2.jpg',
            'images/products/laman3.jpg',
            'images/products/laman4.jpg',
        ],
        'Buntot': [
            'images/products/buntot3.jpg',
            'images/products/buntot2.jpg',
            'images/products/buntot1.jpg',
        ],
        'Paa': [
            'images/products/paa3.jpg',
            'images/products/paa2.jpg',
            'images/products/paa1.jpg',
        ],
        'Atay': [
            'images/products/atay3.jpg',
            'images/products/atay2.jpg',
            'images/products/atay4.jpg',
        ],
        'Buto-Buto': [
            'images/products/bb2.jpg',
            'images/products/bb3.jpg',
            'images/products/bb4.jpg',
        ],
        'Spare Ribs': [
            'images/products/ribs2.jpg',
            'images/products/ribs3.jpg',
            'images/products/ribs4.jpg',
        ],
        'Pata': [
            'images/products/pata2.jpg',
            'images/products/pata3.jpg',
            'images/products/pata4.jpg',
        ],
        'Porkchop': [
            'images/products/pc2.jpg',
            'images/products/pc3.jpg',
            'images/products/pc4.jpg',
        ],
        'Liempo': [
            'images/products/liempo2.jpg',
            'images/products/liempo3.jpg',
            'images/products/liempo4.jpg',
        ],
        'Adobo Cut': [
            'images/products/adobo2.jpg',
            'images/products/adobo3.jpg',
            'images/products/adobo4.jpg',
        ],
        'Dugo': [
            'images/products/dugo2.jpg',
            'images/products/dugo3.jpg',
            'images/products/dugo4.jpg',
        ],
        'Ulo': [
            'images/products/ulo2.jpg',
            'images/products/ulo3.jpg',
            'images/products/ulo4.jpg',
        ],
        'Longganisa': [
            'images/products/long2.jpg',
            'images/products/long3.jpg',
            'images/products/long4.jpg',
        ],
        'Mascara': [
            'images/products/mascara2.jpg',
            'images/products/mascara3.jpg',
            'images/products/mascara4.jpg',
        ],
        'Isaw': [
            'images/products/isaw2.jpg',
            'images/products/isaw3.jpg',
            'images/products/isaw4.jpg',
        ],
        'Kalinawan': [
            'images/products/kalinawan2.jpg',
            'images/products/kalinawan3.jpg',
            'images/products/kalinawan4.jpg',
        ],
        'Baga': [
            'images/products/baga2.jpg',
            'images/products/baga3.jpg',
            'images/products/baga1.jpg',
        ],
        'Bituka': [
            'images/products/bituka1.jpg',
            'images/products/bituka1.jpg',
            'images/products/bituka1.jpg',
        ],
        'Laga': [
            'images/products/laga2.jpg',
            'images/products/laga3.jpg',
            'images/products/laga4.jpg',
        ],
    };

    const images = productImages[productName];

    if (images) {
        openOverlay(images);
    }
}


function dispAlert(productName){
    alert('You have clicked ' + productName);
}

var isShowing = false;

function showMap() {

    localStorage.clear();

    if(!isShowing){
        isShowing = true
        var mapContainer = document.getElementById('mapContainer');
     
         mapContainer.innerHTML = '<iframe src="https://www.google.com/maps/embed?pb=!3m2!1sen!2sph!4v1701949712080!5m2!1sen!2sph!6m8!1m7!1sBwGHdw_BgREcytOrRpP1iw!2m2!1d14.06944104094345!2d122.9625883524336!3f208.44978299731912!4f-2.3805236710209527!5f0.7820865974627469" width="100%" height="500" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
    
    }else{
        closeMap();
    }

  }


function closeMap(){
    isShowing = false
    var mapContainer = document.getElementById('mapContainer');
        mapContainer.innerHTML = '';

}

function addNewProduct() {
    try {
        const form = document.getElementById('addProductForm');
        const productName = form.productName.value;
        const productDisc = form.productDisc.value;
        const productPrice = parseFloat(form.productPrice.value);
        const productImage = form.productImage.files[0]; // Get the selected file

        // Validate inputs  
        if (!productName || isNaN(productPrice) || !productImage) {
            Swal.fire({
                title: 'Please dont leave fields empty!',
                icon: 'error',
                showConfirmButton: false,
                timer: 1500
            });
            return;
        }

        // Create a new list item
        const newListitem = document.createElement('li');
        newListitem.classList.add('wow', 'fadeInUp');
        newListitem.setAttribute('data-wow-duration', '300ms');
        newListitem.setAttribute('data-wow-delay', '800ms');

        // Display the selected image
        const imageUrl = productImage ? URL.createObjectURL(productImage) : 'images/blog/default-image.jpg';
        newListitem.innerHTML = `
            <div class="blog-img">
                <img src="${imageUrl}" alt="blog-img" onclick="handleClick('${productName}')">
            </div>
            <div class="content-right">
                <img class="overlay-image" src="images/slider/icons/cart.png" alt="${productName.toLowerCase()}" onclick="addToCart('${productName}', ${productPrice})">
                <h3>${productName}</h3>
                <p>${productDisc}</p>
            </div>
        `;

        // Save the new product to localStorage
        const existingProducts = JSON.parse(localStorage.getItem('products')) || [];
        const newProduct = {
            name: productName,
            price: productPrice,
            image: imageUrl,
            description: productDisc,
        };
        existingProducts.push(newProduct);
        localStorage.setItem('products', JSON.stringify(existingProducts));

        // Append the new list item to the existing list
        const existingList = document.querySelector('#blog ul');
        existingList.appendChild(newListitem);

        Swal.fire({
            title: 'Added to product list!',
            icon: 'success',
            showConfirmButton: false,
            timer: 1500
        });

        form.reset();
    } catch (e) {
        alert(e.message);
    }
}


function initializeProductList() {
    const existingList = document.querySelector('#blog ul');
    const existingProducts = JSON.parse(localStorage.getItem('products')) || [];

    existingProducts.forEach(product => {
        const newListitem = document.createElement('li');
        newListitem.classList.add('wow', 'fadeInUp');
        newListitem.setAttribute('data-wow-duration', '300ms');
        newListitem.setAttribute('data-wow-delay', '800ms');

        newListitem.innerHTML = `
            <div class="blog-img">
                <img src="${product.image}" alt="blog-img" onclick="handleClick('${product.name}')">
            </div>
            <div class="content-right">
                <img class="overlay-image" src="images/slider/icons/cart.png" alt="Overlay Image" onclick="addToCart('${product.name}', ${product.price})">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
            </div>
        `;

        existingList.appendChild(newListitem);
    });
}

window.onload = initializeProductList;

function showAddForm() {
    document.getElementById('addProductOverlay').style.display = 'block';
}

function closeAddForm() {
    document.getElementById('addProductOverlay').style.display = 'none';
}


function showLoginForm() {
    document.getElementById('loginFormOverlay').style.display = 'block';
}

function closeLoginForm() {
    document.getElementById('loginFormOverlay').style.display = 'none';
}

function submitLoginForm() {
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;

    if (username === 'admin' && password === 'admin') {

        Swal.fire({
            title: 'Login Successful!',
            icon: 'success',
            showConfirmButton: false,
            timer: 1500
        });

        showAddForm();
        closeLoginForm();
    } else {
        Swal.fire({
            title: 'Wrong username or password!',
            icon: 'error',
            showConfirmButton: false,
            timer: 1500
        });
    }
}