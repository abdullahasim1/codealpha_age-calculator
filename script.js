function calculateAge() {
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value) - 1; // JS months are 0-indexed
    const year = parseInt(document.getElementById("year").value);
    const result = document.getElementById("result");
  
    // Input validation
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
      result.innerHTML = "Please enter valid date values.";
      return;
    }
  
    const dob = new Date(year, month, day);
    const today = new Date();
  
    if (dob > today) {
      result.innerHTML = "Date of birth cannot be in the future.";
      return;
    }
  
    let ageYears = today.getFullYear() - dob.getFullYear();
    let ageMonths = today.getMonth() - dob.getMonth();
    let ageDays = today.getDate() - dob.getDate();
  
    if (ageDays < 0) {
      ageMonths--;
      ageDays += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); // days in previous month
    }
  
    if (ageMonths < 0) {
      ageYears--;
      ageMonths += 12;
    }
  
    result.innerHTML = `You are <strong>${ageYears}</strong> years, <strong>${ageMonths}</strong> months, and <strong>${ageDays}</strong> days old.`;
  }
  