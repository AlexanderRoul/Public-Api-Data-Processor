const processPosts = (posts) => {
    for (let post of posts) {
        const {title,body} = post;
        console.log(`Title: ${title}\nBody: ${body}\n`);
    }

    const titlesAndiIds = posts.map(({id,title}) => ({id,title}));
    console.log('Titles and IDs:', titlesAndiIds);

    const user1Posts = posts.filter(({userId}) => userId === 1);
    console.log('Posts by User 1:', user1Posts);

    const postsCount = post.reduce((acc, {userId}) => {
        acc[userId] = (acc[userId] || 0) + 1;
        return acc;
    }, {});
    console.log('Posts count by user:', postsCount);

    const hasLongTitle = posts.some(({title}) => title.length > 50);
    console.log('Any title longer than 50 characters:', hasLongTitle);

    const sortedPosts = [...posts].sort((a,b) => a.title.localeCompare(b.title));

    console.log('Posts sorted by title:', sortedPosts);

    const user7Titles = posts
        .filter(({userId}) => userId === 7)
        .map(({title}) => title);
    console.log('Titles by User 7:', user7Titles);
};

const fetchAndProcessPosts = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("Fetched data successfully");
        processPosts(data);
    } catch (error) {
        console.error("Failed to fetch posts", error);
    }
};
fetchAndProcessPosts();