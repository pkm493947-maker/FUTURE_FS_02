const leadForm = document.getElementById("leadForm");
const leadTableBody = document.getElementById("leadTableBody");

leadForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const leadData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        source: document.getElementById("source").value,
        status: document.getElementById("status").value,
        follow_up_date: document.getElementById("followup").value,
        notes: document.getElementById("notes").value
    };

    const response = await fetch("http://localhost:5000/addLead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadData)
    });

    const result = await response.json();
    alert(result.message);

    leadForm.reset();
    loadLeads();
});

async function loadLeads() {
    const response = await fetch("http://localhost:5000/leads");
    const leads = await response.json();

    leadTableBody.innerHTML = "";

    leads.forEach((lead) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.source}</td>

            <td>
                <select onchange="updateLead(${lead.id}, this.value, '${lead.notes}', '${lead.follow_up_date || ""}')">
                    <option value="New" ${lead.status === "New" ? "selected" : ""}>New</option>
                    <option value="Contacted" ${lead.status === "Contacted" ? "selected" : ""}>Contacted</option>
                    <option value="Converted" ${lead.status === "Converted" ? "selected" : ""}>Converted</option>
                </select>
            </td>

            <td>
                <input type="text" value="${lead.notes}" 
                onchange="updateLead(${lead.id}, '${lead.status}', this.value, '${lead.follow_up_date || ""}')">
            </td>

            <td>
                <input type="date" value="${lead.follow_up_date ? lead.follow_up_date.split('T')[0] : ''}"
                onchange="updateLead(${lead.id}, '${lead.status}', '${lead.notes}', this.value)">
            </td>

            <td>
                <button onclick="deleteLead(${lead.id})">Delete</button>
            </td>
        `;

        leadTableBody.appendChild(row);
    });
}

async function deleteLead(id) {
    const response = await fetch(`http://localhost:5000/deleteLead/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();
    alert(result.message);

    loadLeads();
}

async function updateLead(id, status, notes, follow_up_date) {
    const response = await fetch(`http://localhost:5000/updateLead/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes, follow_up_date })
    });

    const result = await response.json();
    console.log(result.message);
}

loadLeads();
