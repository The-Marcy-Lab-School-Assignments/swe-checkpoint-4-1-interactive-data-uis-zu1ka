export const renderProducts = (products) => {

    const productsList = document.querySelector('#products-list');
    const productCount = document.querySelector('#product-count');

    productsList.innerHTML = '';

    productCount.textContent = products.length;

    products.forEach(product => {
        const li = document.createElement('li');

        const img = document.createElement('img');
        img.src = product.thumbnail;
        img.alt = product.title;

        const h3 = document.createElement('h3');
        h3.textContent = product.title;

        const p = document.createElement('p');
        p.textContent = `$${product.price}`;

        li.dataset.id = product.id;

        // Append elements to li
        li.appendChild(img);
        li.appendChild(h3);
        li.appendChild(p);

        productsList.appendChild(li);
    });
};


export const renderProductDetails = (product) => {
    const detailsSection = document.querySelector('#product-details');

    detailsSection.innerHTML = '';

    detailsSection.classList.remove('hidden');

    const title = document.createElement('h2');
    title.id = 'product-title';
    title.textContent = product.title;

    const image = document.createElement('img');
    image.id = 'product-thumbnail';
    image.src = product.thumbnail;
    image.alt = product.title;

    const priceP = document.createElement('p');
    priceP.textContent = 'Price: $';
    const priceSpan = document.createElement('span');
    priceSpan.id = 'product-price';
    priceSpan.textContent = product.price;
    priceP.appendChild(priceSpan);

    const description = document.createElement('p');
    description.id = 'product-description';
    description.textContent = product.description;

    const ratingP = document.createElement('p');
    ratingP.textContent = 'Rating: ';
    const ratingSpan = document.createElement('span');
    ratingSpan.id = 'product-rating';
    ratingSpan.textContent = product.rating;
    ratingP.appendChild(ratingSpan);
    ratingP.append(' / 5');

    detailsSection.appendChild(title);
    detailsSection.appendChild(image);
    detailsSection.appendChild(priceP);
    detailsSection.appendChild(description);
    detailsSection.appendChild(ratingP);

};
