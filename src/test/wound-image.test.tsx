import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WoundImage } from "@/components/wound-image";

afterEach(cleanup);

describe("Fotos de feridas", () => {
  it("começa borrada e exige um clique para revelar", () => {
    render(<WoundImage src="/ferida.jpg" alt="Ferida antes" />);
    const image = screen.getByRole("img", { name: "Ferida antes" });
    expect(image).toHaveClass("is-concealed");
    fireEvent.click(screen.getByRole("button", { name: "Mostrar imagem: Ferida antes" }));
    expect(image).not.toHaveClass("is-concealed");
    expect(screen.getByRole("button", { name: "Ocultar imagem: Ferida antes" })).toHaveAttribute("aria-pressed", "true");
  });

  it("revela apenas a imagem escolhida e permite borrá-la novamente", () => {
    render(<><WoundImage src="/antes.jpg" alt="Antes" /><WoundImage src="/depois.jpg" alt="Depois" /></>);
    fireEvent.click(screen.getByRole("button", { name: "Mostrar imagem: Antes" }));
    expect(screen.getByRole("img", { name: "Depois" })).toHaveClass("is-concealed");
    fireEvent.click(screen.getByRole("button", { name: "Ocultar imagem: Antes" }));
    expect(screen.getByRole("img", { name: "Antes" })).toHaveClass("is-concealed");
  });
});