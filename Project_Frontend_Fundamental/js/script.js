const modal = document.getElementById('categoryModal');
const btnOpen = document.getElementById('openModal');
const btnCancel = document.querySelector('.btn-cancel');
const btnCloseIcon = document.querySelector('.close-icon');
const btnConfirm = document.getElementById('confirmAdd');

function openModal() {
    modal.style.display = 'flex';
}

function closeModal() {
    const maInput = document.getElementById('maDM');
    const tenInput = document.getElementById('tenDM');
    const maError = document.getElementById('maDMError');
    const tenError = document.getElementById('tenDMError');

    modal.style.display = 'none';
    document.getElementById('categoryForm').reset();
    
    maInput.classList.remove('input-error');
    tenInput.classList.remove('input-error');
    maError.style.display = 'none';
    tenError.style.display = 'none';
}

function handleSubmit() {
    const maInput = document.getElementById('maDM');
    const tenInput = document.getElementById('tenDM');
    const maError = document.getElementById('maDMError');
    const tenError = document.getElementById('tenDMError');

    let isValid = true;

    if (maInput.value.trim() === "") {
        maInput.classList.add('input-error');
        maError.style.display = 'block';
        isValid = false;
    } else {
        maInput.classList.remove('input-error');
        maError.style.display = 'none';
    }

    if (tenInput.value.trim() === "") {
        tenInput.classList.add('input-error');
        tenError.style.display = 'block';
        isValid = false;
    } else {
        tenInput.classList.remove('input-error');
        tenError.style.display = 'none';
    }

    if (isValid) {
        const statusValue = document.querySelector('input[name="status"]:checked').value;
        
        console.log({
            ma: maInput.value.trim(),
            ten: tenInput.value.trim(),
            trangThai: statusValue
        });

        alert("Thêm danh mục thành công!");
        closeModal();
    }
}

window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }

window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
}

function openModal() {
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
    document.getElementById('categoryForm').reset();
}

function handleSubmit() {
    const maValue = document.getElementById('maDM').value.trim();
    const tenValue = document.getElementById('tenDM').value.trim();

    if (!maValue || !tenValue) {
        alert("Vui lòng nhập đầy đủ thông tin bắt buộc!");
        return;
    }

    alert("Đã thêm danh mục: " + tenValue);
    closeModal();
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}
}
const productModal = document.getElementById('productModal');

function openProductModal() {
    productModal.style.display = 'flex';
}

function closeProductModal() {
    productModal.style.display = 'none';
    document.getElementById('productForm').reset();
    
    // Xóa tất cả trạng thái lỗi cũ
    const inputs = document.querySelectorAll('#productForm input');
    const errors = document.querySelectorAll('#productForm .error-message');
    inputs.forEach(input => input.classList.remove('input-error'));
    errors.forEach(error => error.style.display = 'none');
}

function handleProductSubmit() {
    const maSP = document.getElementById('maSP');
    const tenSP = document.getElementById('tenSP');
    const hinhAnh = document.getElementById('hinhAnh');
    
    let isValid = true;

    if (maSP.value.trim() === "") {
        setError(maSP, "maSPError", "Mã sản phẩm không được để trống");
        isValid = false;
    } else {
        clearError(maSP, "maSPError");
    }

    if (tenSP.value.trim() === "") {
        setError(tenSP, "tenSPError", "Tên sản phẩm không được để trống");
        isValid = false;
    } else {
        clearError(tenSP, "tenSPError");
    }

    if (isValid) {
        alert("Thêm sản phẩm thành công!");
        closeProductModal();
    }
}

function setError(input, errorId, message) {
    input.classList.add('input-error');
    const errorElement = document.getElementById(errorId);
    errorElement.innerText = message;
    errorElement.style.display = 'block';
}

function clearError(input, errorId) {
    input.classList.remove('input-error');
    document.getElementById(errorId).style.display = 'none';
}
window.onclick = function(event) {
    if (event.target === productModal) {
        closeProductModal();
    }
}
const giaValue = document.getElementById('giaSP').value;
if (isNaN(giaValue) || giaValue <= 0) {
    setError(document.getElementById('giaSP'), "giaError", "Giá phải lớn hơn 0");
    isValid = false;
}