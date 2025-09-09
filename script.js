const gradePoints = {
    'A': 5,
    'B': 4,
    'C': 3,
    'D': 2,
    'E': 1,
    'F': 0
};

function generateSubjects() {
    let numSubjects = document.getElementById('numSubjects').value;
    let subjectsContainer = document.getElementById('subjectsContainer');
    subjectsContainer.innerHTML = '';

    for (let i = 0; i < numSubjects; i++) {
        let div = document.createElement('div');
        div.classList.add('subject-row');

        let subjectSelect = document.createElement('select');
        subjectSelect.innerHTML = `
            <option value="A">A (5)</option>
            <option value="B">B (4)</option>
            <option value="C">C (3)</option>
            <option value="D">D (2)</option>
            <option value="E">E (1)</option>
            <option value="F">F (0)</option>
        `;

        let creditInput = document.createElement('input');
        creditInput.type = 'number';
        creditInput.min = 1;
        creditInput.placeholder = 'Credit Units';

        div.appendChild(subjectSelect);
        div.appendChild(creditInput);
        subjectsContainer.appendChild(div);
    }
}

function calculateGPA() {
    let subjectRows = document.querySelectorAll('.subject-row');
    let totalCredit = 0;
    let totalGradePoints = 0;

    subjectRows.forEach(row => {
        let grade = row.children[0].value;
        let credit = parseInt(row.children[1].value);

        if (!isNaN(credit)) {
            totalCredit += credit;
            totalGradePoints += gradePoints[grade] * credit;
        }
    });

    let gpa = totalGradePoints / totalCredit;
    document.getElementById('result').innerHTML = `Your GPA: ${gpa.toFixed(2)}`;
}