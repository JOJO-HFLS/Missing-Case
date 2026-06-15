const files = [
  {
    id: "welcome",
    name: "README_请先读.txt",
    type: "doc",
    meta: "2 KB / 文档",
    icon: "TXT",
    body: `<div class="log">访客账号已启用。

第一层访问码不在单个文件里。
邮件告诉你顺序，照片告诉你数字，便签告诉你取位。

旧系统喜欢把“灯塔”写成 beacon。</div>`,
  },
  {
    id: "photo",
    name: "shoreline_206.png",
    type: "image",
    meta: "图片 / 有批注",
    icon: "IMG",
    body: `<img src="./assets/shoreline-clue.svg" alt="海岸灯塔照片，右下角写着 4 1 8" />
    <p class="message">图片元数据：拍摄地点 / North Pier / beacon visible</p>`,
  },
  {
    id: "archive",
    name: "archive_index.log",
    type: "doc",
    meta: "日志 / 已恢复",
    icon: "LOG",
    body: `<div class="log">A-17: mirror folder restored
B-04: old passphrase removed
C-21: beacon reference kept
D-09: use letters first, numbers later
E-13: second gate listens for the pier name</div>`,
  },
  {
    id: "route",
    name: "route_marker.url",
    type: "doc",
    meta: "快捷方式 / 隔离",
    icon: "URL",
    body: `<p>这个快捷方式指向一个被保险箱隐藏的目录。</p>
    <p><a href="#" data-dialog-jump="vault">cloudbox://private/archive/lighthouse</a></p>
    <p class="message">系统提示：需要先解锁保险箱。</p>`,
  },
  {
    id: "locked",
    name: "vault_hint.enc",
    type: "locked",
    meta: "加密 / 需要访问码",
    icon: "ENC",
    body: `<p>文件被锁定。去“保险箱”输入访问码。</p>
    <p class="message">提示：不是 418，也不只是 beacon。</p>`,
  },
];

const mails = [
  {
    id: "m1",
    from: "系统管理员",
    subject: "临时账号说明",
    body: `先看网盘里的 README，再看图片。密码由英文线索加数字线索组成。`,
  },
  {
    id: "m2",
    from: "夜班同事",
    subject: "别把完整密码发邮件",
    body: `我只敢说：英文部分是灯塔的旧代号。数字部分按便签说的取位。第二层如果问地点，别输城市，输码头名。`,
  },
  {
    id: "m3",
    from: "CloudBox 提醒",
    subject: "异常链接已隔离",
    body: `隔离链接：<a href="#" data-jump="vault">/private/vault</a>。如果你已经拼出访问码，就从这里进去。`,
  },
];

const notes = {
  shift: {
    title: "值班便签",
    text: "有人把 1、2、3、4、5、6 位写成了 041806。只取第 2、4、6 位，得到图片真正需要的三位数。",
  },
  photo: {
    title: "照片说明",
    text: "照片上的数字缺了前导零。和便签里的 041806 对照，最终数字是 418。",
  },
  archive: {
    title: "归档提醒",
    text: "中文“灯塔”在旧系统里统一写成 beacon。保险箱访问码就是英文线索加图片数字。",
  },
};

const state = {
  filter: "all",
  query: "",
};

const fileGrid = document.querySelector("#fileGrid");
const mailList = document.querySelector("#mailList");
const mailReader = document.querySelector("#mailReader");
const dialog = document.querySelector("#fileDialog");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogBody = document.querySelector("#dialogBody");
const viewTitle = document.querySelector("#viewTitle");

function renderFiles() {
  const query = state.query.trim().toLowerCase();
  const visible = files.filter((file) => {
    const matchesFilter = state.filter === "all" || file.type === state.filter;
    const matchesQuery = !query || `${file.name} ${file.meta}`.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });

  fileGrid.innerHTML = visible
    .map(
      (file) => `
        <button class="file-card" data-file="${file.id}">
          <span class="file-icon">${file.icon}</span>
          <strong>${file.name}</strong>
          <span>${file.meta}</span>
        </button>
      `,
    )
    .join("");
}

function renderMails() {
  mailList.innerHTML = mails
    .map(
      (mail) => `
        <button class="mail-item" data-mail="${mail.id}">
          <span>${mail.from}</span>
          <strong>${mail.subject}</strong>
        </button>
      `,
    )
    .join("");
}

function switchView(view) {
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });
  document.querySelectorAll(".view").forEach((panel) => {
    panel.classList.remove("active");
  });
  document.querySelector(`#${view}View`).classList.add("active");

  const titles = {
    drive: "共享网盘",
    mail: "邮件",
    notes: "便签",
    vault: "保险箱",
  };
  viewTitle.textContent = titles[view];
}

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => switchView(item.dataset.view));
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.filter = button.dataset.filter;
    renderFiles();
  });
});

fileGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-file]");
  if (!card) return;
  const file = files.find((item) => item.id === card.dataset.file);
  dialogTitle.textContent = file.name;
  dialogBody.innerHTML = file.body;
  dialog.showModal();
});

dialogBody.addEventListener("click", (event) => {
  const jump = event.target.closest("[data-dialog-jump]");
  if (!jump) return;
  event.preventDefault();
  dialog.close();
  switchView(jump.dataset.dialogJump);
});

document.querySelector("#closeDialog").addEventListener("click", () => dialog.close());

document.querySelector("#globalSearch").addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = document.querySelector("#searchInput").value;
  switchView("drive");
  renderFiles();
});

mailList.addEventListener("click", (event) => {
  const item = event.target.closest("[data-mail]");
  if (!item) return;
  const mail = mails.find((entry) => entry.id === item.dataset.mail);
  document.querySelectorAll(".mail-item").forEach((node) => node.classList.remove("active"));
  item.classList.add("active");
  mailReader.innerHTML = `
    <p class="eyebrow">${mail.from}</p>
    <h2>${mail.subject}</h2>
    <p>${mail.body}</p>
  `;
});

mailReader.addEventListener("click", (event) => {
  const link = event.target.closest("[data-jump]");
  if (!link) return;
  event.preventDefault();
  switchView(link.dataset.jump);
});

document.querySelector(".note-board").addEventListener("click", (event) => {
  const noteButton = event.target.closest("[data-note]");
  if (!noteButton) return;
  const note = notes[noteButton.dataset.note];
  document.querySelector("#noteDetail").innerHTML = `<h2>${note.title}</h2><p>${note.text}</p>`;
});

document.querySelector("#vaultForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#vaultCode");
  const message = document.querySelector("#vaultMessage");
  const code = input.value.trim().toLowerCase();

  if (code === "beacon418") {
    document.querySelector("#vaultContent").classList.remove("hidden");
    document.querySelector("#syncStatus").textContent = "隐藏文件夹已解锁";
    message.classList.remove("error");
    message.textContent = "访问码正确。隐藏文件夹已挂载。";
    return;
  }

  message.classList.add("error");
  message.textContent = "访问码错误。把英文线索和三位数字连在一起试试。";
});

renderFiles();
renderMails();
