// =========================================================================
// 1. DEKLARASI VARIABEL DENGAN CONST & LET (Bab 2.3)
// =========================================================================
const anggotaKelompok = [
  { nama: "Ahmad Ilham", nim: "240511095" },
  { nama: "Azzifa Mutia Rahman", nim: "240511008" },
  { nama: "Kiki Aninda", nim: "240511004" },
  { nama: "Mahfuzh Zahir Baihaqie", nim: "240511069" },
  { nama: "Naufal Yusuf", nim: "240511156" }
];

let tasks = [
  { id: 1, title: "Mempelajari let, const, dan Arrow Function", category: "Praktikum ES6+", priority: "Tinggi", completed: true },
  { id: 2, title: "Implementasi querySelector & createElement", category: "Manipulasi DOM", priority: "Sedang", completed: false },
  { id: 3, title: "Finalisasi Makalah Pemrograman Berbasis Platform", category: "Makalah & Laporan", priority: "Tinggi", completed: false }
];

let currentFilter = "all";

// =========================================================================
// 2. MENYELEKSI ELEMEN DOM (Bab 3.3: getElementById, querySelector, querySelectorAll)
// =========================================================================
const taskForm = document.getElementById("taskForm");
const taskInput = document.querySelector("#taskInput");
const taskCategory = document.querySelector("#taskCategory");
const taskPriority = document.querySelector("#taskPriority");
const taskList = document.querySelector("#taskList");
const errorMsg = document.getElementById("errorMsg");

const statTotal = document.getElementById("statTotal");
const statActive = document.getElementById("statActive");
const statDone = document.getElementById("statDone");

const inspectorConcept = document.getElementById("inspectorConcept");
const inspectorDesc = document.getElementById("inspectorDesc");
const inspectorCode = document.getElementById("inspectorCode");
const playgroundResult = document.getElementById("playgroundResult");

// =========================================================================
// 3. ARROW FUNCTION & LIVE INSPECTOR HELPER (Bab 2.4 & 3.4)
// =========================================================================
const updateInspector = (concept, description, codeSnippet) => {
  inspectorConcept.textContent = concept;
  inspectorDesc.textContent = description;
  inspectorCode.textContent = codeSnippet;
};

// =========================================================================
// 4. DESTRUCTURING & REDUCE UNTUK STATISTIK (Bab 2.6)
// =========================================================================
const updateStats = () => {
  const summary = tasks.reduce(
    (acc, item) => {
      acc.total += 1;
      item.completed ? (acc.done += 1) : (acc.active += 1);
      return acc;
    },
    { total: 0, active: 0, done: 0 }
  );

  // Object Destructuring
  const { total, active, done } = summary;
  statTotal.textContent = total;
  statActive.textContent = active;
  statDone.textContent = done;
};

// =========================================================================
// 5. MEMBUAT & MENAMBAHKAN ELEMEN DOM (Bab 3.5 & 3.6)
// =========================================================================
const createTaskElement = (task) => {
  // Destructuring properti objek task
  const { id, title, category, priority, completed } = task;

  const li = document.createElement("li");
  li.className = `task-item ${completed ? "completed" : ""}`;
  li.setAttribute("data-id", id);

  // Template Literal untuk struktur isi item
  li.innerHTML = `
    <div class="task-left">
      <input type="checkbox" ${completed ? "checked" : ""} aria-label="Tandai selesai" />
      <div>
        <div class="task-title">${title}</div>
        <div class="task-meta">
          <span class="badge">${category}</span>
          <span class="badge badge-${priority.toLowerCase()}">Prioritas: ${priority}</span>
        </div>
      </div>
    </div>
    <button type="button" class="btn-danger btn-delete" style="padding: 0.35rem 0.7rem; font-size: 0.78rem;">Hapus</button>
  `;

  // Event Toggle Selesai (classList.toggle)
  const checkbox = li.querySelector('input[type="checkbox"]');
  checkbox.addEventListener("change", () => {
    task.completed = checkbox.checked;
    li.classList.toggle("completed", task.completed);
    updateStats();

    updateInspector(
      "classList.toggle() & Arrow Function",
      `Mengubah status selesai pada tugas "${title}" tanpa reload halaman.`,
      `const li = document.querySelector('[data-id="${id}"]');\nli.classList.toggle("completed", ${task.completed});`
    );

    if (currentFilter !== "all") renderTasks();
  });

  // Event Hapus Elemen (Bab 3.7: element.remove())
  const deleteBtn = li.querySelector(".btn-delete");
  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter((item) => item.id !== id);
    li.remove();
    updateStats();
    if (tasks.length === 0) renderTasks();

    updateInspector(
      "element.remove() & Array.filter()",
      `Menghapus elemen <li> secara langsung dari pohon DOM dan memperbarui state array.`,
      `tasks = tasks.filter((item) => item.id !== ${id});\nli.remove();`
    );
  });

  return li;
};

