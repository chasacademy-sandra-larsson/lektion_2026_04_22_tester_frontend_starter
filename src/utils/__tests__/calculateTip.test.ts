import {describe, it, expect} from "vitest"
import { calculateTip, calculateTotal, formatCurrency } from "../calculateTip"



describe("calculate tip", () => {

    it("beräknar 15% dricks på 200 kr", () => {
        expect(calculateTip(200, 15)).toBe(30);
    })

    it("beräknar 10% dricks på 100 kr", () => {
        expect(calculateTip(10, 100)).toBe(10);
    })

     it("returnerar 0 vid negativ procent", () => {
        expect(calculateTip(10, -10)).toBe(0);
    })

    it("returnerar 0 vid negativ belopp", () => {
        expect(calculateTip(-1000, 10)).toBe(0);
    })

     it("hanterar 0 kr", () => {
        expect(calculateTip(0, 10)).toBe(0);
    })
   it("hanterar 0 %", () => {
        expect(calculateTip(10, 0)).toBe(0);
    })

})


describe("calucalteTotal", () => {

    it("adderar belopp och dricks", () => {
        expect(calculateTotal(200, 15)).toBe(230);
    })

     it("returner bara beloppet vid 0 %", () => {
        expect(calculateTotal(200, 0)).toBe(200);
    })

    it("returner 0 vid negativ  %", () => {
        expect(calculateTotal(200, -10)).toBe(200);
    })

  
})

describe("format Currency", () => {

    it("formaterar med två decimaler och kr", () => {
        expect(formatCurrency(30)).toBe("30.00 kr");
    })

   it("formaterar 0", () => {
        expect(formatCurrency(0)).toBe("0.00 kr");
    })


})
