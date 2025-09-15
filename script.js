// --- Abstract Factory Pattern ---

// Abstract Factory

class LoanFactory {

  createLoan() {}

}
 
// Concrete Factories

class HomeLoanFactory extends LoanFactory {

  createLoan() { return new HomeLoan(); }

}
 
class CarLoanFactory extends LoanFactory {

  createLoan() { return new CarLoan(); }

}
 
class EducationLoanFactory extends LoanFactory {

  createLoan() { return new EducationLoan(); }

}
 
// Product Classes

class HomeLoan {

  getDetails() { return "🏠 Home Loan: Low interest rate, tenure up to 25 years."; }

}

class CarLoan {

  getDetails() { return "🚗 Car Loan: Flexible EMI options, tenure up to 7 years."; }

}

class EducationLoan {

  getDetails() { return "🎓 Education Loan: Low interest, grace period for students."; }

}
 
// Client Code

function processLoan(type) {

  let factory;

  switch(type) {

    case "HomeLoan": factory = new HomeLoanFactory(); break;

    case "CarLoan": factory = new CarLoanFactory(); break;

    case "EducationLoan": factory = new EducationLoanFactory(); break;

    default: alert("Invalid Loan Type"); return;

  }

  const loan = factory.createLoan();

  document.getElementById("result").innerText = loan.getDetails();

}
 
// Event Listener

document.getElementById("loanBtn").addEventListener("click", () => {

  const loanType = document.getElementById("loanType").value;

  processLoan(loanType);

});