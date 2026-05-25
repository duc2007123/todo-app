const input_viec_can_lam = document.getElementById('taskInput');
const nut_them = document.getElementById('addBtn');
const danh_sach = document.getElementById('taskList');

nut_them.addEventListener('click', function() {
    let text = input_viec_can_lam.value;

    if (text.length > 0) { 
        let item_moi = document.createElement('li');
        item_moi.innerText = text;
        
        danh_sach.appendChild(item_moi);
        
        input_viec_can_lam.value = '';
    }
});