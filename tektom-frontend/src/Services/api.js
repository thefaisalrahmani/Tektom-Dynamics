//After Vercel Deploy code

import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001",
});

export default API;

//Before Vercel Deploy Code
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5001",
// });

// export default API;
