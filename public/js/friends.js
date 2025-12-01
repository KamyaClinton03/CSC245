console.log("File loaded:", new Date());
document.addEventListener("DOMContentLoaded", () => {
  refreshList();
});

  // ----- CREATE -----
  document.getElementById("addFriendForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const latenessCount = document.getElementById("latenessCount").value;
      const totalMinutesLate = document.getElementById("totalMinutesLate").value;

      const res = await fetch("/api/friends", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, latenessCount, totalMinutesLate })
      });

      showMessage("Welcome Friend!");
      refreshList();
  });

  // ----- UPDATE -----
  document.getElementById("updateFriendForm").addEventListener("submit", async (e) => {
      e.preventDefault();

      const id = document.getElementById("updateId").value;

      const data = {
          latenessCount: document.getElementById("updateLatenessCount").value,
          totalMinutesLate: document.getElementById("updateTotalMinutesLate").value
      };

      // remove empty fields
      Object.keys(data).forEach(key => {
          if (!data[key]) delete data[key];
      });

      await fetch(`/api/friends/${encodeURIComponent(id)}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
      });

      showMessage("Do Better SMH");
      refreshList();
  });

  // ----- DELETE -----
document.getElementById("deleteFriendForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("deleteName").value.trim();

  const res = await fetch(`/api/friends/${encodeURIComponent(name)}`, {
    method: "DELETE"
 });

  if (res.ok) {
      showMessage("Bye Bye!");
      refreshList();
  } else {
      showMessage("Error: Friend not found");
  }
});


// Refresh list
async function refreshList() {
  const list = document.getElementById("friendsList");
  const res = await fetch("/api/friends/");
  const friends = await res.json();

  list.innerHTML = "";

  friends.forEach(f => {
      const timesWord = f.latenessCount == 1 ? "time" : "times";

      const li = document.createElement("li");
      li.textContent =
        `${f.name} – Late ${f.latenessCount} ${timesWord}, Total Minutes Late: ${f.totalMinutesLate}`;

      list.appendChild(li);
  });
}


// Messages
function showMessage(msg) {
  const div = document.getElementById("messages");
  div.textContent = msg;
  setTimeout(() => div.textContent = "", 3000);
}

  