// تشغيل الدوال عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
    loadHomeItems();
    loadTasks();
    loadNotes();
    loadAttendance();
});

// --- 1. إدارة تجهيزات البيت (home_items.html) ---
function addHomeItem() {
    const input = document.getElementById("homeItemInput");
    if (!input) return;
    const itemText = input.value.trim();
    if (!itemText) return;

    let items = JSON.parse(localStorage.getItem("homeItems")) || [];
    items.push({ text: itemText, completed: false });
    localStorage.setItem("homeItems", JSON.stringify(items));
    
    input.value = "";
    loadHomeItems();
}

function loadHomeItems() {
    const listContainer = document.getElementById("homeItemsList");
    if (!listContainer) return;

    let items = JSON.parse(localStorage.getItem("homeItems")) || [];
    listContainer.innerHTML = "";

    items.forEach((item, index) => {
        const li = document.createElement("li");
        li.className = item.completed ? "item completed" : "item";
        li.innerHTML = `
            <span onclick="toggleHomeItem(${index})" style="cursor: pointer; ${item.completed ? 'text-decoration: line-through; color: #9ca3af;' : ''}">${item.text}</span>
            <button onclick="deleteHomeItem(${index})" class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        `;
        listContainer.appendChild(li);
    });
}

function toggleHomeItem(index) {
    let items = JSON.parse(localStorage.getItem("homeItems")) || [];
    items[index].completed = !items[index].completed;
    localStorage.setItem("homeItems", JSON.stringify(items));
    loadHomeItems();
}

function deleteHomeItem(index) {
    let items = JSON.parse(localStorage.getItem("homeItems")) || [];
    items.splice(index, 1);
    localStorage.setItem("homeItems", JSON.stringify(items));
    loadHomeItems();
}


