document.getElementById('addBtn').onclick = function() {
    let oNhap = document.getElementById('taskInput');
    let danhSach = document.getElementById('taskList');
    let noiDung = oNhap.value;

    if (noiDung.trim() !== '') {
        let theLiMoi = document.createElement('li');
        theLiMoi.innerText = noiDung;

        let nutXoa = document.createElement('button');
        nutXoa.innerText = ' [X]';
        nutXoa.onclick = function() {
            danhSach.removeChild(theLiMoi);
        };

        theLiMoi.appendChild(nutXoa);
        danhSach.appendChild(theLiMoi);
        oNhap.value = '';
    }
};
