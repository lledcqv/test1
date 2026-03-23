async function loadUGData() {
  const r = await fetch("data/ug_data.json");
  if (!r.ok) throw new Error("Cannot load ug_data.json");
  return await r.json();
}

async function renderUniversityDetail() {
  const container = document.getElementById("uniDetailContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const data = await loadUGData();
  const uni = (data.universities || []).find(u => u.id === id);

  if (!uni) {
    container.innerHTML = "<p>University not found.</p>";
    return;
  }

  container.innerHTML = (uni.colleges || []).map(college => `
    <div class="uni-row">
      <button class="uni-main-box" type="button" aria-expanded="false">
        <div class="uni-logo-circle">
          <img src="${college.logo || uni.logo}" alt="">
        </div>
        <span>${pickLang(college.name)}</span>
      </button>

      <div class="uni-dept-list">
        ${(college.departments || []).map(dep => `
          <a href="department-details.html?uni=${encodeURIComponent(uni.id)}&dept=${encodeURIComponent(dep.id)}"
             class="dept-box">
            ${pickLang(dep.name)}
          </a>
        `).join("")}
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderUniversityDetail);