const dateTime = (hour) => {
  return hour >= 6 && hour < 18 ? "day" : "night";
};
export const theme = () => {
  const dateHours = new Date().getHours();
  if (dateTime(dateHours) === "day") {
    document.body.classList.remove("night");
  } else {
    document.body.classList.add("night");
  }
};