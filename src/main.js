import { getProducts, getProductById, searchProducts } from './fetch-helpers.js';
import { renderProducts, renderProductDetails } from './dom-helpers.js';

const errorMessage = document.querySelector('#error-message');

function clearError() {
    errorMessage.textContent = '';
}

function displayError(error) {
    errorMessage.textContent = error.message;
}

getProducts()
    .then(({ data, error }) => {
        clearError();
        if (error) {
            displayError(error);
        } else {
            renderProducts(data);
        }
    });

const productsList = document.querySelector('#products-list');

productsList.addEventListener('click', (event) => {
    const productCard = event.target.closest('li');

    if (productCard) {
        const productId = productCard.dataset.id;

        getProductById(productId)
            .then(({ data, error }) => {
                clearError();
                if (error) {
                    displayError(error);
                } else {
                    renderProductDetails(data);
                }
            });
    }
});

const searchForm = document.querySelector('#search-form');

searchForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(searchForm);
    const query = formData.get('query');

    const { data, error } = await searchProducts(query);

    clearError();

    if (error) {
        displayError(error);
    } else {
        renderProducts(data);
        searchForm.reset();
    }
});

