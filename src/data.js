// Teaching note: this array is intentionally in-memory to keep the first
// REST API lesson focused on HTTP and Express. Data resets when the server
// restarts. A later module can replace this with MongoDB + Mongoose.
export const services = [
  {
    id: 1,
    title: "Web Development",
    description: "Build responsive websites for student organizations.",
    price: 500,
    category: "Technology"
  },
  {
    id: 2,
    title: "Graphic Design",
    description: "Create posters and social media designs.",
    price: 300,
    category: "Design"
  }
];

export let nextServiceId = 3;
export function getNextServiceId() {
  const id = nextServiceId;
  nextServiceId += 1;
  return id;
}
