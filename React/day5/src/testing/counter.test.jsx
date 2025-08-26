import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";
test("increments the count value when increment button is clicked", () => {
  render(<Counter />);
  const button = screen.getByRole("button", { name: /Increment/i });
  const outputValue = screen.getByRole("countValue");

  expect(outputValue).toHaveTextContent("Count:0");
  fireEvent.click(button);
  expect(outputValue).toHaveTextContent("Count:1");
});
