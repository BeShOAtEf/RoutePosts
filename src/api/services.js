import api from "./client";

/* ================= Auth / Users =================
   لو أي مسار هنا مختلف عن اللي في الـ Postman collection بتاعك، عدله من هنا بس. */
export const signIn = (body) => api.post("/users/signin", body).then((r) => r.data);
export const signUp = (body) => api.post("/users/signup", body).then((r) => r.data);
export const getMyProfile = () => api.get("/users/profile-data").then((r) => r.data);
export const getUserProfile = (id) => api.get(`/users/${id}/profile`).then((r) => r.data);
export const changePassword = (body) => api.patch("/users/change-password", body).then((r) => r.data);
export const uploadPhoto = (file) => {
  const formData = new FormData();
  formData.append("photo", file);
  return api.put("/users/upload-photo", formData).then((r) => r.data);
};

/* ================= Posts ================= */
export const getAllPosts = () => api.get("/posts").then((r) => r.data);
export const getSinglePost = (id) => api.get(`/posts/${id}`).then((r) => r.data);

function postForm({ body, image }) {
  const formData = new FormData();
  formData.append("body", body);
  if (image) formData.append("image", image);
  return formData;
}
export const createPost = (values) => api.post("/posts", postForm(values)).then((r) => r.data);
export const updatePost = ({ id, ...values }) =>
  api.put(`/posts/${id}`, postForm(values)).then((r) => r.data);
export const deletePost = (id) => api.delete(`/posts/${id}`).then((r) => r.data);
export const toggleLike = (id) => api.put(`/posts/${id}/like`).then((r) => r.data);

/* ================= Comments ================= */
export const getPostComments = (postId) =>
  api.get(`/posts/${postId}/comments`).then((r) => r.data);
export const createComment = ({ postId, content }) => {
  const formData = new FormData();
  formData.append("content", content);
  return api.post(`/posts/${postId}/comments`, formData).then((r) => r.data);
};