const renderTasks = () => {
  taskList.replaceChildren();

  const filtered = tasks.filter((t) => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "Tidak ada tugas pada kategori tampilan ini.";
    taskList.append(empty);
  } else {
    filtered.forEach((task) => {
      const el = createTaskElement(task);
      taskList.append(el);
    });
  }

  updateStats();
};

// =========================================================================
// 6. VALIDASI FORM & APPEND / PREPEND (Bab 3.5, 3.6, 3.8)
// =========================================================================
const handleAddTask = (position = "append") => {
  const title = taskInput.value.trim();

  if (title.length < 3) {
    taskInput.classList.add("input-error");
    errorMsg.classList.add("visible");
    updateInspector(
      "Validasi Form & classList.add()",
      "Menampilkan pesan error validasi karena input kurang dari 3 karakter.",
      `taskInput.classList.add("input-error");\nerrorMsg.classList.add("visible");`
    );
    return;
  }

  taskInput.classList.remove("input-error");
  errorMsg.classList.remove("visible");

  const newTask = {
    id: Date.now(),
    title,
    category: taskCategory.value,
    priority: taskPriority.value,
    completed: false
  };

  // Spread Operator untuk memperbarui array
  if (position === "prepend") {
    tasks = [newTask, ...tasks];
  } else {
    tasks = [...tasks, newTask];
  }

  taskInput.value = "";
  currentFilter = "all";
  updateFilterButtons();
  renderTasks();

  const methodUsed = position === "prepend" ? "ul.prepend(li)" : "ul.append(li)";
  const spreadExample = position === "prepend" ? "[newTask, ...tasks]" : "[...tasks, newTask]";

  updateInspector(
    `${methodUsed} & Spread Operator`,
    `Membuat elemen <li> baru via createElement() dan menyisipkannya ke DOM.`,
    `const li = document.createElement("li");\nli.textContent = "${title}";\ntasks = ${spreadExample};\n${methodUsed};`
  );
};

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleAddTask("append");
});

document.getElementById("btnPrepend").addEventListener("click", () => {
  handleAddTask("prepend");
});

// =========================================================================
// 7. FILTER QUERYSELECTORALL & REPLACECHILDREN (Bab 3.3c & 3.7)
// =========================================================================
const filterButtons = document.querySelectorAll(".filter-btn");

const updateFilterButtons = () => {
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });
};

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    updateFilterButtons();
    renderTasks();

    updateInspector(
      "querySelectorAll() & forEach()",
      `Menyeleksi semua tombol filter dan menyaring tugas berdasarkan status "${currentFilter}".`,
      `const buttons = document.querySelectorAll(".filter-btn");\nbuttons.forEach((btn) => btn.classList.toggle("active"));`
    );
  });
});