// --- 2. إدارة تذكيرات العمل / أرشفة المواقف (notes.html & archive.html) ---
function addNote() {
    const input = document.getElementById("noteInput");
    if (!input) return;
    const noteText = input.value.trim();
    if (!noteText) return;

    let notes = JSON.parse(localStorage.getItem("workNotes")) || [];
    const currentDate = new Date().toLocaleString("ar-EG", {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    notes.unshift({ text: noteText, date: currentDate });
    localStorage.setItem("workNotes", JSON.stringify(notes));

    input.value = "";
    loadNotes();
}

function loadNotes() {
    const container = document.getElementById("notesContainer");
    if (!container) return;

    let notes = JSON.parse(localStorage.getItem("workNotes")) || [];
    container.innerHTML = "";

    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "note-card";
        div.innerHTML = `
            <p class="note-text" style="word-break: break-word; flex: 1;">${note.text}</p>
            <div class="note-footer" style="display: flex; align-items: center; gap: 10px; margin-top: 8px;">
                <span class="note-date" style="font-size: 0.75rem; color: #6b7280;">${note.date}</span>
                <button onclick="deleteNote(${index})" class="delete-btn"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        container.appendChild(div);
    });
}

function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("workNotes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("workNotes", JSON.stringify(notes));
    loadNotes();
}


// --- 3. توزيعة الشغل والمهام (tasks.html) ---
function createTaskList() {
    const input = document.getElementById("taskListTitleInput");
    if (!input) return;
    const title = input.value.trim();
    if (!title) return;

    let lists = JSON.parse(localStorage.getItem("taskLists")) || [];
    lists.push({ title: title, tasks: [] });
    localStorage.setItem("taskLists", JSON.stringify(lists));

    input.value = "";
    loadTasks();
}

function loadTasks() {
    const container = document.getElementById("taskListsContainer");
    if (!container) return;

    let lists = JSON.parse(localStorage.getItem("taskLists")) || [];
    container.innerHTML = "";

    lists.forEach((list, listIndex) => {
        const div = document.createElement("div");
        div.className = "task-list-card";
        div.innerHTML = `
            <div class="list-header">
                <h3 style="color: #1f2937; font-size: 1.1rem;">${list.title}</h3>
                <button onclick="deleteTaskList(${listIndex})" class="delete-btn"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="task-input-row">
                <input type="text" id="taskInput-${listIndex}" placeholder="أضف مهمة جديدة...">
                <button onclick="addTask(${listIndex})">إضافة</button>
            </div>
            <ul class="tasks-sub-list" style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                ${list.tasks.map((task, taskIndex) => `
                    <li style="display: flex; justify-content: space-between; align-items: center; background: #f9fafb; padding: 10px; border-radius: 8px; border: 1px solid #f3f4f6;">
                        <span class="task-desc" style="flex: 1;">
                            <strong style="${task.completed ? 'text-decoration: line-through; color: #9ca3af;' : 'color: #374151;'}">${task.text}</strong>
                            ${task.completedTime ? `<br><small class="done-time" style="color: #10b981; font-size: 0.7rem;">تم: ${task.completedTime}</small>` : ''}
                        </span>
                        <div class="task-actions" style="display: flex; gap: 5px; align-items: center;">
                            <button onclick="toggleTask(${listIndex}, ${taskIndex})" class="done-btn ${task.completed ? 'active' : ''}">
                                ${task.completed ? 'تم الإنجاز ✓' : 'إنجاز'}
                            </button>
                            <button onclick="deleteTask(${listIndex}, ${taskIndex})" class="delete-btn" style="padding: 6px 10px;"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                    </li>
                `).join('')}
            </ul>
        `;
        container.appendChild(div);
    });
}

function addTask(listIndex) {
    const input = document.getElementById(`taskInput-${listIndex}`);
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    let lists = JSON.parse(localStorage.getItem("taskLists")) || [];
    lists[listIndex].tasks.push({ text: text, completed: false, completedTime: null });
    localStorage.setItem("taskLists", JSON.stringify(lists));
    loadTasks();
}

function toggleTask(listIndex, taskIndex) {
    let lists = JSON.parse(localStorage.getItem("taskLists")) || [];
    let task = lists[listIndex].tasks[taskIndex];

    task.completed = !task.completed;
    if (task.completed) {
        task.completedTime = new Date().toLocaleString("ar-EG", {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    } else {
        task.completedTime = null;
    }

    localStorage.setItem("taskLists", JSON.stringify(lists));
    loadTasks();
}

function deleteTask(listIndex, taskIndex) {
    let lists = JSON.parse(localStorage.getItem("taskLists")) || [];
    lists[listIndex].tasks.splice(taskIndex, 1);
    localStorage.setItem("taskLists", JSON.stringify(lists));
    loadTasks();
}

function deleteTaskList(listIndex) {
    let lists = JSON.parse(localStorage.getItem("taskLists")) || [];
    lists.splice(listIndex, 1);
    localStorage.setItem("taskLists", JSON.stringify(lists));
    loadTasks();
}


// --- 4. جدول الحضور والانصراف لكلين HM (attendance.html) ---
function loadAttendance() {
    const tbody = document.getElementById("attendanceTableBody");
    if (!tbody) return;

    let savedData = JSON.parse(localStorage.getItem("hmAttendance")) || {};
    tbody.innerHTML = "";

    let days = generateAttendanceDays();

    days.forEach((dayObj, index) => {
        let dayData = savedData[index] || { checkIn: "04:00 م", checkOut: "12:00 ص", note: "وردية مسائية" };
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td style="padding: 10px 4px; font-weight: 500; font-size: 0.85rem;">${dayObj.date}</td>
            <td style="padding: 10px 4px; color: #4b5563; font-size: 0.8rem;">${dayObj.dayName}</td>
            <td style="padding: 10px 4px;">
                <input type="text" id="checkIn-${index}" value="${dayData.checkIn}" placeholder="04:00 م" style="padding: 6px 4px; border-radius: 8px; border: 1px solid #d1d5db; width: 80px; text-align: center; font-size: 0.85rem; background: #f8fafc; color: #1f2937;">
            </td>
            <td style="padding: 10px 4px;">
                <input type="text" id="checkOut-${index}" value="${dayData.checkOut}" placeholder="12:00 ص" style="padding: 6px 4px; border-radius: 8px; border: 1px solid #d1d5db; width: 80px; text-align: center; font-size: 0.85rem; background: #f8fafc; color: #1f2937;">
            </td>
            <td style="padding: 10px 4px;"><input type="text" id="note-${index}" value="${dayData.note}" placeholder="ملاحظة..." style="padding: 6px; border-radius: 6px; border: 1px solid #d1d5db; width: 100%; font-size: 0.85rem;"></td>
        `;
        tbody.appendChild(tr);
    });
}

function generateAttendanceDays() {
    let days = [];
    let date = new Date();
    let currentDay = date.getDate();
    let year = date.getFullYear();
    let month = date.getMonth();
    
    if (currentDay < 26) {
        month = month - 1;
    }
    
    let startDate = new Date(year, month, 26);
    
    for (let i = 0; i < 31; i++) {
        let d = new Date(startDate);
        d.setDate(startDate.getDate() + i);
        
        if (d.getDate() === 26 && i > 0) break;

        let optionsDay = { weekday: 'long' };
        let optionsDate = { month: 'numeric', day: 'numeric' };
        
        days.push({
            date: d.toLocaleDateString('ar-EG', optionsDate),
            dayName: d.toLocaleDateString('ar-EG', optionsDay)
        });
    }
    return days;
}

function saveAttendance() {
    let savedData = {};
    let days = generateAttendanceDays();

    days.forEach((_, index) => {
        let checkIn = document.getElementById(`checkIn-${index}`).value;
        let checkOut = document.getElementById(`checkOut-${index}`).value;
        let note = document.getElementById(`note-${index}`).value;

        savedData[index] = { checkIn, checkOut, note };
    });

    localStorage.setItem("hmAttendance", JSON.stringify(savedData));
    alert("تم حفظ سجل الحضور والانصراف بنجاح على جهازك!");
}


// --- 5. إعدادات التطبيق وحذف البيانات (settings.html) ---
function clearAllData() {
    if (confirm("هل أنت متأكد من حذف جميع بيانات التطبيق؟")) {
        localStorage.clear();
        alert("تم مسح كافة البيانات بنجاح.");
        location.reload();
    }
}
