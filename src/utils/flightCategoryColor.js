export function getFlightCategoryColor(category) {
  switch (category) {
    case "VFR":
      return "green";
    case "MVFR":
      return "blue";
    case "IFR":
      return "red";
    case "LIFR":
      return "purple";
    default:
      return "gray";
  }
}
