async function createFriend(name, latenessCount, totalMinutesLate) {
    const res = await fetch("/api/friends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, latenessCount, totalMinutesLate })
    });
    return res.json();
}

async function getAllFriends() {
    const res = await fetch("/api/friends/");
    return res.json();
}

async function getFriend(name) {
    const res = await fetch(`/api/friends/${name}`);
    return res.json();
}

async function updateFriend(name, data) {
    const res = await fetch(`/api/friends/${name}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return res.json();
}

async function deleteFriend(name) {
    const res = await fetch(`/api/friends/${name}`, { method: "DELETE" });
    return res.json();
}

console.log("clients.js loaded");
