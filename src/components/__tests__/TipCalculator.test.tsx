import { describe, it, expect} from "vitest";
import { render, screen } from "@testing-library/react"
import { userEvent } from "@testing-library/user-event"
import { TipCalculator } from "../TipCalculator";

// Vad gör dess i RTL?
// render - renderar komponenten
// screen - läser DOM:en
// userEvent - simulerar interation
// expect - verifierar resultat

describe("Tipcaculator", () => {

    it("renderar rubriken", () => {
        render(<TipCalculator/>);
        expect(screen.getByText("Tipskalkylator")).toBeInTheDocument();
    })

    it("visar 0.00 kr som standard", () => {
        render(<TipCalculator/>);
        expect(screen.getByTestId("tip-amount")).toHaveTextContent("0.00 kr")
        expect(screen.getByTestId("total-amount")).toHaveTextContent("0.00 kr")
    })

    it("beräknar dricks när man skriver ett belopp", async () => {
       render(<TipCalculator/>);
       // Simulerar att använder skriver in 100 i input med label "Belopp (kr))"
       await userEvent.type(screen.getByLabelText("Belopp (kr)"), "100");

       expect(screen.getByTestId("tip-amount")).toHaveTextContent("15.00 kr");
       expect(screen.getByTestId("total-amount")).toHaveTextContent("115.00 kr") 
  })

   it("beräknar dricks när man skriver ett belopp samt ändrar dricksprocent när man klickar på en procentknapp", async () => {
       render(<TipCalculator/>);
    
       // Simulerar att använder skriver in 100 i input med label "Belopp (kr))"
       await userEvent.type(screen.getByLabelText("Belopp (kr)"), "100");
       await userEvent.click(screen.getByRole("button", { name: "20%"}));

       expect(screen.getByTestId("tip-amount")).toHaveTextContent("20.00 kr");
       expect(screen.getByTestId("total-amount")).toHaveTextContent("120.00 kr") 
   })


})
