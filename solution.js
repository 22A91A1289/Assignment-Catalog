const fs = require('fs');

// Parse string in given base into BigInt
function parseBigInt(str, base) {
    let result = BigInt(0);
    const bigBase = BigInt(base);

    for (let i = 0; i < str.length; ++i) {
        const c = str[i].toLowerCase();
        const digit =
            (c >= '0' && c <= '9')
                ? c.charCodeAt(0) - '0'.charCodeAt(0)
                : (c.charCodeAt(0) - 'a'.charCodeAt(0) + 10);
        result = result * bigBase + BigInt(digit);
    }
    return result;
}

// Compute constant term using Lagrange interpolation at x = 0
function lagrangeZeroConstant(xArr, yArr) {
    let k = xArr.length;
    let result = BigInt(0);

    for (let j = 0; j < k; j++) {
        let num = BigInt(1);
        let den = BigInt(1);

        for (let m = 0; m < k; m++) {
            if (m === j) continue;
            num *= BigInt(-xArr[m]);
            den *= BigInt(xArr[j] - xArr[m]);
        }

        let term = yArr[j] * num / den;
        result += term;
    }
    return result;
}

// Main
function main() {
    const tests = JSON.parse(fs.readFileSync('input.json', 'utf-8'));

    tests.forEach((test, index) => {
        const k = test.keys.k;
        let points = [];

        // Extract points
        for (let key in test) {
            if (key === 'keys') continue;
            const x = parseInt(key, 10);
            const base = parseInt(test[key].base, 10);
            const value = test[key].value;
            const y = parseBigInt(value, base);
            points.push({ x, y });
        }

        // Sort and select first k
        points.sort((a, b) => a.x - b.x);
        const xArr = points.slice(0, k).map(p => p.x);
        const yArr = points.slice(0, k).map(p => p.y);

        // Compute constant term
        const C = lagrangeZeroConstant(xArr, yArr);
        console.log(`Testcase ${index + 1} → C = ${C.toString()}`);
    });
}

main();
