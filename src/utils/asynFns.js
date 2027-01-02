const BASE_URL = "http://localhost:3000/posts";
export async function fetchPosts(page = 1) {
  try {
    const res = await fetch(`${BASE_URL}?_page=${page}&_per_page=5`);
    if (!res.ok) throw new Error("Network response was not ok");

    const data = await res.json();

    // console.log(data);

    return data;
  } catch (err) {
    console.error(err);
  }
}
