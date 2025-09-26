class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  static createAnonymous(gender) {
    return new Person("Anonymous", gender === "male" ? 0 : 0);
  }
}

class Defendant extends Person {
  constructor(name, age) {
    super(name, age);
    this.case = null; 
  }
}

class Prosecutor extends Person {
  constructor(name, age) {
    super(name, age);
  }

  prosecute(defendant, caseObj) {
    defendant.case = caseObj;
  }
}

class Case {
  constructor(title, years, months, days, minAge, maxAge) {
    this.title = title;
    this.term = { years, months, days };
    this.minAge = minAge;
    this.maxAge = maxAge;
  }
}

class TrialCourt {
  static initiateTrial(defendant, prosecutor, trialDate = new Date()) {
    let caseObj = defendant.case;

    console.log(`Name: ${defendant.name}`);
    console.log(`Age: ${defendant.age} years old`);
    console.log(`Case Title: ${caseObj.title}`);
    console.log(`Filed by: ${prosecutor.name}`);

    if (defendant.age < caseObj.minAge || defendant.age > caseObj.maxAge) {
      console.log("Verdict: NOT GUILTY");
    } else {
      console.log("Verdict: GUILTY");
      let releaseDate = TrialCourt.computeReleaseDate(trialDate, caseObj.term);
      console.log(`Release date: ${releaseDate}`);
    }
    console.log(""); 
  } 

  static computeReleaseDate(startDate, term) {
    let release = new Date(startDate);
    release.setFullYear(release.getFullYear() + term.years);
    release.setMonth(release.getMonth() + term.months);
    release.setDate(release.getDate() + term.days);

    return release.toLocaleDateString("en-GB", {
      day: "numeric", month: "long", year: "numeric"
    });
  }
}

// --------------------- TEST CASES ---------------------

let case1 = new Case("Malicious Mischief", 3, 3, 3, 18, 75);
let prosecutor = new Prosecutor("John", 30);

// Defendant 1: underage
let defendant1 = new Defendant("Girlie", 5);
prosecutor.prosecute(defendant1, case1);
TrialCourt.initiateTrial(defendant1, prosecutor);
/*
    Name: Girlie
    Age: 5 years old
    Case Title: Malicious Mischief
    Filed by: John
    Verdict: NOT GUILTY
*/

// Defendant 2: valid age
let defendant2 = new Defendant("Onel", 25);
prosecutor.prosecute(defendant2, case1);

let fixedDate = new Date("2020-12-17");
TrialCourt.initiateTrial(defendant2, prosecutor, fixedDate);
/*
    Name: Onel
    Age: 25 years old
    Case Title: Malicious Mischief
    Filed by: John
    Verdict: GUILTY
    Release date: 21 March 2024
*/
