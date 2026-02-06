document.getElementById('logoInput').addEventListener('change', function(e) {
    const reader = new FileReader();
    reader.onload = () => {
        const preview = document.getElementById('preview-logo');
        preview.src = reader.result;
        preview.style.display = 'block';
    }
    reader.readAsDataURL(e.target.files[0]);
});

function handleTypeChange() {
    const type = document.getElementById('reportType').value;
    document.getElementById('outType').innerText = type;
    const labelNo = document.getElementById('labelNo');
    if (type === 'LAB REPORT') labelNo.innerText = 'Lab no.';
    else labelNo.innerText = 'Assignment no.';
    update();
}

function update() {
    const ids = ['inDept', 'inCName', 'inCCode', 'inANo', 'inAName', 'inDate1', 'inDate2', 'inSN', 'inSI', 'inSD', 'inTN', 'inTDes', 'inTD'];
    ids.forEach(id => {
        const out = document.getElementById(id.replace('in', 'out'));
        if (out) out.innerText = document.getElementById(id).value;
    });
}

function downloadPDF() {
    const element = document.getElementById('cover-page');
    const opt = {
        margin: 0,
        filename: 'BAUST_Professional_Cover.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 4, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().from(element).set(opt).toPdf().get('pdf').then(function (pdf) {
        var totalPages = pdf.internal.getNumberOfPages();
        for (var i = totalPages; i > 1; i--) { pdf.deletePage(i); }
    }).save();
}
window.onload = update;