export function getCategoryClass(category) {
  switch (category) {
    case "Food":
      return "bg-green-500";
    case "Transportation":
      return "bg-blue-500";
    case "Work":
      return "bg-gray-500";
    case "Education":
      return "bg-purple-500";
    case "Family":
      return "bg-pink-500";
    case "Entertainment":
      return "bg-yellow-500 text-black";
    case "Other":
      return "bg-orange-500";
    default:
      return "bg-gray-300 text-black";
  }
}
