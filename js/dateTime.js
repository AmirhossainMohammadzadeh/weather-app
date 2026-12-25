import { weekendTitle } from "./callTags.js";
export const dateTiteleShow = () => {
  const date = new Date();
  const formatter = new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    day: "numeric",
    weekday: "long",
    month: "long",
  });
  let dateTow = formatter.formatToParts(date);
  const dayNumber = dateTow.find((object) => object.type === "day").value;
  const weekDay = dateTow.find((object) => object.type === "weekday").value;
  const monthName = dateTow.find((object) => object.type === "month").value;
  return (weekendTitle.textContent = `${weekDay} ${dayNumber} ${monthName}`);
};
