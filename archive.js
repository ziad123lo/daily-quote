const daysToShow = 7;
const dayMs = 86400000;
const list = document.getElementById("list");
const today = new Date();

for (let i = 0; i < Math.min(daysToShow, QUOTES.length); i++) {
    let date = new Date(today);
    date.setDate(today.getDate() - i);

    let day = Math.floor(date.getTime() / dayMs);
    let index = day % QUOTES.length;
    let quote = QUOTES[index][0];
    let author = QUOTES[index][1];

    let label;
    if (i === 0) {
        label = "Today";
    } else if (i === 1) {
        label = "Yesterday";
    } else {
        label = date.toLocaleDateString(undefined, {
            weekday: "short",
            month: "short",
            day: "numeric"
        });
    }
    let li = document.createElement("li");
    let time = document.createElement("time");
    time.dateTime = date.toISOString().slice(0, 10);
    time.textContent = label;

    let content = document.createElement("div");
    let q = document.createElement("q");
    q.textContent = quote;

    let by = document.createElement("span");
    by.className = "by";
    by.textContent = author;

    content.append(q, by);
    li.append(time, content);
    list.append(li);
}