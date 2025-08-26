import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";
test("renders Greeting component with Hello message", () => {
  render(<Greeting />);
  const greetText = screen.getByText(/Hello/i);
  expect(greetText).toBeInTheDocument();
});
