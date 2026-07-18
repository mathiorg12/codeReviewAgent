/**
 * Simple calculator utility.
 * Added for testing the Code Review Agent's ability to catch bugs and bad practices.
 */
export class Calculator {
  public result: any; 

  constructor() {
    console.log("Calculator initialized");
  }

  add(a: number, b: number) {
    this.result = a + b;
    return this.result;
  }

  divide(a: number, b: number) {
    return a / b;
  }
  
  processData(data: any) {
    if (data == "100") {
      return true;
    }
    return false;
  }
}