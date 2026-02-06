<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>BAUST Cover Page Fix</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
</head>
<body>
<div class="editor-container">
    <div class="input-grid">
        <div class="full-width">
            <label>Select Logo:</label>
            <input type="file" id="logoInput" accept="image/*">
        </div>
        <div class="full-width">
            <label>Report Type:</label>
            <select id="reportType" onchange="handleTypeChange()">
                <option value="ASSIGNMENT">ASSIGNMENT</option>
                <option value="LAB REPORT">LAB REPORT</option>
            </select>
        </div>
        <input type="text" id="inCName" placeholder="Course Name" oninput="update()">
        <input type="text" id="inCCode" placeholder="Course Code" oninput="update()">
        <input type="text" id="inANo" placeholder="Number (e.g. 01)" oninput="update()">
        <input type="text" id="inAName" placeholder="Topic/Experiment Name" oninput="update()">
        <input type="text" id="inDate1" placeholder="Date" oninput="update()">
        <input type="text" id="inDate2" placeholder="Submission Date" oninput="update()">
        </div>
    <button onclick="downloadPDF()">Download Single Page PDF</button>
</div>

<div id="cover-page">
    <div class="header">
        <div class="logo-box"><img id="preview-logo" src=""></div>
        <div class="uni-name">Bangladesh Army University of Science and Technology, Khulna</div>
        <div class="dept-name-header" id="outDept">DEPARTMENT OF COMPUTER SCIENCE & ENGINEERING</div>
    </div>
    <div class="report-title" id="outType">ASSIGNMENT</div>
    <div class="info-section">
        <div class="info-row"><div class="label-cell">Course Name</div><div class="dots-cell">:</div><div id="outCName"></div></div>
        <div class="info-row"><div class="label-cell">Course Code</div><div class="dots-cell">:</div><div id="outCCode"></div></div>
        <div class="info-row"><div class="label-cell" id="labelNo">Assignment no.</div><div class="dots-cell">:</div><div id="outANo"></div></div>
        <div class="info-row"><div class="label-cell" id="labelTopic">Topic Name</div><div class="dots-cell">:</div><div id="outAName"></div></div>
        <div class="info-row"><div class="label-cell" id="labelDate1">Date of Assignment</div><div class="dots-cell">:</div><div id="outDate1"></div></div>
        <div class="info-row"><div class="label-cell">Date of Submission</div><div class="dots-cell">:</div><div id="outDate2"></div></div>
    </div>
    </div>
<script src="script.js"></script>
</body>
</html>
