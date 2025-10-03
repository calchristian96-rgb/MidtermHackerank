function workbook(n, k, arr) {
    let specialProblems = 0;
    let pageNumber = 1;

    for (let chapter = 0; chapter < n; chapter++) {
        const problems = arr[chapter];

        for (let i = 1; i <= problems; i++) {
            if (i === pageNumber) {
                specialProblems++;
            }
            if (i % k === 0 || i === problems) {
                pageNumber++;
            }
        }
    }
    return specialProblems;
}