document.getElementById("btnClearAll").addEventListener("click", () => {
  tasks = [];
  taskList.replaceChildren();
  renderTasks();

  updateInspector(
    "ul.replaceChildren()",
    "Menghapus seluruh elemen anak (<li>) di dalam daftar <ul> secara sekaligus.",
    `const ul = document.querySelector("#taskList");\nul.replaceChildren();`
  );
});

// =========================================================================
// 8. TOGGLE MODE GELAP / TERANG (Bab 3.5b: classList.toggle)
// =========================================================================
const btnTheme = document.getElementById("btnTheme");
btnTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  btnTheme.textContent = isDark ? "Mode Terang" : "Mode Gelap";

  updateInspector(
    'document.body.classList.toggle("dark")',
    "Mengubah tema antarmuka antara Mode Terang dan Mode Gelap dengan memisahkan CSS & JS.",
    `document.body.classList.toggle("dark");\nbtnTheme.textContent = "${btnTheme.textContent}";`
  );
});

// =========================================================================
// 9. MINI PLAYGROUND SINTAKS ES6+ (Bab 2.5 & 2.6)
// =========================================================================
document.getElementById("btnDemoTemplate").addEventListener("click", () => {
  const mahasiswa = {
    nama: "Mahfuzh Zahir Baihaqie",
    prodi: "Teknik Informatika",
    kampus: "Universitas Muhammadiyah Cirebon"
  };
  const { nama, prodi, kampus } = mahasiswa;
  const pesan = `Halo, ${nama} dari Prodi ${prodi} (${kampus})!`;

  playgroundResult.innerHTML = `<strong>Output:</strong> ${pesan}`;
  updateInspector(
    "Destructuring & Template Literal",
    "Mengekstrak properti objek ke variabel dan menggabungkannya dengan backtick (`).",
    `const { nama, prodi, kampus } = mahasiswa;\nconst pesan = \`Halo, \${nama} dari Prodi \${prodi} (\${kampus})!\`;`
  );
});

document.getElementById("btnDemoSpreadRest").addEventListener("click", () => {
  const nilaiTugas = [85, 90];
  const semuaNilai = [...nilaiTugas, 95, 100]; // Spread Operator

  // Rest Operator
  const hitungRataRata = (...angka) => {
    const total = angka.reduce((acc, val) => acc + val, 0);
    return (total / angka.length).toFixed(2);
  };

  const rataRata = hitungRataRata(...semuaNilai);
  playgroundResult.innerHTML = `<strong>Array Gabungan (Spread):</strong> [${semuaNilai.join(", ")}] <br/><strong>Rata-rata (Rest + Reduce):</strong> ${rataRata}`;

  updateInspector(
    "Spread & Rest Operator (...)",
    "Menggabungkan array nilai menggunakan Spread dan menghitung rata-rata via Rest parameter.",
    `const semuaNilai = [...nilaiTugas, 95, 100];\nconst hitungRataRata = (...angka) => angka.reduce((a, b) => a + b, 0) / angka.length;`
  );
});

// =========================================================================
// 10. MODAL DAFTAR KELOMPOK MAKALAH
// =========================================================================
const teamModal = document.getElementById("teamModal");
const memberTableBody = document.getElementById("memberTableBody");

anggotaKelompok.forEach(({ nama, nim }) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td>${nama}</td><td>${nim}</td>`;
  memberTableBody.append(tr);
});

document.getElementById("btnTeam").addEventListener("click", () => {
  teamModal.classList.add("open");
});

const closeModal = () => teamModal.classList.remove("open");
document.getElementById("btnCloseModal").addEventListener("click", closeModal);
document.getElementById("btnCloseModalBottom").addEventListener("click", closeModal);
teamModal.addEventListener("click", (e) => {
  if (e.target === teamModal) closeModal();
});

// Render awal saat halaman dibuka
renderTasks();
updateInspector(
  "DOMContentLoaded & Render Awal",
  "Menyeleksi elemen DOM dan merender daftar tugas awal menggunakan ES6+.",
  `const taskList = document.querySelector("#taskList");\nrenderTasks();`
);