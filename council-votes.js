const filters = document.querySelector(".vote-filters");
const topic = document.querySelector("#topic");
const body = document.querySelector("#body");
const member = document.querySelector("#member");
const count = document.querySelector("#vote-count");
const results = document.querySelector("#vote-results");

const voteLabels = {
  for: "In favour",
  against: "Opposed",
  absent: "Absent from vote",
  conflict: "Declared conflict",
  abstained: "Abstained",
  didNotVote: "Did not vote",
};

const formatDate = new Intl.DateTimeFormat("en-CA", {
  year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
});

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, url) {
  const anchor = element("a", text);
  anchor.href = url;
  return anchor;
}

function fillOptions(select, options) {
  for (const [value, label] of options) select.add(new Option(label, value));
}

function rollCall(votes, members) {
  const details = element("details");
  details.append(element("summary", "See how members voted"));
  const table = element("table", null, "roll-call");
  const heading = table.createTHead().insertRow();
  for (const label of ["Council member", "Vote"]) {
    const cell = element("th", label);
    cell.scope = "col";
    heading.append(cell);
  }
  const statuses = new Map(votes);
  const rows = table.createTBody();
  for (const [id, name] of Object.entries(members)) {
    if (!statuses.has(id)) continue;
    const row = rows.insertRow();
    const cell = element("th", name);
    cell.scope = "row";
    row.append(cell, element("td", statuses.get(id)));
  }
  details.append(table);
  return details;
}

function renderMotion(motion, meeting, votes, members) {
  const article = element("section", null, "motion");
  article.id = motion.id;
  const meta = element("div", null, "motion-meta");
  const date = element("time", formatDate.format(new Date(meeting.date)));
  date.dateTime = meeting.date;
  meta.append(date, element("span", meeting.body), element("span", motion.kind));

  article.append(
    meta,
    element("h3", motion.title),
    element("p", motion.summary),
    element("p", motion.result, "motion-result"),
    element("p", motion.record),
  );

  const selectedVote = votes.find(([id]) => id === member.value);
  if (selectedVote) article.append(element("p", members[member.value] + " — " + selectedVote[1]));
  if (votes.length) article.append(rollCall(votes, members));
  else article.append(element("p", "Individual votes unavailable."));

  const sources = element("div", null, "motion-sources");
  if (meeting.agenda) sources.append(link("City meeting agenda", meeting.agenda));
  for (const source of motion.sources) sources.append(link(source.label, source.url));
  article.append(sources);
  return article;
}

function render({ issues, meetings, members }) {
  const content = document.createDocumentFragment();
  let shown = 0;
  for (const issue of issues) {
    if (topic.value && topic.value !== issue.topic) continue;
    const article = element("article", null, "issue-record");
    article.id = issue.id;
    const header = element("header", null, "issue-heading");
    header.append(element("p", issue.topic, "issue-topic"), element("h2", issue.title));
    article.append(header);

    for (const motion of issue.motions) {
      const meeting = meetings[motion.meeting];
      if (body.value && body.value !== meeting.body) continue;
      const votes = Object.entries(motion.votes ?? {}).flatMap(([status, ids]) =>
        ids.map(id => [id, voteLabels[status]]),
      );
      if (member.value && !votes.some(([id]) => id === member.value)) continue;
      article.append(renderMotion(motion, meeting, votes, members));
      shown++;
    }

    if (article.childElementCount > 1) content.append(article);
  }
  results.replaceChildren(content);
  count.textContent = shown ? shown + (shown === 1 ? " vote shown" : " votes shown") : "No votes match these filters.";
}

async function load() {
  const response = await fetch("council-votes.json");
  if (!response.ok) throw new Error("Vote data could not be loaded");
  const data = await response.json();

  const topics = [...new Set(data.issues.map(issue => issue.topic))].sort();
  const bodies = [...new Set(Object.values(data.meetings).map(meeting => meeting.body))].sort();
  fillOptions(topic, topics.map(name => [name, name]));
  fillOptions(body, bodies.map(name => [name, name]));
  fillOptions(member, Object.entries(data.members));

  render(data);
  filters.hidden = false;
  filters.addEventListener("change", () => render(data));
  filters.addEventListener("submit", event => event.preventDefault());
}

load().catch(() => {
  count.textContent = "The voting record could not be loaded. Reload the page to try again.";
});
