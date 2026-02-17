export const fetchData = (url) => {
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            return { data, error: null };
        })
        .catch(error => {
            return { data: null, error };
        });

};

export const getProducts = () => {
    return fetchData('https://dummyjson.com/products')
        .then(result => {
            if (result.data) {
                return { data: result.data.products, error: null };
            }
            return result;
        });

};

export const getProductById = (id) => {
    return fetchData(`https://dummyjson.com/products/${id}`);


};

export const searchProducts = async (query) => {

    try {
        const response = await fetch(`https://dummyjson.com/products/search?q=${query}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return { data: data.products, error: null };
    } catch (error) {
        return { data: null, error };
    }

};

