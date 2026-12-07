async function fetchPost() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const json = await response.json();
        console.log(json);
    } catch (error) {
        console.error('Failed to fetch post:', error.message);
    }
}

fetchPost();