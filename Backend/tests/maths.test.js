const calculateTotal = require("../maths");

describe("Maths function tests", () => {

    test("calculates total correctly", () => {
        expect(calculateTotal(5000, 3)).toBe(15000);
    });

    test("compares objects correctly", () => {
        const product1 = { name: "Laptop", price: 350000 };
        const product2 = { name: "Laptop", price: 350000 };

        expect(product1).toEqual(product2);
    });

    test("checks truthy values", () => {
        expect("Jeremie").toBeTruthy();
    });

    test("checks falsy values", () => {
        expect(null).toBeFalsy();
    });

    test("checks thrown errors", () => {
        function divide(a, b) {
            if (b === 0) {
                throw new Error("Cannot divide by zero");
            }
            return a / b;
        }

        expect(() => divide(10, 0))
            .toThrow("Cannot divide by zero");
    });

});