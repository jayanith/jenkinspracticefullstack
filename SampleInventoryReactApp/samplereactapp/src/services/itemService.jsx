const API_URL = "http://localhost:8081/api/items";

export const getAllItems = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const getItemById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

export const createItem = async (item) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  return res.json();
};

export const updateItem = async (id, item) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  return res.json();
};

export const deleteItem = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  return res.ok;
};
