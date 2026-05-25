const input_viec_can_lam = document.getElementById('taskInput');
const nut_them = document.getElementById('addBtn');
const danh_sach = document.getElementById('taskList');

nut_them.addEventListener('click', function() {
    let text = input_viec_can_lam.value;

    if (text.length > 0) { // Đổi từ text !== '' sang kiểm tra độ dài
        let item_moi = document.createElement('li');
        item_moi.innerText = text; // Thay vì textContent
        
        danh_sach.appendChild(item_moi);
        
        input_viec_can_lam.value = ''; // Reset input
    }
});