function calculatePayroll() {
      const isActive = document.getElementById('isActive').value === 'true';
      const salary = parseFloat(document.getElementById('salary').value);
      const experience = parseInt(document.getElementById('experience').value);
      const department = parseInt(document.getElementById('department').value);
      const isManager = document.getElementById('isManager').value === 'true';
      const isPermanent = document.getElementById('isPermanent').value === 'true';
      let output = '';

      // 1. Check if employee is active
      if (!isActive) {
        output = '❌ Employee is not active. Payroll not processed.';
        document.getElementById('output').innerHTML = output;
        return;
      }

      // 2. Tax calculation
      const taxRate = salary >= 50000 ? 0.10 : 0.05;
      const taxAmount = salary * taxRate;
      output += `💰 Tax Deducted: ₹${taxAmount.toFixed(2)} (${taxRate * 100}%)<br>`;

      // 3. Bonus calculation
      let bonusRate = 0;
      if (experience >= 10) {
        bonusRate = 0.20;
      } else if (experience >= 5) {
        bonusRate = 0.10;
      } else {
        bonusRate = 0.05;
      }
      const bonusAmount = salary * bonusRate;
      output += `🎁 Bonus: ₹${bonusAmount.toFixed(2)} (${bonusRate * 100}%)<br>`;

      // 4. Department allowance
      let allowance = 0;
      switch (department) {
        case 1: allowance = 5000; break;
        case 2: allowance = 4000; break;
        case 3: allowance = 3000; break;
        default: allowance = 0;
      }
      output += `🏢 Department Allowance: ₹${allowance}<br>`;

      // 5. Car allowance eligibility
      const carAllowance = isManager ? '✅ Eligible for Car Allowance' : '❌ Not Eligible';
      output += `🚗 Car Allowance Status: ${carAllowance}<br>`;

      // 6. Luxury health insurance
      if (salary >= 80000 && isPermanent) {
        output += `🩺 Health Benefit: 🎉 Luxury Health Insurance Package<br>`;
      }

      const netPay = salary - taxAmount + bonusAmount + allowance;
      output += `<strong>🧾 Net Payable Salary: ₹${netPay.toFixed(2)}</strong>`;
      document.getElementById('output').innerHTML = output;
    }