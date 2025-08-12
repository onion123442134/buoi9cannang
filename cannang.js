function tinhBMI() {
    let weight = document.getElementById('weight').value.replace(",", ".");
    let height = document.getElementById('height').value.replace(",", ".");

    weight = parseFloat(weight);
    height = parseFloat(height);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        document.getElementById('result').innerHTML = "Vui lòng nhập số hợp lệ!";
        return;
    }

    let bmi = weight / (height * height);
    let category = "";

    if (bmi < 18.5) {
        category = "Underweight (Gầy)";
    } else if (bmi < 25) {
        category = "Normal (Bình thường)";
    } else if (bmi < 30) {
        category = "Overweight (Thừa cân)";
    } else {
        category = "Obese (Béo phì)";
    }

    document.getElementById('result').innerHTML =
        `BMI của bạn: <b>${bmi.toFixed(8)}</b> - ${category}`;
}